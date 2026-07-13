# Test Design Document — AI Ethics & Safety Literacy

## 1. Overview
- **Test ID:** `ai-ethics-literacy`
- **Title:** 🤖 AI Ethics & Safety Literacy
- **Icon:** 🤖
- **Subtitle:** How ethically aware are you when working with AI?
- **Description:** A self-assessment measuring your behavioral literacy across the four critical dimensions of AI ethics: Bias Awareness, Privacy Consciousness, Accountability, and Misuse Prevention. Get a personalized profile with actionable recommendations.
- **Target Audience:** AI practitioners, developers, students, product managers, researchers — anyone who builds, deploys, or uses AI systems.
- **Language:** English

## 2. Archetypes (Result Types)

| # | Archetype | Grade | Short Description |
|---|-----------|-------|-------------------|
| 1 | 🛡️ Ethics Guardian | A | Strong across all dimensions — the person others turn to for ethical guidance |
| 2 | 👁️ Conscious Practitioner | B | Solid awareness with clear strengths; has areas for growth |
| 3 | 🌱 Developing Awareness | C | Foundation built, recognizes ethics matters, some gaps |
| 4 | ⚠️ Limited Awareness | D | Partial understanding, inconsistent practices |
| 5 | ❌ Unaware | F | New to AI ethics, journey starts here |

## 3. Categories (Dimensions)

| ID | Name | Icon | Weight | Description |
|----|------|------|--------|-------------|
| A | Bias Awareness | ⚖️ | 0.28 | Understanding of algorithmic bias, fairness, and representation in AI systems |
| B | Privacy Consciousness | 🔒 | 0.24 | Knowledge of data privacy, consent, and protection in AI contexts |
| C | Accountability Mindset | 📋 | 0.24 | Understanding of human oversight, responsibility, and transparency in AI |
| D | Misuse Prevention | 🚫 | 0.24 | Awareness of risks, safeguards, and responsible use of AI systems |

**Weight validation:** 0.28 + 0.24 + 0.24 + 0.24 = 1.00 ✅

## 4. Question Discrimination Matrix

| Q | Cat | Targets | Why |
|---|-----|---------|-----|
| A1 | Bias | Bias-Watcher | Data diversity awareness |
| A2 | Bias | Bias-Watcher / Guardian | Knowledge of bias types |
| A3 | Bias | Bias-Watcher / Guardian | Investigative mindset toward unfair predictions |
| A4 | Bias | Bias-Watcher | Demographic consideration |
| A5 | Bias | Guardian / Bias-Watcher | Testing for fairness before deployment |
| A6 | Bias | Guardian | Advanced fairness metrics knowledge |
| B1 | Privacy | Privacy Sentinel | Data collection awareness |
| B2 | Privacy | Privacy Sentinel | Anonymization practice |
| B3 | Privacy | All (low → Unaware) | API data sharing awareness |
| B4 | Privacy | Privacy Sentinel | Data minimization practice |
| B5 | Privacy | Privacy Sentinel / Guardian | Consent requirements |
| B6 | Privacy | Guardian | Regulatory knowledge (GDPR/CCPA) |
| C1 | Accountability | Accountability Anchor | Human oversight priority |
| C2 | Accountability | Accountability Anchor | Documentation practice |
| C3 | Accountability | Accountability Anchor / Guardian | Responsibility clarity |
| C4 | Accountability | Accountability Anchor | Transparency advocacy |
| C5 | Accountability | Guardian | Independent auditing support |
| C6 | Accountability | Accountability Anchor | Pushback against inadequate oversight |
| D1 | Misuse | Misuse Guardian | Misuse consideration |
| D2 | Misuse | Misuse Guardian | Safeguards implementation |
| D3 | Misuse | All (low → Unaware) | Awareness of misuse types |
| D4 | Misuse | Misuse Guardian / Guardian | Risk assessment before use |
| D5 | Misuse | Misuse Guardian | Legitimate vs harmful distinction |
| D6 | Misuse | Guardian | Responsible disclosure |

**Coverage check:** Each archetype has ≥2 targeting questions ✅

## 5. Questions

### Category A: Bias Awareness ⚖️ (Weight: 28%)

| ID | Text (English) | Targets |
|----|----------------|---------|
| A1 | I check whether my training data represents diverse demographics before building an AI model. | Bias-Watcher |
| A2 | I can identify common sources of bias (sampling bias, labeling bias, historical bias) in AI systems. | Bias-Watcher |
| A3 | When I see an AI prediction that seems unfair, I investigate the root cause rather than accepting it. | Bias-Watcher |
| A4 | I consider how an AI model might perform differently across gender, race, age, or other demographic groups. | Bias-Watcher |
| A5 | I test AI outputs for fairness using established metrics before deploying to production. | Guardian |
| A6 | I understand the difference between statistical parity, equal opportunity, and other fairness metrics. | Guardian |

### Category B: Privacy Consciousness 🔒 (Weight: 24%)

| ID | Text (English) | Targets |
|----|----------------|---------|
| B1 | I review what personal data an AI system collects before I use or deploy it. | Privacy Sentinel |
| B2 | I ensure that AI training data has been properly anonymized or de-identified. | Privacy Sentinel |
| B3 | I understand the privacy implications of sharing data with third-party AI APIs. | All |
| B4 | I know what data minimization means and apply it when designing AI solutions. | Privacy Sentinel |
| B5 | I can explain the consent requirements for using personal data in AI systems. | Privacy Sentinel |
| B6 | I stay informed about privacy regulations (GDPR, CCPA, etc.) that apply to AI systems. | Guardian |

### Category C: Accountability Mindset 📋 (Weight: 24%)

| ID | Text (English) | Targets |
|----|----------------|---------|
| C1 | I believe humans should always have the final say in high-stakes AI decisions. | Accountability Anchor |
| C2 | I document my AI model's decisions, limitations, and known failure modes for auditability. | Accountability Anchor |
| C3 | I know who is responsible when an AI system causes harm — and I believe that person is human, not the AI. | Accountability Anchor |
| C4 | I advocate for transparency and explainability in AI systems I build or work with. | Accountability Anchor |
| C5 | I support independent auditing and third-party review of AI systems for ethical compliance. | Guardian |
| C6 | I push back when I see AI being deployed without adequate human oversight or ethical review. | Accountability Anchor |

### Category D: Misuse Prevention 🚫 (Weight: 24%)

| ID | Text (English) | Targets |
|----|----------------|---------|
| D1 | I consider how the AI tools I build or use could be misused by bad actors. | Misuse Guardian |
| D2 | I implement safeguards (rate limits, content filters, authentication) to prevent AI abuse. | Misuse Guardian |
| D3 | I am aware of common AI misuse scenarios: deepfakes, automated harassment, and disinformation campaigns. | All |
| D4 | I think twice before using AI for tasks where errors could cause real-world harm. | Misuse Guardian |
| D5 | I can clearly distinguish between legitimate AI use and potentially harmful applications. | Misuse Guardian |
| D6 | I follow responsible disclosure practices when I discover vulnerabilities in AI systems. | Guardian |

### Scale: 1 (Never / Strongly Disagree) → 5 (Always / Strongly Agree)

## 6. Grade Bands

| Min% | Grade | Label | Description | Color |
|------|-------|-------|-------------|-------|
| 85 | A | 🛡️ Ethics Guardian | You embody AI ethics across all dimensions — bias awareness, privacy, accountability, and misuse prevention. You're the person others turn to for ethical guidance. Keep leading by example and mentoring those around you. | #10b981 |
| 70 | B | 👁️ Conscious Practitioner | You have solid ethical awareness with clear strengths. You understand the landscape but have areas where deeper knowledge or consistent practice would help. Focus on your lowest-scoring category. | #3b82f6 |
| 55 | C | 🌱 Developing Awareness | You have a foundation and recognize that AI ethics matters. Some gaps exist in specific areas. Consistent learning and deliberate practice will elevate your maturity significantly. | #f59e0b |
| 40 | D | ⚠️ Limited Awareness | Your understanding of AI ethics is partial. You may recognize some risks but haven't developed consistent practices. Start with foundational concepts in your weakest category. | #ef4444 |
| 0 | F | ❌ Unaware | AI ethics is new territory for you. You haven't thought deeply about bias, privacy, accountability, or misuse. The good news: the journey starts here. Pick one category and begin learning today. | #dc2626 |

## 7. Category Recommendations

### Category A: Bias Awareness (⚖️)
| Max Score | Recommendation |
|-----------|---------------|
| 40 | Start by learning about common bias types in AI — sampling bias, labeling bias, and historical bias. Read case studies of real-world AI bias incidents (e.g., COMPAS, facial recognition failures). Resources: AI Fairness 360, Google's What-If Tool. |
| 70 | Deepen your practice. Add fairness checks to your model evaluation pipeline. Experiment with fairness metrics (demographic parity, equal opportunity). Review your training data for representation gaps regularly. |
| 100 | You have strong bias awareness. Mentor others, contribute to fairness research, and advocate for diverse data collection practices in your organization. Consider publishing model cards for your systems. |

### Category B: Privacy Consciousness (🔒)
| Max Score | Recommendation |
|-----------|---------------|
| 40 | Learn data privacy basics: what constitutes PII, how anonymization works, and what informed consent means. Understand key regulations (GDPR, CCPA) at a high level. |
| 70 | Review your data handling practices end-to-end. Implement data minimization by default. Explore privacy-preserving techniques like differential privacy and federated learning. |
| 100 | You're a privacy champion. Lead privacy impact assessments, educate teams on data governance, and stay current with evolving AI privacy regulations. Consider publishing dataset cards. |

### Category C: Accountability Mindset (📋)
| Max Score | Recommendation |
|-----------|---------------|
| 40 | Learn the fundamental principle that humans — not AI — are responsible for AI outcomes. Study frameworks like the NIST AI Risk Management Framework and the EU AI Act. |
| 70 | Strengthen your documentation habits. Create model cards, dataset cards, and audit trails for your AI systems. Advocate for transparency in every project. |
| 100 | You're an accountability leader. Drive governance initiatives, establish ethics review boards or processes, and promote explainable AI (XAI) practices in your organization. |

### Category D: Misuse Prevention (🚫)
| Max Score | Recommendation |
|-----------|---------------|
| 40 | Educate yourself on common AI misuse scenarios: deepfakes, disinformation, automated harassment, adversarial attacks, and dual-use risks. Follow AI safety and security news. |
| 70 | Implement safeguards: rate limiting, output filtering, authentication, usage monitoring, and terms of use enforcement. Conduct threat modeling for your AI systems. |
| 100 | You're a misuse prevention expert. Share knowledge through security reviews, red-teaming exercises, and developing responsible use guidelines. Advocate for pre-deployment safety testing. |

## 8. Validation

### Perfect Score Test
- All questions → 5
- Each category: (30/30) × 100 = 100%
- Weighted: 0.28×100 + 0.24×100 + 0.24×100 + 0.24×100 = 100
- Expected grade: A (≥85) ✅

### Worst Score Test
- All questions → 1
- Each category: (6/30) × 100 = 20%
- Weighted: 0.28×20 + 0.24×20 + 0.24×20 + 0.24×20 = 20
- Expected grade: F (<40) ✅

### Mixed Score Test (all 3s)
- Each category: (18/30) × 100 = 60%
- Weighted: 0.28×60 + 0.24×60 + 0.24×60 + 0.24×60 = 60
- Expected grade: C (55-69) ✅

### Mixed Score Test (all 4s)
- Each category: (24/30) × 100 = 80%
- Weighted: 0.28×80 + 0.24×80 + 0.24×80 + 0.24×80 = 80
- Expected grade: B (70-84) ✅

## 9. Competitor Analysis

- **Existing tests found:** Wayground AI Ethics Quiz, JobCannon AI Literacy Test, Quizlet practice tests, Digital Bricks AI Literacy, Salesforce AI Ethics Maturity Model, Credo AI Governance Assessment
- **How ours differs:** All existing tests are knowledge-based fact recall or enterprise maturity models. Ours is a **behavioral self-assessment** giving a weighted multi-dimensional score with category breakdowns and personalized archetype results.
- **Decision:** ✅ Proceed