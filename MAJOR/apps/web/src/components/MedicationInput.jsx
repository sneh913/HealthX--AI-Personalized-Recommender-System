import React from 'react';
import { Pill, Plus, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function MedicationInput({ value = [], onChange }) {
  
  const handleAdd = () => {
    onChange([...value, { name: '', dosage: '', frequency: '', duration: '', reason: '' }]);
  };

  const handleUpdate = (index, field, val) => {
    const updated = [...value];
    updated[index] = { ...updated[index], [field]: val };
    onChange(updated);
  };

  const handleRemove = (index) => {
    const updated = [...value];
    updated.splice(index, 1);
    onChange(updated);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-teal-50 rounded-lg"><Pill className="w-5 h-5 text-teal-600" /></div>
          <div>
            <h3 className="font-semibold text-gray-900">Current Medications</h3>
            <p className="text-sm text-gray-500">Include prescriptions, over-the-counter, and supplements.</p>
          </div>
        </div>
        <Button type="button" onClick={handleAdd} className="gap-2" variant="outline">
          <Plus className="w-4 h-4" /> Add
        </Button>
      </div>

      {value.length === 0 ? (
        <div className="text-center py-8 text-gray-500 bg-gray-50 rounded-xl border border-gray-200 border-dashed">
          No medications added. Click "Add" if you take any.
        </div>
      ) : (
        <div className="space-y-4">
          {value.map((med, index) => (
            <div key={index} className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm relative group">
              <Button 
                type="button"
                variant="ghost" 
                size="icon" 
                className="absolute top-2 right-2 text-gray-400 hover:text-red-500 hover:bg-red-50 w-8 h-8 rounded-full"
                onClick={() => handleRemove(index)}
              >
                <X className="w-4 h-4" />
              </Button>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                <div className="md:col-span-2">
                  <Label className="text-xs text-gray-500 mb-1 block">Medication Name</Label>
                  <Input 
                    placeholder="e.g. Metformin" 
                    value={med.name} 
                    onChange={e => handleUpdate(index, 'name', e.target.value)} 
                    className="font-medium"
                  />
                </div>
                <div>
                  <Label className="text-xs text-gray-500 mb-1 block">Dosage</Label>
                  <Input 
                    placeholder="e.g. 500mg" 
                    value={med.dosage} 
                    onChange={e => handleUpdate(index, 'dosage', e.target.value)} 
                  />
                </div>
                <div>
                  <Label className="text-xs text-gray-500 mb-1 block">Frequency</Label>
                  <Select value={med.frequency} onValueChange={v => handleUpdate(index, 'frequency', v)}>
                    <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Once daily">Once daily</SelectItem>
                      <SelectItem value="Twice daily">Twice daily</SelectItem>
                      <SelectItem value="Three times daily">Three times daily</SelectItem>
                      <SelectItem value="As needed">As needed</SelectItem>
                      <SelectItem value="Weekly">Weekly</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-xs text-gray-500 mb-1 block">Duration</Label>
                  <Select value={med.duration} onValueChange={v => handleUpdate(index, 'duration', v)}>
                    <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="<1 month">Less than 1 month</SelectItem>
                      <SelectItem value="1-6 months">1 to 6 months</SelectItem>
                      <SelectItem value="6-12 months">6 to 12 months</SelectItem>
                      <SelectItem value=">1 year">More than 1 year</SelectItem>
                      <SelectItem value="Ongoing">Ongoing/Permanent</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-xs text-gray-500 mb-1 block">Reason (Optional)</Label>
                  <Input 
                    placeholder="e.g. Blood sugar control" 
                    value={med.reason} 
                    onChange={e => handleUpdate(index, 'reason', e.target.value)} 
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}