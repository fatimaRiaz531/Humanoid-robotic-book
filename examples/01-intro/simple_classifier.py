#!/usr/bin/env python3
"""
Chapter 1: Introduction to AI & Machine Learning
Example: Simple Classification with Iris Dataset

This example demonstrates the complete ML workflow:
1. Load data
2. Prepare data
3. Train model
4. Evaluate model
5. Make predictions

Requirements:
    pip install scikit-learn numpy
"""

import numpy as np
from sklearn import datasets
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix

def main():
    """Main ML workflow example"""
    
    print("="*60)
    print("Chapter 1: Introduction to AI & Machine Learning")
    print("Example: Iris Classification Workflow")
    print("="*60)
    
    # Step 1: Load data
    print("\n[Step 1] Loading iris dataset...")
    iris = datasets.load_iris()
    X = iris.data  # Features (flower measurements)
    y = iris.target  # Labels (iris species: 0, 1, or 2)
    feature_names = iris.feature_names
    target_names = iris.target_names
    
    print(f"Dataset loaded: {len(X)} samples")
    print(f"Features: {len(X[0])} ({', '.join(feature_names)})")
    print(f"Classes: {len(set(y))} ({', '.join(target_names)})")
    
    # Step 2: Prepare data (split into train and test)
    print("\n[Step 2] Splitting into train/test sets...")
    X_train, X_test, y_train, y_test = train_test_split(
        X, y,
        test_size=0.2,
        random_state=42,
        stratify=y
    )
    
    print(f"Training set: {len(X_train)} samples (80%)")
    print(f"Test set: {len(X_test)} samples (20%)")
    
    # Step 3: Train model
    print("\n[Step 3] Training Random Forest classifier...")
    model = RandomForestClassifier(
        n_estimators=100,
        max_depth=10,
        random_state=42,
        n_jobs=-1  # Use all CPU cores
    )
    model.fit(X_train, y_train)
    print("✓ Model trained successfully!")
    
    # Step 4: Evaluate on test set
    print("\n[Step 4] Evaluating model performance...")
    y_pred_test = model.predict(X_test)
    test_accuracy = accuracy_score(y_test, y_pred_test)
    print(f"Test accuracy: {test_accuracy:.2%}")
    
    # Also evaluate on training set to check for overfitting
    y_pred_train = model.predict(X_train)
    train_accuracy = accuracy_score(y_train, y_pred_train)
    print(f"Training accuracy: {train_accuracy:.2%}")
    
    # Check for overfitting
    if train_accuracy - test_accuracy > 0.05:
        print("⚠️  Warning: Possible overfitting detected")
    else:
        print("✓ Good generalization (no significant overfitting)")
    
    # Detailed classification report
    print("\n[Detailed Performance Report]")
    print(classification_report(y_test, y_pred_test, target_names=target_names))
    
    # Confusion matrix
    print("[Confusion Matrix]")
    cm = confusion_matrix(y_test, y_pred_test)
    print(cm)
    print("(Rows: true labels, Columns: predicted labels)")
    
    # Feature importance
    print("\n[Feature Importance]")
    for feature_name, importance in sorted(
        zip(feature_names, model.feature_importances_),
        key=lambda x: -x[1]
    ):
        print(f"  {feature_name}: {importance:.2%}")
    
    # Step 5: Make predictions on new data
    print("\n[Step 5] Making predictions on new samples...")
    
    # Sample 1: Similar to Setosa (small measurements)
    sample1 = np.array([[5.1, 3.5, 1.4, 0.2]])
    pred1 = model.predict(sample1)[0]
    confidence1 = model.predict_proba(sample1)[0].max()
    print(f"Sample 1 {sample1[0]}")
    print(f"  → Predicted: {target_names[pred1]} (confidence: {confidence1:.1%})")
    
    # Sample 2: Similar to Virginica (large measurements)
    sample2 = np.array([[7.1, 3.0, 5.9, 2.1]])
    pred2 = model.predict(sample2)[0]
    confidence2 = model.predict_proba(sample2)[0].max()
    print(f"Sample 2 {sample2[0]}")
    print(f"  → Predicted: {target_names[pred2]} (confidence: {confidence2:.1%})")
    
    print("\n" + "="*60)
    print("✓ Example completed successfully!")
    print("="*60)

if __name__ == "__main__":
    main()
