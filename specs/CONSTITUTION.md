# Spec-Kit Plus Constitution — AI/ML Technical Book

**Project:** AI/Spec-Driven Technical Book using Docusaurus  
**Status:** Active  
**Version:** 1.0  
**Last Updated:** December 4, 2025

---

## 1. Purpose & Vision

Build a **complete, reproducible technical book** teaching:

- Core AI/ML concepts for beginners and intermediate developers
- Practical machine learning workflows
- Modern LLM integration patterns
- Real code examples that run on any clean machine

**Target Audience:** Developers new to AI/ML, students, technical writers, junior engineers

**Delivery Format:** Docusaurus static site deployed on GitHub Pages

---

## 2. Core Principles (Non-Negotiable)

### Spec-Driven Development

- All content must follow approved specs in `specs/` directory
- No content without spec approval
- Every chapter has a spec; every spec has chapter tests

### Technical Accuracy & Verifiability

- Minimum 40% sources from **official documentation** (OpenAI, Google, Python docs, etc.)
- Minimum 30% sources from **reputable engineering blogs** (with bylines and dates)
- All factual claims traceable to real sources with inline Markdown citations
- Zero plagiarism: original writing only

### Clarity & Accessibility

- **Reading grade:** 8–10 (Flesch-Kincaid)
- **Tone:** Professional, friendly, instructor-like
- **Target:** Beginner-to-intermediate + AI learners
- Every technical concept explained step-by-step

### Full Reproducibility

- All code examples run without modification on Windows/Mac/Linux
- Every script has a test harness
- Instructions: "Copy, paste, run" should just work
- Dependencies pinned and documented

### Trustworthiness & Rigor

- Every chapter includes a References section with full citations
- Docusaurus-friendly Markdown hyperlinks
- Consistent citation format: `[Author Name](https://link) – Publication`
- Open-source: MIT license

---

## 3. Content Constraints

### Quantity

- **Minimum 8 chapters** (no exceptions)
- **Per chapter:** 800–1,500 words (target ~1,200)
- **Total book:** ~10,000–12,000 words
- **References:** Minimum 20 across entire book

### Chapter Structure (Mandatory)

Each chapter must include:

1. **Introduction** (100–200 words)

   - Hook: Why does this matter?
   - Learning objectives (3–5 bullets)

2. **Technical Deep Dive** (300–500 words)

   - Explain concepts with examples
   - Use diagrams where helpful
   - Define all jargon

3. **Real Code Examples** (200–400 words)

   - 2–4 runnable snippets per chapter
   - Each example has inline comments
   - Stored separately in `examples/`

4. **Diagrams** (1–2 per chapter)

   - ASCII or Mermaid format embedded in Markdown
   - Example: flowcharts, decision trees, architecture diagrams

5. **Practical Tasks/Exercises** (200–300 words)

   - 2–3 hands-on activities
   - "Do this yourself" exercises with hints
   - Optional: solution code in `examples/solutions/`

6. **References** (min. 2–3 per chapter)
   - Full citations with Markdown links
   - Mix of official docs + blogs

### Chapter Topics (Suggested)

1. Introduction to AI & Machine Learning
2. Understanding Neural Networks
3. Working with Transformers & Large Language Models
4. Fine-Tuning Models for Custom Tasks
5. Prompt Engineering & LLM Best Practices
6. Building AI Applications with Modern Frameworks
7. Ethics, Safety & Responsible AI
8. Deploying ML Models to Production

---

## 4. Technical Standards

### Writing & Markdown

- **Format:** GitHub-flavored Markdown (GFM)
- **Docusaurus compatible:** All files in `docs/`
- **Code blocks:** Language-tagged (e.g., ` ```python `)
- **Links:** Inline Markdown `[text](url)` format
- **Headings:** H1 = chapter title, H2 = sections, H3 = subsections
- **No custom HTML:** Docusaurus handles rendering

### Code Examples

- **Location:** `examples/<chapter-id>/<name>.py` or `.js`
- **Format:** Runnable, tested scripts with shebang (`#!/usr/bin/env python3`)
- **Style:** PEP 8 (Python), ESLint (JavaScript)
- **Comments:** Explain _why_, not _what_
- **Dependencies:** Pinned in `requirements.txt` or `package.json`

### Diagrams

- **Location:** Embedded in Markdown using Mermaid or ASCII art
- **Tools:** Mermaid.js preferred (Docusaurus native support)
- **Examples:** flowchart, timeline, sequence diagrams
- **Accessibility:** Include alt text/descriptions

### Citations & References

- **Format:** Markdown inline links: `[Source Title](https://url) – Author, Publication, Date`
- **Placement:** At end of each chapter in "References" section
- **Minimum 40% official docs**, Minimum 30% reputable blogs
- **No dead links:** Every URL verified before commit

---

## 5. Project Structure

```
Humaniod-Robotics-Book/
├── specs/
│   ├── CONSTITUTION.md           (this file)
│   ├── PROJECT_SPEC.md           (overall scope & architecture)
│   ├── CHAPTER_SPEC_TEMPLATE.md  (template for all chapters)
│   └── chapters/
│       ├── 01-intro.spec.md
│       ├── 02-neural-nets.spec.md
│       ├── ... (8 total)
├── docs/
│   ├── intro.md                  (intro page, links to chapters)
│   ├── chapter-01-intro-ai.md
│   ├── chapter-02-neural-nets.md
│   ├── ... (8 chapters)
│   └── references.md             (consolidated full references)
├── examples/
│   ├── 01-intro/
│   │   ├── hello_ai.py
│   │   └── README.md
│   ├── 02-neural-nets/
│   │   ├── simple_nn.py
│   │   └── test_nn.py
│   ├── ... (8 directories)
│   └── solutions/
│       └── (optional exercise solutions)
├── docusaurus.config.js
├── package.json
├── sidebar.js
├── .github/
│   └── workflows/
│       └── deploy.yml            (GitHub Pages auto-deploy)
├── README.md
├── LICENSE (MIT)
└── specs/
    └── history/
        └── prompts/              (Prompt History Records per spec-kit)
```

---

## 6. Quality Gates & Acceptance Criteria

### Pre-Commit Checks

- [ ] All chapters pass spell-check (no typos)
- [ ] All code examples run without error on clean machine
- [ ] All links (internal + external) are valid (no 404s)
- [ ] All Mermaid diagrams render correctly
- [ ] Word count: 800–1,500 per chapter
- [ ] Zero plagiarism (checked via Copyscape or manual review)

### Build & Deployment

- [ ] `npm install` completes without warnings
- [ ] `npm start` runs local server without errors
- [ ] `npm run build` generates `/build/` folder
- [ ] All Docusaurus warnings/errors resolved
- [ ] GitHub Pages deployment: `GIT_USER=<user> npm run deploy` succeeds

### Content Validation

- [ ] Minimum 40% sources from official documentation
- [ ] Minimum 30% sources from reputable blogs
- [ ] Minimum 20 references across entire book
- [ ] All claims traceable to real sources
- [ ] Grade 8–10 readability verified
- [ ] Each chapter includes: intro, deep dive, code, diagram, exercises, references

---

## 7. Responsibilities & Roles

| Role                    | Responsibility                                                   |
| ----------------------- | ---------------------------------------------------------------- |
| **Architect**           | Approve specs, make architectural decisions, review final book   |
| **Claude Code (Agent)** | Generate specs, write chapters, create code examples, test build |
| **CI/CD Pipeline**      | Run tests, validate links, build docs, deploy to GitHub Pages    |

---

## 8. Success Metrics

| Metric               | Target          | Verification                           |
| -------------------- | --------------- | -------------------------------------- |
| Total word count     | 10,000–12,000   | Word count report from all `.md` files |
| Chapters             | 8 minimum       | File count in `docs/`                  |
| Code examples        | 2–4 per chapter | Examples run without error             |
| References           | 20 minimum      | Reference count across all chapters    |
| Official doc sources | 40% minimum     | Manual audit of citation URLs          |
| Blog sources         | 30% minimum     | Manual audit of citation sources       |
| Build success        | 100%            | `npm run build` exit code = 0          |
| Deployment success   | 100%            | GitHub Pages live and accessible       |
| Readability grade    | 8–10            | Flesch-Kincaid score                   |
| Plagiarism           | 0%              | Originality report                     |

---

## 9. Governance & Change Control

### Spec Approval

- All chapter specs in `specs/chapters/` must be approved before writing
- Specifications follow the `CHAPTER_SPEC_TEMPLATE.md`
- Any scope change requires architect sign-off

### Version Control

- **Main branch:** Production-ready book (deployed)
- **Dev branch:** Work-in-progress chapters
- **PR reviews:** Mandatory for all content PRs
- **Tag releases:** After each milestone (e.g., v0.1–chapters 1–3 complete)

### Iteration Cycle

1. Write chapter spec (`specs/chapters/XX.spec.md`)
2. Architect reviews & approves
3. Claude Code generates chapter + examples
4. Manual review (typos, accuracy, tone)
5. Merge to dev branch
6. Repeat for all 8 chapters
7. Final integration review
8. Deploy to main + GitHub Pages

---

## 10. References & Resources

- **Docusaurus:** https://docusaurus.io/docs/intro
- **GitHub Pages:** https://pages.github.com
- **Markdown Guide:** https://www.markdownguide.org
- **Mermaid Diagrams:** https://mermaid.js.org
- **Spec-Kit Plus:** Internal framework for specs
- **MIT License:** https://opensource.org/licenses/MIT

---

## Sign-Off

**Constitution Approved:** December 4, 2025  
**Author:** AI Architect (Claude Code)  
**License:** MIT  
**Status:** ACTIVE

---

_This constitution is the single source of truth for the AI/Technical Book project. All development must align with this document._
