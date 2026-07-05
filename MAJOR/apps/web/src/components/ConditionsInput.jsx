import React, { useState } from 'react';
import { Plus, X, Stethoscope } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';

const PREDEFINED_CONDITIONS = [
  'Diabetes Type 1', 'Diabetes Type 2', 'Hypertension', 'Heart disease', 
  'Asthma', 'COPD', 'Thyroid disorder', 'Kidney disease', 
  'Liver disease', 'Cancer', 'Arthritis', 'Osteoporosis', 
  'Depression/Anxiety', 'Migraine', 'Epilepsy'
];

export default function ConditionsInput({ value = [], onChange }) {
  const [customInput, setCustomInput] = useState('');

  const handleToggle = (name) => {
    const exists = value.find(c => c.name === name);
    if (exists) {
      onChange(value.filter(c => c.name !== name));
    } else {
      onChange([...value, { name, duration: '<1 year', status: 'Well-controlled', notes: '' }]);
    }
  };

  const handleAddCustom = () => {
    if (customInput.trim() && !value.find(c => c.name.toLowerCase() === customInput.trim().toLowerCase())) {
      onChange([...value, { name: customInput.trim(), duration: '<1 year', status: 'Well-controlled', notes: '' }]);
      setCustomInput('');
    }
  };

  const updateCondition = (index, field, val) => {
    const updated = [...value];
    updated[index] = { ...updated[index], [field]: val };
    onChange(updated);
  };

  const removeCondition = (index) => {
    const updated = [...value];
    updated.splice(index, 1);
    onChange(updated);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
        <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Stethoscope className="w-5 h-5 text-primary" /> Select Known Conditions
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 mb-6">
          {PREDEFINED_CONDITIONS.map(cond => (
            <div key={cond} className="flex items-center space-x-2">
              <Checkbox 
                id={`cond-${cond}`} 
                checked={value.some(c => c.name === cond)} 
                onCheckedChange={() => handleToggle(cond)}
              />
              <Label htmlFor={`cond-${cond}`} className="text-sm font-medium cursor-pointer leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                {cond}
              </Label>
            </div>
          ))}
        </div>
        
        <div className="flex gap-2 items-end border-t pt-4 border-gray-100">
          <div className="flex-1">
            <Label className="text-xs text-gray-500 mb-1 block">Other Condition</Label>
            <Input 
              placeholder="Enter condition name" 
              value={customInput}
              onChange={e => setCustomInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), handleAddCustom())}
            />
          </div>
          <Button type="button" onClick={handleAddCustom} variant="secondary" className="gap-2">
            <Plus className="w-4 h-4" /> Add
          </Button>
        </div>
      </div>

      {value.length > 0 && (
        <div className="space-y-4">
          <h4 className="font-medium text-gray-700">Condition Details</h4>
          {value.map((cond, index) => (
            <div key={index} className="bg-gray-50 rounded-xl border border-gray-200 p-4 relative group">
              <Button 
                type="button"
                variant="ghost" 
                size="icon" 
                className="absolute top-2 right-2 text-gray-400 hover:text-red-500 hover:bg-red-50 w-8 h-8 rounded-full"
                onClick={() => removeCondition(index)}
              >
                <X className="w-4 h-4" />
              </Button>
              <h5 className="font-bold text-gray-900 mb-3 text-lg pr-8">{cond.name}</h5>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <Label className="text-xs text-gray-500 mb-1 block">Duration</Label>
                  <Select value={cond.duration} onValueChange={v => updateCondition(index, 'duration', v)}>
                    <SelectTrigger className="bg-white"><SelectValue/></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="<1 year">Less than 1 year</SelectItem>
                      <SelectItem value="1-5 years">1 to 5 years</SelectItem>
                      <SelectItem value="5-10 years">5 to 10 years</SelectItem>
                      <SelectItem value=">10 years">More than 10 years</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-xs text-gray-500 mb-1 block">Status</Label>
                  <Select value={cond.status} onValueChange={v => updateCondition(index, 'status', v)}>
                    <SelectTrigger className="bg-white"><SelectValue/></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Well-controlled">Well-controlled</SelectItem>
                      <SelectItem value="Partially controlled">Partially controlled</SelectItem>
                      <SelectItem value="Uncontrolled">Uncontrolled</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <Label className="text-xs text-gray-500 mb-1 block">Notes / Management</Label>
                <Textarea 
                  className="bg-white resize-none h-16" 
                  placeholder="Any specific details..."
                  value={cond.notes}
                  onChange={e => updateCondition(index, 'notes', e.target.value)}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}