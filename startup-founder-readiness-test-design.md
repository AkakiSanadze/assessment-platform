# Startup Founder Readiness — Test Design Document

## 1. Overview
- **Test ID:** `startup-founder-readiness`
- **Title:** 🚀 Startup Founder Readiness
- **Icon:** 🚀
- **Subtitle:** 20-question test — Risk Tolerance, Vision Clarity, Execution, Loneliness
- **Description:** How ready are you to build a startup? Not about your idea — about your mindset. 4 critical dimensions that predict founder success.
- **Target Audience:** Aspiring and early-stage founders (0-24 months into their journey). Anyone considering leaving their job to start a company.

## 2. Archetypes (Result Types)

5 distinct founder profiles — each with a clear pattern across the 4 categories:

| # | Archetype | Emoji | Profile Pattern | 
|---|-----------|-------|-----------------|
| 1 | **The Visionary** | 🚀 | High Vision, Moderate Risk/Execution, Low Loneliness-Resilience |
| 2 | **The Builder** | 🏗️ | High Execution & Risk, Moderate Vision, Handles solitude OK |
| 3 | **The Operator** | ⚙️ | High Execution & Resilience, Low Vision, Conservative Risk |
| 4 | **The Gambler** | 🎲 | Extreme Risk, Low Vision & Execution, Unaware of Loneliness |
| 5 | **The Resilient Founder** | 💎 | Balanced High across ALL — the "built for this" profile |

## 3. Categories (Dimensions)

| ID | Name | Icon | Weight | Description |
|----|------|------|--------|-------------|
| A | Risk Tolerance | 🎯 | 0.30 | Your relationship with uncertainty — calculated vs reckless vs paralyzed |
| B | Vision Clarity | 🔭 | 0.25 | How clearly you see where you're going and can communicate it |
| C | Execution | ⚡ | 0.25 | Your ability to ship consistently and turn ideas into reality |
| D | Loneliness & Resilience | 🧠 | 0.20 | How well you handle the solo emotional weight of building alone |

**Weights sum:** 0.30 + 0.25 + 0.25 + 0.20 = 1.00 ✅

## 4. Question Discrimination Matrix

| Q | Cat | Discriminates Between | Why |
|---|-----|----------------------|-----|
| A1 | Risk | Operator/Resilient vs Gambler | Systematic downside evaluation vs reckless abandon |
| A2 | Risk | Gambler/Builder vs Operator | Bold action under uncertainty vs analysis paralysis |
| A3 | Risk | Builder/Operator vs Gambler | Clear pivot/shutdown criteria vs blind persistence |
| A4 | Risk | Resilient/Operator vs Gambler/Gambler | Emotion separate from risk vs emotional gambling |
| A5 | Risk | Resilient/Builder vs Operator | Calculated boldness vs excessive caution |
| B1 | Vision | Visionary/Resilient vs Operator/Gambler | Can articulate value prop clearly vs fuzzy |
| B2 | Vision | Visionary/Resilient vs Gambler | Has 12-month direction vs lives day to day |
| B3 | Vision | Visionary/Builder vs Operator | Iterates vision vs sets it once and forgets |
| B4 | Vision | Visionary/Resilient vs Gambler | Focus/NO vs bright shiny objects |
| B5 | Vision | Visionary/Resilient vs Builder/Operator | Deep customer empathy vs superficial |
| C1 | Execution | Builder/Operator vs Visionary/Gambler | Daily priority discipline vs scattered energy |
| C2 | Execution | Builder/Resilient vs Visionary | Breaks goals into steps vs big picture only |
| C3 | Execution | Builder/Gambler vs Operator | Ships "good enough" vs waits for perfect |
| C4 | Execution | Builder/Operator vs Visionary | Data-driven iteration vs intuition-driven |
| C5 | Execution | Operator/Resilient vs Gambler | Consistent cadence vs bursts and crashes |
| D1 | Loneliness | Resilient/Operator vs Visionary/Builder | Has founder support network vs isolated |
| D2 | Loneliness | Resilient/Operator vs Gambler/Builder | Life outside startup vs all-in identity |
| D3 | Loneliness | Resilient vs all others | Fast emotional recovery vs prolonged setback |
| D4 | Loneliness | Operator/Resilient vs Visionary | Solo work comfort vs needs people energy |
| D5 | Loneliness | Resilient/Visionary vs Builder/Gambler | Opens up about struggles vs bottles up |

**Coverage check:** Each archetype has ≥2 discriminating questions ✅

## 5. Questions

### Category A: Risk Tolerance (🎯 — 30%)
ID | Question | 5 = Good For
---|----------|-------------
A1 | Before making a risky business decision, I systematically evaluate the worst-case scenario | Operators, Resilient
A2 | I can move forward confidently with 60-70% of the information I'd ideally want | Gamblers, Builders
A3 | I have clear criteria for when to pivot, shut down, or persevere on a project | Builders, Operators
A4 | I separate emotional conviction from calculated risk when making decisions | Resilient, Operators
A5 | I take bold action when the potential upside justifies the risk, even if failure is possible | Resilient, Builders

### Category B: Vision Clarity (🔭 — 25%)
ID | Question | 5 = Good For
---|----------|-------------
B1 | I can articulate my startup's core value proposition in one clear sentence | Visionaries, Resilient
B2 | I have a clear 12-month vision for where my startup needs to be | Visionaries, Resilient
B3 | I regularly revisit and refine my vision based on what I learn from customers | Visionaries, Builders
B4 | I say "no" to promising opportunities that don't align with my core vision | Visionaries, Resilient
B5 | I understand my target customer's problem deeply enough to explain it better than they can | Visionaries, Resilient

### Category C: Execution (⚡ — 25%)
ID | Question | 5 = Good For
---|----------|-------------
C1 | I complete my most important task of the day before checking email or social media | Builders, Operators
C2 | I break down big goals into weekly, actionable steps with clear owners | Builders, Resilient
C3 | I ship things that are "good enough" rather than waiting for perfection | Builders, Gamblers
C4 | I track key metrics weekly and adjust my actions based on data | Builders, Operators
C5 | I maintain consistent output over weeks — not bursts of intense work followed by crashes | Operators, Resilient

### Category D: Loneliness & Resilience (🧠 — 20%)
ID | Question | 5 = Good For
---|----------|-------------
D1 | I have a support network of fellow founders or mentors I can talk to honestly | Resilient, Operators
D2 | I maintain hobbies, friendships, and routines outside of my startup | Resilient, Operators
D3 | When a major setback happens, I process the emotion and return to work within 48 hours | Resilient
D4 | I can spend long stretches working alone without my mood or motivation declining | Operators, Resilient
D5 | I talk about my struggles with someone I trust rather than bottling them up | Resilient, Visionaries

**Scale:** 1 (Never / Strongly Disagree) → 5 (Always / Strongly Agree) — all questions: 5 = healthy/desirable founder behavior

## 6. Grade Bands

| Min% | Grade | Label | Description | prob | Color |
|------|-------|-------|-------------|------|-------|
| 85 | A | 💎 Resilient Founder | You have the complete founder stack — vision, execution, calculated risk-taking, and emotional resilience. You're built for the startup journey. Founders like you have the highest survival odds. Keep building, and surround yourself with people who challenge you. | Founder: Elite | #10b981 |
| 70 | B | 🏗️ Builder | Strong execution and smart risk-taking. You ship consistently and make things happen. Your weakest area is likely Vision (seeing ahead clearly) or Loneliness (emotional resilience under isolation). Identify it and create a 90-day plan to improve it. | Founder: Strong | #3b82f6 |
| 55 | C | 🚀 Visionary | You see possibilities others miss. Your vision is your superpower — but execution inconsistency or difficulty working alone holds you back. Find a co-founder who loves operations and systems. Together, you're unstoppable. | Founder: Emerging | #f59e0b |
| 40 | D | ⚙️ Operator | Reliable, steady, and disciplined. You run a tight ship — but your risk appetite and vision clarity may limit you to lifestyle businesses or slow growth. Consider acquiring an existing business rather than inventing from scratch. | Founder: Grounded | #ef4444 |
| 0 | F | 🎲 Gambler | You move fast and take big swings. That energy is valuable — but without structure, discipline, and emotional support, the startup game will burn you out. Slow down. Build systems. Join a founder group. Read "The Lean Startup" before your next move. | Founder: High-Risk | #dc2626 |

## 7. Category Recommendations

### Category A: Risk Tolerance (🎯)
| Max Score | Recommendation |
|-----------|---------------|
| 40 | You're overly cautious. Fear of failure keeps you from making necessary moves. Start with small, low-stakes experiments to build your risk muscle. The best founders take risks — they just take smart ones. Try: commit to one bold move this month that has a defined downside you can accept. |
| 70 | You have a healthy relationship with risk — calculated, not reckless. You analyze before acting, but don't get paralyzed. If you feel stuck, ask yourself: "What would I do if I knew I couldn't fail?" Then find the version of that with acceptable downside. |
| 100 | You're comfortable with calculated risk — a founder superpower. Watch out: confidence in risk can become overconfidence. Always run your biggest decisions past a trusted advisor before pulling the trigger. Your edge is analysis + courage — don't lose the analysis part. |

### Category B: Vision Clarity (🔭)
| Max Score | Recommendation |
|-----------|---------------|
| 40 | Your vision is fuzzy. Spend 2 weeks answering one question: "What specific problem am I solving, and for whom exactly?" Write a one-page value proposition. Talk to 10 potential customers. Clarity is a practice, not a gift — it comes from conversation and iteration. |
| 70 | You have direction, but it could be sharper. Try writing your vision in one tweet. If you can't, distill further. Clarity attracts talent, customers, and investors. A sharp vision also helps you say "no" to distractions — which is half the battle. |
| 100 | Your vision is crystal clear. You see the future and can rally people around it. Your risk: over-indexing on vision at the expense of execution. Visions need shipping. Set a quarterly milestone that forces your vision into a real product customers can touch. |

### Category C: Execution (⚡)
| Max Score | Recommendation |
|-----------|---------------|
| 40 | Ideas without execution are hallucinations. Pick ONE metric per week and move it. Ship the smallest possible version of your product this month — not next quarter. Use the "2-week sprint" format: plan, build, ship, review. Repeat. |
| 70 | You execute, but reliability is the gap. "3 steps forward, 1 step back" still works — but only if you keep walking. Build a simple weekly review: Monday = top 3 priorities. Friday = what got done. Consistency beats intensity. |
| 100 | You ship consistently — your biggest strength. Your risk: executing on the wrong things. Every quarter, ask: "Am I building the right thing, or just building?" Vision gives execution meaning. Let your vision guide your weekly priorities, not the other way around. |

### Category D: Loneliness & Resilience (🧠)
| Max Score | Recommendation |
|-----------|---------------|
| 40 | Founder loneliness is a real business risk. 76% of founders report feeling lonely (UCL research), which degrades decision-making. You need a support system NOW — before a crisis hits. Join a founder group, find a mentor, or schedule weekly calls with another founder. Your startup will not survive if you don't. |
| 70 | You have some support, but the long haul requires more. Build 2-3 genuine founder friendships — people who can say "me too" when you share a struggle. A therapist who understands startup life can be a game-changer. Emotional resilience is a muscle; exercise it by talking. |
| 100 | You've cracked the code on founder wellbeing. Your emotional resilience is rare and valuable. Pay it forward — mentor newer founders struggling with isolation. Remember: even the most resilient founders hit walls. Keep your support network warm even when you don't need it. |

## 8. Validation

### Perfect Score Test (all 5s)
- Each category: 5 × 5 = 25 per cat, cat_pct = 25/25 × 100 = 100%
- Total = 0.30×100 + 0.25×100 + 0.25×100 + 0.20×100 = 100
- **Grade: A (85+) ✅ — correct for perfect profile**

### Worst Score Test (all 1s)
- Each category: 5 × 1 = 5 per cat, cat_pct = 5/25 × 100 = 20%
- Total = 0.30×20 + 0.25×20 + 0.25×20 + 0.20×20 = 20
- **Grade: F (<40) ✅ — correct for worst profile**

### Mixed Score Test
- Assume all 3s: each cat_pct = 15/25 × 100 = 60%
- Total = 0.30×60 + 0.25×60 + 0.25×60 + 0.20×60 = 60
- **Grade: C (55-69) ✅ — reasonable middle grade**

### Edge Case — Strong on Execution/Risk, Weak on Vision/Loneliness
- Risk: 4,4,4,4,4 = 20/25 = 80%
- Vision: 2,2,2,3,2 = 11/25 = 44%
- Execution: 5,4,5,4,4 = 22/25 = 88%
- Loneliness: 2,2,2,3,2 = 11/25 = 44%
- Total = 0.30×80 + 0.25×44 + 0.25×88 + 0.20×44 = 24+11+22+8.8 = 65.8
- **Grade: C (55-69) ✅ — Builder profile, vision and resilience drag the score down correctly**

**Validation complete — all scenarios produce expected grades. ✅**
