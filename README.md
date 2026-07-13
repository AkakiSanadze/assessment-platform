# Self-Assessment Platform

A universal self-assessment engine — a catalog of quizzes where users rate themselves on statements (1-5 scale), get weighted scores across categories, and results are saved to localStorage only.

**100% private** — no accounts, no backend, no tracking. Zero server storage.

## Tech

- Vanilla HTML/CSS/JS — no frameworks, no CDN, no external resources
- Dark theme, mobile-first responsive
- localStorage persistence
- Works with `file://` protocol (no CORS issues)

## Structure

```
assessment-platform/
├── index.html           — catalog page (lists all assessments)
├── assessment.html      — single assessment runner (?id=<name>)
├── css/
│   └── style.css        — all styles
├── js/
│   ├── data.js          — assessment definitions (add new ones here)
│   └── app.js           — universal engine (catalog + assessment runner)
├── robots.txt
├── 404.html
└── README.md
```

## Adding a New Assessment

1. Open `js/data.js`
2. Copy the `trader: { ... }` block
3. Change the key, title, categories, questions, and gradeBands
4. Done — the engine handles everything automatically

## Usage

```bash
cd assessment-platform
python3 -m http.server 8000
# Open http://localhost:8000
```

Or open `index.html` directly via `file://` protocol.