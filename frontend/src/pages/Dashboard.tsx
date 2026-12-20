
import { useState } from 'react'
import type { UserProfile } from './onboarding'
import type { Expense } from '../types/expense'

import Sidebar from '../components/sidebar'
import SpendingChart from '../components/spendingchart'
import RecentTransaction from '../components/RecentTransaction'
import MonthlyBudget from '../components/MonthlyBudget'
import AddExpense from '../components/AddExpense'

import './Dashboard.css'

interface DashboardProps {
  profile: UserProfile
}

function Dashboard({ profile }: DashboardProps) {
  const [showModal, setShowModal] = useState(false)

  function handleOpenModal() {
    setShowModal(true)
  }

  function handleCloseModal() {
    setShowModal(false)
  }

  // Sidebar state
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)

  function handleToggleSidebar() {
    setIsSidebarOpen(!isSidebarOpen)
  }

  // Shared expense data
  const [expenses, setExpenses] = useState<Expense[]>([
    {
      id: 1,
      description: 'Weekly groceries',
      category: 'Food',
      amount: 120,
      date: '2026-12-18'
    },
    {
      id: 2,
      description: 'Monthly rent',
      category: 'Housing',
      amount: 400,
      date: '2026-12-17'
    },
    {
      id: 3,
      description: 'Bus fare',
      category: 'Transport',
      amount: 30,
      date: '2026-12-16'
    },
    {
      id: 4,
      description: 'Movie ticket',
      category: 'Entertainment',
      amount: 25,
      date: '2026-12-15'
    }
  ])

  function handleAddExpense(newExpense: Expense) {
    setExpenses([...expenses, newExpense])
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
      <Sidebar
        isSidebarOpen={isSidebarOpen}
        handleToggleSidebar={handleToggleSidebar}
      />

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
