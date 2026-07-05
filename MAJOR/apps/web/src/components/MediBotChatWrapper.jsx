import React, { useMemo } from 'react';
import IntegratedAiChat from '@/components/integrated-ai-chat.jsx';
import { useHealthContext } from '@/contexts/MediBotContextProvider.jsx';
import { detectIntent } from '@/lib/IntentDetector.js';
import { formatResponse, addDisclaimers } from '@/lib/ResponseTemplates.js';

export default function MediBotChatWrapper() {
  const { context } = useHealthContext();

  const systemContext = useMemo(() => {
    if (!context || Object.keys(context).length === 0) {
      return "[SYSTEM]: The user has not completed a health assessment yet. Keep answers general.";
    }
    
    return `
--- START CURRENT USER CONTEXT ---
User ID: ${context.userId || 'Unknown'}
Age: ${context.userAge || 'Unknown'} | Gender: ${context.userGender || 'Unknown'}
Predicted Disease: ${context.predictedDisease || 'None identified'}
Risk Level: ${context.riskLevel || 'Unknown'}
Health Score: ${context.healthScore || 'N/A'}/100
Last Assessment Date: ${context.timestamp ? new Date(context.timestamp).toLocaleDateString() : 'Unknown'}
Reported Symptoms: ${JSON.stringify(context.symptoms || {})}
Medical History: ${JSON.stringify(context.medicalHistory || [])}
Recommended Specialist: ${context.specialist || 'General Physician'}
--- END CURRENT USER CONTEXT ---
    `;
  }, [context]);

  const handleIntercept = (message) => {
    const intent = detectIntent(message);
    
    // For specific fast-reply intents, we use local template formatting.
    // For 'fallback' (unknown), we return null to let the AI process it contextually.
    if (intent && intent !== 'fallback') {
      const responseText = formatResponse(intent, context);
      if (responseText) {
        return addDisclaimers(responseText);
      }
    }
    
    return null;
  };

  return (
    <IntegratedAiChat 
      systemContext={systemContext} 
      onInterceptMessage={handleIntercept} 
    />
  );
}