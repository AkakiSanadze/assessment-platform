# Test Design Document — Vibe Coding Assessment

## 1. Overview
- **Test ID:** `vibe-coding`
- **Title:** `🎵 Vibe Coding Assessment`
- **Icon:** `🎵`
- **Subtitle:** `20-question self-assessment — AI Reliance, Understanding, Prompt Craft, Quality & Safety`
- **Description:** `What kind of vibe coder are you? Pure vibe? Strategic hybrid? Old guard purist? 4 dimensions, 20 questions.`
- **Target Audience:** Anyone coding with AI assistance (Cursor, Copilot, Claude Code, etc.) who wants to understand their vibe coding style

## 2. Archetypes (Result Types)

| # | Archetype | Label | Short Description |
|---|-----------|-------|-------------------|
| 1 | **Pure Viber** | A | Full send — describe, accept, deploy. Never read the diff. "It compiles? Ship it." |
| 2 | **Guided Viber** | B | Heavy AI use but you scan the output. You vibe, but you steer. |
| 3 | **Hybrid** | C | You know when to vibe and when to code. Strategic. Balanced. Dangerous. |
| 4 | **Reluctant Viber** | D | You use AI, but with suspicion. "Let me check every line… OK fine, that's correct." |
| 5 | **Purist** | F | You write every line. AI is a search engine to you. "Real coders type." |

## 3. Categories (Dimensions)

| ID | Name | Icon | Weight | Description |
|----|------|------|--------|-------------|
| A | AI Reliance | 🤖 | 0.30 | How much you depend on AI to write code vs writing it yourself |
| B | Code Understanding | 🧠 | 0.25 | How much you actually read and understand what AI generates |
| C | Prompt Craft | ✍️ | 0.25 | How well you describe requirements and guide AI behavior |
| D | Quality & Safety | 🛡️ | 0.20 | Testing, reviewing, and validating AI-generated code before shipping |

**Weight validation:** 0.30 + 0.25 + 0.25 + 0.20 = 1.0 ✅

## 4. Question Discrimination Matrix

| Question | Category | Discriminates Between | Why |
|----------|----------|----------------------|-----|
| A1 | A | Purist vs Pure Viber | Describing vs typing is the fundamental divide |
| A2 | A | Hybrid vs Pure Viber | Reaching for AI first separates moderate from heavy users |
| A3 | A | Guided vs Pure Viber | Entire projects without typing shows extreme reliance |
| A4 | A | Reluctant vs Hybrid | "Can't code without AI" shows dependency |
| A5 | A | Guided vs Pure Viber | Trusting AI with architecture separates steerers from full-senders |
| B1 | B | Pure Viber vs Hybrid | Reading every line is the opposite of pure vibe |
| B2 | B | Pure Viber vs Guided | Understanding AI output shows active engagement |
| B3 | B | Guided vs Hybrid | Catching bugs AI missed shows deep understanding |
| B4 | B | Reluctant vs Hybrid | Asking for explanations shows learning mindset |
| B5 | B | Hybrid vs Pure Viber | Spotting hallucinations separates aware users from blind trusters |
| C1 | C | Purist vs Guided | Writing specs shows you think about requirements systematically |
| C2 | C | Hybrid vs Pure Viber | Iterating on prompts vs manually editing shows workflow preference |
| C3 | C | Guided vs Hybrid | Breaking into steps shows structured thinking |
| C4 | C | Reluctant vs Guided | Providing context shows you understand how AI works |
| C5 | C | Hybrid vs Pure Viber | System prompts show advanced AI orchestration |
| D1 | D | Pure Viber vs Hybrid | Running tests on AI code separates reckless from responsible |
| D2 | D | Guided vs Hybrid | Security review shows production thinking |
| D3 | D | Reluctant vs Guided | Version control + diff review is baseline professionalism |
| D4 | D | Hybrid vs Pure Viber | Refactoring AI output shows ownership |
| D5 | D | All levels | Personal AI policy shows mature self-awareness |

**Coverage check:**
- Pure Viber: A1, A2, A3, A4, A5, B1, B2, B5, C2, C5, D1, D4 → 12 questions ✅
- Guided Viber: A3, A5, B2, B3, C1, C3, C4, D2, D3 → 9 questions ✅
- Hybrid: A2, A4, B1, B3, B4, B5, C2, C4, C5, D1, D4, D5 → 12 questions ✅
- Reluctant Viber: A4, B4, C4, D3 → 4 questions ✅
- Purist: A1, C1 → 2 questions (but low scores = Purist by default) ✅

## 5. Questions

### Category A: AI Reliance (Weight: 30%)
| ID | Text | Targets |
|----|------|---------|
| A1 | "I describe what I want in plain English and let AI write 90%+ of the code" | Purist → Pure Viber |
| A2 | "I reach for an AI tool (Cursor, Copilot, Claude Code) before opening a text editor" | Hybrid → Pure Viber |
| A3 | "I have written entire projects without manually typing a single line of code myself" | Guided → Pure Viber |
| A4 | "If all AI tools go offline, I struggle to make progress — my workflow depends on them" | Reluctant → Hybrid |
| A5 | "I trust AI to make architectural decisions — which framework, how to structure files, etc." | Guided → Pure Viber |

### Category B: Code Understanding (Weight: 25%)
| ID | Text | Targets |
|----|------|---------|
| B1 | "I read every line of code AI generates before accepting or committing it" | Pure Viber → Hybrid |
| B2 | "I understand all the code AI writes — I can explain it to someone else confidently" | Pure Viber → Guided |
| B3 | "I catch subtle bugs in AI-generated code that the AI itself missed" | Guided → Hybrid |
| B4 | "When AI generates code I don't understand, I ask it to explain rather than blindly accepting" | Reluctant → Hybrid |
| B5 | "I can spot when AI is hallucinating or generating plausible-looking nonsense confidently" | Hybrid → Pure Viber |

### Category C: Prompt Craft (Weight: 25%)
| ID | Text | Targets |
|----|------|---------|
| C1 | "I write detailed specifications for AI — not just 'make a website' but actual requirements" | Purist → Guided |
| C2 | "When output isn't right, I iterate on my prompt rather than manually editing the generated code" | Hybrid → Pure Viber |
| C3 | "I break complex features into step-by-step prompts instead of one giant request" | Guided → Hybrid |
| C4 | "I provide context — file structure, existing patterns, coding conventions — before asking AI to code" | Reluctant → Guided |
| C5 | "I use system prompts and project-level instructions to guide AI behavior consistently" | Hybrid → Pure Viber |

### Category D: Quality & Safety (Weight: 20%)
| ID | Text | Targets |
|----|------|---------|
| D1 | "I run tests on AI-generated code — I don't deploy based on 'looks good to me'" | Pure Viber → Hybrid |
| D2 | "I review AI-generated code for security vulnerabilities before merging" | Guided → Hybrid |
| D3 | "I keep AI-generated code in version control and review diffs carefully before committing" | Reluctant → Guided |
| D4 | "I refactor AI-generated code to match my project's style and patterns before shipping" | Hybrid → Pure Viber |
| D5 | "I have a personal policy for what AI can and cannot do without human review" | All levels |

### Scale: 1 (Never / Strongly Disagree) → 5 (Always / Strongly Agree)

## 6. Grade Bands

| Min% | Grade | Label | Description | Color |
|------|-------|-------|-------------|-------|
| 85 | A | 🎵 Pure Vibe | "Full send energy. You describe, AI codes, you ship. The diff is a suggestion. You trust the vibe. But watch out — blind trust in AI can lead to garbage code, security holes, and technical debt. Try reading the diff once in a while. Your future self will thank you." | `#8b5cf6` |
| 70 | B | 🧭 Vibe Navigator | "You vibe hard, but you steer. Heavy AI use with active review. You understand what's generated and catch issues. The sweet spot between speed and quality. Push yourself: write more specs upfront, and learn to spot AI hallucinations." | `#3b82f6` |
| 55 | C | ⚖️ Code Diplomat | "You know when to vibe and when to code. Strategic AI use — you reach for AI for boilerplate and exploration, but write critical logic yourself. Balanced and effective. Your next level: deeper prompt craft and systematic AI output review." | `#10b981` |
| 40 | D | 🐢 Old Guard | "You use AI, but with skepticism. Every line gets checked, every suggestion questioned. You're thorough but slow. The tools are better than you think. Try trusting AI for boilerplate and simple tasks — it will save you hours." | `#f59e0b` |
| 0 | F | 🏛️ Purist | "You write every line by hand. AI is just a fancy autocomplete or search engine to you. Respect for the craft, but you're leaving productivity on the table. AI won't replace you — but someone using AI will. Try vibe coding one small feature." | `#ef4444` |

## 7. Category Recommendations

### Category A: AI Reliance (Weight: 30%)
| Max Score | Recommendation |
|-----------|---------------|
| 40 | "You barely use AI for coding. Try starting small: let AI write a function, then review it. You'll be surprised how much time it saves." |
| 70 | "Moderate reliance. Be deliberate about when you use AI vs write code yourself. For critical logic, write it yourself. For boilerplate, let AI handle it." |
| 100 | "Heavy reliance. You've gone all-in. Make sure you have guardrails: review the output, run tests, and understand what AI generates. Blind trust is risky." |

### Category B: Code Understanding (Weight: 25%)
| Max Score | Recommendation |
|-----------|---------------|
| 40 | "Start reading AI output carefully. Ask 'do I understand every line?' If not, have the AI explain it before accepting." |
| 70 | "Good understanding. Level up by catching subtle bugs AI misses — edge cases, off-by-one errors, security issues." |
| 100 | "You deeply understand AI output. Share your review methodology with your team. Practice spotting AI hallucinations." |

### Category C: Prompt Craft (Weight: 25%)
| Max Score | Recommendation |
|-----------|---------------|
| 40 | "Start writing better prompts. Instead of 'build a login page', try: 'build a login form with email/password, validation messages, error states, and loading spinner. Use Tailwind CSS.'" |
| 70 | "Good prompt skills. Level up by using system prompts, providing project context, and breaking complex tasks into step-by-step instructions." |
| 100 | "Prompt craft master. Document your prompt patterns, create reusable system prompts for your team, and share your techniques." |

### Category D: Quality & Safety (Weight: 20%)
| Max Score | Recommendation |
|-----------|---------------|
| 40 | "Start with basics: run your tests, review diffs in version control, and never deploy AI code without human review." |
| 70 | "Good safety habits. Level up by adding security review to your workflow and creating a personal AI usage policy." |
| 100 | "Safety master. Document your AI code quality process, implement CI checks for AI-generated code, and mentor others on safe vibe coding." |

## 8. Validation

### Perfect Score Test
- All questions → 5
- Expected grade: A
- Expected score: 100

### Worst Score Test
- All questions → 1
- Expected grade: F
- Expected score: 0

### Edge Case Test
- Mix of 3s and 4s (average ~3.5)
- Expected grade: C or B
- Verifies middle bands work

## 9. Competitor Analysis
- **Existing tests found:** LinkedIn "Vibe Coding Interview Test" (coding interview, not self-assessment), Wikipedia entry, various tutorials
- **How ours differs:** No existing behavioral self-assessment for vibe coding style/maturity. This is a first-of-its-kind personality test for AI-assisted coding habits.
- **Decision:** Proceed ✅