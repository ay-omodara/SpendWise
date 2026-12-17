
function Onboarding() {
  return (
    <main className="onboarding-page">
      <header className="onboarding-header">
        <h2>SpendWise</h2>
      </header>

      <section className="onboarding-content">
        <p className="onboarding-eyebrow">
          GETTING STARTED
        </p>

        <h1>Let's get to know you.</h1>

        <p>
          A few details to make your financial overview yours.
        </p>

        <form>
          <div className="form-group">
            <label htmlFor="name">Your name</label>
            <input
              id="name"
              type="text"
              placeholder="e.g. Alex"
            />
          </div>

          <div className="form-group">
            <label htmlFor="income">Monthly income</label>
            <input
              id="income"
              type="number"
              placeholder="e.g. 3500"
            />
          </div>

          <div className="form-group">
            <label htmlFor="currency">Currency</label>
            <select id="currency" defaultValue="AUD">
              <option value="AUD">AUD — Australian Dollar</option>
              <option value="USD">USD — US Dollar</option>
              <option value="GBP">GBP — British Pound</option>
              <option value="NGN">NGN — Nigerian Naira</option>
            </select>
          </div>

          <button type="submit">
            Continue →
          </button>
        </form>
      </section>
    </main>
  )
}

export default Onboarding