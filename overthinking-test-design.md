# Overthinking Assessment — Design Document

## 1. Overview
- **Test ID:** `overthinking-test`
- **Title:** 🧠 Overthinking Assessment
- **Icon:** 🧠
- **Subtitle:** 4 categories, 20 questions — Analysis Paralysis, Rehearsal, Rumination, Decision Speed
- **Description:** Discover your overthinking patterns across 4 dimensions. Understand whether you get stuck in analysis, rehearse conversations, ruminate on the past, or struggle with decision speed.
- **Target Audience:** Anyone who suspects they overthink — from occasional replays to chronic thought loops. Designed for "wide resonance" (broad appeal).
- **Language:** English (terminology is English-based)

## 2. Archetypes (Result Types)

| Grade | Archetype | Label | Short Description |
|-------|-----------|-------|-------------------|
| A | 🧘 Clear Mind | Clear Mind | Rarely overthinks, makes decisions easily, moves on quickly |
| B | ⚖️ Balanced Thinker | Balanced Thinker | Occasionally overthinks but generally keeps it under control |
| C | 🔄 Active Overthinker | Active Overthinker | Overthinking is a regular part of daily life |
| D | 🌀 Chronic Overthinker | Chronic Overthinker | Overthinking significantly impacts daily functioning |
| F | ⛓️ Paralyzed Mind | Paralyzed Mind | Overthinking controls life — professional support recommended |

## 3. Categories (Dimensions)

| ID | Name | Icon | Weight | Description |
|----|------|------|--------|-------------|
| A | Analysis Paralysis | 🎯 | 0.30 | Getting stuck weighing options, "what if" loops, inability to commit |
| B | Rehearsal | 🔄 | 0.25 | Mentally replaying conversations, planning social scripts |
| C | Rumination | 🔁 | 0.25 | Dwelling on past mistakes, negative events, embarrassment |
| D | Decision Speed | ⚡ | 0.20 | Speed and confidence of making and committing to decisions |

**Weight validation:** 0.30 + 0.25 + 0.25 + 0.20 = 1.00 ✅

## 4. Question Discrimination Matrix

| Question | Category | Discriminates Between | Why |
|----------|----------|----------------------|-----|
| A1 | Analysis Paralysis | Clear Mind vs Active/Chronic Overthinker | Can you decide without "what if" loops? |
| A2 | Analysis Paralysis | Clear Mind vs Active/Chronic Overthinker | Can you pick and move on? |
| A3 | Analysis Paralysis | Balanced vs Active/Chronic Overthinker | Do you trust your initial analysis? |
| A4 | Analysis Paralysis | Balanced vs Chronic/Paralyzed | Can you handle incomplete info? |
| A5 | Analysis Paralysis | All levels | Frequency of second-guessing |
| B1 | Rehearsal | Clear Mind vs Active/Chronic Overthinker | Do you mentally rehearse? |
| B2 | Rehearsal | Balanced vs Active/Chronic Overthinker | Can you let conversations go? |
| B3 | Rehearsal | Clear Mind vs Chronic Overthinker | Do you speak spontaneously? |
| B4 | Rehearsal | All levels | Post-conversation analysis |
| B5 | Rehearsal | Balanced vs Chronic/Paralyzed | Planning multiple scripts |
| C1 | Rumination | Clear Mind vs Chronic/Paralyzed | Letting go of past mistakes |
| C2 | Rumination | Balanced vs Chronic/Paralyzed | Dwelling on negative events |
| C3 | Rumination | All levels | Embarrassing moments replay |
| C4 | Rumination | Balanced vs Active/Chronic | Moving on from criticism |
| C5 | Rumination | Clear Mind vs Chronic/Paralyzed | Analyzing conversations for hidden meaning |
| D1 | Decision Speed | Clear Mind vs Chronic/Paralyzed | Speed of decision-making |
| D2 | Decision Speed | Balanced vs Chronic Overthinker | Time to choose between comparable options |
| D3 | Decision Speed | All levels | Reconsidering after deciding |
| D4 | Decision Speed | Clear Mind vs Chronic/Paralyzed | Trusting gut feeling |
| D5 | Decision Speed | Balanced vs Chronic/Paralyzed | Postponing decisions |

**Coverage check:** Each archetype has ≥2 questions pointing toward it. ✅

## 5. Questions

### Category A: Analysis Paralysis 🎯 (Weight: 30%)
| ID | Text | Targets |
|----|------|---------|
| A1 | I can weigh my options and reach a decision without getting stuck in "what if" loops | Clear Mind |
| A2 | When faced with multiple good choices, I pick one and move forward confidently | Clear Mind |
| A3 | I trust my initial analysis without needing to re-examine everything repeatedly | Balanced |
| A4 | I can make decisions with incomplete information without excessive anxiety | Balanced |
| A5 | I rarely second-guess myself after making a choice | All levels |

### Category B: Rehearsal 🔄 (Weight: 25%)
| ID | Text | Targets |
|----|------|---------|
| B1 | I don't mentally rehearse conversations before they happen | Clear Mind |
| B2 | After a conversation ends, I can let it go without replaying it in my head | Balanced |
| B3 | I speak spontaneously without needing to plan every word in advance | Clear Mind |
| B4 | I don't worry about what I should have said differently after a conversation | All levels |
| B5 | I rarely prepare multiple scripts for casual social interactions | Balanced |

### Category C: Rumination 🔁 (Weight: 25%)
| ID | Text | Targets |
|----|------|---------|
| C1 | I can let go of past mistakes without replaying them over and over | Clear Mind |
| C2 | I don't dwell on negative events long after they've passed | Balanced |
| C3 | I rarely think about embarrassing moments from the past | All levels |
| C4 | I can move on from criticism without overthinking it | Balanced |
| C5 | I don't analyze past conversations for hidden meanings | Clear Mind |

### Category D: Decision Speed ⚡ (Weight: 20%)
| ID | Text | Targets |
|----|------|---------|
| D1 | I make most decisions quickly and confidently | Clear Mind |
| D2 | I don't need excessive time to choose between comparable options | Balanced |
| D3 | Once I've decided, I rarely reconsider or change my mind | All levels |
| D4 | I trust my gut feeling when making decisions | Clear Mind |
| D5 | I don't postpone decisions because I can't choose | Balanced |

**Scale:** 1 (Never) → 5 (Always) — all questions written so 5 = Always = healthy/desirable behavior. ✅

## 6. Grade Bands

| Min% | Grade | Label | Description | prob | Color |
|------|-------|-------|-------------|------|-------|
| 85 | A | 🧘 Clear Mind | You rarely overthink. Your mind is clear, decisive, and free from repetitive thought loops. You trust your decisions and move forward without second-guessing. This mental clarity is a rare gift — use it to make bold moves others hesitate on. | Clear Mind | #10b981 |
| 70 | B | ⚖️ Balanced Thinker | You overthink sometimes, but generally keep it under control. Occasional mental replays or analysis paralysis happen under stress, but you find your way out. With a few targeted strategies, you can reduce overthinking further — saving hours of mental energy each week. | Balanced | #3b82f6 |
| 55 | C | 🔄 Active Overthinker | Overthinking is a regular part of your life. You often replay conversations, get stuck in analysis, or dwell on the past. The good news: you're aware of it, and this test's recommendations are designed specifically for you. Small changes can recover 10+ hours of mental energy per week. | Active | #f59e0b |
| 40 | D | 🌀 Chronic Overthinker | Overthinking significantly impacts your daily life. You frequently experience analysis paralysis, rumination, and mental rehearsal. Your mental energy is drained by repetitive thought loops. The recommendations below are critical — every strategy you implement can reclaim real time and peace of mind. | Chronic | #ef4444 |
| 0 | F | ⛓️ Paralyzed Mind | Overthinking controls your life. Your mental energy is consumed by repetitive thought patterns that prevent action and peace. Seeking professional support alongside these recommendations is strongly advised. Recovery is possible — start with one small change today. | Paralyzed | #dc2626 |

## 7. Category Recommendations

### Category A: Analysis Paralysis 🎯
| Max Score | Recommendation |
|-----------|---------------|
| 40 | You consistently get stuck in analysis loops. Try the "5-second rule" — if a decision takes more than 5 minutes of deliberation, set a timer for 2 minutes and decide when it rings. Perfection is the enemy of progress. |
| 70 | You sometimes get stuck comparing options. Use the "good enough" principle — most decisions don't need to be optimal, just adequate. Saving 30 minutes of deliberation per day adds up to 180+ hours per year. |
| 100 | You rarely get stuck in analysis paralysis. Your ability to move past options is a strength. Consider mentoring others who struggle with overthinking decisions. |

### Category B: Rehearsal 🔄
| Max Score | Recommendation |
|-----------|---------------|
| 40 | You frequently rehearse conversations. Practice "thought stopping" — when you notice rehearsal, say "stop" out loud and redirect to the present moment. Journaling can help externalize these repetitive thoughts. |
| 70 | You sometimes rehearse social interactions. Try preparing just 3 key points instead of a full script. Trust that your natural responses are usually good enough. |
| 100 | You rarely rehearse conversations. You're comfortable with spontaneity. Challenge yourself to go into one conversation per week with zero preparation. |

### Category C: Rumination 🔁
| Max Score | Recommendation |
|-----------|---------------|
| 40 | You dwell on past events. Try "scheduled worry time" — set aside 15 minutes daily to think about the past, then redirect to the present. Each hour spent ruminating is an hour stolen from your future. |
| 70 | You occasionally ruminate on negative events. Try "reframing" — ask "what can I learn from this?" instead of "why did this happen?" This shifts your brain from rumination to problem-solving. |
| 100 | You rarely dwell on the past. You process events and move on effectively. Share your "letting go" techniques with others who struggle with rumination. |

### Category D: Decision Speed ⚡
| Max Score | Recommendation |
|-----------|---------------|
| 40 | Decision-making is slow and painful. Start with low-stakes choices — what to eat, what to wear. Make important decisions early in the day when your mental energy is highest. Saving 1 hour of hesitation per day = 365 hours per year. |
| 70 | You can make decisions but often take longer than needed. Use the "10-10-10" rule: how will this decision feel in 10 minutes, 10 months, 10 years? Most choices aren't as consequential as they feel. |
| 100 | You make decisions swiftly and confidently. Your decisiveness is a strength. Just ensure you're not rushing past important nuance when it truly matters. |

## 8. Validation

### Perfect Score Test (all 5s)
- Each category: 100%
- Total: 0.30×100 + 0.25×100 + 0.25×100 + 0.20×100 = 100
- Grade: A ✅

### Worst Score Test (all 1s)
- Each category: 20%
- Total: 0.30×20 + 0.25×20 + 0.25×20 + 0.20×20 = 20
- Grade: F ✅

### Mixed Score Test (all 3s)
- Each category: 60%
- Total: 0.30×60 + 0.25×60 + 0.25×60 + 0.20×60 = 60
- Grade: C ✅

### Mixed Score Test (3s and 4s mixed)
- Average ~3.5 = 70% per category
- Total: 70
- Grade: B ✅

## 9. Competitor Analysis
- Existing tests found: Freudly (1-dim), justbuildthings (rumination only), TheLiven (2-3 dimensions), psychological-tests.com (general single scale)
- How ours differs: 4 specific dimensions (Analysis Paralysis, Rehearsal, Rumination, Decision Speed) with weighted scoring, per-category recommendations, and 5 actionable grade bands
- Decision: **Proceed** ✅