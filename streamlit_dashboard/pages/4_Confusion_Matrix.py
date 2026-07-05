# pages/4_Confusion_Matrix.py
"""Confusion Matrix and Classification Report analysis page."""
import streamlit as st
import pandas as pd
import numpy as np
from sklearn.metrics import confusion_matrix, classification_report
from utils.charts import heatmap

def main():
    st.markdown("## 🔲 Confusion Matrix & Classification Report")
    st.markdown("A deep dive into model misclassifications, showing exact true vs predicted matches.")
    
    # Load cached model payload
    payload = st.session_state.model_payload
    y_test = payload['y_test']
    y_pred = payload['y_pred']
    classes = payload['classes']
    
    # Compute Confusion Matrix
    cm = confusion_matrix(y_test, y_pred, labels=classes)
    
    # Show Heatmap
    st.subheader("Confusion Matrix Heatmap")
    st.plotly_chart(heatmap(cm, x_labels=classes, y_labels=classes, title="Confusion Matrix on Test Dataset"), use_container_width=True)
    
    st.markdown("---")
    
    # Layout for explanation & per-class table
    col_table, col_edu = st.columns([3, 2])
    
    with col_table:
        st.subheader("Classification Report")
        
        # Classification Report dict
        report_dict = classification_report(y_test, y_pred, labels=classes, target_names=classes, output_dict=True, zero_division=0)
        report_df = pd.DataFrame(report_dict).transpose()
        
        # Clean naming & styling
        report_df.columns = ["Precision", "Recall", "F1-Score", "Support"]
        report_df.index.name = "Disease Class"
        
        # Round values for printing
        report_formatted = report_df.copy()
        report_formatted["Precision"] = (report_formatted["Precision"] * 100).map('{:.1f}%'.format)
        report_formatted["Recall"] = (report_formatted["Recall"] * 100).map('{:.1f}%'.format)
        report_formatted["F1-Score"] = (report_formatted["F1-Score"] * 100).map('{:.1f}%'.format)
        report_formatted["Support"] = report_formatted["Support"].astype(int)
        
        st.dataframe(report_formatted, use_container_width=True)
        
        # Per-class accuracy computation
        st.subheader("🎯 Per-Class Diagnosis Accuracy")
        row_sums = cm.sum(axis=1)
        # Avoid division by zero
        row_sums = np.where(row_sums == 0, 1, row_sums)
        class_accuracies = np.diagonal(cm) / row_sums
        
        class_acc_df = pd.DataFrame({
            "Disease Class": classes,
            "Accuracy": [f"{acc * 100:.1f}%" for acc in class_accuracies]
        })
        st.table(class_acc_df)
        
    with col_edu:
        st.subheader("📖 Viva Terminology Guide")
        
        explanations = [
            ("True Positive (TP)", "The model correctly predicted the patient has the disease. (e.g., predicted COVID-19 and patient actually has COVID-19)."),
            ("True Negative (TN)", "The model correctly predicted the patient does not have the disease. (e.g., predicted Common Cold for a COVID-19 test negative patient)."),
            ("False Positive (FP)", "Type I Error. The model predicted the patient has the disease, but they actually do not. (e.g., patient is healthy but model predicts Diabetes)."),
            ("False Negative (FN)", "Type II Error (Critical). The model predicted the patient does not have the disease, but they actually do. (e.g., patient has Pneumonia but model predicts Common Cold).")
        ]
        
        for term, desc in explanations:
            st.markdown(f"**{term}**")
            st.markdown(f"{desc}")
            st.markdown("<br>", unsafe_allow_html=True)
            
        st.info("💡 **Clinical Safety Priority:** False Negatives are the most critical metric in healthcare ML. Missing a serious diagnosis (FN) is much more dangerous than generating a false alarm (FP).")

if __name__ == "__main__":
    main()
