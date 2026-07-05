/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("medicines");

  const record0 = new Record(collection);
    record0.set("generic_name", "Lisinopril");
    record0.set("brand_names", ["Prinivil", "Zestril"]);
    record0.set("dosage_mg", 10);
    record0.set("frequency", "Once daily");
    record0.set("duration_days", 30);
    record0.set("indications", ["Hypertension", "Heart failure", "Post-MI"]);
    record0.set("contraindications", ["Pregnancy", "Bilateral renal artery stenosis", "History of angioedema"]);
    record0.set("side_effects", ["Dry cough", "Dizziness", "Hyperkalemia", "Fatigue"]);
    record0.set("precautions", ["Monitor renal function", "Check potassium levels", "Avoid NSAIDs"]);
    record0.set("drug_interactions", ["NSAIDs", "Potassium supplements", "Diuretics"]);
    record0.set("approximate_cost", 15);
    record0.set("availability", "Widely available");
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
    record1.set("generic_name", "Amlodipine");
    record1.set("brand_names", ["Norvasc"]);
    record1.set("dosage_mg", 5);
    record1.set("frequency", "Once daily");
    record1.set("duration_days", 30);
    record1.set("indications", ["Hypertension", "Angina"]);
    record1.set("contraindications", ["Cardiogenic shock", "Severe aortic stenosis"]);
    record1.set("side_effects", ["Peripheral edema", "Headache", "Flushing", "Fatigue"]);
    record1.set("precautions", ["Monitor heart rate", "Caution in liver disease"]);
    record1.set("drug_interactions", ["CYP3A4 inhibitors", "Simvastatin"]);
    record1.set("approximate_cost", 20);
    record1.set("availability", "Widely available");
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
    record2.set("generic_name", "Metformin");
    record2.set("brand_names", ["Glucophage"]);
    record2.set("dosage_mg", 500);
    record2.set("frequency", "Twice daily");
    record2.set("duration_days", 30);
    record2.set("indications", ["Type 2 diabetes", "Prediabetes", "PCOS"]);
    record2.set("contraindications", ["Severe renal impairment", "Acute illness", "Contrast dye procedures"]);
    record2.set("side_effects", ["GI upset", "Metallic taste", "Vitamin B12 deficiency", "Lactic acidosis"]);
    record2.set("precautions", ["Monitor renal function", "Check B12 levels", "Avoid in acute illness"]);
    record2.set("drug_interactions", ["Contrast agents", "Alcohol", "Certain antibiotics"]);
    record2.set("approximate_cost", 10);
    record2.set("availability", "Widely available");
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
    record3.set("generic_name", "Insulin Glargine");
    record3.set("brand_names", ["Lantus", "Basaglar"]);
    record3.set("dosage_mg", 100);
    record3.set("frequency", "Once daily");
    record3.set("duration_days", 30);
    record3.set("indications", ["Type 1 diabetes", "Type 2 diabetes"]);
    record3.set("contraindications", ["Hypoglycemia", "Hypersensitivity"]);
    record3.set("side_effects", ["Hypoglycemia", "Weight gain", "Injection site reactions", "Lipodystrophy"]);
    record3.set("precautions", ["Monitor blood glucose", "Rotate injection sites", "Adjust for meals"]);
    record3.set("drug_interactions", ["Other antidiabetic agents", "Beta-blockers", "ACE inhibitors"]);
    record3.set("approximate_cost", 80);
    record3.set("availability", "Widely available");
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
    record4.set("generic_name", "Albuterol");
    record4.set("brand_names", ["Ventolin", "ProAir"]);
    record4.set("dosage_mg", 90);
    record4.set("frequency", "As needed");
    record4.set("duration_days", 30);
    record4.set("indications", ["Asthma", "COPD", "Bronchospasm"]);
    record4.set("contraindications", ["Hypersensitivity", "Certain arrhythmias"]);
    record4.set("side_effects", ["Tremor", "Tachycardia", "Headache", "Nervousness"]);
    record4.set("precautions", ["Monitor heart rate", "Use spacer for inhalers", "Avoid overuse"]);
    record4.set("drug_interactions", ["Beta-blockers", "MAOIs", "Tricyclic antidepressants"]);
    record4.set("approximate_cost", 25);
    record4.set("availability", "Widely available");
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
    record5.set("generic_name", "Fluticasone");
    record5.set("brand_names", ["Flovent", "Flonase"]);
    record5.set("dosage_mg", 110);
    record5.set("frequency", "Twice daily");
    record5.set("duration_days", 30);
    record5.set("indications", ["Asthma", "Allergic rhinitis", "COPD"]);
    record5.set("contraindications", ["Untreated fungal infections", "Hypersensitivity"]);
    record5.set("side_effects", ["Oral candidiasis", "Hoarseness", "Tremor", "Headache"]);
    record5.set("precautions", ["Rinse mouth after use", "Monitor for infections", "Taper slowly"]);
    record5.set("drug_interactions", ["CYP3A4 inhibitors", "Ritonavir"]);
    record5.set("approximate_cost", 35);
    record5.set("availability", "Widely available");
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
    record6.set("generic_name", "Amoxicillin");
    record6.set("brand_names", ["Amoxil"]);
    record6.set("dosage_mg", 500);
    record6.set("frequency", "Three times daily");
    record6.set("duration_days", 10);
    record6.set("indications", ["Bacterial infections", "Pneumonia", "UTI", "Bronchitis"]);
    record6.set("contraindications", ["Penicillin allergy", "Mononucleosis"]);
    record6.set("side_effects", ["Rash", "Diarrhea", "Nausea", "Allergic reactions"]);
    record6.set("precautions", ["Check for penicillin allergy", "Monitor for C. difficile", "Take with food"]);
    record6.set("drug_interactions", ["Methotrexate", "Warfarin", "Oral contraceptives"]);
    record6.set("approximate_cost", 12);
    record6.set("availability", "Widely available");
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
    record7.set("generic_name", "Azithromycin");
    record7.set("brand_names", ["Zithromax", "Z-Pack"]);
    record7.set("dosage_mg", 500);
    record7.set("frequency", "Once daily");
    record7.set("duration_days", 5);
    record7.set("indications", ["Bacterial infections", "Pneumonia", "Bronchitis", "UTI"]);
    record7.set("contraindications", ["QT prolongation", "Myasthenia gravis", "Liver disease"]);
    record7.set("side_effects", ["GI upset", "QT prolongation", "Photosensitivity", "Allergic reactions"]);
    record7.set("precautions", ["Monitor QT interval", "Avoid in liver disease", "Take on empty stomach"]);
    record7.set("drug_interactions", ["Warfarin", "Digoxin", "Statins"]);
    record7.set("approximate_cost", 18);
    record7.set("availability", "Widely available");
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
    record8.set("generic_name", "Sumatriptan");
    record8.set("brand_names", ["Imitrex"]);
    record8.set("dosage_mg", 50);
    record8.set("frequency", "As needed");
    record8.set("duration_days", 30);
    record8.set("indications", ["Migraine", "Cluster headache"]);
    record8.set("contraindications", ["Coronary artery disease", "Uncontrolled hypertension", "Hemiplegic migraine"]);
    record8.set("side_effects", ["Chest tightness", "Dizziness", "Flushing", "Tingling"]);
    record8.set("precautions", ["Monitor cardiovascular status", "Limit to 10 days/month", "Avoid overuse"]);
    record8.set("drug_interactions", ["SSRIs", "MAOIs", "Ergot derivatives"]);
    record8.set("approximate_cost", 40);
    record8.set("availability", "Widely available");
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
    record9.set("generic_name", "Propranolol");
    record9.set("brand_names", ["Inderal"]);
    record9.set("dosage_mg", 40);
    record9.set("frequency", "Twice daily");
    record9.set("duration_days", 30);
    record9.set("indications", ["Migraine prevention", "Hypertension", "Anxiety", "Arrhythmias"]);
    record9.set("contraindications", ["Asthma", "COPD", "Heart block", "Cardiogenic shock"]);
    record9.set("side_effects", ["Fatigue", "Bradycardia", "Depression", "Sexual dysfunction"]);
    record9.set("precautions", ["Monitor heart rate", "Taper slowly", "Avoid in asthma"]);
    record9.set("drug_interactions", ["Calcium channel blockers", "Clonidine", "NSAIDs"]);
    record9.set("approximate_cost", 15);
    record9.set("availability", "Widely available");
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
    record10.set("generic_name", "Ondansetron");
    record10.set("brand_names", ["Zofran"]);
    record10.set("dosage_mg", 8);
    record10.set("frequency", "Three times daily");
    record10.set("duration_days", 5);
    record10.set("indications", ["Nausea", "Vomiting", "Gastroenteritis", "Post-operative nausea"]);
    record10.set("contraindications", ["QT prolongation", "Hypersensitivity"]);
    record10.set("side_effects", ["Headache", "Constipation", "QT prolongation", "Dizziness"]);
    record10.set("precautions", ["Monitor QT interval", "Caution in liver disease"]);
    record10.set("drug_interactions", ["Apomorphine", "Tramadol", "SSRIs"]);
    record10.set("approximate_cost", 20);
    record10.set("availability", "Widely available");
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
    record11.set("generic_name", "Loperamide");
    record11.set("brand_names", ["Imodium"]);
    record11.set("dosage_mg", 2);
    record11.set("frequency", "As needed");
    record11.set("duration_days", 5);
    record11.set("indications", ["Diarrhea", "Gastroenteritis"]);
    record11.set("contraindications", ["Bloody diarrhea", "Severe colitis", "Toxic megacolon"]);
    record11.set("side_effects", ["Constipation", "Abdominal pain", "Dizziness", "Drowsiness"]);
    record11.set("precautions", ["Avoid in infectious diarrhea", "Limit duration", "Monitor hydration"]);
    record11.set("drug_interactions", ["Ritonavir", "Quinidine"]);
    record11.set("approximate_cost", 8);
    record11.set("availability", "Widely available");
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
    record12.set("generic_name", "Levothyroxine");
    record12.set("brand_names", ["Synthroid", "Levoxyl"]);
    record12.set("dosage_mg", 50);
    record12.set("frequency", "Once daily");
    record12.set("duration_days", 30);
    record12.set("indications", ["Hypothyroidism", "Thyroid cancer", "Goiter"]);
    record12.set("contraindications", ["Untreated adrenal insufficiency", "Acute MI"]);
    record12.set("side_effects", ["Tremor", "Tachycardia", "Anxiety", "Insomnia"]);
    record12.set("precautions", ["Take on empty stomach", "Monitor TSH", "Consistent timing"]);
    record12.set("drug_interactions", ["Calcium", "Iron", "PPIs", "Antacids"]);
    record12.set("approximate_cost", 12);
    record12.set("availability", "Widely available");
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
    record13.set("generic_name", "Propylthiouracil");
    record13.set("brand_names", ["PTU"]);
    record13.set("dosage_mg", 50);
    record13.set("frequency", "Three times daily");
    record13.set("duration_days", 30);
    record13.set("indications", ["Hyperthyroidism", "Thyroid storm"]);
    record13.set("contraindications", ["Agranulocytosis", "Liver disease"]);
    record13.set("side_effects", ["Rash", "Agranulocytosis", "Liver toxicity", "Arthralgia"]);
    record13.set("precautions", ["Monitor CBC", "Monitor liver function", "Watch for infection"]);
    record13.set("drug_interactions", ["Warfarin", "Digoxin"]);
    record13.set("approximate_cost", 25);
    record13.set("availability", "Widely available");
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
    record14.set("generic_name", "Nitrofurantoin");
    record14.set("brand_names", ["Macrobid", "Macrodantin"]);
    record14.set("dosage_mg", 100);
    record14.set("frequency", "Twice daily");
    record14.set("duration_days", 5);
    record14.set("indications", ["UTI", "Urinary tract infection"]);
    record14.set("contraindications", ["Renal impairment", "G6PD deficiency", "Pregnancy near term"]);
    record14.set("side_effects", ["Nausea", "Peripheral neuropathy", "Hepatotoxicity", "Pulmonary toxicity"]);
    record14.set("precautions", ["Monitor renal function", "Take with food", "Avoid in renal failure"]);
    record14.set("drug_interactions", ["Quinolones", "Methotrexate"]);
    record14.set("approximate_cost", 15);
    record14.set("availability", "Widely available");
  try {
    app.save(record14);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record15 = new Record(collection);
    record15.set("generic_name", "Ciprofloxacin");
    record15.set("brand_names", ["Cipro"]);
    record15.set("dosage_mg", 500);
    record15.set("frequency", "Twice daily");
    record15.set("duration_days", 7);
    record15.set("indications", ["UTI", "Bacterial infections", "Pneumonia"]);
    record15.set("contraindications", ["Tendinopathy", "QT prolongation", "Myasthenia gravis"]);
    record15.set("side_effects", ["Tendon rupture", "QT prolongation", "Photosensitivity", "GI upset"]);
    record15.set("precautions", ["Monitor QT interval", "Avoid sun exposure", "Caution in elderly"]);
    record15.set("drug_interactions", ["Warfarin", "Theophylline", "NSAIDs"]);
    record15.set("approximate_cost", 18);
    record15.set("availability", "Widely available");
  try {
    app.save(record15);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record16 = new Record(collection);
    record16.set("generic_name", "Cetirizine");
    record16.set("brand_names", ["Zyrtec"]);
    record16.set("dosage_mg", 10);
    record16.set("frequency", "Once daily");
    record16.set("duration_days", 30);
    record16.set("indications", ["Allergic rhinitis", "Urticaria", "Allergies"]);
    record16.set("contraindications", ["Hypersensitivity", "Severe renal impairment"]);
    record16.set("side_effects", ["Drowsiness", "Headache", "Dry mouth", "Fatigue"]);
    record16.set("precautions", ["Caution with machinery", "Monitor renal function"]);
    record16.set("drug_interactions", ["Alcohol", "CNS depressants"]);
    record16.set("approximate_cost", 12);
    record16.set("availability", "Widely available");
  try {
    app.save(record16);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record17 = new Record(collection);
    record17.set("generic_name", "Loratadine");
    record17.set("brand_names", ["Claritin"]);
    record17.set("dosage_mg", 10);
    record17.set("frequency", "Once daily");
    record17.set("duration_days", 30);
    record17.set("indications", ["Allergic rhinitis", "Urticaria", "Allergies"]);
    record17.set("contraindications", ["Hypersensitivity"]);
    record17.set("side_effects", ["Headache", "Dry mouth", "Fatigue", "Drowsiness"]);
    record17.set("precautions", ["Monitor liver function", "Caution in liver disease"]);
    record17.set("drug_interactions", ["CYP3A4 inhibitors", "Ketoconazole"]);
    record17.set("approximate_cost", 10);
    record17.set("availability", "Widely available");
  try {
    app.save(record17);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record18 = new Record(collection);
    record18.set("generic_name", "Sertraline");
    record18.set("brand_names", ["Zoloft"]);
    record18.set("dosage_mg", 50);
    record18.set("frequency", "Once daily");
    record18.set("duration_days", 30);
    record18.set("indications", ["Anxiety disorder", "Depression", "OCD", "PTSD"]);
    record18.set("contraindications", ["MAOI use", "Hypersensitivity"]);
    record18.set("side_effects", ["Sexual dysfunction", "Insomnia", "Nausea", "Serotonin syndrome"]);
    record18.set("precautions", ["Monitor for suicidal ideation", "Taper slowly", "Avoid abrupt discontinuation"]);
    record18.set("drug_interactions", ["MAOIs", "NSAIDs", "Warfarin"]);
    record18.set("approximate_cost", 20);
    record18.set("availability", "Widely available");
  try {
    app.save(record18);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record19 = new Record(collection);
    record19.set("generic_name", "Lorazepam");
    record19.set("brand_names", ["Ativan"]);
    record19.set("dosage_mg", 1);
    record19.set("frequency", "Twice daily");
    record19.set("duration_days", 14);
    record19.set("indications", ["Anxiety disorder", "Panic disorder", "Insomnia"]);
    record19.set("contraindications", ["Sleep apnea", "Respiratory depression", "Addiction history"]);
    record19.set("side_effects", ["Drowsiness", "Dependence", "Cognitive impairment", "Respiratory depression"]);
    record19.set("precautions", ["Risk of dependence", "Avoid driving", "Taper slowly"]);
    record19.set("drug_interactions", ["Alcohol", "CNS depressants", "Opioids"]);
    record19.set("approximate_cost", 15);
    record19.set("availability", "Widely available");
  try {
    app.save(record19);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record20 = new Record(collection);
    record20.set("generic_name", "Acetaminophen");
    record20.set("brand_names", ["Tylenol"]);
    record20.set("dosage_mg", 500);
    record20.set("frequency", "Three times daily");
    record20.set("duration_days", 10);
    record20.set("indications", ["Common cold", "Fever", "Pain", "Influenza"]);
    record20.set("contraindications", ["Liver disease", "Alcohol abuse"]);
    record20.set("side_effects", ["Liver toxicity", "Rash", "Allergic reactions"]);
    record20.set("precautions", ["Monitor total daily dose", "Avoid in liver disease", "Limit duration"]);
    record20.set("drug_interactions", ["Warfarin", "Alcohol"]);
    record20.set("approximate_cost", 5);
    record20.set("availability", "Widely available");
  try {
    app.save(record20);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record21 = new Record(collection);
    record21.set("generic_name", "Ibuprofen");
    record21.set("brand_names", ["Advil", "Motrin"]);
    record21.set("dosage_mg", 400);
    record21.set("frequency", "Three times daily");
    record21.set("duration_days", 10);
    record21.set("indications", ["Common cold", "Fever", "Pain", "Influenza"]);
    record21.set("contraindications", ["GI ulcers", "Severe renal disease", "Heart failure"]);
    record21.set("side_effects", ["GI upset", "Ulcers", "Renal impairment", "Cardiovascular events"]);
    record21.set("precautions", ["Take with food", "Monitor renal function", "Avoid long-term use"]);
    record21.set("drug_interactions", ["Warfarin", "ACE inhibitors", "Diuretics"]);
    record21.set("approximate_cost", 8);
    record21.set("availability", "Widely available");
  try {
    app.save(record21);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record22 = new Record(collection);
    record22.set("generic_name", "Oseltamivir");
    record22.set("brand_names", ["Tamiflu"]);
    record22.set("dosage_mg", 75);
    record22.set("frequency", "Twice daily");
    record22.set("duration_days", 5);
    record22.set("indications", ["Influenza", "Influenza prevention"]);
    record22.set("contraindications", ["Hypersensitivity"]);
    record22.set("side_effects", ["Nausea", "Vomiting", "Headache", "Behavioral changes"]);
    record22.set("precautions", ["Start within 48 hours", "Monitor renal function", "Watch for psychiatric effects"]);
    record22.set("drug_interactions", ["Live attenuated influenza vaccine"]);
    record22.set("approximate_cost", 50);
    record22.set("availability", "Widely available");
  try {
    app.save(record22);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record23 = new Record(collection);
    record23.set("generic_name", "Guaifenesin");
    record23.set("brand_names", ["Mucinex"]);
    record23.set("dosage_mg", 200);
    record23.set("frequency", "Three times daily");
    record23.set("duration_days", 10);
    record23.set("indications", ["Bronchitis", "Cough", "Influenza"]);
    record23.set("contraindications", ["Hypersensitivity"]);
    record23.set("side_effects", ["Nausea", "Vomiting", "Dizziness", "Headache"]);
    record23.set("precautions", ["Maintain hydration", "Monitor cough"]);
    record23.set("drug_interactions", ["Minimal interactions"]);
    record23.set("approximate_cost", 10);
    record23.set("availability", "Widely available");
  try {
    app.save(record23);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record24 = new Record(collection);
    record24.set("generic_name", "Dextromethorphan");
    record24.set("brand_names", ["Robitussin"]);
    record24.set("dosage_mg", 10);
    record24.set("frequency", "Three times daily");
    record24.set("duration_days", 10);
    record24.set("indications", ["Bronchitis", "Cough", "Common cold"]);
    record24.set("contraindications", ["MAOI use", "Hypersensitivity"]);
    record24.set("side_effects", ["Drowsiness", "Dizziness", "Nausea", "Serotonin syndrome"]);
    record24.set("precautions", ["Avoid with MAOIs", "Monitor for abuse", "Limit duration"]);
    record24.set("drug_interactions", ["MAOIs", "SSRIs", "Tramadol"]);
    record24.set("approximate_cost", 8);
    record24.set("availability", "Widely available");
  try {
    app.save(record24);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record25 = new Record(collection);
    record25.set("generic_name", "Omeprazole");
    record25.set("brand_names", ["Prilosec"]);
    record25.set("dosage_mg", 20);
    record25.set("frequency", "Once daily");
    record25.set("duration_days", 30);
    record25.set("indications", ["Acid reflux", "GERD", "Ulcers"]);
    record25.set("contraindications", ["Hypersensitivity"]);
    record25.set("side_effects", ["Headache", "Diarrhea", "B12 deficiency", "Hypomagnesemia"]);
    record25.set("precautions", ["Monitor B12 levels", "Long-term use caution", "Monitor magnesium"]);
    record25.set("drug_interactions", ["Clopidogrel", "Methotrexate", "Digoxin"]);
    record25.set("approximate_cost", 18);
    record25.set("availability", "Widely available");
  try {
    app.save(record25);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record26 = new Record(collection);
    record26.set("generic_name", "Ranitidine");
    record26.set("brand_names", ["Zantac"]);
    record26.set("dosage_mg", 150);
    record26.set("frequency", "Twice daily");
    record26.set("duration_days", 30);
    record26.set("indications", ["Acid reflux", "GERD", "Ulcers"]);
    record26.set("contraindications", ["Hypersensitivity"]);
    record26.set("side_effects", ["Headache", "Diarrhea", "Constipation", "Dizziness"]);
    record26.set("precautions", ["Monitor renal function", "Caution in liver disease"]);
    record26.set("drug_interactions", ["Warfarin", "Digoxin"]);
    record26.set("approximate_cost", 12);
    record26.set("availability", "Widely available");
  try {
    app.save(record26);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record27 = new Record(collection);
    record27.set("generic_name", "Iron Sulfate");
    record27.set("brand_names", ["Feosol"]);
    record27.set("dosage_mg", 325);
    record27.set("frequency", "Once daily");
    record27.set("duration_days", 90);
    record27.set("indications", ["Anemia", "Iron deficiency"]);
    record27.set("contraindications", ["Hemochromatosis", "Thalassemia"]);
    record27.set("side_effects", ["GI upset", "Constipation", "Black stools", "Nausea"]);
    record27.set("precautions", ["Take with vitamin C", "Avoid with dairy", "Monitor hemoglobin"]);
    record27.set("drug_interactions", ["Tetracyclines", "Fluoroquinolones", "Calcium"]);
    record27.set("approximate_cost", 10);
    record27.set("availability", "Widely available");
  try {
    app.save(record27);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record28 = new Record(collection);
    record28.set("generic_name", "Vitamin B12");
    record28.set("brand_names", ["Cyanocobalamin"]);
    record28.set("dosage_mg", 1000);
    record28.set("frequency", "Once daily");
    record28.set("duration_days", 30);
    record28.set("indications", ["Anemia", "B12 deficiency", "Pernicious anemia"]);
    record28.set("contraindications", ["Hypersensitivity"]);
    record28.set("side_effects", ["Injection site pain", "Itching", "Rash", "Anaphylaxis"]);
    record28.set("precautions", ["Monitor B12 levels", "Check for pernicious anemia"]);
    record28.set("drug_interactions", ["Metformin", "PPIs"]);
    record28.set("approximate_cost", 15);
    record28.set("availability", "Widely available");
  try {
    app.save(record28);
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