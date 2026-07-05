# utils/metrics.py
"""Utility functions for calculating model performance metrics.
All functions accept true labels and predicted labels (or probabilities) and return a dict of scores.
"""
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, roc_auc_score
import numpy as np

def classification_metrics(y_true, y_pred, y_proba=None, average="weighted"):
    """Calculate common classification metrics.

    Parameters
    ----------
    y_true : array-like
        Ground truth labels.
    y_pred : array-like
        Predicted class labels.
    y_proba : array-like, optional
        Predicted probabilities for each class. Required for ROC AUC.
    average : str, default "weighted"
        Averaging method for multi‑class metrics.

    Returns
    -------
    dict
        Dictionary with keys: accuracy, precision, recall, f1, roc_auc (if y_proba provided).
    """
    metrics = {
        "accuracy": accuracy_score(y_true, y_pred),
        "precision": precision_score(y_true, y_pred, average=average, zero_division=0),
        "recall": recall_score(y_true, y_pred, average=average, zero_division=0),
        "f1": f1_score(y_true, y_pred, average=average, zero_division=0),
    }
    if y_proba is not None:
        # For multi‑class, compute macro average ROC AUC
        try:
            metrics["roc_auc"] = roc_auc_score(y_true, y_proba, multi_class="ovr", average="macro")
        except Exception:
            metrics["roc_auc"] = np.nan
    return metrics
