# Salary Negotiation Confidence — Test Design Document

## 1. Overview
- **Test ID:** `salary-negotiation-confidence`
- **Title:** 💰 Salary Negotiation Confidence
- **Icon:** 💰
- **Subtitle:** 20-question test — Market Knowledge, Ask Comfort, Value Articulation, Walk-Away Power
- **Description:** How confident are you at negotiating salary? Not about your current pay — about the 4 skills that determine what you earn.
- **Target Audience:** Working professionals at any career stage who want to earn what they're worth. Especially valuable for early-to-mid career professionals making job transitions.

## 2. Archetypes (Result Types)

5 distinct negotiator profiles:

| # | Archetype | Emoji | Profile Pattern |
|---|-----------|-------|-----------------|
| 1 | **Power Negotiator** | 💎 | High across ALL 4 categories — market-informed, confident, articulate, never desperate |
| 2 | **The Researcher** | 📚 | High Market Knowledge, Low Ask Comfort, moderate Articulation & Walk-Away |
| 3 | **The Natural** | 🎤 | High Ask Comfort & Value Articulation, Low Market Knowledge & Walk-Away Power |
| 4 | **The Independent** | 🛡️ | High Walk-Away Power, Low/Moderate on other 3 |
| 5 | **The Underearner** | 🐢 | Low across ALL categories |

## 3. Categories (Dimensions)

| ID | Name | Icon | Weight | Description |
|----|------|------|--------|-------------|
| A | Market Knowledge | 💰 | 0.25 | Understanding salary benchmarks, total comp structure, and market rates |
| B | Ask Comfort | 🗣️ | 0.25 | Emotional ease with asking for what you're worth |
| C | Value Articulation | 📊 | 0.25 | Ability to communicate your value with evidence |
| D | Walk-Away Power | 🛡️ | 0.25 | BATNA, leverage, and willingness to say no |

**Weights sum:** 0.25 + 0.25 + 0.25 + 0.25 = 1.00 ✅

## 4. Question Discrimination Matrix

| Q | Cat | Discriminates Between | Why |
|---|-----|----------------------|-----|
| A1 | Market Know | Researcher/Power vs Natural/Underearner | Knows benchmarks vs negotiating blind |
| A2 | Market Know | Researcher/Power vs Independent/Natural | Researches before vs goes with gut |
| A3 | Market Know | Researcher/Power vs Underearner | Understands total comp vs just salary |
| A4 | Market Know | Researcher/Power vs Natural | Competitor compensation intel |
| A5 | Market Know | Researcher/Power vs Underearner | Knows percentiles vs no data |
| B1 | Ask Comfort | Power/Natural vs Researcher/Underearner | Asks without guilt vs anxiety |
| B2 | Ask Comfort | Power/Natural vs Independent | Initiates conversation vs avoids |
| B3 | Ask Comfort | Power/Natural vs Researcher/Underearner | Discusses money openly vs uncomfortable |
| B4 | Ask Comfort | Power/Natural vs All others | States range directly vs hedges |
| B5 | Ask Comfort | Power vs Researcher | Counters without discomfort vs avoids |
| C1 | Value Artic | Power/Natural vs Underearner/Researcher | Quantified achievements vs vague |
| C2 | Value Artic | Power/Natural vs Independent | Connects work to business outcomes |
| C3 | Value Artic | Power/Natural vs Underearner | Prepares pitch vs winging it |
| C4 | Value Artic | Power vs Researcher | Asks strategic questions vs passive |
| C5 | Value Artic | Power/Natural vs Underearner | Value framing vs need-based framing |
| D1 | Walk-Away | Power/Independent vs Natural/Underearner | Has alternatives vs no backup |
| D2 | Walk-Away | Power/Independent vs Underearner | Has walk-away number vs accepts anything |
| D3 | Walk-Away | Power/Independent vs Natural | Rejects below threshold vs caves |
| D4 | Walk-Away | Power/Independent vs Researcher/Underearner | Cultivates leverage vs ignores |
| D5 | Walk-Away | Power/Researcher vs Natural | Calculates BATNA vs instinct |

**Coverage check:** Each archetype has ≥2 discriminating questions ✅

## 5. Questions

### Category A: Market Knowledge (💰 — 25%)
ID | Question
---|---------
A1 | I know the typical salary range for my role, experience level, and location
A2 | I research compensation benchmarks before every salary negotiation
A3 | I understand total compensation — base salary, equity, bonus, and benefits — and how to value each
A4 | I can name 3+ comparable companies' compensation ranges for my position
A5 | I know the difference between market rate, median, and 75th percentile for my role

### Category B: Ask Comfort (🗣️ — 25%)
ID | Question
---|---------
B1 | I ask for what I'm worth without feeling guilty or anxious
B2 | I initiate salary conversations — I don't wait for the employer to bring it up
B3 | I'm comfortable discussing money openly with recruiters and hiring managers
B4 | I state my desired salary range clearly without hedging or apologizing
B5 | I can counter an offer without worrying it will damage the relationship

### Category C: Value Articulation (📊 — 25%)
ID | Question
---|---------
C1 | I can list my top 3 career achievements with specific, quantified results
C2 | I connect my past contributions directly to business outcomes — revenue, efficiency, or team impact
C3 | I prepare a verbal pitch about my value before every salary conversation
C4 | I ask questions that help me understand what the employer values most before negotiating
C5 | I frame my compensation request around the value I bring, not what I personally need

### Category D: Walk-Away Power (🛡️ — 25%)
ID | Question
---|---------
D1 | I always have another option — another offer, a current job, or freelance work — before entering salary talks
D2 | I know my walk-away number and stick to it without second-guessing
D3 | I'm willing to reject an offer that doesn't meet my minimum threshold
D4 | I actively cultivate my professional network so I always have leverage in negotiations
D5 | I calculate my BATNA (Best Alternative To Negotiated Agreement) before every negotiation

### Scale: 1 (Never / Strongly Disagree) → 5 (Always / Strongly Agree)

## 6. Grade Bands

| Min% | Grade | Label | Description | prob | Color |
|------|-------|-------|-------------|------|-------|
| 85 | A | 💎 Power Negotiator | You negotiate from strength: market-informed, confident, articulate, and never desperate. You maximize every offer and know exactly what you're worth. Your challenge: use your skills to mentor others — the best negotiators raise the whole table, not just themselves. | Negotiator: Elite | #10b981 |
| 70 | B | 📚 The Researcher | Data is your superpower — you know the market cold. But knowledge without ask is wasted. Your bottleneck is speaking up. Practice stating your number out loud. Role-play with a friend. The gap between B and A is one uncomfortable conversation. | Negotiator: Informed | #3b82f6 |
| 55 | C | 🎤 The Natural | You're confident and articulate — a natural communicator. But without market data or a walk-away plan, you're negotiating blind. Confident guesses can cost you $10K–$50K per job change. Add research and leverage to your natural charisma. | Negotiator: Confident | #f59e0b |
| 40 | D | 🛡️ The Independent | You have exit options and a firm walk-away point — that's rare and powerful. But leverage without skill is wasted. Learn the market, practice asking, and articulate your value. Your independence + these skills = unstoppable. | Negotiator: Leveraged | #ef4444 |
| 0 | F | 🐢 The Underearner | You're leaving significant money on the table. The good news: every category is improvable, and small gains compound over your entire career. A $10K improvement negotiated today is worth $200K+ over a career. Start with one category this quarter. | Negotiator: Beginner | #dc2626 |

## 7. Category Recommendations

### Category A: Market Knowledge (💰)
| Max Score | Recommendation |
|-----------|---------------|
| 40 | You're negotiating blind. Start with levels.fyi, Glassdoor, and Blind. Find 3-5 comparable roles with salary data. Knowledge is step zero — without it, every other category is guessing. Commit to one hour of market research this week. |
| 70 | You have some market awareness, but gaps remain. Deepen your research: learn about equity valuation (strike price vs. fair market value), bonus ranges by level, and how total comp varies by company stage (startup vs. public). |
| 100 | You know the market cold. Share your knowledge — mentor colleagues on compensation research. Use this data to set the anchor in every negotiation: whoever names a number first frames the conversation. |

### Category B: Ask Comfort (🗣️)
| Max Score | Recommendation |
|-----------|---------------|
| 40 | Asking for money makes you uncomfortable — and it's costing you thousands. Practice: role-play with a friend, script your ask, and start with low-stakes negotiations (contract gigs, freelance rates, small raises). Discomfort fades with repetition. |
| 70 | You can ask, but it costs you energy. Prepare scripts until the words feel natural. Remember: negotiation is expected and respected — not asking is the bigger career mistake. Every "no" you get is data for the next conversation. |
| 100 | You ask with ease — a rare and valuable superpower. Use your comfort to set ambitious anchors and mentor others who struggle. Your edge: normalize money conversations in your teams and communities. |

### Category C: Value Articulation (📊)
| Max Score | Recommendation |
|-----------|---------------|
| 40 | You do great work but can't communicate it. Start a "brag document" — every month, write 3 accomplishments with specific numbers. Before any review or interview, turn it into a 3-minute narrative. If you can't measure it, it didn't happen. |
| 70 | You articulate value well, but it could be sharper. Practice the STAR method (Situation, Task, Action, Result) with hard metrics. Connect your work directly to revenue, cost savings, or team efficiency. Stories with numbers stick. |
| 100 | You communicate value powerfully. Your edge: frame every compensation request around the employer's ROI, not your personal needs. Prepare 3 distinct stories showing different dimensions of your impact before every negotiation. |

### Category D: Walk-Away Power (🛡️)
| Max Score | Recommendation |
|-----------|---------------|
| 40 | You negotiate from weakness — no backup plan. Build alternatives immediately: update your LinkedIn, interview at 2-3 companies even if you're not leaving. Your BATNA is the single biggest factor in your negotiation power. Without it, you'll accept less than you're worth. |
| 70 | You have some leverage but don't use it fully. Always have at least one other active interview process before accepting an offer. Knowing you can walk away changes your posture, your tone, and your outcomes — without saying a word. |
| 100 | You have true leverage and you know how to use it. Your edge: walk-away power lets you take calculated risks — ask for more, push for better terms. Stay gracious; the best negotiations leave both sides feeling respected. |

## 8. Validation

### Perfect Score Test (all 5s)
- Each category: 5 × 5 = 25, cat_pct = 100%
- Total = 0.25×100 × 4 = 100
- **Grade: A (85+) ✅**

### Worst Score Test (all 1s)
- Each category: 5 × 1 = 5, cat_pct = 20%
- Total = 0.25×20 × 4 = 20
- **Grade: F (<40) ✅**

### Mixed Score Test (all 3s)
- Each category: 5 × 3 = 15, cat_pct = 60%
- Total = 0.25×60 × 4 = 60
- **Grade: C (55-69) ✅**

### Edge Case — High Researcher, Low Asker
- Market: 5,5,5,5,4 = 24/25 = 96%
- Ask: 2,1,2,2,1 = 8/25 = 32%
- Value: 4,3,3,3,4 = 17/25 = 68%
- Walk-Away: 3,2,3,3,2 = 13/25 = 52%
- Total = 0.25×96 + 0.25×32 + 0.25×68 + 0.25×52 = 24+8+17+13 = 62
- **Grade: C ✅ — Researcher profile, ask comfort drags score down correctly**

**Validation complete — all scenarios produce expected grades. ✅**
