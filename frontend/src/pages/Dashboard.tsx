
import type { UserProfile } from './onboarding'
import Sidebar from '../components/Sidebar'
import './Dashboard.css'
import SpendingChart from '../components/spendingchart'
import RecentTransaction from '../components/RecentTransaction'
import MonthlyBudget from '../components/MonthlyBudget'
interface DashboardProps {
  profile: UserProfile
}

function Dashboard({ profile }: DashboardProps) {

  // Temporary financial data
  const monthlyExpenses = 850
  const previousBalance = 1200
  const availableBalance = profile.userIncome - monthlyExpenses

  return (
    <main className="dashboard">
      <Sidebar />

      <section className="dashboard-content">

        <header className="dashboard-header">
          <h1>Welcome, {profile.userName}!</h1>
          <p>Here's an overview of your finances.</p>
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
              <SpendingChart/>
            </div>
            
          </section>
          <div className='recent-transaction'>
              <RecentTransaction/>
          </div>
          <div className='monthly-budget'>
             <MonthlyBudget profile={profile} />
          </div>

        </div>
      </section>
    </main>
  )
}

export default Dashboard
