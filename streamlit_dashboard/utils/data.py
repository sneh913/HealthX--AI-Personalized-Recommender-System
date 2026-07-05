# utils/data.py
"""Utility to generate a realistic synthetic healthcare dataset for MediBot.
Provides consistent features, disease labels, and demographics for analysis and training.
"""
import pandas as pd
import numpy as np

# Define our canonical feature names and labels
FEATURE_COLS = [
    'fever', 'cough', 'chest_pain', 'fatigue', 'headache',
    'blood_pressure', 'oxygen_level', 'age', 'diabetes_history', 'shortness_of_breath'
]

DISEASE_CLASSES = [
    'COVID-19', 'Pneumonia', 'Common Cold', 'Influenza', 'Cardiovascular Disease', 'Diabetes'
]

def generate_medical_dataset(n_samples=1000, random_state=42):
    """Generate a realistic dataset for training and dashboard demonstration."""
    np.random.seed(random_state)
    
    # Binary features (0 or 1)
    fever = np.random.binomial(1, 0.35, n_samples)
    cough = np.random.binomial(1, 0.40, n_samples)
    chest_pain = np.random.binomial(1, 0.20, n_samples)
    fatigue = np.random.binomial(1, 0.45, n_samples)
    headache = np.random.binomial(1, 0.30, n_samples)
    diabetes_history = np.random.binomial(1, 0.15, n_samples)
    shortness_of_breath = np.random.binomial(1, 0.25, n_samples)
    
    # Numeric features
    age = np.random.randint(18, 85, n_samples)
    # Systolic blood pressure (normal to hypertensive range)
    blood_pressure = np.random.normal(125, 15, n_samples).astype(int)
    # Oxygen saturation level
    oxygen_level = np.random.normal(97, 2, n_samples).clip(80, 100)
    
    # Initialize target diseases list
    diseases = []
    
    for i in range(n_samples):
        # We assign the disease based on symptom scoring + some noise
        # COVID-19 rules: high association with fever, cough, shortness of breath, low oxygen
        covid_score = fever[i] * 3 + cough[i] * 2 + shortness_of_breath[i] * 3 + (95 - oxygen_level[i]) * 0.5
        
        # Pneumonia rules: cough, fever, shortness of breath, low oxygen, older age
        pneumonia_score = cough[i] * 3 + fever[i] * 2 + shortness_of_breath[i] * 4 + (age[i] / 20) + (95 - oxygen_level[i]) * 0.3
        
        # Common Cold rules: cough, headache, no/low fever, normal oxygen
        cold_score = cough[i] * 3 + headache[i] * 2 + (1 - fever[i]) * 2
        
        # Influenza rules: high fever, cough, headache, severe fatigue
        flu_score = fever[i] * 4 + cough[i] * 2 + headache[i] * 2 + fatigue[i] * 2
        
        # Cardiovascular Disease rules: chest pain, high blood pressure, older age
        cardio_score = chest_pain[i] * 5 + (blood_pressure[i] - 120) * 0.15 + (age[i] / 15)
        
        # Diabetes rules: family history, older age, fatigue, blood pressure
        diabetes_score = diabetes_history[i] * 6 + (age[i] / 15) + fatigue[i] * 2 + (blood_pressure[i] - 120) * 0.05
        
        # Add random noise to each score to make the model training non-trivial
        scores = {
            'COVID-19': covid_score + np.random.normal(0, 1),
            'Pneumonia': pneumonia_score + np.random.normal(0, 1),
            'Common Cold': cold_score + np.random.normal(0, 1),
            'Influenza': flu_score + np.random.normal(0, 1),
            'Cardiovascular Disease': cardio_score + np.random.normal(0, 1),
            'Diabetes': diabetes_score + np.random.normal(0, 1)
        }
        
        # Select disease with highest score
        assigned_disease = max(scores, key=scores.get)
        diseases.append(assigned_disease)
        
    df = pd.DataFrame({
        'age': age,
        'gender': np.random.choice(['Male', 'Female'], n_samples, p=[0.49, 0.51]),
        'blood_pressure': blood_pressure,
        'oxygen_level': np.round(oxygen_level, 1),
        'fever': fever,
        'cough': cough,
        'chest_pain': chest_pain,
        'fatigue': fatigue,
        'headache': headache,
        'diabetes_history': diabetes_history,
        'shortness_of_breath': shortness_of_breath,
        'disease': diseases
    })
    
    return df
