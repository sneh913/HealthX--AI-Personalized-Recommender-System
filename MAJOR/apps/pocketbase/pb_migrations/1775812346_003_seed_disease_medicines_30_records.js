/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("disease_medicines");

  const record0 = new Record(collection);
    const record0_disease_idLookup = app.findFirstRecordByFilter("diseases", "name='Hypertension'");
    if (!record0_disease_idLookup) { throw new Error("Lookup failed for disease_id: no record in 'diseases' matching \"name='Hypertension'\""); }
    record0.set("disease_id", record0_disease_idLookup.id);
    const record0_medicine_idLookup = app.findFirstRecordByFilter("medicines", "generic_name='Lisinopril'");
    if (!record0_medicine_idLookup) { throw new Error("Lookup failed for medicine_id: no record in 'medicines' matching \"generic_name='Lisinopril'\""); }
    record0.set("medicine_id", record0_medicine_idLookup.id);
    record0.set("primary_treatment", true);
    record0.set("alternative_treatment", false);
    record0.set("notes", "ACE inhibitor, first-line treatment");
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
    const record1_disease_idLookup = app.findFirstRecordByFilter("diseases", "name='Hypertension'");
    if (!record1_disease_idLookup) { throw new Error("Lookup failed for disease_id: no record in 'diseases' matching \"name='Hypertension'\""); }
    record1.set("disease_id", record1_disease_idLookup.id);
    const record1_medicine_idLookup = app.findFirstRecordByFilter("medicines", "generic_name='Amlodipine'");
    if (!record1_medicine_idLookup) { throw new Error("Lookup failed for medicine_id: no record in 'medicines' matching \"generic_name='Amlodipine'\""); }
    record1.set("medicine_id", record1_medicine_idLookup.id);
    record1.set("primary_treatment", true);
    record1.set("alternative_treatment", false);
    record1.set("notes", "Calcium channel blocker, effective for hypertension");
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
    const record2_disease_idLookup = app.findFirstRecordByFilter("diseases", "name='Diabetes'");
    if (!record2_disease_idLookup) { throw new Error("Lookup failed for disease_id: no record in 'diseases' matching \"name='Diabetes'\""); }
    record2.set("disease_id", record2_disease_idLookup.id);
    const record2_medicine_idLookup = app.findFirstRecordByFilter("medicines", "generic_name='Metformin'");
    if (!record2_medicine_idLookup) { throw new Error("Lookup failed for medicine_id: no record in 'medicines' matching \"generic_name='Metformin'\""); }
    record2.set("medicine_id", record2_medicine_idLookup.id);
    record2.set("primary_treatment", true);
    record2.set("alternative_treatment", false);
    record2.set("notes", "First-line oral agent for Type 2 diabetes");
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
    const record3_disease_idLookup = app.findFirstRecordByFilter("diseases", "name='Diabetes'");
    if (!record3_disease_idLookup) { throw new Error("Lookup failed for disease_id: no record in 'diseases' matching \"name='Diabetes'\""); }
    record3.set("disease_id", record3_disease_idLookup.id);
    const record3_medicine_idLookup = app.findFirstRecordByFilter("medicines", "generic_name='Insulin Glargine'");
    if (!record3_medicine_idLookup) { throw new Error("Lookup failed for medicine_id: no record in 'medicines' matching \"generic_name='Insulin Glargine'\""); }
    record3.set("medicine_id", record3_medicine_idLookup.id);
    record3.set("primary_treatment", true);
    record3.set("alternative_treatment", false);
    record3.set("notes", "Long-acting insulin for Type 1 and Type 2 diabetes");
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
    const record4_disease_idLookup = app.findFirstRecordByFilter("diseases", "name='Asthma'");
    if (!record4_disease_idLookup) { throw new Error("Lookup failed for disease_id: no record in 'diseases' matching \"name='Asthma'\""); }
    record4.set("disease_id", record4_disease_idLookup.id);
    const record4_medicine_idLookup = app.findFirstRecordByFilter("medicines", "generic_name='Albuterol'");
    if (!record4_medicine_idLookup) { throw new Error("Lookup failed for medicine_id: no record in 'medicines' matching \"generic_name='Albuterol'\""); }
    record4.set("medicine_id", record4_medicine_idLookup.id);
    record4.set("primary_treatment", true);
    record4.set("alternative_treatment", false);
    record4.set("notes", "Quick-relief bronchodilator");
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
    const record5_disease_idLookup = app.findFirstRecordByFilter("diseases", "name='Asthma'");
    if (!record5_disease_idLookup) { throw new Error("Lookup failed for disease_id: no record in 'diseases' matching \"name='Asthma'\""); }
    record5.set("disease_id", record5_disease_idLookup.id);
    const record5_medicine_idLookup = app.findFirstRecordByFilter("medicines", "generic_name='Fluticasone'");
    if (!record5_medicine_idLookup) { throw new Error("Lookup failed for medicine_id: no record in 'medicines' matching \"generic_name='Fluticasone'\""); }
    record5.set("medicine_id", record5_medicine_idLookup.id);
    record5.set("primary_treatment", true);
    record5.set("alternative_treatment", false);
    record5.set("notes", "Inhaled corticosteroid for maintenance");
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
    const record6_disease_idLookup = app.findFirstRecordByFilter("diseases", "name='Pneumonia'");
    if (!record6_disease_idLookup) { throw new Error("Lookup failed for disease_id: no record in 'diseases' matching \"name='Pneumonia'\""); }
    record6.set("disease_id", record6_disease_idLookup.id);
    const record6_medicine_idLookup = app.findFirstRecordByFilter("medicines", "generic_name='Amoxicillin'");
    if (!record6_medicine_idLookup) { throw new Error("Lookup failed for medicine_id: no record in 'medicines' matching \"generic_name='Amoxicillin'\""); }
    record6.set("medicine_id", record6_medicine_idLookup.id);
    record6.set("primary_treatment", true);
    record6.set("alternative_treatment", false);
    record6.set("notes", "First-line antibiotic for bacterial pneumonia");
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
    const record7_disease_idLookup = app.findFirstRecordByFilter("diseases", "name='Pneumonia'");
    if (!record7_disease_idLookup) { throw new Error("Lookup failed for disease_id: no record in 'diseases' matching \"name='Pneumonia'\""); }
    record7.set("disease_id", record7_disease_idLookup.id);
    const record7_medicine_idLookup = app.findFirstRecordByFilter("medicines", "generic_name='Azithromycin'");
    if (!record7_medicine_idLookup) { throw new Error("Lookup failed for medicine_id: no record in 'medicines' matching \"generic_name='Azithromycin'\""); }
    record7.set("medicine_id", record7_medicine_idLookup.id);
    record7.set("primary_treatment", false);
    record7.set("alternative_treatment", true);
    record7.set("notes", "Alternative for atypical pneumonia");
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
    const record8_disease_idLookup = app.findFirstRecordByFilter("diseases", "name='Migraine'");
    if (!record8_disease_idLookup) { throw new Error("Lookup failed for disease_id: no record in 'diseases' matching \"name='Migraine'\""); }
    record8.set("disease_id", record8_disease_idLookup.id);
    const record8_medicine_idLookup = app.findFirstRecordByFilter("medicines", "generic_name='Sumatriptan'");
    if (!record8_medicine_idLookup) { throw new Error("Lookup failed for medicine_id: no record in 'medicines' matching \"generic_name='Sumatriptan'\""); }
    record8.set("medicine_id", record8_medicine_idLookup.id);
    record8.set("primary_treatment", true);
    record8.set("alternative_treatment", false);
    record8.set("notes", "Triptan for acute migraine treatment");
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
    const record9_disease_idLookup = app.findFirstRecordByFilter("diseases", "name='Migraine'");
    if (!record9_disease_idLookup) { throw new Error("Lookup failed for disease_id: no record in 'diseases' matching \"name='Migraine'\""); }
    record9.set("disease_id", record9_disease_idLookup.id);
    const record9_medicine_idLookup = app.findFirstRecordByFilter("medicines", "generic_name='Propranolol'");
    if (!record9_medicine_idLookup) { throw new Error("Lookup failed for medicine_id: no record in 'medicines' matching \"generic_name='Propranolol'\""); }
    record9.set("medicine_id", record9_medicine_idLookup.id);
    record9.set("primary_treatment", true);
    record9.set("alternative_treatment", false);
    record9.set("notes", "Beta-blocker for migraine prevention");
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
    const record10_disease_idLookup = app.findFirstRecordByFilter("diseases", "name='Gastroenteritis'");
    if (!record10_disease_idLookup) { throw new Error("Lookup failed for disease_id: no record in 'diseases' matching \"name='Gastroenteritis'\""); }
    record10.set("disease_id", record10_disease_idLookup.id);
    const record10_medicine_idLookup = app.findFirstRecordByFilter("medicines", "generic_name='Ondansetron'");
    if (!record10_medicine_idLookup) { throw new Error("Lookup failed for medicine_id: no record in 'medicines' matching \"generic_name='Ondansetron'\""); }
    record10.set("medicine_id", record10_medicine_idLookup.id);
    record10.set("primary_treatment", true);
    record10.set("alternative_treatment", false);
    record10.set("notes", "Anti-nausea medication");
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
    const record11_disease_idLookup = app.findFirstRecordByFilter("diseases", "name='Gastroenteritis'");
    if (!record11_disease_idLookup) { throw new Error("Lookup failed for disease_id: no record in 'diseases' matching \"name='Gastroenteritis'\""); }
    record11.set("disease_id", record11_disease_idLookup.id);
    const record11_medicine_idLookup = app.findFirstRecordByFilter("medicines", "generic_name='Loperamide'");
    if (!record11_medicine_idLookup) { throw new Error("Lookup failed for medicine_id: no record in 'medicines' matching \"generic_name='Loperamide'\""); }
    record11.set("medicine_id", record11_medicine_idLookup.id);
    record11.set("primary_treatment", false);
    record11.set("alternative_treatment", true);
    record11.set("notes", "Anti-diarrheal agent");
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
    const record12_disease_idLookup = app.findFirstRecordByFilter("diseases", "name='Thyroid Disorder'");
    if (!record12_disease_idLookup) { throw new Error("Lookup failed for disease_id: no record in 'diseases' matching \"name='Thyroid Disorder'\""); }
    record12.set("disease_id", record12_disease_idLookup.id);
    const record12_medicine_idLookup = app.findFirstRecordByFilter("medicines", "generic_name='Levothyroxine'");
    if (!record12_medicine_idLookup) { throw new Error("Lookup failed for medicine_id: no record in 'medicines' matching \"generic_name='Levothyroxine'\""); }
    record12.set("medicine_id", record12_medicine_idLookup.id);
    record12.set("primary_treatment", true);
    record12.set("alternative_treatment", false);
    record12.set("notes", "Thyroid hormone replacement for hypothyroidism");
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
    const record13_disease_idLookup = app.findFirstRecordByFilter("diseases", "name='Thyroid Disorder'");
    if (!record13_disease_idLookup) { throw new Error("Lookup failed for disease_id: no record in 'diseases' matching \"name='Thyroid Disorder'\""); }
    record13.set("disease_id", record13_disease_idLookup.id);
    const record13_medicine_idLookup = app.findFirstRecordByFilter("medicines", "generic_name='Propylthiouracil'");
    if (!record13_medicine_idLookup) { throw new Error("Lookup failed for medicine_id: no record in 'medicines' matching \"generic_name='Propylthiouracil'\""); }
    record13.set("medicine_id", record13_medicine_idLookup.id);
    record13.set("primary_treatment", true);
    record13.set("alternative_treatment", false);
    record13.set("notes", "Antithyroid agent for hyperthyroidism");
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
    const record14_disease_idLookup = app.findFirstRecordByFilter("diseases", "name='UTI'");
    if (!record14_disease_idLookup) { throw new Error("Lookup failed for disease_id: no record in 'diseases' matching \"name='UTI'\""); }
    record14.set("disease_id", record14_disease_idLookup.id);
    const record14_medicine_idLookup = app.findFirstRecordByFilter("medicines", "generic_name='Nitrofurantoin'");
    if (!record14_medicine_idLookup) { throw new Error("Lookup failed for medicine_id: no record in 'medicines' matching \"generic_name='Nitrofurantoin'\""); }
    record14.set("medicine_id", record14_medicine_idLookup.id);
    record14.set("primary_treatment", true);
    record14.set("alternative_treatment", false);
    record14.set("notes", "First-line antibiotic for uncomplicated UTI");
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
    const record15_disease_idLookup = app.findFirstRecordByFilter("diseases", "name='UTI'");
    if (!record15_disease_idLookup) { throw new Error("Lookup failed for disease_id: no record in 'diseases' matching \"name='UTI'\""); }
    record15.set("disease_id", record15_disease_idLookup.id);
    const record15_medicine_idLookup = app.findFirstRecordByFilter("medicines", "generic_name='Ciprofloxacin'");
    if (!record15_medicine_idLookup) { throw new Error("Lookup failed for medicine_id: no record in 'medicines' matching \"generic_name='Ciprofloxacin'\""); }
    record15.set("medicine_id", record15_medicine_idLookup.id);
    record15.set("primary_treatment", false);
    record15.set("alternative_treatment", true);
    record15.set("notes", "Fluoroquinolone for complicated UTI");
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
    const record16_disease_idLookup = app.findFirstRecordByFilter("diseases", "name='Allergic Rhinitis'");
    if (!record16_disease_idLookup) { throw new Error("Lookup failed for disease_id: no record in 'diseases' matching \"name='Allergic Rhinitis'\""); }
    record16.set("disease_id", record16_disease_idLookup.id);
    const record16_medicine_idLookup = app.findFirstRecordByFilter("medicines", "generic_name='Cetirizine'");
    if (!record16_medicine_idLookup) { throw new Error("Lookup failed for medicine_id: no record in 'medicines' matching \"generic_name='Cetirizine'\""); }
    record16.set("medicine_id", record16_medicine_idLookup.id);
    record16.set("primary_treatment", true);
    record16.set("alternative_treatment", false);
    record16.set("notes", "Non-drowsy antihistamine");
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
    const record17_disease_idLookup = app.findFirstRecordByFilter("diseases", "name='Allergic Rhinitis'");
    if (!record17_disease_idLookup) { throw new Error("Lookup failed for disease_id: no record in 'diseases' matching \"name='Allergic Rhinitis'\""); }
    record17.set("disease_id", record17_disease_idLookup.id);
    const record17_medicine_idLookup = app.findFirstRecordByFilter("medicines", "generic_name='Loratadine'");
    if (!record17_medicine_idLookup) { throw new Error("Lookup failed for medicine_id: no record in 'medicines' matching \"generic_name='Loratadine'\""); }
    record17.set("medicine_id", record17_medicine_idLookup.id);
    record17.set("primary_treatment", true);
    record17.set("alternative_treatment", false);
    record17.set("notes", "Long-acting antihistamine");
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
    const record18_disease_idLookup = app.findFirstRecordByFilter("diseases", "name='Anxiety Disorder'");
    if (!record18_disease_idLookup) { throw new Error("Lookup failed for disease_id: no record in 'diseases' matching \"name='Anxiety Disorder'\""); }
    record18.set("disease_id", record18_disease_idLookup.id);
    const record18_medicine_idLookup = app.findFirstRecordByFilter("medicines", "generic_name='Sertraline'");
    if (!record18_medicine_idLookup) { throw new Error("Lookup failed for medicine_id: no record in 'medicines' matching \"generic_name='Sertraline'\""); }
    record18.set("medicine_id", record18_medicine_idLookup.id);
    record18.set("primary_treatment", true);
    record18.set("alternative_treatment", false);
    record18.set("notes", "SSRI for anxiety and depression");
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
    const record19_disease_idLookup = app.findFirstRecordByFilter("diseases", "name='Anxiety Disorder'");
    if (!record19_disease_idLookup) { throw new Error("Lookup failed for disease_id: no record in 'diseases' matching \"name='Anxiety Disorder'\""); }
    record19.set("disease_id", record19_disease_idLookup.id);
    const record19_medicine_idLookup = app.findFirstRecordByFilter("medicines", "generic_name='Lorazepam'");
    if (!record19_medicine_idLookup) { throw new Error("Lookup failed for medicine_id: no record in 'medicines' matching \"generic_name='Lorazepam'\""); }
    record19.set("medicine_id", record19_medicine_idLookup.id);
    record19.set("primary_treatment", false);
    record19.set("alternative_treatment", true);
    record19.set("notes", "Benzodiazepine for acute anxiety");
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
    const record20_disease_idLookup = app.findFirstRecordByFilter("diseases", "name='Common Cold'");
    if (!record20_disease_idLookup) { throw new Error("Lookup failed for disease_id: no record in 'diseases' matching \"name='Common Cold'\""); }
    record20.set("disease_id", record20_disease_idLookup.id);
    const record20_medicine_idLookup = app.findFirstRecordByFilter("medicines", "generic_name='Acetaminophen'");
    if (!record20_medicine_idLookup) { throw new Error("Lookup failed for medicine_id: no record in 'medicines' matching \"generic_name='Acetaminophen'\""); }
    record20.set("medicine_id", record20_medicine_idLookup.id);
    record20.set("primary_treatment", true);
    record20.set("alternative_treatment", false);
    record20.set("notes", "Fever and pain relief");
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
    const record21_disease_idLookup = app.findFirstRecordByFilter("diseases", "name='Common Cold'");
    if (!record21_disease_idLookup) { throw new Error("Lookup failed for disease_id: no record in 'diseases' matching \"name='Common Cold'\""); }
    record21.set("disease_id", record21_disease_idLookup.id);
    const record21_medicine_idLookup = app.findFirstRecordByFilter("medicines", "generic_name='Ibuprofen'");
    if (!record21_medicine_idLookup) { throw new Error("Lookup failed for medicine_id: no record in 'medicines' matching \"generic_name='Ibuprofen'\""); }
    record21.set("medicine_id", record21_medicine_idLookup.id);
    record21.set("primary_treatment", true);
    record21.set("alternative_treatment", false);
    record21.set("notes", "Anti-inflammatory for symptoms");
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
    const record22_disease_idLookup = app.findFirstRecordByFilter("diseases", "name='Influenza'");
    if (!record22_disease_idLookup) { throw new Error("Lookup failed for disease_id: no record in 'diseases' matching \"name='Influenza'\""); }
    record22.set("disease_id", record22_disease_idLookup.id);
    const record22_medicine_idLookup = app.findFirstRecordByFilter("medicines", "generic_name='Oseltamivir'");
    if (!record22_medicine_idLookup) { throw new Error("Lookup failed for medicine_id: no record in 'medicines' matching \"generic_name='Oseltamivir'\""); }
    record22.set("medicine_id", record22_medicine_idLookup.id);
    record22.set("primary_treatment", true);
    record22.set("alternative_treatment", false);
    record22.set("notes", "Antiviral for influenza treatment");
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
    const record23_disease_idLookup = app.findFirstRecordByFilter("diseases", "name='Influenza'");
    if (!record23_disease_idLookup) { throw new Error("Lookup failed for disease_id: no record in 'diseases' matching \"name='Influenza'\""); }
    record23.set("disease_id", record23_disease_idLookup.id);
    const record23_medicine_idLookup = app.findFirstRecordByFilter("medicines", "generic_name='Acetaminophen'");
    if (!record23_medicine_idLookup) { throw new Error("Lookup failed for medicine_id: no record in 'medicines' matching \"generic_name='Acetaminophen'\""); }
    record23.set("medicine_id", record23_medicine_idLookup.id);
    record23.set("primary_treatment", false);
    record23.set("alternative_treatment", true);
    record23.set("notes", "Symptomatic relief");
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
    const record24_disease_idLookup = app.findFirstRecordByFilter("diseases", "name='Bronchitis'");
    if (!record24_disease_idLookup) { throw new Error("Lookup failed for disease_id: no record in 'diseases' matching \"name='Bronchitis'\""); }
    record24.set("disease_id", record24_disease_idLookup.id);
    const record24_medicine_idLookup = app.findFirstRecordByFilter("medicines", "generic_name='Guaifenesin'");
    if (!record24_medicine_idLookup) { throw new Error("Lookup failed for medicine_id: no record in 'medicines' matching \"generic_name='Guaifenesin'\""); }
    record24.set("medicine_id", record24_medicine_idLookup.id);
    record24.set("primary_treatment", true);
    record24.set("alternative_treatment", false);
    record24.set("notes", "Expectorant for mucus clearance");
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
    const record25_disease_idLookup = app.findFirstRecordByFilter("diseases", "name='Bronchitis'");
    if (!record25_disease_idLookup) { throw new Error("Lookup failed for disease_id: no record in 'diseases' matching \"name='Bronchitis'\""); }
    record25.set("disease_id", record25_disease_idLookup.id);
    const record25_medicine_idLookup = app.findFirstRecordByFilter("medicines", "generic_name='Dextromethorphan'");
    if (!record25_medicine_idLookup) { throw new Error("Lookup failed for medicine_id: no record in 'medicines' matching \"generic_name='Dextromethorphan'\""); }
    record25.set("medicine_id", record25_medicine_idLookup.id);
    record25.set("primary_treatment", false);
    record25.set("alternative_treatment", true);
    record25.set("notes", "Cough suppressant");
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
    const record26_disease_idLookup = app.findFirstRecordByFilter("diseases", "name='Acid Reflux'");
    if (!record26_disease_idLookup) { throw new Error("Lookup failed for disease_id: no record in 'diseases' matching \"name='Acid Reflux'\""); }
    record26.set("disease_id", record26_disease_idLookup.id);
    const record26_medicine_idLookup = app.findFirstRecordByFilter("medicines", "generic_name='Omeprazole'");
    if (!record26_medicine_idLookup) { throw new Error("Lookup failed for medicine_id: no record in 'medicines' matching \"generic_name='Omeprazole'\""); }
    record26.set("medicine_id", record26_medicine_idLookup.id);
    record26.set("primary_treatment", true);
    record26.set("alternative_treatment", false);
    record26.set("notes", "Proton pump inhibitor");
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
    const record27_disease_idLookup = app.findFirstRecordByFilter("diseases", "name='Acid Reflux'");
    if (!record27_disease_idLookup) { throw new Error("Lookup failed for disease_id: no record in 'diseases' matching \"name='Acid Reflux'\""); }
    record27.set("disease_id", record27_disease_idLookup.id);
    const record27_medicine_idLookup = app.findFirstRecordByFilter("medicines", "generic_name='Ranitidine'");
    if (!record27_medicine_idLookup) { throw new Error("Lookup failed for medicine_id: no record in 'medicines' matching \"generic_name='Ranitidine'\""); }
    record27.set("medicine_id", record27_medicine_idLookup.id);
    record27.set("primary_treatment", false);
    record27.set("alternative_treatment", true);
    record27.set("notes", "H2 receptor antagonist");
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
    const record28_disease_idLookup = app.findFirstRecordByFilter("diseases", "name='Anemia'");
    if (!record28_disease_idLookup) { throw new Error("Lookup failed for disease_id: no record in 'diseases' matching \"name='Anemia'\""); }
    record28.set("disease_id", record28_disease_idLookup.id);
    const record28_medicine_idLookup = app.findFirstRecordByFilter("medicines", "generic_name='Iron Sulfate'");
    if (!record28_medicine_idLookup) { throw new Error("Lookup failed for medicine_id: no record in 'medicines' matching \"generic_name='Iron Sulfate'\""); }
    record28.set("medicine_id", record28_medicine_idLookup.id);
    record28.set("primary_treatment", true);
    record28.set("alternative_treatment", false);
    record28.set("notes", "Iron supplementation for iron deficiency anemia");
  try {
    app.save(record28);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record29 = new Record(collection);
    const record29_disease_idLookup = app.findFirstRecordByFilter("diseases", "name='Anemia'");
    if (!record29_disease_idLookup) { throw new Error("Lookup failed for disease_id: no record in 'diseases' matching \"name='Anemia'\""); }
    record29.set("disease_id", record29_disease_idLookup.id);
    const record29_medicine_idLookup = app.findFirstRecordByFilter("medicines", "generic_name='Vitamin B12'");
    if (!record29_medicine_idLookup) { throw new Error("Lookup failed for medicine_id: no record in 'medicines' matching \"generic_name='Vitamin B12'\""); }
    record29.set("medicine_id", record29_medicine_idLookup.id);
    record29.set("primary_treatment", true);
    record29.set("alternative_treatment", false);
    record29.set("notes", "B12 supplementation for pernicious anemia");
  try {
    app.save(record29);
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