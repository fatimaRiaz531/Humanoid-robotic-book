---
id: chapter-05-prompts
title: Chapter 5 - Prompt Engineering & LLM Best Practices
sidebar_label: Ch. 5 - Prompts & Best Practices
---

# Chapter 5: Prompt Engineering & LLM Best Practices

**Reading Time:** ~7 minutes | **Difficulty:** Beginner to Intermediate

---

## Introduction

**Prompt engineering** is the art and science of asking AI systems the right questions. A well-crafted prompt can produce dramatically better results than a vague one. It's become one of the most practical AI skills of 2024.

### Learning Objectives

- Master prompt engineering fundamentals
- Understand few-shot vs. zero-shot learning
- Use chain-of-thought prompting for complex reasoning
- Handle hallucinations and edge cases
- Design prompts for different tasks

---

## Section 1: Prompt Engineering Fundamentals

### The Power of Prompts

```
Bad Prompt:
"Write a poem"

Result: Generic, mediocre, not what you want

Good Prompt:
"Write a short poem (4 lines) about autumn leaves falling,
in the style of Robert Frost. Use AABB rhyme scheme."

Result: Specific, high quality, much better!

Key difference: Clarity and specificity
```

### Prompt Engineering Framework

**Element 1: Context**

Set the stage. Tell the model what role it should play.

```python
# Bad:
"What's 25% off $80?"

# Good:
"You are a helpful shopping assistant. Calculate the sale price.
Original price: $80
Discount: 25%
What's the sale price?"

# Result: Model provides context-aware response with explanation
```

**Element 2: Clear Instructions**

Be explicit about what you want.

```python
# Bad:
"Summarize this article"

# Good:
"Summarize this article in 2-3 sentences.
Focus on the main findings, not background.
Use simple language."

# Specific instructions → better results
```

**Element 3: Examples (Few-Shot)**

Show, don't just tell.

```python
# Bad (Zero-shot):
"Classify sentiment: 'This product is amazing!'"

# Good (Few-shot):
"Classify sentiment as Positive, Negative, or Neutral.

Examples:
'Love it!' → Positive
'Hate it' → Negative
'It's okay' → Neutral

Now classify: 'This product is amazing!'"

# Examples improve accuracy dramatically
```

**Element 4: Output Format**

Specify exactly what you want back.

```python
# Bad:
"Translate to Spanish: 'Hello world'"

# Good:
"Translate to Spanish: 'Hello world'
Format: Spanish translation only, no explanation"

# Result: Cleaner, more useful output
```

### Complete Prompt Template

```
Context/Role: "You are an expert data analyst"
Task: "Analyze this data and find patterns"
Constraints: "Use simple language, focus on insights"
Examples: "[Example input → Example output]"
Input: "[Your actual data]"
Output Format: "Bullet points with confidence scores"
```

---

## Section 2: Advanced Prompting Techniques

### Chain-of-Thought Prompting

**Problem:** Models often jump to wrong answers.

```python
# Basic prompt:
"If you have 5 apples and eat 2, then find 3, how many do you have?"

# Model might answer: 8 (wrong reasoning path)

# Chain-of-Thought:
"Let's think step by step.
1. You start with 5 apples
2. You eat 2: 5 - 2 = 3
3. You find 3 more: 3 + 3 = 6
Final answer: 6 apples"

# Result: Model shows reasoning, gets correct answer
```

**Key principle:** Asking models to "show their work" improves reasoning accuracy.

### Few-Shot Learning

**Zero-shot:** No examples

```python
Prompt: "Is this email spam? 'Click here to claim your prize!'"
Accuracy: ~60-70% (model guesses)
```

**Few-shot:** Provide examples

```python
Prompt: "Is this email spam?

Examples:
'Meeting at 3pm' → Not spam
'Click here for free money' → Spam
'Your order confirmed' → Not spam

Is this email spam? 'Click here to claim your prize!'"

Accuracy: ~90%+ (model learns pattern)
```

**Number of examples:** 3-5 is usually sweet spot. More than 10 adds little benefit.

### Self-Consistency

**Problem:** Models can generate multiple reasonable answers.

**Solution:** Generate several outputs and choose the most common.

```python
# Single output (may be wrong):
Generate response → Output A

# Self-consistency (more robust):
Generate response 1 → Output A
Generate response 2 → Output B
Generate response 3 → Output A
Generate response 4 → Output A
Most common: Output A (3/4) → Use this

# Increases accuracy by picking consensus answer
```

---

## Section 3: Real-World Examples

### Example 1: Classification Prompt

```python
prompt = """Classify the customer feedback as:
Positive (satisfied), Negative (unsatisfied), Neutral (neither)

Examples:
"Love the quality" → Positive
"Product broke immediately" → Negative
"It works fine" → Neutral

Classify this feedback:
"The app is confusing but it eventually works"
"""

# Expected: Neutral or Mixed
```

### Example 2: Code Generation

```python
prompt = """You are an expert Python programmer.
Write a function to calculate the factorial of n.

Requirements:
- Use recursion
- Handle edge case: n < 0
- Include docstring
- Include 2-3 test cases

def factorial(n):
    # Your code here
"""

# LLM generates clean, commented code
```

### Example 3: Handling Hallucinations

```python
# Problem: "What year did LLaMA 5 come out?"
# Response: "LLaMA 5 was released in 2024" (false!)

# Better prompt:
"""Answer only if you're confident.
If you don't know, say 'I don't know' exactly.

What year did LLaMA 5 come out?"""

# Response: "I don't know" (correct!)
```

---

## Section 4: Code Examples

```python
#!/usr/bin/env python3
"""
Prompt Engineering Examples with OpenAI API
(Requires: pip install openai)
"""

import openai

# Set your API key
openai.api_key = "sk-YOUR-KEY-HERE"

def call_gpt(prompt, temperature=0.7, max_tokens=200):
    """Helper to call OpenAI API"""
    response = openai.ChatCompletion.create(
        model="gpt-3.5-turbo",
        messages=[{"role": "user", "content": prompt}],
        temperature=temperature,  # 0=deterministic, 1=creative
        max_tokens=max_tokens
    )
    return response['choices'][0]['message']['content']

# Example 1: Zero-shot vs Few-shot
print("=== ZERO-SHOT ===")
zero_shot = """Classify sentiment: 'This product is terrible'
Answer with just: Positive or Negative"""
print(call_gpt(zero_shot))

print("\n=== FEW-SHOT ===")
few_shot = """Classify sentiment: 'This product is terrible'

Examples:
'Love it' → Positive
'Hate it' → Negative

Answer with just: Positive or Negative"""
print(call_gpt(few_shot))

# Example 2: Chain-of-Thought
print("\n=== CHAIN-OF-THOUGHT ===")
cot = """Solve step by step:
If I have $100, spend $30, then earn $50,
how much money do I have?

Let's think through this:"""
print(call_gpt(cot))

# Example 3: Control output format
print("\n=== STRUCTURED OUTPUT ===")
structured = """Summarize this article in JSON format:

Article: "Python is a popular programming language..."

Output format:
{
  "title": "...",
  "main_points": ["...", "..."],
  "key_takeaway": "..."
}

JSON:"""
print(call_gpt(structured))
```

---

## Practical Exercises

### Exercise 1: Optimize a Vague Prompt (Easy)

**Task:** You have this vague prompt:

```
"Tell me about machine learning"
```

Rewrite it to be more specific. Consider:

- What is the audience level?
- What specific aspect matters?
- What output format would be useful?
- Should it include examples?

**Example improved version:**

```
"Explain machine learning to a beginner programmer
(who knows Python but no ML).
Focus on: what it is, why it's useful, real-world examples.
Format: 2-3 paragraphs, simple language."
```

### Exercise 2: Few-Shot Learning (Medium)

**Task:** Create a few-shot prompt for:

- Classifying emails as Work, Personal, or Spam
- Include 3-4 examples
- Test with 2 new emails
- Compare accuracy vs. zero-shot

**Template:**

```
Classify email as: Work, Personal, or Spam

Examples:
"Meeting tomorrow 3pm" → Work
"Birthday party this weekend!" → Personal
"Click to claim prize!" → Spam

Classify: "[Your email here]"
```

### Exercise 3: Chain-of-Thought (Hard)

**Task:** Create a complex reasoning prompt:

Problem: "A farmer has 3 fields. Field A produces 100 bushels,
Field B produces 25% more than A, Field C produces 10 less than B.
Total bushels? Show work."

1. Write as regular prompt
2. Write with chain-of-thought
3. Compare which gets right answer

---

## References

1. [OpenAI Prompt Engineering Guide](https://platform.openai.com/docs/guides/prompt-engineering) – Official best practices
2. [Chain-of-Thought Prompting](https://arxiv.org/abs/2201.11903) – Wei et al., 2023
3. [Prompt Engineering Guide (GitHub)](https://github.com/dair-ai/Prompt-Engineering-Guide) – Comprehensive resource
4. [Few-Shot Learning in Language Models](https://arxiv.org/abs/2005.14165) – Brown et al. (GPT-3 paper)
5. [Leviathan - Prompt Engineering Patterns](https://twitter.com/emollick/status/1637014524424187904) – Real-world patterns

---

**Next Chapter:** [Chapter 6 - Building AI Applications with Modern Frameworks](/docs/chapter-06-frameworks)

_Last updated: December 2025_
