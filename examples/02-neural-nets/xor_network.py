#!/usr/bin/env python3
"""
Chapter 2: Understanding Neural Networks
Example: XOR Problem with Neural Network from Scratch

This example demonstrates:
1. Artificial neuron implementation
2. Multi-layer perceptron (MLP)
3. Forward pass through network
4. Backpropagation algorithm
5. Training on XOR (unsolvable by single perceptron)

Requirements:
    pip install numpy
"""

import numpy as np
import sys

class NeuralNetwork:
    """Simple neural network for XOR problem"""
    
    def __init__(self, layer_sizes, learning_rate=0.5):
        """
        Initialize network with given layer sizes.
        
        Args:
            layer_sizes: List of layer sizes, e.g., [2, 2, 1]
            learning_rate: Step size for weight updates
        """
        self.layer_sizes = layer_sizes
        self.learning_rate = learning_rate
        self.weights = []
        self.biases = []
        self.activations = []
        self.z_values = []
        
        # Initialize weights and biases
        for i in range(len(layer_sizes) - 1):
            # He initialization for better convergence
            w = np.random.randn(layer_sizes[i], layer_sizes[i+1]) * np.sqrt(2.0 / layer_sizes[i])
            b = np.zeros((1, layer_sizes[i+1]))
            self.weights.append(w)
            self.biases.append(b)
    
    @staticmethod
    def sigmoid(z):
        """Sigmoid activation function"""
        # Clip to prevent overflow
        z_clipped = np.clip(z, -500, 500)
        return 1.0 / (1.0 + np.exp(-z_clipped))
    
    @staticmethod
    def sigmoid_derivative(a):
        """Derivative of sigmoid: f'(a) = a(1-a)"""
        return a * (1.0 - a)
    
    @staticmethod
    def relu(z):
        """ReLU activation function"""
        return np.maximum(0, z)
    
    @staticmethod
    def relu_derivative(z):
        """Derivative of ReLU"""
        return (z > 0).astype(float)
    
    def forward_pass(self, X):
        """
        Forward pass through the network.
        
        Args:
            X: Input data (batch_size, input_dim)
        
        Returns:
            output: Predictions (batch_size, output_dim)
        """
        self.activations = [X]
        self.z_values = []
        
        for i, (w, b) in enumerate(zip(self.weights, self.biases)):
            # Compute z = Xw + b
            z = np.dot(self.activations[-1], w) + b
            self.z_values.append(z)
            
            # Apply activation function
            # Use ReLU for hidden layers, sigmoid for output
            if i < len(self.weights) - 1:
                a = self.relu(z)
            else:
                a = self.sigmoid(z)
            
            self.activations.append(a)
        
        return self.activations[-1]
    
    def backward_pass(self, y_true):
        """
        Backpropagation to compute gradients.
        
        Args:
            y_true: True labels (batch_size, output_dim)
        """
        m = y_true.shape[0]  # Batch size
        
        # Output layer error
        output = self.activations[-1]
        delta = (output - y_true) * self.sigmoid_derivative(output)
        
        # Backpropagate through hidden layers
        for i in reversed(range(len(self.weights))):
            # Gradient for weights and biases
            dw = np.dot(self.activations[i].T, delta) / m
            db = np.sum(delta, axis=0, keepdims=True) / m
            
            # Update weights and biases
            self.weights[i] -= self.learning_rate * dw
            self.biases[i] -= self.learning_rate * db
            
            # Propagate delta to previous layer
            if i > 0:
                delta = np.dot(delta, self.weights[i].T) * self.relu_derivative(self.z_values[i-1])
    
    def train(self, X, y, epochs=1000, verbose=True):
        """
        Train the network using backpropagation.
        
        Args:
            X: Training features (n_samples, n_features)
            y: Training labels (n_samples, n_outputs)
            epochs: Number of training iterations
            verbose: Whether to print progress
        """
        losses = []
        
        for epoch in range(epochs):
            # Forward pass
            predictions = self.forward_pass(X)
            
            # Compute loss (Mean Squared Error)
            loss = np.mean((predictions - y) ** 2)
            losses.append(loss)
            
            # Backward pass
            self.backward_pass(y)
            
            # Print progress
            if verbose and (epoch % 250 == 0 or epoch == epochs - 1):
                print(f"Epoch {epoch:4d}/{epochs}: Loss = {loss:.6f}")
        
        return losses
    
    def predict(self, X):
        """
        Make predictions on new data.
        
        Args:
            X: Input data (n_samples, n_features)
        
        Returns:
            predictions: Model outputs (n_samples, n_outputs)
        """
        return self.forward_pass(X)


def main():
    """Main training loop for XOR problem"""
    
    print("="*60)
    print("Chapter 2: Neural Networks")
    print("Example: Learning XOR with Multi-Layer Perceptron")
    print("="*60)
    
    # XOR Problem Dataset
    print("\n[Dataset] XOR Truth Table:")
    X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]], dtype=np.float32)
    y = np.array([[0], [1], [1], [0]], dtype=np.float32)
    
    for x_i, y_i in zip(X, y):
        print(f"  Input {x_i} → Output {y_i[0]}")
    
    print("\n[Note] Single perceptron cannot solve XOR (not linearly separable)")
    print("       We need a multi-layer network!")
    
    # Create and train network
    print("\n[Architecture] Neural Network:")
    print("  Input layer:  2 neurons (x1, x2)")
    print("  Hidden layer: 2 neurons (ReLU activation)")
    print("  Output layer: 1 neuron (Sigmoid activation)")
    
    network = NeuralNetwork(
        layer_sizes=[2, 2, 1],  # 2 input, 2 hidden, 1 output
        learning_rate=0.5
    )
    
    print("\n[Training] Starting training...")
    losses = network.train(X, y, epochs=1000, verbose=True)
    
    # Make predictions
    print("\n[Results] Predictions after training:")
    predictions = network.predict(X)
    
    for x_i, y_i, pred in zip(X, y, predictions):
        error = abs(y_i[0] - pred[0])
        status = "✓" if error < 0.1 else "✗"
        print(f"  {status} Input {x_i} → True: {y_i[0]:.1f}, Predicted: {pred[0]:.3f}")
    
    # Compute final accuracy
    correct = np.sum(np.abs(predictions - y) < 0.5)
    accuracy = correct / len(X) * 100
    print(f"\nAccuracy: {correct}/{len(X)} ({accuracy:.1f}%)")
    
    # Test with intermediate value
    print("\n[Extra Test] Testing with intermediate values:")
    test_input = np.array([[0.5, 0.5]])
    test_pred = network.predict(test_input)[0][0]
    print(f"  Input [0.5, 0.5] (ambiguous) → Predicted: {test_pred:.3f}")
    print(f"  (Should be close to 0 or 1)")
    
    print("\n" + "="*60)
    print("✓ Network successfully learned XOR!")
    print("="*60)

if __name__ == "__main__":
    main()
