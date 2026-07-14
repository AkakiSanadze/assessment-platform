# Investor Psychology Assessment — Test Design Document

## 1. Overview
- **Test ID:** `investor-psychology`
- **Title:** 🧠 Investor Psychology Assessment
- **Icon:** 🧠
- **Subtitle:** 20-question test — Loss Aversion, FOMO, Overconfidence, Discipline
- **Description:** How susceptible are you to behavioral biases? Measure your psychological vulnerability across 4 key dimensions that affect every trade you make.
- **Target Audience:** Retail traders, crypto investors, anyone who makes financial decisions under uncertainty
- **Unique Angle:** Bias-focused (not personality-style). Measures specific behavioral finance biases with actionable recommendations per category. Designed as a complementary layer to the existing Trader Self-Assessment.

## 2. Archetypes (Result Types / Grade Bands)

| # | Archetype | Grade | Label | Short Description |
|---|-----------|-------|-------|-------------------|
| 1 | The Stoic | A | 🧘 Stoic Mind | Minimal biases, iron discipline. Top 5% mentally. |
| 2 | The Balanced | B | ⚖️ Balanced | Aware of biases, mostly controlled. Solid foundation. |
| 3 | The Developing | C | 🌱 Developing | Noticeable biases. Working on them. Room to grow. |
| 4 | The Vulnerable | D | ⚠️ Vulnerable | One or more biases actively affecting trading. |
| 5 | The Reckless | F | 🔴 Reckless | Multiple strong biases putting capital at serious risk. |

## 3. Categories (Dimensions)

| ID | Name | Icon | Weight | Description |
|----|------|------|--------|-------------|
| A | Loss Aversion | 😰 | 0.30 | Tendency to fear losses more than seek gains. Holding losers too long, cutting winners too short. |
| B | FOMO | 🔥 | 0.25 | Fear of missing out. Impulsive entries, chasing pumps, trading based on others' actions. |
| C | Overconfidence | 🦚 | 0.25 | Overestimating skill. Increasing risk after wins, attributing success to skill and failure to luck. |
| D | Discipline | ⚔️ | 0.20 | Process adherence. Patience, journaling, stop-loss discipline, strategic consistency. |

**Weight validation:** 0.30 + 0.25 + 0.25 + 0.20 = 1.00 ✓

## 4. Question Discrimination Matrix

All questions are written so that **5 = Always = healthy behavior**. Higher score = better. No inversion needed.

| Question | Category | Discriminates Between | Why |
|----------|----------|----------------------|-----|
| A1 | Loss Aversion | Stoic vs Vulnerable/Reckless | Accepting losses calmly is the core of Stoic mindset |
| A2 | Loss Aversion | Balanced vs Vulnerable | Cutting losses quickly vs holding |
| A3 | Loss Aversion | Stoic vs Vulnerable | Emotional neutrality to gains/losses |
| A4 | Loss Aversion | Balanced vs Reckless | Revenge trading vs disciplined stop |
| A5 | Loss Aversion | Developing vs Vulnerable | Patience in cash vs forced trading |
| B1 | FOMO | Stoic vs FOMO Chaser | Skipping non-setup trades |
| B2 | FOMO | Balanced vs FOMO Chaser | Calm when missing a pump |
| B3 | FOMO | Developing vs Reckless | Analysis-based vs hype-based entries |
| B4 | FOMO | Stoic vs Vulnerable | Price-checking compulsion |
| B5 | FOMO | Balanced vs Reckless | Independence from others' wins |
| C1 | Overconfidence | Stoic vs Gambler | Caution after wins vs aggression |
| C2 | Overconfidence | Balanced vs Gambler | Acknowledging luck vs skill illusion |
| C3 | Overconfidence | Developing vs Reckless | Self-questioning vs conviction |
| C4 | Overconfidence | Balanced vs Vulnerable | Consistent sizing vs variable sizing |
| C5 | Overconfidence | Stoic vs Gambler | Process focus vs outcome focus |
| D1 | Discipline | Stoic vs Reckless | Plan adherence |
| D2 | Discipline | Balanced vs Developing | Trade journaling |
| D3 | Discipline | Developing vs Vulnerable | Stop-loss discipline |
| D4 | Discipline | Stoic vs FOMO Chaser | Patience for setup |
| D5 | Discipline | Balanced vs Reckless | Weekly review habit |

**Coverage check:**
- The Stoic (A): A1, A3, B1, B4, C1, C5, D1, D4 = 8 questions ✓
- The Balanced (B): A2, A4, B2, B5, C2, C4, D2, D5 = 8 questions ✓
- The Developing (C): A5, B3, C3, D3 = 4 questions ✓
- The Vulnerable (D): A1, A4, B4, C4, D3 = 5 questions ✓
- The Reckless (F): A4, B3, B5, C1, C2, C5, D1, D5 = 8 questions ✓

## 5. Questions

### Category A: Loss Aversion (Weight: 30%)
| ID | Text | Targets |
|----|------|---------|
| A1 | I accept losses as part of trading and move on without emotional distress | Stoic vs Vulnerable |
| A2 | I cut losing positions quickly when they hit my stop-loss — no hesitation | Balanced vs Vulnerable |
| A3 | A $100 loss and a $100 gain feel emotionally equal to me — I don't favor one over the other | Stoic vs Vulnerable |
| A4 | After a loss, I stick to my plan instead of trying to "get even" immediately | Balanced vs Reckless |
| A5 | I feel comfortable being in cash — waiting for the right setup, not forcing trades | Developing vs Vulnerable |

### Category B: FOMO (Weight: 25%)
| ID | Text | Targets |
|----|------|---------|
| B1 | I skip trades that don't fit my setup, even when the market is moving fast | Stoic vs FOMO Chaser |
| B2 | I feel calm when I see a coin pumping and I'm not in it | Balanced vs FOMO Chaser |
| B3 | I enter trades based on my own analysis, not because others are buying | Developing vs Reckless |
| B4 | I can go a full day without checking prices and feel completely fine | Stoic vs Vulnerable |
| B5 | Other people's trading wins don't affect my strategy — I make independent decisions | Balanced vs Reckless |

### Category C: Overconfidence (Weight: 25%)
| ID | Text | Targets |
|----|------|---------|
| C1 | After a winning streak, I become more cautious, not more aggressive | Stoic vs Gambler |
| C2 | I recognize that luck plays a significant role in short-term trading results | Balanced vs Gambler |
| C3 | I question my analysis and actively consider alternative scenarios before entering | Developing vs Reckless |
| C4 | I keep my position size consistent regardless of recent results — no "doubling down" | Balanced vs Vulnerable |
| C5 | I attribute both wins and losses to the same standard: process over outcome | Stoic vs Gambler |

### Category D: Discipline (Weight: 20%)
| ID | Text | Targets |
|----|------|---------|
| D1 | I follow my trading plan with 90%+ consistency | Stoic vs Reckless |
| D2 | I keep a detailed trade journal with entry/exit rationale and emotional state | Balanced vs Developing |
| D3 | I set a stop-loss before entering every trade and never move it wider | Developing vs Vulnerable |
| D4 | I wait patiently for my specific setup to appear before I trade | Stoic vs FOMO Chaser |
| D5 | I do weekly reviews of my trades to identify patterns and improve my strategy | Balanced vs Reckless |

### Scale: 1 (Never / Strongly Disagree) → 5 (Always / Strongly Agree)

## 6. Grade Bands

| Min% | Grade | Label | Description | Color |
|------|-------|-------|-------------|-------|
| 85 | A | 🧘 Stoic Mind | You have the psychological profile of a top-tier trader. Minimal biases, iron discipline, and emotional neutrality. You're in the top 5% mentally. Your edge is not strategy — it's your psychology. Keep refining your process and maintain your humility. | #10b981 |
| 70 | B | ⚖️ Balanced | You're aware of your biases and mostly keep them under control. Solid psychological foundation with room for improvement. Focus on your lowest-scoring category and practice deliberate awareness in live trading. | #3b82f6 |
| 55 | C | 🌱 Developing | One or more behavioral biases are affecting your trading decisions. You recognize the issues but haven't fully overcome them. Pick one category to work on for 30 days, track your progress, and re-test. | #f59e0b |
| 40 | D | ⚠️ Vulnerable | Your biases are actively hurting your trading results. Loss aversion, FOMO, or overconfidence is costing you money. This is the most important area to work on — psychology matters more than strategy. Start with the recommendations below. | #ef4444 |
| 0 | F | 🔴 Reckless | Multiple strong biases are putting your capital at serious risk. Emotional trading, revenge trading, and poor discipline are a dangerous combination. Stop trading live. Go to testnet or paper trading for 3 months while you work on your psychology. | #dc2626 |

## 7. Category Recommendations

### Category A: Loss Aversion
| Max Score | Recommendation |
|-----------|---------------|
| 40 | You struggle to cut losses and exit losing positions. Start with hard stop-losses — set them before entering and never move them. Practice the "3-second rule": when stop hits, exit within 3 seconds. |
| 70 | You have some awareness of loss aversion but it still affects your decisions. Try "deliberate practice" — close one position early every week to train yourself that losses are normal and survivable. |
| 100 | You handle losses well emotionally. Keep using stop-losses and maintain your detachment. Your superpower: you can take losses without hesitation and move to the next trade. |

### Category B: FOMO
| Max Score | Recommendation |
|-----------|---------------|
| 40 | FOMO drives your trading decisions. You enter positions based on fear, not analysis. Implement a "24-hour rule" — wait 24 hours before entering any trade. If it still looks good, analyze it properly with your checklist. |
| 70 | You feel FOMO but can sometimes resist. Strengthen your pre-trade checklist — only enter when ALL conditions are met, not most. Reduce your screen time and price-check frequency. |
| 100 | You're immune to market noise. You trade your plan, not the crowd. Keep your independence — it's your greatest edge as a trader. |

### Category C: Overconfidence
| Max Score | Recommendation |
|-----------|---------------|
| 40 | Overconfidence is your blind spot. After wins, you increase risk without realizing it. Solution: after every winning trade, reduce your position size by 25% for the next 3 trades. This breaks the "hot hand" cycle. |
| 70 | You're aware of overconfidence but it creeps in after success. Keep a "humble journal" — after every trade (win or loss), write down what you could have done better. |
| 100 | You're properly calibrated — you know your limits and respect uncertainty. Your humility is your edge. Keep questioning your assumptions and considering alternative scenarios. |

### Category D: Discipline
| Max Score | Recommendation |
|-----------|---------------|
| 40 | You trade without a plan or consistent rules. This is the most dangerous gap. Start with: write a 1-page trading plan, define entry/exit rules, and follow it for 20 trades minimum. No deviations. |
| 70 | You have a plan but don't always follow it. Pick ONE rule and commit to it 100% for 30 days — no exceptions. Then add another rule. Consistency builds discipline. |
| 100 | You have strong discipline and process adherence. Keep journaling, keep reviewing, keep refining. Your discipline is a competitive advantage that most traders lack. |

## 8. Validation

### Perfect Score Test
- All questions → 5
- Expected grade: A (Stoic Mind)
- Expected score: 100
- Calculation: Each category gets 100% × weight. Total = 0.30×100 + 0.25×100 + 0.25×100 + 0.20×100 = 100

### Worst Score Test
- All questions → 1
- Expected grade: F (Reckless)
- Expected score: 0
- Calculation: Each category gets 0% × weight. Total = 0.

### Edge Case Test
- Mix of 3s and 4s (average ~3.5)
- Expected grade: C or B
- Score per category: (3.5/5) × 100 = 70% per category
- Weighted total: 0.30×70 + 0.25×70 + 0.25×70 + 0.20×70 = 70
- Expected grade: B (Balanced)