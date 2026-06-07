# AI Portfolio Copilot

A smart, client-facing career portfolio powered by Claude AI. Anyone can ask questions about your work, skills, and experience and get answers grounded in your real profile data.

## Stack

- **Frontend**: Next.js 15 (App Router) + TypeScript + Tailwind CSS
- **AI**: Claude API (`claude-sonnet-4-20250514`) via `@anthropic-ai/sdk`
- **Data Layer**: `data/profile.json` — single source of truth for all content
- **Deploy**: Vercel (zero config)

## Architecture

```
app/
  page.tsx          → Full portfolio UI (all sections + AI chat widget)
  layout.tsx        → Root layout + metadata
  api/chat/route.ts → AI Q&A endpoint (POST /api/chat)
  globals.css       → Design system (CSS vars, animations, typography)
data/
  profile.json      → ALL your content lives here (edit this)
```

### AI Design

- The system prompt injects the full `profile.json` as context
- Claude is instructed to answer ONLY from that data — no hallucinations
- Unknown questions are handled gracefully ("I don't have info on that")
- Conversation history is passed on each request for multi-turn Q&A

## Setup

```bash
# 1. Clone and install
git clone <your-repo>
cd ai-portfolio
npm install

# 2. Add your API key
cp .env.local.example .env.local
# Edit .env.local → set ANTHROPIC_API_KEY=sk-ant-...

# 3. Fill in your data
# Edit data/profile.json with your real info

# 4. Run locally
npm run dev
# → http://localhost:3000
```

## Deploy to Vercel

```bash
npx vercel
# Add ANTHROPIC_API_KEY in Vercel dashboard → Settings → Environment Variables
```

## Customize

- **Your data**: Edit `data/profile.json` — all sections auto-update
- **Colors**: Edit CSS variables in `app/globals.css` (`:root` block)
- **AI personality**: Edit the `SYSTEM_PROMPT` in `app/api/chat/route.ts`

## Sample Q&A Pairs (for demo/testing)

| Question | Expected answer |
|---|---|
| What tech stack do you use? | Python/TypeScript, ML frameworks, Next.js |
| Tell me about your ML work | Demand forecasting, ensemble models, R² |
| What projects have you built? | Lists projects from profile.json |
| What roles are you open to? | From profile data |
| How can I contact you? | Email + LinkedIn from profile |
| What's your education? | University, degree, grade |
| What are your achievements? | From achievements array |
| Do you know React? | Yes, from skills list |
| What is your GPA? | From education.grade |
| Tell me something not in your profile | Graceful "I don't have that info" |

## Challenges & Decisions

- **Grounding**: Injecting full JSON as system context is simple and reliable for this size. For larger profiles, RAG with embeddings would be better.
- **No DB needed**: Profile as JSON keeps setup frictionless for a personal portfolio.
- **Edge cases**: The system prompt explicitly forbids hallucination and handles unknown questions.

## Future Plans

- [ ] Add RAG pipeline for longer content (blog posts, detailed case studies)
- [ ] Voice input/output
- [ ] Analytics on questions asked
- [ ] CMS integration (Sanity, Contentful)
- [ ] PDF resume generation
