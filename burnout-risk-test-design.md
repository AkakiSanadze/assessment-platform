# Burnout Risk Assessment — Test Design

## Overview
- **ID:** `burnout-risk`
- **Title:** Burnout Risk Assessment
- **Icon:** 🔥
- **Description:** Measure your burnout risk across 4 dimensions — Exhaustion, Cynicism, Efficacy, and Recovery. Designed for tech industry professionals.
- **Subtitle:** 25-question test — Exhaustion, Cynicism, Efficacy, Recovery
- **Footer:** Based on Maslach Burnout Inventory (MBI) framework — extended with Recovery dimension
- **LANG:** en
- **Target audience:** Tech industry professionals (developers, engineers, managers, designers)
- **Total questions:** 25
- **Scale:** 1-5 (1=Never, 5=Always — where 5 = healthy behavior)

## Archetypes (Grade Bands)

| Grade | Range | Label | Emoji | Description | Color |
|-------|-------|-------|-------|-------------|-------|
| A | 85+ | Thriving | 🔋 | Low burnout risk, strong recovery habits. You maintain energy, engagement, and effectiveness. Keep prioritizing recovery and boundaries. | #10b981 |
| B | 70-84 | Balanced | ⚡ | Manageable stress with good self-awareness. You have healthy habits but watch for early warning signs — especially in your lowest category. | #3b82f6 |
| C | 55-69 | At Risk | 🌱 | Early signs of burnout are present. One or more dimensions need attention. Pick your lowest category and start with the recommendations below. | #f59e0b |
| D | 40-54 | High Risk | ⚠️ | Active burnout symptoms. You need to take action — reduce workload, strengthen boundaries, prioritize recovery. Consider speaking with a manager or therapist. | #ef4444 |
| F | <40 | Severe Burnout | 🔥 | Critical burnout risk. Professional support is strongly recommended. Talk to a healthcare provider, take time off if possible, and don't try to push through alone. | #dc2626 |

## Categories

### A: Exhaustion (Weight: 0.30, Icon: 😰)
| ID | Question | Points Toward |
|----|----------|--------------|
| A1 | I feel energized when I start my workday | A vs D/F |
| A2 | I sleep well and wake up feeling rested | A vs D/F |
| A3 | I have enough physical energy to get through my workday | A vs D/F |
| A4 | I rarely feel emotionally drained at work | A vs D/F |
| A5 | I can concentrate on my tasks without mental fatigue | A vs D/F |
| A6 | I don't feel tired even after a full day of work | A vs D/F |
| A7 | I bounce back quickly from stressful work situations | A vs D/F |

### B: Cynicism (Weight: 0.25, Icon: 🧊)
| ID | Question | Points Toward |
|----|----------|--------------|
| B1 | I find meaning and purpose in my work | B vs D/F |
| B2 | I care about the quality of my work output | B vs D/F |
| B3 | I feel enthusiastic about my work projects | B vs D/F |
| B4 | I believe my work makes a positive impact | B vs D/F |
| B5 | I am interested in learning new skills for my job | B vs D/F |
| B6 | I feel connected to my team and colleagues | B vs D/F |

### C: Efficacy (Weight: 0.25, Icon: 💪)
| ID | Question | Points Toward |
|----|----------|--------------|
| C1 | I feel effective in my role at work | C vs D/F |
| C2 | I consistently meet my work goals and deadlines | C vs D/F |
| C3 | I handle work challenges with confidence | C vs D/F |
| C4 | I receive positive feedback about my work performance | C vs D/F |
| C5 | I feel I contribute meaningfully to my team's success | C vs D/F |
| C6 | I can solve problems that come up at work | C vs D/F |

### D: Recovery (Weight: 0.20, Icon: 🧘)
| ID | Question | Points Toward |
|----|----------|--------------|
| D1 | I disconnect from work completely during time off | D vs D/F |
| D2 | I maintain clear boundaries between work and personal life | D vs D/F |
| D3 | I take regular breaks during the workday | D vs D/F |
| D4 | I have hobbies and activities outside of work | D vs D/F |
| D5 | I use my vacation days and actually rest | D vs D/F |
| D6 | I practice habits that help me recharge (exercise, meditation, etc.) | D vs D/F |

## Recommendations

### Exhaustion (😰)
| Score | Recommendation |
|-------|---------------|
| ≤40 | Your energy levels are critically low. Start with: 7+ hours of sleep per night, 5-minute breathing breaks every 2 hours, and one "no-meeting" day per week. See a doctor if fatigue persists. |
| ≤70 | You have some energy reserves but they're depleting. Try: a consistent sleep schedule, regular movement breaks, and reducing context-switching. Guard your focus time. |
| ≤100 | You maintain good energy levels. Keep your sleep hygiene, exercise routine, and stress-management habits. Watch for early signs of fatigue. |

### Cynicism (🧊)
| Score | Recommendation |
|-------|---------------|
| ≤40 | You feel disconnected from your work. Try: reconnect with why you chose this field, talk to your manager about meaningful projects, or find a mentor. Consider a role change if this persists. |
| ≤70 | You're somewhat engaged but could be more connected. Focus on: celebrating small wins, connecting with colleagues, and finding one aspect of work you genuinely enjoy. |
| ≤100 | You find meaning in your work. Keep nurturing your professional relationships and curiosity. Share your enthusiasm — it's contagious. |

### Efficacy (💪)
| Score | Recommendation |
|-------|---------------|
| ≤40 | You doubt your effectiveness at work. Start with: document your wins (even small ones), ask for regular feedback, break large tasks into smaller achievable steps. Impostor syndrome is real — talk about it. |
| ≤70 | You feel somewhat effective but have room to grow. Invest in skill development, seek stretch assignments, and track your progress over time. Confidence builds with evidence. |
| ≤100 | You feel capable and effective. Keep taking on challenges that stretch you. Mentor others — teaching reinforces your own mastery. |

### Recovery (🧘)
| Score | Recommendation |
|-------|---------------|
| ≤40 | You rarely disconnect from work. This is the most dangerous pattern. Set hard boundaries: no work email after 7pm, use vacation days, and schedule non-negotiable personal time. Your brain needs rest to perform. |
| ≤70 | You have some recovery habits but they're inconsistent. Pick one boundary (e.g., no laptop at dinner) and commit to it for 30 days. Build from there. |
| ≤100 | You prioritize recovery well. Keep your boundaries strong and model healthy habits for your team. You're preventing burnout, not just treating it. |

## Scoring Simulation

| Scenario | Exh (30%) | Cyn (25%) | Eff (25%) | Rec (20%) | Total | Grade |
|----------|-----------|-----------|-----------|-----------|-------|-------|
| All 5s | 30.0 | 25.0 | 25.0 | 20.0 | 100 | A ✅ |
| All 4s | 24.0 | 20.0 | 20.0 | 16.0 | 80 | B ✅ |
| Mix (4,3,4,3) | 24.0 | 15.0 | 20.0 | 12.0 | 71 | B ✅ |
| All 3s | 18.0 | 15.0 | 15.0 | 12.0 | 60 | C ✅ |
| Mix (2,3,2,2) | 12.0 | 15.0 | 10.0 | 8.0 | 45 | D ✅ |
| All 1s | 6.0 | 5.0 | 5.0 | 4.0 | 20 | F ✅ |