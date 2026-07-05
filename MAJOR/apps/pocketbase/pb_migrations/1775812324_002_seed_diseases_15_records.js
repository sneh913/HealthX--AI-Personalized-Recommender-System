/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("diseases");

  const record0 = new Record(collection);
    record0.set("name", "Hypertension");
    record0.set("description", "High blood pressure condition affecting blood vessel walls");
    record0.set("primary_symptoms", ["High blood pressure readings", "Headaches", "Shortness of breath"]);
    record0.set("secondary_symptoms", ["Dizziness", "Chest pain", "Vision problems"]);
    record0.set("risk_factors", ["Age over 60", "Family history", "Obesity", "High sodium diet", "Stress"]);
    record0.set("age_groups", ["Adults 18+", "More common in 40+"]);
    record0.set("gender_prevalence", "Slightly more common in men before age 65, then more common in women");
    record0.set("associated_conditions", ["Heart disease", "Stroke", "Kidney disease", "Diabetes"]);
    record0.set("severity_indicators", ["Systolic BP > 180", "Diastolic BP > 120", "Organ damage"]);
    record0.set("typical_progression", "Develops gradually over years, can lead to serious complications if untreated");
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
    record1.set("secondary_symptoms", ["Slow wound healing", "Numbness in extremities", "Unexplained weight loss"]);
    record1.set("risk_factors", ["Family history", "Obesity", "Sedentary lifestyle", "Age over 45", "High blood pressure"]);
    record1.set("age_groups", ["Can occur at any age", "Type 2 more common in 45+"]);
    record1.set("gender_prevalence", "Slightly more common in men");
    record1.set("associated_conditions", ["Heart disease", "Kidney disease", "Neuropathy", "Retinopathy"]);
    record1.set("severity_indicators", ["Fasting glucose > 126 mg/dL", "HbA1c > 6.5%", "Complications present"]);
    record1.set("typical_progression", "Type 2 develops gradually, complications can develop over 10-15 years");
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
    record2.set("secondary_symptoms", ["Difficulty sleeping", "Fatigue", "Anxiety"]);
    record2.set("risk_factors", ["Family history", "Allergies", "Air pollution", "Smoking exposure", "Obesity"]);
    record2.set("age_groups", ["Often starts in childhood", "Can develop at any age"]);
    record2.set("gender_prevalence", "More common in boys as children, more common in women as adults");
    record2.set("associated_conditions", ["Allergies", "Eczema", "Rhinitis"]);
    record2.set("severity_indicators", ["Frequent attacks", "Nighttime symptoms", "Activity limitation"]);
    record2.set("typical_progression", "Can be intermittent or persistent, severity varies widely");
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
    record3.set("description", "Lung infection causing inflammation of air sacs");
    record3.set("primary_symptoms", ["Cough with phlegm", "Fever", "Chest pain", "Shortness of breath"]);
    record3.set("secondary_symptoms", ["Fatigue", "Headache", "Muscle aches", "Chills"]);
    record3.set("risk_factors", ["Recent respiratory infection", "Smoking", "Weak immune system", "Age over 65"]);
    record3.set("age_groups", ["Can occur at any age", "More severe in elderly and young children"]);
    record3.set("gender_prevalence", "Slightly more common in men");
    record3.set("associated_conditions", ["COPD", "Heart disease", "Diabetes"]);
    record3.set("severity_indicators", ["High fever", "Severe dyspnea", "Altered mental status"]);
    record3.set("typical_progression", "Acute onset, can progress rapidly if untreated");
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
    record4.set("description", "Severe headache disorder with neurological symptoms");
    record4.set("primary_symptoms", ["Severe throbbing headache", "Nausea", "Sensitivity to light", "Sensitivity to sound"]);
    record4.set("secondary_symptoms", ["Vomiting", "Aura (visual disturbances)", "Tingling sensations"]);
    record4.set("risk_factors", ["Family history", "Hormonal changes", "Stress", "Sleep deprivation", "Certain foods"]);
    record4.set("age_groups", ["Often starts in teens or 20s", "Peak incidence 30-40 years"]);
    record4.set("gender_prevalence", "More common in women (3:1 ratio)");
    record4.set("associated_conditions", ["Depression", "Anxiety", "Sleep disorders"]);
    record4.set("severity_indicators", ["Frequency > 4 per month", "Severe disability", "Status migrainosus"]);
    record4.set("typical_progression", "Episodic, can become chronic with frequent attacks");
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
    record5.set("description", "Inflammation of stomach and intestines due to infection");
    record5.set("primary_symptoms", ["Diarrhea", "Vomiting", "Abdominal cramps", "Nausea"]);
    record5.set("secondary_symptoms", ["Fever", "Loss of appetite", "Dehydration", "Muscle aches"]);
    record5.set("risk_factors", ["Contaminated food/water", "Poor hygiene", "Close contact with infected person"]);
    record5.set("age_groups", ["Can occur at any age", "More severe in young children and elderly"]);
    record5.set("gender_prevalence", "Equal prevalence");
    record5.set("associated_conditions", ["Dehydration", "Electrolyte imbalance"]);
    record5.set("severity_indicators", ["Severe dehydration", "Bloody stools", "High fever"]);
    record5.set("typical_progression", "Acute onset, usually resolves within 1-3 days");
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
    record6.set("risk_factors", ["Family history", "Autoimmune disease", "Iodine deficiency", "Radiation exposure"]);
    record6.set("age_groups", ["Can occur at any age", "More common in women"]);
    record6.set("gender_prevalence", "Much more common in women (5-8:1 ratio)");
    record6.set("associated_conditions", ["Autoimmune diseases", "Depression", "Heart disease"]);
    record6.set("severity_indicators", ["Extreme TSH levels", "Thyroid storm", "Myxedema"]);
    record6.set("typical_progression", "Develops gradually, requires lifelong management");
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
    record7.set("description", "Urinary tract infection affecting bladder or urethra");
    record7.set("primary_symptoms", ["Painful urination", "Frequent urination", "Urgency", "Cloudy urine"]);
    record7.set("secondary_symptoms", ["Lower abdominal pain", "Fever", "Back pain"]);
    record7.set("risk_factors", ["Female gender", "Sexual activity", "Urinary retention", "Catheter use"]);
    record7.set("age_groups", ["Can occur at any age", "More common in women"]);
    record7.set("gender_prevalence", "Much more common in women");
    record7.set("associated_conditions", ["Kidney stones", "Prostate issues", "Diabetes"]);
    record7.set("severity_indicators", ["Fever > 38.5\u00b0C", "Flank pain", "Sepsis"]);
    record7.set("typical_progression", "Acute onset, responds well to antibiotics");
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
    record8.set("risk_factors", ["Family history of allergies", "Pollen exposure", "Pet dander", "Dust mites"]);
    record8.set("age_groups", ["Often starts in childhood", "Can develop at any age"]);
    record8.set("gender_prevalence", "Equal prevalence");
    record8.set("associated_conditions", ["Asthma", "Eczema", "Sinusitis"]);
    record8.set("severity_indicators", ["Severe nasal obstruction", "Sleep disruption", "Frequent infections"]);
    record8.set("typical_progression", "Seasonal or perennial, chronic condition");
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
    record9.set("primary_symptoms", ["Excessive worry", "Restlessness", "Irritability", "Difficulty concentrating"]);
    record9.set("secondary_symptoms", ["Sleep disturbance", "Muscle tension", "Fatigue", "Panic attacks"]);
    record9.set("risk_factors", ["Family history", "Stress", "Trauma", "Caffeine use", "Sleep deprivation"]);
    record9.set("age_groups", ["Often starts in teens or early adulthood", "Can occur at any age"]);
    record9.set("gender_prevalence", "More common in women (2:1 ratio)");
    record9.set("associated_conditions", ["Depression", "Panic disorder", "PTSD"]);
    record9.set("severity_indicators", ["Severe functional impairment", "Suicidal ideation", "Substance abuse"]);
    record9.set("typical_progression", "Can be episodic or chronic, worsens with stress");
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
    record10.set("description", "Viral infection of upper respiratory tract");
    record10.set("primary_symptoms", ["Runny nose", "Sore throat", "Cough", "Sneezing"]);
    record10.set("secondary_symptoms", ["Mild fever", "Headache", "Fatigue", "Nasal congestion"]);
    record10.set("risk_factors", ["Viral exposure", "Cold weather", "Stress", "Poor sleep", "Crowded environments"]);
    record10.set("age_groups", ["Can occur at any age", "More frequent in children"]);
    record10.set("gender_prevalence", "Equal prevalence");
    record10.set("associated_conditions", ["Secondary bacterial infection", "Sinusitis"]);
    record10.set("severity_indicators", ["High fever", "Severe symptoms", "Persistent symptoms"]);
    record10.set("typical_progression", "Acute onset, usually resolves within 7-10 days");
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
    record11.set("description", "Viral respiratory infection caused by influenza virus");
    record11.set("primary_symptoms", ["High fever", "Cough", "Body aches", "Fatigue"]);
    record11.set("secondary_symptoms", ["Sore throat", "Headache", "Chills", "Shortness of breath"]);
    record11.set("risk_factors", ["Viral exposure", "Weak immune system", "Age over 65", "Chronic diseases"]);
    record11.set("age_groups", ["Can occur at any age", "More severe in elderly and young children"]);
    record11.set("gender_prevalence", "Equal prevalence");
    record11.set("associated_conditions", ["Pneumonia", "Myocarditis", "Encephalitis"]);
    record11.set("severity_indicators", ["High fever > 39\u00b0C", "Severe dyspnea", "Altered mental status"]);
    record11.set("typical_progression", "Acute onset, can progress to severe illness");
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
    record12.set("description", "Inflammation of bronchial tubes carrying air to lungs");
    record12.set("primary_symptoms", ["Persistent cough", "Mucus production", "Fatigue", "Shortness of breath"]);
    record12.set("secondary_symptoms", ["Mild fever", "Chest discomfort", "Wheezing", "Sore throat"]);
    record12.set("risk_factors", ["Smoking", "Air pollution", "Recent respiratory infection", "Weak immune system"]);
    record12.set("age_groups", ["Can occur at any age", "More common in smokers"]);
    record12.set("gender_prevalence", "Slightly more common in men");
    record12.set("associated_conditions", ["COPD", "Asthma", "Pneumonia"]);
    record12.set("severity_indicators", ["Persistent cough > 3 weeks", "Hemoptysis", "Severe dyspnea"]);
    record12.set("typical_progression", "Acute or chronic, acute form usually resolves in 2-3 weeks");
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
    record13.set("description", "Gastroesophageal reflux disease causing stomach acid backup");
    record13.set("primary_symptoms", ["Heartburn", "Regurgitation", "Chest pain", "Difficulty swallowing"]);
    record13.set("secondary_symptoms", ["Sore throat", "Hoarseness", "Nausea", "Bloating"]);
    record13.set("risk_factors", ["Obesity", "Pregnancy", "Smoking", "Alcohol use", "Certain foods"]);
    record13.set("age_groups", ["Can occur at any age", "More common in adults"]);
    record13.set("gender_prevalence", "Slightly more common in men");
    record13.set("associated_conditions", ["Barrett's esophagus", "Esophageal cancer", "Asthma"]);
    record13.set("severity_indicators", ["Frequent symptoms", "Severe pain", "Complications present"]);
    record13.set("typical_progression", "Chronic condition, worsens with triggers");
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
    record14.set("description", "Condition with insufficient red blood cells or hemoglobin");
    record14.set("primary_symptoms", ["Fatigue", "Weakness", "Shortness of breath", "Pale skin"]);
    record14.set("secondary_symptoms", ["Dizziness", "Headache", "Cold hands and feet", "Difficulty concentrating"]);
    record14.set("risk_factors", ["Iron deficiency", "Vitamin B12 deficiency", "Chronic disease", "Blood loss"]);
    record14.set("age_groups", ["Can occur at any age", "More common in women of childbearing age"]);
    record14.set("gender_prevalence", "More common in women");
    record14.set("associated_conditions", ["Iron deficiency", "Kidney disease", "Cancer"]);
    record14.set("severity_indicators", ["Hemoglobin < 7 g/dL", "Severe symptoms", "Cardiac complications"]);
    record14.set("typical_progression", "Develops gradually, depends on underlying cause");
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