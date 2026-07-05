# utils/model_loader.py
"""Utility to load the trained Random Forest ML model for MediBot.
If the model file does not exist, it trains a new model on a synthetic dataset,
saves it to `models/trained_model.pkl`, and caches test metrics for dashboard consistency.
"""
import os
import joblib
from pathlib import Path
import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from utils.data import generate_medical_dataset, FEATURE_COLS

MODEL_DIR = Path(__file__).resolve().parents[1] / "models"
MODEL_PATH = MODEL_DIR / "trained_model.pkl"

def get_or_train_model():
    """Ensure a trained RandomForest model is available, training and saving if not present."""
    if not MODEL_DIR.exists():
        MODEL_DIR.mkdir(parents=True, exist_ok=True)
        
    if MODEL_PATH.is_file():
        try:
            payload = joblib.load(MODEL_PATH)
            # If the payload is a dictionary containing the model and metadata, return it
            if isinstance(payload, dict) and "model" in payload:
                return payload
            else:
                # If it's a raw model, wrap it in a dictionary
                return {"model": payload, "features": FEATURE_COLS}
        except Exception as e:
            print(f"Error loading model: {e}. Retraining...")
            
    # Generate data and train a high-quality model
    df = generate_medical_dataset(n_samples=1200, random_state=42)
    X = df[FEATURE_COLS]
    y = df['disease']
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)
    
    # Train Random Forest Classifier
    model = RandomForestClassifier(n_estimators=100, max_depth=8, random_state=42)
    model.fit(X_train, y_train)
    
    # Cache evaluation results on the test set so accuracy metrics match the model exactly
    y_pred = model.predict(X_test)
    y_proba = model.predict_proba(X_test)
    classes = list(model.classes_)
    
    payload = {
        "model": model,
        "features": FEATURE_COLS,
        "classes": classes,
        "X_train": X_train,
        "X_test": X_test,
        "y_train": y_train,
        "y_test": y_test,
        "y_pred": y_pred,
        "y_proba": y_proba
    }
    
    # Save the model payload
    joblib.dump(payload, MODEL_PATH)
    return payload

def load_model():
    """Streamlit-friendly wrapper to load the model payload."""
    return get_or_train_model()
