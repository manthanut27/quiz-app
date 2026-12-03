import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useQuiz } from '../context/QuizContext'

const categories = [
  {
    id: 'html',
    name: 'HTML',
    description: 'Elements, forms, links, and document structure.',
    icon: '/icons/html.svg',
  },
  {
    id: 'css',
    name: 'CSS',
    description: 'Selectors, box model, spacing, and layout.',
    icon: '/icons/css.svg',
  },
  {
    id: 'js',
    name: 'JavaScript',
    description: 'Variables, functions, DOM events, and control flow.',
    icon: '/icons/js.svg',
  },
]

function QuizSelect() {
  const navigate = useNavigate()
  const { userName, setUserName, category, setCategory, resetQuiz } = useQuiz()
  const [name, setName] = useState(userName || '')
  const [selectedCategory, setSelectedCategory] = useState(category || '')
  const [errors, setErrors] = useState({})

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = {}

    if (!name.trim()) newErrors.name = 'Enter a player name to continue.'
    if (!selectedCategory) newErrors.category = 'Select a quiz track.'

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    resetQuiz()
    setUserName(name.trim())
    setCategory(selectedCategory)
    navigate('/play')
  }

  return (
    <section className="page-section" aria-labelledby="select-h">
      <div className="wrap">
        <div className="page-head">
          <div>
            <h1 id="select-h">Choose a quiz track</h1>
            <p>Enter your name and pick HTML, CSS, or JavaScript to start the 10-question timer.</p>
          </div>
          <Link className="btn btn--secondary" to="/">
            Return home
          </Link>
        </div>

        <form className="quiz-panel stack-6" onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="player-name">Player name</label>
            <input
              id="player-name"
              className="field__input"
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => {
                setName(e.target.value)
                if (errors.name) setErrors((prev) => ({ ...prev, name: '' }))
              }}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'player-name-error' : undefined}
            />
            {errors.name && (
              <span id="player-name-error" className="field__error" role="alert">
                {errors.name}
              </span>
            )}
          </div>

          <div className="field">
            <label id="track-group-label">Quiz track</label>
            <div
              className="track-grid"
              role="group"
              aria-labelledby="track-group-label"
            >
              {categories.map((cat) => {
                const isSelected = selectedCategory === cat.id
                return (
                  <button
                    key={cat.id}
                    type="button"
                    className={`track-card ${isSelected ? 'is-selected' : ''}`}
                    onClick={() => {
                      setSelectedCategory(cat.id)
                      if (errors.category) setErrors((prev) => ({ ...prev, category: '' }))
                    }}
                    aria-pressed={isSelected}
                  >
                    <div className="track-card__top">
                      <img
                        className="track-card__icon"
                        src={cat.icon}
                        alt=""
                        aria-hidden="true"
                        width="36"
                        height="36"
                      />
                      <span className="track-card__meta">
                        {isSelected ? 'Selected' : '10 questions'}
                      </span>
                    </div>
                    <span className="track-card__title">{cat.name}</span>
                    <span className="track-card__desc">{cat.description}</span>
                  </button>
                )
              })}
            </div>
            {errors.category && (
              <span className="field__error" role="alert">
                {errors.category}
              </span>
            )}
          </div>

          <div className="btn-row">
            <button type="submit" className="btn btn--primary">
              Start quiz
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}

export default QuizSelect
