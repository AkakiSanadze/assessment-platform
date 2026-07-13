const ASSESSMENTS = {
  "coffee-dependency": {
    id: "coffee-dependency",
    title: "☕ Coffee Dependency Test",
    icon: "☕",
    subtitle: "20-question test — Physical, Emotional, Productivity, Identity",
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
    title: "ტრეიდერის Self-Assessment",
    icon: "🧠",
    subtitle: "30-პუნქტიანი ტესტი — Barber, Lee, Liu & Odean",
    description: "რისკის მართვა, ემოციური დისციპლინა, პროცესი, სწავლა",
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
          { id: "A1", text: "მე 1%-ზე მეტს არ ვრისკავ ერთ trade-ში" },
          { id: "A2", text: "Stop-loss-ს ყოველთვის ვდებ და არასდროს გადავაადგილებ" },
          { id: "A3", text: "2 consecutive loss-ის შემდეგ — ვჩერდები 24h-ით" },
          { id: "A4", text: "Position size-ს fixed-ად ვინახავ, 'conviction'-ით არ ვზრდი" },
          { id: "A5", text: "10x+ leverage-ს არ ვიყენებ" }
        ]
      },
      {
        id: "B",
        name: "Emotional Discipline",
        icon: "🧠",
        weight: 0.30,
        questions: [
          { id: "B1", text: "Winning trade-ს euphoria-ს გარეშე ვხვდები — 'just another trade'" },
          { id: "B2", text: "Losing trade-ს frustration-ის გარეშე ვიღებ — 'part of the game'" },
          { id: "B3", text: "FOMO-ს არ ვემორჩილები — пропускаю trade-ს, მაგრამ non-ალ setup-ს" },
          { id: "B4", text: "'დაბრუნების' (revenge) trade-ს არ ვხსნი — loss = stop, not double down" },
          { id: "B5", text: "P&L-ს trade-ს შუაში არ ვამოწმებ — entry → SL → close, without checking" }
        ]
      },
      {
        id: "C",
        name: "Process & Discipline",
        icon: "📓",
        weight: 0.20,
        questions: [
          { id: "C1", text: "Trade journal-ს ვაწარმოებ — entry, exit, emotion, screenshot" },
          { id: "C2", text: "Weekly review — ვაანალიზებ რა იმუშავა, რა არა, რატომ" },
          { id: "C3", text: "Strategy-ის rules-ებს 95%+ compliance-ს ვიცავ" },
          { id: "C4", text: "Backtest-ს ვაკეთებ strategy-ის გამოყენებამდე" },
          { id: "C5", text: "80% time-ს ველოდები, 20% time-ს ვაჭრობ — patience is skill" }
        ]
      },
      {
        id: "D",
        name: "Learning & Humility",
        icon: "📚",
        weight: 0.10,
        questions: [
          { id: "D1", text: "3-5-წლიან learning curve-ს ვაღიარებ — 'I'm not ready yet'" },
          { id: "D2", text: "'I know where BTC is going' — ეს ილუზიაა, მე ვერ ვიწინასწარმეტყველებ" },
          { id: "D3", text: "Testnet-ზე 1-2 წელი მზად ვარ — ნულოვანი რისკი" },
          { id: "D4", text: "'Get rich quick' — ის იმედი არ მაქვს, 97% fail rate-ს ვიღებ" },
          { id: "D5", text: "97% failure rate-ს ვიცი — მისი ნაწილი ვიქნები (at least initially)" }
        ]
      }
    ],
    gradeBands: [
      { min: 85, grade: "A", label: "🏆 მზად ხარ დასაწყებად", desc: "შენ გაქვს იმ 1-3%-ის პოტენციალი, ვინც წარმატებას აღწევს. მაგრამ 97% fails — იყავი ფხიზლად.", prob: "5-10%", color: "#10b981" },
      { min: 70, grade: "B", label: "✅ კარგი საფუძველი", desc: "კარგი foundation გაქვს, მაგრამ 1-2 წელი Testnet-ზე გჭირდება. 95% market-ს ვერ სჯობნიან.", prob: "3-5%", color: "#3b82f6" },
      { min: 55, grade: "C", label: "⚠️ დისციპლინაზე მუშაობა გჭირდება", desc: "Risk management-სა და emotional control-ზე მუშაობა გჭირდება. 2+ წელი Testnet-ზე.", prob: "1-3%", color: "#f59e0b" },
      { min: 40, grade: "D", label: "🔴 მნიშვნელოვანი ხარვეზები", desc: "Risk management-ი სუსტია. 2-3 წელი Testnet-ზე, 1% rule-ის დამახსოვრება.", prob: "< 1%", color: "#ef4444" },
      { min: 0,  grade: "F", label: "🚫 ჯერ არ ხარ მზად", desc: "97% failure rate-ს 99%-მდე ზრდი. Testnet-ზე 3+ წელი, 1% rule-ის სწავლა.", prob: "< 0.5%", color: "#dc2626" }
    ]
  }
};