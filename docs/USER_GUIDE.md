# letmecook — User Guide

## Welcome to letmecook
**letmecook** is your AI-powered Memory Operating System. It automatically transforms passive Markdown notes into active recall items and schedules them according to how your brain retains information.

> **Capture once. Understand forever. Remember effortlessly.**

---

## Quick Start Guide

### 1. Ingesting Obsidian Notes
- **Option A (Obsidian Plugin)**: Install `apps/obsidian-plugin` in your Obsidian vault `.obsidian/plugins/letmecook/`. Enable auto-ingest in settings.
- **Option B (Vault Watcher)**: Run `pnpm --filter @letmecook/worker dev` with `OBSIDIAN_VAULT_PATH=/path/to/your/vault`.
- **Option C (Web Ingestion Simulator)**: Open `http://localhost:3000`, enter your note title and markdown text, and click **Ingest & Extract Active Recall Material**.

### 2. Daily Active Recall Review
1. Navigate to `/review` on the web interface.
2. Read the prompt and type your recall attempt **before** revealing the reference answer.
3. Click **Reveal Answer & Evaluate**. The AI Mentor evaluates your answer against key rubric criteria.
4. Select an FSRS rating (**Again**, **Hard**, **Good**, **Easy**) to schedule your next review date.

### 3. Exploring the Knowledge Graph
1. Open `/graph` on the web interface.
2. View connected concept nodes, prerequisite dependency chains, and semantic similarity links.
3. Click any node to inspect mastery scores and concept metadata.

---

## Technical Stack & Commands

```bash
# Build all packages across monorepo
pnpm build

# Run unit tests
pnpm test

# Launch Next.js web application
pnpm --filter @letmecook/web dev

# Launch NestJS backend service
pnpm --filter @letmecook/api dev
```
