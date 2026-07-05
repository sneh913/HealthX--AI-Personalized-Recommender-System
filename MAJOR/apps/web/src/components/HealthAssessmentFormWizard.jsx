import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext.jsx';
import pb from '@/lib/pocketbaseClient';
import apiServerClient from '@/lib/apiServerClient';
import { toast } from 'sonner';
import { ChevronRight, ChevronLeft, Save, CheckCircle2, Activity, User, HeartPulse, FileText, Users, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';

import VoiceInputComponent from './VoiceInputComponent.jsx';
import SymptomSelector from './SymptomSelector.jsx';
import LifestyleInput from './LifestyleInput.jsx';
import MedicalParametersInput from './MedicalParametersInput.jsx';
import ConditionsInput from './ConditionsInput.jsx';
import MedicationInput from './MedicationInput.jsx';
import AllergyInput from './AllergyInput.jsx';
import MedicalRecordsInput from './MedicalRecordsInput.jsx';
import FamilyHistoryInput from './FamilyHistoryInput.jsx';

const STEPS = [
  { id: 1, title: 'Personal Info', icon: User },
  { id: 2, title: 'Symptoms', icon: Activity },
  { id: 3, title: 'Lifestyle', icon: HeartPulse },
  { id: 4, title: 'Parameters', icon: FileText },
  { id: 5, title: 'History', icon: FileText },
  { id: 6, title: 'Records & Family', icon: Users },
  { id: 7, title: 'Review', icon: CheckCircle2 }
];

export default function HealthAssessmentFormWizard({ onComplete }) {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    personal_info: {
      name: currentUser?.name || '',
      age: currentUser?.age || '',
      gender: currentUser?.gender || '',
      contact: ''
    },
    symptoms_data: [],
    lifestyle: {},
    medical_parameters: {},
    existing_conditions: [],
    medications: [],
    allergies: [],
    medical_records: [],
    family_history: [],
    consent_given: false
  });

  const updateSection = (section, data) => {
    setFormData(prev => ({ ...prev, [section]: data }));
  };

  const handleVoiceSymptomsDetected = (detectedSymptoms) => {
    // Merge new symptoms avoiding duplicates
    const currentNames = formData.symptoms_data.map(s => s.name.toLowerCase());
    const newSymptoms = detectedSymptoms
      .filter(symName => !currentNames.includes(symName.toLowerCase()))
      .map(symName => ({
        name: symName,
        isCustom: false,
        duration: '1-3 days', // default guess
        severity: 'Moderate', // default guess
        description: 'Detected via voice input'
      }));

    if (newSymptoms.length > 0) {
      updateSection('symptoms_data', [...formData.symptoms_data, ...newSymptoms]);
      toast.success(`Added ${newSymptoms.length} symptom(s) from voice.`);
    } else {
      toast.info('No new symptoms detected or symptoms already added.');
    }
  };

  const validateStep = () => {
    if (currentStep === 1) {
      const { name, age, gender } = formData.personal_info;
      if (!name || !age || !gender) {
        toast.error('Please fill all required personal details (*)');
        return false;
      }
    }
    if (currentStep === 7 && !formData.consent_given) {
      toast.error('You must agree to the disclaimer to submit.');
      return false;
    }
    return true;
  };

  const nextStep = () => {
    if (validateStep()) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setCurrentStep(prev => prev + 1);
    }
  };

  const prevStep = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setCurrentStep(prev => prev - 1);
  };

  const handleSubmit = async () => {
    if (!validateStep()) return;
    setLoading(true);

    try {
      // 1. Format payload for improved prediction backend endpoint
      const predictionPayload = {
        symptoms: formData.symptoms_data.map(s => ({ 
          name: s.name, 
          severity: s.severity, 
          duration: s.duration 
        })),
        medical_parameters: {
          BP: formData.medical_parameters.systolic ? parseInt(formData.medical_parameters.systolic) : null,
          glucose: formData.medical_parameters.fastingGlucose ? parseInt(formData.medical_parameters.fastingGlucose) : null,
          cholesterol: formData.medical_parameters.totalCholesterol ? parseInt(formData.medical_parameters.totalCholesterol) : null
        },
        existing_conditions: formData.existing_conditions.map(c => c.name),
        age: parseInt(formData.personal_info.age) || 30,
        gender: formData.personal_info.gender || 'Other',
        family_history: formData.family_history.map(f => f.condition),
        lifestyle: {
          smoking: formData.lifestyle.smoking,
          alcohol: formData.lifestyle.alcohol,
          exercise: formData.lifestyle.exerciseLevel
        }
      };

      // 2. Call Prediction API
      let predictions = [];
      try {
        const response = await apiServerClient.fetch('/predict-disease', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(predictionPayload)
        });
        
        if (!response.ok) {
          const errData = await response.json();
          throw new Error(errData.error || 'Prediction failed');
        }
        
        predictions = await response.json(); // Array directly returned as per spec
      } catch (predErr) {
        console.error('Prediction API Error:', predErr);
        toast.error('Failed to generate AI prediction, falling back to basic analysis.');
        // Basic fallback if API fails
        predictions = [{
          disease: { name: 'General Assessment Needed', description: 'API unavailable' },
          score: 50,
          confidence: 50,
          riskLevel: formData.symptoms_data.some(s => s.severity === 'Severe') ? 'HIGH' : 'LOW',
          keyFactors: ['API processing failed']
        }];
      }

      const topPrediction = predictions[0] || {};

      // 3. Create comprehensive payload for PB schema
      const pbPayload = {
        user_id: currentUser.id,
        symptoms_data: formData.symptoms_data,
        lifestyle: formData.lifestyle,
        medical_parameters: formData.medical_parameters,
        existing_conditions: formData.existing_conditions,
        medications: formData.medications,
        allergies: formData.allergies,
        medical_records: formData.medical_records,
        family_history: formData.family_history,
        consent_given: formData.consent_given,
        completed_at: new Date().toISOString(),
        
        // Required legacy fields mapped to the new prediction data
        symptoms: formData.symptoms_data.map(s => ({ name: s.name, severity: s.severity === 'Severe' ? 8 : s.severity === 'Moderate' ? 5 : 3 })),
        medical_data: {
          age: formData.personal_info.age,
          weight: formData.medical_parameters.weight || null,
          height: formData.medical_parameters.height || null,
          bloodPressure: {
            systolic: formData.medical_parameters.systolic || null,
            diastolic: formData.medical_parameters.diastolic || null
          },
          predictions: predictions // Save predictions array into JSON field for retrieval
        },
        predicted_disease: topPrediction.disease?.name || 'Unknown',
        risk_level: topPrediction.riskLevel || 'LOW',
        health_score: Math.round(topPrediction.score) || 50
      };

      // 4. Save to PocketBase
      const record = await pb.collection('assessments').create(pbPayload, { $autoCancel: false });
      
      toast.success('Assessment analyzed and saved successfully!');
      if (onComplete) onComplete(record, formData);
      
      // 5. Navigate to Results with state
      navigate(`/results/${record.id}`, { state: { predictions } });

    } catch (error) {
      console.error('Submit error:', error);
      toast.error('Failed to save assessment. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6 animate-in fade-in">
            <h2 className="text-2xl font-bold text-gray-900">Personal Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
              <div>
                <Label className="mb-2 block text-sm font-medium text-gray-700">Full Name *</Label>
                <Input value={formData.personal_info.name} onChange={e => updateSection('personal_info', {...formData.personal_info, name: e.target.value})} className="h-11" />
              </div>
              <div>
                <Label className="mb-2 block text-sm font-medium text-gray-700">Age *</Label>
                <Input type="number" value={formData.personal_info.age} onChange={e => updateSection('personal_info', {...formData.personal_info, age: e.target.value})} className="h-11" />
              </div>
              <div>
                <Label className="mb-2 block text-sm font-medium text-gray-700">Gender *</Label>
                <Select value={formData.personal_info.gender} onValueChange={v => updateSection('personal_info', {...formData.personal_info, gender: v})}>
                  <SelectTrigger className="bg-white h-11"><SelectValue placeholder="Select gender" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Male">Male</SelectItem>
                    <SelectItem value="Female">Female</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="mb-2 block text-sm font-medium text-gray-700">Contact Number</Label>
                <Input value={formData.personal_info.contact} onChange={e => updateSection('personal_info', {...formData.personal_info, contact: e.target.value})} className="h-11" />
              </div>
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Current Symptoms</h2>
              <p className="text-gray-500">How are you feeling? Use voice input or search from the list.</p>
            </div>
            
            {/* Added Voice Input Component Here */}
            <VoiceInputComponent onSymptomsDetected={handleVoiceSymptomsDetected} />
            
            <SymptomSelector 
              value={formData.symptoms_data} 
              onChange={data => updateSection('symptoms_data', data)} 
            />
          </div>
        );
      case 3:
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Lifestyle Factors</h2>
              <p className="text-gray-500">Help the AI understand your daily habits for accurate predictions.</p>
            </div>
            <LifestyleInput 
              data={formData.lifestyle} 
              onChange={data => updateSection('lifestyle', data)} 
            />
          </div>
        );
      case 4:
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Medical Parameters</h2>
              <p className="text-gray-500">Enter recent vitals and lab results (leave blank if unknown).</p>
            </div>
            <MedicalParametersInput 
              data={formData.medical_parameters} 
              onChange={data => updateSection('medical_parameters', data)} 
            />
          </div>
        );
      case 5:
        return (
          <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Medical History</h2>
              <p className="text-gray-500">Current conditions, medications, and allergies.</p>
            </div>
            <ConditionsInput value={formData.existing_conditions} onChange={data => updateSection('existing_conditions', data)} />
            <MedicationInput value={formData.medications} onChange={data => updateSection('medications', data)} />
            <AllergyInput value={formData.allergies} onChange={data => updateSection('allergies', data)} />
          </div>
        );
      case 6:
        return (
          <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Records & Family History</h2>
              <p className="text-gray-500">Past major events and family genetics.</p>
            </div>
            <MedicalRecordsInput value={formData.medical_records} onChange={data => updateSection('medical_records', data)} />
            <FamilyHistoryInput value={formData.family_history} onChange={data => updateSection('family_history', data)} />
          </div>
        );
      case 7:
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
            <h2 className="text-2xl font-bold text-gray-900">Review & Submit</h2>
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8 space-y-8">
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pb-6 border-b border-gray-100">
                <div className="bg-gray-50 p-4 rounded-xl text-center">
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Symptoms</p>
                  <p className="font-bold text-xl text-primary">{formData.symptoms_data.length} reported</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-xl text-center">
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Conditions</p>
                  <p className="font-bold text-xl text-primary">{formData.existing_conditions.length} known</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-xl text-center">
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Meds</p>
                  <p className="font-bold text-xl text-primary">{formData.medications.length} active</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-xl text-center">
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Allergies</p>
                  <p className="font-bold text-xl text-primary">{formData.allergies.length} total</p>
                </div>
              </div>

              <div className="bg-blue-50/80 p-5 rounded-xl border border-blue-100">
                <div className="flex items-start gap-4">
                  <Checkbox 
                    id="consent" 
                    checked={formData.consent_given} 
                    onCheckedChange={v => updateSection('consent_given', v)} 
                    className="mt-1 h-5 w-5 border-blue-300 data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600"
                  />
                  <Label htmlFor="consent" className="text-sm text-blue-900 leading-relaxed cursor-pointer font-medium">
                    I confirm that the information provided is accurate to the best of my knowledge. 
                    I understand this assessment generates AI-driven insights and is <strong className="font-bold">not a substitute for professional medical advice or diagnosis</strong>.
                  </Label>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  const progressPercentage = ((currentStep) / STEPS.length) * 100;

  return (
    <div className="pb-24">
      {/* Wizard Header / Progress */}
      <div className="mb-10 bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
        <div className="hidden md:flex justify-between mb-4 relative px-4">
          <div className="absolute top-5 left-10 right-10 h-0.5 bg-gray-100 z-0"></div>
          {STEPS.map((step) => (
            <div key={step.id} className={`flex flex-col items-center relative z-10 w-24 ${step.id === currentStep ? 'text-primary' : step.id < currentStep ? 'text-gray-900' : 'text-gray-400'}`}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-3 transition-all duration-300 ${
                step.id === currentStep ? 'bg-primary text-white shadow-lg ring-4 ring-primary/20 scale-110' : 
                step.id < currentStep ? 'bg-gray-900 text-white' : 'bg-white border-2 border-gray-200'
              }`}>
                {step.id < currentStep ? <CheckCircle2 className="w-6 h-6" /> : <step.icon className="w-5 h-5" />}
              </div>
              <span className="text-xs font-bold text-center leading-tight">{step.title}</span>
            </div>
          ))}
        </div>
        
        {/* Mobile Progress */}
        <div className="md:hidden flex justify-between text-sm font-bold mb-3 text-gray-700">
          <span>Step {currentStep} of {STEPS.length}</span>
          <span className="text-primary">{Math.round(progressPercentage)}%</span>
        </div>
        <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden md:hidden">
          <div className="h-full bg-primary transition-all duration-500 ease-out" style={{ width: `${progressPercentage}%` }} />
        </div>
      </div>

      {/* Main Content Area */}
      <div className="min-h-[400px]">
        {renderStepContent()}
      </div>

      {/* Bottom Navigation Fixed Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-gray-200 p-4 z-40 shadow-[0_-10px_30px_rgba(0,0,0,0.05)]">
        <div className="max-w-4xl mx-auto flex justify-between items-center gap-4">
          <Button 
            variant="outline" 
            onClick={prevStep} 
            disabled={currentStep === 1 || loading}
            className="gap-2 h-12 px-6 rounded-xl font-semibold border-gray-300"
          >
            <ChevronLeft className="w-4 h-4" /> Back
          </Button>
          
          {currentStep < STEPS.length ? (
            <Button onClick={nextStep} className="gap-2 h-12 px-8 rounded-xl bg-primary hover:bg-primary/90 text-white font-semibold shadow-md hover:shadow-lg transition-all">
              Next Step <ChevronRight className="w-4 h-4" />
            </Button>
          ) : (
            <Button onClick={handleSubmit} disabled={loading} className="gap-2 h-12 px-8 rounded-xl bg-green-600 hover:bg-green-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all w-full sm:w-auto">
              {loading ? <><Loader2 className="w-5 h-5 animate-spin"/> Analyzing...</> : <><Save className="w-5 h-5"/> Submit Assessment</>}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}