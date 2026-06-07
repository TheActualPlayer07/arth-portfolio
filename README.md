# Arth Gada — AI Portfolio Copilot

A smart, client-facing career portfolio powered by Claude AI. Ask anything about my work, skills, and experience and get answers grounded in my real profile data — no hallucinations.

**Live:** [ai-portfolio-xyz.vercel.app](https://ai-portfolio-xyz.vercel.app) ← replace with your Vercel URL  
**Repo:** [github.com/TheActualPlayer07/arth-portfolio](https://github.com/TheActualPlayer07/arth-portfolio)

---

## Stack

| Layer | Tech |
|---|---|
| Frontend | Next.js 15 (App Router) + TypeScript + Tailwind CSS |
| AI | Claude API (`claude-sonnet-4-20250514`) via `@anthropic-ai/sdk` |
| Data | `data/profile.json` — single source of truth |
| Deploy | Vercel |

---

## Architecture

```
arth-portfolio/
├── app/
│   ├── page.tsx              # Full portfolio UI (all sections + AI chat widget)
│   ├── layout.tsx            # Root layout + metadata
│   ├── globals.css           # Design system (CSS vars, animations, typography)
│   └── api/chat/route.ts     # AI Q&A endpoint (POST /api/chat)
├── data/
│   └── profile.json          # All content lives here
└── .env.local                # ANTHROPIC_API_KEY (not committed)
```

### AI Design

- The system prompt injects the full `profile.json` as context on every request
- Claude is instructed to answer **only** from that data — no hallucinations
- Unknown questions are handled gracefully
- Full conversation history is passed on each request for multi-turn Q&A

---

## Setup

```bash
# 1. Clone and install
git clone https://github.com/TheActualPlayer07/arth-portfolio.git
cd arth-portfolio
npm install

# 2. Add API key
echo "ANTHROPIC_API_KEY=sk-ant-..." > .env.local

# 3. Run locally
npm run dev
# → http://localhost:3000
```

## Deploy to Vercel

```bash
npx vercel
# Add ANTHROPIC_API_KEY in Vercel → Settings → Environment Variables
```

---

## Sample Q&A (for testing)

| Question | What it tests |
|---|---|
| What is Arth currently studying? | Basic profile retrieval |
| Tell me about the NXP AIM project | Project detail accuracy |
| What robotics stack does Arth use? | Skills grounding |
| What hardware skills does Arth have? | Cross-section retrieval |
| What is Team Anant? | Experience context |
| How can I contact Arth? | Contact grounding |
| What is Arth's CGPA? | Education data |
| Does Arth know ROS2? | Skill lookup |
| What did Arth score in Class XII? | Academic history |
| Tell me something not in the profile | Edge case / graceful fallback |

---

## Challenges & Decisions

- **Grounding over RAG**: For a single-person portfolio, injecting the full JSON as system context is simpler and more reliable than a vector DB. For larger content (blog posts, case studies), RAG would be the next step.
- **JSON as data layer**: Keeps setup frictionless — no DB, no CMS, one file to edit.
- **Edge cases**: System prompt explicitly forbids fabrication; Claude gracefully says "I don't have that info" for out-of-scope questions.

## Future Plans

- [ ] RAG pipeline for longer content (blog posts, project writeups)
- [ ] Voice input/output
- [ ] Analytics on questions asked by visitors
- [ ] PDF resume generation on demand
