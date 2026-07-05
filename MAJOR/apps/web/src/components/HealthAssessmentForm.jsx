import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext.jsx';
import pb from '@/lib/pocketbaseClient';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { toast } from 'sonner';

import VoiceInputComponent from './VoiceInputComponent.jsx';
import ImageAnalysisComponent from './ImageAnalysisComponent.jsx';

const SYMPTOMS = [
  'Fever', 'Cough', 'Headache', 'Fatigue', 'Chest Pain',
  'Shortness of Breath', 'Nausea', 'Diarrhea', 'Rash', 'Joint Pain'
];

const HealthAssessmentForm = () => {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: currentUser?.name || '',
    age: currentUser?.age || '',
    gender: currentUser?.gender || '',
    weight: '',
    height: '',
    symptoms: {},
    bloodPressureSystolic: '',
    bloodPressureDiastolic: '',
    bloodSugar: '',
    cholesterol: '',
    existingConditions: '',
    consent: false
  });

  const handleSymptomToggle = (symptom) => {
    setFormData(prev => {
      const newSymptoms = { ...prev.symptoms };
      if (newSymptoms[symptom]) {
        delete newSymptoms[symptom];
      } else {
        newSymptoms[symptom] = 5;
      }
      return { ...prev, symptoms: newSymptoms };
    });
  };

  const handleSeverityChange = (symptom, value) => {
    setFormData(prev => ({
      ...prev,
      symptoms: { ...prev.symptoms, [symptom]: value[0] }
    }));
  };

  const handleAutoDetectSymptoms = (detectedList) => {
    setFormData(prev => {
      const newSymptoms = { ...prev.symptoms };
      detectedList.forEach(sym => {
        if (!newSymptoms[sym]) newSymptoms[sym] = 5;
      });
      return { ...prev, symptoms: newSymptoms };
    });
  };

  const validateStep = () => {
    if (currentStep === 1) {
      if (!formData.name || !formData.age || !formData.gender || !formData.weight || !formData.height) {
        toast.error('Please fill in all personal details');
        return false;
      }
    }
    if (currentStep === 2) {
      if (Object.keys(formData.symptoms).length === 0) {
        toast.error('Please select at least one symptom');
        return false;
      }
    }
    if (currentStep === 4) {
      if (!formData.consent) {
        toast.error('Please accept the privacy consent');
        return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    if (validateStep()) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handleBack = () => {
    setCurrentStep(prev => prev - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateStep()) return;

    setLoading(true);
    try {
      const symptomsArray = Object.entries(formData.symptoms).map(([name, severity]) => ({ name, severity }));

      const medicalData = {
        age: formData.age,
        weight: parseFloat(formData.weight),
        height: parseFloat(formData.height),
        bloodPressure: {
          systolic: formData.bloodPressureSystolic ? parseInt(formData.bloodPressureSystolic) : null,
          diastolic: formData.bloodPressureDiastolic ? parseInt(formData.bloodPressureDiastolic) : null
        },
        bloodSugar: formData.bloodSugar ? parseFloat(formData.bloodSugar) : null,
        cholesterol: formData.cholesterol ? parseFloat(formData.cholesterol) : null,
        existingConditions: formData.existingConditions
      };

      const record = await pb.collection('assessments').create({
        user_id: currentUser.id,
        symptoms: symptomsArray,
        medical_data: medicalData
      }, { $autoCancel: false });

      toast.success('Assessment submitted successfully');
      navigate(`/results/${record.id}`);
    } catch (error) {
      console.error('Submission error:', error);
      toast.error('Failed to submit assessment. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-gray-900">Personal details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full name</Label>
                <Input id="name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required className="text-gray-900" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="age">Age</Label>
                <Input id="age" type="number" value={formData.age} onChange={(e) => setFormData({ ...formData, age: e.target.value })} required className="text-gray-900" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="gender">Gender</Label>
                <Select value={formData.gender} onValueChange={(value) => setFormData({ ...formData, gender: value })}>
                  <SelectTrigger><SelectValue placeholder="Select gender" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Male">Male</SelectItem>
                    <SelectItem value="Female">Female</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="weight">Weight (kg)</Label>
                <Input id="weight" type="number" value={formData.weight} onChange={(e) => setFormData({ ...formData, weight: e.target.value })} required className="text-gray-900" />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="height">Height (cm)</Label>
                <Input id="height" type="number" value={formData.height} onChange={(e) => setFormData({ ...formData, height: e.target.value })} required className="text-gray-900" />
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-gray-900">Symptoms and severity</h3>
            
            {/* AI Input Helpers */}
            <VoiceInputComponent onSymptomsDetected={handleAutoDetectSymptoms} />
            <ImageAnalysisComponent onSymptomsDetected={handleAutoDetectSymptoms} />

            <p className="text-sm text-gray-600">Select symptoms you're experiencing and rate their severity</p>
            <div className="space-y-4">
              {SYMPTOMS.map(symptom => (
                <div key={symptom} className={`p-4 rounded-xl border transition-colors ${formData.symptoms[symptom] ? 'bg-primary/5 border-primary/20' : 'bg-lighter-bg border-transparent'}`}>
                  <div className="flex items-center gap-3 mb-3">
                    <Checkbox
                      id={symptom}
                      checked={!!formData.symptoms[symptom]}
                      onCheckedChange={() => handleSymptomToggle(symptom)}
                    />
                    <Label htmlFor={symptom} className="font-medium cursor-pointer text-gray-900">
                      {symptom}
                    </Label>
                  </div>
                  {formData.symptoms[symptom] && (
                    <div className="ml-7 space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Severity</span>
                        <span className="font-bold text-primary">{formData.symptoms[symptom]}/10</span>
                      </div>
                      <Slider
                        value={[formData.symptoms[symptom]]}
                        onValueChange={(value) => handleSeverityChange(symptom, value)}
                        min={1} max={10} step={1} className="w-full"
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-gray-900">Medical data</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="systolic">Blood pressure - Systolic</Label>
                <Input id="systolic" type="number" value={formData.bloodPressureSystolic} onChange={(e) => setFormData({ ...formData, bloodPressureSystolic: e.target.value })} className="text-gray-900" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="diastolic">Blood pressure - Diastolic</Label>
                <Input id="diastolic" type="number" value={formData.bloodPressureDiastolic} onChange={(e) => setFormData({ ...formData, bloodPressureDiastolic: e.target.value })} className="text-gray-900" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="bloodSugar">Blood sugar (mg/dL)</Label>
                <Input id="bloodSugar" type="number" value={formData.bloodSugar} onChange={(e) => setFormData({ ...formData, bloodSugar: e.target.value })} className="text-gray-900" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cholesterol">Cholesterol (mg/dL)</Label>
                <Input id="cholesterol" type="number" value={formData.cholesterol} onChange={(e) => setFormData({ ...formData, cholesterol: e.target.value })} className="text-gray-900" />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="conditions">Existing conditions</Label>
                <Input id="conditions" value={formData.existingConditions} onChange={(e) => setFormData({ ...formData, existingConditions: e.target.value })} placeholder="e.g., Diabetes, Hypertension" className="text-gray-900" />
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-gray-900">Consent and submit</h3>
            <div className="p-6 bg-lighter-bg rounded-xl space-y-4">
              <div className="flex items-start gap-3">
                <Checkbox id="consent" checked={formData.consent} onCheckedChange={(checked) => setFormData({ ...formData, consent: checked })} />
                <Label htmlFor="consent" className="text-sm leading-relaxed cursor-pointer text-gray-700">
                  I consent to the collection and processing of my health data for assessment purposes. 
                  I understand that this is not a substitute for professional medical advice.
                </Label>
              </div>
            </div>
          </div>
        );

      default: return null;
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-3xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          {[1, 2, 3, 4].map(step => (
            <div key={step} className="flex items-center flex-1">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all duration-200 ${
                step < currentStep ? 'bg-primary text-white' : step === currentStep ? 'bg-primary text-white ring-4 ring-primary/20' : 'bg-gray-200 text-gray-500'
              }`}>
                {step < currentStep ? <Check className="w-5 h-5" /> : step}
              </div>
              {step < 4 && <div className={`flex-1 h-1 mx-2 transition-all duration-200 ${step < currentStep ? 'bg-primary' : 'bg-gray-200'}`} />}
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 mb-6 border border-gray-100">
        {renderStep()}
      </div>

      <div className="flex items-center justify-between">
        {currentStep > 1 ? (
          <Button type="button" onClick={handleBack} variant="outline" className="gap-2 text-gray-700">
            <ChevronLeft className="w-4 h-4" /> Back
          </Button>
        ) : <div />}

        {currentStep < 4 ? (
          <Button type="button" onClick={handleNext} className="bg-primary hover:bg-primary/90 gap-2 ml-auto text-white">
            Next <ChevronRight className="w-4 h-4" />
          </Button>
        ) : (
          <Button type="submit" disabled={loading} className="bg-primary hover:bg-primary/90 gap-2 ml-auto text-white">
            {loading ? 'Submitting...' : 'Submit assessment'} <ChevronRight className="w-4 h-4" />
          </Button>
        )}
      </div>
    </form>
  );
};

export default HealthAssessmentForm;