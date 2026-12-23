import './App.css'
import { useState } from 'react'
import type { Expense } from './types/expense'

import Welcome from './pages/Welcome'
import Onboarding from './pages/onboarding'
import Dashboard from './pages/Dashboard'
import type { UserProfile } from './pages/onboarding'
import Transactions from './pages/Transactions'
import Sidebar from './components/sidebar'
import Analytics from './pages/Analytics'

export type Page =
  | 'dashboard'
  | 'transactions'
  | 'analytics'
  | 'categories'
  | 'settings'

function App() {
  const [started, setStarted] = useState(false)
  const [profile, setProfile] = useState<UserProfile | null>(null)

  const [activePage, setActivePage] = useState<Page>('dashboard')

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

  const [isSidebarOpen, setIsSidebarOpen] = useState(true)

  function onStart() {
    setStarted(true)
  }

  function handleComplete(userProfile: UserProfile) {
    setProfile(userProfile)
  }

  function navigatePage(page: Page) {
    setActivePage(page)
  }

  function handleAddExpense(newExpense: Expense) {
    setExpenses([...expenses, newExpense])
  }

  function handleToggleSidebar() {
    setIsSidebarOpen(!isSidebarOpen)
  }
  function handleEditExpense(updatedExpense: Expense) {
    setExpenses(
        expenses.map((expense) =>
            expense.id === updatedExpense.id
                ? updatedExpense
                : expense
        )
    )
}
function handleDuplicateExpense(expense: Expense) {
    const duplicatedExpense: Expense = {
        ...expense,
        id: Date.now()
    }

    setExpenses([...expenses, duplicatedExpense])
}
function handleDeleteExpense(expenseId: number) {

    setExpenses(
        expenses.filter((expense) => expense.id !== expenseId)
    )
}
  return (
    <>
      {!started ? (
        <Welcome onStart={onStart} />
      ) : !profile ? (
        <Onboarding onComplete={handleComplete} />
      ) : (
        <div className="app-layout">

          <Sidebar
            navigatePage={navigatePage}
            isSidebarOpen={isSidebarOpen}
            handleToggleSidebar={handleToggleSidebar}
          />

          <main className={`app-content ${isSidebarOpen ? 'sidebar-expanded' : 'sidebar-collapsed'}`}>
            {activePage === 'dashboard' ? (
              <Dashboard
                profile={profile}
                expenses={expenses}
                onAddExpense={handleAddExpense}
              />
            ) : activePage === 'transactions' ? (
              <Transactions expenses={expenses} 
                            profile={profile} 
                            handleEditExpense = {handleEditExpense} 
                            handleDuplicateExpense = {handleDuplicateExpense} 
                            handleDeleteExpense = {handleDeleteExpense}/>
            ) : activePage === 'analytics' ? (
              <Analytics expenses={expenses} profile={profile}/>
            ) : activePage === 'categories' ? (
              <div>Categories page coming soon</div>
            ) : (
              <div>Settings page coming soon</div>
            )}
          </main>

        </div>
      )}
    </>
  )
}

export default App
