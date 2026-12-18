
import './spendingchart.css'

function SpendingChart() {

  const expenses = [
    { name: 'Rent', amount: 400 },
    { name: 'Groceries', amount: 200 },
    { name: 'Transport', amount: 100 },
    { name: 'Entertainment', amount: 90 },
    { name: 'Other', amount: 60 }
  ]

  // Find the highest spending category
  const maxAmount = Math.max(...expenses.map((expense) => expense.amount))

  return (
    <main className="spendingchart-main">

      <h2>Spending Overview</h2>
      <p>Your spending breakdown this month.</p>

      <div className="chart-categories">

        {expenses.map((expense) => {

          const barWidth = (expense.amount / maxAmount) * 100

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

    </main>
  )
}

export default SpendingChart
