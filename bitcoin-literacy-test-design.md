# Test Design Document — Bitcoin Literacy Assessment

## 1. Overview
- **Test ID:** `bitcoin-literacy`
- **Title:** `₿ Bitcoin Literacy Assessment`
- **Icon:** `₿`
- **Subtitle:** `20-question self-assessment — Fundamentals, Economics, Technology, Security`
- **Description:** `How well do you really understand Bitcoin? Not about price — about what it is, how it works, and why it matters. 4 dimensions, 20 questions.`
- **Target Audience:** Anyone from curious beginners to seasoned Bitcoiners who want to honestly assess their Bitcoin literacy

## 2. Archetypes (Result Types)

| # | Archetype | Label | Short Description |
|---|-----------|-------|-------------------|
| 1 | **Bitcoin Maximalist** | A | Deep understanding: game theory, energy, monetary premium, Austrian economics, self-custody |
| 2 | **Informed Bitcoiner** | B | Knows fundamentals: halving, supply cap, mining, security model, can explain it to others |
| 3 | **Competent User** | C | Has used Bitcoin, knows basics of transactions and wallets, but gaps in deeper economics/tech |
| 4 | **Curious Beginner** | D | Heard about Bitcoin, knows it's "digital gold", but can't explain how or why it works |
| 5 | **Outsider** | F | Knows surface-level talking points, mostly from news headlines, confusion about fundamentals |

## 3. Categories (Dimensions)

| ID | Name | Icon | Weight | Description |
|----|------|------|--------|-------------|
| A | Core Fundamentals | ⛏️ | 0.30 | Supply cap, halving, mining, proof-of-work, decentralization, immutability |
| B | Economic Understanding | 📈 | 0.25 | Monetary policy, sound money, Austrian economics, inflation, store of value, network effects |
| C | Technical Literacy | 🔗 | 0.25 | Keys, addresses, transactions, UTXOs, mempool, confirmation times, blockchain structure |
| D | Security & Self-Custody | 🔒 | 0.20 | Seed phrases, hardware wallets, cold storage, scams, 2FA, risk management |

**Weight validation:** 0.30 + 0.25 + 0.25 + 0.20 = 1.0 ✅

## 4. Question Discrimination Matrix

| Question | Category | Discriminates Between | Why |
|----------|----------|----------------------|-----|
| A1 | A | Outsider vs Beginner | Knowing the 21M cap is the first step past headlines |
| A2 | A | Beginner vs Competent | Understanding halving mechanism shows deeper engagement |
| A3 | A | Competent vs Informed | Explaining PoW vs PoS shows technical depth |
| A4 | A | Competent vs Informed | Immutability understanding separates users from believers |
| A5 | A | Informed vs Maximalist | Game theory of mining shows advanced understanding |
| B1 | B | Outsider vs Beginner | Sound money vs investment shows basic orientation |
| B2 | B | Beginner vs Competent | Understanding inflation context shows economic awareness |
| B3 | B | Competent vs Informed | Gold vs Bitcoin comparison shows analytical depth |
| B4 | B | Informed vs Maximalist | Austrian economics shows deep ideological understanding |
| B5 | B | Informed vs Maximalist | Network effects (Metcalfe) shows valuation understanding |
| C1 | C | Outsider vs Beginner | Knowing wallets are not exchanges is basic literacy |
| C2 | C | Beginner vs Competent | Understanding UTXOs shows technical grasp |
| C3 | C | Competent vs Informed | Mempool understanding shows real transaction knowledge |
| C4 | C | Beginner vs Competent | Confirmation times and security shows practical understanding |
| C5 | C | Informed vs Maximalist | Lightning Network shows advanced ecosystem knowledge |
| D1 | D | Outsider vs Beginner | Seed phrase importance is the first security lesson |
| D2 | D | Beginner vs Competent | Not your keys, not your coins shows self-custody awareness |
| D3 | D | Competent vs Informed | Hardware wallet vs exchange shows security maturity |
| D4 | D | Competent vs Informed | Common scam awareness shows practical safety |
| D5 | D | Informed vs Maximalist | Inheritance planning shows long-term thinking |

**Coverage check:**
- Outsider: A1, B1, C1, D1 → 4 questions ✅
- Beginner: A2, B2, C2, C4, D2 → 5 questions ✅
- Competent: A3, A4, B3, C3, C4, D3, D4 → 7 questions ✅
- Informed: A4, A5, B4, B5, C3, C5, D3, D4, D5 → 9 questions ✅
- Maximalist: A5, B4, B5, C5, D5 → 5 questions ✅

## 5. Questions

### Category A: Core Fundamentals (Weight: 30%)
| ID | Text | Targets |
|----|------|---------|
| A1 | "I know that Bitcoin's supply is capped at 21 million — and I understand why that number exists" | Outsider → Beginner |
| A2 | "I can explain Bitcoin's halving mechanism — how it works, when it happens, and why it matters" | Beginner → Competent |
| A3 | "I can explain proof-of-work and why it's fundamentally different from proof-of-stake" | Competent → Informed |
| A4 | "I understand why Bitcoin transactions are immutable — once confirmed, they can't be reversed by anyone" | Competent → Informed |
| A5 | "I understand the game theory of Bitcoin mining — why miners follow the rules even without trust" | Informed → Maximalist |

### Category B: Economic Understanding (Weight: 25%)
| ID | Text | Targets |
|----|------|---------|
| B1 | "I understand that Bitcoin is sound money first, not an investment — the difference matters to me" | Outsider → Beginner |
| B2 | "I can explain why Bitcoin's fixed supply matters in a world where central banks print unlimited money" | Beginner → Competent |
| B3 | "I can articulate why Bitcoin is different from gold — digital scarcity, verifiability, portability, divisibility" | Competent → Informed |
| B4 | "I understand Austrian economic concepts — Cantillon effect, time preference, malinvestment — and how Bitcoin relates" | Informed → Maximalist |
| B5 | "I understand Metcalfe's law and network effects as they apply to Bitcoin's valuation" | Informed → Maximalist |

### Category C: Technical Literacy (Weight: 25%)
| ID | Text | Targets |
|----|------|---------|
| C1 | "I know the difference between a Bitcoin wallet and a crypto exchange — and I use a wallet, not an exchange, for storage" | Outsider → Beginner |
| C2 | "I understand UTXOs — that Bitcoin doesn't have 'balances', it has unspent transaction outputs" | Beginner → Competent |
| C3 | "I understand the mempool — how transactions wait, fees are prioritized, and blocks are filled" | Competent → Informed |
| C4 | "I know why 6 confirmations is the standard for finality and how block time affects security" | Beginner → Competent |
| C5 | "I understand the Lightning Network — how it works, why it exists, and its trade-offs vs on-chain" | Informed → Maximalist |

### Category D: Security & Self-Custody (Weight: 20%)
| ID | Text | Targets |
|----|------|---------|
| D1 | "I know what a seed phrase (mnemonic) is — and I understand that whoever has it, owns the Bitcoin" | Outsider → Beginner |
| D2 | "I understand the principle of 'not your keys, not your coins' — and I practice self-custody" | Beginner → Competent |
| D3 | "I use a hardware wallet (or similar cold storage) and understand the difference from hot wallets" | Competent → Informed |
| D4 | "I can identify common Bitcoin scams — dusting, fake wallets, phishing, recovery scams — and avoid them" | Competent → Informed |
| D5 | "I have a plan for inheritance of my Bitcoin — my family can access it if something happens to me" | Informed → Maximalist |

### Scale: 1 (Never / Strongly Disagree) → 5 (Always / Strongly Agree)

## 6. Grade Bands

| Min% | Grade | Label | Description | Color |
|------|-------|-------|-------------|-------|
| 85 | A | ₿ Bitcoin Maximalist | "You don't just understand Bitcoin — you live it. Game theory, Austrian economics, self-custody, Lightning Network. You can explain it to anyone. Keep deepening your knowledge and help onboard others. The rabbit hole goes deeper." | `#f7931a` |
| 70 | B | 🧠 Informed Bitcoiner | "Solid understanding across the board. You know the fundamentals, economics, and security. The gap to Maximalist is mostly depth — Austrian economics, technical details, and Lightning. Keep reading and experimenting." | `#3b82f6` |
| 55 | C | 💪 Competent User | "You know the basics and have used Bitcoin. But there are gaps in economic understanding and technical depth. Focus on: why Bitcoin is sound money, how UTXOs work, and mastering self-custody." | `#10b981` |
| 40 | D | 🌱 Curious Beginner | "You've heard about Bitcoin and know it's 'digital gold', but can't explain how or why. Start with the basics: what is money, why 21 million, how mining works, and how to use a wallet safely." | `#f59e0b` |
| 0 | F | ❓ Bitcoin Outsider | "You know Bitcoin from headlines — volatile, scams, Elon Musk. But the real Bitcoin is deeper. Start with the Bitcoin whitepaper (9 pages), watch 'But how does Bitcoin actually work?' by 3Blue1Brown, and read 'The Bitcoin Standard'." | `#ef4444` |

## 7. Category Recommendations

### Category A: Core Fundamentals (Weight: 30%)
| Max Score | Recommendation |
|-----------|---------------|
| 40 | "Start with the basics: read the Bitcoin whitepaper (9 pages), watch 'But how does Bitcoin actually work?' by 3Blue1Brown. Understand the 21M cap and what makes it different from fiat." |
| 70 | "Good fundamentals. Level up by understanding proof-of-work vs proof-of-stake, the game theory of mining, and why immutability is Bitcoin's superpower." |
| 100 | "Deep understanding. Share your knowledge — explain Bitcoin's fundamentals to a beginner, write a blog post, or contribute to Bitcoin educational resources." |

### Category B: Economic Understanding (Weight: 25%)
| Max Score | Recommendation |
|-----------|---------------|
| 40 | "Start with 'The Bitcoin Standard' by Saifedean Ammous. Learn what sound money is, why gold was money, and how Bitcoin improves on gold. Understand the Cantillon effect." |
| 70 | "Good economic understanding. Level up by studying Austrian economics, Metcalfe's law, and the history of monetary debasement. Read 'The Price of Tomorrow' by Jeff Booth." |
| 100 | "Economic depth. Write about Bitcoin's monetary properties, give a talk on sound money, or mentor others on the economic case for Bitcoin." |

### Category C: Technical Literacy (Weight: 25%)
| Max Score | Recommendation |
|-----------|---------------|
| 40 | "Learn the difference between a wallet and an exchange. Practice sending a small test transaction. Understand addresses, keys, and the blockchain explorer." |
| 70 | "Good technical understanding. Level up by learning about UTXOs, the mempool, and how fees work. Run a Bitcoin node if you haven't already." |
| 100 | "Technical mastery. Explore Lightning Network, learn about taproot, and consider running a Lightning node. Share your technical knowledge with others." |

### Category D: Security & Self-Custody (Weight: 20%)
| Max Score | Recommendation |
|-----------|---------------|
| 40 | "First rule: never share your seed phrase. Learn about hardware wallets, practice with small amounts, and understand the 'not your keys, not your coins' principle." |
| 70 | "Good security practices. Level up by using a hardware wallet, understanding multisig, and learning to identify common scams." |
| 100 | "Security master. Create an inheritance plan, document your security setup, and help friends and family secure their Bitcoin properly." |

## 8. Validation

### Perfect Score Test
- All questions → 5
- Expected grade: A
- Expected score: 100

### Worst Score Test
- All questions → 1
- Expected grade: F
- Expected score: 0

### Edge Case Test
- Mix of 3s and 4s (average ~3.5)
- Expected grade: C or B
- Verifies middle bands work

## 9. Competitor Analysis
- **Existing tests found:** ProProfs Bitcoin Quiz, SatUsPhere Knowledge Quiz, Accademia Satoshi Bitcoin Quiz, A Real Me Bitcoin Trivia Quiz, academic papers (BTLT, CLT)
- **How ours differs:** All existing tests are **multiple-choice knowledge quizzes** testing factual recall (who created Bitcoin, what is block size). Ours is a **behavioral self-assessment** measuring depth of understanding across fundamentals, economics, technology, and security. No existing test covers Austrian economics, self-custody philosophy, or Lightning Network awareness.
- **Decision:** Proceed ✅