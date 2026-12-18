import './Welcome.css'

interface WelcomeProps {
  onStart: () => void
}

function Welcome({ onStart }: WelcomeProps) {
  return (
    <main className="welcome-page">
      <header className="welcome-header">
        <div className="brand">
          <span className="brand-dot"></span>
          <span>SpendWise</span>
        </div>

        <span className="header-label">Personal finance</span>
      </header>

      <section className="welcome-content">
        <div className="welcome-orb"></div>

        <p className="eyebrow">PRIVATE PERSONAL FINANCE</p>

        <h1>Your money. Your clarity.</h1>

        <p className="welcome-description">
          A calm, deliberate space to understand your income,
          shape your reserves, and move through every month
          with quiet confidence.
        </p>

        <button className="start-button" onClick={onStart}>
          Start tracking
          <span aria-hidden="true">→</span>
        </button>
      </section>

      <footer className="welcome-footer">
        A clearer relationship with your money.
      </footer>
    </main>
  )
}

export default Welcome
