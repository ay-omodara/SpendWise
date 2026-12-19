
import './monthlyBudget.css'
import type { UserProfile } from '../pages/onboarding'
import type { Expense } from '../types/expense'

interface MonthlyBudgetProps {
  profile: UserProfile
  expenses: Expense[]
}

function MonthlyBudget({ profile, expenses }: MonthlyBudgetProps) {

  const monthlyIncome = profile.userIncome

  const totalExpenses = expenses.reduce((total, expense) => {
    return total + expense.amount
  }, 0)

  const remainingBudget = monthlyIncome - totalExpenses

  const spendingPercentage = monthlyIncome > 0
    ? (totalExpenses / monthlyIncome) * 100
    : 0

  return (
    <section className="monthly-budget">
      <h2>Monthly Budget</h2>

      <div className="budget-content">

        <div
          className="budget-circle"
          style={{
            '--spending-progress': `${Math.min(spendingPercentage, 100)}%`
          } as React.CSSProperties}
        >
          <div className="budget-circle-inner">
            <h3>{Math.round(spendingPercentage)}%</h3>
            <p>Spent</p>
          </div>
        </div>

        <div className="budget-details">
          <div>
            <p>Total spent</p>
            <h3>
              {profile.userCurrency} {totalExpenses.toLocaleString()}
            </h3>
          </div>

          <div>
            <p>Remaining</p>
            <h3>
              {profile.userCurrency} {remainingBudget.toLocaleString()}
            </h3>
          </div>
        </div>

      </div>
    </section>
  )
}

export default MonthlyBudget
