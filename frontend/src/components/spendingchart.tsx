
import './spendingchart.css'
import type { Expense } from '../types/expense'

interface SpendingChartProps {
  expenses: Expense[]
}

function SpendingChart({ expenses }: SpendingChartProps) {

  // Group expenses by category
  const categoryTotals = expenses.reduce((totals, expense) => {
    totals[expense.category] =
      (totals[expense.category] || 0) + expense.amount

    return totals
  }, {} as Record<string, number>)

  // Convert category totals into an array
  const chartData = Object.entries(categoryTotals).map(([name, amount]) => ({
    name,
    amount
  }))

  // Find the highest spending category
  const maxAmount = Math.max(0, ...chartData.map((expense) => expense.amount))

  return (
    <section className="spendingchart-main">

      <h2>Spending Overview</h2>
      <p>Your spending breakdown this month.</p>

      <div className="chart-categories">

        {chartData.map((expense) => {

          const barWidth = maxAmount > 0
            ? (expense.amount / maxAmount) * 100
            : 0

          return (
            <div className="chart-category" key={expense.name}>

              <div className="category-details">
                <span>{expense.name}</span>
                <span>${expense.amount.toLocaleString()}</span>
              </div>

              <div className="bar-background">
                <div
                  className="bar-fill"
                  style={{ width: `${barWidth}%` }}
                ></div>
              </div>

            </div>
          )
        })}

      </div>

    </section>
  )
}

export default SpendingChart
