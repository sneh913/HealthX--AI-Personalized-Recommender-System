import { Router } from 'express';
import pb from '../utils/pocketbaseClient.js';
import logger from '../utils/logger.js';

const router = Router();

// Disease prediction scoring algorithm
const calculateSymptomScore = (userSymptoms, disease) => {
  let score = 0;

  userSymptoms.forEach((userSymptom) => {
    const primaryMatch = disease.primary_symptoms?.includes(userSymptom.name);
    const secondaryMatch = disease.secondary_symptoms?.includes(userSymptom.name);

    if (primaryMatch) {
      score += 25;
    } else if (secondaryMatch) {
      score += 15;
    }

    // Severity bonus
    const severityBonus = {
      Mild: 5,
      Moderate: 10,
      Severe: 15,
    };
    score += severityBonus[userSymptom.severity] || 0;

    // Duration bonus
    const durationBonus = {
      Recent: 5,
      Ongoing: 10,
    };
    score += durationBonus[userSymptom.duration] || 0;
  });

  return Math.min(score, 100);
};

const calculateMedicalDataScore = (medicalData, disease, userAge, userGender, userFamilyHistory, userLifestyle) => {
  let score = 0;

  // Existing conditions
  if (medicalData.existing_conditions && medicalData.existing_conditions.length > 0) {
    const relatedConditions = medicalData.existing_conditions.filter((condition) =>
      disease.related_conditions?.includes(condition)
    );
    score += relatedConditions.length * 20;
  }

  // Medical parameters
  const abnormalParams = [];
  if (medicalData.BP && medicalData.BP > 140) abnormalParams.push('BP');
  if (medicalData.glucose && medicalData.glucose > 126) abnormalParams.push('glucose');
  if (medicalData.cholesterol && medicalData.cholesterol > 200) abnormalParams.push('cholesterol');

  score += abnormalParams.length * 15;

  // Age factor
  if (disease.age_groups && disease.age_groups.length > 0) {
    const ageInRange = disease.age_groups.some((range) => {
      const [min, max] = range.split('-').map(Number);
      return userAge >= min && userAge <= max;
    });
    if (ageInRange) score += 10;
  }

  // Gender factor
  if (disease.gender_specific && disease.gender_specific === userGender) {
    score += 10;
  }

  // Family history
  if (userFamilyHistory && userFamilyHistory.length > 0) {
    const relevantHistory = userFamilyHistory.filter((condition) =>
      disease.related_conditions?.includes(condition)
    );
    score += relevantHistory.length * 15;
  }

  // Lifestyle risk
  if (userLifestyle) {
    let lifestyleRisk = 0;
    if (userLifestyle.smoking === 'Yes') lifestyleRisk += 5;
    if (userLifestyle.alcohol === 'Yes') lifestyleRisk += 5;
    if (userLifestyle.exercise === 'No' || userLifestyle.exercise === 'Minimal') lifestyleRisk += 5;
    if (lifestyleRisk >= 10) score += 10;
  }

  return Math.min(score, 100);
};

const generateKeyFactors = (userSymptoms, disease, medicalData, userAge, userGender, userFamilyHistory, userLifestyle) => {
  const factors = [];

  // Symptom factors
  const matchedPrimary = userSymptoms.filter((s) => disease.primary_symptoms?.includes(s.name));
  if (matchedPrimary.length > 0) {
    factors.push(`${matchedPrimary.length} primary symptom(s) match`);
  }

  const matchedSecondary = userSymptoms.filter((s) => disease.secondary_symptoms?.includes(s.name));
  if (matchedSecondary.length > 0) {
    factors.push(`${matchedSecondary.length} secondary symptom(s) match`);
  }

  // Severe symptoms
  const severeSymptoms = userSymptoms.filter((s) => s.severity === 'Severe');
  if (severeSymptoms.length > 0) {
    factors.push(`${severeSymptoms.length} severe symptom(s)`);
  }

  // Medical conditions
  if (medicalData.existing_conditions && medicalData.existing_conditions.length > 0) {
    const relatedConditions = medicalData.existing_conditions.filter((condition) =>
      disease.related_conditions?.includes(condition)
    );
    if (relatedConditions.length > 0) {
      factors.push(`Related condition(s): ${relatedConditions.join(', ')}`);
    }
  }

  // Abnormal parameters
  const abnormalParams = [];
  if (medicalData.BP && medicalData.BP > 140) abnormalParams.push('High BP');
  if (medicalData.glucose && medicalData.glucose > 126) abnormalParams.push('High glucose');
  if (medicalData.cholesterol && medicalData.cholesterol > 200) abnormalParams.push('High cholesterol');
  if (abnormalParams.length > 0) {
    factors.push(`Abnormal parameters: ${abnormalParams.join(', ')}`);
  }

  // Age factor
  if (disease.age_groups && disease.age_groups.length > 0) {
    const ageInRange = disease.age_groups.some((range) => {
      const [min, max] = range.split('-').map(Number);
      return userAge >= min && userAge <= max;
    });
    if (ageInRange) {
      factors.push(`Age group (${userAge} years) is at risk`);
    }
  }

  // Gender factor
  if (disease.gender_specific && disease.gender_specific === userGender) {
    factors.push(`Gender-specific risk factor`);
  }

  // Family history
  if (userFamilyHistory && userFamilyHistory.length > 0) {
    const relevantHistory = userFamilyHistory.filter((condition) =>
      disease.related_conditions?.includes(condition)
    );
    if (relevantHistory.length > 0) {
      factors.push(`Family history: ${relevantHistory.join(', ')}`);
    }
  }

  // Lifestyle
  if (userLifestyle) {
    const lifestyleFactors = [];
    if (userLifestyle.smoking === 'Yes') lifestyleFactors.push('Smoking');
    if (userLifestyle.alcohol === 'Yes') lifestyleFactors.push('Alcohol consumption');
    if (userLifestyle.exercise === 'No' || userLifestyle.exercise === 'Minimal') lifestyleFactors.push('Sedentary lifestyle');
    if (lifestyleFactors.length > 0) {
      factors.push(`Lifestyle risk: ${lifestyleFactors.join(', ')}`);
    }
  }

  return factors.slice(0, 5); // Return top 5 factors
};

router.post('/', async (req, res) => {
  const { symptoms, medical_parameters, existing_conditions, age, gender, family_history, lifestyle } = req.body;

  // Validate required fields
  if (!symptoms || !Array.isArray(symptoms) || symptoms.length === 0) {
    return res.status(400).json({ error: 'symptoms array is required and must not be empty' });
  }
  if (!medical_parameters || typeof medical_parameters !== 'object') {
    return res.status(400).json({ error: 'medical_parameters object is required' });
  }
  if (typeof age !== 'number' || age < 0 || age > 150) {
    return res.status(400).json({ error: 'age must be a valid number between 0 and 150' });
  }
  if (!gender || typeof gender !== 'string') {
    return res.status(400).json({ error: 'gender string is required' });
  }

  // Fetch all diseases from PocketBase
  const diseases = await pb.collection('diseases').getFullList();

  if (!diseases || diseases.length === 0) {
    throw new Error('No diseases found in database');
  }

  // Calculate scores for each disease
  const predictions = diseases.map((disease) => {
    const symptomScore = calculateSymptomScore(symptoms, disease);
    const medicalScore = calculateMedicalDataScore(
      medical_parameters,
      disease,
      age,
      gender,
      family_history || [],
      lifestyle || {}
    );

    const finalScore = symptomScore * 0.6 + medicalScore * 0.4;

    // Determine risk level
    let riskLevel = 'LOW';
    if (finalScore > 70) {
      riskLevel = 'HIGH';
    } else if (finalScore > 30) {
      riskLevel = 'MEDIUM';
    }

    // Generate key factors
    const keyFactors = generateKeyFactors(
      symptoms,
      disease,
      medical_parameters,
      age,
      gender,
      family_history || [],
      lifestyle || {}
    );

    return {
      disease: {
        name: disease.name,
        description: disease.description,
      },
      score: Math.round(finalScore * 100) / 100,
      confidence: Math.round(finalScore),
      riskLevel,
      keyFactors,
    };
  });

  // Sort by score descending and return top 3
  const topPredictions = predictions.sort((a, b) => b.score - a.score).slice(0, 3);

  logger.info(`Disease prediction completed for user. Top prediction: ${topPredictions[0]?.disease.name}`);

  res.json(topPredictions);
});

export default router;