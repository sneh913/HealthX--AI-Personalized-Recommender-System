# pages/0_Dashboard_Overview.py
"""Dashboard Overview page – Executive medical analytics summary."""
import streamlit as st
import pandas as pd
from utils.data import generate_medical_dataset
from utils.charts import make_html_kpi, line_chart, bar_chart, pie_chart

def main():
    st.markdown("## 📊 Dashboard Overview")
    st.markdown("Welcome to the **MediBot AI Healthcare Dashboard**. Below is an executive summary of our diagnostics analytics.")
    
    # 1. Fetch synthetic patient database (representing patient visits)
    df = generate_medical_dataset(n_samples=1000, random_state=42)
    
    # 2. Display KPI Cards
    total_predictions = len(df)
    active_diseases = df['disease'].nunique()
    avg_age = int(df['age'].mean())
    hypertensive_count = len(df[df['blood_pressure'] > 140])
    low_oxygen_count = len(df[df['oxygen_level'] < 95])
    
    # Custom HTML metrics row
    col1, col2, col3, col4 = st.columns(4)
    with col1:
        st.markdown(make_html_kpi("Total Patient Assessments", f"{total_predictions:,}", "12% Month-over-Month", True), unsafe_allow_html=True)
    with col2:
        st.markdown(make_html_kpi("Unique Disease Profiles", f"{active_diseases}", None, True), unsafe_allow_html=True)
    with col3:
        st.markdown(make_html_kpi("Avg. Patient Age", f"{avg_age} yrs", "Median: 52 yrs", True), unsafe_allow_html=True)
    with col4:
        st.markdown(make_html_kpi("Low O₂ Alerts (<95%)", f"{low_oxygen_count}", f"{(low_oxygen_count/total_predictions)*100:.1f}% of total", False), unsafe_allow_html=True)
        
    st.markdown("<br>", unsafe_allow_html=True)
    
    # 3. Interactive Charts Section
    col_left, col_right = st.columns(2)
    
    with col_left:
        # Disease Prevalence Chart
        disease_counts = df['disease'].value_counts().reset_index()
        disease_counts.columns = ['Disease Class', 'Patient Count']
        st.plotly_chart(bar_chart(disease_counts, x='Disease Class', y='Patient Count', title="Disease Distribution across Assessments"), use_container_width=True)
        
    with col_right:
        # Demographics Pie Chart
        gender_counts = df['gender'].value_counts()
        st.plotly_chart(pie_chart(gender_counts.index, gender_counts.values, title="Patient Gender Demographics"), use_container_width=True)
        
    # Bottom Layout - Risk Breakdown & Blood Pressure distribution
    col_bot1, col_bot2 = st.columns(2)
    with col_bot1:
        # Risk classification based on symptoms
        # High Risk: Low oxygen (<92) or high fever + shortness of breath
        def get_risk(row):
            if row['oxygen_level'] < 92 or (row['fever'] == 1 and row['shortness_of_breath'] == 1):
                return 'Critical/High Risk'
            elif row['blood_pressure'] > 140 or row['fever'] == 1:
                return 'Moderate Risk'
            return 'Normal/Low Risk'
            
        df['risk_level'] = df.apply(get_risk, axis=1)
        risk_counts = df['risk_level'].value_counts()
        st.plotly_chart(pie_chart(risk_counts.index, risk_counts.values, title="Patient Clinical Risk Level Breakdown"), use_container_width=True)
        
    with col_bot2:
        # Trend line - age vs blood pressure grouped by age buckets
        df['age_group'] = pd.cut(df['age'], bins=[18, 30, 40, 50, 60, 70, 85], labels=['18-29', '30-39', '40-49', '50-59', '60-69', '70+'])
        bp_by_age = df.groupby('age_group', observed=False)['blood_pressure'].mean().reset_index()
        st.plotly_chart(line_chart(bp_by_age, x='age_group', y='blood_pressure', title="Average Systolic Blood Pressure by Age Group"), use_container_width=True)

if __name__ == "__main__":
    main()
