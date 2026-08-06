# EVALUATION.md — Scientific Learning Effectiveness Evaluation Spec

> **Objective**: *Prove with measurable evidence whether letmecook improves learning outcomes.*

---

## 📊 Longitudinal Learning Metrics (7 / 30 / 90 Days)

1. **Recall Accuracy Score**: Percentage of active recall attempts evaluated as correct.
2. **Retention Rate $R(t)$**: Retrievability predicted by the FSRS memory engine ($R(t) = (1 + F \cdot t/S)^{-1}$).
3. **Mastery Velocity**: Percentage change in average concept mastery scores over time.
4. **Forgetting Reduction**: Reduction in memory decay rates compared to standard flashcards.
5. **Confidence Calibration Error**: Absolute difference between predicted mastery and actual review recall.

---

## 🧪 Scientific Integrity & Insufficient Data Handling

When telemetry records fall below statistically meaningful sample thresholds ($N < 5$ sessions):
- System displays: `"Insufficient data to draw a statistically meaningful conclusion."`
- Zero metrics are fabricated or estimated.
