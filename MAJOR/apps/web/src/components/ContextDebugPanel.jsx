import React, { useState } from 'react';
import { useHealthContext } from '@/contexts/MediBotContextProvider.jsx';
import { Button } from '@/components/ui/button';
import { ChevronDown, ChevronUp, Database, Activity, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ContextDebugPanel() {
  const { context, refreshFromDB } = useHealthContext();
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm mb-6 overflow-hidden">
      <div 
        className="flex justify-between items-center p-4 cursor-pointer hover:bg-gray-50 transition-colors" 
        onClick={() => setOpen(!open)}
      >
        <div className="flex items-center gap-2 text-gray-700 font-semibold">
          <Database className="w-5 h-5 text-primary" />
          <span>Health Context State</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs font-medium px-2 py-1 bg-gray-100 text-gray-500 rounded-full">
            {context && Object.keys(context).length > 0 ? 'Loaded' : 'Empty'}
          </span>
          {open ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
        </div>
      </div>
      
      <AnimatePresence>
        {open && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-gray-100 bg-gray-50"
          >
            <div className="p-4 text-sm text-gray-700 space-y-3">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white p-3 rounded-xl border border-gray-100">
                  <p className="text-xs text-gray-500 mb-1">Risk Level</p>
                  <p className="font-bold text-gray-900">{context?.riskLevel || 'N/A'}</p>
                </div>
                <div className="bg-white p-3 rounded-xl border border-gray-100">
                  <p className="text-xs text-gray-500 mb-1">Predicted Disease</p>
                  <p className="font-bold text-gray-900 truncate" title={context?.predictedDisease}>{context?.predictedDisease || 'N/A'}</p>
                </div>
                <div className="bg-white p-3 rounded-xl border border-gray-100">
                  <p className="text-xs text-gray-500 mb-1">Health Score</p>
                  <p className="font-bold text-gray-900">{context?.healthScore || 'N/A'}</p>
                </div>
                <div className="bg-white p-3 rounded-xl border border-gray-100">
                  <p className="text-xs text-gray-500 mb-1">Last Updated</p>
                  <p className="font-bold text-gray-900 truncate">{context?.timestamp ? new Date(context.timestamp).toLocaleTimeString() : 'N/A'}</p>
                </div>
              </div>
              
              <div className="bg-white p-3 rounded-xl border border-gray-100 mt-4 overflow-auto max-h-32">
                <p className="text-xs text-gray-500 mb-1">Raw Context Data</p>
                <pre className="text-xs text-gray-600">{JSON.stringify(context, null, 2)}</pre>
              </div>
              
              <div className="flex justify-end pt-2">
                <Button onClick={(e) => { e.stopPropagation(); refreshFromDB(); }} size="sm" variant="outline" className="gap-2">
                  <RefreshCw className="w-3.5 h-3.5" /> Sync with DB
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}