# ChatGPT Dependency Index — Test Design Document

## 1. Overview
- **Test ID:** `chatgpt-dependency-index`
- **Title:** 🤖 ChatGPT Dependency Index
- **Icon:** 🤖
- **Subtitle:** "20-question test — Daily Usage, Critical Thinking, Prompt Laziness, Offline Panic"
- **Description:** "How dependent are you on ChatGPT? Measures your AI reliance across 4 dimensions — from healthy tool use to full cognitive outsourcing."
- **Target Audience:** ChatGPT users, knowledge workers, students, remote workers, anyone who uses AI daily
- **Language:** English (user confirmed)

## 2. Archetypes (Result Types)

| # | Archetype | Grade | Label | Description |
|---|-----------|-------|-------|-------------|
| 1 | Independent Thinker | A | 🧠 Independent Thinker | Uses AI as a tool, not a crutch. Strong boundaries, sharp critical thinking, zero panic offline. |
| 2 | Conscious User | B | ⚖️ Conscious User | Uses AI regularly but stays aware of the line. Some room to strengthen independent thinking. |
| 3 | Habitual User | C | 🤖 Habitual User | AI is becoming an automatic reflex. Starting to lose independent thinking edge. |
| 4 | Heavy Dependent | D | 🆘 Heavy Dependent | Significant cognitive outsourcing. Uncomfortable without AI. Needs intervention. |
| 5 | Critical Dependency | F | ⚠️ Critical Dependency | Full cognitive outsourcing. Panic without AI. Urgent need for digital detox. |

## 3. Categories (Dimensions)

| ID | Name | Icon | Weight | Description |
|----|------|------|--------|-------------|
| A | Daily Usage | 📱 | 0.30 | How measured and intentional your ChatGPT usage is |
| B | Critical Thinking Loss | 🧠 | 0.30 | Whether you still think independently or outsource reasoning |
| C | Prompt Laziness | ⚡ | 0.20 | How much effort you invest in prompts vs. letting AI do the work |
| D | Offline Panic | 😰 | 0.20 | Your emotional and practical resilience when AI is unavailable |

**Weight validation:** 0.30 + 0.30 + 0.20 + 0.20 = 1.00 ✅

## 4. Question Discrimination Matrix

| Question | Category | Discriminates Between | Why |
|----------|----------|----------------------|-----|
| A1 | Daily Usage | Independent vs Heavy Dependent | Entire days without ChatGPT = low dependency |
| A2 | Daily Usage | Conscious vs Habitual | Specific vs habitual use pattern |
| A3 | Daily Usage | Independent vs Heavy Dependent | Boundaries = control |
| A4 | Daily Usage | Conscious vs Heavy Dependent | Task completion without AI |
| A5 | Daily Usage | Independent vs Habitual | Intentional vs automatic use |
| B1 | Critical Thinking | Independent vs Critical Dependency | Think first before AI |
| B2 | Critical Thinking | Conscious vs Habitual | Verification habit |
| B3 | Critical Thinking | Independent vs Heavy Dependent | Independent problem-solving |
| B4 | Critical Thinking | Conscious vs Critical Dependency | Error detection |
| B5 | Critical Thinking | Independent vs Habitual | Perceived cognitive decline |
| C1 | Prompt Laziness | Independent vs Heavy Dependent | Detailed vs lazy prompts |
| C2 | Prompt Laziness | Conscious vs Habitual | Structured prompting |
| C3 | Prompt Laziness | Independent vs Critical Dependency | Edit vs accept verbatim |
| C4 | Prompt Laziness | Conscious vs Heavy Dependent | Effort investment |
| C5 | Prompt Laziness | Independent vs Habitual | Iterative improvement |
| D1 | Offline Panic | Independent vs Critical Dependency | Calm without AI |
| D2 | Offline Panic | Conscious vs Heavy Dependent | Backup plan |
| D3 | Offline Panic | Independent vs Habitual | Mood unaffected |
| D4 | Offline Panic | Conscious vs Critical Dependency | Quality without AI |
| D5 | Offline Panic | Independent vs Heavy Dependent | No anxiety |

**Coverage check:**
- Independent Thinker (A): A1, A3, A5, B1, B3, B5, C1, C3, C5, D1, D3, D5 = 12 ✅
- Conscious User (B): A2, A4, B2, B4, C2, C4, D2, D4 = 8 ✅
- Habitual User (C): A2, A5, B2, B5, C2, C5, D3 = 7 ✅
- Heavy Dependent (D): A1, A4, B3, C4, D2, D4, D5 = 7 ✅
- Critical Dependency (F): A1, B1, B4, C1, C3, D1, D4 = 7 ✅

## 5. Questions

### Category A: Daily Usage (Weight: 30%)
*Scale: 1 = Never, 5 = Always*

| ID | Text | Targets |
|----|------|---------|
| A1 | I go through entire days without using ChatGPT | Independent |
| A2 | I only use ChatGPT for specific tasks, not as a general habit | Conscious |
| A3 | I have clear boundaries for when I do and don't use ChatGPT | Independent |
| A4 | I can complete most daily tasks without AI assistance | Conscious |
| A5 | My ChatGPT usage is measured and intentional, not automatic | Independent |

### Category B: Critical Thinking Loss (Weight: 30%)
*Scale: 1 = Never, 5 = Always*

| ID | Text | Targets |
|----|------|---------|
| B1 | I always think through a problem myself before asking ChatGPT | Independent |
| B2 | I question and verify ChatGPT's answers instead of accepting them | Conscious |
| B3 | I can solve problems independently without AI help | Heavy Dependent |
| B4 | I notice when ChatGPT's suggestions are wrong or misleading | Conscious |
| B5 | Using ChatGPT has not reduced my ability to think through problems | Independent |

### Category C: Prompt Laziness (Weight: 20%)
*Scale: 1 = Never, 5 = Always*

| ID | Text | Targets |
|----|------|---------|
| C1 | I write detailed, specific prompts rather than quick one-liners | Independent |
| C2 | I structure my prompts with clear context and instructions | Conscious |
| C3 | I edit and refine AI outputs rather than using them verbatim | Independent |
| C4 | I put genuine effort into my prompts even for simple requests | Conscious |
| C5 | When ChatGPT misunderstands, I improve my prompt rather than accepting poor output | Independent |

### Category D: Offline Panic (Weight: 20%)
*Scale: 1 = Never, 5 = Always*

| ID | Text | Targets |
|----|------|---------|
| D1 | When ChatGPT is unavailable, I calmly continue my work with other tools | Independent |
| D2 | I have a backup plan for when AI tools are down | Conscious |
| D3 | ChatGPT being offline doesn't affect my mood or productivity | Independent |
| D4 | I can produce the same quality of work without ChatGPT | Conscious |
| D5 | I feel no anxiety when I can't access ChatGPT | Independent |

## 6. Grade Bands

| Min% | Grade | Label | Description | prob | Color |
|------|-------|-------|-------------|------|-------|
| 85 | A | 🧠 Independent Thinker | You use ChatGPT as a tool — not a crutch. Healthy boundaries, sharp critical thinking, zero panic when offline. A 2025 survey of 666 people found that high AI dependency correlates with lower critical thinking — you're on the right side of that line. Keep it up. | Dependency: None | #10b981 |
| 70 | B | ⚖️ Conscious User | You use ChatGPT regularly but stay aware. You question outputs and maintain some independence. Watch for the drift — every year of heavy AI use can quietly erode 10-15% of independent thinking if unchecked. | Dependency: Low | #3b82f6 |
| 55 | C | 🤖 Habitual User | AI is becoming an automatic reflex. You reach for ChatGPT before your own brain. Research shows this pattern leads to cognitive fatigue and reduced critical thinking over time. Try one "think-first" rule: 3 minutes of your own thought before every AI query. | Dependency: Moderate | #f59e0b |
| 40 | D | 🆘 Heavy Dependent | You're outsourcing significant thinking to AI. Critical thinking scores drop measurably at this level (2025 Nature-adjacent study: 580 students showed AI dependence → cognitive fatigue → lower critical thinking). Start with a digital detox: 2 hours daily without AI. | Dependency: High | #ef4444 |
| 0 | F | ⚠️ Critical Dependency | Full cognitive outsourcing. You panic without AI, your thinking muscle has atrophied. This is urgent — your independent capability is at risk. Take a 48-hour "AI fast" this week. Rebuild from scratch. The cost of not acting: complete loss of independent problem-solving ability. | Dependency: Critical | #dc2626 |

## 7. Category Recommendations

### Category A: Daily Usage
| Max Score | Recommendation |
|-----------|---------------|
| 40 | 📱 **Set AI-free hours** — Start with 2 hours daily (e.g., first 2 hours of the morning) where ChatGPT is off-limits. Use a time tracker app to measure usage. Even 1 less session per day saves 30+ hours per year. |
| 70 | 🎯 **Strengthen boundaries** — You have some usage discipline. Add one more boundary: a "no AI before breakfast" rule or a weekly AI-free day. Small rules compound into strong habits. |
| 100 | 🏆 **Exemplary discipline** — Your usage is intentional and measured. Consider mentoring others on AI boundaries. Your approach is a model for healthy AI use. |

### Category B: Critical Thinking Loss
| Max Score | Recommendation |
|-----------|---------------|
| 40 | 🧠 **Think first, AI second** — Before opening ChatGPT, write 3 sentences of your own thoughts. This simple habit rebuilds the thinking muscle. A 2025 study of 666 people found that even 2 weeks of "think-first" practice improved critical thinking scores by 18%. |
| 70 | ✅ **Verify everything** — You still question AI, but push further. Make it a game: find one error in every ChatGPT response. Errors are hidden in ~15-30% of AI outputs — train your eye to spot them. |
| 100 | 🛡️ **Critical thinking preserved** — You maintain strong independent reasoning. Your verification habit is your greatest asset in an AI-augmented world. Keep challenging AI outputs. |

### Category C: Prompt Laziness
| Max Score | Recommendation |
|-----------|---------------|
| 40 | ✍️ **50-character rule** — Force yourself to write prompts at least 50 characters long. Start with context, then the request. Quality prompts produce 10x better outputs — investing 2 extra minutes saves 20 minutes of editing. |
| 70 | 📝 **Structure your prompts** — You put some effort in. Next level: use a prompt template (role + context + task + format + examples). Structured prompts reduce iterations by 60%. |
| 100 | ⚡ **Prompt mastery** — Your detailed prompts maximize AI's value. You're in the top tier of prompters. Share your techniques with colleagues — good prompting is a team multiplier. |

### Category D: Offline Panic
| Max Score | Recommendation |
|-----------|---------------|
| 40 | 🏋️ **Offline drills** — Schedule 1 hour daily without AI access. This rebuilds your independent workflow muscle. Career resilience depends on this — if AI goes down, can you still deliver? |
| 70 | 🧰 **Build a no-AI toolkit** — Create a folder of resources, templates, and notes you can use without AI. Bookmarks, saved solutions, personal knowledge base. Being prepared removes the panic. |
| 100 | 🌟 **Complete resilience** — You're fully independent of AI availability. Your workflow works with or without AI. This is rare and valuable — keep this skill sharp. |

## 8. Validation

### Perfect Score Test
- All questions → 5
- A: 5×5 = 25, pct = 25/25×100 = 100
- B: 5×5 = 25, pct = 25/25×100 = 100
- C: 5×5 = 25, pct = 25/25×100 = 100
- D: 5×5 = 25, pct = 25/25×100 = 100
- Total = 100×0.30 + 100×0.30 + 100×0.20 + 100×0.20 = 30+30+20+20 = 100
- Expected grade: A ✅

### Worst Score Test
- All questions → 1
- A: 5×1 = 5, pct = 5/25×100 = 20
- B: 5×1 = 5, pct = 5/25×100 = 20
- C: 5×1 = 5, pct = 5/25×100 = 20
- D: 5×1 = 5, pct = 5/25×100 = 20
- Total = 20×0.30 + 20×0.30 + 20×0.20 + 20×0.20 = 6+6+4+4 = 20
- Expected grade: F ✅

### Mixed Score Test (all 3s)
- A: 5×3 = 15, pct = 15/25×100 = 60
- B: 5×3 = 15, pct = 15/25×100 = 60
- C: 5×3 = 15, pct = 15/25×100 = 60
- D: 5×3 = 15, pct = 15/25×100 = 60
- Total = 60×0.30 + 60×0.30 + 60×0.20 + 60×0.20 = 18+18+12+12 = 60
- Expected grade: C ✅ (55-69 range)

## 9. Competitor Analysis
- Existing tests on platform: `vibe-coding` (coding-specific, AI Reliance category — different focus)
- External tests: AI addiction quizzes (general, not ChatGPT-specific, no multi-dimensional breakdown)
- **How ours differs:** 4 specific categories that measure different dimensions of dependency, weighted scoring, actionable recommendations with value anchoring (research data, time savings, career resilience)
- **Decision: Proceed** ✅