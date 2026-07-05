import React, { useState } from 'react';
import { ShieldCheck, CheckCircle2, Clock, ChevronDown, ChevronUp } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function PreventionMethodCard({ title, target, steps = [], benefits = [], timeline, tips = [] }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [completedSteps, setCompletedSteps] = useState(new Set());

  const toggleStep = (index) => {
    const newCompleted = new Set(completedSteps);
    if (newCompleted.has(index)) {
      newCompleted.delete(index);
    } else {
      newCompleted.add(index);
    }
    setCompletedSteps(newCompleted);
  };

  const progress = steps.length > 0 ? (completedSteps.size / steps.length) * 100 : 0;

  return (
    <Card className="overflow-hidden border-none shadow-sm hover:shadow-md transition-all duration-300 bg-[hsl(var(--brand-lightblue))/20] print-exact-colors print-break-inside-avoid">
      <CardContent className="p-5">
        <div className="flex items-start gap-3 mb-4">
          <div className="p-2 bg-white rounded-lg shadow-sm shrink-0">
            <ShieldCheck className="w-5 h-5 text-blue-600" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-bold text-gray-900 leading-tight">{title}</h3>
            {target && <p className="text-sm text-gray-600 mt-0.5">{target}</p>}
          </div>
        </div>

        {timeline && (
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[hsl(var(--semantic-timeline))] mb-4 bg-white/50 inline-flex px-2.5 py-1 rounded-md">
            <Clock className="w-3.5 h-3.5" /> {timeline}
          </div>
        )}

        {steps.length > 0 && (
          <div className="mb-4">
            <div className="flex justify-between text-xs font-medium text-gray-500 mb-2 print-hidden">
              <span>Implementation Progress</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="h-1.5 w-full bg-white rounded-full overflow-hidden print-hidden">
              <div 
                className="h-full bg-blue-500 transition-all duration-500" 
                style={{ width: `${progress}%` }}
              />
            </div>
            
            <div className="mt-3 space-y-2">
              {steps.map((step, idx) => (
                <div 
                  key={idx} 
                  className="flex items-start gap-2 cursor-pointer group print:cursor-auto"
                  onClick={() => toggleStep(idx)}
                >
                  <CheckCircle2 className={`w-4 h-4 mt-0.5 shrink-0 transition-colors ${
                    completedSteps.has(idx) ? 'text-blue-600' : 'text-gray-300 group-hover:text-blue-400'
                  }`} />
                  <span className={`text-sm transition-colors ${
                    completedSteps.has(idx) ? 'text-gray-500 line-through' : 'text-gray-800'
                  }`}>
                    {step}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {(benefits.length > 0 || tips.length > 0) && (
          <div className="border-t border-blue-200/50 pt-3 mt-2">
            <button 
              onClick={() => setIsExpanded(!isExpanded)}
              className="flex items-center justify-between w-full text-sm font-medium text-blue-900 hover:text-blue-700 print-hidden"
            >
              <span>Benefits & Tips</span>
              {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>

            <div className={`mt-3 space-y-3 ${isExpanded ? 'block' : 'hidden print:block'}`}>
              {benefits.length > 0 && (
                <div>
                  <p className="text-xs font-bold text-green-700 uppercase tracking-wider mb-1">Expected Benefits</p>
                  <ul className="list-disc list-inside text-sm text-green-900/80 space-y-0.5">
                    {benefits.map((b, i) => <li key={i}>{b}</li>)}
                  </ul>
                </div>
              )}
              
              {tips.length > 0 && (
                <div>
                  <p className="text-xs font-bold text-blue-700 uppercase tracking-wider mb-1">Pro Tips</p>
                  <ul className="list-disc list-inside text-sm text-blue-900/80 space-y-0.5">
                    {tips.map((t, i) => <li key={i}>{t}</li>)}
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}