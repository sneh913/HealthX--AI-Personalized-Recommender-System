# pages/2_How_Model_Works.py
"""How the Model Works page explaining the ML pipeline for viva assessment."""
import streamlit as st

def main():
    st.markdown("## ⚙️ How the Model Works")
    st.markdown("This section details the end-to-end Machine Learning pipeline implemented in **MediBot** for major project viva preparation.")
    
    # Visual Flow Steps
    pipeline_steps = [
        ("1. Patient Symptoms", "Patient logs symptoms (fever, cough, chest pain, fatigue, headache, shortness of breath) and vital signs (BP, O₂)."),
        ("2. Data Collection", "Real-time inputs are aggregated into a standardized dictionary representing the patient session state."),
        ("3. Preprocessing", "Numeric vital readings are scaled, and checks are executed to ensure data lies within normal medical ranges (e.g. oxygen saturation capped at 100%)."),
        ("4. Feature Encoding", "Categorical details (such as gender) are converted to numerical codes suitable for algorithmic digestion."),
        ("5. Feature Selection", "The 10 key clinical indicators are structured matching the trained feature list order expected by the Random Forest model."),
        ("6. Machine Learning Model", "The inputs pass down 100 decision trees in the RandomForestClassifier. Trees vote on the classification based on symptom thresholds."),
        ("7. Disease Prediction", "Votes are aggregated. The class with the highest relative frequency of votes becomes the final classification."),
        ("8. Confidence Analysis", "The relative voting ratio translates directly into a prediction confidence percentage."),
        ("9. Recommendation Generation", "Based on the predicted class and calculated risk levels, safety recommendations and precautions are rendered dynamically.")
    ]
    
    # Display step flow
    st.subheader("🔁 Diagnostic Workflow Pipeline")
    flow_html = " -> ".join([f"<span style='background:#e0f2fe; color:#0369a1; padding:6px 12px; border-radius:8px; margin:4px; font-weight:bold; display:inline-block;'>{s[0].split('. ')[1]}</span>" for s in pipeline_steps])
    st.markdown(flow_html, unsafe_allow_html=True)
    st.markdown("<br>", unsafe_allow_html=True)
    
    # Detailed Steps using Expanders
    st.subheader("📚 Detailed Process Stages (Viva Reference Guide)")
    
    for title, desc in pipeline_steps:
        with st.expander(f"🔍 {title}"):
            st.markdown(desc)
            if "Preprocessing" in title:
                st.info("**Technical Details:** Vitals are verified to handle anomalies (e.g., Blood pressure values mapped correctly, values out of bounds highlighted).")
            elif "Encoding" in title:
                st.info("**Technical Details:** Direct one-hot encoding or label encoding mapping. E.g., Male/Female -> 0/1.")
            elif "Model" in title:
                st.info("**Technical Details:** Random Forest builds multiple decision trees during training. It controls overfitting by averaging the result of individual decision trees.")
            elif "Confidence" in title:
                st.info("**Technical Details:** Extracted using Scikit-Learn's `predict_proba()` method representing class probabilities.")
            elif "Recommendation" in title:
                st.info("**Technical Details:** Built-in expert heuristics matching clinical precaution protocols.")
                
    st.markdown("---")
    
    # Educational Viva QA
    st.subheader("❓ Viva Question & Answer Cheat-sheet")
    
    qa_list = [
        ("Why use a Random Forest model instead of simple Decision Trees?", 
         "Decision trees are highly prone to overfitting on the training set. A Random Forest constructs an ensemble of multiple decision trees (bootstrap aggregating) to reduce variance and improve model generalization, making it far more reliable for critical diagnostic predictions."),
        
        ("How does the model handle multi-class predictions?",
         "Scikit-learn's Random Forest natively handles multi-class targets. During inference, each tree votes for a specific class (among COVID-19, Pneumonia, etc.), and the overall output is selected based on the majority votes."),
         
        ("What is the significance of the prediction confidence score?",
         "The confidence score is the probability of the selected disease class. If the model outputs 85% confidence for Pneumonia, it means 85 of the 100 decision trees voted for Pneumonia. Low confidence (< 60%) serves as a trigger to flag the case for human physician validation.")
    ]
    
    for q, a in qa_list:
        st.markdown(f"**Q: {q}**")
        st.markdown(f"*A: {a}*")
        st.markdown("<br>", unsafe_allow_html=True)

if __name__ == "__main__":
    main()
