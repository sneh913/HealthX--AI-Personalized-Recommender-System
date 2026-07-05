import React, { useState } from 'react';
import { AlertCircle, Leaf, Pill, Wind, Plus, X } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const CATEGORIES = [
  { id: 'Food', icon: Leaf, color: 'text-green-600', bg: 'bg-green-50', items: ['Peanuts', 'Tree nuts', 'Milk', 'Eggs', 'Fish', 'Shellfish', 'Soy', 'Wheat'] },
  { id: 'Medicine', icon: Pill, color: 'text-blue-600', bg: 'bg-blue-50', items: ['Penicillin', 'Sulfonamides', 'NSAIDs', 'Aspirin', 'Codeine'] },
  { id: 'Environmental', icon: Wind, color: 'text-yellow-600', bg: 'bg-yellow-50', items: ['Pollen', 'Dust', 'Pet dander', 'Mold', 'Latex'] }
];

export default function AllergyInput({ value = [], onChange }) {
  const [customInputs, setCustomInputs] = useState({ Food: '', Medicine: '', Environmental: '' });

  const handleToggle = (type, name) => {
    const exists = value.find(a => a.name === name && a.type === type);
    if (exists) {
      onChange(value.filter(a => !(a.name === name && a.type === type)));
    } else {
      onChange([...value, { type, name, severity: 'Moderate', reaction: '' }]);
    }
  };

  const handleAddCustom = (type) => {
    const val = customInputs[type].trim();
    if (val && !value.find(a => a.name.toLowerCase() === val.toLowerCase() && a.type === type)) {
      onChange([...value, { type, name: val, severity: 'Moderate', reaction: '' }]);
      setCustomInputs(prev => ({ ...prev, [type]: '' }));
    }
  };

  const updateAllergy = (index, field, val) => {
    const updated = [...value];
    updated[index] = { ...updated[index], [field]: val };
    onChange(updated);
  };

  return (
    <div className="space-y-8">
      {CATEGORIES.map(category => (
        <div key={category.id} className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <div className="flex items-center gap-3 mb-4 border-b border-gray-100 pb-3">
            <div className={`p-2 ${category.bg} rounded-lg`}><category.icon className={`w-5 h-5 ${category.color}`} /></div>
            <h3 className="font-semibold text-gray-900">{category.id} Allergies</h3>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mb-4">
            {category.items.map(item => (
              <div key={item} className="flex items-center space-x-2">
                <Checkbox 
                  id={`alg-${category.id}-${item}`} 
                  checked={value.some(a => a.name === item && a.type === category.id)}
                  onCheckedChange={() => handleToggle(category.id, item)}
                />
                <Label htmlFor={`alg-${category.id}-${item}`} className="text-sm cursor-pointer">{item}</Label>
              </div>
            ))}
          </div>

          <div className="flex gap-2 items-center max-w-sm mt-4">
            <Input 
              placeholder={`Other ${category.id.toLowerCase()} allergy`} 
              value={customInputs[category.id]}
              onChange={e => setCustomInputs(prev => ({...prev, [category.id]: e.target.value}))}
              className="h-8 text-sm"
              onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), handleAddCustom(category.id))}
            />
            <Button type="button" onClick={() => handleAddCustom(category.id)} variant="secondary" size="sm">Add</Button>
          </div>

          {/* Details for selected in this category */}
          {value.filter(a => a.type === category.id).length > 0 && (
            <div className="mt-6 space-y-3 bg-gray-50 p-4 rounded-xl border border-gray-100">
              <h4 className="text-sm font-medium text-gray-700">Details</h4>
              {value.map((alg, idx) => {
                if (alg.type !== category.id) return null;
                return (
                  <div key={idx} className="flex flex-col sm:flex-row gap-3 items-start sm:items-center bg-white p-3 rounded-lg border border-gray-200">
                    <span className="font-semibold text-gray-900 min-w-[120px]">{alg.name}</span>
                    <Select value={alg.severity} onValueChange={v => updateAllergy(idx, 'severity', v)}>
                      <SelectTrigger className="w-full sm:w-[130px] h-8 text-sm">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Mild">Mild</SelectItem>
                        <SelectItem value="Moderate">Moderate</SelectItem>
                        <SelectItem value="Severe">Severe (Anaphylaxis)</SelectItem>
                      </SelectContent>
                    </Select>
                    <Input 
                      placeholder="Reaction (e.g. Hives, Swelling)" 
                      value={alg.reaction} 
                      onChange={e => updateAllergy(idx, 'reaction', e.target.value)}
                      className="flex-1 h-8 text-sm"
                    />
                    <Button 
                      type="button" variant="ghost" size="icon" 
                      onClick={() => onChange(value.filter((_, i) => i !== idx))}
                      className="h-8 w-8 text-gray-400 hover:text-red-500 shrink-0"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}