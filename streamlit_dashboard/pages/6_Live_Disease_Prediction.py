# pages/6_Live_Disease_Prediction.py
"""Interactive Live Disease Prediction demo page."""
import streamlit as st
import pandas as pd
import numpy as np
import plotly.express as px
from utils.data import FEATURE_COLS

def main():
    st.markdown("## 🩺 Live Disease Prediction Demo")
    st.markdown("Input patient demographics, vital signs, and symptom indications to run real-time Random Forest predictions.")
    
    # Load cached model payload
    payload = st.session_state.model_payload
    model = payload['model']
    classes = payload['classes']
    
    # Form layout for input fields
    with st.form("patient_data_form"):
        st.subheader("📋 Patient Profile Details")
        
        col_dem1, col_dem2, col_dem3 = st.columns(3)
        with col_dem1:
            age = st.slider("Patient Age (Years):", min_value=18, max_value=100, value=45)
        with col_dem2:
            blood_pressure = st.slider("Systolic Blood Pressure (mmHg):", min_value=80, max_value=200, value=120, help="Systolic pressure (the upper number in blood pressure readings).")
        with col_dem3:
            oxygen_level = st.slider("Oxygen Saturation (SPO₂ %):", min_value=75.0, max_value=100.0, value=98.0, step=0.1)
            
        st.markdown("---")
        st.subheader("🤒 Symptom Checklist")
        
        col_sym1, col_sym2, col_sym3 = st.columns(3)
        with col_sym1:
            fever = st.selectbox("Fever Symptoms:", ["No", "Yes"])
            cough = st.selectbox("Cough Symptoms:", ["No", "Yes"])
            chest_pain = st.selectbox("Chest Pain / Discomfort:", ["No", "Yes"])
        with col_sym2:
            fatigue = st.selectbox("Generalized Fatigue:", ["No", "Yes"])
            headache = st.selectbox("Severe Headache:", ["No", "Yes"])
            shortness_of_breath = st.selectbox("Shortness of Breath (Dyspnea):", ["No", "Yes"])
        with col_sym3:
            diabetes_history = st.selectbox("Family History of Diabetes:", ["No", "Yes"])
            
        # Submit Button
        submit_btn = st.form_submit_button("Predict Disease Diagnosis ⚕️", type="primary")
        
    if submit_btn:
        # Convert selects to binary values
        val_map = {"No": 0, "Yes": 1}
        
        # Prepare input dictionary aligning to FEATURE_COLS
        patient_record = {
            'fever': val_map[fever],
            'cough': val_map[cough],
            'chest_pain': val_map[chest_pain],
            'fatigue': val_map[fatigue],
            'headache': val_map[headache],
            'blood_pressure': blood_pressure,
            'oxygen_level': oxygen_level,
            'age': age,
            'diabetes_history': val_map[diabetes_history],
            'shortness_of_breath': val_map[shortness_of_breath]
        }
        
        # Structure as pandas dataframe
        input_df = pd.DataFrame([patient_record])[FEATURE_COLS]
        
        # Inference
        pred_disease = model.predict(input_df)[0]
        probabilities = model.predict_proba(input_df)[0]
        
        # Fetch confidence score
        pred_index = list(classes).index(pred_disease)
        confidence = probabilities[pred_index]
        
        # Determine Risk Level
        if oxygen_level < 92 or (val_map[fever] == 1 and val_map[shortness_of_breath] == 1 and age > 65):
            risk_level = "Critical / High"
            risk_color = "red"
        elif blood_pressure > 140 or val_map[fever] == 1 or val_map[shortness_of_breath] == 1:
            risk_level = "Moderate"
            risk_color = "orange"
        else:
            risk_level = "Low / Normal"
            risk_color = "green"
            
        # Clincal Precautions
        precautions = {
            "COVID-19": "Isolate immediately, monitor SPO₂ readings, stay hydrated, and consult a telehealth practitioner.",
            "Pneumonia": "Seek immediate doctor examination. Chest X-ray and prescription antibiotics/bronchodilators are typically required.",
            "Common Cold": "Rest, drink warm fluids, and take over-the-counter symptoms medication. Monitor for fever.",
            "Influenza": "Rest and monitor vitals. Take antiviral medication if prescribed within 48 hours. Stay isolated.",
            "Cardiovascular Disease": "Consult a cardiologist immediately. Avoid physical exertion. Track BP twice daily.",
            "Diabetes": "Consult an endocrinologist. Regular blood sugar checks, low glycemic index foods, and prescribed therapy."
        }
        
        # Display Results
        st.markdown("---")
        st.subheader("📊 Diagnostic Assessment Results")
        
        col_res1, col_res2 = st.columns([1, 1])
        
        with col_res1:
            # Main prediction card
            st.markdown(f"""
            <div style="background-color: #f8fafc; border: 2px solid #0ea5e9; border-radius: 12px; padding: 25px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);">
                <h4 style="margin: 0 0 10px 0; color: #64748b;">Predicted Disease Profile:</h4>
                <h2 style="margin: 0 0 15px 0; color: #0284c7;">{pred_disease}</h2>
                <h4 style="margin: 0 0 5px 0; color: #64748b;">Prediction Confidence:</h4>
                <h3 style="margin: 0 0 15px 0; color: #0ea5e9;">{confidence * 100:.1f}%</h3>
                <h4 style="margin: 0 0 5px 0; color: #64748b;">Clinical Risk Category:</h4>
                <h3 style="margin: 0; color: {risk_color};">{risk_level}</h3>
            </div>
            """, unsafe_allow_html=True)
            
            st.markdown("<br>", unsafe_allow_html=True)
            st.markdown("**Recommended Clinical Actions:**")
            st.info(precautions.get(pred_disease, "Consult your physician for a full diagnostic workup."))
            
        with col_res2:
            st.markdown("#### Diagnosis Probabilities Breakdown")
            prob_df = pd.DataFrame({
                "Disease Profile": classes,
                "Probability (%)": probabilities * 100
            }).sort_values(by="Probability (%)", ascending=True)
            
            fig = px.bar(
                prob_df,
                x="Probability (%)",
                y="Disease Profile",
                orientation="h",
                color="Probability (%)",
                color_continuous_scale="Blues",
                range_x=[0, 100]
            )
            fig.update_layout(
                plot_bgcolor="rgba(0,0,0,0)",
                paper_bgcolor="rgba(0,0,0,0)",
                coloraxis_showscale=False,
                margin=dict(l=10, r=10, t=10, b=10),
                height=260
            )
            st.plotly_chart(fig, use_container_width=True)

if __name__ == "__main__":
    main()
