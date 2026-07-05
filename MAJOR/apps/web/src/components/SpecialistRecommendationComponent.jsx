import React from 'react';
import { UserCheck, Info } from 'lucide-react';

const SPECIALIST_MAP = {
  'seasonal flu': { name: 'General Physician', desc: 'Expert in general health and infectious conditions.' },
  'potential heart condition': { name: 'Cardiologist', desc: 'Specialist in heart and blood vessel conditions.' },
  'diabetes risk': { name: 'Endocrinologist', desc: 'Expert in hormones and metabolic conditions like diabetes.' },
  'stress or tension': { name: 'Neurologist / Therapist', desc: 'Expert in nervous system and mental well-being.' },
  'gastrointestinal issue': { name: 'Gastroenterologist', desc: 'Specialist in digestive tract and liver disorders.' },
  'inflammatory condition': { name: 'Dermatologist / Rheumatologist', desc: 'Expert in skin, autoimmune, and joint conditions.' }
};

const SpecialistRecommendationComponent = ({ disease }) => {
  const normalizedDisease = disease?.toLowerCase() || '';
  const specialist = SPECIALIST_MAP[normalizedDisease] || { name: 'General Physician', desc: 'Primary care doctor for comprehensive health evaluation.' };

  return (
    <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6 mb-8">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
          <UserCheck className="w-5 h-5 text-blue-600" />
        </div>
        <h3 className="text-lg font-bold text-blue-900">Recommended Specialist</h3>
      </div>
      
      <div className="space-y-3">
        <p className="text-xl font-bold text-blue-950">{specialist.name}</p>
        <p className="text-blue-800">{specialist.desc}</p>
        
        <div className="flex items-start gap-2 bg-white/50 p-3 rounded-lg border border-blue-100 mt-4">
          <Info className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-blue-800">
            Consider asking: "What are my immediate next steps?" and "Are there any warning signs I should watch out for?"
          </p>
        </div>
      </div>
    </div>
  );
};

export default SpecialistRecommendationComponent;