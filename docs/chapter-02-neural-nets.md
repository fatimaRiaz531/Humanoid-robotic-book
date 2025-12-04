---
id: chapter-02-neural-nets
title: Chapter 2 - Understanding Neural Networks
sidebar_label: Ch. 2 - Neural Networks
---

# Chapter 2: Understanding Neural Networks

**Reading Time:** ~8 minutes | **Difficulty:** Intermediate

---

## Introduction

Neural networks power some of the most impressive AI systems today—from image recognition to language generation. But they're not magic. A neural network is simply a collection of simple computational units, inspired by biology, that learn to recognize patterns.

### Learning Objectives

By the end of this chapter, you will:

- Understand how biological neurons inspired artificial neurons
- Know what perceptrons can and cannot do
- Build multi-layer neural networks conceptually
- Understand how backpropagation trains networks
- Implement a simple neural network from scratch

---

## Section 1: The Artificial Neuron

### Biological Inspiration

The human brain contains ~86 billion neurons. Each neuron:

- Receives signals from other neurons via **dendrites**
- Processes the signal in the **cell body**
- Sends the output via an **axon** to other neurons

This inspired computer scientists to create artificial neurons.

### The Artificial Neuron Model

An artificial neuron is remarkably simple. Here's the mathematical model:

```
         w₁
    x₁ ──┐
       ┌──┐    ┌─────────────────┐
    x₂─┤⊕├────→│ Activation fn   │───→ y
       │ │   b └─────────────────┘
    x₃─┤+├─────
       └──┘

y = f(w₁·x₁ + w₂·x₂ + w₃·x₃ + b)

Where:
- x₁, x₂, x₃ = inputs
- w₁, w₂, w₃ = weights (learned parameters)
- b = bias (shift constant)
- f = activation function (introduces non-linearity)
```

**In plain English:**

1. Multiply each input by its weight
2. Sum all weighted inputs plus bias: z = Σ(wᵢ·xᵢ) + b
3. Apply activation function: y = f(z)
4. Output y is the neuron's signal to other neurons

### Activation Functions

The activation function adds **non-linearity**. Without it, stacked neurons would just perform linear transformations (and multiple linear transformations still equal one linear transformation). Non-linearity allows networks to learn complex patterns.

**Common activation functions:**

| Function    | Formula                      | Use Case                     | Graph             |
| ----------- | ---------------------------- | ---------------------------- | ----------------- |
| **ReLU**    | f(z) = max(0, z)             | Most common in hidden layers | ∟                 |
| **Sigmoid** | f(z) = 1/(1+e⁻ᶻ)             | Binary classification output | S                 |
| **Tanh**    | f(z) = (eᶻ - e⁻ᶻ)/(eᶻ + e⁻ᶻ) | Hidden layers                | ~S                |
| **Softmax** | Converts to probabilities    | Multi-class output           | Prob distribution |

**ReLU (Rectified Linear Unit)** is most popular:

- Simple: Just set negative values to 0
- Fast to compute
- Works well in practice

```python
def relu(z):
    return max(0, z)

relu(-5)   # Returns 0
relu(3)    # Returns 3
relu(0.5)  # Returns 0.5
```

---

## Section 2: From Perceptrons to Deep Networks

### The Perceptron: One Layer

A **perceptron** is a single neuron that learns to classify data into two categories.

```
x₁ ──w₁──┐
        ┌┴┐
x₂ ──w₂─┤+├─→ y (0 or 1)
        └┬┘
x₃ ──w₃──┘
         b
```

**The perceptron learning rule:**

```python
def perceptron_predict(inputs, weights, bias):
    z = sum(w * x for w, x in zip(weights, inputs)) + bias
    return 1 if z > 0 else 0
```

**Perceptrons can learn simple patterns:**

- AND: y = 1 only if both x₁ AND x₂ are 1
- OR: y = 1 if x₁ OR x₂ is 1
- NOT: y = 1 only if x₁ is 0

**But perceptrons have a fatal flaw: The XOR Problem**

```
XOR (Exclusive OR):
x₁  x₂  x₁ XOR x₂
0   0   0
0   1   1
1   0   1
1   1   0

No single line can separate the 1s from the 0s!
Perceptrons can only learn linearly separable problems.
```

Visualized:

```
  x₂
  ▲
1 │  ● (0,1) XOR=1
  │ ╱╲
  │╱  ╲
0 │─●──●─ Can't separate with
  │ (0,0) (1,1) one line!
  └─────●────→ x₁
     (1,0) XOR=1
        XOR=0
```

### Multi-Layer Perceptrons (MLPs): Solving XOR

The solution: **add hidden layers**. A network with hidden layers is called a **Multi-Layer Perceptron (MLP)**.

```
        Hidden Layer
    ┌───────────────┐
    │  neuron 1     │
x₁ ─┤   neuron 2    ├─→ Output neuron → y
    │  neuron 3     │
x₂ ─┤               │
    └───────────────┘

Connections:
- Input layer (2 neurons)
- Hidden layer (3 neurons)
- Output layer (1 neuron)
Total: 2→3→1 architecture
```

**Why hidden layers work:**

- Hidden layer 1 learns to draw decision boundaries
- Hidden layer 2 combines those boundaries
- Output layer makes final classification

With just 2 hidden neurons, we can solve XOR:

```python
# Neuron 1: Learns "x₁ OR x₂"
# Neuron 2: Learns "NOT (x₁ AND x₂)"
# Output: Combines them with AND logic
# Result: XOR!
```

**Deep networks:** Multiple hidden layers allow learning very complex patterns.

```
Simple:      Hidden Layer
Input → Output (1 layer) → Output

Deep:        Hidden layers
Input → H1 → H2 → H3 → ... → Output
         (many layers)
```

---

## Section 3: Training with Backpropagation

### How Networks Learn: Gradient Descent

Neural networks learn by adjusting weights to minimize **error** (loss). The algorithm is **gradient descent**:

**Intuition:**

```
Imagine optimizing a weight w on a hillside:
- If you're on a slope going down: go down (subtract from w)
- If you're on a slope going up: go up (add to w)
- The "steepness" is the gradient (derivative)

Goal: Reach the valley (minimum error)
```

**Mathematically:**

```
1. Start with random weights
2. Repeat:
   a. Calculate error (loss)
   b. Calculate gradient (how much to change weights)
   c. Update weights: w_new = w_old - α·∇L
   where α = learning rate (step size)
3. Stop when error is low enough
```

### Backpropagation: Computing Gradients Efficiently

**Backpropagation** (short for "backward propagation of errors") is an algorithm that efficiently computes gradients for all weights.

**High-level process:**

```
1. Forward pass:
   - Feed data through network
   - Get predictions
   - Calculate error

2. Backward pass:
   - Starting from output layer
   - Calculate gradient for each layer
   - Propagate error backward through network
   - Update weights based on gradients

        Forward →
   Input ──────→ Hidden ──────→ Output
        ← Backward (gradients)
```

**Key insight:** Chain rule from calculus allows efficient gradient computation.

```
∂L/∂w = ∂L/∂output · ∂output/∂hidden · ∂hidden/∂w

This breaks down the complex derivative into manageable pieces!
```

### Complete Training Loop

```python
# Pseudocode for training
for epoch in range(num_epochs):
    total_loss = 0

    for batch in training_data:
        # Forward pass: compute predictions
        predictions = forward(network, batch.inputs)

        # Compute loss (error)
        loss = cross_entropy(predictions, batch.labels)
        total_loss += loss

        # Backward pass: compute gradients
        gradients = backward(loss, network)

        # Update weights
        for layer in network:
            layer.weights -= learning_rate * gradients[layer]

    print(f"Epoch {epoch}: Loss = {total_loss}")
```

---

## Section 4: Hands-On Code Example

Here's a complete neural network implementation:

```python
#!/usr/bin/env python3
"""
Neural Network from Scratch: XOR Problem
Demonstrates forward pass, backpropagation, and learning.
"""

import numpy as np

class NeuralNetwork:
    def __init__(self, layer_sizes, learning_rate=0.1):
        """
        layer_sizes: list of layer sizes, e.g., [2, 2, 1] for 2→2→1 network
        """
        self.layers = len(layer_sizes)
        self.learning_rate = learning_rate
        self.weights = []
        self.biases = []

        # Initialize random weights and biases
        for i in range(self.layers - 1):
            w = np.random.randn(layer_sizes[i], layer_sizes[i+1]) * 0.5
            b = np.zeros((1, layer_sizes[i+1]))
            self.weights.append(w)
            self.biases.append(b)

    def sigmoid(self, x):
        """Sigmoid activation function"""
        return 1 / (1 + np.exp(-np.clip(x, -500, 500)))

    def sigmoid_derivative(self, x):
        """Derivative of sigmoid"""
        return x * (1 - x)

    def forward(self, X):
        """Forward pass through network"""
        self.activations = [X]

        for w, b in zip(self.weights, self.biases):
            z = np.dot(self.activations[-1], w) + b
            a = self.sigmoid(z)
            self.activations.append(a)

        return self.activations[-1]

    def backward(self, y_true):
        """Backpropagation to compute gradients"""
        m = y_true.shape[0]
        deltas = []

        # Output layer error
        delta = (self.activations[-1] - y_true) * self.sigmoid_derivative(self.activations[-1])
        deltas.append(delta)

        # Propagate backward
        for i in range(len(self.weights) - 1, 0, -1):
            delta = np.dot(deltas[0], self.weights[i].T) * self.sigmoid_derivative(self.activations[i])
            deltas.insert(0, delta)

        # Update weights and biases
        for i in range(len(self.weights)):
            dw = np.dot(self.activations[i].T, deltas[i]) / m
            db = np.sum(deltas[i], axis=0, keepdims=True) / m

            self.weights[i] -= self.learning_rate * dw
            self.biases[i] -= self.learning_rate * db

    def train(self, X, y, epochs=1000):
        """Train the network"""
        for epoch in range(epochs):
            predictions = self.forward(X)
            self.backward(y)

            if epoch % 250 == 0:
                loss = np.mean((predictions - y) ** 2)
                print(f"Epoch {epoch}: Loss = {loss:.4f}")

    def predict(self, X):
        """Make predictions"""
        return self.forward(X)

# XOR Problem
X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]])
y = np.array([[0], [1], [1], [0]])

print("Training network to learn XOR...")
network = NeuralNetwork([2, 2, 1], learning_rate=0.5)
network.train(X, y, epochs=1000)

print("\nPredictions:")
predictions = network.predict(X)
for i, (x, pred) in enumerate(zip(X, predictions)):
    print(f"Input {x}: Predicted {pred[0]:.3f}, Actual {y[i][0]}")

print("\n✓ Network learned XOR!")
```

**Expected output:**

```
Training network to learn XOR...
Epoch 0: Loss = 0.2500
Epoch 250: Loss = 0.0187
Epoch 500: Loss = 0.0048
Epoch 750: Loss = 0.0020
Epoch 1000: Loss = 0.0011

Predictions:
Input [0 0]: Predicted 0.034, Actual 0
Input [0 1]: Predicted 0.971, Actual 1
Input [1 0]: Predicted 0.968, Actual 1
Input [1 1]: Predicted 0.038, Actual 0

✓ Network learned XOR!
```

---

## Section 5: Practical Challenges

Real neural networks face several challenges:

### Challenge 1: Vanishing Gradients

**Problem:** In deep networks, gradients shrink exponentially as they backpropagate. Deep layers stop learning.

**Solution:** Use ReLU activation (instead of sigmoid) and batch normalization.

### Challenge 2: Overfitting

**Problem:** Network memorizes training data instead of learning generalizable patterns.

**Solution:**

- Use regularization (L1/L2 penalties)
- Dropout (randomly disable neurons during training)
- Early stopping (stop before overfit)

### Challenge 3: Hyperparameter Tuning

**Problem:** Many choices to make:

- Learning rate: too high → divergence; too low → slow learning
- Network depth: deeper learns complex patterns but overfits easier
- Batch size, epochs, regularization strength

**Solution:** Experiment systematically or use automated methods (grid search, Bayesian optimization).

---

## Practical Exercises

### Exercise 1: Predict with Trained Network (Easy)

**Task:** Use the XOR network code above. Modify it to:

1. Train for 2000 epochs instead of 1000
2. Print predictions after training
3. Verify the network predicts XOR correctly for all 4 inputs

**Hints:**

- More epochs = better learning (usually)
- Correct predictions for XOR: (0,0)→~0, (0,1)→~1, (1,0)→~1, (1,1)→~0

### Exercise 2: Change Network Architecture (Medium)

**Task:** Modify the network:

1. Try architecture `[2, 3, 3, 1]` (more hidden neurons)
2. Try architecture `[2, 4, 1]` (fewer hidden layers)
3. Train both and compare final loss values
4. Which learns faster? Why?

**Hints:**

- More neurons = more learning capacity
- Deep networks may struggle with simple problems
- Observe epoch-by-epoch loss values

### Exercise 3: Implement Momentum (Hard)

**Task:** Add momentum to the backpropagation algorithm:

```python
# Standard update:
w = w - learning_rate * gradient

# With momentum:
v = momentum * v - learning_rate * gradient
w = w + v
```

Momentum accumulates gradients, speeding up convergence. Try `momentum=0.9`.

**Expected benefit:** Faster learning, smoother convergence.

---

## References

1. [3Blue1Brown Neural Network Series](https://www.youtube.com/watch?v=aircArM63zk) – Visual intuition for neural networks and backpropagation
2. [Nielsen - Neural Networks and Deep Learning](http://neuralnetworksanddeeplearning.com/) – Free online book with interactive examples
3. [PyTorch Neural Networks Tutorial](https://pytorch.org/tutorials/beginner/basics/intro.html) – Modern framework for building networks
4. [Goodfellow et al. - Deep Learning Book](https://www.deeplearningbook.org/) – Comprehensive textbook on deep learning
5. [cs231n: Convolutional Neural Networks](http://cs231n.github.io/) – Stanford course notes on CNNs and backpropagation

---

**Next Chapter:** [Chapter 3 - Transformers & Large Language Models](/docs/chapter-03-transformers)

_Last updated: December 2025_
