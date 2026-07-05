# pages/5_Feature_Importance.py
"""Feature Importance page displaying symptom and vital sign rankings from the model."""
import streamlit as st
import pandas as pd
import plotly.express as px
from utils.charts import bar_chart

# Display friendly names for mapping
FEATURE_MAP = {
    'fever': 'Fever Symptom',
    'cough': 'Cough Symptom',
    'chest_pain': 'Chest Pain / Discomfort',
    'fatigue': 'Fatigue / Weakness',
    'headache': 'Headache Severity',
    'blood_pressure': 'Systolic Blood Pressure',
    'oxygen_level': 'Oxygen Saturation (SPO₂)',
    'age': 'Patient Age',
    'diabetes_history': 'Diabetes Family History',
    'shortness_of_breath': 'Shortness of Breath (Dyspnea)'
}

def main():
    st.markdown("## 📌 Feature Importance")
    st.markdown("These features contributed most toward disease prediction within the Random Forest decision tree nodes.")
    
    # Load model payload
    payload = st.session_state.model_payload
    model = payload['model']
    features = payload['features']
    
    # Extract importances
    importances = model.feature_importances_
    
    # Dataframe construction
    df_importance = pd.DataFrame({
        "Technical Feature": features,
        "Clinical Indicator": [FEATURE_MAP.get(f, f) for f in features],
        "Importance Value": importances,
        "Percentage Contribution": importances * 100
    }).sort_values(by="Importance Value", ascending=True) # Sorted ascending for horizontal bar chart
    
    # Plot horizontal bar chart
    st.subheader("Feature Contribution Ranking")
    
    fig = px.bar(
        df_importance,
        x="Percentage Contribution",
        y="Clinical Indicator",
        orientation="h",
        color="Percentage Contribution",
        color_continuous_scale="Blues",
        labels={"Percentage Contribution": "Relative Contribution (%)", "Clinical Indicator": "Clinical Feature"}
    )
    
    fig.update_layout(
        plot_bgcolor="rgba(0,0,0,0)",
        paper_bgcolor="rgba(0,0,0,0)",
        margin=dict(l=10, r=10, t=10, b=10),
        coloraxis_showscale=False,
        height=400
    )
    
    st.plotly_chart(fig, use_container_width=True)
    
    st.markdown("---")
    
    # Features Table ranking
    col_table, col_desc = st.columns([1, 1])
    
    with col_table:
        st.subheader("Ranked Contribution Table")
        df_display = df_importance.sort_values(by="Importance Value", ascending=False)[["Clinical Indicator", "Percentage Contribution"]].reset_index(drop=True)
        # Format percentages
        df_display["Percentage Contribution"] = df_display["Percentage Contribution"].map('{:.2f}%'.format)
        st.table(df_display)
        
    with col_desc:
        st.subheader("💡 What does this mean?")
        st.markdown("""
        In a **Random Forest Classifier**, feature importance represents the average reduction in node impurity (Gini Impurity) brought by a feature across all 100 decision trees.
        
        - **Vitals vs. Symptoms:** In our diagnostics dataset, objective vitals like **Oxygen Saturation (SPO₂)** and **Systolic Blood Pressure** rank highly because they contain continuous numerical variances that correlate strongly with respiratory conditions (like COVID-19 and Pneumonia) or chronic issues.
        - **Gini Impurity:** Features that create clear, distinct splits in the trees (e.g., severe symptoms) have higher importance values.
        - **Clinical Utility:** Identifying these rankings helps medical providers focus on the most critical clinical signs first during emergency triage.
        """)

if __name__ == "__main__":
    main()
