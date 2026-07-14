# Imposter Syndrome Assessment — Test Design

## Overview
- **ID:** `imposter-syndrome`
- **Title:** Imposter Syndrome Assessment
- **Icon:** 🎭
- **Description:** Measure your impostor characteristics across 4 dimensions — Competence Doubt, Attribution, Perfectionism, and Disclosure
- **Subtitle:** 24-question test — Competence Doubt, Attribution, Perfectionism, Disclosure
- **Footer:** Based on Clance Impostor Phenomenon Scale (CIPS) framework — extended with 4-dimensional scoring
- **LANG:** en
- **Target audience:** Developers, tech professionals
- **Total questions:** 24
- **Scale:** 1-5 (1=Never, 5=Always — where 5 = confident/healthy behavior)

## Grade Bands

| Grade | Range | Label | Emoji | Description | Color |
|-------|-------|-------|-------|-------------|-------|
| A | 85+ | Confident | 🛡️ | Low impostor characteristics. You trust your skills, own your successes, and set realistic standards. Keep your self-awareness sharp. | #10b981 |
| B | 70-84 | Self-Aware | ⚖️ | Moderate impostor experiences. You have healthy self-awareness but occasional doubt. Focus on your lowest category. | #3b82f6 |
| C | 55-69 | Growing | 🌱 | Noticeable impostor patterns. One or more dimensions need attention. Apply the recommendations for your lowest category. | #8b5cf6 |
| D | 40-54 | Struggling | ⚠️ | Strong impostor feelings actively affecting your career. Take action — talk to a mentor, therapist, or trusted colleague. | #f59e0b |
| F | <40 | Intense | 😰 | Severe impostor phenomenon. Professional support is recommended. You are not alone — many successful people feel this way. | #ef4444 |

## Categories

### A: Competence Doubt (Weight: 0.30, Icon: 🧠)
| ID | Question | 
|----|----------|
| A1 | I feel confident in my technical abilities when starting a new project |
| A2 | I believe I have the skills required for my current role |
| A3 | I trust my own judgment when making technical decisions |
| A4 | I feel I deserve the recognition I receive at work |
| A5 | I compare myself to others and feel I measure up |
| A6 | I accept compliments about my work without dismissing them |

### B: Attribution (Weight: 0.25, Icon: 🎯)
| ID | Question |
|----|----------|
| B1 | I believe my successes are due to my own skills and effort |
| B2 | I think my achievements are repeatable, not just one-time flukes |
| B3 | I feel I earned my position through merit |
| B4 | When I succeed, I attribute it to my preparation and hard work |
| B5 | I believe I can reproduce my successes in the future |
| B6 | I feel my career progress is a result of my competence |

### C: Perfectionism (Weight: 0.25, Icon: ✨)
| ID | Question |
|----|----------|
| C1 | I feel satisfied with my work even when it's not perfect |
| C2 | I accept that making mistakes is part of learning |
| C3 | I can submit work that is "good enough" without excessive revision |
| C4 | I am comfortable asking for help when I'm stuck |
| C5 | I set realistic expectations for myself at work |
| C6 | I can celebrate progress without fixating on what's unfinished |

### D: Disclosure (Weight: 0.20, Icon: 🙈)
| ID | Question |
|----|----------|
| D1 | I feel comfortable sharing my opinions in meetings |
| D2 | I can honestly discuss my career achievements with others |
| D3 | I feel I can be myself at work without fear of exposure |
| D4 | I speak up about my contributions during team discussions |
| D5 | I am open about my knowledge gaps without feeling ashamed |
| D6 | I feel I belong in my professional community |

## Recommendations

### Competence Doubt (🧠)
| Score | Recommendation |
|-------|---------------|
| ≤40 | Your self-doubt is holding you back. Start a "wins log" — write down 3 things you accomplished each day. Review it weekly. Ask your manager for specific, positive feedback. The evidence is real, even if it doesn't feel like it. |
| ≤70 | You have moderate self-doubt. Fight it with data: track your completed projects, positive feedback, and metrics. When you catch yourself comparing, ask "what evidence do I have?" instead of spiraling. |
| ≤100 | You trust your abilities. Keep it up by staying in learning mode — confidence comes from competence, and competence comes from continuous growth. |

### Attribution (🎯)
| Score | Recommendation |
|-------|---------------|
| ≤40 | You attribute your success to luck or external factors. This is the classic impostor pattern. Practice rewriting your internal narrative: "I got this because I prepared" instead of "I got lucky." Keep a success journal with specific actions you took. |
| ≤70 | You sometimes discount your own role in success. Try: before a project, write down 3 things you'll do to make it succeed. After, compare your actions to the outcome. The connection is clearer when you track it. |
| ≤100 | You own your achievements. Help others see their own contributions — teaching attribution awareness reinforces it in yourself. |

### Perfectionism (✨)
| Score | Recommendation |
|-------|---------------|
| ≤40 | Perfectionism is paralyzing you. Set a timer for tasks and stop when it rings. Practice "good enough" deliberately — submit work that meets requirements but isn't perfect. The world won't end, and you'll gain time. |
| ≤70 | You have perfectionist tendencies. Pick one project this week where you deliberately stop at 80% completion. Notice the outcome. Most of the time, "good enough" is actually great. |
| ≤100 | You have healthy standards. Watch for situations where you're tempted to over-polish. Remember: done is better than perfect. |

### Disclosure (🙈)
| Score | Recommendation |
|-------|---------------|
| ≤40 | You hide your contributions and avoid visibility. This reinforces the impostor cycle. Start small: share one opinion in a meeting, or write one Slack message about your work. Visibility builds belonging. |
| ≤70 | You're somewhat reserved about your achievements. Try: in your next 1:1, lead with a win. Practice saying "I did X and it resulted in Y." It feels awkward at first, but it gets easier. |
| ≤100 | You're open about your work and contributions. Use your comfort to create space for others — ask quieter teammates for their input, celebrate their wins publicly. |

## Scoring Simulation

| Scenario | CD (30%) | Att (25%) | Perf (25%) | Disc (20%) | Total | Grade |
|----------|-----------|-----------|-----------|------------|-------|-------|
| All 5s | 30.0 | 25.0 | 25.0 | 20.0 | 100 | A ✅ |
| All 4s | 24.0 | 20.0 | 20.0 | 16.0 | 80 | B ✅ |
| Mix (4,3,4,3) | 24.0 | 15.0 | 20.0 | 12.0 | 71 | B ✅ |
| All 3s | 18.0 | 15.0 | 15.0 | 12.0 | 60 | C ✅ |
| Mix (2,3,2,2) | 12.0 | 15.0 | 10.0 | 8.0 | 45 | D ✅ |
| All 1s | 6.0 | 5.0 | 5.0 | 4.0 | 20 | F ✅ |