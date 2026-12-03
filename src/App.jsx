import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation, Link } from 'react-router-dom'
import { QuizProvider } from './context/QuizContext'
import Home from './pages/Home'
import QuizSelect from './pages/QuizSelect'
import Play from './pages/Play'
import Score from './pages/Score'
import Leaderboard from './pages/Leaderboard'

function AnimatedRoutes() {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
    const timer = setTimeout(() => {
      window.__mountMoments?.()
    }, 50)
    return () => clearTimeout(timer)
  }, [location.pathname])

  return (
    <Routes location={location}>
      <Route path="/" element={<Home />} />
      <Route path="/index.html" element={<Home />} />
      <Route path="/quiz-select" element={<QuizSelect />} />
      <Route path="/play" element={<Play />} />
      <Route path="/score" element={<Score />} />
      <Route path="/leaderboard" element={<Leaderboard />} />
      <Route path="*" element={<Home />} />
    </Routes>
  )
}

function AppShell() {
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  const navItems = [
    { to: '/', label: 'Home' },
    { to: '/quiz-select', label: 'Tracks' },
    { to: '/leaderboard', label: 'Leaderboard' },
  ]

  return (
    <>
      <header className="nav nav--centre">
        <div className="wrap nav__bar">
          <a className="skip-link" href="#top">Skip to content</a>
          <Link className="nav__logo" to="/">
            <span className="mark" data-mark="arc" aria-hidden="true" />
            WebDev Quiz
          </Link>
          <nav className="nav__links" aria-label="Main">
            {navItems.map((item) => (
              <div className="nav__item" key={item.to}>
                <Link
                  className="nav__link"
                  to={item.to}
                  aria-current={location.pathname === item.to ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              </div>
            ))}
          </nav>
          <div className="nav__actions">
            <Link className="btn btn--primary" to="/quiz-select">Start a quiz</Link>
          </div>
          <button
            className="nav__toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-label="Menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="nav__sheet" role="dialog" aria-label="Navigation menu">
          {navItems.map((item) => (
            <Link
              key={item.to}
              className="nav__sheet-link"
              to={item.to}
              aria-current={location.pathname === item.to ? 'page' : undefined}
            >
              {item.label}
            </Link>
          ))}
          <Link className="btn btn--primary nav__sheet-cta" to="/quiz-select">
            Start a quiz
          </Link>
        </div>
      )}

      <main id="top">
        <AnimatedRoutes />
      </main>

      <footer className="footer closing" id="contact" aria-labelledby="close-h">
        <div className="wrap">
          <div className="closing__cta close--word">
            <div className="section-head--split">
              <div>
                <h2 id="close-h">Start a quiz</h2>
                <p className="t-lead">10 questions, 15 seconds each, instant score breakdown.</p>
              </div>
              <Link className="btn btn--primary" to="/quiz-select">
                Start a quiz
                <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
                  <path className="m-arrow__stem" d="M1 6h8" />
                  <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
                </svg>
              </Link>
            </div>
            <p className="close__word" aria-hidden="true">WebDev Quiz</p>
          </div>

          <div className="closing__links">
            <div className="grid">
              <div className="span-4 stack-4">
                <Link className="nav__logo" to="/">
                  <span className="mark" data-mark="arc" aria-hidden="true" />
                  WebDev Quiz
                </Link>
                <p className="footer__lede">Timed HTML, CSS and JavaScript quizzes.</p>
              </div>
              <div className="span-3 start-7 footer__col">
                <h3>Tracks</h3>
                <ul>
                  <li><Link to="/quiz-select">HTML</Link></li>
                  <li><Link to="/quiz-select">CSS</Link></li>
                  <li><Link to="/quiz-select">JavaScript</Link></li>
                </ul>
              </div>
              <div className="span-3 start-10 footer__col">
                <h3>App</h3>
                <ul>
                  <li><Link to="/">Home</Link></li>
                  <li><Link to="/quiz-select">Start a quiz</Link></li>
                  <li><Link to="/leaderboard">Leaderboard</Link></li>
                </ul>
              </div>
            </div>
            <div className="footer__legal">
              <span>&copy; 2026 WebDev Quiz</span>
              <span>HTML · CSS · JavaScript</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}

function App() {
  return (
    <QuizProvider>
      <Router>
        <AppShell />
      </Router>
    </QuizProvider>
  )
}

export default App
