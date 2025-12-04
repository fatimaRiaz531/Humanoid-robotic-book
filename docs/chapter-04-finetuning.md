---
id: chapter-04-finetuning
title: Chapter 4 - Fine-Tuning Models for Custom Tasks
sidebar_label: Ch. 4 - Fine-Tuning
---

# Chapter 4: Fine-Tuning Models for Custom Tasks

**Reading Time:** ~8 minutes | **Difficulty:** Intermediate to Advanced

---

## Introduction

Pre-trained models like BERT and GPT are powerful but generic. To solve your specific problem—classifying customer reviews, detecting medical conditions, analyzing legal documents—you need to **fine-tune** the model on your data. Fine-tuning is one of the most practical ML skills.

### Learning Objectives

- Understand transfer learning and why it works
- Distinguish between fine-tuning and feature extraction
- Prepare datasets for fine-tuning
- Fine-tune pre-trained models on custom tasks
- Evaluate and optimize fine-tuned models
- Handle common issues: data scarcity, overfitting

---

## Section 1: Transfer Learning Fundamentals

### Why Transfer Learning Works

Pre-trained models learned representations from massive amounts of data:

```
BERT trained on: 3.3B words from Wikipedia + BookCorpus
GPT-3 trained on: Hundreds of billions of web pages

These models learn:
- Language patterns
- Grammar and syntax
- World knowledge
- Semantic relationships
```

**Key insight:** Lower layers learn general features (word patterns), upper layers learn task-specific features.

```
Pre-trained ImageNet model trained to classify animals:
Layer 1:    Edge detection (corners, lines)
Layer 2:    Texture patterns (fur, scales, feathers)
Layer 3:    Shapes (ears, eyes, tails)
Layer 4:    Animal parts (faces, legs)
Output:     Specific animals (dog, cat, bear)

For your task (classify dog breeds):
Reuse Layers 1-4 (already learned!), retrain only output layer!
Saves: Data, compute, time
```

### Two Transfer Learning Strategies

**Strategy 1: Fine-tuning (Recommended)**

```
Start with pre-trained weights
↓
Retrain all weights (or upper layers) on your data
↓
Takes: Medium compute, medium data (hundreds to thousands)
Result: Customized model for your task
```

**Strategy 2: Feature Extraction**

```
Start with pre-trained weights
↓
Freeze (lock) all layers except last layer
↓
Train only the final layer on your data
↓
Takes: Minimal compute, less data
Result: Good baseline, but less customization
```

**When to use each:**

| Situation                                        | Strategy                         | Why                         |
| ------------------------------------------------ | -------------------------------- | --------------------------- |
| Large dataset (>100k examples)                   | Fine-tuning                      | Have enough data to retrain |
| Small dataset (<5k examples)                     | Feature extraction               | Avoid overfitting           |
| Similar domain (e.g., tweets trained on Twitter) | Fine-tuning                      | Domain matches              |
| Very different domain                            | Feature extraction + fine-tuning | Start conservative          |
| Limited compute                                  | Feature extraction               | It's fast                   |

---

## Section 2: Data Preparation

### Dataset Requirements

```
✓ Good dataset:
- 1,000-10,000 examples (for custom classification)
- 50-90% clean, accurate labels
- Balanced classes (similar counts per category)

✗ Bad dataset:
- <100 examples (too small to learn task-specific patterns)
- Mislabeled examples (model learns wrong patterns)
- Imbalanced (99% one class, 1% other)
```

### Data Preparation Steps

**Step 1: Collect Raw Data**

```python
# Example: Customer reviews
reviews = [
    "Great product, arrived quickly!",
    "Horrible quality, waste of money",
    "Average, nothing special",
    ...
]
```

**Step 2: Label Data**

```python
# Manual labeling (crucial for accuracy!)
labeled_data = [
    ("Great product", "positive"),
    ("Horrible quality", "negative"),
    ("Average", "neutral"),
    ...
]

# Better: Get multiple annotators, calculate agreement
# (Beyond scope here, but important for production!)
```

**Step 3: Split into Train/Val/Test**

```python
# Typical split:
train_data = 80%    # Fine-tune on this
val_data = 10%      # Monitor for overfitting
test_data = 10%     # Final evaluation (never touch during training!)

# Example with 1000 examples:
train: 800 examples
val:   100 examples
test:  100 examples
```

**Step 4: Handle Class Imbalance**

```
Problem: 900 positive, 100 negative reviews
Result: Model biased toward predicting "positive"

Solutions:
1. Oversampling: Duplicate negative examples
2. Undersampling: Remove positive examples
3. Class weights: Penalize mistakes on minority class
4. SMOTE: Synthetically generate examples

Code example:
model.fit(X, y, class_weight='balanced')  # Automatic weighting
```

### Data Augmentation

**Generate additional training examples by applying transformations:**

```python
# For text:
- Paraphrase: "Great product" → "Excellent item"
- Back-translate: Translate to another language and back
- Synonym replacement: "good" → "nice"

# For images:
- Rotation: Rotate image slightly
- Flipping: Mirror image
- Cropping: Take random crops

# For all:
- Mixup: Blend examples

# WARNING: Only do augmentation that preserves labels!
# E.g., rotating digits can change meaning (6 → 9)
```

---

## Section 3: Fine-Tuning Process

### Learning Rate Selection

**Learning rate** controls step size of weight updates. It's crucial!

```
Too high: Weights oscillate wildly, never converge
lr = 0.1  ✗ Bounces around

Optimal: Converges smoothly to good solution
lr = 0.00005  ✓ Just right

Too low: Learning is very slow
lr = 0.000001  ✗ Barely moves

Typical learning rates for fine-tuning:
- From scratch: 0.001
- Fine-tuning: 0.00005 (1-10x smaller than from-scratch)
- Reason: Pre-trained weights are good, don't change too much!
```

**Finding optimal learning rate:**

```python
# Learning Rate Range Test
learning_rates = [1e-5, 1e-4, 1e-3, 1e-2]
losses = []

for lr in learning_rates:
    model.load_pretrained_weights()
    train_model(model, train_data, lr=lr, epochs=5)
    losses.append(final_loss)

# Plot losses, choose lr where loss decreases most smoothly
```

### Training Configuration

```python
# Typical fine-tuning hyperparameters:
batch_size = 32        # Process 32 examples at once
learning_rate = 5e-5   # Conservative for fine-tuning
epochs = 3             # Often 2-5 epochs is enough!
warmup_steps = 500     # Gradually increase lr from 0

optimizer = AdamW(lr=learning_rate)
scheduler = get_linear_schedule_with_warmup(optimizer,
                                            warmup_steps,
                                            total_steps)
```

### Monitoring for Overfitting

```
Epoch 1: train_loss=0.5,  val_loss=0.4  ✓ Good
Epoch 2: train_loss=0.3,  val_loss=0.35 ✓ Improving
Epoch 3: train_loss=0.1,  val_loss=0.5  ✗ OVERFITTING!
                          ↑
                   Validation loss increases = model memorizing

SOLUTION: Stop at Epoch 2! (Early stopping)
```

---

## Section 4: Complete Fine-Tuning Example

```python
#!/usr/bin/env python3
"""
Fine-tune BERT on custom classification task
Predicts if a movie review is positive or negative.
"""

from transformers import (
    AutoTokenizer, AutoModelForSequenceClassification,
    TrainingArguments, Trainer
)
from datasets import Dataset
from sklearn.metrics import accuracy_score, precision_recall_fscore_support

# Step 1: Prepare data
reviews = [
    ("Absolutely fantastic movie!", "positive"),
    ("Terrible waste of time", "negative"),
    ("Pretty good, enjoyed it", "positive"),
    ("Boring and predictable", "negative"),
    ("Best film I've seen", "positive"),
    # (in practice: hundreds or thousands)
]

# Create dataset
data = {
    'text': [r[0] for r in reviews],
    'label': [0 if r[1] == 'negative' else 1 for r in reviews]
}
dataset = Dataset.from_dict(data)
split_dataset = dataset.train_test_split(test_size=0.2, seed=42)

# Step 2: Tokenize
model_name = "distilbert-base-uncased"
tokenizer = AutoTokenizer.from_pretrained(model_name)

def tokenize_function(examples):
    return tokenizer(examples['text'],
                    truncation=True,
                    padding=True)

tokenized = split_dataset.map(tokenize_function, batched=True)

# Step 3: Load model
model = AutoModelForSequenceClassification.from_pretrained(
    model_name,
    num_labels=2  # positive/negative
)

# Step 4: Define training arguments
training_args = TrainingArguments(
    output_dir="./fine_tuned_model",
    evaluation_strategy="epoch",
    learning_rate=5e-5,      # Conservative learning rate!
    per_device_train_batch_size=16,
    per_device_eval_batch_size=16,
    num_train_epochs=3,
    weight_decay=0.01,
    save_strategy="epoch",
    load_best_model_at_end=True,
)

# Step 5: Define metrics
def compute_metrics(pred):
    predictions, labels = pred
    predictions = np.argmax(predictions, axis=1)
    accuracy = accuracy_score(labels, predictions)
    precision, recall, f1, _ = precision_recall_fscore_support(
        labels, predictions, average='weighted'
    )
    return {
        'accuracy': accuracy,
        'f1': f1,
        'precision': precision,
        'recall': recall
    }

# Step 6: Train!
trainer = Trainer(
    model=model,
    args=training_args,
    train_dataset=tokenized['train'],
    eval_dataset=tokenized['test'],
    compute_metrics=compute_metrics,
)

print("Starting fine-tuning...")
trainer.train()

# Step 7: Evaluate
results = trainer.evaluate()
print(f"\nFinal Results:")
print(f"Accuracy: {results['eval_accuracy']:.2%}")
print(f"F1 Score: {results['eval_f1']:.4f}")

# Step 8: Make predictions
def predict(text):
    encoded = tokenizer(text, truncation=True, return_tensors='pt')
    output = model(**encoded)
    prediction = output.logits.argmax(dim=1).item()
    return "positive" if prediction == 1 else "negative"

print("\nSample Predictions:")
print(f"'{reviews[0][0]}' → {predict(reviews[0][0])}")
print(f"'{reviews[1][0]}' → {predict(reviews[1][0])}")

print("\n✓ Fine-tuning complete!")
```

---

## Practical Exercises

### Exercise 1: Prepare Dataset (Easy)

**Task:**

1. Collect 50 movie reviews
2. Manually label each as positive/negative/neutral
3. Check label distribution
4. Split into 80/20 train/test

**Expected output:**

```
Total reviews: 50
Positive: 20 (40%)
Negative: 18 (36%)
Neutral:  12 (24%)

Train set: 40 examples
Test set:  10 examples
```

### Exercise 2: Fine-tune BERT (Medium)

**Task:**

1. Use the code example above
2. Train for 5 epochs instead of 3
3. Log validation loss after each epoch
4. Identify at which epoch overfitting starts
5. Report: at which epoch to stop training?

### Exercise 3: Compare with Feature Extraction (Hard)

**Task:**

1. Fine-tune model (train all layers)
2. Train feature extraction model (freeze layers)
3. Compare final accuracies
4. Measure training time for each
5. Which performs better? Why?

---

## References

1. [Hugging Face Fine-tuning Guide](https://huggingface.co/docs/transformers/training) – Official tutorial and best practices
2. [BERT Fine-tuning Tutorial](https://mccormickml.com/2019/07/22/BERT-fine-tuning/) – Chris McCormick (practical walkthrough)
3. [A Primer in BERTology](https://arxiv.org/abs/2002.12327) – Rogers et al. (deep dive into BERT)
4. [Fast.ai Practical Deep Learning Course](https://course.fast.ai/) – Transfer learning focus
5. [Papers with Code - Fine-tuning](https://paperswithcode.com/methods/category/fine-tuning) – Latest research and implementations

---

**Next Chapter:** [Chapter 5 - Prompt Engineering & LLM Best Practices](/docs/chapter-05-prompts)

_Last updated: December 2025_
