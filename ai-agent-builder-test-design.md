# AI Agent Builder Assessment — Test Design Document

## 1. Overview
- **Test ID:** `ai-agent-builder`
- **Title:** 🤖 AI Agent Builder Assessment
- **Icon:** 🤖
- **Subtitle:** 20-question test — Tool Use, Memory Design, Evaluation Loops, Failure Handling
- **Description:** How mature are you as an AI agent builder? Measure your skills across 4 critical dimensions: designing tools, managing memory, evaluating behavior, and handling failures. Based on 2026 AI agent architecture research and production patterns.
- **Target Audience:** AI engineers, developers building LLM agents, and anyone designing autonomous AI systems. From beginners to production engineers.

## 2. Archetypes (Result Types)

| # | Archetype | Grade | Label | Short Description |
|---|-----------|-------|-------|-------------------|
| 1 | 🌱 Scaffolder | F | Just Getting Started | Basic understanding of concepts, but struggles with tool design, memory, and error handling |
| 2 | 🔧 Tinkerer | D | Building, Messily | Can build working agents, but code is fragile, minimal evaluation, ad-hoc error handling |
| 3 | ⚙️ Builder | C | Solid Craftsperson | Builds reliable agents with good tool design, structured memory, basic evaluation |
| 4 | 🧩 Architect | B | Systems Thinker | Designs agents with clear contracts, sophisticated memory, rigorous evaluation, graceful degradation |
| 5 | 🏆 Master | A | Agent Engineer | Masters all dimensions — tools are composable, memory is elegant, evaluation is automated, failure is anticipated |

## 3. Categories (Dimensions)

| ID | Name | Icon | Weight | Description |
|----|------|------|--------|-------------|
| A | Tool Use | 🛠️ | 0.30 | How well you design, implement, and compose tools for your agents |
| B | Memory Design | 🧠 | 0.25 | How you manage agent context, state, and knowledge persistence |
| C | Evaluation Loops | 🔄 | 0.25 | How you test, evaluate, and iterate on agent behavior |
| D | Failure Handling | 🛡️ | 0.20 | How you anticipate, handle, and recover from agent failures |

**Weight validation:** 0.30 + 0.25 + 0.25 + 0.20 = 1.0 ✅

## 4. Question Discrimination Matrix

| Question | Category | Discriminates Between | Why |
|----------|----------|----------------------|-----|
| A1 | Tool Use | Scaffolder vs Tinkerer+ | Clear tool signatures vs vague/ambiguous ones |
| A2 | Tool Use | Scaffolder vs Tinkerer+ | Input validation — beginners trust LLM blindly |
| A3 | Tool Use | Tinkerer vs Builder+ | Tool composition — monolithic vs modular |
| A4 | Tool Use | Tinkerer vs Builder+ | Documentation of side effects |
| A5 | Tool Use | Builder vs Architect+ | Monitoring and optimization |
| B1 | Memory Design | Scaffolder vs Tinkerer+ | Memory structure awareness |
| B2 | Memory Design | Scaffolder vs Tinkerer+ | Context window management |
| B3 | Memory Design | Tinkerer vs Builder+ | State persistence across sessions |
| B4 | Memory Design | Builder vs Architect+ | Retrieval strategy design |
| B5 | Memory Design | Architect vs Master | Memory auditing and pruning |
| C1 | Evaluation Loops | Tinkerer vs Builder+ | Defining success criteria before coding |
| C2 | Evaluation Loops | Tinkerer vs Builder+ | Systematic vs manual evaluation |
| C3 | Evaluation Loops | Builder vs Architect+ | Regression testing |
| C4 | Evaluation Loops | Builder vs Architect+ | Learning from failure cases |
| C5 | Evaluation Loops | Architect vs Master | Tracking metrics over time |
| D1 | Failure Handling | Scaffolder vs Tinkerer+ | Anticipating failure modes upfront |
| D2 | Failure Handling | Tinkerer vs Builder+ | Retry logic and graceful degradation |
| D3 | Failure Handling | Builder vs Architect+ | Guardrails and safety |
| D4 | Failure Handling | Builder vs Architect+ | Failure logging with context |
| D5 | Failure Handling | Architect vs Master | Fallback and recovery strategies |

**Coverage check:** ✅
- Scaffolder (F): A1, A2, B1, B2, D1 (≥2 ✓)
- Tinkerer (D): A3, A4, B3, C1, C2, D2 (≥2 ✓)
- Builder (C): A4, A5, B4, C3, C4, D3, D4 (≥2 ✓)
- Architect (B): A5, B5, C4, C5, D4, D5 (≥2 ✓)
- Master (A): A5, B5, C5, D5 (≥2 ✓)

## 5. Questions

### Category A: Tool Use (Weight: 30%)
| ID | Text | Targets |
|----|------|---------|
| A1 | I design tools with clear, specific signatures and avoid overly broad or ambiguous parameters | Scaffolder → Tinkerer |
| A2 | I validate tool inputs and outputs rather than trusting the LLM to always produce correct arguments | Scaffolder → Tinkerer |
| A3 | I compose multiple tools into coherent workflows instead of relying on a single monolithic tool | Tinkerer → Builder |
| A4 | I document tool behavior, side effects, and error conditions so the agent can use them correctly | Tinkerer → Builder |
| A5 | I proactively monitor tool usage patterns and optimize frequently-called tools for performance | Builder → Architect |

### Category B: Memory Design (Weight: 25%)
| ID | Text | Targets |
|----|------|---------|
| B1 | I design clear memory structures — separating short-term context from long-term knowledge | Scaffolder → Tinkerer |
| B2 | I implement context window management strategies (summarization, pruning, sliding window) to prevent token overflow | Scaffolder → Tinkerer |
| B3 | I persist important agent state across sessions rather than relying on ephemeral conversation context | Tinkerer → Builder |
| B4 | I design memory retrieval strategies that surface the right information at the right time | Builder → Architect |
| B5 | I regularly audit what the agent remembers and prune stale or irrelevant information | Architect → Master |

### Category C: Evaluation Loops (Weight: 25%)
| ID | Text | Targets |
|----|------|---------|
| C1 | I define clear success criteria for agent behavior before writing any code | Tinkerer → Builder |
| C2 | I run systematic evaluations — not just manual spot checks — to validate agent behavior | Tinkerer → Builder |
| C3 | I use regression testing when modifying agent prompts, tools, or memory strategies | Builder → Architect |
| C4 | I gather and analyze failure cases to systematically improve the agent | Builder → Architect |
| C5 | I measure and track agent performance metrics over time rather than relying on intuition | Architect → Master |

### Category D: Failure Handling (Weight: 20%)
| ID | Text | Targets |
|----|------|---------|
| D1 | I anticipate common failure modes (tool errors, timeouts, hallucinations) and design for them upfront | Scaffolder → Tinkerer |
| D2 | I implement retry logic with exponential backoff and graceful degradation | Tinkerer → Builder |
| D3 | I design guardrails that prevent the agent from making irreversible mistakes | Builder → Architect |
| D4 | I log failures with enough context to debug and fix the root cause | Builder → Architect |
| D5 | I build fallback strategies — when the agent fails, it has a clear recovery path | Architect → Master |

### Scale: 1 (Never / Strongly Disagree) → 5 (Always / Strongly Agree)

## 6. Grade Bands

| Min% | Grade | Label | Description | prob | Color |
|------|-------|-------|-------------|------|-------|
| 85 | A | 🏆 Agent Engineer | You master all four dimensions of agent building. Your tools are clean and composable, your memory strategies are elegant, your evaluation is automated and data-driven, and every failure mode is anticipated and handled gracefully. You're ready to mentor others and build production-grade multi-agent systems. | Maturity: Master | `#8b5cf6` |
| 70 | B | 🧩 Architect | You design agents with a systems-thinking mindset. Tool contracts are clear, memory strategies are sophisticated, evaluation is rigorous, and failures degrade gracefully. You produce production-ready code that others can build on. | Maturity: Architect | `#3b82f6` |
| 55 | C | ⚙️ Builder | You build reliable agents with good tool design and structured memory. You have basic evaluation loops and know the common failure patterns. Consistency and documentation are the next frontiers. | Maturity: Builder | `#10b981` |
| 40 | D | 🔧 Tinkerer | You can build working agents, but the code is fragile. Tool design is ad-hoc, memory is mostly ephemeral, evaluation is manual, and error handling is reactive. Invest in structure and process. | Maturity: Tinkerer | `#f59e0b` |
| 0 | F | 🌱 Scaffolder | You're just getting started with AI agent building. You understand the concepts but struggle with practical tool design, memory management, and error handling. Focus on fundamentals — one tool at a time, one memory pattern at a time. | Maturity: Scaffolder | `#ef4444` |

## 7. Category Recommendations

### Category A: Tool Use (🛠️)
| Max Score | Recommendation |
|-----------|---------------|
| 40 | Start with the basics: give each tool a single, clear responsibility. Document parameters and return values. Practice validating inputs before passing them to APIs. |
| 70 | You're composing tools well — now focus on tool contracts. Define clear interfaces, handle edge cases, and add monitoring. Consider implementing tool usage dashboards. |
| 100 | Your tools are production-grade. Share your patterns — write internal guides, create reusable tool libraries, and mentor juniors on composable tool design. |

### Category B: Memory Design (🧠)
| Max Score | Recommendation |
|-----------|---------------|
| 40 | Start simple: separate short-term conversation context from long-term knowledge. Use a basic key-value store for persistent data. Learn token counting and context limits. |
| 70 | Your memory strategies are working — now optimize retrieval. Implement semantic search, experiment with sliding window vs summarization, and audit what accumulates. |
| 100 | You're a memory architect. Push further: implement hierarchical memory, episodic vs semantic separation, and automated pruning. Document your patterns for the team. |

### Category C: Evaluation Loops (🔄)
| Max Score | Recommendation |
|-----------|---------------|
| 40 | Start writing down success criteria before each agent change. Even a simple checklist is better than nothing. Build a small test suite of 5-10 known scenarios. |
| 70 | Systematic evaluation is in place — now automate it. Set up CI/CD evaluation pipelines, track regression metrics, and build a corpus of edge cases. |
| 100 | Your evaluation is automated and data-driven. Share your framework: create reusable evaluation harnesses, publish regression datasets, and champion eval-driven development. |

### Category D: Failure Handling (🛡️)
| Max Score | Recommendation |
|-----------|---------------|
| 40 | Start by listing the 5 most common failure modes your agent encounters. Add basic try/catch around tool calls, log the error, and report it. One guardrail at a time. |
| 70 | You handle failures well — now formalize it. Implement structured retry policies, build a failure taxonomy, and add observability to spot patterns before they become incidents. |
| 100 | Your failure handling is robust. Share your guardrail patterns, create incident playbooks, and build self-healing recovery loops. Resilient agents are the foundation of autonomous systems. |

## 8. Validation

### Perfect Score Test
- All 20 questions → 5
- Category scores: 5/5 = 100% each
- Weighted total: (1.0 × 0.30) + (1.0 × 0.25) + (1.0 × 0.25) + (1.0 × 0.20) = 1.0 = 100%
- Expected grade: **A** ✅
- Expected score: **100**

### Worst Score Test
- All 20 questions → 1
- Category scores: 1/5 = 20% each
- Weighted total: (0.20 × 0.30) + (0.20 × 0.25) + (0.20 × 0.25) + (0.20 × 0.20) = 0.20 = 20%
- Expected grade: **F** ✅
- Expected score: **20**

### Mixed Score Test
- All questions → 3 (moderate)
- Category scores: 3/5 = 60% each
- Weighted total: (0.60 × 0.30) + (0.60 × 0.25) + (0.60 × 0.25) + (0.60 × 0.20) = 0.60 = 60%
- Expected grade: **C** (55-69) ✅

### Edge Case Test
- Tool Use: all 5s (100%), Memory: all 4s (80%), Eval: all 3s (60%), Failure: all 2s (40%)
- Weighted: (1.0×0.30) + (0.80×0.25) + (0.60×0.25) + (0.40×0.20) = 0.30 + 0.20 + 0.15 + 0.08 = 0.73 = 73%
- Expected grade: **B** (70-84) ✅

## 9. Competitor Analysis
- Existing tests found: 17 on platform, none on AI agent building
- How ours differs: First self-assessment for individual AI agent builders — measures practical engineering skills across 4 critical dimensions
- Decision: **Proceed** ✅