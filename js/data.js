const ASSESSMENTS = {
  "coffee-dependency": {
    id: "coffee-dependency",
    title: "☕ Coffee Dependency Test",
    icon: "☕",
    subtitle: "20-question test — Physical, Emotional, Productivity, Identity",
    tags: ["Lifestyle", "Health"],
    description: "How dependent are you on coffee? 4 categories, 20 questions",
    standalone: "coffee-dependency.html",
    footer: "Based on behavioral psychology — caffeine dependency, tolerance, and withdrawal patterns",
    questionsPerCategory: 5,
    maxPerQuestion: 5,
    categories: [
      {
        id: "A", name: "Physical Dependency", icon: "🫀", weight: 0.35,
        questions: [
          { id: "A1", text: "I drink 3+ cups of coffee per day" },
          { id: "A2", text: "If I skip coffee, I get a headache" },
          { id: "A3", text: "I physically feel skipping coffee — headache, fatigue, low energy" },
          { id: "A4", text: "Over time, I need more coffee to get the same effect" },
          { id: "A5", text: "Without coffee, I feel severe fatigue and lethargy" }
        ]
      },
      {
        id: "B", name: "Emotional Reliance", icon: "🧠", weight: 0.25,
        questions: [
          { id: "B1", text: "Drinking coffee is a ritual I genuinely enjoy" },
          { id: "B2", text: "Coffee improves my mood" },
          { id: "B3", text: "Without coffee, I get irritable" },
          { id: "B4", text: "Coffee is my comfort — when stressed, I reach for coffee first" },
          { id: "B5", text: "The smell and taste of coffee matter more to me than the caffeine" }
        ]
      },
      {
        id: "C", name: "Productivity Crutch", icon: "⚡", weight: 0.25,
        questions: [
          { id: "C1", text: "I absolutely need coffee before starting work" },
          { id: "C2", text: "Without coffee, I struggle to concentrate" },
          { id: "C3", text: "Coffee is my #1 productivity tool" },
          { id: "C4", text: "I can't complete work tasks without coffee" },
          { id: "C5", text: "If I don't have coffee, I postpone my work" }
        ]
      },
      {
        id: "D", name: "Identity & Social", icon: "🎭", weight: 0.15,
        questions: [
          { id: "D1", text: "My friends know me as a 'coffee lover'" },
          { id: "D2", text: "Coffee meetups (coffee dates, meetings) are part of my social life" },
          { id: "D3", text: "Without coffee, I feel incomplete" },
          { id: "D4", text: "I love trying new coffee varieties and coffee shops" },
          { id: "D5", text: "\"I'm a coffee person\" — this is part of my identity" }
        ]
      }
    ],
    gradeBands: [
      { min: 85, grade: "A", label: "🆘 Coffee Dependent", desc: "Serious dependency. Coffee controls your life — physically, emotionally, and productivity-wise. Try gradual reduction: 1 less cup per week, or 1 day/week coffee-free.", prob: "Dependency: Critical", color: "#dc2626" },
      { min: 70, grade: "B", label: "🚨 Functional Addict", desc: "You're dependent, but still functional. Physical withdrawal is present, coffee = productivity. Try 'caffeine holidays' — weekends without coffee, or swapping for tea.", prob: "Dependency: High", color: "#ef4444" },
      { min: 55, grade: "C", label: "⚡ Habitual User", desc: "Coffee is a habit, but still under control. You enjoy the ritual, use it for productivity. Watch out — if headaches appear without coffee, that's physical dependency starting.", prob: "Dependency: Moderate", color: "#f59e0b" },
      { min: 40, grade: "D", label: "🔄 Ritual Drinker", desc: "You love the ritual, but don't need it. You enjoy coffee but can easily skip it. Ideal balance — enjoy without dependency. Keep it up!", prob: "Dependency: Low", color: "#3b82f6" },
      { min: 0,  grade: "F", label: "😌 Casual Sipper", desc: "You drink coffee, but you're completely free. No physical dependency, no emotional reliance. Coffee is just a pleasant drink — the way it should be.", prob: "Dependency: None", color: "#10b981" }
    ]
  },
  trader: {
    id: "trader",
    title: "🧠 Trader Self-Assessment",
    icon: "🧠",
    subtitle: "30-question test — Barber, Lee, Liu & Odean",
    tags: ["Finance", "Trading"],
    description: "Risk Management, Emotional Discipline, Process, Learning",
    footer: "Based on Barber, Lee, Liu & Odean (2020) · 28-year longitudinal study",
    questionsPerCategory: 5,
    maxPerQuestion: 5,
    categories: [
      {
        id: "A",
        name: "Risk Management",
        icon: "🛡️",
        weight: 0.40,
        questions: [
          { id: "A1", text: "I never risk more than 1% on a single trade" },
          { id: "A2", text: "I always set a stop-loss and never move it" },
          { id: "A3", text: "After 2 consecutive losses, I stop trading for 24 hours" },
          { id: "A4", text: "I keep my position size fixed — I don't increase it based on 'conviction'" },
          { id: "A5", text: "I never use 10x+ leverage" }
        ]
      },
      {
        id: "B",
        name: "Emotional Discipline",
        icon: "🧠",
        weight: 0.30,
        questions: [
          { id: "B1", text: "I handle winning trades without euphoria — it's 'just another trade'" },
          { id: "B2", text: "I accept losing trades without frustration — 'part of the game'" },
          { id: "B3", text: "I don't give in to FOMO — I skip trades that don't fit my setup" },
          { id: "B4", text: "I never open a revenge trade — loss means stop, not double down" },
          { id: "B5", text: "I don't check P&L mid-trade — entry → SL → close, without checking" }
        ]
      },
      {
        id: "C",
        name: "Process & Discipline",
        icon: "📓",
        weight: 0.20,
        questions: [
          { id: "C1", text: "I keep a trade journal — entry, exit, emotion, screenshot" },
          { id: "C2", text: "I do weekly reviews — analyze what worked, what didn't, and why" },
          { id: "C3", text: "I follow my strategy rules with 95%+ compliance" },
          { id: "C4", text: "I backtest my strategy before using it live" },
          { id: "C5", text: "I spend 80% of my time waiting and 20% trading — patience is skill" }
        ]
      },
      {
        id: "D",
        name: "Learning & Humility",
        icon: "📚",
        weight: 0.10,
        questions: [
          { id: "D1", text: "I accept a 3-5 year learning curve — 'I'm not ready yet'" },
          { id: "D2", text: "\"I know where BTC is going\" — I recognize this is an illusion, I can't predict" },
          { id: "D3", text: "I'm willing to spend 1-2 years on testnet — zero risk" },
          { id: "D4", text: "I don't have 'get rich quick' hopes — I accept the 97% failure rate" },
          { id: "D5", text: "I know the 97% failure rate — I'll be part of it (at least initially)" }
        ]
      }
    ],
    gradeBands: [
      { min: 85, grade: "A", label: "🏆 Ready to Start", desc: "You have the potential of the 1-3% who succeed. But 97% fail — stay vigilant.", prob: "5-10%", color: "#10b981" },
      { min: 70, grade: "B", label: "✅ Good Foundation", desc: "Solid foundation, but you need 1-2 years on testnet. 95% of the market can't be beaten.", prob: "3-5%", color: "#3b82f6" },
      { min: 55, grade: "C", label: "⚠️ Need Work on Discipline", desc: "You need to work on risk management and emotional control. 2+ years on testnet.", prob: "1-3%", color: "#f59e0b" },
      { min: 40, grade: "D", label: "🔴 Significant Gaps", desc: "Risk management is weak. 2-3 years on testnet, learn the 1% rule.", prob: "< 1%", color: "#ef4444" },
      { min: 0,  grade: "F", label: "🚫 Not Ready Yet", desc: "You're turning the 97% failure rate into 99%. 3+ years on testnet, learn the 1% rule.", prob: "< 0.5%", color: "#dc2626" }
    ]
  }
,
  "python-maturity": {
    id: "python-maturity",
    title: "🐍 Python Developer Maturity",
    icon: "🐍",
    subtitle: "20-question test — Clean Code, Testing, Architecture, Tooling",
    tags: ["Technology", "Programming"],
    description: "How mature are you as a Python developer? Not about what you know — about how you work.",
    standalone: "python-maturity.html",
    footer: "Behavioral self-assessment — 4 dimensions of development maturity",
    questionsPerCategory: 5,
    maxPerQuestion: 5,
    categories: [
      {
        id: "A", name: "Clean Code & Quality", icon: "✨", weight: 0.35,
        questions: [
          { id: "A1", text: "I use meaningful variable names — user_count over x or data" },
          { id: "A2", text: "I write docstrings and type hints for every function I create" },
          { id: "A3", text: "I refactor code to make it cleaner — even if it already works" },
          { id: "A4", text: "I follow PEP 8 conventions without needing a linter to remind me" },
          { id: "A5", text: "I actively participate in code reviews — both giving and receiving feedback" }
        ]
      },
      {
        id: "B", name: "Testing & Reliability", icon: "🧪", weight: 0.25,
        questions: [
          { id: "B1", text: "I write tests for my code before or alongside the implementation" },
          { id: "B2", text: "I practice test-driven development (TDD) — red, green, refactor" },
          { id: "B3", text: "I track code coverage and aim for 80%+ in my projects" },
          { id: "B4", text: "I test edge cases — empty inputs, type mismatches, boundary values" },
          { id: "B5", text: "My tests run automatically in CI on every push" }
        ]
      },
      {
        id: "C", name: "Architecture & Design", icon: "🏗️", weight: 0.25,
        questions: [
          { id: "C1", text: "I apply SOLID principles in my Python projects" },
          { id: "C2", text: "I structure projects with clear separation — src/, tests/, docs/" },
          { id: "C3", text: "I use design patterns (Factory, Strategy, Observer) when appropriate" },
          { id: "C4", text: "I separate business logic from I/O — data, display, and logic are in different modules" },
          { id: "C5", text: "I manage dependencies carefully — no pip install everything, I use explicit requirements" }
        ]
      },
      {
        id: "D", name: "Tooling & Workflow", icon: "🛠️", weight: 0.15,
        questions: [
          { id: "D1", text: "I use virtual environments (venv, conda, or uv) for every project" },
          { id: "D2", text: "I use Git with branching strategy — feature branches, PRs, meaningful commits" },
          { id: "D3", text: "I use the debugger (pdb/ipdb) regularly — not just print statements" },
          { id: "D4", text: "I can set up a Python project from scratch — package structure, dependencies, entry points" },
          { id: "D5", text: "I profile my code to find bottlenecks instead of guessing" }
        ]
      }
    ],
    gradeBands: [
      { min: 85, grade: "A", label: "🐍 Python Architect", desc: "You don't just write code — you design systems. Your code is clean, tested, and well-architected. You mentor others, review PRs thoughtfully, and make architectural decisions. Keep contributing to OSS and sharing your knowledge.", prob: "Maturity: Expert", color: "#10b981" },
      { min: 70, grade: "B", label: "💼 Professional Pythonista", desc: "Solid, reliable, and professional. Your code is clean and tested. You understand architecture and tooling. The gap between you and an Architect is mostly experience and scope. Focus on design patterns and mentoring.", prob: "Maturity: Professional", color: "#3b82f6" },
      { min: 55, grade: "C", label: "🔨 Builder", desc: "You can build real applications, but there's room to grow. Focus on testing (write tests before refactoring), clean code (refactor mercilessly), and architecture (SOLID principles). The Builder-to-Professional jump is the hardest — and most rewarding.", prob: "Maturity: Intermediate", color: "#f59e0b" },
      { min: 40, grade: "D", label: "🎮 Hobbyist", desc: "You can write scripts and small projects, but professional structure is missing. Start with: virtual environments, Git, and writing tests. The Hobbyist-to-Builder shift is where real growth happens.", prob: "Maturity: Beginner", color: "#ef4444" },
      { min: 0,  grade: "F", label: "🌱 Novice", desc: "Every expert was once a beginner. Focus on fundamentals: meaningful variable names, project structure, and reading code. Follow PEP 8, use a linter, and write small projects. The journey of 10,000 hours starts with the first line of code.", prob: "Maturity: Novice", color: "#dc2626" }
    ]
  },
  "prompt-engineering": {
    id: "prompt-engineering",
    title: "🤖 AI Prompt Engineering Maturity",
    icon: "🤖",
    subtitle: "20-question test — Precision, Context, Iteration, Advanced Techniques",
    tags: ["Technology", "AI"],
    description: "How good are you at talking to AI? Not about knowing tools — about how you craft prompts.",
    standalone: "prompt-engineering.html",
    footer: "Behavioral self-assessment — 4 dimensions of prompt engineering maturity",
    questionsPerCategory: 5,
    maxPerQuestion: 5,
    categories: [
      {
        id: "A", name: "Precision & Clarity", icon: "🎯", weight: 0.30,
        questions: [
          { id: "A1", text: "I specify exact output format (JSON, markdown, bullet points) before asking for content" },
          { id: "A2", text: "I anticipate how the AI might misunderstand my request and preemptively clarify" },
          { id: "A3", text: "I explicitly state what the AI should do AND what it should NOT do" },
          { id: "A4", text: "When the AI follows instructions incorrectly, I diagnose why and fix the prompt — not repeat it" },
          { id: "A5", text: "I design prompts that work correctly even when the input varies wildly — not just happy path" }
        ]
      },
      {
        id: "B", name: "Context Management", icon: "📋", weight: 0.25,
        questions: [
          { id: "B1", text: "I use system prompts to set the AI's role, tone, and constraints before the first user message" },
          { id: "B2", text: "I provide 2-3 examples (few-shot) when I need consistent output format" },
          { id: "B3", text: "I design personas carefully — 'you are a senior engineer' vs specific traits relevant to the task" },
          { id: "B4", text: "I vary the examples in few-shot prompts to cover different edge cases, not just identical patterns" },
          { id: "B5", text: "I manage context window — trimming irrelevant history, summarizing prior turns, avoiding token waste" }
        ]
      },
      {
        id: "C", name: "Iteration & Evaluation", icon: "🔄", weight: 0.25,
        questions: [
          { id: "C1", text: "When a prompt fails, I change the prompt — not the model or luck" },
          { id: "C2", text: "I have a standard way to evaluate prompt quality — I can tell when a prompt is 'good enough'" },
          { id: "C3", text: "If the first response is wrong, I try a different approach — not repeat the same prompt louder" },
          { id: "C4", text: "I run A/B tests on my prompts — compare two versions systematically, not just feeling" },
          { id: "C5", text: "I test prompts with adversarial inputs — empty strings, conflicting instructions, injection attempts" }
        ]
      },
      {
        id: "D", name: "Advanced Techniques", icon: "⚡", weight: 0.20,
        questions: [
          { id: "D1", text: "I use chain-of-thought prompting for reasoning tasks — 'let's think step by step' or similar" },
          { id: "D2", text: "I use structured output schemas (JSON mode, function calling) instead of asking for 'raw text'" },
          { id: "D3", text: "I break complex tasks into multi-step chains — first plan, then execute, then review" },
          { id: "D4", text: "I adjust temperature, top-p, and max tokens based on the task — creative vs factual" },
          { id: "D5", text: "I build prompts that call external tools (calculators, search, code execution) autonomously" }
        ]
      }
    ],
    gradeBands: [
      { min: 85, grade: "A", label: "🤖 Prompt Architect", desc: "You don't just write prompts — you design prompt systems. You think in constraints, evaluation, edge cases, and agentic workflows. Your prompts are production-ready. Share your knowledge — write guides, create templates, mentor others.", prob: "Maturity: Master", color: "#10b981" },
      { min: 70, grade: "B", label: "🛠️ Prompt Engineer", desc: "Solid engineering approach. You use structure, context, iteration, and advanced techniques deliberately. The gap between you and an Architect is system-level thinking — designing for reuse, evaluation, and autonomy. Push yourself to think beyond single prompts.", prob: "Maturity: Expert", color: "#3b82f6" },
      { min: 55, grade: "C", label: "✍️ Prompt Practitioner", desc: "You craft prompts deliberately — system prompts, few-shot, persona. But iteration and advanced techniques are areas to grow. Focus on: testing systematically, using chain-of-thought, and handling failure gracefully.", prob: "Maturity: Practitioner", color: "#f59e0b" },
      { min: 40, grade: "D", label: "📋 Template User", desc: "You know basic patterns (role, format) but rely on templates without understanding why they work. Growth path: learn why templates work, experiment with variations, and start iterating based on output analysis.", prob: "Maturity: Template User", color: "#ef4444" },
      { min: 0,  grade: "F", label: "🌱 Prompt Novice", desc: "You prompt like you search Google — short, unstructured, hoping for the best. The good news: basic structure (role, format, examples) improves output 10x immediately. Start with system prompts.", prob: "Maturity: Novice", color: "#dc2626" }
    ]
  },
  "vibe-coding": {
    id: "vibe-coding",
    title: "🎵 Vibe Coding Assessment",
    icon: "🎵",
    subtitle: "20-question test — AI Reliance, Understanding, Prompt Craft, Safety",
    tags: ["Technology", "AI", "Programming"],
    description: "What kind of vibe coder are you? Pure vibe? Strategic hybrid? Old guard purist?",
    standalone: "vibe-coding.html",
    footer: "Behavioral self-assessment — 4 dimensions of vibe coding style",
    questionsPerCategory: 5,
    maxPerQuestion: 5,
    categories: [
      {
        id: "A", name: "AI Reliance", icon: "🤖", weight: 0.30,
        questions: [
          { id: "A1", text: "I describe what I want in plain English and let AI write 90%+ of the code" },
          { id: "A2", text: "I reach for an AI tool (Cursor, Copilot, Claude Code) before opening a text editor" },
          { id: "A3", text: "I have written entire projects without manually typing a single line of code myself" },
          { id: "A4", text: "If all AI tools go offline, I struggle to make progress — my workflow depends on them" },
          { id: "A5", text: "I trust AI to make architectural decisions — which framework, how to structure files, etc." }
        ]
      },
      {
        id: "B", name: "Code Understanding", icon: "🧠", weight: 0.25,
        questions: [
          { id: "B1", text: "I read every line of code AI generates before accepting or committing it" },
          { id: "B2", text: "I understand all the code AI writes — I can explain it to someone else confidently" },
          { id: "B3", text: "I catch subtle bugs in AI-generated code that the AI itself missed" },
          { id: "B4", text: "When AI generates code I don't understand, I ask it to explain rather than blindly accepting" },
          { id: "B5", text: "I can spot when AI is hallucinating or generating plausible-looking nonsense" }
        ]
      },
      {
        id: "C", name: "Prompt Craft", icon: "✍️", weight: 0.25,
        questions: [
          { id: "C1", text: "I write detailed specifications for AI — not just 'make a website' but actual requirements" },
          { id: "C2", text: "When output isn't right, I iterate on my prompt rather than manually editing the generated code" },
          { id: "C3", text: "I break complex features into step-by-step prompts instead of one giant request" },
          { id: "C4", text: "I provide context — file structure, existing patterns, coding conventions — before asking AI to code" },
          { id: "C5", text: "I use system prompts and project-level instructions to guide AI behavior consistently" }
        ]
      },
      {
        id: "D", name: "Quality & Safety", icon: "🛡️", weight: 0.20,
        questions: [
          { id: "D1", text: "I run tests on AI-generated code — I don't deploy based on 'looks good to me'" },
          { id: "D2", text: "I review AI-generated code for security vulnerabilities before merging" },
          { id: "D3", text: "I keep AI-generated code in version control and review diffs carefully before committing" },
          { id: "D4", text: "I refactor AI-generated code to match my project's style and patterns before shipping" },
          { id: "D5", text: "I have a personal policy for what AI can and cannot do without human review" }
        ]
      }
    ],
    gradeBands: [
      { min: 85, grade: "A", label: "🎵 Pure Vibe", desc: "Full send energy. You describe, AI codes, you ship. The diff is a suggestion. You trust the vibe. But watch out — blind trust in AI can lead to garbage code, security holes, and technical debt. Try reading the diff once in a while. Your future self will thank you.", prob: "Vibe: Pure", color: "#8b5cf6" },
      { min: 70, grade: "B", label: "🧭 Vibe Navigator", desc: "You vibe hard, but you steer. Heavy AI use with active review. You understand what's generated and catch issues. The sweet spot between speed and quality. Push yourself: write more specs upfront, and learn to spot AI hallucinations.", prob: "Vibe: Guided", color: "#3b82f6" },
      { min: 55, grade: "C", label: "⚖️ Code Diplomat", desc: "You know when to vibe and when to code. Strategic AI use — you reach for AI for boilerplate and exploration, but write critical logic yourself. Balanced and effective. Your next level: deeper prompt craft and systematic AI output review.", prob: "Vibe: Hybrid", color: "#10b981" },
      { min: 40, grade: "D", label: "🐢 Old Guard", desc: "You use AI, but with skepticism. Every line gets checked, every suggestion questioned. You're thorough but slow. The tools are better than you think. Try trusting AI for boilerplate and simple tasks — it will save you hours.", prob: "Vibe: Skeptical", color: "#f59e0b" },
      { min: 0,  grade: "F", label: "🏛️ Purist", desc: "You write every line by hand. AI is just a fancy autocomplete or search engine to you. Respect for the craft, but you're leaving productivity on the table. AI won't replace you — but someone using AI will. Try vibe coding one small feature.", prob: "Vibe: Purist", color: "#ef4444" }
    ]
  },
  "bitcoin-literacy": {
    id: "bitcoin-literacy",
    title: "₿ Bitcoin Literacy Assessment",
    icon: "₿",
    subtitle: "20-question test — Fundamentals, Economics, Technology, Security",
    tags: ["Finance", "Crypto"],
    description: "How well do you really understand Bitcoin? Not about price — about what it is, how it works, and why it matters.",
    standalone: "bitcoin-literacy.html",
    footer: "Self-assessment — 4 dimensions of Bitcoin literacy",
    questionsPerCategory: 5,
    maxPerQuestion: 5,
    categories: [
      {
        id: "A", name: "Core Fundamentals", icon: "⛏️", weight: 0.30,
        questions: [
          { id: "A1", text: "I know that Bitcoin's supply is capped at 21 million — and I understand why that number exists" },
          { id: "A2", text: "I can explain Bitcoin's halving mechanism — how it works, when it happens, and why it matters" },
          { id: "A3", text: "I can explain proof-of-work and why it's fundamentally different from proof-of-stake" },
          { id: "A4", text: "I understand why Bitcoin transactions are immutable — once confirmed, they can't be reversed by anyone" },
          { id: "A5", text: "I understand the game theory of Bitcoin mining — why miners follow the rules even without trust" }
        ]
      },
      {
        id: "B", name: "Economic Understanding", icon: "📈", weight: 0.25,
        questions: [
          { id: "B1", text: "I understand that Bitcoin is sound money first, not an investment — the difference matters to me" },
          { id: "B2", text: "I can explain why Bitcoin's fixed supply matters in a world where central banks print unlimited money" },
          { id: "B3", text: "I can articulate why Bitcoin is different from gold — digital scarcity, verifiability, portability, divisibility" },
          { id: "B4", text: "I understand Austrian economic concepts — Cantillon effect, time preference, malinvestment — and how Bitcoin relates" },
          { id: "B5", text: "I understand Metcalfe's law and network effects as they apply to Bitcoin's valuation" }
        ]
      },
      {
        id: "C", name: "Technical Literacy", icon: "🔗", weight: 0.25,
        questions: [
          { id: "C1", text: "I know the difference between a Bitcoin wallet and a crypto exchange — and I use a wallet, not an exchange, for storage" },
          { id: "C2", text: "I understand UTXOs — that Bitcoin doesn't have 'balances', it has unspent transaction outputs" },
          { id: "C3", text: "I understand the mempool — how transactions wait, fees are prioritized, and blocks are filled" },
          { id: "C4", text: "I know why 6 confirmations is the standard for finality and how block time affects security" },
          { id: "C5", text: "I understand the Lightning Network — how it works, why it exists, and its trade-offs vs on-chain" }
        ]
      },
      {
        id: "D", name: "Security & Self-Custody", icon: "🔒", weight: 0.20,
        questions: [
          { id: "D1", text: "I know what a seed phrase (mnemonic) is — and I understand that whoever has it, owns the Bitcoin" },
          { id: "D2", text: "I understand the principle of 'not your keys, not your coins' — and I practice self-custody" },
          { id: "D3", text: "I use a hardware wallet (or similar cold storage) and understand the difference from hot wallets" },
          { id: "D4", text: "I can identify common Bitcoin scams — dusting, fake wallets, phishing, recovery scams — and avoid them" },
          { id: "D5", text: "I have a plan for inheritance of my Bitcoin — my family can access it if something happens to me" }
        ]
      }
    ],
    gradeBands: [
      { min: 85, grade: "A", label: "₿ Bitcoin Maximalist", desc: "You don't just understand Bitcoin — you live it. Game theory, Austrian economics, self-custody, Lightning Network. You can explain it to anyone. Keep deepening your knowledge and help onboard others. The rabbit hole goes deeper.", prob: "Literacy: Deep", color: "#f7931a" },
      { min: 70, grade: "B", label: "🧠 Informed Bitcoiner", desc: "Solid understanding across the board. You know the fundamentals, economics, and security. The gap to Maximalist is mostly depth — Austrian economics, technical details, and Lightning. Keep reading and experimenting.", prob: "Literacy: Informed", color: "#3b82f6" },
      { min: 55, grade: "C", label: "💪 Competent User", desc: "You know the basics and have used Bitcoin. But there are gaps in economic understanding and technical depth. Focus on: why Bitcoin is sound money, how UTXOs work, and mastering self-custody.", prob: "Literacy: Competent", color: "#10b981" },
      { min: 40, grade: "D", label: "🌱 Curious Beginner", desc: "You've heard about Bitcoin and know it's 'digital gold', but can't explain how or why. Start with the basics: what is money, why 21 million, how mining works, and how to use a wallet safely.", prob: "Literacy: Beginner", color: "#f59e0b" },
      { min: 0,  grade: "F", label: "❓ Bitcoin Outsider", desc: "You know Bitcoin from headlines — volatile, scams, Elon Musk. But the real Bitcoin is deeper. Start with the Bitcoin whitepaper (9 pages), watch 'But how does Bitcoin actually work?' by 3Blue1Brown, and read 'The Bitcoin Standard'.", prob: "Literacy: Outsider", color: "#ef4444" }
    ]
  },
  "ai-ethics-literacy": {
    id: "ai-ethics-literacy",
    title: "🤖 AI Ethics & Safety Literacy",
    icon: "🤖",
    subtitle: "24-question test — Bias, Privacy, Accountability, Misuse",
    tags: ["Technology", "AI", "Ethics"],
    description: "How ethically aware are you when working with AI? Measure your literacy across Bias, Privacy, Accountability, and Misuse Prevention.",
    standalone: "ai-ethics-literacy.html",
    footer: "Behavioral self-assessment based on AI ethics frameworks (NIST AI RMF, EU AI Act, AI Fairness 360)",
    questionsPerCategory: 6,
    maxPerQuestion: 5,
    categories: [
      {
        id: "A", name: "Bias Awareness", icon: "⚖️", weight: 0.28,
        questions: [
          { id: "A1", text: "I check whether my training data represents diverse demographics before building an AI model." },
          { id: "A2", text: "I can identify common sources of bias (sampling bias, labeling bias, historical bias) in AI systems." },
          { id: "A3", text: "When I see an AI prediction that seems unfair, I investigate the root cause rather than accepting it." },
          { id: "A4", text: "I consider how an AI model might perform differently across gender, race, age, or other demographic groups." },
          { id: "A5", text: "I test AI outputs for fairness using established metrics before deploying to production." },
          { id: "A6", text: "I understand the difference between statistical parity, equal opportunity, and other fairness metrics." }
        ]
      },
      {
        id: "B", name: "Privacy Consciousness", icon: "🔒", weight: 0.24,
        questions: [
          { id: "B1", text: "I review what personal data an AI system collects before I use or deploy it." },
          { id: "B2", text: "I ensure that AI training data has been properly anonymized or de-identified." },
          { id: "B3", text: "I understand the privacy implications of sharing data with third-party AI APIs." },
          { id: "B4", text: "I know what data minimization means and apply it when designing AI solutions." },
          { id: "B5", text: "I can explain the consent requirements for using personal data in AI systems." },
          { id: "B6", text: "I stay informed about privacy regulations (GDPR, CCPA, etc.) that apply to AI systems." }
        ]
      },
      {
        id: "C", name: "Accountability Mindset", icon: "📋", weight: 0.24,
        questions: [
          { id: "C1", text: "I believe humans should always have the final say in high-stakes AI decisions." },
          { id: "C2", text: "I document my AI model's decisions, limitations, and known failure modes for auditability." },
          { id: "C3", text: "I know who is responsible when an AI system causes harm — and I believe that person is human, not the AI." },
          { id: "C4", text: "I advocate for transparency and explainability in AI systems I build or work with." },
          { id: "C5", text: "I support independent auditing and third-party review of AI systems for ethical compliance." },
          { id: "C6", text: "I push back when I see AI being deployed without adequate human oversight or ethical review." }
        ]
      },
      {
        id: "D", name: "Misuse Prevention", icon: "🚫", weight: 0.24,
        questions: [
          { id: "D1", text: "I consider how the AI tools I build or use could be misused by bad actors." },
          { id: "D2", text: "I implement safeguards (rate limits, content filters, authentication) to prevent AI abuse." },
          { id: "D3", text: "I am aware of common AI misuse scenarios: deepfakes, automated harassment, and disinformation campaigns." },
          { id: "D4", text: "I think twice before using AI for tasks where errors could cause real-world harm." },
          { id: "D5", text: "I can clearly distinguish between legitimate AI use and potentially harmful applications." },
          { id: "D6", text: "I follow responsible disclosure practices when I discover vulnerabilities in AI systems." }
        ]
      }
    ],
    gradeBands: [
      { min: 85, grade: "A", label: "🛡️ Ethics Guardian", desc: "You embody AI ethics across all dimensions — bias awareness, privacy, accountability, and misuse prevention. You're the person others turn to for ethical guidance. Keep leading by example and mentoring those around you.", prob: "Guardian", color: "#10b981" },
      { min: 70, grade: "B", label: "👁️ Conscious Practitioner", desc: "You have solid ethical awareness with clear strengths. You understand the landscape but have areas where deeper knowledge or consistent practice would help. Focus on your lowest-scoring category.", prob: "Conscious Practitioner", color: "#3b82f6" },
      { min: 55, grade: "C", label: "🌱 Developing Awareness", desc: "You have a foundation and recognize that AI ethics matters. Some gaps exist in specific areas. Consistent learning and deliberate practice will elevate your maturity significantly.", prob: "Developing", color: "#f59e0b" },
      { min: 40, grade: "D", label: "⚠️ Limited Awareness", desc: "Your understanding of AI ethics is partial. You may recognize some risks but haven't developed consistent practices. Start with foundational concepts in your weakest category.", prob: "Limited", color: "#ef4444" },
      { min: 0,  grade: "F", label: "❌ Unaware", desc: "AI ethics is new territory for you. You haven't thought deeply about bias, privacy, accountability, or misuse. The good news: the journey starts here. Pick one category and begin learning today.", prob: "Unaware", color: "#dc2626" }
    ]
  },
  "investor-psychology": {
    id: "investor-psychology",
    title: "🧠 Investor Psychology Assessment",
    icon: "🧠",
    subtitle: "20-question test — Loss Aversion, FOMO, Overconfidence, Discipline",
    tags: ["Finance", "Psychology"],
    description: "How susceptible are you to behavioral biases? Measure your psychological vulnerability across 4 key dimensions that affect every trade you make.",
    standalone: "investor-psychology.html",
    footer: "Behavioral finance self-assessment — Loss Aversion, FOMO, Overconfidence, Discipline",
    questionsPerCategory: 5,
    maxPerQuestion: 5,
    categories: [
      {
        id: "A", name: "Loss Aversion", icon: "😰", weight: 0.30,
        questions: [
          { id: "A1", text: "I accept losses as part of trading and move on without emotional distress" },
          { id: "A2", text: "I cut losing positions quickly when they hit my stop-loss — no hesitation" },
          { id: "A3", text: "A $100 loss and a $100 gain feel emotionally equal to me — I don't favor one over the other" },
          { id: "A4", text: "After a loss, I stick to my plan instead of trying to 'get even' immediately" },
          { id: "A5", text: "I feel comfortable being in cash — waiting for the right setup, not forcing trades" }
        ],
        recommendations: [
          { maxScore: 40, text: "You struggle to cut losses and exit losing positions. Start with hard stop-losses — set them before entering and never move them. Practice the \"3-second rule\": when stop hits, exit within 3 seconds." },
          { maxScore: 70, text: "You have some awareness of loss aversion but it still affects your decisions. Try \"deliberate practice\" — close one position early every week to train yourself that losses are normal and survivable." },
          { maxScore: 100, text: "You handle losses well emotionally. Keep using stop-losses and maintain your detachment. Your superpower: you can take losses without hesitation and move to the next trade." }
        ]
      },
      {
        id: "B", name: "FOMO", icon: "🔥", weight: 0.25,
        questions: [
          { id: "B1", text: "I skip trades that don't fit my setup, even when the market is moving fast" },
          { id: "B2", text: "I feel calm when I see a coin pumping and I'm not in it" },
          { id: "B3", text: "I enter trades based on my own analysis, not because others are buying" },
          { id: "B4", text: "I can go a full day without checking prices and feel completely fine" },
          { id: "B5", text: "Other people's trading wins don't affect my strategy — I make independent decisions" }
        ],
        recommendations: [
          { maxScore: 40, text: "FOMO drives your trading decisions. You enter positions based on fear, not analysis. Implement a \"24-hour rule\" — wait 24 hours before entering any trade. If it still looks good, analyze it properly with your checklist." },
          { maxScore: 70, text: "You feel FOMO but can sometimes resist. Strengthen your pre-trade checklist — only enter when ALL conditions are met, not most. Reduce your screen time and price-check frequency." },
          { maxScore: 100, text: "You're immune to market noise. You trade your plan, not the crowd. Keep your independence — it's your greatest edge as a trader." }
        ]
      },
      {
        id: "C", name: "Overconfidence", icon: "🦚", weight: 0.25,
        questions: [
          { id: "C1", text: "After a winning streak, I become more cautious, not more aggressive" },
          { id: "C2", text: "I recognize that luck plays a significant role in short-term trading results" },
          { id: "C3", text: "I question my analysis and actively consider alternative scenarios before entering" },
          { id: "C4", text: "I keep my position size consistent regardless of recent results — no 'doubling down'" },
          { id: "C5", text: "I attribute both wins and losses to the same standard: process over outcome" }
        ],
        recommendations: [
          { maxScore: 40, text: "Overconfidence is your blind spot. After wins, you increase risk without realizing it. Solution: after every winning trade, reduce your position size by 25% for the next 3 trades. This breaks the \"hot hand\" cycle." },
          { maxScore: 70, text: "You're aware of overconfidence but it creeps in after success. Keep a \"humble journal\" — after every trade (win or loss), write down what you could have done better." },
          { maxScore: 100, text: "You're properly calibrated — you know your limits and respect uncertainty. Your humility is your edge. Keep questioning your assumptions and considering alternative scenarios." }
        ]
      },
      {
        id: "D", name: "Discipline", icon: "⚔️", weight: 0.20,
        questions: [
          { id: "D1", text: "I follow my trading plan with 90%+ consistency" },
          { id: "D2", text: "I keep a detailed trade journal with entry/exit rationale and emotional state" },
          { id: "D3", text: "I set a stop-loss before entering every trade and never move it wider" },
          { id: "D4", text: "I wait patiently for my specific setup to appear before I trade" },
          { id: "D5", text: "I do weekly reviews of my trades to identify patterns and improve my strategy" }
        ],
        recommendations: [
          { maxScore: 40, text: "You trade without a plan or consistent rules. This is the most dangerous gap. Start with: write a 1-page trading plan, define entry/exit rules, and follow it for 20 trades minimum. No deviations." },
          { maxScore: 70, text: "You have a plan but don't always follow it. Pick ONE rule and commit to it 100% for 30 days — no exceptions. Then add another rule. Consistency builds discipline." },
          { maxScore: 100, text: "You have strong discipline and process adherence. Keep journaling, keep reviewing, keep refining. Your discipline is a competitive advantage that most traders lack." }
        ]
      }
    ],
    gradeBands: [
      { min: 85, grade: "A", label: "🧘 Stoic Mind", desc: "You have the psychological profile of a top-tier trader. Minimal biases, iron discipline, and emotional neutrality. You're in the top 5% mentally. Your edge is not strategy — it's your psychology. Keep refining your process and maintain your humility.", prob: "Stoic Mind", color: "#10b981" },
      { min: 70, grade: "B", label: "⚖️ Balanced", desc: "You're aware of your biases and mostly keep them under control. Solid psychological foundation with room for improvement. Focus on your lowest-scoring category and practice deliberate awareness in live trading.", prob: "Balanced", color: "#3b82f6" },
      { min: 55, grade: "C", label: "🌱 Developing", desc: "One or more behavioral biases are affecting your trading decisions. You recognize the issues but haven't fully overcome them. Pick one category to work on for 30 days, track your progress, and re-test.", prob: "Developing", color: "#f59e0b" },
      { min: 40, grade: "D", label: "⚠️ Vulnerable", desc: "Your biases are actively hurting your trading results. Loss aversion, FOMO, or overconfidence is costing you money. This is the most important area to work on — psychology matters more than strategy. Start with the recommendations below.", prob: "Vulnerable", color: "#ef4444" },
      { min: 0,  grade: "F", label: "🔴 Reckless", desc: "Multiple strong biases are putting your capital at serious risk. Emotional trading, revenge trading, and poor discipline are a dangerous combination. Stop trading live. Go to testnet or paper trading for 3 months while you work on your psychology.", prob: "Reckless", color: "#dc2626" }
    ]
  },
  "burnout-risk": {
    id: "burnout-risk",
    title: "🔥 Burnout Risk Assessment",
    icon: "🔥",
    subtitle: "25-question test — Exhaustion, Cynicism, Efficacy, Recovery",
    description: "Measure your burnout risk across 4 dimensions — Exhaustion, Cynicism, Efficacy, and Recovery",
    standalone: "burnout-risk.html",
    footer: "Based on Maslach Burnout Inventory (MBI) framework — extended with Recovery dimension",
    tags: ["Health", "Psychology"],
    questionsPerCategory: 6,
    maxPerQuestion: 5,
    categories: [
      {
        id: "A", name: "Exhaustion", icon: "😰", weight: 0.30,
        questions: [
          { id: "A1", text: "I feel energized when I start my workday" },
          { id: "A2", text: "I sleep well and wake up feeling rested" },
          { id: "A3", text: "I have enough physical energy to get through my workday" },
          { id: "A4", text: "I rarely feel emotionally drained at work" },
          { id: "A5", text: "I can concentrate on my tasks without mental fatigue" },
          { id: "A6", text: "I don't feel tired even after a full day of work" },
          { id: "A7", text: "I bounce back quickly from stressful work situations" }
        ]
      },
      {
        id: "B", name: "Cynicism", icon: "🧊", weight: 0.25,
        questions: [
          { id: "B1", text: "I find meaning and purpose in my work" },
          { id: "B2", text: "I care about the quality of my work output" },
          { id: "B3", text: "I feel enthusiastic about my work projects" },
          { id: "B4", text: "I believe my work makes a positive impact" },
          { id: "B5", text: "I am interested in learning new skills for my job" },
          { id: "B6", text: "I feel connected to my team and colleagues" }
        ]
      },
      {
        id: "C", name: "Efficacy", icon: "💪", weight: 0.25,
        questions: [
          { id: "C1", text: "I feel effective in my role at work" },
          { id: "C2", text: "I consistently meet my work goals and deadlines" },
          { id: "C3", text: "I handle work challenges with confidence" },
          { id: "C4", text: "I receive positive feedback about my work performance" },
          { id: "C5", text: "I feel I contribute meaningfully to my team's success" },
          { id: "C6", text: "I can solve problems that come up at work" }
        ]
      },
      {
        id: "D", name: "Recovery", icon: "🧘", weight: 0.20,
        questions: [
          { id: "D1", text: "I disconnect from work completely during time off" },
          { id: "D2", text: "I maintain clear boundaries between work and personal life" },
          { id: "D3", text: "I take regular breaks during the workday" },
          { id: "D4", text: "I have hobbies and activities outside of work" },
          { id: "D5", text: "I use my vacation days and actually rest" },
          { id: "D6", text: "I practice habits that help me recharge (exercise, meditation, etc.)" }
        ]
      }
    ],
    gradeBands: [
      { min: 85, grade: "A", label: "Thriving", desc: "Low burnout risk, strong recovery habits. You maintain energy, engagement, and effectiveness at work.", prob: "Thriving", color: "#10b981" },
      { min: 70, grade: "B", label: "Balanced", desc: "Manageable stress with good self-awareness. You have healthy habits but watch for early warning signs.", prob: "Balanced", color: "#3b82f6" },
      { min: 55, grade: "C", label: "At Risk", desc: "Early signs of burnout are present. Pick your lowest-scoring category and start with recommendations today.", prob: "At Risk", color: "#f59e0b" },
      { min: 40, grade: "D", label: "High Risk", desc: "Active burnout symptoms detected. You need to take action — reduce workload, strengthen boundaries, and prioritize recovery.", prob: "High Risk", color: "#ef4444" },
      { min: 0, grade: "F", label: "Severe Burnout", desc: "Critical burnout risk. Professional support is strongly recommended.", prob: "Severe", color: "#dc2626" }
    ]
  },
  "imposter-syndrome": {
    id: "imposter-syndrome",
    title: "🎭 Imposter Syndrome Assessment",
    icon: "🎭",
    subtitle: "24-question test — Competence Doubt, Attribution, Perfectionism, Disclosure",
    description: "Measure your impostor characteristics across 4 dimensions — Competence Doubt, Attribution, Perfectionism, Disclosure",
    standalone: "imposter-syndrome.html",
    footer: "Based on Clance Impostor Phenomenon Scale (CIPS) framework — extended with 4-dimensional scoring",
    tags: ["Psychology", "Health"],
    questionsPerCategory: 6,
    maxPerQuestion: 5,
    categories: [
      {
        id: "A", name: "Competence Doubt", icon: "🧠", weight: 0.30,
        questions: [
          { id: "A1", text: "I feel confident in my technical abilities when starting a new project" },
          { id: "A2", text: "I believe I have the skills required for my current role" },
          { id: "A3", text: "I trust my own judgment when making technical decisions" },
          { id: "A4", text: "I feel I deserve the recognition I receive at work" },
          { id: "A5", text: "I compare myself to others and feel I measure up" },
          { id: "A6", text: "I accept compliments about my work without dismissing them" }
        ]
      },
      {
        id: "B", name: "Attribution", icon: "🎯", weight: 0.25,
        questions: [
          { id: "B1", text: "I believe my successes are due to my own skills and effort" },
          { id: "B2", text: "I think my achievements are repeatable, not just one-time flukes" },
          { id: "B3", text: "I feel I earned my position through merit" },
          { id: "B4", text: "When I succeed, I attribute it to my preparation and hard work" },
          { id: "B5", text: "I believe I can reproduce my successes in the future" },
          { id: "B6", text: "I feel my career progress is a result of my competence" }
        ]
      },
      {
        id: "C", name: "Perfectionism", icon: "✨", weight: 0.25,
        questions: [
          { id: "C1", text: "I feel satisfied with my work even when it's not perfect" },
          { id: "C2", text: "I accept that making mistakes is part of learning" },
          { id: "C3", text: "I can submit work that is good enough without excessive revision" },
          { id: "C4", text: "I am comfortable asking for help when I'm stuck" },
          { id: "C5", text: "I set realistic expectations for myself at work" },
          { id: "C6", text: "I can celebrate progress without fixating on what's unfinished" }
        ]
      },
      {
        id: "D", name: "Disclosure", icon: "🙈", weight: 0.20,
        questions: [
          { id: "D1", text: "I feel comfortable sharing my opinions in meetings" },
          { id: "D2", text: "I can honestly discuss my career achievements with others" },
          { id: "D3", text: "I feel I can be myself at work without fear of exposure" },
          { id: "D4", text: "I speak up about my contributions during team discussions" },
          { id: "D5", text: "I am open about my knowledge gaps without feeling ashamed" },
          { id: "D6", text: "I feel I belong in my professional community" }
        ]
      }
    ],
    gradeBands: [
      { min: 85, grade: "A", label: "Confident", desc: "Low impostor characteristics. You trust your skills, own your successes, and set realistic standards.", prob: "Confident", color: "#10b981" },
      { min: 70, grade: "B", label: "Self-Aware", desc: "Moderate impostor experiences. You have healthy self-awareness but occasional doubt creeps in.", prob: "Self-Aware", color: "#3b82f6" },
      { min: 55, grade: "C", label: "Growing", desc: "Noticeable impostor patterns are present. One or more dimensions need attention.", prob: "Growing", color: "#8b5cf6" },
      { min: 40, grade: "D", label: "Struggling", desc: "Strong impostor feelings are actively affecting your career. Talk to a mentor or therapist.", prob: "Struggling", color: "#f59e0b" },
      { min: 0, grade: "F", label: "Intense", desc: "Severe impostor phenomenon. Professional support is strongly recommended.", prob: "Intense", color: "#ef4444" }
    ]
  },
  "procrastination-profile": {
    id: "procrastination-profile",
    title: "📋 Procrastination Profile",
    icon: "📋",
    subtitle: "20-question test — Emotional Avoidance, Impulse & Focus, Planning & Prioritization, Follow-Through",
    tags: ["Psychology", "Productivity"],
    description: "Why do you procrastinate? Measure your procrastination profile across 4 psychological dimensions of delay.",
    standalone: "procrastination-profile.html",
    footer: "Behavioral self-assessment based on procrastination research (Cambridge University, Steel 2007, Pychyl 2013)",
    questionsPerCategory: 5,
    maxPerQuestion: 5,
    categories: [
      {
        id: "A", name: "Emotional Avoidance", icon: "😰", weight: 0.30,
        questions: [
          { id: "A1", text: "I start tasks without waiting for the perfect conditions or the 'right moment'" },
          { id: "A2", text: "When a task feels overwhelming, I break it into small steps and begin immediately" },
          { id: "A3", text: "I accept that 'good enough' is better than perfect and submit work without excessive polishing" },
          { id: "A4", text: "I handle critical feedback without it derailing my progress or stopping me from continuing" },
          { id: "A5", text: "I start difficult tasks even when I'm worried I might not do them perfectly" }
        ]
      },
      {
        id: "B", name: "Impulse & Focus", icon: "🎯", weight: 0.25,
        questions: [
          { id: "B1", text: "I stay focused on my task without checking social media, messages, or notifications" },
          { id: "B2", text: "When I hit a difficulty, I push through rather than switching to an easier task" },
          { id: "B3", text: "I can work on a single task for 45+ minutes without losing concentration" },
          { id: "B4", text: "I complete one task at a time rather than juggling multiple things at once" },
          { id: "B5", text: "I follow a structured schedule rather than working spontaneously whenever I feel like it" }
        ]
      },
      {
        id: "C", name: "Planning & Prioritization", icon: "📋", weight: 0.25,
        questions: [
          { id: "C1", text: "I prioritize tasks by importance, not by what feels easiest or most pleasant" },
          { id: "C2", text: "I break large projects into specific, actionable steps before I start working" },
          { id: "C3", text: "I set realistic deadlines for myself and actually meet them" },
          { id: "C4", text: "I start important tasks early instead of waiting until the last minute" },
          { id: "C5", text: "I maintain a clear to-do system (digital or paper) that I actually follow consistently" }
        ]
      },
      {
        id: "D", name: "Follow-Through", icon: "🏁", weight: 0.20,
        questions: [
          { id: "D1", text: "I finish what I start — most of my projects reach completion" },
          { id: "D2", text: "I follow up on commitments without needing reminders from others" },
          { id: "D3", text: "When I lose momentum on a task, I find a way to regain it quickly" },
          { id: "D4", text: "I complete the last 20% of a project with the same energy as the first 20%" },
          { id: "D5", text: "I hold myself accountable for deadlines without needing external pressure" }
        ]
      }
    ],
    gradeBands: [
      { min: 85, grade: "A", label: "🏆 The Executor", desc: "You rarely procrastinate. When you commit, you act. You handle emotions, focus, planning, and follow-through with consistency. Your challenge: help others who struggle, and watch for complacency — even Executors can slip.", prob: "Executor", color: "#10b981" },
      { min: 70, grade: "B", label: "✅ The Balanced", desc: "You procrastinate occasionally, but you're aware of it and usually catch yourself. One or two dimensions may be dragging you down. Targeted work on those areas will move you to Executor level.", prob: "Balanced", color: "#3b82f6" },
      { min: 55, grade: "C", label: "⏳ The Staller", desc: "Procrastination is a noticeable pattern in your life. Some areas are strong, others are weak. Your specific archetype(s) are becoming clear — use the category recommendations below to build targeted habits.", prob: "Staller", color: "#f59e0b" },
      { min: 40, grade: "D", label: "🔴 The Struggler", desc: "Procrastination is actively affecting your work, health, or relationships. Multiple dimensions need attention. Pick ONE category to work on for 30 days before moving to the next. Small consistent steps matter more than big plans.", prob: "Struggler", color: "#ef4444" },
      { min: 0,  grade: "F", label: "🚫 The Paralyzed", desc: "Severe procrastination is significantly impacting your life. You're stuck in avoidance loops, and it's hurting your goals and wellbeing. Please be kind to yourself — this is a pattern, not a character flaw. Consider professional support (therapist, coach) and start with the smallest possible action today.", prob: "Paralyzed", color: "#dc2626" }
    ]
  },
  "startup-founder-readiness": {
    id: "startup-founder-readiness",
    title: "🚀 Startup Founder Readiness",
    icon: "🚀",
    subtitle: "20-question test — Risk Tolerance, Vision Clarity, Execution, Loneliness",
    tags: ["Business", "Career", "Entrepreneurship"],
    description: "How ready are you to build a startup? 4 critical dimensions — Risk Tolerance, Vision Clarity, Execution, Loneliness & Resilience.",
    standalone: "startup-founder-readiness.html",
    footer: "Behavioral self-assessment — 4 dimensions of founder readiness. Based on UCL founder resilience research (2024–2025) and entrepreneurial personality studies.",
    questionsPerCategory: 5,
    maxPerQuestion: 5,
    categories: [
      {
        id: "A", name: "Risk Tolerance", icon: "🎯", weight: 0.30,
        questions: [
          { id: "A1", text: "Before making a risky business decision, I systematically evaluate the worst-case scenario" },
          { id: "A2", text: "I can move forward confidently with 60-70% of the information I'd ideally want" },
          { id: "A3", text: "I have clear criteria for when to pivot, shut down, or persevere on a project" },
          { id: "A4", text: "I separate emotional conviction from calculated risk when making decisions" },
          { id: "A5", text: "I take bold action when the potential upside justifies the risk, even if failure is possible" }
        ]
      },
      {
        id: "B", name: "Vision Clarity", icon: "🔭", weight: 0.25,
        questions: [
          { id: "B1", text: "I can articulate my startup's core value proposition in one clear sentence" },
          { id: "B2", text: "I have a clear 12-month vision for where my startup needs to be" },
          { id: "B3", text: "I regularly revisit and refine my vision based on what I learn from customers" },
          { id: "B4", text: "I say \"no\" to promising opportunities that don't align with my core vision" },
          { id: "B5", text: "I understand my target customer's problem deeply enough to explain it better than they can" }
        ]
      },
      {
        id: "C", name: "Execution", icon: "⚡", weight: 0.25,
        questions: [
          { id: "C1", text: "I complete my most important task of the day before checking email or social media" },
          { id: "C2", text: "I break down big goals into weekly, actionable steps with clear owners" },
          { id: "C3", text: "I ship things that are \"good enough\" rather than waiting for perfection" },
          { id: "C4", text: "I track key metrics weekly and adjust my actions based on data" },
          { id: "C5", text: "I maintain consistent output over weeks — not bursts of intense work followed by crashes" }
        ]
      },
      {
        id: "D", name: "Loneliness & Resilience", icon: "🧠", weight: 0.20,
        questions: [
          { id: "D1", text: "I have a support network of fellow founders or mentors I can talk to honestly" },
          { id: "D2", text: "I maintain hobbies, friendships, and routines outside of my startup" },
          { id: "D3", text: "When a major setback happens, I process the emotion and return to work within 48 hours" },
          { id: "D4", text: "I can spend long stretches working alone without my mood or motivation declining" },
          { id: "D5", text: "I talk about my struggles with someone I trust rather than bottling them up" }
        ]
      }
    ],
    gradeBands: [
      { min: 85, grade: "A", label: "💎 Resilient Founder", desc: "You have the complete founder stack — vision, execution, calculated risk-taking, and emotional resilience. You're built for the startup journey. Founders like you have the highest survival odds. Keep building, and surround yourself with people who challenge you.", prob: "Founder: Elite", color: "#10b981" },
      { min: 70, grade: "B", label: "🏗️ Builder", desc: "Strong execution and smart risk-taking. You ship consistently and make things happen. Your weakest area is likely Vision (seeing ahead clearly) or Loneliness (emotional resilience under isolation). Identify it and create a 90-day plan to improve it. Consider a co-founder who complements your gaps.", prob: "Founder: Strong", color: "#3b82f6" },
      { min: 55, grade: "C", label: "🚀 Visionary", desc: "You see possibilities others miss. Your vision is your superpower — but execution inconsistency or working alone holds you back. Find a co-founder who loves operations and systems. Together, you're unstoppable.", prob: "Founder: Emerging", color: "#f59e0b" },
      { min: 40, grade: "D", label: "⚙️ Operator", desc: "Reliable, steady, and disciplined. You run a tight ship — but your risk appetite and vision clarity may limit you to lifestyle businesses or slow growth. Consider acquiring an existing business rather than inventing from scratch.", prob: "Founder: Grounded", color: "#ef4444" },
      { min: 0,  grade: "F", label: "🎲 Gambler", desc: "You move fast and take big swings. That energy is valuable — but without structure, discipline, and emotional support, the startup game will burn you out. Slow down. Build systems. Join a founder group. Read \"The Lean Startup\" before your next move.", prob: "Founder: High-Risk", color: "#dc2626" }
    ]
  },
  "salary-negotiation-confidence": {
    id: "salary-negotiation-confidence",
    title: "💰 Salary Negotiation Confidence",
    icon: "💰",
    subtitle: "20-question test — Market Knowledge, Ask Comfort, Value Articulation, Walk-Away Power",
    tags: ["Career", "Business", "Finance"],
    description: "How confident are you at negotiating salary? 4 critical skills — Market Knowledge, Ask Comfort, Value Articulation, Walk-Away Power.",
    standalone: "salary-negotiation-confidence.html",
    footer: "Behavioral self-assessment — 4 dimensions of salary negotiation confidence. Based on Harvard PON negotiation theory (BATNA, Fisher & Ury), personality-negotiation research (2024–2026), and total compensation benchmarking best practices.",
    questionsPerCategory: 5,
    maxPerQuestion: 5,
    categories: [
      {
        id: "A", name: "Market Knowledge", icon: "💰", weight: 0.25,
        questions: [
          { id: "A1", text: "I know the typical salary range for my role, experience level, and location" },
          { id: "A2", text: "I research compensation benchmarks before every salary negotiation" },
          { id: "A3", text: "I understand total compensation — base salary, equity, bonus, and benefits — and how to value each" },
          { id: "A4", text: "I can name 3+ comparable companies' compensation ranges for my position" },
          { id: "A5", text: "I know the difference between market rate, median, and 75th percentile for my role" }
        ]
      },
      {
        id: "B", name: "Ask Comfort", icon: "🗣️", weight: 0.25,
        questions: [
          { id: "B1", text: "I ask for what I'm worth without feeling guilty or anxious" },
          { id: "B2", text: "I initiate salary conversations — I don't wait for the employer to bring it up" },
          { id: "B3", text: "I'm comfortable discussing money openly with recruiters and hiring managers" },
          { id: "B4", text: "I state my desired salary range clearly without hedging or apologizing" },
          { id: "B5", text: "I can counter an offer without worrying it will damage the relationship" }
        ]
      },
      {
        id: "C", name: "Value Articulation", icon: "📊", weight: 0.25,
        questions: [
          { id: "C1", text: "I can list my top 3 career achievements with specific, quantified results" },
          { id: "C2", text: "I connect my past contributions directly to business outcomes — revenue, efficiency, or team impact" },
          { id: "C3", text: "I prepare a verbal pitch about my value before every salary conversation" },
          { id: "C4", text: "I ask questions that help me understand what the employer values most before negotiating" },
          { id: "C5", text: "I frame my compensation request around the value I bring, not what I personally need" }
        ]
      },
      {
        id: "D", name: "Walk-Away Power", icon: "🛡️", weight: 0.25,
        questions: [
          { id: "D1", text: "I always have another option — another offer, a current job, or freelance work — before entering salary talks" },
          { id: "D2", text: "I know my walk-away number and stick to it without second-guessing" },
          { id: "D3", text: "I'm willing to reject an offer that doesn't meet my minimum threshold" },
          { id: "D4", text: "I actively cultivate my professional network so I always have leverage in negotiations" },
          { id: "D5", text: "I calculate my BATNA (Best Alternative To Negotiated Agreement) before every negotiation" }
        ]
      }
    ],
    gradeBands: [
      { min: 85, grade: "A", label: "💎 Power Negotiator", desc: "You negotiate from strength: market-informed, confident, articulate, and never desperate. You maximize every offer and know exactly what you're worth. Your challenge: use your skills to mentor others — the best negotiators raise the whole table, not just themselves.", prob: "Negotiator: Elite", color: "#10b981" },
      { min: 70, grade: "B", label: "📚 The Researcher", desc: "Data is your superpower — you know the market cold. But knowledge without ask is wasted. Your bottleneck is speaking up. Practice stating your number out loud. Role-play with a friend. The gap between B and A is one uncomfortable conversation.", prob: "Negotiator: Informed", color: "#3b82f6" },
      { min: 55, grade: "C", label: "🎤 The Natural", desc: "You're confident and articulate — a natural communicator. But without market data or a walk-away plan, you're negotiating blind. Confident guesses can cost you $10K–$50K per job change. Add research and leverage to your natural charisma.", prob: "Negotiator: Confident", color: "#f59e0b" },
      { min: 40, grade: "D", label: "🛡️ The Independent", desc: "You have exit options and a firm walk-away point — that's rare and powerful. But leverage without skill is wasted. Learn the market, practice asking, and articulate your value. Your independence + these skills = unstoppable.", prob: "Negotiator: Leveraged", color: "#ef4444" },
      { min: 0,  grade: "F", label: "🐢 The Underearner", desc: "You're leaving significant money on the table. The good news: every category is improvable, and small gains compound over your entire career. A $10K improvement negotiated today is worth $200K+ over a career. Start with one category this quarter.", prob: "Negotiator: Beginner", color: "#dc2626" }
    ]
  },
  "freelancer-survival": {
    id: "freelancer-survival",
    title: "💪 Freelancer Survival Assessment",
    icon: "💪",
    subtitle: "20-question test — Client Management, Feast-Famine, Boundaries, Taxes",
    tags: ["Career", "Business", "Productivity"],
    description: "How well are you equipped to survive and thrive as a freelancer? Measure your readiness across 4 critical survival dimensions.",
    standalone: "freelancer-survival.html",
    footer: "Self-assessment for freelancers, independent contractors, and solopreneurs — 4 dimensions of freelance survival readiness.",
    questionsPerCategory: 5,
    maxPerQuestion: 5,
    categories: [
      {
        id: "A", name: "Client Management", icon: "🧑‍💼", weight: 0.30,
        questions: [
          { id: "A1", text: "I have a reliable system for consistently finding and attracting new clients" },
          { id: "A2", text: "I know when to fire a difficult client and have done so when necessary" },
          { id: "A3", text: "I write clear contracts and scope-of-work documents before starting every project" },
          { id: "A4", text: "I actively ask satisfied clients for referrals and receive them regularly" },
          { id: "A5", text: "I handle client feedback, scope changes, and difficult conversations professionally and calmly" }
        ],
        recommendations: [
          { maxScore: 40, text: "Your client pipeline is unreliable, which creates feast-famine pressure. Start with: define your ideal client profile, create a simple outreach system (3 cold outreaches/week), and write a contract template for every project. One referral client generates 3x the lifetime value of a cold lead — so start asking satisfied clients for referrals this week." },
          { maxScore: 70, text: "You have some client systems but they're inconsistent. Strengthen your weakest area: if you're good at acquisition but bad at firing bad clients, create a 'client red flag' checklist. If contracts are missing, use a template tool like HelloSign or PandaDoc. Refining one system per quarter compounds into serious income stability." },
          { maxScore: 100, text: "Your client management is a competitive advantage. Focus on premium positioning — raise rates for your best clients, build a referral-only pipeline, and systematize your onboarding. At this level, your time is better spent mentoring than managing." }
        ]
      },
      {
        id: "B", name: "Feast-Famine", icon: "📈↕️", weight: 0.25,
        questions: [
          { id: "B1", text: "I maintain a financial safety net of at least 3 months of living expenses" },
          { id: "B2", text: "I have recurring or retainer income that covers my baseline monthly expenses" },
          { id: "B3", text: "During slow periods, I proactively market myself rather than waiting and worrying" },
          { id: "B4", text: "My income is predictable enough that I can estimate my earnings for the next 3 months" },
          { id: "B5", text: "I have diversified income streams and am not reliant on a single client for most of my income" }
        ],
        recommendations: [
          { maxScore: 40, text: "The feast-famine cycle controls your life. This is the #1 freelancer killer. Immediate action: open a separate savings account, auto-transfer 10% of every payment into it, and don't touch it until you have 3 months of expenses saved. Even $50/week builds a $2,600 buffer in a year. Without this, one slow month can end your freelance career." },
          { maxScore: 70, text: "You have some financial stability but feast-famine still threatens. Focus on: convert one project client to a retainer (even a small one), build your pipeline to 4-6 weeks of visibility, and increase your savings rate to 20%. Predictable income is freedom." },
          { maxScore: 100, text: "Income stability is your superpower. Use it to take strategic risks — invest in courses, tools, or marketing that you couldn't afford in feast-famine mode. Consider building passive income products (digital products, templates, courses) to supplement client work." }
        ]
      },
      {
        id: "C", name: "Boundaries", icon: "🧱", weight: 0.25,
        questions: [
          { id: "C1", text: "I set clear working hours and stick to them consistently" },
          { id: "C2", text: "I say no to scope creep and unreasonable client requests without guilt" },
          { id: "C3", text: "I take weekends off and fully disconnect from work" },
          { id: "C4", text: "I communicate my availability and response times clearly to every new client" },
          { id: "C5", text: "I take regular vacations or breaks without fear of losing clients" }
        ],
        recommendations: [
          { maxScore: 40, text: "Weak boundaries are burning you out. Without clear limits, freelancing becomes a 24/7 job with no off switch — and that's unsustainable. Immediate steps: define non-negotiable work hours, turn off notifications after hours, and include response-time expectations in your contract. Freelancers without boundaries typically burn out within 2 years." },
          { maxScore: 70, text: "You have some boundaries but they break under pressure. When a big client asks for 'just one more thing' on Friday night, you say yes. Strengthen your enforcement: prepare polite refusal scripts in advance, and set an autoresponder for evenings and weekends." },
          { maxScore: 100, text: "Your boundaries protect your time and energy — this is rare and valuable. Now use that protected time strategically: invest in skill development, networking, or high-value work instead of just 'more hours'. Model good boundaries for your peers." }
        ]
      },
      {
        id: "D", name: "Taxes", icon: "💰", weight: 0.20,
        questions: [
          { id: "D1", text: "I set aside money for taxes from every payment I receive before spending any of it" },
          { id: "D2", text: "I know my tax obligations — deadlines, rates, brackets, and deductible expenses" },
          { id: "D3", text: "I keep organized financial records throughout the year (not just at tax season)" },
          { id: "D4", text: "I work with a tax professional or use accounting software to manage my freelance taxes" },
          { id: "D5", text: "I make estimated quarterly tax payments on time (if required in my jurisdiction)" }
        ],
        recommendations: [
          { maxScore: 40, text: "Taxes are a ticking time bomb for your freelance business. Late payments, missed deadlines, and disorganized records can result in penalties that eat 10-20% of your annual income. Start today: open a separate tax savings account, set aside 25-30% of every payment, and schedule a consultation with a freelance-friendly accountant. Most tax disasters are caused by avoidance, not complexity." },
          { maxScore: 70, text: "You have basic tax awareness but gaps exist. If you're not making quarterly estimated payments (where required), you're building a year-end surprise. If records are disorganized, use a tool like FreshBooks, QuickBooks Self-Employed, or a simple spreadsheet — updated weekly, not yearly." },
          { maxScore: 100, text: "Your tax systems are solid. Now optimize: work with a CPA who specializes in freelancers to find deductions you're missing (home office, equipment, software, education, health insurance). Proper tax optimization saves 5-15% annually — that's real money." }
        ]
      }
    ],
    gradeBands: [
      { min: 85, grade: "A", label: "🏗️ Freelance Architect", desc: "You've built a sustainable, resilient freelance business. Strong systems across client acquisition, financial stability, personal boundaries, and tax compliance keep you protected from the most common freelancer failures. You're in the top tier — most freelancers never reach this level. Keep mentoring others, raising your rates, and building passive income streams. Your freelance career is built to last.", prob: "Survival: Architect", color: "#10b981" },
      { min: 70, grade: "B", label: "🌟 Thriving Freelancer", desc: "Solid survivor with one or two areas that need attention. Most freelancers are still in feast-famine chaos while you've built stability. Identify your lowest category and create a 90-day improvement plan. Closing those gaps moves you from 'thriving' to 'architect' level — and increases your lifetime freelance earnings by tens of thousands.", prob: "Survival: Strong", color: "#3b82f6" },
      { min: 55, grade: "C", label: "⚠️ Surviving Freelancer", desc: "You're getting by, but one major client loss or emergency could derail everything. The survival gaps are real, but fixable. Focus on your weakest category first — that single improvement will have the biggest impact. A 3-month savings buffer alone moves most freelancers from 'surviving' to 'thriving'.", prob: "Survival: Moderate", color: "#f59e0b" },
      { min: 40, grade: "D", label: "🔴 Struggling Freelancer", desc: "Multiple survival gaps are actively hurting your freelance career. The feast-famine cycle, weak boundaries, or tax problems are costing you money and peace of mind. Pick ONE category and commit to 3 specific actions this month — not all four at once. Small consistent wins build momentum. Many successful freelancers started exactly where you are.", prob: "Survival: At Risk", color: "#ef4444" },
      { min: 0,  grade: "F", label: "🌱 Freelance Newcomer", desc: "Critical gaps across all survival dimensions. The good news: freelancing is a learnable skill, and every dimension is improvable. Start with two changes that will have the highest impact: (1) build a 3-month savings buffer (start with $50/week), and (2) set non-negotiable working hours. These two alone will dramatically improve your survival odds and reduce the stress that drives most freelancers back to regular employment.", prob: "Survival: Critical", color: "#dc2626" }
    ]
  },
  "adhd-self-screening": {
    id: "adhd-self-screening",
    title: "🧠 ADHD Self-Screening",
    icon: "🧠",
    subtitle: "20-question test — Focus, Hyperactivity, Executive Function, Coping",
    tags: ["Health", "Psychology"],
    description: "A self-awareness tool to understand your patterns of attention, energy, organization, and coping strategies. Not a diagnostic tool.",
    standalone: "adhd-self-screening.html",
    footer: "Based on ADHD behavioral research — Barkley (1997), Brown (2005), and WHO ASRS framework • For self-awareness only, not clinical diagnosis",
    questionsPerCategory: 5,
    maxPerQuestion: 5,
    categories: [
      {
        id: "A", name: "Focus", icon: "🎯", weight: 0.30,
        questions: [
          { id: "A1", text: "I can maintain sustained attention on a single task for 30+ minutes without my mind wandering" },
          { id: "A2", text: "When someone speaks to me, I listen fully without my attention drifting to other thoughts" },
          { id: "A3", text: "I can read a book or article from start to finish without needing to re-read paragraphs" },
          { id: "A4", text: "I complete tasks without getting sidetracked by other tasks that catch my attention" },
          { id: "A5", text: "I can work in a quiet environment without feeling the need for constant background stimulation" }
        ],
        recommendations: [
          { maxScore: 40, text: "Try the Pomodoro Technique — 25 min focus, 5 min break. Start with just 2 cycles. Use a timer app to build the habit. Remove phone from the room during focus blocks." },
          { maxScore: 70, text: "Your focus is functional but has room to grow. Identify your peak focus hours and schedule demanding tasks then. Reduce digital distractions with app blockers like Cold Turkey or Freedom." },
          { maxScore: 100, text: "Strong attention control! Leverage this by tackling deep work first. Your focus is a foundation for quality output. Guard your focus time jealously." }
        ]
      },
      {
        id: "B", name: "Hyperactivity", icon: "⚡", weight: 0.25,
        questions: [
          { id: "B1", text: "I feel comfortable sitting still during meetings or meals without needing to fidget or move" },
          { id: "B2", text: "I think carefully before speaking or acting, rather than acting on impulse" },
          { id: "B3", text: "My mind feels calm and settled, not constantly racing with multiple thoughts" },
          { id: "B4", text: "I can wait patiently in lines or queues without feeling restless or agitated" },
          { id: "B5", text: "I prefer one focused activity at a time rather than juggling many things at once" }
        ],
        recommendations: [
          { maxScore: 40, text: "Restlessness may be high. Try regular movement breaks — stand, stretch, or walk every 25 minutes. Fidget tools or standing desks can help channel energy. Practice the '3-second pause' before impulsive actions." },
          { maxScore: 70, text: "You manage restlessness reasonably well. Physical activity (even a 15 min walk) helps regulate energy. Practice pausing before decisions — 'sleep on it' for non-urgent choices." },
          { maxScore: 100, text: "Excellent impulse control and calm presence. You may be a source of steady energy for others. Guard quiet time in your schedule." }
        ]
      },
      {
        id: "C", name: "Executive Function", icon: "🧩", weight: 0.25,
        questions: [
          { id: "C1", text: "I organize my tasks and schedule effectively without procrastinating on priorities" },
          { id: "C2", text: "I consistently meet deadlines with time to spare" },
          { id: "C3", text: "I break large projects into manageable steps and follow through on each step" },
          { id: "C4", text: "I keep my physical space (desk, room, files) organized without letting clutter accumulate" },
          { id: "C5", text: "I can estimate how long a task will take and plan accordingly" }
        ],
        recommendations: [
          { maxScore: 40, text: "External structure is your friend. Use calendars, to-do lists, and phone reminders for everything. Break tasks into 5-minute micro-steps. Apps like Todoist or TickTick can help. The 2-minute rule: if it takes <2 min, do it now." },
          { maxScore: 70, text: "Organization is improving. Try weekly planning sessions — Sunday evening, 15 minutes. One habit: 'everything has a home' (physical and digital). Set 3 priorities per day, not 10." },
          { maxScore: 100, text: "Strong planning and organization skills. You can mentor others. Keep one system simple — don't over-engineer what works." }
        ]
      },
      {
        id: "D", name: "Coping", icon: "🛡️", weight: 0.20,
        questions: [
          { id: "D1", text: "I have specific strategies that help me stay focused and productive" },
          { id: "D2", text: "When I feel overwhelmed by tasks, I use effective techniques to regain control" },
          { id: "D3", text: "I have a support system (friends, family, or professionals) I can turn to for help" },
          { id: "D4", text: "I practice self-compassion — I don't criticize myself harshly when I struggle with focus or organization" },
          { id: "D5", text: "I regularly exercise, sleep well, and eat in ways that support my mental clarity" }
        ],
        recommendations: [
          { maxScore: 40, text: "Building coping skills is your priority. Start with ONE habit: 7+ hours sleep, daily movement, or 5 min mindfulness. Recovery is a skill, not a luxury. Consider tracking your mood and energy for 2 weeks to find patterns." },
          { maxScore: 70, text: "You have some strategies but need resilience depth. Add one tool: journaling, therapy (if available), or a structured support group. Consistency matters more than intensity — 5 min daily beats 1 hour weekly." },
          { maxScore: 100, text: "Your coping toolkit is strong — you bounce back well. Share what works with others. Stay vigilant: coping needs maintenance, not just acquisition." }
        ]
      }
    ],
    gradeBands: [
      { min: 85, grade: "A", label: "🧭 Self-Aware Navigator", desc: "You have a strong understanding of your cognitive patterns and effective strategies in place. You navigate challenges with awareness and resilience. Keep refining your systems — your self-knowledge is your superpower.", prob: "Awareness: High", color: "#10b981" },
      { min: 70, grade: "B", label: "🌱 Conscious Adaptor", desc: "You recognize your challenges and many strategies work well. Some areas could benefit from additional tools. Focus on strengthening your coping mechanisms in areas where you scored lower.", prob: "Awareness: Good", color: "#3b82f6" },
      { min: 55, grade: "C", label: "🔍 Emerging Awareness", desc: "You're starting to identify patterns in your focus, energy, and organization. Some challenges are clear, but strategies are still developing. Explore one new coping technique per week.", prob: "Awareness: Moderate", color: "#f59e0b" },
      { min: 40, grade: "D", label: "🌫️ Uncertain Explorer", desc: "Many aspects feel challenging and unclear. You may feel overwhelmed by daily demands. Consider journaling to track patterns — what times of day work best, what environments help, what drains you.", prob: "Awareness: Growing", color: "#ef4444" },
      { min: 0,  grade: "F", label: "🌪️ Overwhelmed", desc: "Daily life feels like a struggle — focus, organization, and restlessness are significant challenges. Please remember: this is a self-awareness tool, not a diagnosis. If daily life feels unmanageable, consider speaking with a healthcare professional who can provide personalized guidance.", prob: "Awareness: Starting", color: "#dc2626" }
    ]
  },
  "decision-fatigue-index": {
    id: "decision-fatigue-index",
    title: "🧠 Decision Fatigue Index",
    icon: "🧠",
    subtitle: "4 categories · 20 questions — Daily Load, Simplification, Delegation, Regret",
    tags: ["Psychology", "Productivity", "Health"],
    description: "Measure how depleted your decision-making capacity really is. 4 categories, 20 questions.",
    standalone: "decision-fatigue-index.html",
    footer: "Based on Baumeister's ego depletion research and modern cognitive load theory",
    questionsPerCategory: 5,
    maxPerQuestion: 5,
    categories: [
      {
        id: "A", name: "Daily Load", icon: "🎯", weight: 0.30,
        questions: [
          { id: "A1", text: "At the end of the day, I still have enough mental energy for personal decisions" },
          { id: "A2", text: "Unexpected decisions don't derail my day — I handle them calmly" },
          { id: "A3", text: "I schedule important decisions for the morning, when my mind is freshest" },
          { id: "A4", text: "I feel in control of how many decisions I need to make each day" },
          { id: "A5", text: "Even after a day full of decisions, I can think clearly about important matters" }
        ],
        recommendations: [
          { maxScore: 40, text: "Your decision volume is too high. Start by tracking how many decisions you make in a day — awareness is the first step. Identify 3 decisions you can defer or eliminate tomorrow." },
          { maxScore: 70, text: "You're managing okay, but heavy days still drain you. Try scheduling your hardest decisions before noon and protecting a 'no-decision' block (30-60 min) in your afternoon." },
          { maxScore: 100, text: "Excellent load management. You've mastered the art of preserving mental energy for what matters. Share your system with others — teaching reinforces your own habits." }
        ]
      },
      {
        id: "B", name: "Simplification", icon: "⚡", weight: 0.25,
        questions: [
          { id: "B1", text: "I have routines that automate small daily decisions (meals, clothes, schedule)" },
          { id: "B2", text: "I use checklists, templates, or automation to reduce the number of decisions I make" },
          { id: "B3", text: "I batch similar decisions together and handle them at once, not one by one" },
          { id: "B4", text: "I consciously limit my options before making a choice" },
          { id: "B5", text: "I have a system for saying 'no' to unnecessary decisions" }
        ],
        recommendations: [
          { maxScore: 40, text: "You're making too many small decisions manually. Pick one daily decision (breakfast, outfit, or commute) and automate it with a routine. One habit saves 50+ micro-decisions per week." },
          { maxScore: 70, text: "You have some systems, but inconsistency costs you. Try batching: group similar decisions (email, errands, meetings) into 2-3 time blocks per day." },
          { maxScore: 100, text: "Strong simplification skills. Your systems are working. Challenge yourself to eliminate one more decision category entirely — what can you put on autopilot next?" }
        ]
      },
      {
        id: "C", name: "Delegation", icon: "🤝", weight: 0.25,
        questions: [
          { id: "C1", text: "I confidently trust others to make decisions they are capable of handling" },
          { id: "C2", text: "I trust my team/colleagues/family to make good decisions without my input" },
          { id: "C3", text: "I rarely feel I need to personally approve every decision" },
          { id: "C4", text: "I proactively discuss which decisions others can take off my plate" },
          { id: "C5", text: "I'm comfortable releasing control over small decisions" }
        ],
        recommendations: [
          { maxScore: 40, text: "You're carrying too much alone. Start small: delegate one low-stakes decision this week (grocery planning, meeting scheduling, a routine work task). Trust builds with practice." },
          { maxScore: 70, text: "You delegate some but still hold on to too much. Identify 3 decisions you're currently making that someone else could handle. Delegate them this week." },
          { maxScore: 100, text: "You delegate effectively. Your team/network is a force multiplier. Consider mentoring others in delegation — the best way to master a skill is to teach it." }
        ]
      },
      {
        id: "D", name: "Regret", icon: "🛡️", weight: 0.20,
        questions: [
          { id: "D1", text: "I rarely second-guess decisions I've already made" },
          { id: "D2", text: "I'm okay with imperfect decisions — I don't dwell on them" },
          { id: "D3", text: "I don't lose sleep over decisions I made during a busy day" },
          { id: "D4", text: "When I make a wrong decision, I recover quickly and move on" },
          { id: "D5", text: "I trust my decision-making process, even when the outcome isn't perfect" }
        ],
        recommendations: [
          { maxScore: 40, text: "Decision regret is consuming your mental energy. Practice the '5-minute rule': after a decision, allow 5 minutes to reflect, then move on. Rehashing costs energy without improving outcomes." },
          { maxScore: 70, text: "You recover from bad decisions, but slowly. Try writing down your decision process before judging the outcome. A good process can produce a bad result — trust the process, not the outcome." },
          { maxScore: 100, text: "Healthy relationship with your decisions. You separate process from outcome. Use this resilience to take more calculated risks — your decision confidence is your superpower." }
        ]
      }
    ],
    gradeBands: [
      { min: 85, grade: "A", label: "🟢 Strategic Decider", desc: "Exceptional decision management. You conserve energy for what matters, delegate effectively, and rarely second-guess yourself. Your brain is optimized for high-impact choices.", prob: "Strategic", color: "#10b981" },
      { min: 70, grade: "B", label: "🔵 Balanced Decider", desc: "Good overall, but some areas need attention. Small improvements in simplification or delegation could save you hours of mental energy each week.", prob: "Balanced", color: "#3b82f6" },
      { min: 55, grade: "C", label: "🟡 Fatigued Decider", desc: "Decision fatigue is noticeable — you make worse choices later in the day. Time to build systems and routines. A 1-hour simplification investment saves 100+ hours per year.", prob: "Fatigued", color: "#f59e0b" },
      { min: 40, grade: "D", label: "🟠 Depleted Decider", desc: "Frequently impulsive or regrettable decisions. Your cognitive reserves are running low. Prioritize rest, routines, and delegation — your brain needs a break.", prob: "Depleted", color: "#f97316" },
      { min: 0,  grade: "F", label: "🔴 Crisis Zone", desc: "Critical level. Decision fatigue is draining your life quality. Immediate changes to routines, delegation, and recovery are essential. Start with one small routine today.", prob: "Crisis", color: "#dc2626" }
    ]
  },
  "overthinking-test": {
    id: "overthinking-test",
    title: "🧠 Overthinking Assessment",
    icon: "🧠",
    subtitle: "4 categories, 20 questions — Analysis Paralysis, Rehearsal, Rumination, Decision Speed",
    tags: ["Psychology", "Growth"],
    description: "Discover your overthinking patterns across 4 dimensions: Analysis Paralysis, Rehearsal, Rumination, Decision Speed",
    standalone: "overthinking-test.html",
    footer: "Based on cognitive psychology — analysis paralysis, rehearsal, rumination, and decision-speed frameworks",
    questionsPerCategory: 5,
    maxPerQuestion: 5,
    categories: [
      {
        id: "A", name: "Analysis Paralysis", icon: "🎯", weight: 0.30,
        questions: [
          { id: "A1", text: "I can weigh my options and reach a decision without getting stuck in \"what if\" loops" },
          { id: "A2", text: "When faced with multiple good choices, I pick one and move forward confidently" },
          { id: "A3", text: "I trust my initial analysis without needing to re-examine everything repeatedly" },
          { id: "A4", text: "I can make decisions with incomplete information without excessive anxiety" },
          { id: "A5", text: "I rarely second-guess myself after making a choice" }
        ]
      },
      {
        id: "B", name: "Rehearsal", icon: "🔄", weight: 0.25,
        questions: [
          { id: "B1", text: "I don't mentally rehearse conversations before they happen" },
          { id: "B2", text: "After a conversation ends, I can let it go without replaying it in my head" },
          { id: "B3", text: "I speak spontaneously without needing to plan every word in advance" },
          { id: "B4", text: "I don't worry about what I should have said differently after a conversation" },
          { id: "B5", text: "I rarely prepare multiple scripts for casual social interactions" }
        ]
      },
      {
        id: "C", name: "Rumination", icon: "🔁", weight: 0.25,
        questions: [
          { id: "C1", text: "I can let go of past mistakes without replaying them over and over" },
          { id: "C2", text: "I don't dwell on negative events long after they've passed" },
          { id: "C3", text: "I rarely think about embarrassing moments from the past" },
          { id: "C4", text: "I can move on from criticism without overthinking it" },
          { id: "C5", text: "I don't analyze past conversations for hidden meanings" }
        ]
      },
      {
        id: "D", name: "Decision Speed", icon: "⚡", weight: 0.20,
        questions: [
          { id: "D1", text: "I make most decisions quickly and confidently" },
          { id: "D2", text: "I don't need excessive time to choose between comparable options" },
          { id: "D3", text: "Once I've decided, I rarely reconsider or change my mind" },
          { id: "D4", text: "I trust my gut feeling when making decisions" },
          { id: "D5", text: "I don't postpone decisions because I can't choose" }
        ]
      }
    ],
    gradeBands: [
      { min: 85, grade: "A", label: "🧘 Clear Mind", desc: "You rarely overthink. Your mind is clear, decisive, and free from repetitive thought loops. You trust your decisions and move forward without second-guessing. This mental clarity is a rare gift — use it to make bold moves others hesitate on.", prob: "Clear Mind", color: "#10b981" },
      { min: 70, grade: "B", label: "⚖️ Balanced Thinker", desc: "You overthink sometimes, but generally keep it under control. Occasional mental replays or analysis paralysis happen under stress, but you find your way out. With a few targeted strategies, you can reduce overthinking further — saving hours of mental energy each week.", prob: "Balanced", color: "#3b82f6" },
      { min: 55, grade: "C", label: "🔄 Active Overthinker", desc: "Overthinking is a regular part of your life. You often replay conversations, get stuck in analysis, or dwell on the past. The good news: you're aware of it, and this test's recommendations are designed specifically for you. Small changes can recover 10+ hours of mental energy per week.", prob: "Active", color: "#f59e0b" },
      { min: 40, grade: "D", label: "🌀 Chronic Overthinker", desc: "Overthinking significantly impacts your daily life. You frequently experience analysis paralysis, rumination, and mental rehearsal. Your mental energy is drained by repetitive thought loops. The recommendations below are critical — every strategy you implement can reclaim real time and peace of mind.", prob: "Chronic", color: "#ef4444" },
      { min: 0,  grade: "F", label: "⛓️ Paralyzed Mind", desc: "Overthinking controls your life. Your mental energy is consumed by repetitive thought patterns that prevent action and peace. Seeking professional support alongside these recommendations is strongly advised. Recovery is possible — start with one small change today.", prob: "Paralyzed", color: "#dc2626" }
    ]
  },
  "chatgpt-dependency-index": {
    id: "chatgpt-dependency-index",
    title: "🤖 ChatGPT Dependency Index",
    icon: "🤖",
    subtitle: "20-question test — Daily Usage, Critical Thinking, Prompt Laziness, Offline Panic",
    tags: ["Technology", "AI", "Psychology"],
    description: "How dependent are you on ChatGPT? 4 dimensions of AI dependency.",
    standalone: "chatgpt-dependency-index.html",
    footer: "Based on behavioral psychology — AI dependency, cognitive outsourcing, and digital resilience patterns",
    questionsPerCategory: 5,
    maxPerQuestion: 5,
    categories: [
      {
        id: "A", name: "Daily Usage", icon: "📱", weight: 0.30,
        questions: [
          { id: "A1", text: "I go through entire days without using ChatGPT" },
          { id: "A2", text: "I only use ChatGPT for specific tasks, not as a general habit" },
          { id: "A3", text: "I have clear boundaries for when I do and don't use ChatGPT" },
          { id: "A4", text: "I can complete most daily tasks without AI assistance" },
          { id: "A5", text: "My ChatGPT usage is measured and intentional, not automatic" }
        ]
      },
      {
        id: "B", name: "Critical Thinking Loss", icon: "🧠", weight: 0.30,
        questions: [
          { id: "B1", text: "I always think through a problem myself before asking ChatGPT" },
          { id: "B2", text: "I question and verify ChatGPT's answers instead of accepting them" },
          { id: "B3", text: "I can solve problems independently without AI help" },
          { id: "B4", text: "I notice when ChatGPT's suggestions are wrong or misleading" },
          { id: "B5", text: "Using ChatGPT has not reduced my ability to think through problems" }
        ]
      },
      {
        id: "C", name: "Prompt Laziness", icon: "⚡", weight: 0.20,
        questions: [
          { id: "C1", text: "I write detailed, specific prompts rather than quick one-liners" },
          { id: "C2", text: "I structure my prompts with clear context and instructions" },
          { id: "C3", text: "I edit and refine AI outputs rather than using them verbatim" },
          { id: "C4", text: "I put genuine effort into my prompts even for simple requests" },
          { id: "C5", text: "When ChatGPT misunderstands, I improve my prompt rather than accepting poor output" }
        ]
      },
      {
        id: "D", name: "Offline Panic", icon: "😰", weight: 0.20,
        questions: [
          { id: "D1", text: "When ChatGPT is unavailable, I calmly continue my work with other tools" },
          { id: "D2", text: "I have a backup plan for when AI tools are down" },
          { id: "D3", text: "ChatGPT being offline doesn't affect my mood or productivity" },
          { id: "D4", text: "I can produce the same quality of work without ChatGPT" },
          { id: "D5", text: "I feel no anxiety when I can't access ChatGPT" }
        ]
      }
    ],
    gradeBands: [
      { min: 85, grade: "A", label: "🧠 Independent Thinker", desc: "You use ChatGPT as a tool — not a crutch. Healthy boundaries, sharp critical thinking, zero panic when offline. A 2025 survey of 666 people found that high AI dependency correlates with lower critical thinking — you're on the right side of that line. Keep it up.", prob: "Dependency: None", color: "#10b981" },
      { min: 70, grade: "B", label: "⚖️ Conscious User", desc: "You use ChatGPT regularly but stay aware. You question outputs and maintain some independence. Watch for the drift — every year of heavy AI use can quietly erode 10-15% of independent thinking if unchecked.", prob: "Dependency: Low", color: "#3b82f6" },
      { min: 55, grade: "C", label: "🤖 Habitual User", desc: "AI is becoming an automatic reflex. You reach for ChatGPT before your own brain. Research shows this pattern leads to cognitive fatigue and reduced critical thinking over time. Try one 'think-first' rule: 3 minutes of your own thought before every AI query.", prob: "Dependency: Moderate", color: "#f59e0b" },
      { min: 40, grade: "D", label: "🆘 Heavy Dependent", desc: "You're outsourcing significant thinking to AI. Critical thinking scores drop measurably at this level (2025 study: 580 students showed AI dependence → cognitive fatigue → lower critical thinking). Start with a digital detox: 2 hours daily without AI.", prob: "Dependency: High", color: "#ef4444" },
      { min: 0,  grade: "F", label: "⚠️ Critical Dependency", desc: "Full cognitive outsourcing. You panic without AI — your thinking muscle has atrophied. This is urgent — your independent capability is at risk. Take a 48-hour AI fast this week. Rebuild from scratch. The cost of not acting: complete loss of independent problem-solving ability.", prob: "Dependency: Critical", color: "#dc2626" }
    ]
  },
  "deepfake-literacy": {
    id: "deepfake-literacy",
    title: "🧠 Deepfake Detection Literacy",
    icon: "🧠",
    subtitle: "20-question test — Visual Cues, Audio Artifacts, Source Checking, Skepticism Level",
    tags: ["Technology", "Media Literacy"],
    description: "How well can you detect AI-generated media? 4 categories, 20 questions",
    standalone: "deepfake-literacy.html",
    footer: "Based on deepfake detection research from NewsGuard, MIT Media Lab, and academic media literacy studies (2025–2026)",
    questionsPerCategory: 5,
    maxPerQuestion: 5,
    categories: [
      {
        id: "A", name: "Visual Cues", icon: "👁️", weight: 0.30,
        questions: [
          { id: "A1", text: "I notice unnatural blinking patterns or lack of blinking in videos" },
          { id: "A2", text: "I check for lip-sync mismatches between speech and mouth movement" },
          { id: "A3", text: "I pay attention to inconsistent lighting or shadows on faces vs the background" },
          { id: "A4", text: "I examine skin texture for unnatural smoothness or waxy appearance" },
          { id: "A5", text: "I look for blurring or artifacts around the edges of faces in videos" }
        ]
      },
      {
        id: "B", name: "Audio Artifacts", icon: "🎧", weight: 0.25,
        questions: [
          { id: "B1", text: "I listen for unnatural pauses or robotic cadence in speech" },
          { id: "B2", text: "I notice when a voice lacks natural breathing sounds" },
          { id: "B3", text: "I can detect mismatched ambient reverb or background noise" },
          { id: "B4", text: "I pay attention to unusual pitch shifts or tonal inconsistencies" },
          { id: "B5", text: "I recognize when a voice lacks natural emotional inflection" }
        ]
      },
      {
        id: "C", name: "Source Checking", icon: "🔍", weight: 0.25,
        questions: [
          { id: "C1", text: "I use reverse image or video search to verify suspicious media" },
          { id: "C2", text: "I check the original source and upload date before sharing content" },
          { id: "C3", text: "I look for metadata or digital fingerprints to verify authenticity" },
          { id: "C4", text: "I cross-reference suspicious content with reliable news sources" },
          { id: "C5", text: "I verify the context — does the video match what reputable sources report?" }
        ]
      },
      {
        id: "D", name: "Skepticism Level", icon: "🛡️", weight: 0.20,
        questions: [
          { id: "D1", text: "I question highly emotional or sensational content before believing it" },
          { id: "D2", text: "I consider the motivation behind why a video or audio clip was created" },
          { id: "D3", text: "I stay calm and verify before reacting to shocking content" },
          { id: "D4", text: "I recognize that even highly realistic content can be AI-generated fake" },
          { id: "D5", text: "I actively update my understanding as deepfake technology evolves" }
        ]
      }
    ],
    gradeBands: [
      { min: 85, grade: "A", label: "🛡️ Deepfake Sentinel", desc: "Excellent deepfake detection literacy. You can identify AI-generated media across visual, audio, and source cues with high accuracy. Keep educating others and stay updated as technology evolves.", prob: "Detection: Expert", color: "#10b981" },
      { min: 70, grade: "B", label: "✅ Literate Defender", desc: "Strong detection skills. You catch most deepfakes but sophisticated AI-generated media may still fool you in specific areas. Focus on your weakest category.", prob: "Detection: Proficient", color: "#3b82f6" },
      { min: 55, grade: "C", label: "⚠️ Casual Viewer", desc: "Average deepfake literacy. You can spot obvious fakes but advanced deepfakes using the latest AI models can deceive you. Practice active verification habits daily.", prob: "Detection: Average", color: "#f59e0b" },
      { min: 40, grade: "D", label: "🚨 Easily Deceived", desc: "Below-average detection skills. You're vulnerable to deepfake-based disinformation. Start practicing basic verification techniques — reverse image search, checking sources.", prob: "Detection: At Risk", color: "#ef4444" },
      { min: 0,  grade: "F", label: "❌ Digital Naive", desc: "High vulnerability to deepfakes. You may not know what signs to look for or how to verify media. Start with the basics — blinking, skin texture, source checking.", prob: "Detection: Vulnerable", color: "#dc2626" }
    ]
  },
  "ai-agent-builder": {
    id: "ai-agent-builder",
    title: "🤖 AI Agent Builder Assessment",
    icon: "🤖",
    subtitle: "20-question test — Tool Use, Memory Design, Evaluation Loops, Failure Handling",
    tags: ["Technology", "AI"],
    description: "How mature are you as an AI agent builder? 4 categories, 20 questions",
    standalone: "ai-agent-builder.html",
    footer: "Based on 2026 AI agent architecture research and production patterns",
    questionsPerCategory: 5,
    maxPerQuestion: 5,
    categories: [
      {
        id: "A", name: "Tool Use", icon: "🛠️", weight: 0.30,
        questions: [
          { id: "A1", text: "I design tools with clear, specific signatures and avoid overly broad or ambiguous parameters" },
          { id: "A2", text: "I validate tool inputs and outputs rather than trusting the LLM to always produce correct arguments" },
          { id: "A3", text: "I compose multiple tools into coherent workflows instead of relying on a single monolithic tool" },
          { id: "A4", text: "I document tool behavior, side effects, and error conditions so the agent can use them correctly" },
          { id: "A5", text: "I proactively monitor tool usage patterns and optimize frequently-called tools for performance" }
        ]
      },
      {
        id: "B", name: "Memory Design", icon: "🧠", weight: 0.25,
        questions: [
          { id: "B1", text: "I design clear memory structures — separating short-term context from long-term knowledge" },
          { id: "B2", text: "I implement context window management strategies (summarization, pruning, sliding window) to prevent token overflow" },
          { id: "B3", text: "I persist important agent state across sessions rather than relying on ephemeral conversation context" },
          { id: "B4", text: "I design memory retrieval strategies that surface the right information at the right time" },
          { id: "B5", text: "I regularly audit what the agent remembers and prune stale or irrelevant information" }
        ]
      },
      {
        id: "C", name: "Evaluation Loops", icon: "🔄", weight: 0.25,
        questions: [
          { id: "C1", text: "I define clear success criteria for agent behavior before writing any code" },
          { id: "C2", text: "I run systematic evaluations — not just manual spot checks — to validate agent behavior" },
          { id: "C3", text: "I use regression testing when modifying agent prompts, tools, or memory strategies" },
          { id: "C4", text: "I gather and analyze failure cases to systematically improve the agent" },
          { id: "C5", text: "I measure and track agent performance metrics over time rather than relying on intuition" }
        ]
      },
      {
        id: "D", name: "Failure Handling", icon: "🛡️", weight: 0.20,
        questions: [
          { id: "D1", text: "I anticipate common failure modes (tool errors, timeouts, hallucinations) and design for them upfront" },
          { id: "D2", text: "I implement retry logic with exponential backoff and graceful degradation" },
          { id: "D3", text: "I design guardrails that prevent the agent from making irreversible mistakes" },
          { id: "D4", text: "I log failures with enough context to debug and fix the root cause" },
          { id: "D5", text: "I build fallback strategies — when the agent fails, it has a clear recovery path" }
        ]
      }
    ],
    gradeBands: [
      { min: 85, grade: "A", label: "🏆 Agent Engineer", desc: "You master all four dimensions of agent building. Your tools are clean and composable, your memory strategies are elegant, your evaluation is automated and data-driven, and every failure mode is anticipated and handled gracefully. You're ready to mentor others and build production-grade multi-agent systems.", prob: "Maturity: Master", color: "#8b5cf6" },
      { min: 70, grade: "B", label: "🧩 Architect", desc: "You design agents with a systems-thinking mindset. Tool contracts are clear, memory strategies are sophisticated, evaluation is rigorous, and failures degrade gracefully. You produce production-ready code that others can build on.", prob: "Maturity: Architect", color: "#3b82f6" },
      { min: 55, grade: "C", label: "⚙️ Builder", desc: "You build reliable agents with good tool design and structured memory. You have basic evaluation loops and know the common failure patterns. Consistency and documentation are the next frontiers.", prob: "Maturity: Builder", color: "#10b981" },
      { min: 40, grade: "D", label: "🔧 Tinkerer", desc: "You can build working agents, but the code is fragile. Tool design is ad-hoc, memory is mostly ephemeral, evaluation is manual, and error handling is reactive. Invest in structure and process.", prob: "Maturity: Tinkerer", color: "#f59e0b" },
      { min: 0,  grade: "F", label: "🌱 Scaffolder", desc: "You're just getting started with AI agent building. You understand the concepts but struggle with practical tool design, memory management, and error handling. Focus on fundamentals — one tool at a time, one memory pattern at a time.", prob: "Maturity: Scaffolder", color: "#ef4444" }
    ]
  },
  "cybersecurity-hygiene": {
    id: "cybersecurity-hygiene",
    title: "🛡️ Cybersecurity Hygiene Score",
    icon: "🛡️",
    subtitle: "20-question test — Passwords, 2FA, Phishing, Device Security",
    tags: ["Technology", "Security"],
    description: "How good is your cybersecurity hygiene? Not about knowing theory — about your actual daily habits.",
    standalone: "cybersecurity-hygiene.html",
    footer: "Behavioural self-assessment — 4 dimensions of cybersecurity hygiene based on NIST CSF, OWASP guidelines, and industry best practices",
    questionsPerCategory: 5,
    maxPerQuestion: 5,
    categories: [
      {
        id: "A", name: "Passwords", icon: "🔑", weight: 0.30,
        questions: [
          { id: "A1", text: "I use a password manager to store and generate strong, unique passwords for every account" },
          { id: "A2", text: "I create passwords that are at least 12 characters with a mix of letters, numbers, and symbols" },
          { id: "A3", text: "I never reuse passwords across different websites or services — every account has its own unique password" },
          { id: "A4", text: "I change my passwords immediately if I suspect an account has been compromised" },
          { id: "A5", text: "I regularly audit my passwords and update any that are weak, old, or exposed in data breaches" }
        ],
        recommendations: [
          { maxScore: 40, text: "Your password habits are putting all your accounts at risk. Reusing passwords is the #1 way accounts get compromised. Install a password manager today — Bitwarden or 1Password — and start generating unique, strong passwords for every account." },
          { maxScore: 70, text: "You have some good password habits but room to improve. Make sure every single account has a unique password — no exceptions. Audit your existing passwords using your password manager's built-in health check." },
          { maxScore: 100, text: "Excellent password hygiene. You understand that unique, strong passwords are the foundation of digital security. Keep using your password manager and enable breach monitoring." }
        ]
      },
      {
        id: "B", name: "Two-Factor Authentication", icon: "🔐", weight: 0.25,
        questions: [
          { id: "B1", text: "I enable two-factor authentication on every online account that supports it" },
          { id: "B2", text: "I use an authenticator app (like Google Authenticator, Authy, or Microsoft Authenticator) rather than SMS for 2FA" },
          { id: "B3", text: "I store backup codes safely for my 2FA-enabled accounts in case I lose access to my authenticator device" },
          { id: "B4", text: "I use hardware security keys (like YubiKey) or passkeys for my most important accounts (email, banking, crypto)" },
          { id: "B5", text: "I understand the security differences between SMS-based 2FA, app-based TOTP, and hardware security keys" }
        ],
        recommendations: [
          { maxScore: 40, text: "You're missing the single most effective account protection. Enable 2FA on your email first, then banking, social media, and work accounts. Use an authenticator app (not SMS) for best security." },
          { maxScore: 70, text: "You use 2FA on some accounts but not consistently. Enable it everywhere it's offered. Consider hardware security keys (YubiKey) for your most critical accounts." },
          { maxScore: 100, text: "Outstanding 2FA adoption. You use authenticator apps or hardware keys and have backup codes stored safely. Stay updated on new methods like passkeys." }
        ]
      },
      {
        id: "C", name: "Phishing Awareness", icon: "🎣", weight: 0.25,
        questions: [
          { id: "C1", text: "I carefully check email sender addresses before clicking any links or opening attachments" },
          { id: "C2", text: "I can identify common phishing signs — urgency pressure, poor grammar, mismatched URLs, unexpected attachments" },
          { id: "C3", text: "I hover over links to preview the real URL before clicking them, rather than clicking blindly" },
          { id: "C4", text: "I report suspicious emails to my organization's security team instead of deleting or ignoring them" },
          { id: "C5", text: "I never enter my credentials on a page I reached through a link in an email, text message, or social media DM" }
        ],
        recommendations: [
          { maxScore: 40, text: "You're vulnerable to phishing — the most common attack vector. Check sender addresses carefully, hover over links before clicking, and remember: urgency is always a red flag." },
          { maxScore: 70, text: "You have some phishing awareness but need sharper instincts. Practice 'verify before trust' — always check URLs by hovering, and be skeptical of unexpected messages." },
          { maxScore: 100, text: "You have strong phishing detection skills. Your cautious approach is your best defense. Share these habits with colleagues and family." }
        ]
      },
      {
        id: "D", name: "Device Security", icon: "📱", weight: 0.20,
        questions: [
          { id: "D1", text: "I install operating system and software updates within 24 hours of release" },
          { id: "D2", text: "I automatically lock my computer and phone whenever I step away from them" },
          { id: "D3", text: "I use full-disk encryption (FileVault, BitLocker, or device encryption) on all my devices" },
          { id: "D4", text: "I only connect to secure, trusted Wi-Fi networks — I never use open public Wi-Fi without a VPN" },
          { id: "D5", text: "I regularly back up my important files using the 3-2-1 rule (3 copies, 2 media types, 1 offsite)" }
        ],
        recommendations: [
          { maxScore: 40, text: "Your devices are your weakest layer. Turn on automatic updates, enable auto-lock, encrypt your hard drive, and never use public Wi-Fi without a VPN." },
          { maxScore: 70, text: "Reasonable device security but gaps remain. Confirm auto-updates on ALL devices (including router), full-disk encryption active everywhere, and 3-2-1 backups in place." },
          { maxScore: 100, text: "Excellent device security. Keep monitoring for firmware updates and security patches. Consider DNS filtering for an extra protection layer." }
        ]
      }
    ],
    gradeBands: [
      { min: 85, grade: "A", label: "🛡️ Cyber Guardian", desc: "Exemplary cybersecurity habits. You treat security as a daily practice, not an afterthought. Your accounts are well-protected, you spot threats instinctively, and your devices are hardened. Maintain your vigilance — cybersecurity is a marathon, not a sprint. Share your knowledge with friends and family who are less security-aware.", prob: "Security Posture: Guardian", color: "#10b981" },
      { min: 70, grade: "B", label: "🔒 Security Conscious", desc: "Solid security habits with clear strengths. You're aware of the main threats and take reasonable precautions. The gap to Guardian level is consistency — make sure 2FA is enabled everywhere, update devices promptly, and consider adding a password manager if you haven't already.", prob: "Security Posture: Conscious", color: "#3b82f6" },
      { min: 55, grade: "C", label: "⚠️ Casual Defender", desc: "You know the basics of cybersecurity but have notable gaps in practice. Start with one change: enable a password manager and 2FA on your email — it's the single highest-impact step you can take.", prob: "Security Posture: Casual", color: "#f59e0b" },
      { min: 40, grade: "D", label: "🎯 At Risk", desc: "Your cybersecurity habits have significant gaps that leave you exposed. Start with the basics: use a password manager, enable 2FA on email, and install updates promptly. These three changes eliminate 80% of common attack vectors.", prob: "Security Posture: At Risk", color: "#ef4444" },
      { min: 0,  grade: "F", label: "🚨 Vulnerable", desc: "Your digital life is dangerously exposed. Start today: 1) Install a password manager, 2) Turn on 2FA for your email, 3) Update all your devices. Do these this week.", prob: "Security Posture: Vulnerable", color: "#dc2626" }
    ]
  }
};