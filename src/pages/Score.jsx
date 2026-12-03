import { useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQuiz } from '../context/QuizContext'

const TRACK_LABELS = {
  html: 'HTML',
  css: 'CSS',
  js: 'JavaScript',
}

function calculateResult({ score, totalQuestions, passPercentage = 50 }) {
  const safeTotal = Math.max(totalQuestions || 0, 0)
  const safeScore = Math.min(Math.max(score || 0, 0), safeTotal)

  const percentage =
    safeTotal === 0 ? 0 : Math.round((safeScore / safeTotal) * 100)

  const passed = percentage >= passPercentage

  let message, grade

  if (percentage >= 90) {
    grade = 'A+'
    message = 'Strong command of the fundamentals.'
  } else if (percentage >= 70) {
    grade = 'A'
    message = 'Solid score across the track.'
  } else if (percentage >= passPercentage) {
    grade = 'B'
    message = 'Passing score. Review missed questions and retry.'
  } else {
    grade = 'F'
    message = 'Below passing threshold. Review the track and try again.'
  }

  return {
    score: safeScore,
    totalQuestions: safeTotal,
    percentage,
    passed,
    grade,
    message,
  }
}

function Score() {
  const navigate = useNavigate()
  const { userName, score, totalQuestions, category } = useQuiz()

  const result = useMemo(
    () =>
      calculateResult({
        score,
        totalQuestions,
        passPercentage: 50,
      }),
    [score, totalQuestions]
  )

  const { percentage, passed, grade, message } = result

  useEffect(() => {
    if (!totalQuestions || totalQuestions <= 0) {
      navigate('/', { replace: true })
    }
  }, [totalQuestions, navigate])

  const trackLabel = TRACK_LABELS[category] || category?.toUpperCase() || 'Quiz'
  const playerLabel = userName?.trim() || 'Anonymous'

  return (
    <section className="page-section">
      <div className="wrap">
        <div className="page-head">
          <div>
            <h1>Quiz results</h1>
            <p>
              {playerLabel} · {trackLabel} track
            </p>
          </div>
          <span
            className="pill mono"
            style={{
              borderColor: passed ? 'var(--ok)' : 'var(--err)',
              color: passed ? 'var(--ok)' : 'var(--err)',
            }}
          >
            {passed ? 'Passed' : 'Did not pass'}
          </span>
        </div>

        <div className="quiz-panel">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'baseline',
              justifyContent: 'space-between',
              gap: 'var(--s-4)',
              marginBottom: 'var(--s-4)',
            }}
          >
            <div className="t-stat mono">{percentage}%</div>
            <div className="mono t-small muted">
              Grade {grade} · {result.score} of {result.totalQuestions} correct
            </div>
          </div>

          <div
            className="quiz-progress"
            role="progressbar"
            aria-valuenow={percentage}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Final score percentage"
          >
            <div
              className="quiz-progress__fill"
              style={{
                width: `${percentage}%`,
                background: passed ? 'var(--ok)' : 'var(--err)',
              }}
            />
          </div>

          <p className="t-lead" style={{ marginBottom: 'var(--s-6)' }}>
            {message}
          </p>

          <ul className="rows" style={{ marginBottom: 'var(--s-7)' }}>
            <li>
              <span className="rows__name">Track</span>
              <span className="mono">{trackLabel}</span>
            </li>
            <li>
              <span className="rows__name">Correct answers</span>
              <span className="mono">
                {result.score} / {result.totalQuestions}
              </span>
            </li>
            <li>
              <span className="rows__name">Pass threshold</span>
              <span className="mono">50%</span>
            </li>
          </ul>

          <div className="btn-row">
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => navigate('/quiz-select')}
            >
              Play again
            </button>
            <button
              type="button"
              className="btn btn--secondary"
              onClick={() => navigate('/leaderboard')}
            >
              View leaderboard
            </button>
            <button
              type="button"
              className="btn btn--secondary"
              onClick={() => navigate('/')}
            >
              Return home
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Score
