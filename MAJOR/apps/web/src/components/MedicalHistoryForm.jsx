import React, { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext.jsx';
import pb from '@/lib/pocketbaseClient';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { toast } from 'sonner';

const MedicalHistoryForm = ({ open, onOpenChange, record, onSuccess }) => {
  const { currentUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    date: '',
    condition: '',
    medication: '',
    doctor: '',
    notes: ''
  });

  useEffect(() => {
    if (record) {
      setFormData({
        date: record.date || '',
        condition: record.condition || '',
        medication: record.medication || '',
        doctor: record.doctor || '',
        notes: record.notes || ''
      });
    } else {
      setFormData({
        date: '',
        condition: '',
        medication: '',
        doctor: '',
        notes: ''
      });
    }
  }, [record, open]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.date || !formData.condition) {
      toast.error('Please fill in date and condition');
      return;
    }

    setLoading(true);
    try {
      if (record) {
        await pb.collection('medical_history').update(record.id, formData, { $autoCancel: false });
        toast.success('Record updated successfully');
      } else {
        await pb.collection('medical_history').create({
          ...formData,
          user_id: currentUser.id
        }, { $autoCancel: false });
        toast.success('Record added successfully');
      }
      onSuccess();
      onOpenChange(false);
    } catch (error) {
      console.error('Error saving record:', error);
      toast.error('Failed to save record. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>{record ? 'Edit medical record' : 'Add medical record'}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="date">Date</Label>
            <Input
              id="date"
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="condition">Condition / Disease</Label>
            <Input
              id="condition"
              value={formData.condition}
              onChange={(e) => setFormData({ ...formData, condition: e.target.value })}
              placeholder="e.g., Seasonal Flu"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="medication">Medication</Label>
            <Input
              id="medication"
              value={formData.medication}
              onChange={(e) => setFormData({ ...formData, medication: e.target.value })}
              placeholder="e.g., Paracetamol 500mg"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="doctor">Doctor name</Label>
            <Input
              id="doctor"
              value={formData.doctor}
              onChange={(e) => setFormData({ ...formData, doctor: e.target.value })}
              placeholder="e.g., Dr. Sarah Chen"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="notes">Notes</Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="Additional notes or observations"
              rows={3}
            />
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading} className="bg-primary hover:bg-primary/90">
              {loading ? 'Saving...' : record ? 'Update record' : 'Add record'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default MedicalHistoryForm;