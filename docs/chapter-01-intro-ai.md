---
id: chapter-01-intro-ai
title: Chapter 1 - Introduction to AI & Machine Learning
sidebar_label: Ch. 1 - Intro to AI/ML
---

# Chapter 1: Introduction to AI & Machine Learning

**Reading Time:** ~7 minutes | **Difficulty:** Beginner

---

## Introduction

Artificial intelligence powers everything from the autocomplete in your email to the facial recognition in your phone. But how does it work? This chapter introduces the fundamental concepts of AI and machine learning—the technology behind modern AI systems.

### Learning Objectives

By the end of this chapter, you will:

- Understand what AI, machine learning, and deep learning mean
- Recognize the difference between supervised and unsupervised learning
- See real-world examples of ML in action
- Learn the machine learning workflow (data → model → deployment)
- Know when to apply machine learning vs. traditional algorithms

---

## Section 1: What is AI?

### Defining Artificial Intelligence

**Artificial Intelligence (AI)** refers to computer systems that perform tasks typically requiring human intelligence. These tasks include:

- **Vision:** Recognizing objects in images
- **Language:** Understanding and generating text
- **Decision-making:** Choosing actions based on data
- **Problem-solving:** Finding solutions to complex problems

The term "artificial intelligence" was coined in 1956 at the Dartmouth Summer Research Project on Artificial Intelligence. Early AI systems, called **expert systems**, used hand-written rules to solve problems. For example, a medical expert system might encode thousands of if-then rules like: "If symptom A and symptom B, then disease C."

However, these systems were brittle—they only worked for problems their creators anticipated.

### The Machine Learning Revolution

**Machine Learning (ML)** changed everything. Instead of writing rules explicitly, ML systems _learn_ patterns from data. Give an ML system thousands of examples of cats and dogs, and it learns to distinguish them automatically.

Here's the fundamental shift:

| Approach                    | How It Works                  | Example                                         |
| --------------------------- | ----------------------------- | ----------------------------------------------- |
| **Traditional Programming** | Programmer writes rules       | `if age < 18: is_adult = False`                 |
| **Machine Learning**        | System learns rules from data | System learns age threshold from 1,000 examples |

### AI vs. ML vs. Deep Learning

These terms are related but different:

```
┌─────────────────────────────────────────┐
│ Artificial Intelligence (AI)             │
│ "Systems that mimic human intelligence" │
│                                          │
│  ┌──────────────────────────────────┐   │
│  │ Machine Learning (ML)             │   │
│  │ "Systems that learn from data"   │   │
│  │                                   │   │
│  │  ┌────────────────────────────┐  │   │
│  │  │ Deep Learning (DL)         │  │   │
│  │  │ "Neural networks with      │  │   │
│  │  │  many layers"              │  │   │
│  │  └────────────────────────────┘  │   │
│  └──────────────────────────────────┘   │
└─────────────────────────────────────────┘
```

- **AI:** Broadest category—any system simulating human intelligence
- **ML:** A subset of AI—systems that learn patterns from data
- **DL:** A subset of ML—neural networks inspired by the brain

### Real-World AI Applications

| Application                | Technology           | Impact                                                            |
| -------------------------- | -------------------- | ----------------------------------------------------------------- |
| **Recommendation Systems** | ML algorithms        | Netflix, YouTube suggest content tailored to you                  |
| **Language Models**        | Deep learning        | ChatGPT, Claude, and Copilot understand and generate text         |
| **Computer Vision**        | Deep neural networks | Medical imaging diagnoses diseases; self-driving cars "see" roads |
| **Fraud Detection**        | ML classifiers       | Banks detect unusual transactions instantly                       |
| **Search Engines**         | ML ranking systems   | Google ranks billions of web pages in milliseconds                |

---

## Section 2: Supervised vs. Unsupervised Learning

Machine learning has two main paradigms:

### Supervised Learning: Learning from Labeled Examples

**Supervised learning** uses labeled training data. Each example includes both the input and the correct answer.

**Example:** Predicting house prices

- **Input:** House features (square footage, bedrooms, location)
- **Label (correct answer):** Actual price sold

The algorithm learns: "When features are like this, the price is usually that."

**Common supervised learning tasks:**

- **Classification:** Predict a category (email: spam or not spam?)
- **Regression:** Predict a number (house price, stock price)

**Real example:** Email spam filter

```
Training data:
Email 1: "You won $1 million!" → Label: SPAM
Email 2: "Meeting at 3pm today" → Label: NOT SPAM
Email 3: "Click here for free money!" → Label: SPAM

After training, the model can classify new emails automatically.
```

### Unsupervised Learning: Finding Patterns in Unlabeled Data

**Unsupervised learning** finds patterns in data without labels. The algorithm discovers structure on its own.

**Example:** Customer segmentation

- **Input:** Customer purchase history, browsing behavior
- **No labels:** We don't tell the system "this is a high-value customer"
- **Result:** The algorithm groups similar customers together

**Common unsupervised learning tasks:**

- **Clustering:** Group similar items (customer segments, gene groups)
- **Dimensionality reduction:** Simplify high-dimensional data
- **Anomaly detection:** Find unusual patterns (fraud, sensor failures)

**Visual comparison:**

```
Supervised:
Input 1 → Model → Output 1 (we know the answer)
Input 2 → Model → Output 2 (we know the answer)

Unsupervised:
Input 1 ┐
Input 2 ├→ Model → "These inputs form two clusters"
Input 3 ┘
```

---

## Section 3: The Machine Learning Workflow

Every ML project follows a similar lifecycle:

### Step 1: Data Collection & Preparation

Gather relevant data for your problem. In practice, this takes 50–80% of project time!

**Questions to ask:**

- How much data do you need? (Usually thousands to millions of examples)
- Is the data clean? (Missing values, outliers, errors?)
- Is it representative? (Does it cover all cases you'll encounter?)

**Example:** To build an image classifier for cats vs. dogs

- Collect thousands of labeled images
- Remove duplicates and mislabeled images
- Ensure roughly equal numbers of cats and dogs

### Step 2: Feature Engineering

Transform raw data into features the model understands.

**Example:** Predicting if a credit card transaction is fraudulent

- **Raw data:** transaction amount, timestamp, location
- **Features:**
  - Is amount larger than customer's average?
  - Is transaction at unusual time?
  - Is location different from customer's usual area?

### Step 3: Model Selection & Training

Choose an algorithm and train it on your data. The model learns patterns.

**Process:**

1. Choose algorithm (decision tree, neural network, SVM, etc.)
2. Feed training data to algorithm
3. Algorithm adjusts internal parameters to minimize errors
4. Result: a trained model

### Step 4: Evaluation

Test your model on new data it hasn't seen before. This reveals whether it truly learned or just memorized.

**Key metrics:**

- **Accuracy:** Percentage of correct predictions
- **Precision/Recall:** Balance between false positives and false negatives
- **F1-Score:** Combined metric of precision and recall

### Step 5: Deployment & Monitoring

Put your model in production. Monitor performance over time.

**Challenges:**

- **Real-world data differs** from training data (data drift)
- **Model performance may degrade** over time
- **Needs periodic retraining** on fresh data

### Complete Workflow Diagram

```
┌─────────────────────────────────┐
│ 1. Collect Data                 │
└──────────────┬──────────────────┘
               │
┌──────────────▼──────────────────┐
│ 2. Prepare & Engineer Features  │
└──────────────┬──────────────────┘
               │
┌──────────────▼──────────────────┐
│ 3. Train Model                  │
└──────────────┬──────────────────┘
               │
┌──────────────▼──────────────────┐
│ 4. Evaluate on Test Data        │
└──────────────┬──────────────────┘
               │
        ┌──────▼──────┐
        │ Good enough?│
        └──────┬──────┘
        ┌──────┴───────┐
        │              │
       NO              YES
        │              │
        ▼              ▼
    Tune        ┌──────────────┐
   Model        │5. Deploy    │
    │           └──────────────┘
    │                  │
    │           ┌──────▼──────┐
    └──────────→│Monitor Perf │
                └──────┬──────┘
                       │
                  Retrain if needed
```

---

## Section 4: Real Code Example

Here's a complete, runnable example using Python and scikit-learn:

```python
#!/usr/bin/env python3
"""
Simple Machine Learning Workflow Example
Trains a classifier on the iris dataset.
"""

from sklearn import datasets
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report

# Step 1: Load data
iris = datasets.load_iris()
X = iris.data  # Features (flower measurements)
y = iris.target  # Labels (iris species: 0, 1, or 2)

print(f"Dataset: {len(X)} samples, {X.shape[1]} features")
print(f"Classes: {len(set(y))}")

# Step 2: Split into training and test sets
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

print(f"\nTraining set: {len(X_train)} samples")
print(f"Test set: {len(X_test)} samples")

# Step 3: Train model
model = RandomForestClassifier(n_estimators=100, random_state=42)
model.fit(X_train, y_train)

print("\n✓ Model trained!")

# Step 4: Evaluate
y_pred = model.predict(X_test)
accuracy = accuracy_score(y_test, y_pred)

print(f"\nAccuracy: {accuracy:.2%}")
print("\nDetailed Report:")
print(classification_report(y_test, y_pred))

# Step 5: Make predictions on new data
sample = [[5.1, 3.5, 1.4, 0.2]]  # Unseen iris flower
prediction = model.predict(sample)
print(f"\nSample prediction: Species {prediction[0]} (likely Setosa)")
```

**Expected output:**

```
Dataset: 150 samples, 4 features
Classes: 3

Training set: 120 samples
Test set: 30 samples

✓ Model trained!

Accuracy: 100%

Sample prediction: Species 0 (likely Setosa)
```

**What this code does:**

1. Loads iris flower dataset (150 labeled examples)
2. Splits into 80% training, 20% test
3. Trains a random forest classifier
4. Evaluates accuracy on unseen test data
5. Makes predictions on new data

---

## Section 5: When to Use Machine Learning

Not every problem needs ML. Use this decision tree:

```
Problem to solve?
│
├─ Can be solved with simple if-then rules?
│  └─ YES → Use traditional programming
│
├─ Do you have lots of labeled examples?
│  ├─ YES → Try supervised learning
│  │
│  └─ NO → Do you need to find patterns?
│     └─ YES → Try unsupervised learning
│     └─ NO → Maybe not an ML problem
│
└─ Will the solution need to adapt to new data?
   └─ YES → ML is a good fit
   └─ NO → Check if traditional code works
```

**Examples where ML is overkill:**

- Converting Celsius to Fahrenheit (simple formula)
- Greeting users by name (lookup table)

**Examples where ML is necessary:**

- Predicting house prices from features
- Detecting spam emails
- Recognizing handwritten digits

---

## Practical Exercises

### Exercise 1: Classify Your Own Data (Easy)

**Task:** Use the iris example code above to:

1. Run the provided example and observe the output
2. Change `test_size=0.2` to `test_size=0.3` (use 30% for testing)
3. Observe how the accuracy changes
4. Explain why using more test data might reveal model weaknesses

**Hints:**

- More test data = better estimate of true performance
- Less training data = model has less to learn from (usually lower accuracy)

**Solution:** See `examples/01-intro/exercise1_solution.py`

### Exercise 2: Identify ML vs. Traditional Programming (Medium)

**Task:** For each scenario below, decide: supervised learning, unsupervised learning, or traditional code?

1. Calculating compound interest: A = P(1 + r/n)^(nt)
2. Recommending movies based on watching history
3. Detecting suspicious credit card transactions
4. Converting units (miles to kilometers)
5. Grouping similar documents together

**Hints:**

- Questions 1, 4 = simple formulas
- Question 2 = pattern in user behavior
- Question 3 = finding anomalies
- Question 5 = grouping without labels

**Answer Key:**

1. Traditional code | 2. Supervised ML | 3. Unsupervised ML | 4. Traditional code | 5. Unsupervised ML

### Exercise 3: Design an ML Solution (Hard)

**Task:** You want to build a system that recommends courses to students. Design the workflow:

1. What data would you collect?
2. What would be the features?
3. Supervised or unsupervised?
4. What metric would measure success?
5. How would you handle new students with no history?

**Hints:**

- Think about what predicts good recommendations
- Consider: past courses taken, grades, student major
- Supervised = predict course success; Unsupervised = find similar students

**Sample answer:**

1. Data: Course completions, grades, student majors
2. Features: GPA, major, courses completed, course ratings
3. Supervised learning (predict if student will succeed in course)
4. Success metric: Prediction accuracy + student satisfaction ratings
5. Cold start: Recommend courses popular in student's major

---

## References

1. [Russell & Norvig - Artificial Intelligence: A Modern Approach](https://aima.cs.berkeley.edu/) – Standard textbook on AI, covers history and fundamentals
2. [Adam Geitgey - "Machine Learning is Fun!"](https://medium.com/@ageitgey/machine-learning-is-fun-80ea3e9e470e) – Accessible introduction to ML concepts with real-world examples
3. [Google ML Crash Course](https://developers.google.com/machine-learning/crash-course) – Free interactive course from Google, covers supervised learning fundamentals
4. [Scikit-learn Documentation](https://scikit-learn.org/stable/) – Official docs for the ML library used in examples
5. [Stanford CS229 - Machine Learning](http://cs229.stanford.edu/) – University course notes on ML (Andrew Ng)

---

**Next Chapter:** [Chapter 2 - Understanding Neural Networks](/docs/chapter-02-neural-nets)

_Last updated: December 2025_
