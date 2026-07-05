/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("diseases");

  const record0 = new Record(collection);
    record0.set("name", "Hypertension");
    record0.set("description", "High blood pressure condition");
    record0.set("primary_symptoms", ["High BP reading", "Headache", "Dizziness"]);
    record0.set("secondary_symptoms", ["Fatigue", "Chest discomfort", "Vision problems"]);
    record0.set("risk_factors", ["Age >40", "Obesity", "Stress", "High sodium diet", "Family history"]);
    record0.set("age_groups", ["40+", "50+", "60+"]);
    record0.set("gender_prevalence", "Equal in males and females");
    record0.set("associated_conditions", ["Diabetes", "Heart disease", "Kidney disease"]);
    record0.set("severity_indicators", ["BP >180/120", "Organ damage", "Persistent symptoms"]);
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
    record1.set("description", "Blood sugar regulation disorder");
    record1.set("primary_symptoms", ["Frequent urination", "Excessive thirst", "Fatigue", "Weight loss"]);
    record1.set("secondary_symptoms", ["Blurred vision", "Slow healing wounds", "Numbness"]);
    record1.set("risk_factors", ["Age >45", "Obesity", "Family history", "Sedentary lifestyle"]);
    record1.set("age_groups", ["45+", "50+", "60+"]);
    record1.set("gender_prevalence", "Slightly higher in males");
    record1.set("associated_conditions", ["Heart disease", "Kidney disease", "Eye problems"]);
    record1.set("severity_indicators", ["Blood glucose >300", "Ketoacidosis", "Neuropathy"]);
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
    record2.set("description", "Chronic respiratory inflammation");
    record2.set("primary_symptoms", ["Shortness of breath", "Cough", "Wheezing", "Chest tightness"]);
    record2.set("secondary_symptoms", ["Fatigue", "Difficulty sleeping", "Anxiety"]);
    record2.set("risk_factors", ["Family history", "Allergies", "Air pollution", "Exercise"]);
    record2.set("age_groups", ["Children", "Adolescents", "Adults"]);
    record2.set("gender_prevalence", "More common in children, equal in adults");
    record2.set("associated_conditions", ["Allergies", "Eczema", "Rhinitis"]);
    record2.set("severity_indicators", ["Frequent attacks", "Nighttime symptoms", "Activity limitation"]);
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
    record3.set("description", "Lung infection with inflammation");
    record3.set("primary_symptoms", ["Cough", "Fever", "Chest pain", "Shortness of breath"]);
    record3.set("secondary_symptoms", ["Fatigue", "Nausea", "Chills", "Headache"]);
    record3.set("risk_factors", ["Age <5 or >65", "Smoking", "Weak immunity", "Recent flu"]);
    record3.set("age_groups", ["<5", "65+"]);
    record3.set("gender_prevalence", "Equal in males and females");
    record3.set("associated_conditions", ["Flu", "COPD", "Heart disease"]);
    record3.set("severity_indicators", ["High fever >39C", "Severe dyspnea", "Sepsis"]);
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
    record4.set("description", "Severe recurring headache disorder");
    record4.set("primary_symptoms", ["Severe headache", "Nausea", "Sensitivity to light"]);
    record4.set("secondary_symptoms", ["Vomiting", "Dizziness", "Fatigue"]);
    record4.set("risk_factors", ["Stress", "Hormonal changes", "Certain foods", "Sleep deprivation"]);
    record4.set("age_groups", ["20-50"]);
    record4.set("gender_prevalence", "More common in females");
    record4.set("associated_conditions", ["Anxiety", "Depression"]);
    record4.set("severity_indicators", ["Frequency >4 per month", "Aura presence", "Disability"]);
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
    record5.set("description", "Stomach and intestinal inflammation");
    record5.set("primary_symptoms", ["Nausea", "Vomiting", "Diarrhea", "Abdominal pain"]);
    record5.set("secondary_symptoms", ["Fever", "Fatigue", "Loss of appetite"]);
    record5.set("risk_factors", ["Contaminated food", "Poor hygiene", "Travel"]);
    record5.set("age_groups", ["All ages"]);
    record5.set("gender_prevalence", "Equal in males and females");
    record5.set("associated_conditions", ["Dehydration"]);
    record5.set("severity_indicators", ["Severe dehydration", "Bloody stools", "High fever"]);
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
    record6.set("description", "Thyroid gland dysfunction");
    record6.set("primary_symptoms", ["Fatigue", "Weight changes", "Temperature sensitivity"]);
    record6.set("secondary_symptoms", ["Hair loss", "Mood changes", "Dry skin"]);
    record6.set("risk_factors", ["Age >60", "Female", "Family history", "Stress"]);
    record6.set("age_groups", ["40+", "50+", "60+"]);
    record6.set("gender_prevalence", "More common in females");
    record6.set("associated_conditions", ["Diabetes", "Heart disease", "Depression"]);
    record6.set("severity_indicators", ["Extreme TSH levels", "Cardiac complications", "Myxedema"]);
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
    record7.set("description", "Urinary tract infection");
    record7.set("primary_symptoms", ["Painful urination", "Frequent urination", "Urgency"]);
    record7.set("secondary_symptoms", ["Fever", "Back pain", "Nausea"]);
    record7.set("risk_factors", ["Female", "Sexual activity", "Pregnancy"]);
    record7.set("age_groups", ["All ages"]);
    record7.set("gender_prevalence", "Much more common in females");
    record7.set("associated_conditions", ["Kidney infection"]);
    record7.set("severity_indicators", ["Fever >38.5C", "Flank pain", "Sepsis"]);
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
    record8.set("primary_symptoms", ["Sneezing", "Runny nose", "Nasal congestion", "Itching"]);
    record8.set("secondary_symptoms", ["Cough", "Fatigue", "Headache"]);
    record8.set("risk_factors", ["Family history", "Allergen exposure", "Asthma"]);
    record8.set("age_groups", ["Children", "Adults"]);
    record8.set("gender_prevalence", "Equal in males and females");
    record8.set("associated_conditions", ["Asthma", "Eczema"]);
    record8.set("severity_indicators", ["Persistent symptoms", "Sleep disruption", "Sinusitis"]);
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
    record9.set("description", "Excessive worry and nervousness");
    record9.set("primary_symptoms", ["Excessive worry", "Nervousness", "Restlessness"]);
    record9.set("secondary_symptoms", ["Sleep problems", "Fatigue", "Difficulty concentrating"]);
    record9.set("risk_factors", ["Stress", "Trauma", "Family history", "Caffeine"]);
    record9.set("age_groups", ["Adolescents", "Adults"]);
    record9.set("gender_prevalence", "More common in females");
    record9.set("associated_conditions", ["Depression", "Panic disorder"]);
    record9.set("severity_indicators", ["Daily symptoms", "Functional impairment", "Panic attacks"]);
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
    record10.set("description", "Viral upper respiratory infection");
    record10.set("primary_symptoms", ["Cough", "Runny nose", "Sneezing", "Sore throat"]);
    record10.set("secondary_symptoms", ["Fatigue", "Headache", "Mild fever"]);
    record10.set("risk_factors", ["Seasonal", "Weak immunity", "Stress"]);
    record10.set("age_groups", ["All ages"]);
    record10.set("gender_prevalence", "Equal in males and females");
    record10.set("associated_conditions", ["Flu", "Bronchitis"]);
    record10.set("severity_indicators", ["Persistent symptoms >10 days", "High fever", "Severe cough"]);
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
    record11.set("description", "Viral flu infection");
    record11.set("primary_symptoms", ["High fever", "Cough", "Body ache", "Fatigue"]);
    record11.set("secondary_symptoms", ["Sore throat", "Headache", "Chills"]);
    record11.set("risk_factors", ["Seasonal", "Weak immunity", "Age extremes"]);
    record11.set("age_groups", ["<5", "65+"]);
    record11.set("gender_prevalence", "Equal in males and females");
    record11.set("associated_conditions", ["Pneumonia", "Bronchitis"]);
    record11.set("severity_indicators", ["Fever >39C", "Severe dyspnea", "Sepsis"]);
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
    record12.set("description", "Inflammation of bronchial tubes");
    record12.set("primary_symptoms", ["Persistent cough", "Chest discomfort", "Shortness of breath"]);
    record12.set("secondary_symptoms", ["Fatigue", "Sore throat", "Mild fever"]);
    record12.set("risk_factors", ["Smoking", "Air pollution", "Recent respiratory infection"]);
    record12.set("age_groups", ["All ages"]);
    record12.set("gender_prevalence", "Equal in males and females");
    record12.set("associated_conditions", ["Asthma", "COPD"]);
    record12.set("severity_indicators", ["Cough >3 weeks", "Hemoptysis", "Respiratory failure"]);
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
    record13.set("description", "Gastroesophageal reflux disease");
    record13.set("primary_symptoms", ["Heartburn", "Chest pain", "Regurgitation"]);
    record13.set("secondary_symptoms", ["Nausea", "Difficulty swallowing", "Cough"]);
    record13.set("risk_factors", ["Obesity", "Spicy food", "Alcohol", "Smoking"]);
    record13.set("age_groups", ["40+", "50+"]);
    record13.set("gender_prevalence", "Equal in males and females");
    record13.set("associated_conditions", ["Asthma", "Anxiety"]);
    record13.set("severity_indicators", ["Daily symptoms", "Esophageal damage", "Barrett's esophagus"]);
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
    record14.set("description", "Low red blood cell count");
    record14.set("primary_symptoms", ["Fatigue", "Weakness", "Shortness of breath"]);
    record14.set("secondary_symptoms", ["Dizziness", "Pale skin", "Cold hands/feet"]);
    record14.set("risk_factors", ["Poor diet", "Heavy bleeding", "Chronic disease"]);
    record14.set("age_groups", ["All ages"]);
    record14.set("gender_prevalence", "More common in females due to menstruation");
    record14.set("associated_conditions", ["Thyroid disease", "Kidney disease"]);
    record14.set("severity_indicators", ["Hemoglobin <7", "Severe dyspnea", "Cardiac complications"]);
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