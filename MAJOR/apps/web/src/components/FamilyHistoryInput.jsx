import React, { useState } from 'react';
import { Users, Plus, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

export default function FamilyHistoryInput({ value = [], onChange }) {
  const [isAdding, setIsAdding] = useState(false);
  const [newEntry, setNewEntry] = useState({
    relation: '', condition: '', ageOfOnset: '', status: 'Still has'
  });

  const handleSave = () => {
    if (newEntry.relation && newEntry.condition) {
      onChange([...value, { ...newEntry, id: Date.now().toString() }]);
      setNewEntry({ relation: '', condition: '', ageOfOnset: '', status: 'Still has' });
      setIsAdding(false);
    }
  };

  const handleRemove = (id) => {
    onChange(value.filter(r => r.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="font-semibold text-gray-900 text-lg">Family Medical History</h3>
          <p className="text-sm text-gray-500">Conditions affecting parents, siblings, or grandparents.</p>
        </div>
        {!isAdding && (
          <Button type="button" onClick={() => setIsAdding(true)} className="gap-2" variant="outline">
            <Plus className="w-4 h-4" /> Add Member
          </Button>
        )}
      </div>

      {isAdding && (
        <div className="bg-orange-50/50 rounded-xl border border-orange-100 p-5 shadow-sm animate-in fade-in">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label className="text-xs text-gray-500 mb-1 block">Relation *</Label>
              <Select value={newEntry.relation} onValueChange={v => setNewEntry({...newEntry, relation: v})}>
                <SelectTrigger className="bg-white"><SelectValue placeholder="Select relation" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Father">Father</SelectItem>
                  <SelectItem value="Mother">Mother</SelectItem>
                  <SelectItem value="Brother">Brother</SelectItem>
                  <SelectItem value="Sister">Sister</SelectItem>
                  <SelectItem value="Grandfather">Grandfather</SelectItem>
                  <SelectItem value="Grandmother">Grandmother</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-xs text-gray-500 mb-1 block">Condition *</Label>
              <Input placeholder="e.g. Heart Disease, Diabetes" className="bg-white" value={newEntry.condition} onChange={e => setNewEntry({...newEntry, condition: e.target.value})} />
            </div>
            <div>
              <Label className="text-xs text-gray-500 mb-1 block">Approx Age of Onset</Label>
              <Input type="number" placeholder="e.g. 50" className="bg-white" value={newEntry.ageOfOnset} onChange={e => setNewEntry({...newEntry, ageOfOnset: e.target.value})} />
            </div>
            <div>
              <Label className="text-xs text-gray-500 mb-2 block">Current Status</Label>
              <RadioGroup 
                value={newEntry.status} 
                onValueChange={v => setNewEntry({...newEntry, status: v})}
                className="flex gap-4"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="Still has" id="stat-has" />
                  <Label htmlFor="stat-has">Living</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="Deceased" id="stat-dec" />
                  <Label htmlFor="stat-dec">Deceased</Label>
                </div>
              </RadioGroup>
            </div>
          </div>
          <div className="flex justify-end gap-2 mt-4 pt-4 border-t border-orange-100">
            <Button type="button" variant="ghost" onClick={() => setIsAdding(false)}>Cancel</Button>
            <Button type="button" onClick={handleSave} disabled={!newEntry.relation || !newEntry.condition}>Save</Button>
          </div>
        </div>
      )}

      {value.length === 0 && !isAdding ? (
        <div className="text-center py-10 bg-gray-50 rounded-xl border border-gray-200 border-dashed">
          <Users className="w-8 h-8 text-gray-300 mx-auto mb-2" />
          <p className="text-gray-500 text-sm">No family history added.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {value.map((rec) => (
            <div key={rec.id} className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm relative group">
              <Button 
                type="button" variant="ghost" size="icon" 
                className="absolute top-2 right-2 text-gray-400 hover:text-red-500 w-8 h-8" 
                onClick={() => handleRemove(rec.id)}
              >
                <X className="w-4 h-4" />
              </Button>
              <span className="inline-block px-2 py-1 bg-orange-100 text-orange-800 text-xs font-bold rounded mb-2">
                {rec.relation}
              </span>
              <h4 className="text-lg font-bold text-gray-900">{rec.condition}</h4>
              <p className="text-sm text-gray-600 mt-1">
                {rec.ageOfOnset && <span>Onset around age {rec.ageOfOnset} • </span>}
                <span>{rec.status}</span>
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}