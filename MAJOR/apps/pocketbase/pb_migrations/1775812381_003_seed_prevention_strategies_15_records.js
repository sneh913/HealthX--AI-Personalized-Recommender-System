/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("prevention_strategies");

  const record0 = new Record(collection);
    record0.set("disease_name", "Hypertension");
    record0.set("lifestyle_modifications", ["Reduce sodium intake to <2300mg/day", "Maintain healthy weight (BMI 18.5-24.9)", "Exercise 150 minutes/week", "Limit alcohol consumption", "Manage stress through meditation"]);
    record0.set("dietary_changes", ["Increase potassium-rich foods", "Reduce processed foods", "Increase whole grains", "Limit saturated fats", "Increase fruits and vegetables"]);
    record0.set("exercise_recommendations", ["Aerobic exercise 30 min/day", "Resistance training 2x/week", "Avoid strenuous activities", "Gradual progression", "Consistency is key"]);
    record0.set("stress_management", ["Meditation 10-15 min/day", "Deep breathing exercises", "Yoga or tai chi", "Progressive muscle relaxation", "Counseling if needed"]);
    record0.set("sleep_recommendations", ["7-9 hours per night", "Consistent sleep schedule", "Dark, cool bedroom", "Avoid caffeine after 2pm", "Limit screen time before bed"]);
    record0.set("vaccinations", ["Annual flu vaccine", "Pneumococcal vaccine if 65+"]);
    record0.set("regular_checkups", "Blood pressure monitoring every 3-6 months");
    record0.set("avoid_triggers", ["Avoid high-sodium foods", "Avoid excessive caffeine", "Avoid smoking", "Avoid secondhand smoke"]);
    record0.set("supplements", ["Potassium supplements if deficient", "Magnesium supplements", "Omega-3 fatty acids"]);
    record0.set("when_to_see_doctor", "If BP consistently > 140/90 or symptoms develop");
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
    record1.set("disease_name", "Diabetes");
    record1.set("lifestyle_modifications", ["Maintain healthy weight", "Regular physical activity", "Consistent meal timing", "Stress management", "Adequate sleep"]);
    record1.set("dietary_changes", ["Low glycemic index foods", "Increase fiber intake", "Reduce refined sugars", "Portion control", "Balanced macronutrients"]);
    record1.set("exercise_recommendations", ["150 min moderate aerobic activity/week", "Resistance training 2-3x/week", "Flexibility exercises", "Avoid prolonged sitting", "Monitor blood glucose before/after exercise"]);
    record1.set("stress_management", ["Stress reduction techniques", "Regular counseling", "Support groups", "Mindfulness meditation", "Adequate rest"]);
    record1.set("sleep_recommendations", ["7-9 hours per night", "Consistent sleep schedule", "Avoid sleep apnea", "Manage sleep disorders", "Avoid late-night eating"]);
    record1.set("vaccinations", ["Annual flu vaccine", "Pneumococcal vaccine", "COVID-19 vaccine"]);
    record1.set("regular_checkups", "HbA1c testing every 3 months, annual eye and foot exams");
    record1.set("avoid_triggers", ["Avoid high-sugar foods", "Avoid excessive carbohydrates", "Avoid stress", "Avoid smoking"]);
    record1.set("supplements", ["Chromium if deficient", "Alpha-lipoic acid", "Cinnamon supplements"]);
    record1.set("when_to_see_doctor", "If blood glucose consistently abnormal or complications develop");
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
    record2.set("disease_name", "Asthma");
    record2.set("lifestyle_modifications", ["Avoid known triggers", "Maintain healthy weight", "Regular exercise", "Stress management", "Avoid smoking"]);
    record2.set("dietary_changes", ["Anti-inflammatory foods", "Omega-3 rich foods", "Avoid food triggers", "Increase antioxidants", "Avoid sulfites"]);
    record2.set("exercise_recommendations", ["Regular aerobic exercise", "Warm-up before exercise", "Cool-down after exercise", "Avoid cold air exposure", "Use inhaler before exercise if needed"]);
    record2.set("stress_management", ["Stress reduction techniques", "Relaxation exercises", "Counseling", "Support groups", "Adequate rest"]);
    record2.set("sleep_recommendations", ["7-9 hours per night", "Elevate head of bed", "Avoid allergens in bedroom", "Maintain humidity", "Avoid late-night eating"]);
    record2.set("vaccinations", ["Annual flu vaccine", "Pneumococcal vaccine"]);
    record2.set("regular_checkups", "Pulmonary function tests annually, medication review every 3-6 months");
    record2.set("avoid_triggers", ["Avoid air pollution", "Avoid allergens", "Avoid cold air", "Avoid smoke", "Avoid strong odors"]);
    record2.set("supplements", ["Vitamin D if deficient", "Magnesium", "Omega-3 fatty acids"]);
    record2.set("when_to_see_doctor", "If symptoms worsen or rescue inhaler needed > 2x/week");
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
    record3.set("disease_name", "Pneumonia");
    record3.set("lifestyle_modifications", ["Avoid smoking", "Avoid secondhand smoke", "Maintain good hygiene", "Avoid crowded places during illness season", "Get adequate rest"]);
    record3.set("dietary_changes", ["Increase protein intake", "Increase vitamin C foods", "Increase zinc-rich foods", "Stay well-hydrated", "Avoid alcohol"]);
    record3.set("exercise_recommendations", ["Light activity during recovery", "Gradual return to normal exercise", "Avoid strenuous activity during acute phase", "Breathing exercises", "Gentle walking"]);
    record3.set("stress_management", ["Adequate rest", "Stress reduction", "Support from family", "Counseling if needed", "Relaxation techniques"]);
    record3.set("sleep_recommendations", ["8-10 hours per night", "Elevate head of bed", "Maintain humidity", "Avoid irritants", "Rest is critical for recovery"]);
    record3.set("vaccinations", ["Pneumococcal vaccine", "Annual flu vaccine", "COVID-19 vaccine"]);
    record3.set("regular_checkups", "Follow-up chest X-ray after 4-6 weeks");
    record3.set("avoid_triggers", ["Avoid smoking", "Avoid air pollution", "Avoid secondhand smoke", "Avoid crowded places"]);
    record3.set("supplements", ["Vitamin C supplements", "Zinc supplements", "Probiotics"]);
    record3.set("when_to_see_doctor", "If fever persists > 3 days or symptoms worsen");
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
    record4.set("disease_name", "Migraine");
    record4.set("lifestyle_modifications", ["Identify and avoid triggers", "Maintain regular sleep schedule", "Manage stress", "Stay hydrated", "Regular exercise"]);
    record4.set("dietary_changes", ["Avoid trigger foods (chocolate, cheese, caffeine)", "Maintain regular meal times", "Avoid skipping meals", "Limit alcohol", "Avoid artificial sweeteners"]);
    record4.set("exercise_recommendations", ["Regular aerobic exercise", "Avoid overexertion", "Yoga or stretching", "Gradual progression", "Consistency important"]);
    record4.set("stress_management", ["Stress reduction techniques", "Meditation", "Biofeedback", "Counseling", "Relaxation exercises"]);
    record4.set("sleep_recommendations", ["7-9 hours per night", "Consistent sleep schedule", "Dark, quiet bedroom", "Avoid sleep deprivation", "Avoid oversleeping"]);
    record4.set("vaccinations", ["Annual flu vaccine"]);
    record4.set("regular_checkups", "Neurologist consultation if frequent migraines");
    record4.set("avoid_triggers", ["Avoid known food triggers", "Avoid stress", "Avoid sleep disruption", "Avoid hormonal triggers", "Avoid environmental triggers"]);
    record4.set("supplements", ["Magnesium supplements", "Riboflavin (B2)", "Coenzyme Q10"]);
    record4.set("when_to_see_doctor", "If migraine frequency increases or new symptoms develop");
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
    record5.set("disease_name", "Gastroenteritis");
    record5.set("lifestyle_modifications", ["Practice good hygiene", "Avoid contaminated food/water", "Wash hands frequently", "Avoid close contact with infected persons", "Maintain clean environment"]);
    record5.set("dietary_changes", ["Clear liquids initially", "Gradual return to solid foods", "Bland diet (BRAT)", "Avoid dairy temporarily", "Avoid fatty foods"]);
    record5.set("exercise_recommendations", ["Rest during acute phase", "Light activity during recovery", "Avoid strenuous exercise", "Gradual return to normal activity", "Listen to body signals"]);
    record5.set("stress_management", ["Adequate rest", "Stress reduction", "Support from family", "Relaxation techniques", "Counseling if needed"]);
    record5.set("sleep_recommendations", ["Adequate rest", "Elevate head of bed", "Avoid late-night eating", "Maintain hydration", "Sleep aids recovery"]);
    record5.set("vaccinations", ["Rotavirus vaccine for children", "Hepatitis A vaccine"]);
    record5.set("regular_checkups", "Follow-up if symptoms persist > 3 days");
    record5.set("avoid_triggers", ["Avoid contaminated food", "Avoid contaminated water", "Avoid close contact with infected persons", "Avoid poor hygiene"]);
    record5.set("supplements", ["Electrolyte replacement", "Probiotics", "Ginger supplements"]);
    record5.set("when_to_see_doctor", "If severe dehydration, bloody stools, or high fever develops");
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
    record6.set("disease_name", "Thyroid Disorder");
    record6.set("lifestyle_modifications", ["Maintain healthy weight", "Regular exercise", "Stress management", "Adequate sleep", "Avoid iodine extremes"]);
    record6.set("dietary_changes", ["Adequate iodine intake", "Selenium-rich foods", "Zinc-rich foods", "Avoid goitrogenic foods if hypothyroid", "Balanced nutrition"]);
    record6.set("exercise_recommendations", ["Regular aerobic exercise", "Resistance training", "Flexibility exercises", "Gradual progression", "Consistency important"]);
    record6.set("stress_management", ["Stress reduction techniques", "Meditation", "Yoga", "Counseling", "Support groups"]);
    record6.set("sleep_recommendations", ["7-9 hours per night", "Consistent sleep schedule", "Dark, cool bedroom", "Avoid stimulants", "Manage sleep disorders"]);
    record6.set("vaccinations", ["Annual flu vaccine"]);
    record6.set("regular_checkups", "TSH testing every 6-12 months");
    record6.set("avoid_triggers", ["Avoid excessive iodine", "Avoid iodine deficiency", "Avoid stress", "Avoid smoking"]);
    record6.set("supplements", ["Selenium supplements", "Zinc supplements", "Iron if deficient"]);
    record6.set("when_to_see_doctor", "If symptoms persist despite medication or new symptoms develop");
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
    record7.set("disease_name", "UTI");
    record7.set("lifestyle_modifications", ["Maintain good hygiene", "Urinate regularly", "Avoid holding urine", "Wear breathable underwear", "Avoid irritants"]);
    record7.set("dietary_changes", ["Increase water intake", "Cranberry juice or supplements", "Avoid irritating foods", "Limit caffeine", "Limit alcohol"]);
    record7.set("exercise_recommendations", ["Regular moderate exercise", "Avoid prolonged sitting", "Pelvic floor exercises", "Avoid strenuous activity during infection", "Gradual return to normal"]);
    record7.set("stress_management", ["Stress reduction", "Adequate rest", "Support from family", "Relaxation techniques", "Counseling if needed"]);
    record7.set("sleep_recommendations", ["7-9 hours per night", "Adequate rest during infection", "Avoid sleep deprivation", "Maintain hydration", "Elevate legs if needed"]);
    record7.set("vaccinations", ["No specific vaccine"]);
    record7.set("regular_checkups", "Urinalysis if recurrent infections");
    record7.set("avoid_triggers", ["Avoid holding urine", "Avoid irritants", "Avoid dehydration", "Avoid sexual irritation"]);
    record7.set("supplements", ["Cranberry supplements", "D-mannose", "Probiotics"]);
    record7.set("when_to_see_doctor", "If symptoms persist > 3 days or fever develops");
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
    record8.set("disease_name", "Allergic Rhinitis");
    record8.set("lifestyle_modifications", ["Avoid known allergens", "Keep environment clean", "Use air filters", "Maintain humidity", "Avoid smoking"]);
    record8.set("dietary_changes", ["Avoid trigger foods", "Increase anti-inflammatory foods", "Omega-3 rich foods", "Avoid alcohol", "Avoid processed foods"]);
    record8.set("exercise_recommendations", ["Regular exercise", "Avoid outdoor exercise during high pollen", "Indoor exercise preferred", "Gradual progression", "Consistency important"]);
    record8.set("stress_management", ["Stress reduction techniques", "Meditation", "Yoga", "Counseling", "Support groups"]);
    record8.set("sleep_recommendations", ["7-9 hours per night", "Elevate head of bed", "Use saline rinse before bed", "Maintain humidity", "Avoid allergens in bedroom"]);
    record8.set("vaccinations", ["Annual flu vaccine"]);
    record8.set("regular_checkups", "Allergy testing if needed");
    record8.set("avoid_triggers", ["Avoid known allergens", "Avoid pollen", "Avoid dust mites", "Avoid pet dander", "Avoid mold"]);
    record8.set("supplements", ["Quercetin", "Vitamin C", "Probiotics"]);
    record8.set("when_to_see_doctor", "If symptoms worsen or interfere with daily activities");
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
    record9.set("disease_name", "Anxiety Disorder");
    record9.set("lifestyle_modifications", ["Regular exercise", "Maintain social connections", "Avoid caffeine", "Avoid alcohol", "Maintain routine"]);
    record9.set("dietary_changes", ["Balanced nutrition", "Avoid caffeine", "Avoid alcohol", "Increase omega-3 foods", "Avoid processed foods"]);
    record9.set("exercise_recommendations", ["150 min moderate aerobic activity/week", "Yoga or tai chi", "Strength training", "Outdoor activities", "Consistency important"]);
    record9.set("stress_management", ["Cognitive behavioral therapy", "Meditation", "Deep breathing", "Progressive muscle relaxation", "Mindfulness"]);
    record9.set("sleep_recommendations", ["7-9 hours per night", "Consistent sleep schedule", "Dark, cool bedroom", "Avoid screens before bed", "Relaxation techniques"]);
    record9.set("vaccinations", ["Annual flu vaccine"]);
    record9.set("regular_checkups", "Regular mental health check-ups");
    record9.set("avoid_triggers", ["Avoid caffeine", "Avoid alcohol", "Avoid stress", "Avoid isolation", "Avoid sleep deprivation"]);
    record9.set("supplements", ["Magnesium", "L-theanine", "Omega-3 fatty acids"]);
    record9.set("when_to_see_doctor", "If symptoms interfere with daily functioning or suicidal thoughts develop");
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
    record10.set("disease_name", "Common Cold");
    record10.set("lifestyle_modifications", ["Practice good hygiene", "Avoid close contact with infected persons", "Wash hands frequently", "Avoid touching face", "Maintain clean environment"]);
    record10.set("dietary_changes", ["Increase vitamin C foods", "Increase zinc-rich foods", "Stay well-hydrated", "Warm liquids", "Avoid alcohol"]);
    record10.set("exercise_recommendations", ["Rest during acute phase", "Light activity during recovery", "Avoid strenuous exercise", "Gradual return to normal", "Listen to body signals"]);
    record10.set("stress_management", ["Adequate rest", "Stress reduction", "Support from family", "Relaxation techniques", "Counseling if needed"]);
    record10.set("sleep_recommendations", ["8-10 hours per night", "Elevate head of bed", "Maintain humidity", "Avoid irritants", "Rest aids recovery"]);
    record10.set("vaccinations", ["Annual flu vaccine"]);
    record10.set("regular_checkups", "No specific follow-up needed");
    record10.set("avoid_triggers", ["Avoid close contact with infected persons", "Avoid poor hygiene", "Avoid stress", "Avoid smoking"]);
    record10.set("supplements", ["Vitamin C supplements", "Zinc lozenges", "Ginger supplements"]);
    record10.set("when_to_see_doctor", "If symptoms persist > 10 days or worsen");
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
    record11.set("disease_name", "Influenza");
    record11.set("lifestyle_modifications", ["Practice good hygiene", "Avoid close contact with infected persons", "Wash hands frequently", "Avoid touching face", "Stay home when sick"]);
    record11.set("dietary_changes", ["Increase vitamin C foods", "Increase protein", "Stay well-hydrated", "Warm liquids", "Avoid alcohol"]);
    record11.set("exercise_recommendations", ["Rest during acute phase", "Light activity during recovery", "Avoid strenuous exercise", "Gradual return to normal", "Listen to body signals"]);
    record11.set("stress_management", ["Adequate rest", "Stress reduction", "Support from family", "Relaxation techniques", "Counseling if needed"]);
    record11.set("sleep_recommendations", ["8-10 hours per night", "Elevate head of bed", "Maintain humidity", "Avoid irritants", "Rest aids recovery"]);
    record11.set("vaccinations", ["Annual flu vaccine", "COVID-19 vaccine"]);
    record11.set("regular_checkups", "Follow-up if complications develop");
    record11.set("avoid_triggers", ["Avoid close contact with infected persons", "Avoid poor hygiene", "Avoid stress", "Avoid smoking"]);
    record11.set("supplements", ["Vitamin C supplements", "Zinc supplements", "Probiotics"]);
    record11.set("when_to_see_doctor", "If severe symptoms or complications develop");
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
    record12.set("disease_name", "Bronchitis");
    record12.set("lifestyle_modifications", ["Avoid smoking", "Avoid secondhand smoke", "Avoid air pollution", "Maintain good hygiene", "Avoid respiratory irritants"]);
    record12.set("dietary_changes", ["Increase vitamin C foods", "Increase protein", "Stay well-hydrated", "Warm liquids", "Avoid alcohol"]);
    record12.set("exercise_recommendations", ["Rest during acute phase", "Light activity during recovery", "Breathing exercises", "Gradual return to normal", "Avoid strenuous activity"]);
    record12.set("stress_management", ["Adequate rest", "Stress reduction", "Support from family", "Relaxation techniques", "Counseling if needed"]);
    record12.set("sleep_recommendations", ["8-10 hours per night", "Elevate head of bed", "Maintain humidity", "Use humidifier", "Rest aids recovery"]);
    record12.set("vaccinations", ["Annual flu vaccine", "Pneumococcal vaccine"]);
    record12.set("regular_checkups", "Follow-up if symptoms persist > 3 weeks");
    record12.set("avoid_triggers", ["Avoid smoking", "Avoid air pollution", "Avoid secondhand smoke", "Avoid respiratory irritants"]);
    record12.set("supplements", ["Vitamin C supplements", "Zinc supplements", "Honey"]);
    record12.set("when_to_see_doctor", "If cough persists > 3 weeks or hemoptysis develops");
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
    record13.set("disease_name", "Acid Reflux");
    record13.set("lifestyle_modifications", ["Maintain healthy weight", "Avoid tight clothing", "Elevate head of bed", "Avoid lying down after meals", "Manage stress"]);
    record13.set("dietary_changes", ["Avoid trigger foods", "Avoid spicy foods", "Avoid fatty foods", "Avoid caffeine", "Avoid alcohol", "Eat smaller meals"]);
    record13.set("exercise_recommendations", ["Regular moderate exercise", "Avoid strenuous activity after meals", "Avoid bending or lying down after exercise", "Gradual progression", "Consistency important"]);
    record13.set("stress_management", ["Stress reduction techniques", "Meditation", "Yoga", "Counseling", "Support groups"]);
    record13.set("sleep_recommendations", ["7-9 hours per night", "Elevate head of bed 30 degrees", "Avoid late-night eating", "Avoid sleep deprivation", "Maintain consistent schedule"]);
    record13.set("vaccinations", ["Annual flu vaccine"]);
    record13.set("regular_checkups", "Endoscopy if symptoms persist despite treatment");
    record13.set("avoid_triggers", ["Avoid trigger foods", "Avoid lying down after meals", "Avoid tight clothing", "Avoid stress", "Avoid smoking"]);
    record13.set("supplements", ["Probiotics", "Ginger supplements", "Slippery elm"]);
    record13.set("when_to_see_doctor", "If symptoms persist despite lifestyle changes or new symptoms develop");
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
    record14.set("disease_name", "Anemia");
    record14.set("lifestyle_modifications", ["Maintain healthy diet", "Regular exercise", "Manage stress", "Adequate sleep", "Avoid smoking"]);
    record14.set("dietary_changes", ["Increase iron-rich foods", "Increase vitamin C foods", "Increase B12-rich foods", "Increase folate-rich foods", "Avoid tea and coffee with meals"]);
    record14.set("exercise_recommendations", ["Regular moderate exercise", "Avoid strenuous activity", "Gradual progression", "Consistency important", "Listen to body signals"]);
    record14.set("stress_management", ["Stress reduction techniques", "Meditation", "Yoga", "Counseling", "Support groups"]);
    record14.set("sleep_recommendations", ["7-9 hours per night", "Consistent sleep schedule", "Dark, cool bedroom", "Avoid stimulants", "Adequate rest"]);
    record14.set("vaccinations", ["Annual flu vaccine"]);
    record14.set("regular_checkups", "Hemoglobin testing every 3-6 months");
    record14.set("avoid_triggers", ["Avoid blood loss", "Avoid poor nutrition", "Avoid stress", "Avoid smoking"]);
    record14.set("supplements", ["Iron supplements", "Vitamin B12 supplements", "Folate supplements"]);
    record14.set("when_to_see_doctor", "If symptoms persist despite supplementation or new symptoms develop");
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