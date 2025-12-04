---
id: chapter-07-ethics
title: Chapter 7 - Ethics, Safety & Responsible AI
sidebar_label: Ch. 7 - Ethics & Safety
---

# Chapter 7: Ethics, Safety & Responsible AI

**Reading Time:** ~7 minutes | **Difficulty:** Beginner to Intermediate

---

## Introduction

Powerful AI systems can cause real harm if built carelessly. This chapter covers the ethical issues, biases, and safety considerations every AI developer must understand. Building responsible AI isn't optional—it's essential.

### Learning Objectives

- Identify sources of bias in ML systems
- Calculate fairness metrics
- Build transparent AI systems
- Understand privacy and security concerns
- Apply ethical frameworks to AI decisions

---

## Section 1: Bias & Fairness

### What is Bias?

**Bias:** Systematic error favoring certain groups over others.

```
Example: Hiring algorithm trained on historical data
Historical pattern: Men more likely hired for tech roles
Result: Algorithm replicates this bias
Consequence: Qualified women applicants rejected

This isn't intentional, but it's real and harmful.
```

### Sources of Bias

**Data Bias:** Training data doesn't represent reality

```
Problem:
- Training data: 95% male software engineers
- Model learns: "Engineers are usually male"
- Result: Biased predictions about job suitability

Solution:
- Collect balanced data
- Oversample underrepresented groups
- Use fairness constraints
```

**Algorithmic Bias:** Model architecture favors certain outcomes

```
Problem:
- Some algorithms naturally favor majority class
- Threshold for "positive" prediction set arbitrarily
- Result: Systematic errors for minority groups

Solution:
- Use fairness-aware algorithms
- Calibrate thresholds differently per group
- Monitor predictions separately by group
```

**Evaluation Bias:** Metric doesn't capture harm

```
Problem:
- Overall accuracy: 95%
- But for Group A: 99% accuracy (small errors)
- But for Group B: 60% accuracy (major errors)
- Using only overall accuracy: miss the problem!

Solution:
- Report metrics per demographic group
- Use worst-case metrics
- Consider harm asymmetrically
```

### Fairness Metrics

**Demographic Parity:** Equal approval rates across groups

```
Hiring algorithm:
- Group A approval rate: 40%
- Group B approval rate: 40%
✓ Demographically parity

Problem: Ignores job qualifications!
```

**Equalized Odds:** Equal true positive and false positive rates

```
Medical diagnosis:
- Group A: 90% true positive rate, 5% false positive
- Group B: 90% true positive rate, 5% false positive
✓ Equalized odds

Better: Considers both correct diagnoses and errors
```

**Calibration:** Equal accuracy across groups

```
Loan approval:
- Group A: 80% of approved loans repay ✓
- Group B: 80% of approved loans repay ✓
✓ Well-calibrated

Meaning: "80% chance of repayment" means same thing for both groups
```

**Example Calculation:**

```python
from sklearn.metrics import confusion_matrix
import numpy as np

def calculate_fairness_metrics(y_true, y_pred, protected_attr):
    """Calculate fairness metrics by group"""
    groups = np.unique(protected_attr)
    metrics = {}

    for group in groups:
        mask = protected_attr == group
        y_true_g = y_true[mask]
        y_pred_g = y_pred[mask]

        # True positive rate
        tp_rate = sum((y_true_g == 1) & (y_pred_g == 1)) / sum(y_true_g == 1)

        # False positive rate
        fp_rate = sum((y_true_g == 0) & (y_pred_g == 1)) / sum(y_true_g == 0)

        metrics[group] = {
            'tp_rate': tp_rate,
            'fp_rate': fp_rate
        }

    # Check if equalized odds holds
    tp_rates = [m['tp_rate'] for m in metrics.values()]
    fp_rates = [m['fp_rate'] for m in metrics.values()]

    tp_gap = max(tp_rates) - min(tp_rates)
    fp_gap = max(fp_rates) - min(fp_rates)

    return metrics, {'tp_gap': tp_gap, 'fp_gap': fp_gap}

# Usage:
y_true = np.array([1, 0, 1, 1, 0, 0, 1, 1])
y_pred = np.array([1, 0, 1, 0, 0, 1, 1, 1])
gender = np.array(['M', 'F', 'M', 'F', 'M', 'F', 'M', 'F'])

metrics, gaps = calculate_fairness_metrics(y_true, y_pred, gender)
print(f"True Positive Gap: {gaps['tp_gap']:.2%}")
print(f"False Positive Gap: {gaps['fp_gap']:.2%}")
```

---

## Section 2: Transparency & Explainability

### The Black Box Problem

```
Deep neural network:
Input → [100M parameters] → Output

Question: Why did it make this decision?
Answer: No one really knows (black box)

Consequence: Users can't trust it, regulators reject it
```

### Model Interpretability

**LIME (Local Interpretable Model-agnostic Explanations):**

Explains individual predictions

```python
from lime import lime_text

# Create explainer
explainer = lime_text.LimeTextExplainer()

# Explain a single prediction
explanation = explainer.explain_instance(
    text="This movie is great!",
    classifier_fn=model.predict
)

# Result shows: which words contributed most to prediction
# "movie" (contributes +0.3)
# "great" (contributes +0.4)
# Impact on prediction: strongly positive
```

**SHAP (Shapley Additive exPlanations):**

Game theory approach to explanation

```python
import shap

# Create explainer
explainer = shap.TreeExplainer(model)
shap_values = explainer.shap_values(X)

# Visualize feature importance
shap.summary_plot(shap_values, X)
# Shows: which features matter most for which predictions
```

**Feature Importance:**

```python
# Simple approach: what happens if we remove each feature?
importance = {}
baseline_score = model.score(X, y)

for feature in X.columns:
    X_shuffled = X.copy()
    X_shuffled[feature] = np.random.permutation(X_shuffled[feature])
    shuffled_score = model.score(X_shuffled, y)
    importance[feature] = baseline_score - shuffled_score

# Print most important features
for feat, imp in sorted(importance.items(), key=lambda x: -x[1])[:5]:
    print(f"{feat}: {imp:.4f}")
```

### Model Cards

Document your model publicly:

```markdown
# Model Card: Spam Email Classifier

## Overview

Classifies emails as spam or not spam.
Accuracy: 96.2%

## Performance

- True Positive Rate: 94%
- False Positive Rate: 2%
- True Negative Rate: 98%

## Limitations

- Trained on English emails only
- May not work well for non-English spam
- Bias toward major email providers

## Fairness Analysis

Tested on demographic groups:

- Spam detection: Similar across groups ✓
- False positives: Varied (needs investigation)

## Data

- Training: 100k labeled emails
- Source: Enron dataset
- Date: 2020

## Recommendations

- Retrain monthly with new spam patterns
- Monitor false positive rate by group
- Don't use alone for critical decisions
```

---

## Section 3: Privacy & Security

### Privacy Concerns

**Data Privacy:** Individual data should stay private

```
Problem: Model trained on sensitive data
Question: Could someone extract original data?

Attack: Model inversion
- Attacker can reconstruct training data from model

Solution:
- Differential privacy (add noise during training)
- Secure aggregation (combine encrypted updates)
- Data minimization (collect only what's needed)
```

**Example: Differential Privacy in PyTorch**

```python
from opacus import PrivacyEngine

# Standard training
model = MyModel()
optimizer = torch.optim.SGD(model.parameters(), lr=0.01)

# Add privacy
privacy_engine = PrivacyEngine()
model, optimizer, train_loader = privacy_engine.make_private_with_epsilon(
    module=model,
    optimizer=optimizer,
    data_loader=train_loader,
    epochs=epochs,
    target_epsilon=1.0,  # Privacy budget
    target_delta=1e-5
)

# Train normally, but with privacy guarantees
for epoch in range(epochs):
    for data, label in train_loader:
        optimizer.zero_grad()
        output = model(data)
        loss = loss_fn(output, label)
        loss.backward()
        optimizer.step()
```

### Security Threats

**Adversarial Examples:** Tiny modifications fool the model

```
Original image: Stop sign (model: 100% confident)
Add small noise: [human eye: still clearly a stop sign]
Model output: Yield sign (confident!)

Defense:
- Adversarial training
- Input validation
- Ensemble models
```

**Model Stealing:** Attacker reproduces your model

```
Attack:
1. Query model API many times
2. Reverse-engineer model behavior
3. Train own copy

Defense:
- Rate limiting
- Differential privacy
- Monitoring for unusual query patterns
```

---

## Practical Exercises

### Exercise 1: Detect Bias in Model (Medium)

**Task:**

1. Load a biased dataset (e.g., Adult income dataset)
2. Train classifier
3. Calculate fairness metrics by demographic group
4. Identify where bias exists
5. Report findings

### Exercise 2: Create Model Card (Easy)

**Task:** Write model card for ANY model you've built:

- What it does
- Performance metrics
- Limitations and biases
- Recommendations for use
- Ethical considerations

### Exercise 3: Explain Predictions (Hard)

**Task:**

1. Train classifier on text/tabular data
2. Use LIME or SHAP to explain a prediction
3. Choose interesting case where it was wrong
4. Show which features contributed
5. Discuss what this tells you

---

## References

1. [Fairness and Machine Learning](https://fairmlbook.org/) – Free textbook on fairness (Barocas, Hardt, Narayanan)
2. [Google Responsible AI Practices](https://ai.google/responsibility/responsible-ai-practices/) – Industry best practices
3. [Ethics Guidelines for AI](https://www.europarl.europa.eu/doceo/document/TA-2017-0051_EN.pdf) – EU parliament guidelines
4. [LIME: Local Interpretable Model-agnostic Explanations](https://arxiv.org/abs/1602.04938) – Ribeiro et al., 2016
5. [The Bias Trap](https://hbr.harvard.edu/podcast/the-bias-trap) – Harvard Business Review podcast on AI bias

---

**Next Chapter:** [Chapter 8 - Deploying ML Models to Production](/docs/chapter-08-production)

_Last updated: December 2025_
