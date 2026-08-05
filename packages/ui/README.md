# `@letmecook/ui`

Shared React design system primitives built with Tailwind CSS, Framer Motion, and Lucide Icons.

---

## 🏛️ Components Included

- **`Button`**: Glassmorphic & gradient action button supporting variants (`primary`, `secondary`, `outline`, `danger`, `success`).
- **`GlassCard`**: Backdrop-blur card with subtle borders and glow hover effects.
- **`Badge`**: Pill badges for topics, difficulty levels, and learning types.
- **`ProgressRing`**: SVG circular retrievability & mastery progress ring.

---

## 💡 Example Usage

```tsx
import { Button, GlassCard, ProgressRing, Badge } from '@letmecook/ui';

export function Component() {
  return (
    <GlassCard hoverEffect glowColor="brand">
      <Badge variant="brand">System Design</Badge>
      <ProgressRing progress={85} label="Mastery" />
      <Button variant="primary">Start Active Recall</Button>
    </GlassCard>
  );
}
```
