import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQuiz } from '../context/QuizContext'
import { getQuestionsByCategory } from '../data/questions'

const QUESTION_TIME = 15

const TRACK_LABELS = {
  html: 'HTML',
  css: 'CSS',
  js: 'JavaScript',
}

function Play() {
  const navigate = useNavigate()
  const {
    userName,
    category,
    setScore,
    setTotalQuestions,
    setQuizStatus,
    saveToLeaderboard,
  } = useQuiz()

  const [questions, setQuestions] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedOption, setSelectedOption] = useState(null)
  const [score, setLocalScore] = useState(0)
  const [showFeedback, setShowFeedback] = useState(false)
  const [isCorrect, setIsCorrect] = useState(null)
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME)
  const [isTimerActive, setIsTimerActive] = useState(true)

  useEffect(() => {
    if (!category) {
      navigate('/quiz-select')
      return
    }

    const loadedQuestions = getQuestionsByCategory(category)

    if (!Array.isArray(loadedQuestions) || loadedQuestions.length === 0) {
      navigate('/quiz-select')
      return
    }

    setQuestions(loadedQuestions)
  }, [category, navigate])

  const handleTimeUp = useCallback(() => {
    setIsTimerActive(false)

    const correct =
      selectedOption !== null &&
      selectedOption === questions[currentIndex]?.answer

    setIsCorrect(correct)
    if (correct) setLocalScore((prev) => prev + 1)

    setShowFeedback(true)
  }, [selectedOption, questions, currentIndex])

  useEffect(() => {
    if (!isTimerActive || showFeedback) return

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          handleTimeUp()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [isTimerActive, showFeedback, handleTimeUp])

  const handleOptionSelect = useCallback(
    (index) => {
      if (showFeedback) return
      setSelectedOption(index)
    },
    [showFeedback]
  )

  const finishQuiz = useCallback(() => {
    const total = questions.length
    const finalScore = score
    const status = finalScore >= total * 0.5 ? 'PASSED' : 'FAILED'
    const safeName = userName?.trim() || 'Anonymous'

    setScore(finalScore)
    setTotalQuestions(total)
    setQuizStatus(status)
    saveToLeaderboard(safeName, finalScore, total, category)

    navigate('/score')
  }, [
    questions.length,
    score,
    userName,
    category,
    setScore,
    setTotalQuestions,
    setQuizStatus,
    saveToLeaderboard,
    navigate,
  ])

  const handleSubmit = useCallback(() => {
    if (selectedOption === null || showFeedback) return

    const correct = selectedOption === questions[currentIndex].answer

    setIsCorrect(correct)
    if (correct) setLocalScore((prev) => prev + 1)

    setShowFeedback(true)
    setIsTimerActive(false)
  }, [selectedOption, showFeedback, questions, currentIndex])

  const handleNext = useCallback(() => {
    if (!showFeedback) {
      handleSubmit()
      return
    }

    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1)
      setSelectedOption(null)
      setShowFeedback(false)
      setIsCorrect(null)
      setTimeLeft(QUESTION_TIME)
      setIsTimerActive(true)
    } else {
      finishQuiz()
    }
  }, [showFeedback, handleSubmit, currentIndex, questions.length, finishQuiz])

  useEffect(() => {
    if (!questions.length) return

    const onKeyDown = (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return

      const key = event.key.toLowerCase()
      const keyMap = { '1': 0, '2': 1, '3': 2, '4': 3, a: 0, b: 1, c: 2, d: 3 }

      if (!showFeedback && key in keyMap) {
        const optionIndex = keyMap[key]
        if (optionIndex < questions[currentIndex].options.length) {
          event.preventDefault()
          handleOptionSelect(optionIndex)
        }
        return
      }

      if (event.key === 'Enter' && (selectedOption !== null || showFeedback)) {
        const activeTag = document.activeElement?.tagName
        if (activeTag === 'BUTTON') return
        event.preventDefault()
        handleNext()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [questions, currentIndex, showFeedback, selectedOption, handleOptionSelect, handleNext])

  if (!questions.length) {
    return (
      <section className="page-section">
        <div className="wrap">
          <div className="quiz-panel">
            <p className="t-body muted">Loading questions...</p>
          </div>
        </div>
      </section>
    )
  }

  const currentQuestion = questions[currentIndex]
  const progress = ((currentIndex + 1) / questions.length) * 100
  const trackLabel = TRACK_LABELS[category] || category?.toUpperCase() || 'Quiz'
  const correctLetter = String.fromCharCode(65 + currentQuestion.answer)

  return (
    <section className="page-section">
      <div className="wrap">
        <div className="page-head">
          <div>
            <h1>{trackLabel} quiz</h1>
            <p>
              Player: {userName?.trim() || 'Anonymous'} · 10 questions, 15 seconds each.
            </p>
          </div>
          <div className="mono t-small muted">
            Score {score} / {questions.length}
          </div>
        </div>

        <div className="quiz-panel">
          <div className="quiz-bar">
            <span className="mono t-small muted">
              Question {currentIndex + 1} of {questions.length}
            </span>
            <span
              className={`quiz-timer ${timeLeft <= 5 ? 'is-urgent' : ''}`}
              aria-live="polite"
            >
              {timeLeft}s
            </span>
          </div>

          <div
            className="quiz-progress"
            role="progressbar"
            aria-valuenow={Math.round(progress)}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Quiz progress"
          >
            <div
              className="quiz-progress__fill"
              style={{ width: `${progress}%` }}
            />
          </div>

          <h2
            style={{
              fontSize: 'var(--t-h3)',
              fontWeight: 500,
              lineHeight: 1.3,
            }}
          >
            {currentQuestion.question}
          </h2>

          <div className="quiz-options" role="group" aria-label="Answer options">
            {currentQuestion.options.map((option, index) => {
              const optionLetter = String.fromCharCode(65 + index)
              const isSelected = selectedOption === index && !showFeedback
              const isOptionCorrect =
                showFeedback && index === currentQuestion.answer
              const isOptionWrong =
                showFeedback &&
                selectedOption === index &&
                index !== currentQuestion.answer

              const stateClass = isOptionCorrect
                ? 'is-correct'
                : isOptionWrong
                  ? 'is-wrong'
                  : isSelected
                    ? 'is-selected'
                    : ''

              return (
                <button
                  key={index}
                  type="button"
                  className={`quiz-option ${stateClass}`.trim()}
                  onClick={() => handleOptionSelect(index)}
                  disabled={showFeedback}
                  aria-pressed={selectedOption === index}
                >
                  <span className="quiz-option__key">{optionLetter}</span>
                  <span>{option}</span>
                </button>
              )
            })}
          </div>

          <div
            style={{
              marginTop: 'var(--s-6)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 'var(--s-4)',
            }}
          >
            <div className="btn-row">
              <button
                type="button"
                className="btn btn--primary"
                onClick={handleNext}
                disabled={selectedOption === null && !showFeedback}
              >
                {showFeedback
                  ? currentIndex < questions.length - 1
                    ? 'Next question'
                    : 'See results'
                  : 'Submit answer'}
              </button>

              {showFeedback ? (
                <span
                  className="t-small mono"
                  role="status"
                  style={{ color: isCorrect ? 'var(--ok)' : 'var(--err)' }}
                >
                  {isCorrect
                    ? 'Correct.'
                    : timeLeft === 0 && selectedOption === null
                      ? `Time expired. Correct answer: ${correctLetter}.`
                      : `Incorrect. Correct answer: ${correctLetter}.`}
                </span>
              ) : (
                <span className="t-small muted mono">
                  Keys A-D or 1-4 to select
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Play
