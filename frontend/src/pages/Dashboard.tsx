import { useState } from 'react'
import type { UserProfile } from './onboarding'
import type { Expense } from '../types/expense'
import type { Page } from '../App'

import SpendingChart from '../components/spendingchart'
import RecentTransaction from '../components/RecentTransaction'
import MonthlyBudget from '../components/MonthlyBudget'
import AddExpense from '../components/AddExpense'

import './Dashboard.css'

interface DashboardProps {
  profile: UserProfile
  expenses: Expense[]
  onAddExpense: (newExpense: Expense) => void
}

function Dashboard({
  profile,
  expenses,
  onAddExpense
}: DashboardProps) {
  const [showModal, setShowModal] = useState(false)

  function handleOpenModal() {
    setShowModal(true)
  }

  function handleCloseModal() {
    setShowModal(false)
  }

  // Add expense and close modal
  function handleAddExpense(newExpense: Expense) {
    onAddExpense(newExpense)
    setShowModal(false)
  }

  // Calculate total monthly expenses
  const monthlyExpenses = expenses.reduce((total, expense) => {
    return total + expense.amount
  }, 0)

  // Temporary previous balance
  const previousBalance = 1200

  // Calculate available balance
  const availableBalance = profile.userIncome - monthlyExpenses

  return (
    <main className="dashboard">

      <section className="dashboard-content">

        <header className="dashboard-header">
          <div>
            <h1>Welcome, {profile.userName}!</h1>
            <p>Here's an overview of your finances.</p>
          </div>

          <button
            className="add-expense-btn"
            onClick={handleOpenModal}
          >
            + Add Expense
          </button>
        </header>

        <div className="dashboard-main">

          {/* Financial summary cards */}

          <div className="summary-card">
            <p>Monthly income</p>
            <h2>
              {profile.userCurrency} {profile.userIncome.toLocaleString()}
            </h2>
            <span>Fixed monthly income</span>
          </div>

          <div className="summary-card">
            <p>Monthly expenses</p>
            <h2>
              {profile.userCurrency} {monthlyExpenses.toLocaleString()}
            </h2>
            <span>Total spending this month</span>
          </div>

          <div className="summary-card">
            <p>Available balance</p>
            <h2>
              {profile.userCurrency} {availableBalance.toLocaleString()}
            </h2>
            <span>Income minus expenses</span>
          </div>

          <div className="summary-card">
            <p>Previous balance</p>
            <h2>
              {profile.userCurrency} {previousBalance.toLocaleString()}
            </h2>
            <span>Balance from last month</span>
          </div>

          {/* Spending overview */}

          <section className="spending-overview">
            <div className="section-heading">
              <div>
                <h2>Spending overview</h2>
                <p>How your money is being spent this month.</p>
              </div>

              <span>This month</span>
            </div>

            <div className="spending-chart">
              <SpendingChart expenses={expenses} />
            </div>
          </section>

          {/* Recent transactions */}

          <div className="recent-transaction">
            <RecentTransaction expenses={expenses} />
          </div>

          {/* Monthly budget */}

          <div className="monthly-budget">
            <MonthlyBudget profile={profile} expenses={expenses} />
          </div>

        </div>
      </section>

      {showModal && (
        <AddExpense
          closeModal={handleCloseModal}
          onAddExpense={handleAddExpense}
        />
      )}
    </main>
  )
}

export default Dashboard
