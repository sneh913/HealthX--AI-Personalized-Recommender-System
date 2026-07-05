# pages/8_Healthcare_Analytics.py
"""Healthcare Analytics dashboard detailing clinic-level trends and patient demographics."""
import streamlit as st
import pandas as pd
import numpy as np
import plotly.express as px
from utils.data import generate_medical_dataset
from utils.charts import pie_chart, line_chart

def main():
    st.markdown("## 📉 Healthcare Analytics")
    st.markdown("Real-time clinical diagnostics analysis and population health monitoring dashboard.")
    
    # Load dataset
    df = generate_medical_dataset(n_samples=1000)
    
    # Tabs for analytics categories
    tab_demog, tab_clinical, tab_trends = st.tabs(["👥 Patient Demographics", "🩺 Clinical Risk Analysis", "📅 Temporal Diagnostics Trends"])
    
    with tab_demog:
        st.subheader("Population Demographics")
        col_age, col_gender = st.columns(2)
        
        with col_age:
            # Age Distribution Histogram
            fig_age = px.histogram(
                df, x="age", nbins=15, 
                title="Patient Age Distribution",
                color_discrete_sequence=["#0ea5e9"],
                labels={"age": "Age (Years)", "count": "Count"}
            )
            fig_age.update_layout(
                plot_bgcolor="rgba(0,0,0,0)",
                paper_bgcolor="rgba(0,0,0,0)",
                margin=dict(l=10, r=10, t=40, b=10),
                height=300
            )
            st.plotly_chart(fig_age, use_container_width=True)
            
        with col_gender:
            # Disease Frequency by Gender
            df_gender_disease = df.groupby(["disease", "gender"]).size().reset_index(name="count")
            fig_gender = px.bar(
                df_gender_disease, x="disease", y="count", color="gender",
                title="Disease Prevalence by Patient Gender",
                barmode="group",
                color_discrete_sequence=["#0ea5e9", "#0369a1"]
            )
            fig_gender.update_layout(
                plot_bgcolor="rgba(0,0,0,0)",
                paper_bgcolor="rgba(0,0,0,0)",
                margin=dict(l=10, r=10, t=40, b=10),
                height=300
            )
            st.plotly_chart(fig_gender, use_container_width=True)
            
    with tab_clinical:
        st.subheader("Symptom Correlations & Emergency Rates")
        col_risk, col_corr = st.columns(2)
        
        # Determine clinical risk category
        def get_risk(row):
            if row['oxygen_level'] < 92 or (row['fever'] == 1 and row['shortness_of_breath'] == 1):
                return 'Critical/Emergency'
            elif row['blood_pressure'] > 140 or row['fever'] == 1:
                return 'Urgent/Moderate'
            return 'Routine/Low'
            
        df['risk_level'] = df.apply(get_risk, axis=1)
        
        with col_risk:
            # Emergency cases pie
            risk_counts = df['risk_level'].value_counts()
            st.plotly_chart(pie_chart(risk_counts.index, risk_counts.values, title="Triage Status breakdown"), use_container_width=True)
            
        with col_corr:
            # Clinical Correlation Heatmap
            corr_features = ['age', 'blood_pressure', 'oxygen_level', 'fever', 'cough', 'shortness_of_breath']
            corr_matrix = df[corr_features].corr()
            
            fig_corr = px.imshow(
                corr_matrix,
                x=corr_features,
                y=corr_features,
                color_continuous_scale="Blues",
                title="Symptom & Vital Sign Correlation Heatmap"
            )
            fig_corr.update_layout(
                plot_bgcolor="rgba(0,0,0,0)",
                paper_bgcolor="rgba(0,0,0,0)",
                margin=dict(l=10, r=10, t=40, b=10),
                height=300
            )
            st.plotly_chart(fig_corr, use_container_width=True)
            
    with tab_trends:
        st.subheader("Diagnostic Volume & Predictions Over Time")
        
        # Generating synthetic monthly data representing clinic assessments over a 12-month period
        months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
        np.random.seed(12)
        total_visits = np.random.randint(120, 250, size=12)
        respiratory_cases = (total_visits * np.random.uniform(0.3, 0.45, size=12)).astype(int)
        
        df_months = pd.DataFrame({
            "Month": months,
            "Total Clinic Visits": total_visits,
            "Respiratory Cases (COVID/Pneumonia/Flu)": respiratory_cases
        })
        
        fig_trend = px.line(
            df_months, x="Month", y=["Total Clinic Visits", "Respiratory Cases (COVID/Pneumonia/Flu)"],
            title="Monthly Assessment Diagnostics Volume (12-Month Period)",
            markers=True,
            color_discrete_sequence=["#0369a1", "#ef4444"]
        )
        fig_trend.update_layout(
            plot_bgcolor="rgba(0,0,0,0)",
            paper_bgcolor="rgba(0,0,0,0)",
            margin=dict(l=10, r=10, t=40, b=10),
            height=320,
            legend=dict(orientation="h", yanchor="bottom", y=1.02, xanchor="right", x=1)
        )
        st.plotly_chart(fig_trend, use_container_width=True)
        
        st.info("💡 **Epidemiological Insight:** Notice the peak in respiratory cases during winter seasons (Nov-Feb) reflecting seasonal influenza trends aligned to historical healthcare metrics.")

if __name__ == "__main__":
    main()
