import { useNavigate } from 'react-router-dom'
import { useQuiz } from '../context/QuizContext'

const TRACK_LABELS = {
  html: 'HTML',
  css: 'CSS',
  js: 'JavaScript',
}

function Leaderboard() {
  const navigate = useNavigate()
  const { leaderboard, clearLeaderboard } = useQuiz()

  const handleClear = () => {
    const ok = window.confirm(
      'Clear all recorded leaderboard entries? This cannot be undone.'
    )
    if (ok) clearLeaderboard()
  }

  return (
    <section className="page-section">
      <div className="wrap">
        <div className="page-head">
          <div>
            <h1>Leaderboard</h1>
            <p>Top 10 recorded quiz scores, ranked by accuracy.</p>
          </div>
          <div className="btn-row">
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => navigate('/quiz-select')}
            >
              Start a quiz
            </button>
            {leaderboard.length > 0 && (
              <button
                type="button"
                className="btn btn--secondary"
                onClick={handleClear}
              >
                Clear entries
              </button>
            )}
          </div>
        </div>

        <div className="quiz-panel">
          {leaderboard.length === 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-4)' }}>
              <h2 style={{ fontSize: 'var(--t-h3)', fontWeight: 500 }}>
                No recorded scores
              </h2>
              <p className="t-body muted">
                Complete a 10-question quiz to record your first result.
              </p>
              <div className="btn-row">
                <button
                  type="button"
                  className="btn btn--primary"
                  onClick={() => navigate('/quiz-select')}
                >
                  Start a quiz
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
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table className="lb-table">
                <thead>
                  <tr>
                    <th>Rank</th>
                    <th>Player</th>
                    <th>Track</th>
                    <th className="num">Score</th>
                    <th className="num">Accuracy</th>
                    <th className="num">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {leaderboard.map((entry, index) => {
                    const playerName = entry.name?.trim() || 'Anonymous'
                    const trackKey = (entry.category || '').toLowerCase()
                    const trackLabel =
                      TRACK_LABELS[trackKey] ||
                      entry.category?.toUpperCase() ||
                      'N/A'

                    return (
                      <tr key={entry.id}>
                        <td
                          className="mono"
                          style={{
                            color: index === 0 ? 'var(--p-accent)' : 'var(--p-muted)',
                          }}
                        >
                          #{index + 1}
                        </td>
                        <td>{playerName}</td>
                        <td className="mono t-small">{trackLabel}</td>
                        <td className="num">
                          {entry.score}/{entry.total}
                        </td>
                        <td className="num">{entry.percentage}%</td>
                        <td className="num muted">{entry.date}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default Leaderboard
