# app.py
"""Main entry point for the MediBot Streamlit Dashboard.
Defines page configurations, loads style assets, handles model caching,
and runs the sidebar navigation.
"""
import streamlit as st
import os

# 1. Page Configuration (must be first streamlit command)
st.set_page_config(
    page_title="MediBot AI Dashboard",
    page_icon="🏥",
    layout="wide",
    initial_sidebar_state="expanded"
)

# 2. Custom CSS for a professional, premium medical theme
st.markdown("""
<style>
    /* Primary Colors & Typography */
    html, body, [class*="css"] {
        font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
    }
    
    /* Premium KPI Card Styling */
    .kpi-container {
        display: flex;
        justify-content: space-between;
        gap: 15px;
        margin-bottom: 25px;
    }
    .kpi-card {
        flex: 1;
        background: #ffffff;
        border: 1px solid #e3e8ee;
        border-radius: 12px;
        padding: 20px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.03);
        transition: transform 0.2s ease, box-shadow 0.2s ease;
        text-align: center;
    }
    .kpi-card:hover {
        transform: translateY(-3px);
        box-shadow: 0 8px 16px rgba(0, 0, 0, 0.06);
        border-color: #0078d4;
    }
    .kpi-title {
        font-size: 0.9rem;
        color: #6b7280;
        font-weight: 600;
        text-transform: uppercase;
        margin-bottom: 8px;
    }
    .kpi-value {
        font-size: 2rem;
        color: #1f2937;
        font-weight: 700;
    }
    .kpi-delta {
        font-size: 0.85rem;
        font-weight: 600;
        margin-top: 4px;
    }
    .kpi-delta.positive {
        color: #10b981;
    }
    .kpi-delta.negative {
        color: #ef4444;
    }
    
    /* Sidebar styling overrides */
    section[data-testid="stSidebar"] {
        background-color: #f8fafc;
        border-right: 1px solid #e2e8f0;
    }
</style>
""", unsafe_allow_html=True)

# 3. Model Loading & Caching
if "model_payload" not in st.session_state:
    from utils.model_loader import load_model
    with st.spinner("Initializing MediBot AI Engine..."):
        st.session_state.model_payload = load_model()

# 4. Multi-page Navigation
pg = st.navigation({
    "🏥 MediBot Dashboard": [
        st.Page("pages/0_Dashboard_Overview.py", title="Dashboard Overview", icon="📊", default=True),
        st.Page("pages/1_Model_Overview.py", title="Model Overview", icon="🧠"),
        st.Page("pages/2_How_Model_Works.py", title="How Model Works", icon="⚙️"),
        st.Page("pages/3_Model_Accuracy.py", title="Accuracy Metrics", icon="📈"),
        st.Page("pages/4_Confusion_Matrix.py", title="Confusion Matrix", icon="🔲"),
        st.Page("pages/5_Feature_Importance.py", title="Feature Importance", icon="📌"),
        st.Page("pages/6_Live_Disease_Prediction.py", title="Live Prediction", icon="🩺"),
        st.Page("pages/7_Model_Comparison.py", title="Model Comparison", icon="⚖️"),
        st.Page("pages/8_Healthcare_Analytics.py", title="Healthcare Analytics", icon="📉"),
        st.Page("pages/9_Report_Generation.py", title="Reports", icon="📄"),
    ]
})

# Run navigation
pg.run()

# 5. Persistent Sidebar Details
st.sidebar.markdown("---")
st.sidebar.info("Model Status: Active ✅")
