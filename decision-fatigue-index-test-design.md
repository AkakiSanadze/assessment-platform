# Decision Fatigue Index — Test Design Document

## 1. Overview
- **Test ID:** `decision-fatigue-index`
- **Title:** 🧠 Decision Fatigue Index
- **Icon:** `🧠`
- **Subtitle:** 4 categories · 20 questions — Daily Load, Simplification, Delegation, Regret
- **Description:** Measure how depleted your decision-making capacity really is. Based on Baumeister's ego depletion research and modern cognitive load theory.
- **Target Audience:** Professionals, executives, entrepreneurs, and anyone who makes many decisions daily — practical advice for preserving mental energy.

## 2. Archetypes (Grade Bands)

| Grade | Min% | Label | Short Label (prob) | Description |
|-------|------|-------|--------------------|-------------|
| A | 85 | 🟢 Strategic Decider | Strategic | Exceptional decision management. You conserve energy for what matters, delegate effectively, and rarely second-guess yourself. |
| B | 70 | 🔵 Balanced Decider | Balanced | Good overall, but some areas need attention. Small improvements in simplification or delegation could yield big gains. |
| C | 55 | 🟡 Fatigued Decider | Fatigued | Decision fatigue is noticeable — you make worse choices later in the day. Time to build systems and routines. |
| D | 40 | 🟠 Depleted Decider | Depleted | Frequently impulsive or regrettable decisions. Your cognitive reserves are running low — prioritize recovery. |
| F | 0 | 🔴 Crisis Zone | Crisis | Critical level. Decision fatigue is draining your life quality. Immediate changes to routines, delegation, and rest are essential. |

## 3. Categories (Dimensions)

| ID | Name | Icon | Weight | Description |
|----|------|------|--------|-------------|
| A | Daily Load | 🎯 | 0.30 | Volume of decisions you face daily and how overwhelmed you feel |
| B | Simplification | ⚡ | 0.25 | How well you reduce decision overhead through routines, automation, and habits |
| C | Delegation | 🤝 | 0.25 | How well you offload decisions to others |
| D | Regret | 🛡️ | 0.20 | How much you second-guess or regret past decisions (high = healthy) |

**Weight validation:** 0.30 + 0.25 + 0.25 + 0.20 = 1.0 ✅

## 4. Question Discrimination Matrix

| Question | Category | Discriminates | Why |
|----------|----------|---------------|-----|
| A1 | Daily Load | Strategic vs Crisis | High scorers reserve energy, low scorers are drained |
| A2 | Daily Load | Balanced vs Fatigued | Surprise decisions derail low scorers |
| A3 | Daily Load | Strategic vs Balanced | Timing decisions is a high-skill behavior |
| A4 | Daily Load | Fatigued vs Depleted | Feeling in control vs overwhelmed |
| A5 | Daily Load | Balanced vs Fatigued | Post-heavy-day clarity |
| B1 | Simplification | Strategic vs all | Routines are foundational |
| B2 | Simplification | Balanced vs Fatigued | Using tools = intermediate |
| B3 | Simplification | Strategic vs Balanced | Batching = advanced |
| B4 | Simplification | Balanced vs Depleted | Limiting options = basic but effective |
| B5 | Simplification | Strategic vs Balanced | Saying "no" = advanced |
| C1 | Delegation | Strategic vs Fatigued | Trusting others = high skill |
| C2 | Delegation | Balanced vs Depleted | Trust without micromanaging |
| C3 | Delegation | Strategic vs Balanced | Need for approval = low score |
| C4 | Delegation | Balanced vs Fatigued | Proactive delegation = intermediate |
| C5 | Delegation | Strategic vs Depleted | Letting go of control = high skill |
| D1 | Regret | Strategic vs Fatigued | Second-guessing = low score |
| D2 | Regret | Balanced vs Depleted | Perfectionism cost |
| D3 | Regret | Strategic vs Crisis | Losing sleep over decisions = critical |
| D4 | Regret | Balanced vs Fatigued | Recovery speed from bad decisions |
| D5 | Regret | Strategic vs Balanced | Trusting the process |

**Coverage check:** Each archetype has ≥2 questions ✅

## 5. Questions (English)

### Category A: Daily Load 🎯 (30%)
| ID | Text |
|----|------|
| A1 | At the end of the day, I still have enough mental energy for personal decisions |
| A2 | Unexpected decisions don't derail my day — I handle them calmly |
| A3 | I schedule important decisions for the morning, when my mind is freshest |
| A4 | I feel in control of how many decisions I need to make each day |
| A5 | Even after a day full of decisions, I can think clearly about important matters |

### Category B: Simplification ⚡ (25%)
| ID | Text |
|----|------|
| B1 | I have routines that automate small daily decisions (meals, clothes, schedule) |
| B2 | I use checklists, templates, or automation to reduce the number of decisions I make |
| B3 | I batch similar decisions together and handle them at once, not one by one |
| B4 | I consciously limit my options before making a choice |
| B5 | I have a system for saying "no" to unnecessary decisions |

### Category C: Delegation 🤝 (25%)
| ID | Text |
|----|------|
| C1 | I confidently trust others to make decisions they are capable of handling |
| C2 | I trust my team/colleagues/family to make good decisions without my input |
| C3 | I rarely feel I need to personally approve every decision |
| C4 | I proactively discuss which decisions others can take off my plate |
| C5 | I'm comfortable releasing control over small decisions |

### Category D: Regret 🛡️ (20%)
| ID | Text |
|----|------|
| D1 | I rarely second-guess decisions I've already made |
| D2 | I'm okay with imperfect decisions — I don't dwell on them |
| D3 | I don't lose sleep over decisions I made during a busy day |
| D4 | When I make a wrong decision, I recover quickly and move on |
| D5 | I trust my decision-making process, even when the outcome isn't perfect |

### Scale: 1 (Never) → 5 (Always)

## 6. Grade Bands

| Min% | Grade | Label | Description | prob | Color |
|------|-------|-------|-------------|------|-------|
| 85 | A | 🟢 Strategic Decider | Exceptional decision management. You conserve energy for what matters, delegate effectively, and rarely second-guess yourself. Your brain is optimized for high-impact choices. | Strategic | #10b981 |
| 70 | B | 🔵 Balanced Decider | Good overall, but some areas need attention. Small improvements in simplification or delegation could save you hours of mental energy each week. | Balanced | #3b82f6 |
| 55 | C | 🟡 Fatigued Decider | Decision fatigue is noticeable — you make worse choices later in the day. Time to build systems and routines. A 1-hour simplification investment saves 100+ hours/year. | Fatigued | #f59e0b |
| 40 | D | 🟠 Depleted Decider | Frequently impulsive or regrettable decisions. Your cognitive reserves are running low. Prioritize rest, routines, and delegation — your brain needs a break. | Depleted | #f97316 |
| 0 | F | 🔴 Crisis Zone | Critical level. Decision fatigue is draining your life quality. Immediate changes to routines, delegation, and recovery are essential. Start with one small routine today. | Crisis | #dc2626 |

## 7. Category Recommendations

### Category A: Daily Load 🎯
| Max Score | Recommendation |
|-----------|---------------|
| 40 | Your decision volume is too high. Start by tracking how many decisions you make in a day — awareness is the first step. Identify 3 decisions you can defer or eliminate tomorrow. |
| 70 | You're managing okay, but heavy days still drain you. Try scheduling your hardest decisions before noon and protecting a "no-decision" block (30-60 min) in your afternoon. |
| 100 | Excellent load management. You've mastered the art of preserving mental energy for what matters. Share your system with others — teaching reinforces your own habits. |

### Category B: Simplification ⚡
| Max Score | Recommendation |
|-----------|---------------|
| 40 | You're making too many small decisions manually. Pick one daily decision (breakfast, outfit, or commute) and automate it with a routine. One habit is worth 50+ mental micro-decisions saved per week. |
| 70 | You have some systems, but inconsistency costs you. Try batching: group similar decisions (email, errands, meetings) into 2-3 time blocks per day. |
| 100 | Strong simplification skills. Your systems are working. Challenge yourself to eliminate one more decision category entirely — what can you put on autopilot next? |

### Category C: Delegation 🤝
| Max Score | Recommendation |
|-----------|---------------|
| 40 | You're carrying too much alone. Start small: delegate one low-stakes decision this week (grocery planning, meeting scheduling, a routine work task). Trust builds with practice. |
| 70 | You delegate some but still hold on to too much. Identify 3 decisions you're currently making that someone else could handle. Delegate them this week. |
| 100 | You delegate effectively. Your team/network is a force multiplier. Consider mentoring others in delegation — the best way to master a skill is to teach it. |

### Category D: Regret 🛡️
| Max Score | Recommendation |
|-----------|---------------|
| 40 | Decision regret is consuming your mental energy. Practice the "5-minute rule": after a decision, allow 5 minutes to reflect, then move on. Rehashing costs energy without improving outcomes. |
| 70 | You recover from bad decisions, but slowly. Try writing down your decision process before judging the outcome. A good process can produce a bad result — trust the process, not the outcome. |
| 100 | Healthy relationship with your decisions. You separate process from outcome. Use this resilience to take more calculated risks — your decision confidence is your superpower. |

## 8. Validation

### Perfect Score Test
- All questions → 5
- Expected grade: A
- Expected score: 100
- Result: A ✅

### Worst Score Test
- All questions → 1
- Expected grade: F
- Expected score: 20 (raw) → 0% (scaled)
- Result: F ✅

### Edge Case Test
- Mix of 3s and 4s
- Expected grade: C or B
- Verifies middle bands work

## 9. Competitor Analysis
- **Existing tests found:** Relax A Little (6 Q, 3 profiles), Melbado (15 Q, 1 dimension), doPsycho (basic)
- **How ours differs:** 4 weighted categories with practical recommendations per category, 5 grade bands, value anchoring in descriptions
- **Decision:** Proceed ✅