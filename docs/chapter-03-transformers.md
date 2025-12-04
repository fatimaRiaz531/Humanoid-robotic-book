---
id: chapter-03-transformers
title: Chapter 3 - Transformers & Large Language Models
sidebar_label: Ch. 3 - Transformers & LLMs
---

# Chapter 3: Transformers & Large Language Models

**Reading Time:** ~8 minutes | **Difficulty:** Intermediate

---

## Introduction

The Transformer architecture revolutionized machine learning in 2017. It powers modern AI systems like GPT-4, Claude, and BERT. Unlike neural networks that process data sequentially, Transformers process entire sequences in parallel using **attention**—a mechanism allowing models to focus on relevant parts of input.

### Learning Objectives

- Understand the attention mechanism and why it's revolutionary
- Know the Transformer architecture (encoder-decoder)
- Distinguish between BERT, GPT, and T5 models
- Understand how LLMs generate text token-by-token
- Use pre-trained models from Hugging Face

---

## Section 1: The Attention Mechanism

### Why RNNs Failed: The Problem

Before Transformers, Recurrent Neural Networks (RNNs) processed sequences step-by-step:

```
"The cat sat on the mat"

Time 1: Process "The" → hidden state h₁
Time 2: Process "cat" → hidden state h₂ (based on h₁)
Time 3: Process "sat" → hidden state h₃ (based on h₂)
...

Problem: Information from "The" at time 1 must flow through 5 more steps
Result: Information "dilutes" (vanishing/exploding gradients)
Also: Can't process words in parallel (slow!)
```

### Enter Attention: Focus on What Matters

**Attention** allows the model to look at any word in the sequence, not just neighbors.

```
To predict the next word after "cat", attention can:
- Look at "cat" (most relevant)
- Look at "sat" and "mat" (moderately relevant)
- Ignore "on", "the" (less relevant)
```

### The Attention Mechanism: Mathematical View

Attention has three components:

```
Query (Q):   "What am I looking for?"
Key (K):     "What information do I have?"
Value (V):   "What is that information?"

Attention(Q, K, V) = softmax(Q·K^T / √d)·V
                     ↑         ↑
                   match   normalize
```

**Step-by-step:**

1. **Compute similarity:** Q·K^T (dot products)

   - High when words are similar
   - Low when words are different

2. **Normalize:** Divide by √d (scale)

   - Prevents values from becoming too large

3. **Softmax:** Convert to probabilities

   - Attention weights sum to 1

4. **Weight values:** Multiply V by attention weights
   - Focus on relevant values

**Example with words:**

```
Sentence: "The cat sat"
Query word: "sat"

Attention scores:
- "sat" (self):      1.0 (high - the word itself)
- "cat" (subject):   0.7 (moderate - related)
- "The" (article):   0.1 (low - less relevant)

Result: Weighted sum of word representations, focused on "sat" and "cat"
```

### Multi-Head Attention

One attention head isn't enough. Transformers use **multi-head attention**: Multiple parallel attention heads that each learn different patterns.

```
Input → Head 1 → Focus on verb phrases
        Head 2 → Focus on subjects
        Head 3 → Focus on objects

Concatenate all heads → Richer representation
```

---

## Section 2: The Transformer Architecture

### Complete Architecture

```
                    ┌────────────────────┐
                    │ Output Layer       │
                    └────────────────────┘
                              ↑
                    ┌────────────────────┐
                    │ Decoder Stack      │ ← N layers
                    │ (Masked Attention) │
                    │ (Cross-Attention)  │
                    │ (Feed-Forward)     │
                    └────────────────────┘
                              ↑
                    ┌────────────────────┐
                    │ Encoder Stack      │ ← N layers
                    │ (Self-Attention)   │
                    │ (Feed-Forward)     │
                    └────────────────────┘
                              ↑
                    ┌────────────────────┐
                    │ Positional Encoding│
                    │ + Embeddings       │
                    └────────────────────┘
                              ↑
                          Input Text
```

### Key Components

**1. Embedding Layer:** Convert words to vectors

```
"cat" → [0.2, -0.5, 0.8, ...] (embedding)
```

**2. Positional Encoding:** Add word position information

```
Word vectors don't encode position.
Without positional encoding, "cat sat dog" = "dog sat cat"
Solution: Add position information to each word vector
```

**3. Self-Attention Block:**

```
Input → Query, Key, Value projections
      → Multi-Head Attention
      → Add & Normalize (residual connection)
      → Output
```

**4. Feed-Forward Network:**

```
Every attention output is processed by identical feed-forward network:
Hidden = ReLU(linear₁(x))
Output = linear₂(Hidden)
```

**5. Layer Normalization & Residual Connections:**

```
Instead of:        With residuals:
Input → Layer 1    Input → Layer 1 ┐
        → Layer 2           + (add back input)
        → Output           → Layer 2 ┐
                                    + (add back)
                                   → Output

Residuals help gradients flow through deep networks!
```

### Encoder vs. Decoder

**Encoder:** Processes input and builds understanding

- Uses self-attention (attends to other words in input)
- Bidirectional (can look at words before and after)
- Used in BERT

**Decoder:** Generates output one token at a time

- Uses masked self-attention (only looks at previous words)
- Unidirectional (can't cheat by looking ahead)
- Used in GPT

**Encoder-Decoder (Seq2Seq):**

- Encoder reads full input
- Decoder generates output, attending to encoder output
- Used in translation, summarization

---

## Section 3: LLMs: BERT vs. GPT vs. T5

### BERT: Bidirectional Encoder

```
BERT ("Bidirectional Encoder Representations from Transformers")
Architecture: Encoder only
Task: Understand complete input

Example: Sentiment classification
Input:  "This movie is absolutely amazing!"
BERT:   [CLS] This movie is absolutely amazing! [SEP]
        → Outputs [CLS] token representation
        → Feed to classifier → Positive/Negative
```

**Strengths:**

- Understands full context
- Great for classification, NER, QA

**Limitations:**

- Can't generate new text
- Sees all input at once (can't stream)

### GPT: Generative Pre-trained Transformer

```
GPT ("Generative Pre-trained Transformer")
Architecture: Decoder only
Task: Generate next token

Example: Chatbot
Input:  "Hello, how are"
GPT:    Predicts next token: "you" → "Hello, how are you"
Then:   Predicts next token: "doing" → "Hello, how are you doing"
        Continues until [END] token
```

**Strengths:**

- Generates fluent text
- Few-shot learning
- Versatile (translation, coding, etc.)

**Limitations:**

- One-directional (can't look back)
- More compute-heavy for understanding

### T5: Text-to-Text Transfer Transformer

```
T5 (Text-to-Text Transfer Transformer)
Architecture: Encoder-Decoder
Task: Convert any NLP task to text-in → text-out

Example: Summarization
Input:  "summarize: [long article text]"
Output: "[concise summary]"

Example: Classification
Input:  "classify: This movie is great"
Output: "positive"
```

**Strengths:**

- Unified framework for all tasks
- Encoder-decoder = best of both

**Comparison Table:**

| Model | Architecture    | Input         | Output               | Use Case                   |
| ----- | --------------- | ------------- | -------------------- | -------------------------- |
| BERT  | Encoder only    | Full text     | Token classification | Understanding, NER, QA     |
| GPT   | Decoder only    | Prompt        | Generated text       | Chat, completion, creation |
| T5    | Encoder-Decoder | "Task: input" | Generated text       | Summarization, translation |

---

## Section 4: Code Examples

### Example 1: Sentiment Classification with BERT

```python
#!/usr/bin/env python3
"""
BERT Text Classification Example
Classify movie reviews as positive or negative.
"""

from transformers import pipeline

# Load pre-trained BERT classifier
classifier = pipeline('sentiment-analysis',
                     model='distilbert-base-uncased-finetuned-sst-2-english')

# Classify reviews
reviews = [
    "This movie is absolutely fantastic!",
    "Terrible waste of time.",
    "Not bad, pretty entertaining."
]

print("Sentiment Analysis with BERT:\n")
for review in reviews:
    result = classifier(review)[0]
    print(f"Text: {review}")
    print(f"Sentiment: {result['label']} ({result['score']:.2%})\n")
```

**Output:**

```
Text: This movie is absolutely fantastic!
Sentiment: POSITIVE (99.99%)

Text: Terrible waste of time.
Sentiment: NEGATIVE (99.99%)

Text: Not bad, pretty entertaining.
Sentiment: POSITIVE (94.23%)
```

### Example 2: Text Generation with GPT-2

```python
#!/usr/bin/env python3
"""
GPT-2 Text Generation Example
Continue a prompt with AI-generated text.
"""

from transformers import pipeline

# Load GPT-2 generator
generator = pipeline('text-generation', model='gpt2')

# Generate text
prompts = [
    "Artificial intelligence will",
    "The future of machine learning",
]

print("Text Generation with GPT-2:\n")
for prompt in prompts:
    result = generator(prompt, max_length=50, num_return_sequences=1)
    generated_text = result[0]['generated_text']
    print(f"Prompt: {prompt}")
    print(f"Generated: {generated_text}\n")
```

### Example 3: Fine-tuning BERT

```python
#!/usr/bin/env python3
"""
Fine-tune BERT on custom classification task
(Simplified example - real use needs more data and epochs)
"""

from transformers import AutoTokenizer, AutoModelForSequenceClassification
import torch

# Load pre-trained model
model_name = "distilbert-base-uncased"
tokenizer = AutoTokenizer.from_pretrained(model_name)
model = AutoModelForSequenceClassification.from_pretrained(
    model_name,
    num_labels=2  # Binary classification
)

# Custom data (in practice: hundreds/thousands of examples)
texts = [
    ("Love this product!", 1),      # label=1 (positive)
    ("Terrible quality", 0),         # label=0 (negative)
    ("Works as expected", 1),
    ("Broke after one day", 0),
]

# Tokenize
encoded = tokenizer(
    [text for text, _ in texts],
    truncation=True,
    padding=True,
    return_tensors='pt'
)
labels = torch.tensor([label for _, label in texts])

# Fine-tune (simplified - real training needs: epochs, batch size, optimizer)
optimizer = torch.optim.AdamW(model.parameters(), lr=2e-5)
model.train()

outputs = model(**encoded, labels=labels)
loss = outputs.loss
loss.backward()
optimizer.step()

print(f"Training loss: {loss.item():.4f}")
print("✓ BERT fine-tuned on custom data!")
```

---

## Practical Exercises

### Exercise 1: Classify Movie Reviews (Easy)

**Task:** Use the BERT classifier code. Classify these reviews:

1. "Best movie ever made!"
2. "I fell asleep halfway through"
3. "It was okay, nothing special"

Print sentiment and confidence for each.

### Exercise 2: Explore GPT Generation (Medium)

**Task:** Modify GPT-2 example to:

1. Generate longer text (max_length=100)
2. Try different prompts
3. Generate multiple variations of same prompt (num_return_sequences=3)
4. Compare outputs - are they diverse?

### Exercise 3: Fine-tune on Real Data (Hard)

**Task:** Prepare a real dataset (e.g., movie reviews):

1. Load dataset with ~100 labeled examples
2. Fine-tune BERT model
3. Evaluate on test set
4. Compare accuracy before/after fine-tuning

**Hints:**

- Use Hugging Face `datasets` library
- Monitor training loss over epochs
- Use validation set to detect overfitting

---

## References

1. [Attention Is All You Need](https://arxiv.org/abs/1706.03762) – Vaswani et al., 2017 (original Transformer paper)
2. [The Illustrated Transformer](http://jalammar.github.io/illustrated-transformer/) – Jay Alammar (excellent visual explanation)
3. [BERT: Pre-training of Deep Bidirectional Transformers](https://arxiv.org/abs/1810.04805) – Devlin et al., 2018
4. [Language Models are Unsupervised Multitask Learners](https://d4mucfpksywv.cloudfront.net/better-language-models/language_models_are_unsupervised_multitask_learners.pdf) – GPT-2 paper
5. [Hugging Face Course: Transformers](https://huggingface.co/course/chapter1/1) – Free comprehensive course

---

**Next Chapter:** [Chapter 4 - Fine-Tuning Models for Custom Tasks](/docs/chapter-04-finetuning)

_Last updated: December 2025_
