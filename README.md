# letmecook — Personal AI Memory Operating System

> **Capture once. Understand forever. Remember effortlessly.**

Transform passive notes from Obsidian, PDFs, and GitHub into an active, long-term knowledge system powered by Socratic AI tutoring, FSRS-4.5 scheduling, and local LLMs.

---

## 🚀 Quick Start — Start Using letmecook Now

### 1. Prerequisites
- **Node.js** v18+ & **pnpm** installed.
- **Ollama** installed locally (optional for offline LLM execution, fallback mode enabled).

### 2. Start the Backend API & Web Application
Open two terminal windows in the project directory:

```bash
# Terminal 1: Backend API Server (Port 3005)
cd services/api
pnpm dev
```

```bash
# Terminal 2: Web Application (Port 3002)
cd apps/web
pnpm dev
```

### 3. Open the Daily Driver Dashboard
Navigate to **`http://localhost:3002`** in your browser.

---

## 💡 How to Use letmecook Daily

### 1. Connect Your Obsidian Vault (Zero-Config)
On first launch, letmecook auto-detects your local Obsidian vault (or sample vault). Click **`Start Zero-Config Indexing`**. It will automatically:
- Parse all Markdown files, tags, and `[[wikilinks]]`.
- Evaluate Learning Value ($0 - 100$) to filter out scratchpads.
- Calculate initial FSRS stability $S$ and difficulty $D$.
- Build the Knowledge Graph and detect prerequisite gaps.

### 2. Daily Active Recall (~15 mins)
- Open **`http://localhost:3002`** every morning.
- Look at **Today's Brain**: Shows cards due, retention score, and daily streak.
- Click **`Start 1-Click Guided Session →`**.

### 3. Socratic AI Tutor & Feynman Mode (`/socratic`)
- Navigate to **`http://localhost:3002/socratic`**.
- Select your preferred Tutor Persona (*Senior Systems Engineer*, *Patient Teacher*, *Rigor Exam Coach*, etc.).
- Answer open-ended questions in your own words. The AI will provide progressive hints, detect conceptual misconceptions, and confirm mastery.

### 4. Personal Brain Dashboard (`/brain`)
- Navigate to **`http://localhost:3002/brain`**.
- View your living knowledge map divided into **Mastered**, **Improving**, and **Needs Focus** tiers.
- Track monthly retention reports and qualitative progress insights.

### 5. Chat with Your Knowledge (`/coach`)
- Navigate to **`http://localhost:3002/coach`**.
- Ask questions grounded strictly in your indexed notes (e.g. *"What do I know about Raft consensus?"*, *"Summarize Docker networking"*).

---

## 📝 Personal Usage Feedback Log

Log daily friction points, magical moments, and feature wishlists directly in [DOGFOOD.md](file:///c:/Projects/letmecook/DOGFOOD.md).
