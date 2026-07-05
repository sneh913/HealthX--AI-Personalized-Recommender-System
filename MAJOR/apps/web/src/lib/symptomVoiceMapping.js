/**
 * Comprehensive mapping of common spoken words/phrases to standardized symptom names.
 */
export const SYMPTOM_MAPPING = {
  // General
  'fever': 'Fever',
  'temperature': 'Fever',
  'hot': 'Fever',
  'fatigue': 'Fatigue',
  'tired': 'Fatigue',
  'exhausted': 'Fatigue',
  'weak': 'Fatigue',
  'chills': 'Chills',
  'shivering': 'Chills',
  'sweating': 'Night sweats',
  'night sweats': 'Night sweats',
  'weight loss': 'Weight loss',
  'losing weight': 'Weight loss',
  'weight gain': 'Weight gain',
  'gaining weight': 'Weight gain',

  // Respiratory
  'cough': 'Cough',
  'coughing': 'Cough',
  'shortness of breath': 'Shortness of breath',
  'breathless': 'Shortness of breath',
  'hard to breathe': 'Shortness of breath',
  'wheezing': 'Wheezing',
  'sore throat': 'Sore throat',
  'throat pain': 'Sore throat',
  'runny nose': 'Runny nose',
  'stuffy nose': 'Runny nose',
  'sneezing': 'Sneezing',
  'congestion': 'Runny nose',

  // Cardiovascular
  'chest pain': 'Chest pain',
  'chest pressure': 'Chest pain',
  'heart pounding': 'Palpitations',
  'palpitations': 'Palpitations',
  'fast heart': 'Palpitations',
  'swollen legs': 'Swelling in legs',
  'swelling': 'Swelling in legs',
  'fainting': 'Fainting',
  'passed out': 'Fainting',

  // Digestive
  'nausea': 'Nausea',
  'feel sick': 'Nausea',
  'vomiting': 'Vomiting',
  'throwing up': 'Vomiting',
  'puke': 'Vomiting',
  'diarrhea': 'Diarrhea',
  'loose motions': 'Diarrhea',
  'constipation': 'Constipation',
  'stomach ache': 'Abdominal pain',
  'stomach pain': 'Abdominal pain',
  'belly pain': 'Abdominal pain',
  'abdominal pain': 'Abdominal pain',
  'heartburn': 'Heartburn',
  'acidity': 'Heartburn',
  'acid reflux': 'Heartburn',

  // Neurological
  'headache': 'Headache',
  'head ache': 'Headache',
  'head hurting': 'Headache',
  'migraine': 'Headache',
  'dizziness': 'Dizziness',
  'dizzy': 'Dizziness',
  'spinning': 'Dizziness',
  'numbness': 'Numbness',
  'numb': 'Numbness',
  'tingling': 'Tingling',
  'pins and needles': 'Tingling',
  'confusion': 'Confusion',
  'confused': 'Confusion',
  'memory loss': 'Memory loss',
  'forgetting': 'Memory loss',

  // Musculoskeletal
  'joint pain': 'Joint pain',
  'joints hurt': 'Joint pain',
  'muscle ache': 'Muscle ache',
  'muscle pain': 'Muscle ache',
  'body ache': 'Muscle ache',
  'back pain': 'Back pain',
  'backache': 'Back pain',
  'stiffness': 'Stiffness',
  'stiff': 'Stiffness',

  // Skin
  'rash': 'Rash',
  'itching': 'Itching',
  'itchy': 'Itching',
  'dry skin': 'Dry skin',

  // Other
  'frequent urination': 'Frequent urination',
  'peeing a lot': 'Frequent urination',
  'thirsty': 'Excessive thirst',
  'excessive thirst': 'Excessive thirst',
  'vision changes': 'Vision changes',
  'blurry vision': 'Vision changes',
  'hearing loss': 'Hearing loss',
  'nervous': 'Nervousness',
  'anxious': 'Anxiety',
  'restless': 'Restlessness'
};

/**
 * Extracts and maps standardized symptoms from spoken text.
 * @param {string} spokenText - The transcribed text from voice input
 * @returns {string[]} Array of matched standardized symptom names
 */
export const matchSymptomFromVoice = (spokenText) => {
  if (!spokenText) return [];
  
  const normalizedText = spokenText.toLowerCase();
  const matchedSymptoms = new Set();

  // Sort keys by length descending to match longer phrases first (e.g. "shortness of breath" before "breath")
  const phrases = Object.keys(SYMPTOM_MAPPING).sort((a, b) => b.length - a.length);

  let remainingText = normalizedText;

  for (const phrase of phrases) {
    if (remainingText.includes(phrase)) {
      matchedSymptoms.add(SYMPTOM_MAPPING[phrase]);
      // Remove the matched phrase so we don't double match partials
      remainingText = remainingText.replace(phrase, '');
    }
  }

  return Array.from(matchedSymptoms);
};