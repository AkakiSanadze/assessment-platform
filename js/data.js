const ASSESSMENTS = {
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