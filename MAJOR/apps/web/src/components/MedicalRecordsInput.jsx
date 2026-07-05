import React, { useState } from 'react';
import { FileText, Plus, Trash2, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

export default function MedicalRecordsInput({ value = [], onChange }) {
  const [isAdding, setIsAdding] = useState(false);
  const [newRecord, setNewRecord] = useState({
    date: '', diagnosis: '', doctor: '', hospital: '', medications: '', testResults: '', notes: ''
  });

  const handleSave = () => {
    if (newRecord.date && newRecord.diagnosis) {
      onChange([...value, { ...newRecord, id: Date.now().toString() }]);
      setNewRecord({ date: '', diagnosis: '', doctor: '', hospital: '', medications: '', testResults: '', notes: '' });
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
          <h3 className="font-semibold text-gray-900 text-lg">Past Medical Records</h3>
          <p className="text-sm text-gray-500">Add major past illnesses, surgeries, or hospitalizations.</p>
        </div>
        {!isAdding && (
          <Button type="button" onClick={() => setIsAdding(true)} className="gap-2" variant="outline">
            <Plus className="w-4 h-4" /> Add Record
          </Button>
        )}
      </div>

      {isAdding && (
        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm animate-in fade-in zoom-in-95">
          <h4 className="font-semibold text-gray-900 mb-4 border-b pb-2">New Medical Record</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label className="text-xs text-gray-500 mb-1 block">Date / Approx Time *</Label>
              <Input type="date" value={newRecord.date} onChange={e => setNewRecord({...newRecord, date: e.target.value})} />
            </div>
            <div>
              <Label className="text-xs text-gray-500 mb-1 block">Diagnosis / Condition *</Label>
              <Input placeholder="e.g. Appendectomy" value={newRecord.diagnosis} onChange={e => setNewRecord({...newRecord, diagnosis: e.target.value})} />
            </div>
            <div>
              <Label className="text-xs text-gray-500 mb-1 block">Doctor / Specialist</Label>
              <Input placeholder="e.g. Dr. Smith" value={newRecord.doctor} onChange={e => setNewRecord({...newRecord, doctor: e.target.value})} />
            </div>
            <div>
              <Label className="text-xs text-gray-500 mb-1 block">Hospital / Clinic</Label>
              <Input placeholder="e.g. City General" value={newRecord.hospital} onChange={e => setNewRecord({...newRecord, hospital: e.target.value})} />
            </div>
            <div className="md:col-span-2">
              <Label className="text-xs text-gray-500 mb-1 block">Notes / Test Results</Label>
              <Textarea 
                placeholder="Key findings or outcomes..." 
                value={newRecord.notes} 
                onChange={e => setNewRecord({...newRecord, notes: e.target.value})}
                className="resize-none h-20"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 mt-4 pt-4 border-t">
            <Button type="button" variant="ghost" onClick={() => setIsAdding(false)}>Cancel</Button>
            <Button type="button" onClick={handleSave} disabled={!newRecord.date || !newRecord.diagnosis}>Save Record</Button>
          </div>
        </div>
      )}

      {value.length === 0 && !isAdding ? (
        <div className="text-center py-10 bg-gray-50 rounded-xl border border-gray-200 border-dashed">
          <FileText className="w-8 h-8 text-gray-300 mx-auto mb-2" />
          <p className="text-gray-500 text-sm">No medical records added.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {value.map((rec) => (
            <div key={rec.id} className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm flex flex-col md:flex-row justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Calendar className="w-4 h-4 text-primary" />
                  <span className="font-semibold text-gray-900">{rec.date}</span>
                </div>
                <h4 className="text-lg font-bold text-gray-800">{rec.diagnosis}</h4>
                <p className="text-sm text-gray-600 mt-1">
                  {rec.doctor && <span className="mr-3">Dr: {rec.doctor}</span>}
                  {rec.hospital && <span>At: {rec.hospital}</span>}
                </p>
                {rec.notes && <p className="text-sm text-gray-500 mt-2 bg-gray-50 p-2 rounded-md">{rec.notes}</p>}
              </div>
              <div className="flex-shrink-0 flex items-start">
                <Button type="button" variant="outline" size="sm" className="text-red-500 hover:bg-red-50 hover:text-red-600 gap-2" onClick={() => handleRemove(rec.id)}>
                  <Trash2 className="w-4 h-4" /> Remove
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}