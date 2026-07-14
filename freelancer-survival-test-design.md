# Freelancer Survival Assessment — Design Document

## 1. Overview

- **Test ID:** `freelancer-survival`
- **Title:** 💪 Freelancer Survival Assessment
- **Icon:** 💪
- **Subtitle:** `20-question test — Client Management, Feast-Famine, Boundaries, Taxes`
- **Description:** How well are you equipped to survive and thrive as a freelancer? Measure your readiness across 4 critical survival dimensions.
- **Target Audience:** Freelancers, independent contractors, gig workers, solopreneurs — growing audience of professionals navigating self-employment.

## 2. Archetypes (Grade-Based Result Types)

Since this is a readiness/skill assessment, the grade bands serve as result types:

| # | Grade | Label | Short Description |
|---|-------|-------|-------------------|
| 1 | A (85+) | 🏗️ Freelance Architect | Sustainable, resilient freelance business |
| 2 | B (70-84) | 🌟 Thriving Freelancer | Solid foundation with minor gaps |
| 3 | C (55-69) | ⚠️ Surviving Freelancer | Getting by but vulnerable |
| 4 | D (40-54) | 🔴 Struggling Freelancer | Multiple critical gaps |
| 5 | F (<40) | 🌱 Freelance Newcomer | Starting from scratch |

## 3. Categories (Dimensions)

| ID | Name | Icon | Weight | Description |
|----|------|------|--------|-------------|
| A | Client Management | 🧑‍💼 | 0.30 | Getting & keeping clients, difficult conversations, contracts, referrals |
| B | Feast-Famine | 📈↕️ | 0.25 | Income stability, savings, retainer income, diversification |
| C | Boundaries | 🧱 | 0.25 | Work hours, scope creep, saying no, time off |
| D | Taxes | 💰 | 0.20 | Tax savings, obligations, record-keeping, professional help |

**Weight validation:** 0.30 + 0.25 + 0.25 + 0.20 = 1.0 ✅

## 4. Question Discrimination Matrix

| Question | Category | Discriminates Between |
|----------|----------|----------------------|
| A1 — client acquisition system | Client Mgmt | Has reliable pipeline vs relies on luck |
| A2 — firing difficult clients | Client Mgmt | Strong boundaries vs tolerates bad clients |
| A3 — contracts before projects | Client Mgmt | Professional systems vs handshake agreements |
| A4 — asking for referrals | Client Mgmt | Growth mindset vs reactive |
| A5 — handling difficult convos | Client Mgmt | Confident communicator vs avoids conflict |
| B1 — 3-month savings buffer | Feast-Famine | Financially prepared vs living month-to-month |
| B2 — retainer income | Feast-Famine | Predictable revenue vs unpredictable |
| B3 — proactive marketing in slow times | Feast-Famine | Proactive vs passive/panicked |
| B4 — income predictability | Feast-Famine | Financial visibility vs chaos |
| B5 — diversified income streams | Feast-Famine | Resilient vs single-client dependent |
| C1 — working hours | Boundaries | Structured vs always-on |
| C2 — saying no to scope creep | Boundaries | Assertive vs people-pleaser |
| C3 — weekends off | Boundaries | Work-life separation vs merged |
| C4 — communication of availability | Boundaries | Clear expectations vs ambiguous |
| C5 — regular time off | Boundaries | Sustainable vs burnout track |
| D1 — setting aside tax money | Taxes | Disciplined vs spend-first |
| D2 — knows tax obligations | Taxes | Knowledgeable vs avoidant |
| D3 — organized records year-round | Taxes | Systematic vs tax-time scramble |
| D4 — professional tax help | Taxes | Invests in compliance vs DIY guessing |
| D5 — estimated quarterly payments | Taxes | Compliant vs penalties risk |

**Coverage check:** Each category has 5 questions → each archetype (grade band) is determined by overall score across all categories. ✅

## 5. Questions

### Category A: Client Management (Weight: 30%)
| ID | Text | Targets |
|----|------|---------|
| A1 | I have a reliable system for consistently finding and attracting new clients | Pipeline readiness |
| A2 | I know when to fire a difficult client and have done so when necessary | Client selectivity |
| A3 | I write clear contracts and scope-of-work documents before starting every project | Professional foundation |
| A4 | I actively ask satisfied clients for referrals and receive them regularly | Growth engine |
| A5 | I handle client feedback, scope changes, and difficult conversations professionally and calmly | Communication skill |

### Category B: Feast-Famine (Weight: 25%)
| ID | Text | Targets |
|----|------|---------|
| B1 | I maintain a financial safety net of at least 3 months of living expenses | Emergency buffer |
| B2 | I have recurring or retainer income that covers my baseline monthly expenses | Income stability |
| B3 | During slow periods, I proactively market myself rather than waiting and worrying | Proactive mindset |
| B4 | My income is predictable enough that I can estimate my earnings for the next 3 months | Financial visibility |
| B5 | I have diversified income streams and am not reliant on a single client for most of my income | Risk distribution |

### Category C: Boundaries (Weight: 25%)
| ID | Text | Targets |
|----|------|---------|
| C1 | I set clear working hours and stick to them consistently | Time structure |
| C2 | I say no to scope creep and unreasonable client requests without guilt | Assertiveness |
| C3 | I take weekends off and fully disconnect from work | Recovery |
| C4 | I communicate my availability and response times clearly to every new client | Expectation setting |
| C5 | I take regular vacations or breaks without fear of losing clients | True rest |

### Category D: Taxes (Weight: 20%)
| ID | Text | Targets |
|----|------|---------|
| D1 | I set aside money for taxes from every payment I receive before spending any of it | Tax discipline |
| D2 | I know my tax obligations — deadlines, rates, brackets, and deductible expenses | Knowledge |
| D3 | I keep organized financial records throughout the year (not just at tax season) | Record-keeping |
| D4 | I work with a tax professional or use accounting software to manage my freelance taxes | Professional support |
| D5 | I make estimated quarterly tax payments on time (if required in my jurisdiction) | Compliance |

### Scale: 1 (Never / Strongly Disagree) → 5 (Always / Strongly Agree)

## 6. Grade Bands

| Min% | Grade | Label | Description | Prob | Color |
|------|-------|-------|-------------|------|-------|
| 85 | A | 🏗️ Freelance Architect | You've built a sustainable, resilient freelance business. Strong systems across client acquisition, financial stability, personal boundaries, and tax compliance keep you protected from the most common freelancer failures. You're in the top tier — most freelancers never reach this level. Keep mentoring others, raising your rates, and building passive income streams. Your freelance career is built to last. | Survival: Architect | #10b981 |
| 70 | B | 🌟 Thriving Freelancer | Solid survivor with one or two areas that need attention. Most freelancers are still in feast-famine chaos while you've built stability. Identify your lowest category and create a 90-day improvement plan. Closing those gaps moves you from 'thriving' to 'architect' level — and increases your lifetime freelance earnings by tens of thousands. | Survival: Strong | #3b82f6 |
| 55 | C | ⚠️ Surviving Freelancer | You're getting by, but one major client loss or emergency could derail everything. The survival gaps are real, but fixable. Focus on your weakest category first — that single improvement will have the biggest impact. A 3-month savings buffer alone moves most freelancers from 'surviving' to 'thriving'. | Survival: Moderate | #f59e0b |
| 40 | D | 🔴 Struggling Freelancer | Multiple survival gaps are actively hurting your freelance career. The feast-famine cycle, weak boundaries, or tax problems are costing you money and peace of mind. Pick ONE category and commit to 3 specific actions this month — not all four at once. Small consistent wins build momentum. Many successful freelancers started exactly where you are. | Survival: At Risk | #ef4444 |
| 0 | F | 🌱 Freelance Newcomer | Critical gaps across all survival dimensions. The good news: freelancing is a learnable skill, and every dimension is improvable. Start with two changes that will have the highest impact: (1) build a 3-month savings buffer (start with $50/week), and (2) set non-negotiable working hours. These two alone will dramatically improve your survival odds and reduce the stress that drives most freelancers back to regular employment. | Survival: Critical | #dc2626 |

## 7. Category Recommendations

### Category A: Client Management (30%)
| Max Score | Recommendation |
|-----------|---------------|
| 40 | Your client pipeline is unreliable, which creates feast-famine pressure. Start with: define your ideal client profile, create a simple outreach system (3 cold outreaches/week), and write a contract template for every project. One referral client generates 3x the lifetime value of a cold lead — so start asking satisfied clients for referrals this week. |
| 70 | You have some client systems but they're inconsistent. Strengthen your weakest area: if you're good at acquisition but bad at firing bad clients, create a 'client red flag' checklist. If contracts are missing, use a template tool like HelloSign or PandaDoc. Refining one system per quarter compounds into serious income stability. |
| 100 | Your client management is a competitive advantage. Focus on premium positioning — raise rates for your best clients, build a referral-only pipeline, and systematize your onboarding. At this level, your time is better spent mentoring than managing. |

### Category B: Feast-Famine (25%)
| Max Score | Recommendation |
|-----------|---------------|
| 40 | The feast-famine cycle controls your life. This is the #1 freelancer killer. Immediate action: open a separate savings account, auto-transfer 10% of every payment into it, and don't touch it until you have 3 months of expenses saved. Even $50/week builds a $2,600 buffer in a year. Without this, one slow month can end your freelance career. |
| 70 | You have some financial stability but feast-famine still threatens. Focus on: convert one project client to a retainer (even a small one), build your pipeline to 4-6 weeks of visibility, and increase your savings rate to 20%. Predictable income is freedom. |
| 100 | Income stability is your superpower. Use it to take strategic risks — invest in courses, tools, or marketing that you couldn't afford in feast-famine mode. Consider building passive income products (digital products, templates, courses) to supplement client work. |

### Category C: Boundaries (25%)
| Max Score | Recommendation |
|-----------|---------------|
| 40 | Weak boundaries are burning you out. Without clear limits, freelancing becomes a 24/7 job with no off switch — and that's unsustainable. Immediate steps: define non-negotiable work hours, turn off notifications after hours, and include response-time expectations in your contract. Freelancers without boundaries typically burn out within 2 years. |
| 70 | You have some boundaries but they break under pressure. When a big client asks for 'just one more thing' on Friday night, you say yes. Strengthen your enforcement: prepare polite refusal scripts in advance, and set an autoresponder for evenings and weekends. |
| 100 | Your boundaries protect your time and energy — this is rare and valuable. Now use that protected time strategically: invest in skill development, networking, or high-value work instead of just 'more hours'. Model good boundaries for your peers. |

### Category D: Taxes (20%)
| Max Score | Recommendation |
|-----------|---------------|
| 40 | Taxes are a ticking time bomb for your freelance business. Late payments, missed deadlines, and disorganized records can result in penalties that eat 10-20% of your annual income. Start today: open a separate tax savings account, set aside 25-30% of every payment, and schedule a consultation with a freelance-friendly accountant. Most tax disasters are caused by avoidance, not complexity. |
| 70 | You have basic tax awareness but gaps exist. If you're not making quarterly estimated payments (where required), you're building a year-end surprise. If records are disorganized, use a tool like FreshBooks, QuickBooks Self-Employed, or a simple spreadsheet — updated weekly, not yearly. |
| 100 | Your tax systems are solid. Now optimize: work with a CPA who specializes in freelancers to find deductions you're missing (home office, equipment, software, education, health insurance). Proper tax optimization saves 5-15% annually — that's real money. |

## 8. Validation

### Perfect Score (all 5s)
- Each category: 25/25 × 100 = 100%
- Total: (100 × 0.30) + (100 × 0.25) + (100 × 0.25) + (100 × 0.20) = 30 + 25 + 25 + 20 = **100**
- Expected: **A (Freelance Architect)** ✅

### Worst Score (all 1s)
- Each category: 5/25 × 100 = 20%
- Total: (20 × 0.30) + (20 × 0.25) + (20 × 0.25) + (20 × 0.20) = 6 + 5 + 5 + 4 = **20**
- Expected: **F (Freelance Newcomer)** ✅

### Mixed Score (all 3s)
- Each category: 15/25 × 100 = 60%
- Total: (60 × 0.30) + (60 × 0.25) + (60 × 0.25) + (60 × 0.20) = 18 + 15 + 15 + 12 = **60**
- Expected: **C (Surviving Freelancer)** ✅

### Mixed Score (mostly 4s, some 3s)
- Client Mgmt: 3,4,3,4,3 → 17/25 = 68%
- Feast-Famine: 4,3,4,3,3 → 17/25 = 68%
- Boundaries: 3,3,4,4,3 → 17/25 = 68%
- Taxes: 4,3,4,2,3 → 16/25 = 64%
- Total: (68 × 0.30) + (68 × 0.25) + (68 × 0.25) + (64 × 0.20) = 20.4 + 17 + 17 + 12.8 = **67.2**
- Expected: **C (Surviving Freelancer)** — just below B threshold ✅

### Mixed Score (mostly 4s and 5s)
- Client Mgmt: 4,5,4,5,4 → 22/25 = 88%
- Feast-Famine: 4,4,5,4,4 → 21/25 = 84%
- Boundaries: 5,4,4,5,4 → 22/25 = 88%
- Taxes: 4,4,5,3,4 → 20/25 = 80%
- Total: (88 × 0.30) + (84 × 0.25) + (88 × 0.25) + (80 × 0.20) = 26.4 + 21 + 22 + 16 = **85.4**
- Expected: **A (Freelance Architect)** — just barely A ✅

**Validation Conclusion:** All scoring scenarios produce expected grades. Weights and grade bands are correct.
