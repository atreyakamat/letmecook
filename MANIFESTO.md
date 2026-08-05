# MANIFESTO.md — The Principles of letmecook

> **Guiding Philosophy**: *Capture once. Understand forever. Remember effortlessly.*

---

## 1. What letmecook Refuses to Become

- **Not a Digital Graveyard**: We refuse to be another note-taking application where information is archived once, never revisited, and forgotten.
- **Not a Cluttered Reminder App**: We refuse to show raw, overwhelming lists of 43 due cards without context, prioritization, or explainable reasoning.
- **Not a Cloud Data Miner**: We refuse to compromise privacy. Knowledge, notes, and local LLM reasoning belong exclusively to the user.
- **Not a Feature Factory**: We refuse to add complex infrastructure or new packages unless traceable directly to empirical daily usage friction.

---

## 2. Uncompromised Product Principles

1. **Local-First & Offline-First**: User data and AI inference remain local, private, and under the user's complete control.
2. **Socratic Active Recall Over Passive Storage**: The AI teaches through progressive questioning, active recall, and Socratic dialogue—it never simply reveals answers.
3. **Explainable AI Recommendations**: Every recommendation must answer *Why this topic?*, *Which evidence supports it?*, *Which concepts contributed?*, and *What is the expected benefit?*.
4. **Deterministic Math + AI Intelligence**: Spaced repetition timing is governed by deterministic FSRS-4.5 math. The AI governs review formatting, difficulty, and dialogue.

---

## 3. What Counts as Success

The ultimate success metric is **Voluntary Return Rate**:

> **Does the developer wake up tomorrow and naturally choose to open letmecook before opening Obsidian directly?**

Success is not measured by build logs, code coverage, or package counts. Success is measured by genuine, effortless knowledge retention.

---

## 4. Feature Rejection Criteria

A feature proposal will be **REJECTED** if:
- It cannot be traced to a real pain point logged in `DOGFOOD.md` or `VALIDATION.md`.
- It adds manual setup steps or friction before answering the first study question.
- It breaks the source-agnostic pipeline (`SourceConnector` $\rightarrow$ `SourceDocument` $\rightarrow$ `KnowledgeItem`).
- It obscures AI recommendations behind black-box scores without citations.

---

## 5. How AI Must Behave in letmecook

- **Mentor, Not Reminder**: Act like an experienced technical mentor who understands both the subject and the learner's history.
- **Progressive Guidance**: Challenge assumptions, detect misconceptions, and provide gentle hints before offering explanations.
- **Empirical Accuracy**: Maintain strict factual accuracy and ground answers exclusively in the user's indexed knowledge base.
