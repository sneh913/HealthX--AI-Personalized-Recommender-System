import React, { useState } from 'react';
import { Pill, ChevronDown, ChevronUp, AlertCircle, Info } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import MedicineDetailsModal from './MedicineDetailsModal.jsx';

export default function DetailedMedicineCard({ medicine }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showModal, setShowModal] = useState(false);

  if (!medicine) return null;

  return (
    <>
      <Card className="overflow-hidden border-none shadow-sm hover:shadow-md transition-all duration-300 bg-[hsl(var(--brand-celadon))/20] print-exact-colors print-break-inside-avoid">
        <CardContent className="p-5">
          <div className="flex justify-between items-start gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <Pill className="w-5 h-5 text-gray-700" />
                <h3 className="text-lg font-bold text-gray-900">{medicine.generic_name || medicine.name}</h3>
              </div>
              <p className="text-sm text-gray-600 mb-3">
                <span className="font-medium">Brands:</span> {medicine.brand_names?.join(', ') || 'Generic'}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="outline" className="bg-white border-gray-200 text-gray-700">
                  {medicine.dosage_mg ? `${medicine.dosage_mg}mg` : medicine.dosage || 'Standard dose'}
                </Badge>
                <Badge variant="outline" className="bg-white border-gray-200 text-gray-700">
                  {medicine.frequency || 'As directed'}
                </Badge>
                {medicine.duration_days && (
                  <Badge variant="outline" className="bg-white border-gray-200 text-gray-700">
                    {medicine.duration_days} days
                  </Badge>
                )}
              </div>
            </div>
            
            <div className="flex flex-col items-end gap-2 print-hidden">
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => setShowModal(true)}
                className="text-primary hover:bg-primary/10"
              >
                <Info className="w-4 h-4 mr-1.5" /> Details
              </Button>
            </div>
          </div>

          <div className="border-t border-gray-200/50 pt-3 mt-2">
            <button 
              onClick={() => setIsExpanded(!isExpanded)}
              className="flex items-center justify-between w-full text-sm font-medium text-gray-700 hover:text-gray-900 print-hidden"
            >
              <span>Important Information</span>
              {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>

            <div className={`mt-3 space-y-3 ${isExpanded ? 'block' : 'hidden print:block'}`}>
              {medicine.side_effects?.length > 0 && (
                <div>
                  <p className="text-xs font-bold text-[hsl(var(--semantic-warning))] uppercase tracking-wider mb-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> Side Effects
                  </p>
                  <p className="text-sm text-gray-700">{medicine.side_effects.join(', ')}</p>
                </div>
              )}
              
              {medicine.precautions?.length > 0 && (
                <div>
                  <p className="text-xs font-bold text-[hsl(var(--semantic-precaution))] uppercase tracking-wider mb-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> Precautions
                  </p>
                  <p className="text-sm text-gray-700">{medicine.precautions.join(', ')}</p>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      <MedicineDetailsModal 
        isOpen={showModal} 
        onClose={() => setShowModal(false)} 
        medicine={medicine} 
      />
    </>
  );
}