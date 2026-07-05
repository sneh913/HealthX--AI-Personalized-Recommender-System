import React, { useState, useMemo } from 'react';
import { Search, X, Activity, ChevronDown } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

const SYMPTOM_CATEGORIES = {
  General: ['Fever', 'Fatigue', 'Chills', 'Night sweats', 'Weight loss', 'Weight gain'],
  Respiratory: ['Cough', 'Shortness of breath', 'Wheezing', 'Sore throat', 'Runny nose'],
  Cardiovascular: ['Chest pain', 'Palpitations', 'Swelling in legs', 'Fainting'],
  Digestive: ['Nausea', 'Vomiting', 'Diarrhea', 'Constipation', 'Abdominal pain', 'Heartburn'],
  Neurological: ['Headache', 'Dizziness', 'Numbness', 'Tingling', 'Confusion', 'Memory loss'],
  Musculoskeletal: ['Joint pain', 'Muscle ache', 'Back pain', 'Stiffness'],
  Skin: ['Rash', 'Itching', 'Changes in a mole', 'Dry skin'],
  Other: ['Frequent urination', 'Excessive thirst', 'Vision changes', 'Hearing loss']
};

export default function SymptomSelector({ value = [], onChange }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [customSymptom, setCustomSymptom] = useState('');

  const allSymptoms = useMemo(() => {
    return Object.entries(SYMPTOM_CATEGORIES).flatMap(([cat, syms]) => 
      syms.map(s => ({ name: s, category: cat }))
    );
  }, []);

  const filteredSymptoms = useMemo(() => {
    return allSymptoms.filter(s => 
      (activeCategory === 'All' || s.category === activeCategory) &&
      s.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [allSymptoms, activeCategory, searchTerm]);

  const handleAddSymptom = (name, isCustom = false) => {
    if (!value.find(v => v.name === name)) {
      onChange([...value, { 
        name, 
        isCustom, 
        duration: '<1 day', 
        severity: 'Moderate', 
        description: '' 
      }]);
    }
  };

  const handleUpdateSymptom = (index, field, val) => {
    const updated = [...value];
    updated[index] = { ...updated[index], [field]: val };
    onChange(updated);
  };

  const handleRemoveSymptom = (index) => {
    const updated = [...value];
    updated.splice(index, 1);
    onChange(updated);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-100 bg-gray-50 flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input 
              placeholder="Search symptoms..." 
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="pl-9 bg-white"
            />
          </div>
          <Select value={activeCategory} onValueChange={setActiveCategory}>
            <SelectTrigger className="w-full sm:w-[200px] bg-white">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All Categories</SelectItem>
              {Object.keys(SYMPTOM_CATEGORIES).map(c => (
                <SelectItem key={c} value={c}>{c}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="p-4 max-h-[300px] overflow-y-auto custom-scrollbar flex flex-wrap gap-2">
          {filteredSymptoms.map(s => {
            const isSelected = value.some(v => v.name === s.name);
            return (
              <Badge 
                key={s.name}
                variant={isSelected ? "default" : "outline"}
                className={`cursor-pointer px-3 py-1.5 text-sm transition-colors ${isSelected ? 'bg-primary text-white' : 'hover:bg-gray-100'}`}
                onClick={() => !isSelected && handleAddSymptom(s.name)}
              >
                {s.name}
              </Badge>
            );
          })}
          {filteredSymptoms.length === 0 && (
            <p className="text-gray-500 text-sm py-4 w-full text-center">No symptoms found matching your search.</p>
          )}
        </div>

        <div className="p-4 border-t border-gray-100 bg-gray-50">
          <Label className="text-sm text-gray-600 mb-2 block">Can't find your symptom?</Label>
          <div className="flex gap-2">
            <Input 
              placeholder="Describe other symptom..." 
              value={customSymptom}
              onChange={e => setCustomSymptom(e.target.value)}
              className="bg-white"
            />
            <Button 
              type="button"
              onClick={() => {
                if (customSymptom.trim()) {
                  handleAddSymptom(customSymptom.trim(), true);
                  setCustomSymptom('');
                }
              }}
              variant="secondary"
            >
              Add
            </Button>
          </div>
        </div>
      </div>

      {value.length > 0 && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <Activity className="w-5 h-5 text-primary" />
              Selected Symptoms <Badge variant="secondary" className="ml-2">{value.length}</Badge>
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {value.map((symptom, index) => (
              <div key={index} className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm relative group">
                <Button 
                  type="button"
                  variant="ghost" 
                  size="icon" 
                  className="absolute top-2 right-2 text-gray-400 hover:text-red-500 hover:bg-red-50 h-8 w-8 rounded-full"
                  onClick={() => handleRemoveSymptom(index)}
                >
                  <X className="w-4 h-4" />
                </Button>
                
                <h4 className="font-bold text-gray-900 mb-3 pr-8 text-lg">{symptom.name}</h4>
                
                <div className="space-y-4">
                  <div>
                    <Label className="text-xs text-gray-500 mb-1.5 block">Duration</Label>
                    <Select 
                      value={symptom.duration} 
                      onValueChange={(val) => handleUpdateSymptom(index, 'duration', val)}
                    >
                      <SelectTrigger className="h-9">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="<1 day">Less than 1 day</SelectItem>
                        <SelectItem value="1-3 days">1 to 3 days</SelectItem>
                        <SelectItem value="4-7 days">4 to 7 days</SelectItem>
                        <SelectItem value="1-2 weeks">1 to 2 weeks</SelectItem>
                        <SelectItem value=">2 weeks">More than 2 weeks</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="text-xs text-gray-500 mb-2 block">Severity</Label>
                    <RadioGroup 
                      value={symptom.severity} 
                      onValueChange={(val) => handleUpdateSymptom(index, 'severity', val)}
                      className="flex gap-4"
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="Mild" id={`mild-${index}`} className="text-green-600 border-green-600" />
                        <Label htmlFor={`mild-${index}`} className="text-sm font-medium cursor-pointer">Mild</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="Moderate" id={`mod-${index}`} className="text-yellow-600 border-yellow-600" />
                        <Label htmlFor={`mod-${index}`} className="text-sm font-medium cursor-pointer">Moderate</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="Severe" id={`sev-${index}`} className="text-red-600 border-red-600" />
                        <Label htmlFor={`sev-${index}`} className="text-sm font-medium cursor-pointer">Severe</Label>
                      </div>
                    </RadioGroup>
                  </div>

                  <div>
                    <Label className="text-xs text-gray-500 mb-1.5 block">Details (Optional)</Label>
                    <Textarea 
                      placeholder="e.g., gets worse at night" 
                      value={symptom.description}
                      onChange={(e) => handleUpdateSymptom(index, 'description', e.target.value)}
                      className="h-16 text-sm resize-none"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}