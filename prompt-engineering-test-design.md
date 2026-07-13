# Test Design Document — AI Prompt Engineering Maturity

## 1. Overview
- **Test ID:** `prompt-engineering`
- **Title:** `🤖 AI Prompt Engineering Maturity`
- **Icon:** `🤖`
- **Subtitle:** `20-question self-assessment — Precision, Context, Iteration, Advanced Techniques`
- **Description:** `How good are you at talking to AI? Not about knowing tools — about how you craft prompts. 4 dimensions, 20 questions.`
- **Target Audience:** Anyone who works with LLMs and wants to honestly assess their prompting maturity

## 2. Archetypes (Result Types)

| # | Archetype | Label | Short Description |
|---|-----------|-------|-------------------|
| 1 | **Novice** | F | Types questions like searching Google — "write code" or "explain X" with no structure |
| 2 | **Template User** | D | Knows basic patterns (role, format) but rigid — copies templates without understanding why |
| 3 | **Practitioner** | C | Crafts prompts deliberately — system prompts, few-shot, persona. Gets consistent results |
| 4 | **Expert** | B | Engineers prompts — constraints, edge cases, chains, evaluation. Production-ready |
| 5 | **Master** | A | Designs prompt systems — teaches others, knows limitations, builds agentic workflows |

## 3. Categories (Dimensions)

| ID | Name | Icon | Weight | Description |
|----|------|------|--------|-------------|
| A | Precision & Clarity | 🎯 | 0.30 | How clearly you express intent, specify format, set boundaries, avoid ambiguity |
| B | Context Management | 📋 | 0.25 | Using system prompts, few-shot examples, persona, managing conversation context |
| C | Iteration & Evaluation | 🔄 | 0.25 | Testing prompts, refining based on output, measuring quality, handling failures |
| D | Advanced Techniques | ⚡ | 0.20 | Chain-of-thought, structured output, constraints, tool/function calling, multi-step |

**Weight validation:** 0.30 + 0.25 + 0.25 + 0.20 = 1.0 ✅

## 4. Question Discrimination Matrix

| Question | Category | Discriminates Between | Why |
|----------|----------|----------------------|-----|
| A1 | A | Novice vs Practitioner | Being specific about output format separates beginners from practitioners |
| A2 | A | Template User vs Expert | Avoiding ambiguity shows you think about edge cases |
| A3 | A | Novice vs Template User | Setting boundaries (do/don't) shows basic structure awareness |
| A4 | A | Practitioner vs Expert | Handling conflicting instructions shows advanced precision |
| A5 | A | Expert vs Master | Designing fail-safes for ambiguity separates experts from masters |
| B1 | B | Novice vs Template User | Using system prompts is the first leap |
| B2 | B | Template User vs Practitioner | Few-shot examples show deliberate prompt crafting |
| B3 | B | Practitioner vs Expert | Persona design shows nuanced context management |
| B4 | B | Template User vs Practitioner | Multiple examples with variety shows sophistication |
| B5 | B | Expert vs Master | Maintaining context across long sessions shows mastery |
| C1 | C | Template User vs Practitioner | Iterating on prompts separates rigid users from adaptive ones |
| C2 | C | Practitioner vs Expert | Having an evaluation method shows engineering mindset |
| C3 | C | Novice vs Template User | Trying alternatives shows you know prompts aren't magic |
| C4 | C | Expert vs Master | Systematic A/B testing shows data-driven approach |
| C5 | C | Practitioner vs Expert | Handling prompt injection/errors shows production readiness |
| D1 | D | Practitioner vs Expert | Chain-of-thought separates practitioners from experts |
| D2 | D | Expert vs Master | Structured output (JSON/schema) shows engineering depth |
| D3 | D | Practitioner vs Expert | Multi-step chains show advanced workflow design |
| D4 | D | Template User vs Practitioner | Using temperature/top-p shows understanding of model parameters |
| D5 | D | Expert vs Master | Building tool-using agents shows architectural thinking |

**Coverage check:**
- Novice: A1, A3, B1, C3 → 4 questions ✅
- Template User: A2, A4, B2, B4, C1, D4 → 6 questions ✅
- Practitioner: A3, B3, C1, C2, C3, C5, D1, D3 → 8 questions ✅
- Expert: A4, B3, B5, C2, C4, C5, D1, D2, D3, D5 → 10 questions ✅
- Master: A5, B5, C4, D2, D5 → 5 questions ✅

## 5. Questions

### Category A: Precision & Clarity (Weight: 30%)
| ID | Text | Targets |
|----|------|---------|
| A1 | "I specify exact output format (JSON, markdown, bullet points) before asking for content" | Novice → Practitioner |
| A2 | "I anticipate how the AI might misunderstand my request and preemptively clarify" | Template User → Expert |
| A3 | "I explicitly state what the AI should do AND what it should NOT do" | Novice → Template User |
| A4 | "When the AI follows instructions incorrectly, I diagnose why and fix the prompt — not repeat it" | Practitioner → Expert |
| A5 | "I design prompts that work correctly even when the input varies wildly — not just happy path" | Expert → Master |

### Category B: Context Management (Weight: 25%)
| ID | Text | Targets |
|----|------|---------|
| B1 | "I use system prompts to set the AI's role, tone, and constraints before the first user message" | Novice → Template User |
| B2 | "I provide 2-3 examples (few-shot) when I need consistent output format" | Template User → Practitioner |
| B3 | "I design personas carefully — 'you are a senior engineer' vs specific traits relevant to the task" | Practitioner → Expert |
| B4 | "I vary the examples in few-shot prompts to cover different edge cases, not just identical patterns" | Template User → Practitioner |
| B5 | "I manage context window — trimming irrelevant history, summarizing prior turns, avoiding token waste" | Expert → Master |

### Category C: Iteration & Evaluation (Weight: 25%)
| ID | Text | Targets |
|----|------|---------|
| C1 | "When a prompt fails, I change the prompt — not the model or luck" | Template User → Practitioner |
| C2 | "I have a standard way to evaluate prompt quality — I can tell when a prompt is 'good enough'" | Practitioner → Expert |
| C3 | "If the first response is wrong, I try a different approach — not repeat the same prompt louder" | Novice → Template User |
| C4 | "I run A/B tests on my prompts — compare two versions systematically, not just feeling" | Expert → Master |
| C5 | "I test prompts with adversarial inputs — empty strings, conflicting instructions, injection attempts" | Practitioner → Expert |

### Category D: Advanced Techniques (Weight: 20%)
| ID | Text | Targets |
|----|------|---------|
| D1 | "I use chain-of-thought prompting for reasoning tasks — 'let's think step by step' or similar" | Practitioner → Expert |
| D2 | "I use structured output schemas (JSON mode, function calling) instead of asking for 'raw text'" | Expert → Master |
| D3 | "I break complex tasks into multi-step chains — first plan, then execute, then review" | Practitioner → Expert |
| D4 | "I adjust temperature, top-p, and max tokens based on the task — creative vs factual" | Template User → Practitioner |
| D5 | "I build prompts that call external tools (calculators, search, code execution) autonomously" | Expert → Master |

### Scale: 1 (Never / Strongly Disagree) → 5 (Always / Strongly Agree)

## 6. Grade Bands

| Min% | Grade | Label | Description | Color |
|------|-------|-------|-------------|-------|
| 85 | A | 🤖 Prompt Architect | "You don't just write prompts — you design prompt systems. You think in constraints, evaluation, edge cases, and agentic workflows. Your prompts are production-ready. Share your knowledge — write guides, create templates, mentor others." | `#10b981` |
| 70 | B | 🛠️ Prompt Engineer | "Solid engineering approach. You use structure, context, iteration, and advanced techniques deliberately. The gap between you and an Architect is system-level thinking — designing for reuse, evaluation, and autonomy. Push yourself to think beyond single prompts." | `#3b82f6` |
| 55 | C | ✍️ Prompt Practitioner | "You craft prompts deliberately — system prompts, few-shot, persona. But iteration and advanced techniques are areas to grow. Focus on: testing systematically, using chain-of-thought, and handling failure gracefully." | `#f59e0b` |
| 40 | D | 📋 Template User | "You know basic patterns (role, format) but rely on templates without understanding why they work. Growth path: learn why templates work, experiment with variations, and start iterating based on output analysis." | `#ef4444` |
| 0 | F | 🌱 Prompt Novice | "You prompt like you search Google — short, unstructured, hoping for the best. The good news: basic structure (role, format, examples) improves output 10x immediately. Start with system prompts." | `#dc2626` |

## 7. Category Recommendations

### Category A: Precision & Clarity (Weight: 30%)
| Max Score | Recommendation |
|-----------|---------------|
| 40 | "Start being specific. Replace 'write code' with 'write a Python function that... returns JSON with fields X, Y, Z'. Be explicit about format, length, and what to avoid." |
| 70 | "Good precision. Level up by preemptively clarifying ambiguous terms, and designing prompts that handle varying input without breaking." |
| 100 | "Precision master. Consider writing prompt style guides for your team, or creating reusable prompt templates with explicit boundary conditions." |

### Category B: Context Management (Weight: 25%)
| Max Score | Recommendation |
|-----------|---------------|
| 40 | "Start using system prompts. Set role, tone, and constraints before the first message. Then add 1-2 examples for consistent output format." |
| 70 | "Good context management. Level up by varying few-shot examples to cover edge cases, and managing context window proactively in long sessions." |
| 100 | "Context master. Share your system prompt patterns, create reusable persona templates, and document context management strategies for your team." |

### Category C: Iteration & Evaluation (Weight: 25%)
| Max Score | Recommendation |
|-----------|---------------|
| 40 | "When a prompt fails, change your approach — not the model or your luck. Learn to analyze why the output is wrong and adjust systematically." |
| 70 | "Good iteration habits. Level up by creating a standard evaluation rubric for your prompts, and running A/B tests instead of guessing." |
| 100 | "Evaluation expert. Build a prompt testing framework for your team, document failure modes, and share your A/B testing methodology." |

### Category D: Advanced Techniques (Weight: 20%)
| Max Score | Recommendation |
|-----------|---------------|
| 40 | "Start with chain-of-thought for reasoning tasks. Then learn about temperature/parameters, and how they affect different task types." |
| 70 | "Good technique range. Level up by mastering structured output (JSON mode, function calling) and multi-step prompt chains." |
| 100 | "Advanced technique master. Build agentic workflows, explore tool-use patterns, and share your architectural patterns with the community." |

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
- **Existing tests found:** Medium "Practical Rubric for GPT-4.1 Prompt Design", Promptfoo LLM Rubric, various prompt engineering best practices checklists
- **How ours differs:** All existing resources are about **evaluating prompts** (rubrics for output quality). Ours is a **behavioral self-assessment** measuring the prompter's own maturity. No direct competitor.
- **Decision:** Proceed ✅