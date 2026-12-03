# Graph Report - quiz-app  (2026-12-03)

## Corpus Check
- Corpus is ~4,203 words - fits in a single context window. You may not need a graph.

## Summary
- 82 nodes · 127 edges · 12 communities (9 shown, 3 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 4 edges (avg confidence: 0.82)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Package Manifest & Build Scripts
- Home & Quiz Selection Pages
- Quiz State & Question Bank
- App Routing & Root Entry
- HTML Entry & UI Icons
- Leaderboard Page & Rankings
- Runtime Package Dependencies
- Score Calculation & Confetti
- Quiz Category SVG Icons
- Project README & Dev Setup
- App Diamond Logo Icon
- Quiz Planet Orbit Icon

## God Nodes (most connected - your core abstractions)
1. `useQuiz()` - 9 edges
2. `framer-motion` - 7 edges
3. `react-router-dom` - 7 edges
4. `AnimatedRoutes()` - 7 edges
5. `react` - 6 edges
6. `Leaderboard()` - 6 edges
7. `Score()` - 6 edges
8. `Play()` - 5 edges
9. `scripts` - 4 edges
10. `App()` - 4 edges

## Surprising Connections (you probably didn't know these)
- `Favicon Link (/assests/puzzle-icon.svg)` --references--> `Puzzle Piece Icon`  [INFERRED]
  index.html → public/icons/puzzle-icon.svg
- `AnimatedRoutes()` --calls--> `Leaderboard()`  [EXTRACTED]
  src/App.jsx → src/pages/Leaderboard.jsx
- `AnimatedRoutes()` --calls--> `Play()`  [EXTRACTED]
  src/App.jsx → src/pages/Play.jsx
- `AnimatedRoutes()` --calls--> `Score()`  [EXTRACTED]
  src/App.jsx → src/pages/Score.jsx
- `Leaderboard()` --calls--> `useQuiz()`  [EXTRACTED]
  src/pages/Leaderboard.jsx → src/context/QuizContext.jsx

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Web Technology Category Icons (HTML, CSS, JS)** — public_icons_html_svg, public_icons_css_svg, public_icons_js_svg [INFERRED 0.85]

## Communities (12 total, 3 thin omitted)

### Community 0 - "Package Manifest & Build Scripts"
Cohesion: 0.12
Nodes (16): devDependencies, vite, @vitejs/plugin-react, engines, node, name, private, scripts (+8 more)

### Community 1 - "Home & Quiz Selection Pages"
Cohesion: 0.20
Nodes (9): framer-motion, react-router-dom, containerVariants, floatVariants, itemVariants, rules, categories, containerVariants (+1 more)

### Community 2 - "Quiz State & Question Bank"
Cohesion: 0.27
Nodes (8): react, QuizContext, useQuiz(), cssQuestions, getQuestionsByCategory(), htmlQuestions, jsQuestions, Play()

### Community 3 - "App Routing & Root Entry"
Cohesion: 0.36
Nodes (6): react-dom, AnimatedRoutes(), App(), QuizProvider(), Home(), QuizSelect()

### Community 4 - "HTML Entry & UI Icons"
Cohesion: 0.29
Nodes (7): Favicon Link (/assests/puzzle-icon.svg), Inter and Jersey 10 Google Fonts, /src/main.jsx Module Script, #root Mount Element, Web Dev Quiz Challenge (HTML Entry), Puzzle Piece Icon, User Profile Avatar Icon

### Community 5 - "Leaderboard Page & Rankings"
Cohesion: 0.38
Nodes (6): containerVariants, getCategoryColor(), getMedalEmoji(), itemVariants, Leaderboard(), rowVariants

### Community 6 - "Runtime Package Dependencies"
Cohesion: 0.33
Nodes (6): dependencies, framer-motion, react, react-dom, react-router-dom, react-snowfall

### Community 7 - "Score Calculation & Confetti"
Cohesion: 0.47
Nodes (5): calculateResult(), Confetti(), confettiColors, containerVariants, Score()

### Community 8 - "Quiz Category SVG Icons"
Cohesion: 0.67
Nodes (3): CSS Category Icon (Concentric Arcs), HTML Category Icon (Angle Brackets), JavaScript Category Icon (Curly Braces)

## Knowledge Gaps
- **10 isolated node(s):** `demo-repo`, `npm run dev (Dev Server Startup)`, `#root Mount Element`, `/src/main.jsx Module Script`, `Inter and Jersey 10 Google Fonts` (+5 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 42 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `framer-motion` connect `Home & Quiz Selection Pages` to `Package Manifest & Build Scripts`, `Quiz State & Question Bank`, `App Routing & Root Entry`, `Leaderboard Page & Rankings`, `Score Calculation & Confetti`?**
  _High betweenness centrality (0.119) - this node is a cross-community bridge._
- **What connects `demo-repo`, `npm run dev (Dev Server Startup)`, `#root Mount Element` to the rest of the system?**
  _10 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Package Manifest & Build Scripts` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._
- **Why does `react-router-dom` connect `Home & Quiz Selection Pages` to `Package Manifest & Build Scripts`, `Quiz State & Question Bank`, `App Routing & Root Entry`, `Leaderboard Page & Rankings`, `Score Calculation & Confetti`?**
  _High betweenness centrality (0.119) - this node is a cross-community bridge._
- **Why does `dependencies` connect `Runtime Package Dependencies` to `Package Manifest & Build Scripts`?**
  _High betweenness centrality (0.099) - this node is a cross-community bridge._