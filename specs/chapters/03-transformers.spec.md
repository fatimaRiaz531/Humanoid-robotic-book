# Chapter 3 Specification: Transformers & Large Language Models

**Chapter ID:** `chapter-03`  
**Word Count Target:** 1,200  
**Status:** Approved

---

## Learning Objectives

- [ ] Understand the attention mechanism
- [ ] Learn transformer architecture (encoder-decoder)
- [ ] Know the difference between BERT, GPT, and T5
- [ ] Understand how LLMs generate text
- [ ] Use pre-trained models from Hugging Face

---

## Key Concepts

- **Attention:** Mechanism allowing models to focus on relevant inputs
- **Transformer:** Encoder-decoder architecture based on attention
- **BERT:** Bidirectional encoder for understanding
- **GPT:** Unidirectional decoder for generation
- **Tokenization:** Breaking text into tokens for model input

---

## Chapter Structure

### Introduction (100 words)

- Hook: "Transformers revolutionized NLP – here's why"
- Learning objectives

### Section 1: The Attention Mechanism (300 words)

- Why RNNs struggled (vanishing gradients, long-range dependencies)
- Query, key, value intuition
- Self-attention formula and computation
- Multi-head attention concept

### Section 2: Transformer Architecture (300 words)

- Encoder-decoder structure
- Positional encoding
- Feed-forward networks
- Layer normalization and residual connections
- Include full transformer diagram

### Section 3: LLMs in Practice (250 words)

- BERT vs. GPT comparison table
- Tokenization and vocabulary
- Generating text with GPT (beam search, sampling)
- Using Hugging Face transformers library

### Section 4: Code Examples (200 words)

- Example 1: Load and use BERT for classification
- Example 2: Use GPT-2 for text generation
- Example 3: Fine-tune a transformer model

### Diagrams (2)

- Diagram 1: Attention mechanism computation
- Diagram 2: Complete transformer architecture

### Exercises (200 words)

- Exercise 1: Compute attention scores manually (Medium)
- Exercise 2: Classify text with Hugging Face BERT (Medium)
- Exercise 3: Generate text with GPT-2 and analyze outputs (Medium)

### References (3 minimum)

- [Attention Is All You Need](https://arxiv.org/abs/1706.03762) – Vaswani et al., arXiv 2017
- [Hugging Face Course](https://huggingface.co/course) – Hugging Face team
- [The Illustrated Transformer](http://jalammar.github.io/illustrated-transformer/) – Jay Alammar

---

## Code Examples

| File                                     | Purpose                          |
| ---------------------------------------- | -------------------------------- |
| `03-transformers/bert_classification.py` | Use BERT for text classification |
| `03-transformers/gpt2_generation.py`     | Generate text with GPT-2         |
| `03-transformers/fine_tune_bert.py`      | Fine-tune BERT on custom data    |

---

**Status:** Ready for writing
