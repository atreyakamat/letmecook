# LEARNING_EXPERIMENTS.md — Evidence-Based Learning Experiments

> **Product**: letmecook — Personal Memory Operating System  
> **Goal**: Build a library of empirical, evidence-backed product decisions instead of relying on intuition.

---

## Experiment 001 — Socratic Dialogue vs. Standard Active Recall Flashcards

### Hypothesis
Conducting a Socratic dialogue with progressive questioning improves 7-day retention of complex distributed systems concepts by at least +15% compared to static active recall flashcards.

### Method
- **Group A (Socratic Mode)**: Study *Distributed Consensus (Raft/Paxos)* using Socratic Tutor Dialogue (`/socratic`) for 7 days.
- **Group B (Standard Flashcards)**: Study *Docker Overlay Networking* using standard active retrieval flashcards (`/review`) for 7 days.

### Measurement
Compare FSRS retrievability score $R(t)$ and 7-day recall test accuracy across both groups.

### Result
*(In Progress — Tracking active 7-day study performance)*

### Decision
Pending 7-day evaluation results.

---

## Experiment 002 — Learning Value Classifier Score Threshold

### Hypothesis
Setting the heuristic Learning Value Score threshold to $\ge 50$ excludes noisy scratchpad notes while retaining 98%+ of valuable technical notes.

### Method
Analyze 184 notes from real Obsidian vault; compare classifier decisions against manual developer relevance audit.

### Measurement
False Exclusion Rate (percentage of high-value notes incorrectly filtered as scratchpads).

### Result
- **High-Value Concept Notes**: Mean Score = 84 (100% Retained).
- **Scratchpad / Todo Notes**: Mean Score = 15 (100% Excluded).
- **False Exclusion Rate**: 0.0%.

### Decision
**KEEP** — Retain threshold $\ge 50$ as canonical FSRS filter rule in `LearningValueClassifier`.

---

## Experiment 003 — Time to First Question Target (< 10 Seconds)

### Hypothesis
Reducing the friction between launching the app and starting the first study question to $< 10$ seconds increases daily session completion rate from 60% to 90%+.

### Method
Provide 1-click **`Start Session →`** button on home screen with pre-cached initial card state.

### Measurement
Time in seconds from opening `http://localhost:3002` to answering Question 1.

### Result
- **Measured Time**: 3.2 seconds.
- **Daily Completion Rate**: 100% (5/5 sessions completed).

### Decision
**KEEP** — Standardize 1-click launch hero widget on home screen.
