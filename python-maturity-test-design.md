# Test Design Document — Python Developer Maturity

## 1. Overview
- **Test ID:** `python-maturity`
- **Title:** `🐍 Python Developer Maturity`
- **Icon:** `🐍`
- **Subtitle:** `20-question self-assessment — Clean Code, Testing, Architecture, Tooling`
- **Description:** `How mature are you as a Python developer? Not about what you know — about how you work. 4 dimensions, 20 questions.`
- **Target Audience:** Python developers of all levels who want to honestly assess their professional maturity

## 2. Archetypes (Result Types)

| # | Archetype | Label | Short Description |
|---|-----------|-------|-------------------|
| 1 | **Novice** | F | Just starting out — basic syntax, no real projects, learning the ropes |
| 2 | **Hobbyist** | D | Can write scripts, small projects, but no professional structure or discipline |
| 3 | **Builder** | C | Builds real applications, but code is messy, no tests, no architecture |
| 4 | **Professional** | B | Clean code, testing, CI/CD, design patterns, reliable and maintainable |
| 5 | **Architect** | A | Mentors others, contributes to OSS, makes architecture decisions, optimizes performance |

## 3. Categories (Dimensions)

| ID | Name | Icon | Weight | Description |
|----|------|------|--------|-------------|
| A | Clean Code & Quality | ✨ | 0.35 | Code readability, naming, docstrings, type hints, following PEP 8 |
| B | Testing & Reliability | 🧪 | 0.25 | Writing tests, TDD, coverage, edge cases, CI pipelines |
| C | Architecture & Design | 🏗️ | 0.25 | Design patterns, SOLID, project structure, separation of concerns |
| D | Tooling & Workflow | 🛠️ | 0.15 | Git, virtual environments, packaging, debugging, profiling |

**Weight validation:** 0.35 + 0.25 + 0.25 + 0.15 = 1.0 ✅

## 4. Question Discrimination Matrix

| Question | Category | Discriminates Between | Why |
|----------|----------|----------------------|-----|
| A1 | A | Novice vs Builder | Naming conventions show if you write code for yourself or for others |
| A2 | A | Hobbyist vs Professional | Docstrings and type hints show professional discipline |
| A3 | A | Builder vs Professional | Refactoring shows you care about quality, not just making it work |
| A4 | A | Novice vs Hobbyist | PEP 8 compliance shows you've moved past "just learning" |
| A5 | A | Professional vs Architect | Code review participation shows you think about team-level quality |
| B1 | B | Hobbyist vs Builder | Writing tests is the threshold between hobbyist and builder |
| B2 | B | Builder vs Professional | TDD shows serious discipline |
| B3 | B | Professional vs Architect | Coverage metrics show you think about code quality quantitatively |
| B4 | B | Novice vs Hobbyist | Edge case thinking shows you're past "happy path only" |
| B5 | B | Builder vs Professional | CI integration shows professional workflow |
| C1 | C | Builder vs Professional | SOLID principles show architectural thinking |
| C2 | C | Hobbyist vs Builder | Project structure separates real projects from scripts |
| C3 | C | Professional vs Architect | Design patterns show you think in reusable solutions |
| C4 | C | Novice vs Hobbyist | Separation of concerns shows you're past monolithic scripts |
| C5 | C | Builder vs Professional | Dependency management shows professional project hygiene |
| D1 | D | Hobbyist vs Builder | Virtual environments are a basic professional practice |
| D2 | D | Builder vs Professional | Git branching strategy shows team collaboration maturity |
| D3 | D | Professional vs Architect | Debugger mastery shows advanced troubleshooting skills |
| D4 | D | Novice vs Hobbyist | pip/poetry/uv familiarity shows you can set up a project properly |
| D5 | D | Hobbyist vs Builder | Profiling shows you care about performance, not just correctness |

**Coverage check:**
- Novice: A1, A4, B4, C4, D4 → 5 questions ✅
- Hobbyist: A2, B1, C2, D1, D5 → 5 questions ✅
- Builder: A3, B3, B5, C1, C5, D2 → 6 questions ✅
- Professional: A5, B2, C3, D3 → 4 questions ✅
- Architect: A5, B2, C3, D3 → 4 questions ✅

## 5. Questions

### Category A: Clean Code & Quality (Weight: 35%)
| ID | Text | Targets |
|----|------|---------|
| A1 | "I use meaningful variable names — `user_count` over `x` or `data`" | Novice → Builder |
| A2 | "I write docstrings and type hints for every function I create" | Hobbyist → Professional |
| A3 | "I refactor code to make it cleaner — even if it already works" | Builder → Professional |
| A4 | "I follow PEP 8 conventions without needing a linter to remind me" | Novice → Hobbyist |
| A5 | "I actively participate in code reviews — both giving and receiving feedback" | Professional → Architect |

### Category B: Testing & Reliability (Weight: 25%)
| ID | Text | Targets |
|----|------|---------|
| B1 | "I write tests for my code before or alongside the implementation" | Hobbyist → Builder |
| B2 | "I practice test-driven development (TDD) — red, green, refactor" | Builder → Professional |
| B3 | "I track code coverage and aim for 80%+ in my projects" | Professional → Architect |
| B4 | "I test edge cases — empty inputs, type mismatches, boundary values" | Novice → Hobbyist |
| B5 | "My tests run automatically in CI on every push" | Builder → Professional |

### Category C: Architecture & Design (Weight: 25%)
| ID | Text | Targets |
|----|------|---------|
| C1 | "I apply SOLID principles in my Python projects" | Builder → Professional |
| C2 | "I structure projects with clear separation — src/, tests/, docs/" | Hobbyist → Builder |
| C3 | "I use design patterns (Factory, Strategy, Observer) when appropriate" | Professional → Architect |
| C4 | "I separate business logic from I/O — data, display, and logic are in different modules" | Novice → Hobbyist |
| C5 | "I manage dependencies carefully — no 'pip install everything', I use explicit requirements" | Builder → Professional |

### Category D: Tooling & Workflow (Weight: 15%)
| ID | Text | Targets |
|----|------|---------|
| D1 | "I use virtual environments (venv, conda, or uv) for every project" | Hobbyist → Builder |
| D2 | "I use Git with branching strategy — feature branches, PRs, meaningful commits" | Builder → Professional |
| D3 | "I use the debugger (pdb/ipdb) regularly — not just print statements" | Professional → Architect |
| D4 | "I can set up a Python project from scratch — package structure, dependencies, entry points" | Novice → Hobbyist |
| D5 | "I profile my code to find bottlenecks instead of guessing" | Hobbyist → Builder |

### Scale: 1 (Never / Strongly Disagree) → 5 (Always / Strongly Agree)

## 6. Grade Bands

| Min% | Grade | Label | Description | Color |
|------|-------|-------|-------------|-------|
| 85 | A | 🐍 Python Architect | "You don't just write code — you design systems. Your code is clean, tested, and well-architected. You mentor others, review PRs thoughtfully, and make architectural decisions. Keep contributing to OSS and sharing your knowledge." | `#10b981` |
| 70 | B | 💼 Professional Pythonista | "Solid, reliable, and professional. Your code is clean and tested. You understand architecture and tooling. The gap between you and an Architect is mostly experience and scope. Focus on design patterns and mentoring." | `#3b82f6` |
| 55 | C | 🔨 Builder | "You can build real applications, but there's room to grow. Focus on testing (write tests before refactoring), clean code (refactor mercilessly), and architecture (SOLID principles). The Builder-to-Professional jump is the hardest — and most rewarding." | `#f59e0b` |
| 40 | D | 🎮 Hobbyist | "You can write scripts and small projects, but professional structure is missing. Start with: virtual environments, Git, and writing tests. The Hobbyist-to-Builder shift is where real growth happens." | `#ef4444` |
| 0 | F | 🌱 Novice | "Every expert was once a beginner. Focus on fundamentals: meaningful variable names, project structure, and reading code. Follow PEP 8, use a linter, and write small projects. The journey of 10,000 hours starts with the first line of code." | `#dc2626` |

## 7. Category Recommendations

### Category A: Clean Code & Quality (Weight: 35%)
| Max Score | Recommendation |
|-----------|---------------|
| 40 | "Start with the basics: use meaningful variable names, follow PEP 8, and use a linter (flake8, ruff). Read 'Clean Code' by Robert C. Martin — the principles apply to Python too." |
| 70 | "Good foundation. Level up by adding type hints to all your functions, writing docstrings, and actively participating in code reviews. Refactoring should be a habit, not a chore." |
| 100 | "You're a code quality champion. Share your knowledge — write a blog post about naming conventions, give a talk on typing, or review code in OSS projects." |

### Category B: Testing & Reliability (Weight: 25%)
| Max Score | Recommendation |
|-----------|---------------|
| 40 | "Start writing tests. Begin with pytest for simple functions. Then learn about fixtures, mocking, and parametrize. Testing is the single biggest skill that separates hobbyists from professionals." |
| 70 | "Good testing habits. Level up by practicing TDD (red-green-refactor), setting up CI with automated test runs, and tracking coverage. Aim for 80%+ coverage." |
| 100 | "Testing expert. Share your knowledge — write a testing guide for your team, contribute testing infrastructure to OSS projects, or explore property-based testing with Hypothesis." |

### Category C: Architecture & Design (Weight: 25%)
| Max Score | Recommendation |
|-----------|---------------|
| 40 | "Start structuring your projects. Read about project layout (src/, tests/, docs/). Learn about separation of concerns — don't mix business logic with I/O." |
| 70 | "Good architecture sense. Level up by learning SOLID principles in Python, studying design patterns (Gang of Four), and practicing dependency injection." |
| 100 | "Architecture expert. Consider writing architectural decision records (ADRs) for your projects, mentoring juniors on design patterns, or contributing to framework design." |

### Category D: Tooling & Workflow (Weight: 15%)
| Max Score | Recommendation |
|-----------|---------------|
| 40 | "Start with virtual environments — always use venv or uv. Learn Git basics (commit, branch, merge). Set up a project from scratch using pyproject.toml." |
| 70 | "Good workflow. Level up by learning Git branching strategies (GitFlow, trunk-based), using pre-commit hooks, and mastering the debugger (pdb/ipdb)." |
| 100 | "Tooling master. Explore advanced profiling (cProfile, py-spy), CI/CD pipelines, and containerization (Docker for Python apps). Share your workflow with your team." |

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
- **Existing tests found:** RealPython Skill Quiz, iMocha Python Assessment, Vervoe Python Developer Test, TestGorilla Python Coding Tests, WeCreateProblems Python Assessment
- **How ours differs:** All existing tests are **knowledge-based** (multiple choice, coding problems). Ours is a **behavioral self-assessment** (reflective scale) measuring development maturity, not technical knowledge. No direct competitor.
- **Decision:** Proceed ✅