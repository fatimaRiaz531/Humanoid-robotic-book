---
id: chapter-06-frameworks
title: Chapter 6 - Building AI Applications with Modern Frameworks
sidebar_label: Ch. 6 - Frameworks & Tools
---

# Chapter 6: Building AI Applications with Modern Frameworks

**Reading Time:** ~8 minutes | **Difficulty:** Intermediate to Advanced

---

## Introduction

You now understand AI concepts. But how do you build **real applications**? This chapter covers PyTorch, TensorFlow, and Hugging Face—the industry-standard tools for building production AI systems.

### Learning Objectives

- Master PyTorch and TensorFlow fundamentals
- Choose the right framework for your task
- Build complete ML applications
- Integrate models into web services
- Deploy models locally and in cloud

---

## Section 1: PyTorch vs. TensorFlow vs. Hugging Face

### PyTorch: Dynamic and Pythonic

**Strengths:**

- Dynamic computation graphs (change structure mid-execution)
- Intuitive, feels like Python
- Dominant in research

**Weaknesses:**

- Less mature production ecosystem
- Harder to optimize for inference

**Best for:**

- Research and experimentation
- Custom architectures
- Rapid prototyping

**Example:**

```python
import torch

# Simple tensor operations
x = torch.randn(3, 4)        # 3×4 random tensor
y = torch.matmul(x, x.T)     # Matrix multiplication
z = y.mean()                  # Reduce to scalar
z.backward()                  # Backpropagation
```

### TensorFlow: Static Graphs and Keras

**Strengths:**

- Excellent for production
- Integrated optimization
- Mobile/edge deployment support
- Keras API is simple

**Weaknesses:**

- Steeper learning curve
- Less intuitive than PyTorch

**Best for:**

- Production deployments
- Large-scale systems
- Mobile/edge devices

**Example:**

```python
import tensorflow as tf
from tensorflow import keras

# Keras high-level API
model = keras.Sequential([
    keras.layers.Dense(128, activation='relu'),
    keras.layers.Dense(10, activation='softmax')
])
model.compile(optimizer='adam', loss='sparse_categorical_crossentropy')
model.fit(X_train, y_train, epochs=10)
```

### Hugging Face: Pre-trained Models Made Easy

**Strengths:**

- Thousands of pre-trained models
- Simple API
- Active community
- Seamless model sharing

**Weaknesses:**

- Abstraction hides details
- Less control over architecture

**Best for:**

- NLP tasks
- Transfer learning
- Quick prototyping with pre-trained models

**Example:**

```python
from transformers import pipeline

# One line to get a classifier!
classifier = pipeline('sentiment-analysis')
result = classifier("I love this!")
# Output: [{'label': 'POSITIVE', 'score': 0.9998}]
```

### Comparison Table

| Feature            | PyTorch    | TensorFlow | Hugging Face |
| ------------------ | ---------- | ---------- | ------------ |
| Learning curve     | Easy       | Medium     | Easy         |
| Research           | ★★★★★      | ★★★        | ★★★          |
| Production         | ★★★★       | ★★★★★      | ★★★★         |
| Community          | Very large | Very large | Growing      |
| Pre-trained models | Many       | Many       | Thousands    |

---

## Section 2: Building End-to-End Applications

### The ML Application Pipeline

```
┌─────────────────────────────────────────────┐
│ Data Layer                                   │
│ Load, clean, preprocess data               │
└────────────────┬────────────────────────────┘
                 ↓
┌─────────────────────────────────────────────┐
│ Model Layer                                  │
│ Train, evaluate, optimize model             │
└────────────────┬────────────────────────────┘
                 ↓
┌─────────────────────────────────────────────┐
│ Serving Layer                                │
│ Expose model via API (Flask, FastAPI)       │
└────────────────┬────────────────────────────┘
                 ↓
┌─────────────────────────────────────────────┐
│ Deployment Layer                             │
│ Docker, Kubernetes, Cloud (AWS, GCP, Azure) │
└─────────────────────────────────────────────┘
```

### Example: Image Classification App

```python
#!/usr/bin/env python3
"""
Image Classification Web App
Using ResNet50 + Flask
"""

from flask import Flask, request, jsonify
from torchvision import models, transforms
import torch
from PIL import Image
import io

app = Flask(__name__)

# Load pre-trained model
device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')
model = models.resnet50(pretrained=True).to(device)
model.eval()

# Preprocessing
preprocess = transforms.Compose([
    transforms.Resize(256),
    transforms.CenterCrop(224),
    transforms.ToTensor(),
    transforms.Normalize(mean=[0.485, 0.456, 0.406],
                        std=[0.229, 0.224, 0.225])
])

@app.route('/predict', methods=['POST'])
def predict():
    # Get image from request
    if 'image' not in request.files:
        return jsonify({'error': 'No image provided'}), 400

    file = request.files['image']
    image = Image.open(io.BytesIO(file.read()))

    # Preprocess
    input_tensor = preprocess(image)
    input_batch = input_tensor.unsqueeze(0).to(device)

    # Predict
    with torch.no_grad():
        output = model(input_batch)
        probabilities = torch.nn.functional.softmax(output[0], dim=0)

    top_prob, top_class = torch.topk(probabilities, 1)

    return jsonify({
        'class': int(top_class),
        'confidence': float(top_prob),
        'message': 'Prediction successful'
    })

if __name__ == '__main__':
    print("Starting image classification server...")
    print("Endpoint: POST http://localhost:5000/predict")
    print("Usage: curl -F 'image=@photo.jpg' http://localhost:5000/predict")
    app.run(debug=False, port=5000)
```

**To use it:**

```bash
# Start server
python app.py

# In another terminal, make prediction
curl -F 'image=@cat.jpg' http://localhost:5000/predict

# Response:
# {"class": 282, "confidence": 0.956, "message": "Prediction successful"}
```

---

## Section 3: Model Optimization & Deployment

### Optimization Techniques

**Quantization:** Reduce model size/speed

```python
# PyTorch quantization
quantized_model = torch.quantization.quantize_dynamic(
    model,
    {torch.nn.Linear},
    dtype=torch.qint8
)
# Result: Model 4x smaller, 2-4x faster, minimal accuracy loss
```

**Pruning:** Remove unimportant weights

```python
# Remove 30% of weights
torch.nn.utils.prune.l1_unstructured(layer, 'weight', amount=0.3)
# Result: Sparse model, 30-40% smaller
```

**Distillation:** Train small model from large model

```
Large model (high accuracy, slow)
         ↓
      Knowledge
         ↓
Small model (good accuracy, fast)

# In practice:
- Teacher model: BERT-large
- Student model: DistilBERT (40% smaller, 60% faster)
- Similar accuracy, much faster
```

### Containerization with Docker

```dockerfile
# Dockerfile for ML app
FROM python:3.9

WORKDIR /app

# Copy code and requirements
COPY requirements.txt .
RUN pip install -r requirements.txt

COPY app.py .
COPY model.pth .

# Expose port
EXPOSE 5000

# Run app
CMD ["python", "app.py"]
```

**Build and run:**

```bash
docker build -t ml-app .
docker run -p 5000:5000 ml-app
```

### Cloud Deployment

**AWS SageMaker:**

```python
# Train and deploy with one API
import sagemaker
from sagemaker.pytorch import PyTorch

estimator = PyTorch(
    entry_point='train.py',
    role=sagemaker_role,
    instance_count=1,
    instance_type='ml.p3.2xlarge',
    framework_version='1.12.0'
)
estimator.fit(training_data)
predictor = estimator.deploy(initial_instance_count=1)
```

---

## Practical Exercises

### Exercise 1: Train with PyTorch (Medium)

**Task:**

1. Load MNIST dataset
2. Build simple CNN: Conv → ReLU → Flatten → Dense
3. Train for 5 epochs
4. Report final accuracy

```python
# Hint structure:
from torchvision import datasets, transforms
import torch.nn as nn

train_data = datasets.MNIST(...)
model = nn.Sequential(
    nn.Conv2d(1, 32, kernel_size=3),
    nn.ReLU(),
    nn.Flatten(),
    nn.Linear(32*26*26, 10)
)
```

### Exercise 2: Create Web API (Hard)

**Task:**

1. Use the image classification example
2. Test it with curl or Postman
3. Add error handling for invalid images
4. Return top 3 predictions

### Exercise 3: Compare Frameworks (Hard)

**Task:**

1. Train same model in PyTorch
2. Train same model in TensorFlow
3. Compare:
   - Training time
   - Final accuracy
   - Code complexity
4. Which would you choose for production? Why?

---

## References

1. [PyTorch Official Tutorials](https://pytorch.org/tutorials/) – Comprehensive learning path
2. [TensorFlow Keras Documentation](https://www.tensorflow.org/guide/keras) – High-level API guide
3. [Hugging Face Transformers](https://huggingface.co/docs/transformers/) – State-of-the-art NLP
4. [Stanford CS224N: NLP with Deep Learning](http://web.stanford.edu/class/cs224n/) – Course covering modern frameworks
5. [Full Stack Deep Learning](https://fullstackdeeplearning.com/) – Production ML systems

---

**Next Chapter:** [Chapter 7 - Ethics, Safety & Responsible AI](/docs/chapter-07-ethics)

_Last updated: December 2025_
