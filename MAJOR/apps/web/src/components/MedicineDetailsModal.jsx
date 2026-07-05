import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Pill, AlertTriangle, DollarSign, MapPin, Users, RefreshCw } from 'lucide-react';

export default function MedicineDetailsModal({ isOpen, onClose, medicine }) {
  if (!medicine) return null;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto custom-scrollbar">
        <DialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-[hsl(var(--brand-celadon))] rounded-lg">
              <Pill className="w-6 h-6 text-gray-900" />
            </div>
            <div>
              <DialogTitle className="text-2xl font-bold text-gray-900">
                {medicine.generic_name || medicine.name}
              </DialogTitle>
              <DialogDescription className="text-sm text-gray-500">
                {medicine.brand_names?.join(', ') || 'Generic available'}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          {/* Dosage & Frequency */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
              <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Standard Dosage</p>
              <p className="font-semibold text-gray-900">{medicine.dosage_mg ? `${medicine.dosage_mg}mg` : medicine.dosage || 'As prescribed'}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
              <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Frequency</p>
              <p className="font-semibold text-gray-900">{medicine.frequency || 'As directed'}</p>
            </div>
          </div>

          {/* Warnings & Interactions */}
          {(medicine.drug_interactions?.length > 0 || medicine.contraindications?.length > 0) && (
            <div className="bg-[hsl(var(--semantic-warning))/10] border border-[hsl(var(--semantic-warning))/30] p-4 rounded-xl">
              <h4 className="text-sm font-bold text-[hsl(var(--semantic-warning))] flex items-center gap-2 mb-3">
                <AlertTriangle className="w-4 h-4" /> Critical Warnings
              </h4>
              {medicine.contraindications?.length > 0 && (
                <div className="mb-3">
                  <p className="text-xs font-semibold text-gray-700 mb-1">Do not take if you have:</p>
                  <ul className="list-disc list-inside text-sm text-gray-800 space-y-1">
                    {medicine.contraindications.map((c, i) => <li key={i}>{c}</li>)}
                  </ul>
                </div>
              )}
              {medicine.drug_interactions?.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-gray-700 mb-1">Interacts with:</p>
                  <ul className="list-disc list-inside text-sm text-gray-800 space-y-1">
                    {medicine.drug_interactions.map((d, i) => <li key={i}>{d}</li>)}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* Cost & Availability */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3 p-4 border border-gray-100 rounded-xl">
              <DollarSign className="w-5 h-5 text-green-600 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-gray-900">Estimated Cost</p>
                <p className="text-sm text-gray-600">{medicine.approximate_cost ? `$${medicine.approximate_cost} per course` : 'Varies by pharmacy'}</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 border border-gray-100 rounded-xl">
              <MapPin className="w-5 h-5 text-blue-600 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-gray-900">Availability</p>
                <p className="text-sm text-gray-600">{medicine.availability || 'Widely available'}</p>
              </div>
            </div>
          </div>

          {/* Alternatives */}
          <div className="border-t border-gray-100 pt-4">
            <h4 className="text-sm font-bold text-gray-900 flex items-center gap-2 mb-3">
              <RefreshCw className="w-4 h-4 text-gray-500" /> Common Alternatives
            </h4>
            <p className="text-sm text-gray-600 italic">Consult your doctor for alternative prescriptions if this medication is unsuitable.</p>
          </div>

          {/* Patient Reviews Placeholder */}
          <div className="border-t border-gray-100 pt-4">
            <h4 className="text-sm font-bold text-gray-900 flex items-center gap-2 mb-3">
              <Users className="w-4 h-4 text-gray-500" /> Patient Insights
            </h4>
            <div className="bg-gray-50 p-4 rounded-xl">
              <p className="text-sm text-gray-600">Most patients report mild side effects subsiding after 3-4 days. Always take with food if stomach upset occurs.</p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}