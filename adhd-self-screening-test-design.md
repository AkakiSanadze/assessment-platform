# ADHD Self-Screening — Design Document

## 1. Overview
- **Test ID:** `adhd-self-screening`
- **Title:** 🧠 ADHD Self-Screening
- **Icon:** 🧠
- **Subtitle:** "20-question test — Focus, Hyperactivity, Executive Function, Coping"
- **Description:** "A self-awareness tool to understand your patterns of attention, energy, organization, and coping strategies. Not a diagnostic tool — for personal insight only."
- **Target Audience:** Adults curious about their ADHD-related patterns who want self-awareness, not clinical diagnosis.

## 2. Archetypes (Result Types)
Since this is a dimensional screening (not personality typing), the archetypes map to awareness/self-management levels:

| # | Archetype | Grade | Label | Description |
|---|-----------|-------|-------|-------------|
| 1 | **Self-Aware Navigator** | A | 🧭 Self-Aware Navigator | Strong self-awareness + effective strategies |
| 2 | **Conscious Adaptor** | B | 🌱 Conscious Adaptor | Aware of challenges, some strategies work |
| 3 | **Emerging Awareness** | C | 🔍 Emerging Awareness | Starting to recognize patterns, strategies developing |
| 4 | **Uncertain Explorer** | D | 🌫️ Uncertain Explorer | Many challenges, unclear patterns |
| 5 | **Overwhelmed** | F | 🌪️ Overwhelmed | Significant struggles, needs support |

## 3. Categories (Dimensions)

| ID | Name | Icon | Weight | Description |
|----|------|------|--------|-------------|
| A | **Focus** | 🎯 | 0.30 | Sustained attention, distraction resistance, listening, task completion |
| B | **Hyperactivity** | ⚡ | 0.25 | Physical restlessness, impulse control, mental racing, patience |
| C | **Executive Function** | 🧩 | 0.25 | Planning, organization, time management, task breakdown |
| D | **Coping** | 🛡️ | 0.20 | Strategies, support systems, self-compassion, lifestyle habits |

**Weight validation:** 0.30 + 0.25 + 0.25 + 0.20 = **1.0** ✓

## 4. Question Discrimination Matrix

| Question | Category | Discriminates Between | Why |
|----------|----------|----------------------|-----|
| A1 | Focus | Navigator/Adaptor vs Lower | Sustained attention is a core differentiator |
| A2 | Focus | Navigator vs Everyone | Active listening separates strong focus from moderate |
| A3 | Focus | All levels | Reading endurance is a clear signal |
| A4 | Focus | All levels | Task completion vs task-switching |
| A5 | Focus | Navigator/Adaptor vs Lower | Need for stimulation indicates severity |
| B1 | Hyperactivity | All levels | Physical restlessness continuum |
| B2 | Hyperactivity | All levels | Impulse control gradient |
| B3 | Hyperactivity | Navigator vs Others | Racing thoughts is a key signal |
| B4 | Hyperactivity | Navigator/Adaptor vs Lower | Patience under low-stimulation |
| B5 | Hyperactivity | All levels | Multi-tasking preference vs single focus |
| C1 | Exec Function | All levels | Procrastination + prioritization |
| C2 | Exec Function | Navigator/Adaptor vs Lower | Deadline management |
| C3 | Exec Function | All levels | Task breakdown ability |
| C4 | Exec Function | Emerging vs Lower | Physical organization continuum |
| C5 | Exec Function | Navigator vs Others | Time estimation meta-skill |
| D1 | Coping | All levels | Strategy awareness is fundamental |
| D2 | Coping | All levels | Overwhelm management |
| D3 | Coping | Navigator/Adaptor vs Lower | Support system reliance |
| D4 | Coping | All levels | Self-compassion differentiator |
| D5 | Coping | All levels | Lifestyle foundation |

**Coverage check:** Each archetype has ≥2 questions pointing toward it ✓

## 5. Questions

All questions are behavioral (not theoretical). Scale: 1 (Never) → 5 (Always).
Direction: 5 = Always = healthy/desirable behavior.

### Category A: Focus (Weight: 30%) 🎯
| ID | Text | Targets |
|----|------|---------|
| A1 | "I can maintain sustained attention on a single task for 30+ minutes without my mind wandering" | Navigator/Adaptor vs Lower |
| A2 | "When someone speaks to me, I listen fully without my attention drifting to other thoughts" | Navigator vs Others |
| A3 | "I can read a book or article from start to finish without needing to re-read paragraphs" | All levels |
| A4 | "I complete tasks without getting sidetracked by other tasks that catch my attention" | All levels |
| A5 | "I can work in a quiet environment without feeling the need for constant background stimulation" | Navigator/Adaptor vs Lower |

### Category B: Hyperactivity (Weight: 25%) ⚡
| ID | Text | Targets |
|----|------|---------|
| B1 | "I feel comfortable sitting still during meetings or meals without needing to fidget or move" | All levels |
| B2 | "I think carefully before speaking or acting, rather than acting on impulse" | All levels |
| B3 | "My mind feels calm and settled, not constantly racing with multiple thoughts" | Navigator vs Others |
| B4 | "I can wait patiently in lines or queues without feeling restless or agitated" | Navigator/Adaptor vs Lower |
| B5 | "I prefer one focused activity at a time rather than juggling many things at once" | All levels |

### Category C: Executive Function (Weight: 25%) 🧩
| ID | Text | Targets |
|----|------|---------|
| C1 | "I organize my tasks and schedule effectively without procrastinating on priorities" | All levels |
| C2 | "I consistently meet deadlines with time to spare" | Navigator/Adaptor vs Lower |
| C3 | "I break large projects into manageable steps and follow through on each step" | All levels |
| C4 | "I keep my physical space (desk, room, files) organized without letting clutter accumulate" | Emerging vs Lower |
| C5 | "I can estimate how long a task will take and plan accordingly" | Navigator vs Others |

### Category D: Coping (Weight: 20%) 🛡️
| ID | Text | Targets |
|----|------|---------|
| D1 | "I have specific strategies that help me stay focused and productive" | All levels |
| D2 | "When I feel overwhelmed by tasks, I use effective techniques to regain control" | All levels |
| D3 | "I have a support system (friends, family, or professionals) I can turn to for help" | Navigator/Adaptor vs Lower |
| D4 | "I practice self-compassion — I don't criticize myself harshly when I struggle with focus or organization" | All levels |
| D5 | "I regularly exercise, sleep well, and eat in ways that support my mental clarity" | All levels |

## 6. Grade Bands

| Min% | Grade | Label | Description | Prob (4th stat) | Color |
|------|-------|-------|-------------|-----------------|-------|
| 85 | A | 🧭 Self-Aware Navigator | You have a strong understanding of your cognitive patterns and effective strategies in place. You navigate challenges with awareness and resilience. Keep refining your systems — your self-knowledge is your superpower. | Awareness: High | #10b981 |
| 70 | B | 🌱 Conscious Adaptor | You recognize your challenges and many strategies work well. Some areas could benefit from additional tools. Focus on strengthening your coping mechanisms in areas where you scored lower. | Awareness: Good | #3b82f6 |
| 55 | C | 🔍 Emerging Awareness | You're starting to identify patterns in your focus, energy, and organization. Some challenges are clear, but strategies are still developing. Explore one new coping technique per week. | Awareness: Moderate | #f59e0b |
| 40 | D | 🌫️ Uncertain Explorer | Many aspects feel challenging and unclear. You may feel overwhelmed by daily demands. Consider journaling to track patterns — what times of day work best, what environments help, what drains you. | Awareness: Growing | #ef4444 |
| 0 | F | 🌪️ Overwhelmed | Daily life feels like a struggle — focus, organization, and restlessness are significant challenges. Please remember: this is a self-awareness tool, not a diagnosis. If daily life feels unmanageable, consider speaking with a healthcare professional who can provide personalized guidance. | Awareness: Starting | #dc2626 |

## 7. Category Recommendations

### Category A: Focus 🎯
| Max Score | Recommendation |
|-----------|---------------|
| 40 | "Try the Pomodoro Technique — 25 min focus, 5 min break. Start with just 2 cycles. Use a timer app to build the habit. Remove phone from the room during focus blocks." |
| 70 | "Your focus is functional but has room to grow. Identify your peak focus hours (morning? evening?) and schedule demanding tasks then. Reduce digital distractions with app blockers like Cold Turkey or Freedom." |
| 100 | "Strong attention control! Leverage this by tackling deep work first. Your focus is a foundation for quality output. Guard your focus time jealously — say no to unnecessary interruptions." |

### Category B: Hyperactivity ⚡
| Max Score | Recommendation |
|-----------|---------------|
| 40 | "Restlessness may be high. Try regular movement breaks — stand, stretch, or walk every 25 minutes. Fidget tools or standing desks can help channel energy. Practice the '3-second pause' before impulsive actions." |
| 70 | "You manage restlessness reasonably well. Physical activity (even 15 min walk) helps regulate energy. Practice pausing before decisions — 'sleep on it' for non-urgent choices." |
| 100 | "Excellent impulse control and calm presence. You may be a source of steady energy for others. Guard quiet time in your schedule — it's a resource, not empty space." |

### Category C: Executive Function 🧩
| Max Score | Recommendation |
|-----------|---------------|
| 40 | "External structure is your friend. Use calendars, to-do lists, and phone reminders for everything. Break tasks into 5-minute micro-steps. Apps like Todoist or TickTick can help. The 2-minute rule: if it takes <2 min, do it now." |
| 70 | "Organization is improving. Try weekly planning sessions — Sunday evening, 15 minutes. One habit: 'everything has a home' (physical and digital). Set 3 priorities per day, not 10." |
| 100 | "Strong planning and organization skills. You can mentor others. Keep one system simple — don't over-engineer what works. Use your skill to reduce friction for those who struggle." |

### Category D: Coping 🛡️
| Max Score | Recommendation |
|-----------|---------------|
| 40 | "Building coping skills is your priority. Start with ONE habit: 7+ hours sleep, daily movement, or 5 min mindfulness. Recovery is a skill, not a luxury. Consider tracking your mood and energy for 2 weeks to find patterns." |
| 70 | "You have some strategies but need resilience depth. Add one tool: journaling, therapy (if available), or a structured support group. Consistency matters more than intensity — 5 min daily beats 1 hour weekly." |
| 100 | "Your coping toolkit is strong — you bounce back well. Share what works with others. Stay vigilant: coping needs maintenance, not just acquisition. Check in with yourself monthly — what's working, what's slipping?" |

## 8. Validation

### Perfect Score Test (all 5s)
- Focus: 25/25 × 100 = 100% × 0.30 = 30
- Hyperactivity: 25/25 × 100 = 100% × 0.25 = 25
- Executive Function: 25/25 × 100 = 100% × 0.25 = 25
- Coping: 25/25 × 100 = 100% × 0.20 = 20
- **Total: 100 → Grade A ✓**

### Worst Score Test (all 1s)
- Focus: 5/25 × 100 = 20% × 0.30 = 6
- Hyperactivity: 5/25 × 100 = 20% × 0.25 = 5
- Executive Function: 5/25 × 100 = 20% × 0.25 = 5
- Coping: 5/25 × 100 = 20% × 0.20 = 4
- **Total: 20 → Grade F ✓**

### Mixed Score Test (all 3s)
- Focus: 15/25 × 100 = 60% × 0.30 = 18
- Hyperactivity: 15/25 × 100 = 60% × 0.25 = 15
- Executive Function: 15/25 × 100 = 60% × 0.25 = 15
- Coping: 15/25 × 100 = 60% × 0.20 = 12
- **Total: 60 → Grade C ✓**

### Edge Case (mix of 4s and 5s, ~4.2 avg)
- Each category ≈ 84% weighted → ~84 total → **Grade B ✓**

## 9. Competitor Analysis

- **Existing tests found:** ADHD-Test.org (ASRS), FocusBox (5 dims), MindMetrics (5 dims), FreeADHDTest.org (DSM-5)
- **How ours differs:**
  1. **Coping dimension** — No other test measures coping strategies as a separate category
  2. **Explicitly self-awareness, not diagnosis** — Framing is for personal insight
  3. **Actionable recommendations per category** — Not just scores
  4. **Question direction all positive** (5 = healthy) — Better user experience
- **Decision: Proceed** ✓

## 10. Visual Identity

- **Progress bar gradient:** `#6366f1 → #8b5cf6 → #14b8a6` (indigo→purple→teal) — Focus→Awareness→Growth
- **Results card:** `linear-gradient(135deg, #111827 0%, #1a2744 100%)` → change to `#1a1a2e` (deep navy)
- **4th stat label:** "Awareness Level" (not "Success Prob.")
- **selected-5 color:** Teal (#14b8a6) for growth/awareness theme
- **Nav brand:** "📋 Self-Assessment" (keep English)
