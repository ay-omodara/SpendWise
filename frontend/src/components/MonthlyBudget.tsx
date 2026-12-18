import type { UserProfile } from '../pages/onboarding'
import './monthlyBudget.css'
interface MonthlyBudgetProps {
  profile: UserProfile
}

function MonthlyBudget({ profile }: MonthlyBudgetProps) {
  const monthlyIncome = profile.userIncome
  const totalExpenses = 2350

  const remainingBudget = monthlyIncome - totalExpenses

  const spendingPercentage = (totalExpenses / monthlyIncome) * 100

  return (
  <section className="monthly-budget">
    <h2>Monthly Budget</h2>

    <div className="budget-content">

      <div
        className="budget-circle"
        style={{
            '--spending-progress': `${Math.min(spendingPercentage, 100)}%`
        } as React.CSSProperties}>

        <div className="budget-circle-inner">
          <h3>{Math.round(spendingPercentage)}%</h3>
          <p>Spent</p>
        </div>
      </div>

      <div className="budget-details">
        <div>
          <p>Total spent</p>
          <h3>{profile.userCurrency} {totalExpenses.toLocaleString()}</h3>
        </div>

        <div>
          <p>Remaining</p>
          <h3>{profile.userCurrency} {remainingBudget.toLocaleString()}</h3>
        </div>
      </div>

    </div>
  </section>
)
}

export default MonthlyBudget