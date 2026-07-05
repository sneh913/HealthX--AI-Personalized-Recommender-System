# pages/9_Report_Generation.py
"""Report Generation page allowing download of diagnostic summary, metrics, and CSV records."""
import streamlit as st
import pandas as pd
import datetime
from utils.data import generate_medical_dataset
from utils.metrics import classification_metrics

def main():
    st.markdown("## 📄 Report Generation Center")
    st.markdown("Export comprehensive diagnostic audits, metrics breakdowns, and patient databases.")
    
    # Fetch cached details
    payload = st.session_state.model_payload
    y_test = payload['y_test']
    y_pred = payload['y_pred']
    y_proba = payload['y_proba']
    metrics = classification_metrics(y_test, y_pred, y_proba)
    
    # 1. Patients Database CSV Export
    st.subheader("🗃️ Patient Assessment Database Export")
    st.markdown("Download full synthetic records (1,000 patients) for offline statistical processing (SPSS/R).")
    
    df_all = generate_medical_dataset(n_samples=1000)
    
    csv_data = df_all.to_csv(index=False).encode('utf-8')
    st.download_button(
        label="Download Patients Database (CSV) 📥",
        data=csv_data,
        file_name=f"medibot_patient_records_{datetime.date.today()}.csv",
        mime="text/csv"
    )
    
    st.markdown("---")
    
    # 2. PDF & HTML Comprehensive Performance Report
    st.subheader("📑 Diagnostic Model Performance Report")
    st.markdown("Generate a clinical-grade evaluation report including accuracy statistics and feature lists.")
    
    # HTML Report template for rendering PDF / HTML downloads
    report_html = f"""
    <html>
    <head>
        <style>
            body {{ font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; color: #333; margin: 30px; line-height: 1.5; }}
            .header {{ border-bottom: 2px solid #0284c7; padding-bottom: 15px; margin-bottom: 30px; }}
            .title {{ font-size: 26px; color: #0284c7; font-weight: bold; margin: 0; }}
            .subtitle {{ font-size: 14px; color: #64748b; margin: 5px 0 0 0; }}
            .kpi-table {{ width: 100%; border-collapse: collapse; margin-bottom: 30px; }}
            .kpi-table th, .kpi-table td {{ border: 1px solid #e2e8f0; padding: 12px; text-align: left; }}
            .kpi-table th {{ background-color: #f8fafc; color: #0284c7; font-weight: bold; }}
            .kpi-value {{ font-size: 18px; font-weight: bold; color: #0f172a; }}
            .section-title {{ font-size: 18px; color: #0f172a; border-left: 4px solid #0ea5e9; padding-left: 10px; margin-top: 30px; margin-bottom: 15px; }}
            .footer {{ margin-top: 50px; font-size: 11px; color: #94a3b8; text-align: center; border-top: 1px solid #e2e8f0; padding-top: 15px; }}
        </style>
    </head>
    <body>
        <div class="header">
            <div class="title">🏥 MediBot Clinical Model Audit Report</div>
            <div class="subtitle">Generated on: {datetime.datetime.now().strftime('%Y-%m-%d %H:%M:%S')} | MediBot Diagnostics Inc.</div>
        </div>
        
        <p>This document presents a comprehensive diagnostic model audit for the <strong>MediBot AI Diagnostic Estimator</strong>, trained on 1,200 simulated clinical assessments with 10 clinical features.</p>
        
        <div class="section-title">1. Executive Model Metrics Summary</div>
        <table class="kpi-table">
            <thead>
                <tr>
                    <th>Evaluation Metric</th>
                    <th>Audit Value</th>
                    <th>Clinical Interpretation</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>Model Accuracy</td>
                    <td class="kpi-value">{metrics['accuracy']*100:.2f}%</td>
                    <td>Overall diagnostic correct call rate</td>
                </tr>
                <tr>
                    <td>Weighted Precision</td>
                    <td class="kpi-value">{metrics['precision']*100:.2f}%</td>
                    <td>Diagnostic call specificity (relevance of alarms)</td>
                </tr>
                <tr>
                    <td>Weighted Recall (Sensitivity)</td>
                    <td class="kpi-value">{metrics['recall']*100:.2f}%</td>
                    <td>Diagnostic call sensitivity (fraction of cases caught)</td>
                </tr>
                <tr>
                    <td>Weighted F1-Score</td>
                    <td class="kpi-value">{metrics['f1']*100:.2f}%</td>
                    <td>Harmonic balance score of precision and recall</td>
                </tr>
            </tbody>
        </table>
        
        <div class="section-title">2. Estimator Pipeline Details</div>
        <ul>
            <li><strong>Classifier Algorithm:</strong> Random Forest Classifier (n_estimators=100, max_depth=8)</li>
            <li><strong>Inputs Monitored:</strong> 10 Features (fever, cough, chest_pain, fatigue, headache, blood_pressure, oxygen_level, age, diabetes_history, shortness_of_breath)</li>
            <li><strong>Outputs Classified:</strong> COVID-19, Pneumonia, Common Cold, Influenza, Cardiovascular Disease, Diabetes</li>
        </ul>
        
        <div class="section-title">3. Clinical Precaution Protocol Guidelines</div>
        <p>This machine learning system operates as an assistant. High-risk predictions (e.g. respiratory alerts triggered by low SPO₂) require verification by licensed physicians immediately.</p>
        
        <div class="footer">
            MediBot Major Engineering Project Viva Demonstration | Confidential Internal Health Metrics
        </div>
    </body>
    </html>
    """
    
    # Try compiling using WeasyPrint PDF compiler
    pdf_compiled = None
    weasyprint_error = None
    
    try:
        import weasyprint
        pdf_compiled = weasyprint.HTML(string=report_html).write_pdf()
    except Exception as e:
        weasyprint_error = str(e)
        
    col_pdf, col_html = st.columns(2)
    
    with col_pdf:
        st.markdown("#### Option A: Download PDF Report")
        if pdf_compiled:
            st.download_button(
                label="Download Report (PDF) 📄",
                data=pdf_compiled,
                file_name=f"medibot_model_audit_{datetime.date.today()}.pdf",
                mime="application/pdf"
            )
        else:
            st.warning("⚠️ **WeasyPrint PDF compiler unavailable on local environment.**")
            st.caption(f"Reason: {weasyprint_error or 'Cairo rendering library missing.'}")
            st.markdown("Please install Cairo on Windows to enable PDF export, or use **Option B** below.")
            
    with col_html:
        st.markdown("#### Option B: Download HTML Report")
        st.markdown("Downloads a styled standalone HTML file matching the PDF styling perfectly.")
        st.download_button(
            label="Download Report (HTML) 🌐",
            data=report_html.encode('utf-8'),
            file_name=f"medibot_model_audit_{datetime.date.today()}.html",
            mime="text/html"
        )

if __name__ == "__main__":
    main()
