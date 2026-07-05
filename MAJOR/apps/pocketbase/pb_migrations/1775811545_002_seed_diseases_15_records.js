/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("diseases");

  const record0 = new Record(collection);
    record0.set("name", "Hypertension");
    record0.set("description", "High blood pressure condition affecting blood vessel walls");
    record0.set("primary_symptoms", ["High blood pressure readings", "Headaches", "Shortness of breath"]);
    record0.set("secondary_symptoms", ["Dizziness", "Chest pain", "Fatigue", "Nosebleeds"]);
    record0.set("risk_factors", ["Age over 60", "Family history", "Obesity", "High sodium diet", "Stress", "Sedentary lifestyle"]);
    record0.set("age_groups", ["Adults 18+", "More common 40+"]);
    record0.set("gender_prevalence", "Slightly higher in males before age 55, then higher in females");
    record0.set("associated_conditions", ["Heart disease", "Stroke", "Kidney disease", "Diabetes"]);
    record0.set("severity_indicators", ["Systolic >180 mmHg", "Diastolic >120 mmHg", "Organ damage signs"]);
    record0.set("typical_progression", "Often asymptomatic initially, gradually damages organs over years if untreated");
  try {
    app.save(record0);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record1 = new Record(collection);
    record1.set("name", "Diabetes");
    record1.set("description", "Metabolic disorder affecting blood sugar regulation");
    record1.set("primary_symptoms", ["Increased thirst", "Frequent urination", "Fatigue", "Blurred vision"]);
    record1.set("secondary_symptoms", ["Slow wound healing", "Tingling in extremities", "Unexplained weight loss", "Irritability"]);
    record1.set("risk_factors", ["Family history", "Obesity", "Sedentary lifestyle", "Age over 45", "High blood pressure"]);
    record1.set("age_groups", ["Can occur at any age", "Type 2 more common 45+"]);
    record1.set("gender_prevalence", "Slightly higher in males overall");
    record1.set("associated_conditions", ["Heart disease", "Kidney disease", "Neuropathy", "Retinopathy"]);
    record1.set("severity_indicators", ["Fasting glucose >126 mg/dL", "HbA1c >6.5%", "Complications present"]);
    record1.set("typical_progression", "Gradual onset in Type 2, can develop complications over 5-10 years if uncontrolled");
  try {
    app.save(record1);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record2 = new Record(collection);
    record2.set("name", "Asthma");
    record2.set("description", "Chronic inflammatory airway disease causing breathing difficulties");
    record2.set("primary_symptoms", ["Wheezing", "Shortness of breath", "Chest tightness", "Coughing"]);
    record2.set("secondary_symptoms", ["Difficulty sleeping", "Fatigue", "Anxiety", "Reduced exercise tolerance"]);
    record2.set("risk_factors", ["Family history", "Allergies", "Air pollution", "Smoking exposure", "Obesity"]);
    record2.set("age_groups", ["Often starts in childhood", "Can develop at any age"]);
    record2.set("gender_prevalence", "More common in boys as children, more common in women as adults");
    record2.set("associated_conditions", ["Allergic rhinitis", "Eczema", "GERD"]);
    record2.set("severity_indicators", ["Frequent attacks", "Night symptoms", "Peak flow <80%"]);
    record2.set("typical_progression", "Variable course, can improve or worsen with triggers and treatment adherence");
  try {
    app.save(record2);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record3 = new Record(collection);
    record3.set("name", "Pneumonia");
    record3.set("description", "Lung infection causing inflammation and fluid accumulation");
    record3.set("primary_symptoms", ["Cough with phlegm", "Fever", "Shortness of breath", "Chest pain"]);
    record3.set("secondary_symptoms", ["Chills", "Fatigue", "Headache", "Muscle aches"]);
    record3.set("risk_factors", ["Smoking", "Weakened immunity", "Chronic lung disease", "Age extremes", "Recent viral infection"]);
    record3.set("age_groups", ["Infants and elderly at higher risk", "Can occur at any age"]);
    record3.set("gender_prevalence", "Slightly higher in males");
    record3.set("associated_conditions", ["COPD", "Heart disease", "Diabetes"]);
    record3.set("severity_indicators", ["Oxygen saturation <90%", "Respiratory rate >30", "Altered mental status"]);
    record3.set("typical_progression", "Acute onset, can progress rapidly if untreated, recovery typically 2-4 weeks");
  try {
    app.save(record3);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record4 = new Record(collection);
    record4.set("name", "Migraine");
    record4.set("description", "Severe neurological condition causing intense headaches");
    record4.set("primary_symptoms", ["Severe throbbing headache", "Nausea", "Sensitivity to light", "Sensitivity to sound"]);
    record4.set("secondary_symptoms", ["Vomiting", "Aura (visual disturbances)", "Tingling", "Weakness"]);
    record4.set("risk_factors", ["Family history", "Hormonal changes", "Stress", "Sleep disruption", "Certain foods"]);
    record4.set("age_groups", ["Typically 15-55 years", "Peak in 30s-40s"]);
    record4.set("gender_prevalence", "3 times more common in women");
    record4.set("associated_conditions", ["Depression", "Anxiety", "Sleep disorders"]);
    record4.set("severity_indicators", ["Frequency >4 per month", "Disability lasting >72 hours", "Status migrainosus"]);
    record4.set("typical_progression", "Episodic pattern, can increase in frequency with age or stress");
  try {
    app.save(record4);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record5 = new Record(collection);
    record5.set("name", "Gastroenteritis");
    record5.set("description", "Inflammation of stomach and intestines causing digestive upset");
    record5.set("primary_symptoms", ["Diarrhea", "Vomiting", "Abdominal cramps", "Nausea"]);
    record5.set("secondary_symptoms", ["Fever", "Loss of appetite", "Dehydration", "Weakness"]);
    record5.set("risk_factors", ["Contaminated food/water", "Poor hygiene", "Viral exposure", "Weakened immunity"]);
    record5.set("age_groups", ["All ages affected", "More severe in young children and elderly"]);
    record5.set("gender_prevalence", "Equal prevalence");
    record5.set("associated_conditions", ["Dehydration", "Electrolyte imbalance"]);
    record5.set("severity_indicators", ["Severe dehydration", "Bloody stools", "High fever >39C"]);
    record5.set("typical_progression", "Acute onset, usually resolves within 1-7 days with supportive care");
  try {
    app.save(record5);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record6 = new Record(collection);
    record6.set("name", "Thyroid Disorder");
    record6.set("description", "Dysfunction of thyroid gland affecting metabolism");
    record6.set("primary_symptoms", ["Fatigue", "Weight changes", "Temperature sensitivity", "Mood changes"]);
    record6.set("secondary_symptoms", ["Hair loss", "Dry skin", "Constipation or diarrhea", "Irregular heartbeat"]);
    record6.set("risk_factors", ["Family history", "Autoimmune disease", "Iodine deficiency", "Radiation exposure", "Female gender"]);
    record6.set("age_groups", ["Can occur at any age", "More common in women"]);
    record6.set("gender_prevalence", "5-8 times more common in women");
    record6.set("associated_conditions", ["Autoimmune disease", "Heart disease", "Osteoporosis"]);
    record6.set("severity_indicators", ["TSH >10 or <0.1", "Severe symptoms", "Cardiac complications"]);
    record6.set("typical_progression", "Chronic condition requiring lifelong management");
  try {
    app.save(record6);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record7 = new Record(collection);
    record7.set("name", "UTI");
    record7.set("description", "Urinary tract infection affecting bladder and urethra");
    record7.set("primary_symptoms", ["Painful urination", "Frequent urination", "Urgency", "Cloudy urine"]);
    record7.set("secondary_symptoms", ["Lower abdominal pain", "Fever", "Back pain", "Nausea"]);
    record7.set("risk_factors", ["Female gender", "Sexual activity", "Urinary retention", "Catheter use", "Pregnancy"]);
    record7.set("age_groups", ["All ages", "More common in women"]);
    record7.set("gender_prevalence", "10 times more common in women");
    record7.set("associated_conditions", ["Kidney infection", "Sepsis if untreated"]);
    record7.set("severity_indicators", ["Fever >38.5C", "Flank pain", "Systemic symptoms"]);
    record7.set("typical_progression", "Acute onset, resolves with antibiotics in 3-7 days");
  try {
    app.save(record7);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record8 = new Record(collection);
    record8.set("name", "Allergic Rhinitis");
    record8.set("description", "Allergic inflammation of nasal passages");
    record8.set("primary_symptoms", ["Nasal congestion", "Sneezing", "Itchy nose", "Runny nose"]);
    record8.set("secondary_symptoms", ["Itchy eyes", "Watery eyes", "Postnasal drip", "Cough"]);
    record8.set("risk_factors", ["Family history of allergies", "Allergen exposure", "Asthma", "Eczema"]);
    record8.set("age_groups", ["Can start in childhood", "Peak in teens and young adults"]);
    record8.set("gender_prevalence", "Equal prevalence");
    record8.set("associated_conditions", ["Asthma", "Sinusitis", "Sleep apnea"]);
    record8.set("severity_indicators", ["Symptoms >4 days/week", "Symptoms >4 weeks", "Sleep disruption"]);
    record8.set("typical_progression", "Chronic condition, seasonal or perennial depending on triggers");
  try {
    app.save(record8);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record9 = new Record(collection);
    record9.set("name", "Anxiety Disorder");
    record9.set("description", "Mental health condition characterized by excessive worry");
    record9.set("primary_symptoms", ["Excessive worry", "Restlessness", "Difficulty concentrating", "Irritability"]);
    record9.set("secondary_symptoms", ["Sleep disturbance", "Muscle tension", "Fatigue", "Panic attacks"]);
    record9.set("risk_factors", ["Family history", "Stress", "Trauma", "Substance use", "Medical conditions"]);
    record9.set("age_groups", ["Typically 15-55 years", "Can occur at any age"]);
    record9.set("gender_prevalence", "Twice as common in women");
    record9.set("associated_conditions", ["Depression", "Sleep disorders", "Substance abuse"]);
    record9.set("severity_indicators", ["Symptoms >6 months", "Significant functional impairment", "Panic attacks"]);
    record9.set("typical_progression", "Chronic condition, fluctuates with stress and life events");
  try {
    app.save(record9);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record10 = new Record(collection);
    record10.set("name", "Common Cold");
    record10.set("description", "Viral respiratory infection affecting upper airways");
    record10.set("primary_symptoms", ["Runny nose", "Sneezing", "Sore throat", "Cough"]);
    record10.set("secondary_symptoms", ["Mild fever", "Headache", "Fatigue", "Watery eyes"]);
    record10.set("risk_factors", ["Viral exposure", "Cold weather", "Stress", "Poor sleep", "Crowded environments"]);
    record10.set("age_groups", ["All ages", "More frequent in children"]);
    record10.set("gender_prevalence", "Equal prevalence");
    record10.set("associated_conditions", ["Sinusitis", "Otitis media", "Secondary bacterial infection"]);
    record10.set("severity_indicators", ["High fever >38.5C", "Severe symptoms", "Symptoms >10 days"]);
    record10.set("typical_progression", "Acute onset, typically resolves in 7-10 days");
  try {
    app.save(record10);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record11 = new Record(collection);
    record11.set("name", "Influenza");
    record11.set("description", "Viral respiratory infection causing systemic illness");
    record11.set("primary_symptoms", ["High fever", "Cough", "Body aches", "Fatigue"]);
    record11.set("secondary_symptoms", ["Sore throat", "Headache", "Chills", "Shortness of breath"]);
    record11.set("risk_factors", ["Viral exposure", "Weakened immunity", "Age extremes", "Chronic disease", "Pregnancy"]);
    record11.set("age_groups", ["All ages", "Severe in <5 years and >65 years"]);
    record11.set("gender_prevalence", "Equal prevalence");
    record11.set("associated_conditions", ["Pneumonia", "Myocarditis", "Encephalitis"]);
    record11.set("severity_indicators", ["High fever >39C", "Severe symptoms", "Respiratory distress"]);
    record11.set("typical_progression", "Acute onset, typically 3-7 days of severe symptoms, recovery 1-2 weeks");
  try {
    app.save(record11);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record12 = new Record(collection);
    record12.set("name", "Bronchitis");
    record12.set("description", "Inflammation of bronchial tubes causing persistent cough");
    record12.set("primary_symptoms", ["Persistent cough", "Mucus production", "Fatigue", "Shortness of breath"]);
    record12.set("secondary_symptoms", ["Mild fever", "Chest discomfort", "Wheezing", "Sore throat"]);
    record12.set("risk_factors", ["Smoking", "Air pollution", "Recent viral infection", "Weakened immunity"]);
    record12.set("age_groups", ["All ages", "More common in smokers"]);
    record12.set("gender_prevalence", "Slightly higher in males who smoke");
    record12.set("associated_conditions", ["COPD", "Asthma", "Pneumonia"]);
    record12.set("severity_indicators", ["Cough >3 weeks", "Hemoptysis", "Respiratory distress"]);
    record12.set("typical_progression", "Acute form resolves in 2-3 weeks, chronic form persists >3 months");
  try {
    app.save(record12);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record13 = new Record(collection);
    record13.set("name", "Acid Reflux");
    record13.set("description", "Gastroesophageal reflux disease causing heartburn");
    record13.set("primary_symptoms", ["Heartburn", "Regurgitation", "Chest pain", "Difficulty swallowing"]);
    record13.set("secondary_symptoms", ["Nausea", "Bloating", "Belching", "Sore throat"]);
    record13.set("risk_factors", ["Obesity", "Pregnancy", "Smoking", "Alcohol", "Spicy foods", "Large meals"]);
    record13.set("age_groups", ["Can occur at any age", "More common 40+"]);
    record13.set("gender_prevalence", "Slightly higher in males");
    record13.set("associated_conditions", ["Barrett's esophagus", "Esophageal cancer", "Asthma"]);
    record13.set("severity_indicators", ["Symptoms >2 days/week", "Nighttime symptoms", "Complications present"]);
    record13.set("typical_progression", "Chronic condition, symptoms worsen with triggers, can lead to complications");
  try {
    app.save(record13);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record14 = new Record(collection);
    record14.set("name", "Anemia");
    record14.set("description", "Condition of insufficient red blood cells or hemoglobin");
    record14.set("primary_symptoms", ["Fatigue", "Weakness", "Shortness of breath", "Pale skin"]);
    record14.set("secondary_symptoms", ["Dizziness", "Headache", "Cold hands/feet", "Difficulty concentrating"]);
    record14.set("risk_factors", ["Iron deficiency", "B12 deficiency", "Chronic disease", "Blood loss", "Genetic factors"]);
    record14.set("age_groups", ["All ages", "More common in women of childbearing age"]);
    record14.set("gender_prevalence", "More common in women due to menstruation");
    record14.set("associated_conditions", ["Heart disease", "Kidney disease", "Malabsorption disorders"]);
    record14.set("severity_indicators", ["Hemoglobin <7 g/dL", "Severe symptoms", "Cardiac complications"]);
    record14.set("typical_progression", "Depends on cause, can be acute or chronic, improves with treatment");
  try {
    app.save(record14);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }
}, (app) => {
  // Rollback: record IDs not known, manual cleanup needed
})