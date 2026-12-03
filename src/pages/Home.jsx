import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useQuiz } from '../context/QuizContext'

const tracks = [
  {
    id: 'html',
    name: 'HTML',
    description: 'Elements, forms, links, and document structure.',
    icon: '/icons/html.svg',
    count: '10 questions',
    snippet: '<a href="/quiz-select">\n  Start HTML round\n</a>',
    topic: 'Hyperlinks, tables, forms',
  },
  {
    id: 'css',
    name: 'CSS',
    description: 'Selectors, box model, spacing, and layout.',
    icon: '/icons/css.svg',
    count: '10 questions',
    snippet: '.track-card {\n  display: flex;\n  gap: 16px;\n}',
    topic: 'Selectors, margin, color',
  },
  {
    id: 'js',
    name: 'JavaScript',
    description: 'Variables, functions, DOM events, and control flow.',
    icon: '/icons/js.svg',
    count: '10 questions',
    snippet: 'const score = answers\n  .filter(Boolean)\n  .length * 10;',
    topic: 'Arrays, DOM, operators',
  },
]

const rules = [
  {
    name: 'Questions per round',
    detail: 'Single-track multiple choice',
    value: '10',
  },
  {
    name: 'Time per question',
    detail: 'Advances automatically when the clock hits zero',
    value: '15s',
  },
  {
    name: 'Points per answer',
    detail: 'Scored immediately on selection',
    value: '10 pts',
  },
  {
    name: 'Question order',
    detail: 'No returning to answered questions',
    value: 'Forward only',
  },
  {
    name: 'Passing score',
    detail: 'Minimum accuracy required to pass',
    value: '50%',
  },
]

const previewOptions = [
  { key: 'A', label: '<link>' },
  { key: 'B', label: '<href>' },
  { key: 'C', label: '<a>' },
  { key: 'D', label: '<url>' },
]

function Home() {
  const { setCategory } = useQuiz()
  const [previewChoice, setPreviewChoice] = useState(2)

  return (
    <>
      <section className="hero hero--split" data-enter aria-labelledby="hero-h">
        <div className="wrap">
          <div className="hero-text grid hero__grid">
            <div className="hero__text span-5">
              <p className="hero__kicker">
                <span className="dot" aria-hidden="true" />
                HTML, CSS and JavaScript
              </p>
              <h1
                id="hero-h"
                className="mo-lt__type"
                data-moment="liquid-type"
                data-moment-opts='{"strength": 1}'
              >
                Web development quizzes for front-end practice
              </h1>
              <p className="hero__lead">
                10 questions per round, 15 seconds each. Pick a track, score 50% or higher to pass, and log your result.
              </p>
              <div className="btn-row">
                <Link className="btn btn--primary" to="/quiz-select">
                  Start a quiz
                </Link>
                <Link className="btn btn--secondary" to="/leaderboard">
                  View leaderboard
                </Link>
              </div>
            </div>

            <div className="hero__media span-6 start-7">
              <div className="hero-ui" aria-label="Sample quiz question preview">
                <div className="hero-ui__bar">
                  <span>HTML · Question 02 / 10</span>
                  <span className="hero-ui__timer">00:12</span>
                </div>
                <p className="hero-ui__q">Which tag is used to create a hyperlink in HTML?</p>
                <div className="hero-ui__opts" role="group" aria-label="Preview answer options">
                  {previewOptions.map((opt, index) => {
                    const isSelected = previewChoice === index
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        className={`hero-ui__opt ${isSelected ? 'is-active' : ''}`}
                        onClick={() => setPreviewChoice(index)}
                        aria-pressed={isSelected}
                      >
                        <span className="mono">{opt.key}</span>
                        <code>{opt.label}</code>
                      </button>
                    )
                  })}
                </div>
                <div className="hero-ui__foot">
                  <span>
                    {previewChoice === 2
                      ? 'Correct: <a> defines a hyperlink'
                      : 'Select the anchor tag'}
                  </span>
                  <span className="mono">+10 pts</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="tracks" aria-labelledby="tracks-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="tracks-h">Three quiz tracks</h2>
            <p>10 multiple-choice questions per track on syntax and browser behaviour.</p>
          </div>
          <div className="track-grid">
            {tracks.map((track) => (
              <article key={track.id} className="card card--row">
                <div className="track-card__top">
                  <img
                    className="track-card__icon"
                    src={track.icon}
                    alt=""
                    aria-hidden="true"
                    width="36"
                    height="36"
                  />
                  <span className="track-card__meta">{track.count}</span>
                </div>
                <h3 className="card__title" style={{ marginTop: '16px' }}>
                  {track.name}
                </h3>
                <p className="card__text">{track.description}</p>
                <Link
                  className="card__link"
                  to="/quiz-select"
                  onClick={() => setCategory(track.id)}
                >
                  Practice {track.name}
                  <svg viewBox="0 0 14 14" aria-hidden="true">
                    <path
                      d="M2 7h9M7.5 3.5 11 7l-3.5 3.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>
                <div className="panel panel--flush" aria-hidden="true">
                  <div
                    className="panel-ink"
                    style={{
                      position: 'relative',
                      zIndex: 2,
                      padding: '20px 24px',
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      gap: '12px',
                    }}
                  >
                    <span className="mono panel-ink" style={{ fontSize: '12px' }}>
                      {track.topic}
                    </span>
                    <pre
                      className="mono panel-ink"
                      style={{
                        margin: 0,
                        fontSize: '13px',
                        lineHeight: 1.55,
                        whiteSpace: 'pre-wrap',
                      }}
                    >
                      {track.snippet}
                    </pre>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="rules" aria-labelledby="rules-h">
        <div className="wrap grid grid--middle">
          <div className="span-6">
            <div className="section-head">
              <h2 id="rules-h">Round format and scoring</h2>
              <p>Fixed timing and scoring across all three tracks.</p>
            </div>
            <ul className="rows">
              {rules.map((rule) => (
                <li key={rule.name}>
                  <span className="rows__name">{rule.name}</span>
                  <span className="rows__value mono">{rule.value}</span>
                  <p>{rule.detail}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="span-6 start-7">
            <div className="card">
              <h3 className="card__title">Live round summary</h3>
              <p className="card__text">
                Score and remaining time update after each answer.
              </p>
              <div className="panel panel--flush" aria-hidden="true">
                <div
                  className="panel-ink"
                  style={{
                    position: 'relative',
                    zIndex: 2,
                    padding: '28px',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '20px',
                  }}
                >
                  <div
                    className="mono panel-ink"
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: '12px',
                    }}
                  >
                    <span>ROUND PROGRESS</span>
                    <span>07 / 10</span>
                  </div>
                  <svg
                    viewBox="0 0 320 64"
                    width="100%"
                    height="64"
                    style={{ display: 'block' }}
                  >
                    <rect x="0" y="8" width="320" height="8" rx="2" fill="rgba(10,13,20,0.16)" />
                    <rect x="0" y="8" width="224" height="8" rx="2" fill="#0a0d14" />
                    <text
                      x="0"
                      y="48"
                      fill="#0a0d14"
                      fontFamily="Chivo Mono, monospace"
                      fontSize="24"
                      fontWeight="500"
                    >
                      70 / 100 pts
                    </text>
                    <text
                      x="320"
                      y="48"
                      textAnchor="end"
                      fill="#0a0d14"
                      fontFamily="Chivo Mono, monospace"
                      fontSize="14"
                    >
                      00:11 left
                    </text>
                  </svg>
                  <div
                    className="mono panel-ink"
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: '12px',
                      borderTop: '1px solid rgba(10,13,20,0.18)',
                      paddingTop: '12px',
                    }}
                  >
                    <span>PASS THRESHOLD: 50%</span>
                    <span>STATUS: PASSING</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home
