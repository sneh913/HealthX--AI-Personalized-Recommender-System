# utils/charts.py
"""Helper functions to create Plotly and HTML visualization cards.
Ensures uniform styling across the entire dashboard.
"""
import plotly.graph_objects as go
import plotly.express as px
import pandas as pd
import numpy as np

# Medical Palette colors
PRIMARY_TEAL = "#0ea5e9"  # sky-500
DARK_TEAL = "#0369a1"     # sky-700
LIGHT_BLUE = "#e0f2fe"    # sky-100
ACCENT_BLUE = "#0284c7"   # sky-600
NEUTRAL_DARK = "#1e293b"  # slate-800
NEUTRAL_LIGHT = "#f8fafc" # slate-50

def make_html_kpi(title: str, value: str, delta: str = None, is_positive: bool = True):
    """Generate a premium, modern HTML KPI card with CSS transition effects."""
    delta_class = "positive" if is_positive else "negative"
    delta_prefix = "↑" if is_positive else "↓"
    delta_html = f'<div class="kpi-delta {delta_class}">{delta_prefix} {delta}</div>' if delta else ''
    
    return f"""
    <div class="kpi-card">
        <div class="kpi-title">{title}</div>
        <div class="kpi-value">{value}</div>
        {delta_html}
    </div>
    """

def line_chart(df: pd.DataFrame, x: str, y: str, title: str = ""):
    """Polished interactive line chart."""
    fig = px.line(
        df, x=x, y=y, title=title,
        color_discrete_sequence=[PRIMARY_TEAL],
        markers=True
    )
    fig.update_layout(
        plot_bgcolor="rgba(0,0,0,0)",
        paper_bgcolor="rgba(0,0,0,0)",
        title_font=dict(size=16, family="Inter, sans-serif", color=NEUTRAL_DARK),
        xaxis=dict(showgrid=True, gridcolor="#f1f5f9", title_font=dict(size=12)),
        yaxis=dict(showgrid=True, gridcolor="#f1f5f9", title_font=dict(size=12)),
        margin=dict(l=10, r=10, t=40, b=10),
        height=320
    )
    return fig

def bar_chart(df: pd.DataFrame, x: str, y: str, title: str = ""):
    """Polished interactive bar chart."""
    fig = px.bar(
        df, x=x, y=y, title=title,
        color_discrete_sequence=[ACCENT_BLUE]
    )
    fig.update_layout(
        plot_bgcolor="rgba(0,0,0,0)",
        paper_bgcolor="rgba(0,0,0,0)",
        title_font=dict(size=16, family="Inter, sans-serif", color=NEUTRAL_DARK),
        xaxis=dict(showgrid=False, title_font=dict(size=12)),
        yaxis=dict(showgrid=True, gridcolor="#f1f5f9", title_font=dict(size=12)),
        margin=dict(l=10, r=10, t=40, b=10),
        height=320
    )
    return fig

def pie_chart(labels, values, title=""):
    """Polished interactive donut/pie chart."""
    fig = go.Figure(data=[go.Pie(
        labels=labels, 
        values=values, 
        hole=0.4,
        marker=dict(colors=[PRIMARY_TEAL, ACCENT_BLUE, DARK_TEAL, "#38bdf8", "#7dd3fc", "#bae6fd"])
    )])
    fig.update_layout(
        title=title,
        plot_bgcolor="rgba(0,0,0,0)",
        paper_bgcolor="rgba(0,0,0,0)",
        title_font=dict(size=16, family="Inter, sans-serif", color=NEUTRAL_DARK),
        margin=dict(l=10, r=10, t=40, b=10),
        height=320
    )
    return fig

def heatmap(matrix, x_labels, y_labels, title=""):
    """Polished interactive confusion matrix heatmap."""
    fig = px.imshow(
        matrix,
        x=x_labels,
        y=y_labels,
        labels=dict(x="Predicted", y="Actual", color="Count"),
        color_continuous_scale="Blues",
        title=title
    )
    fig.update_layout(
        title_font=dict(size=16, family="Inter, sans-serif", color=NEUTRAL_DARK),
        margin=dict(l=10, r=10, t=40, b=10),
        height=400
    )
    # Add annotations
    for i in range(len(y_labels)):
        for j in range(len(x_labels)):
            fig.add_annotation(
                x=x_labels[j],
                y=y_labels[i],
                text=str(int(matrix[i][j])),
                showarrow=False,
                font=dict(color="white" if matrix[i][j] > (matrix.max() / 2) else NEUTRAL_DARK, size=12)
            )
    return fig
