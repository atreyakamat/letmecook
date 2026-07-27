# FSRS-4.5 Spaced Repetition Algorithm Implementation

## Mathematical Basis

**letmecook** uses the **Free Spaced Repetition Scheduler (FSRS v4.5)** as its default algorithm for optimal cognitive retention modeling.

### Retrievability Formula
$$R(d, S) = \left(1 + \frac{d}{9 \cdot S}\right)^{-1}$$

Where:
- $d$ is elapsed time in days since last review
- $S$ is stability (days required for retention to decay to 90%)
- $R$ is retrievability (estimated probability of successful recall)

### Initial Stability & Difficulty
Upon first review with rating $r \in \{1: \text{Again}, 2: \text{Hard}, 3: \text{Good}, 4: \text{Easy}\}$:
$$S_0(r) = w_{r-1}$$
$$D_0(r) = \min\left(\max\left(w_4 - \exp(w_5 \cdot (r - 1)) + 1, 1\right), 10\right)$$

### Interval Calculation
Target retention is defaulted to $R_{\text{target}} = 0.90$:
$$I(S, R_{\text{target}}) = S \cdot 9 \cdot \left(\frac{1}{R_{\text{target}}} - 1\right)$$

---

## FSRS vs SM-2 Comparison

| Metric | FSRS-4.5 | SM-2 |
| :--- | :--- | :--- |
| **Model Type** | DSR (Difficulty, Stability, Retrievability) | Easiness Factor ($EF$) |
| **Lapse Handling** | Post-lapse stability calculation | Reset interval to 1 day |
| **Parameters** | 19 Optimized Weights | Fixed scalar multipliers |
| **Retention Predictability** | High ($\sim 90\%$ retention accuracy) | Low (Over-studying / Under-studying) |
