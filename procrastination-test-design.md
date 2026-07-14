# Test Design Document — Procrastination Profile

## 1. Overview
- **Test ID:** `procrastination-profile`
- **Title:** 📋 Procrastination Profile — Personality-Based Delay Patterns
- **Icon:** 📋
- **Subtitle:** `20-question test — Emotional Avoidance, Impulse & Focus, Planning & Prioritization, Follow-Through`
- **Description:** Why do you procrastinate? Measure your procrastination profile across 4 psychological dimensions. Not just a score — understand your specific procrastination personality type and get targeted strategies to overcome it.
- **Target Audience:** Universal — students, professionals, creatives, entrepreneurs. Anyone who wants to understand why they delay and how to fix it.

## 2. Archetypes (Result Types)
The test's questions are designed to discriminate between 5 procrastination personality types. Your category scores reveal which type(s) fit you.

| # | Archetype | Label | Short Description |
|---|-----------|-------|-------------------|
| 1 | Perfectionist | "If it's not perfect, don't start" | Delays because of fear of imperfection, excessive polishing, waiting for ideal conditions |
| 2 | Rebel | "Nobody tells me what to do" | Actively resists tasks perceived as obligations, schedules, or external demands |
| 3 | Dreamer | "Too many ideas, too little execution" | Enthusiastic about starting, poor at finishing; gets lost in ideas and details |
| 4 | Adrenaline Addict | "I work best under pressure" | Thrives on last-minute urgency; starts only when deadline looms |
| 5 | Avoider | "If I don't start, I can't fail" | Avoids tasks due to fear of judgment, criticism, failure, or exposure |

## 3. Categories (Dimensions)

| ID | Name | Icon | Weight | Description |
|----|------|------|--------|-------------|
| A | Emotional Avoidance | 😰 | 0.30 | How well you manage anxiety, perfectionism, and fear of failure when starting important tasks |
| B | Impulse & Focus | 🎯 | 0.25 | Your ability to resist distractions, maintain concentration, and stay on task |
| C | Planning & Prioritization | 📋 | 0.25 | How effectively you plan, prioritize, and break down work into actionable steps |
| D | Follow-Through | 🏁 | 0.20 | Your habit of completing what you start and maintaining accountability |

**Weight validation:** 0.30 + 0.25 + 0.25 + 0.20 = 1.00 ✓

## 4. Question Discrimination Matrix

| Question | Category | Discriminates Between | Why |
|----------|----------|----------------------|-----|
| A1 | A | Perfectionist vs Everyone | Perfectionist waits for perfect conditions; other types may start |
| A2 | A | Avoider vs Everyone | Avoider gets overwhelmed; Perfectionist also struggles but differently |
| A3 | A | Perfectionist vs Everyone | Excessive polishing is a Perfectionist hallmark |
| A4 | A | Avoider vs Everyone | Stops progress due to fear of judgment |
| A5 | A | Perfectionist/Avoider vs Others | Fear of failure drives both types |
| B1 | B | Adrenaline/Dreamer vs Others | Social media/distraction seeking |
| B2 | B | Avoider vs Others | Avoidance finds escape at difficulty |
| B3 | B | All types vs Executor | Concentration span across all types |
| B4 | B | Dreamer vs Others | Multitasking = Dreamer pattern |
| B5 | B | Rebel vs Others | Structure resistance is Rebel-specific |
| C1 | C | Dreamer vs Others | Easiest-task-first is a Dreamer pattern |
| C2 | C | Dreamer/Avoider vs Others | Breaking down is hard for both |
| C3 | C | Adrenaline vs Others | Unrealistic deadlines are Adrenaline pattern |
| C4 | C | Adrenaline vs Others | Last-minute work defines Adrenaline type |
| C5 | C | Dreamer/Rebel vs Others | System avoidance is common to both |
| D1 | D | Dreamer vs Others | Poor completion rate is Dreamer-specific |
| D2 | D | Rebel vs Others | Commitment resistance = Rebel trait |
| D3 | D | All types vs Executor | Momentum recovery is universal |
| D4 | D | Dreamer/Perfectionist vs Others | The "80%-then-stop" trap |
| D5 | D | Adrenaline/Rebel vs Others | Needs external pressure |

**Coverage check:**
- Perfectionist: A1, A3, A5, D4 = 4 ✓
- Rebel: B5, D2, D5 = 3 ✓
- Dreamer: B1, B4, C1, C2, C5, D1, D4 = 7 ✓
- Adrenaline: B1, C3, C4, D5 = 4 ✓
- Avoider: A2, A4, A5, B2, C2 = 5 ✓

Each archetype has ≥2 questions pointing toward it. ✓

## 5. Questions

### Scale: 1 (Never / Strongly Disagree) → 5 (Always / Strongly Agree)

### Category A: Emotional Avoidance (Weight: 30%)
| ID | Text | Targets |
|----|------|---------|
| A1 | I start tasks without waiting for the perfect conditions or the "right moment" | Perfectionist |
| A2 | When a task feels overwhelming, I break it into small steps and begin immediately | Avoider |
| A3 | I accept that "good enough" is better than perfect and submit work without excessive polishing | Perfectionist |
| A4 | I handle critical feedback without it derailing my progress or stopping me from continuing | Avoider |
| A5 | I start difficult tasks even when I'm worried I might not do them perfectly | Perfectionist, Avoider |

### Category B: Impulse & Focus (Weight: 25%)
| ID | Text | Targets |
|----|------|---------|
| B1 | I stay focused on my task without checking social media, messages, or notifications | Adrenaline, Dreamer |
| B2 | When I hit a difficulty, I push through rather than switching to an easier task | Avoider |
| B3 | I can work on a single task for 45+ minutes without losing concentration | All types |
| B4 | I complete one task at a time rather than juggling multiple things at once | Dreamer |
| B5 | I follow a structured schedule rather than working spontaneously whenever I feel like it | Rebel |

### Category C: Planning & Prioritization (Weight: 25%)
| ID | Text | Targets |
|----|------|---------|
| C1 | I prioritize tasks by importance, not by what feels easiest or most pleasant | Dreamer |
| C2 | I break large projects into specific, actionable steps before I start working | Dreamer, Avoider |
| C3 | I set realistic deadlines for myself and actually meet them | Adrenaline |
| C4 | I start important tasks early instead of waiting until the last minute | Adrenaline |
| C5 | I maintain a clear to-do system (digital or paper) that I actually follow consistently | Dreamer, Rebel |

### Category D: Follow-Through (Weight: 20%)
| ID | Text | Targets |
|----|------|---------|
| D1 | I finish what I start — most of my projects reach completion | Dreamer |
| D2 | I follow up on commitments without needing reminders from others | Rebel |
| D3 | When I lose momentum on a task, I find a way to regain it quickly | All types |
| D4 | I complete the last 20% of a project with the same energy as the first 20% | Dreamer, Perfectionist |
| D5 | I hold myself accountable for deadlines without needing external pressure | Adrenaline, Rebel |

## 6. Grade Bands

| Min% | Grade | Label | Description | prob | Color |
|------|-------|-------|-------------|------|-------|
| 85 | A | 🏆 The Executor | You rarely procrastinate. When you commit, you act. You handle emotions, focus, planning, and follow-through with consistency. Your challenge: help others who struggle, and watch for complacency — even Executors can slip. | Profile: Executor | #10b981 |
| 70 | B | ✅ The Balanced | You procrastinate occasionally, but you're aware of it and usually catch yourself. One or two dimensions may be dragging you down. Targeted work on those areas will move you to Executor level. | Profile: Balanced | #3b82f6 |
| 55 | C | ⏳ The Staller | Procrastination is a noticeable pattern in your life. Some areas are strong, others are weak. Your specific archetype(s) are becoming clear — use the category recommendations below to build targeted habits. | Profile: Staller | #f59e0b |
| 40 | D | 🔴 The Struggler | Procrastination is actively affecting your work, health, or relationships. Multiple dimensions need attention. Pick ONE category to work on for 30 days before moving to the next. Small consistent steps matter more than big plans. | Profile: Struggler | #ef4444 |
| 0 | F | 🚫 The Paralyzed | Severe procrastination is significantly impacting your life. You're stuck in avoidance loops, and it's hurting your goals and wellbeing. Please be kind to yourself — this is a pattern, not a character flaw. Consider professional support (therapist, coach) and start with the smallest possible action today. | Profile: Paralyzed | #dc2626 |

## 7. Category Recommendations

### Category A: Emotional Avoidance
| Max Score | Recommendation |
|-----------|---------------|
| 40 | Your emotions are driving your procrastination. Fear of failure, perfectionism, or overwhelm stops you before you start. Try the 5-Minute Rule: commit to working on a task for just 5 minutes. After 5 minutes, you can stop. Most of the time, you'll keep going. For perfectionism: set a timer and submit whatever you have when it rings. "Good enough" wins the race. |
| 70 | You have some emotional awareness but certain tasks still trigger avoidance. Identify which types of tasks trigger you — is it creative work, analytical work, or social tasks? When you notice yourself avoiding, ask: "What am I afraid will happen if I start?" Then start anyway. |
| 100 | You manage emotional triggers well. You start despite fear, accept imperfection, and handle feedback. Keep this strength — it's the foundation of all productivity. Share your approach with others who struggle with perfectionism. |

### Category B: Impulse & Focus
| Max Score | Recommendation |
|-----------|---------------|
| 40 | Distraction is your main enemy. Social media, messaging, and task-switching fragment your attention. Use the Pomodoro Technique (25 min work, 5 min break). Put your phone in another room. Use a website blocker during work hours. Your brain craves dopamine — train it to get dopamine from completion, not scrolling. |
| 70 | You have reasonable focus but distractions still pull you away sometimes. Check your environment: what's the biggest interruption source? Eliminate it for 2-hour blocks. Also try single-tasking: pick ONE task and work on ONLY that until done or until a timer rings. |
| 100 | Your focus is a superpower. You can concentrate deeply and resist distraction. Use this strength for your most important work in the morning. Help others by modeling deep work habits. |

### Category C: Planning & Prioritization
| Max Score | Recommendation |
|-----------|---------------|
| 40 | You struggle with planning and prioritization. Tasks feel overwhelming because you don't break them down. Start with the Ivy Lee Method: each evening, write the 6 most important tasks for tomorrow, ordered by priority. Tomorrow, work on #1 until done, then #2, etc. Unfinished tasks move to the next day. This one practice transforms planning. |
| 70 | You plan sometimes but don't always follow through. Your plans may be too ambitious or vague. Try Time Blocking: assign specific time slots to specific tasks. If you finish early, the remaining time is bonus. If you run over, the next block protects your schedule. |
| 100 | You plan effectively and prioritize well. You break down projects and set realistic timelines. Your next step: build buffers into your schedule — leave 20% unscheduled for unexpected tasks and creative exploration. |

### Category D: Follow-Through
| Max Score | Recommendation |
|-----------|---------------|
| 40 | Starting is not your problem — finishing is. You have many half-done projects. Try the Finish Line Rule: before starting any new project, commit to finishing one existing one. Use a "done list" instead of a to-do list — track completions, not starts. Public accountability works: tell someone your deadline. |
| 70 | You complete most things but the final 20% (polishing, shipping, submitting) is where you slow down. Set a hard deadline for the "done" state, not just the "working" state. Schedule a specific time for completion tasks. Celebrate finishing — completion is a skill that rewards practice. |
| 100 | You have strong follow-through. You finish what you start and hold yourself accountable. Your next challenge: delegation and trust. Not everything needs YOUR completion — learn to let go of tasks others can finish. |

## 8. Validation

### Perfect Score Test
- All questions → 5
- Raw score: 20 questions × 5 = 100
- Expected grade: A (The Executor) ✓
- Expected score: 100

### Worst Score Test
- All questions → 1
- Raw score: 20 questions × 1 = 20
- Expected grade: F (The Paralyzed) ✓
- Expected score: 20 → normalized to (20-20)/80*100 = 0

Wait — let me check the scoring engine. The template uses a normalized score. Let me check...

Actually, looking at the template, the scoring is:
```javascript
// Each question is 1-5
// Category score = sum of questions / (numQuestions * 5) * 100
// Total score = weighted sum of category scores
// Then gradeBands[0].min = 85, etc.
```

For perfect: each category = 100%, total = 100% → A ✓
For worst: each category = 20%, total = 20% → F ✓

Actually, 20 raw out of 100 max = 20%. Let me check grade bands: F is min=0, so 20% is F. Good.

### Edge Case Test
- All 3s → each question = 3/5 = 60%
- Category scores = 60% each
- Total weighted = 60%
- 60% → grade C (55-69) ✓

### Mixed Test
- Category A: mix of 4s and 5s → ~85%
- Category B: mix of 3s and 4s → ~65%
- Category C: mix of 3s and 4s → ~65%
- Category D: mix of 4s and 5s → ~80%
- Total: 0.30×85 + 0.25×65 + 0.25×65 + 0.20×80 = 25.5+16.25+16.25+16 = 74
- Grade B (70-84) ✓

Validation passes.

## 9. Competitor Analysis
- Existing tests found on platform: 10 tests (coffee, trader, python, prompt, vibe, bitcoin, ai-ethics, investor-psychology, burnout, imposter-syndrome).
- **None cover procrastination** — this is a unique topic on the platform.
- Online: fragmented landscape (Cambridge 9 types, Lifehack 5 types, Dr. Jud 5-dimension). No single standardized 4-dimension test with actionable recommendations exists.
- **How ours differs:** 4 psychometric dimensions + 5 archetypes + targeted category recommendations. Combines diagnosis (what type?) with prescription (what to do?). Universal audience — not academic or clinical only.
- **Decision:** ✅ Proceed