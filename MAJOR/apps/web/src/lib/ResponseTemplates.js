export const formatList = (items) => {
  if (!items || items.length === 0) return '• None recorded';
  if (typeof items === 'string') return `• ${items}`;
  if (Array.isArray(items)) {
    return items.map(item => {
      if (typeof item === 'object') return `• ${item.name || item.condition || JSON.stringify(item)}`;
      return `• ${item}`;
    }).join('\n');
  }
  return `• ${items}`;
};

export const formatResponse = (intent, context) => {
  const hasData = context && Object.keys(context).length > 0;
  
  if (!hasData && intent !== 'general') {
    return "I don't have any recent health assessment data for you yet. Please complete a health check so I can provide personalized insights!";
  }

  switch(intent) {
    case 'risk': 
      return `Based on your latest assessment, your current risk level is **${context.riskLevel || 'Unknown'}**. Your overall health score is ${context.healthScore || 'N/A'}/100.`;
    
    case 'disease': 
      return `Your assessment indicates a potential risk for **${context.predictedDisease || 'General Health Issues'}**. Please note this is an AI prediction and should be verified by a doctor.`;
    
    case 'medicine': 
      return `Here is what I have in your medical history regarding medications:\n${formatList(context.medicalHistory?.map(m => m.medication).filter(Boolean) || [])}`;
    
    case 'diet': 
      return `For your condition (${context.predictedDisease || 'general well-being'}), it's usually recommended to maintain a balanced diet. Have you checked your daily Health Coach tips on the dashboard?`;
    
    case 'precaution': 
      return `Given your risk level (${context.riskLevel || 'Unknown'}), you should monitor your symptoms closely. If you experience sudden worsening, please seek emergency care immediately.`;
    
    case 'report': 
      return `Your latest health score is **${context.healthScore || 'N/A'}/100**. This assessment was recorded on ${context.timestamp ? new Date(context.timestamp).toLocaleDateString() : 'recently'}.`;
    
    case 'specialist': 
      return `Based on your symptoms and predicted condition, consulting a **${context.specialist || 'General Physician'}** would be the best next step. You can use the Hospital Finder to locate one near you.`;
    
    case 'improvement': 
      return `To improve your health score of ${context.healthScore || 'N/A'}, try following the daily lifestyle tips, staying active, and keeping up with any prescribed treatments. You can use the What-If Simulation tool to see how changes will help!`;
    
    case 'general':
      return `Hello! I'm MediBot. I can answer questions about your health score, risk level, predicted conditions, and recommend next steps based on your data. What would you like to know?`;
      
    case 'fallback': 
    default: 
      return null; // Return null to let the AI handle the complex/unknown queries dynamically
  }
};

export const addDisclaimers = (response) => {
  if (!response) return response;
  return `${response}\n\n*Disclaimer: I am an AI assistant, not a doctor. Always consult a healthcare professional for medical advice.*`;
};