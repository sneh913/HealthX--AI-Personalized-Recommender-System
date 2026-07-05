import React, { createContext, useContext, useState, useEffect } from 'react';
import { saveHealthContext, loadHealthContext } from '@/hooks/HealthContextManager.js';
import pb from '@/lib/pocketbaseClient';
import { useAuth } from '@/contexts/AuthContext.jsx';

const MediBotContext = createContext();

export const useHealthContext = () => {
  const context = useContext(MediBotContext);
  if (!context) {
    throw new Error('useHealthContext must be used within a MediBotContextProvider');
  }
  return context;
};

export const MediBotContextProvider = ({ children }) => {
  const [context, setContextState] = useState(loadHealthContext());
  const { currentUser } = useAuth();

  const updateContext = (newData) => {
    setContextState(prev => {
      const updated = { ...prev, ...newData, timestamp: new Date().toISOString() };
      saveHealthContext(updated);
      return updated;
    });
  };

  const refreshFromDB = async () => {
    if (!currentUser) return;
    try {
      // Fetch latest assessment
      const assessments = await pb.collection('assessments').getList(1, 1, {
        filter: `user_id="${currentUser.id}"`,
        sort: '-created',
        $autoCancel: false
      });
      
      // Fetch medical history
      const history = await pb.collection('medical_history').getList(1, 50, {
        filter: `user_id="${currentUser.id}"`,
        sort: '-date',
        $autoCancel: false
      });

      if (assessments.items.length > 0) {
        const latest = assessments.items[0];
        updateContext({
          userId: currentUser.id,
          assessmentId: latest.id,
          predictedDisease: latest.predicted_disease,
          riskLevel: latest.risk_level,
          healthScore: latest.health_score,
          symptoms: latest.symptoms,
          medicalHistory: history.items,
        });
      } else {
        updateContext({ userId: currentUser.id, medicalHistory: history.items });
      }
    } catch (e) {
      console.error('Failed to refresh context from DB:', e);
    }
  };

  useEffect(() => {
    refreshFromDB();
    const intervalId = setInterval(refreshFromDB, 5 * 60 * 1000); // Auto-refresh every 5 mins
    return () => clearInterval(intervalId);
  }, [currentUser]);

  return (
    <MediBotContext.Provider value={{ context, updateContext, refreshFromDB }}>
      {children}
    </MediBotContext.Provider>
  );
};