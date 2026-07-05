import React, { useState, useEffect } from 'react';
import { Sparkles, Check } from 'lucide-react';
import { motion } from 'framer-motion';

const ALL_TIPS = [
  "Drink at least 2L of water today.",
  "Take a 20-minute brisk walk.",
  "Avoid heavily processed or oily foods.",
  "Aim for 7-8 hours of quality sleep.",
  "Practice deep breathing for 5 minutes.",
  "Include a portion of green vegetables in your next meal.",
  "Stretch your legs every 2 hours if sitting."
];

const HealthCoachComponent = ({ userContext }) => {
  const [tips, setTips] = useState([]);
  const [completed, setCompleted] = useState(new Set());

  useEffect(() => {
    // Generate deterministic tips based on today's date so they stay consistent for the day
    const day = new Date().getDay();
    const shuffled = [...ALL_TIPS].sort((a, b) => (a.length * day) % 2 === 0 ? 1 : -1);
    setTips(shuffled.slice(0, 4));
  }, [userContext]);

  const toggleTip = (idx) => {
    setCompleted(prev => {
      const newSet = new Set(prev);
      if (newSet.has(idx)) newSet.delete(idx);
      else newSet.add(idx);
      return newSet;
    });
  };

  return (
    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 shadow-sm border border-green-100">
      <div className="flex items-center gap-3 mb-4">
        <Sparkles className="w-6 h-6 text-green-600" />
        <h3 className="text-lg font-bold text-green-900">Today's Health Tips</h3>
      </div>
      <div className="space-y-3">
        {tips.map((tip, i) => {
          const isDone = completed.has(i);
          return (
            <motion.div 
              key={i}
              whileHover={{ scale: 1.02 }}
              onClick={() => toggleTip(i)}
              className={`p-3 rounded-xl border flex items-center gap-3 cursor-pointer transition-colors ${
                isDone ? 'bg-green-100 border-green-300 text-green-800 opacity-60' : 'bg-white border-green-200 text-gray-700 shadow-sm'
              }`}
            >
              <div className={`w-5 h-5 rounded-full flex items-center justify-center border flex-shrink-0 ${
                isDone ? 'bg-green-500 border-green-500 text-white' : 'border-gray-300'
              }`}>
                {isDone && <Check className="w-3 h-3" />}
              </div>
              <p className={`text-sm font-medium ${isDone ? 'line-through' : ''}`}>{tip}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default HealthCoachComponent;