
import { useState } from 'react'
import type { FormEvent } from 'react'
import './onboarding.css'

// Describes the user's profile
export interface UserProfile {
  userName: string
  userIncome: number
  userCurrency: string
}

// Describes the props Onboarding receives
interface OnboardingProps {
  onComplete: (profile: UserProfile) => void
}

function Onboarding({ onComplete }: OnboardingProps) {
  // Form state
  const [name, setName] = useState('')
  const [income, setIncome] = useState('')
  const [currency, setCurrency] = useState('AUD')

  // Handle form submission
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const userProfile: UserProfile = {
      userName: name,
      userIncome: Number(income),
      userCurrency: currency
    }

    onComplete(userProfile)
  }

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

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Your name</label>
            <input
              id="name"
              type="text"
              placeholder="e.g. Alex"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="income">Monthly income</label>
            <input
              id="income"
              type="number"
              placeholder="e.g. 3500"
              value={income}
              onChange={(event) => setIncome(event.target.value)}
              min="0.01"
              step="0.01"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="currency">Currency</label>
            <select
              id="currency"
              value={currency}
              onChange={(event) => setCurrency(event.target.value)}
            >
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
