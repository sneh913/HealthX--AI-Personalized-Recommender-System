import React, { useState, useEffect } from 'react';
import { Activity, Heart, Scale, Droplet, Thermometer } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function MedicalParametersInput({ data = {}, onChange }) {
  const handleChange = (field, value) => {
    onChange({ ...data, [field]: value });
  };

  const defaultData = {
    systolic: '', diastolic: '',
    fastingGlucose: '', randomGlucose: '',
    totalCholesterol: '', ldl: '', hdl: '', triglycerides: '',
    height: '', weight: '',
    temperature: '', heartRate: '', respiratoryRate: '',
    ...data
  };

  // BMI Calculation
  const [bmi, setBmi] = useState(null);
  const [bmiStatus, setBmiStatus] = useState('');

  useEffect(() => {
    const h = parseFloat(defaultData.height);
    const w = parseFloat(defaultData.weight);
    if (h > 0 && w > 0) {
      const hMeters = h / 100;
      const calcBmi = w / (hMeters * hMeters);
      setBmi(calcBmi.toFixed(1));
      if (calcBmi < 18.5) setBmiStatus('Underweight');
      else if (calcBmi < 25) setBmiStatus('Normal');
      else if (calcBmi < 30) setBmiStatus('Overweight');
      else setBmiStatus('Obese');
    } else {
      setBmi(null);
      setBmiStatus('');
    }
  }, [defaultData.height, defaultData.weight]);

  const getBmiColor = () => {
    switch (bmiStatus) {
      case 'Underweight': return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'Normal': return 'text-green-600 bg-green-50 border-green-200';
      case 'Overweight': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'Obese': return 'text-red-600 bg-red-50 border-red-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Vitals */}
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm space-y-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-red-50 rounded-lg"><Heart className="w-5 h-5 text-red-600" /></div>
            <h3 className="font-semibold text-gray-900">Blood Pressure & Vitals</h3>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-xs text-gray-500 mb-1 block">Systolic (mmHg)</Label>
              <Input type="number" placeholder="e.g. 120" value={defaultData.systolic} onChange={e => handleChange('systolic', e.target.value)} />
            </div>
            <div>
              <Label className="text-xs text-gray-500 mb-1 block">Diastolic (mmHg)</Label>
              <Input type="number" placeholder="e.g. 80" value={defaultData.diastolic} onChange={e => handleChange('diastolic', e.target.value)} />
            </div>
            <div>
              <Label className="text-xs text-gray-500 mb-1 block">Heart Rate (bpm)</Label>
              <Input type="number" placeholder="e.g. 72" value={defaultData.heartRate} onChange={e => handleChange('heartRate', e.target.value)} />
            </div>
            <div>
              <Label className="text-xs text-gray-500 mb-1 block">Temp (°C)</Label>
              <Input type="number" step="0.1" placeholder="e.g. 37.0" value={defaultData.temperature} onChange={e => handleChange('temperature', e.target.value)} />
            </div>
          </div>
        </div>

        {/* Body Metrics */}
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm space-y-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-50 rounded-lg"><Scale className="w-5 h-5 text-blue-600" /></div>
            <h3 className="font-semibold text-gray-900">Body Metrics</h3>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-xs text-gray-500 mb-1 block">Height (cm)</Label>
              <Input type="number" placeholder="e.g. 175" value={defaultData.height} onChange={e => handleChange('height', e.target.value)} />
            </div>
            <div>
              <Label className="text-xs text-gray-500 mb-1 block">Weight (kg)</Label>
              <Input type="number" placeholder="e.g. 70" value={defaultData.weight} onChange={e => handleChange('weight', e.target.value)} />
            </div>
          </div>
          
          <div className={`mt-4 p-3 rounded-lg border flex justify-between items-center ${getBmiColor()}`}>
            <span className="font-medium text-sm">Calculated BMI</span>
            <div className="text-right">
              <div className="font-bold text-lg">{bmi || '--'}</div>
              <div className="text-xs uppercase tracking-wider">{bmiStatus || 'Need input'}</div>
            </div>
          </div>
        </div>

        {/* Blood Sugar */}
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm space-y-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-purple-50 rounded-lg"><Droplet className="w-5 h-5 text-purple-600" /></div>
            <h3 className="font-semibold text-gray-900">Blood Sugar (mg/dL)</h3>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-xs text-gray-500 mb-1 block">Fasting Glucose</Label>
              <Input type="number" placeholder="e.g. 90" value={defaultData.fastingGlucose} onChange={e => handleChange('fastingGlucose', e.target.value)} />
            </div>
            <div>
              <Label className="text-xs text-gray-500 mb-1 block">Random Glucose</Label>
              <Input type="number" placeholder="e.g. 140" value={defaultData.randomGlucose} onChange={e => handleChange('randomGlucose', e.target.value)} />
            </div>
          </div>
        </div>

        {/* Lipid Profile */}
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm space-y-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-yellow-50 rounded-lg"><Activity className="w-5 h-5 text-yellow-600" /></div>
            <h3 className="font-semibold text-gray-900">Lipid Profile (mg/dL)</h3>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-xs text-gray-500 mb-1 block">Total Cholesterol</Label>
              <Input type="number" placeholder="e.g. 180" value={defaultData.totalCholesterol} onChange={e => handleChange('totalCholesterol', e.target.value)} />
            </div>
            <div>
              <Label className="text-xs text-gray-500 mb-1 block">Triglycerides</Label>
              <Input type="number" placeholder="e.g. 150" value={defaultData.triglycerides} onChange={e => handleChange('triglycerides', e.target.value)} />
            </div>
            <div>
              <Label className="text-xs text-gray-500 mb-1 block">LDL (Bad)</Label>
              <Input type="number" placeholder="e.g. 100" value={defaultData.ldl} onChange={e => handleChange('ldl', e.target.value)} />
            </div>
            <div>
              <Label className="text-xs text-gray-500 mb-1 block">HDL (Good)</Label>
              <Input type="number" placeholder="e.g. 50" value={defaultData.hdl} onChange={e => handleChange('hdl', e.target.value)} />
            </div>
          </div>
        </div>

      </div>
      <p className="text-sm text-gray-500 text-center">Leave fields blank if you do not know the recent values.</p>
    </div>
  );
}