export const detectIntent = (message) => {
  if (!message) return 'fallback';
  
  const msg = message.toLowerCase();
  
  if (msg.includes('risk') || msg.includes('danger') || msg.includes('severe')) {
    return 'risk';
  }
  if (msg.includes('disease') || msg.includes('condition') || msg.includes('predicted') || msg.includes('diagnosis')) {
    return 'disease';
  }
  if (msg.includes('medicine') || msg.includes('pill') || msg.includes('drug') || msg.includes('medication')) {
    return 'medicine';
  }
  if (msg.includes('diet') || msg.includes('food') || msg.includes('eat') || msg.includes('meal')) {
    return 'diet';
  }
  if (msg.includes('precaution') || msg.includes('prevent') || msg.includes('avoid') || msg.includes('care')) {
    return 'precaution';
  }
  if (msg.includes('report') || msg.includes('result') || msg.includes('score') || msg.includes('status')) {
    return 'report';
  }
  if (msg.includes('specialist') || msg.includes('doctor') || msg.includes('consult') || msg.includes('visit')) {
    return 'specialist';
  }
  if (msg.includes('improve') || msg.includes('better') || msg.includes('healthier') || msg.includes('lifestyle')) {
    return 'improvement';
  }
  if (msg.includes('hello') || msg.includes('hi') || msg.includes('hey')) {
    return 'general';
  }
  
  return 'fallback';
};