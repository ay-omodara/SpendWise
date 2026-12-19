
import './recentTransaction.css'
import type { Expense } from '../types/expense'

interface RecentTransactionProps {
  expenses: Expense[]
}

function RecentTransaction({ expenses }: RecentTransactionProps) {
  return (
    <section className="recent-transactions">
      <h2>Recent Transactions</h2>

      <div className="transaction-list">
        {expenses.map((transaction) => {
          return (
            <div
              className="transaction-item"
              key={transaction.id}
            >
              <div>
                <h3>{transaction.description}</h3>
                <p>{transaction.category}</p>
              </div>

              <div>
                <p>{transaction.date}</p>
                <h3>${transaction.amount.toLocaleString()}</h3>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default RecentTransaction
