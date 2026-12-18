
import './recentTransaction.css'

interface Transaction {
  id: number
  description: string
  category: string
  amount: number
  date: string
}

const transactions: Transaction[] = [
  {
    id: 1,
    description: 'Weekly groceries',
    category: 'Food',
    amount: 120,
    date: '18 Dec 2026'
  },
  {
    id: 2,
    description: 'Monthly rent',
    category: 'Housing',
    amount: 400,
    date: '17 Dec 2026'
  },
  {
    id: 3,
    description: 'Bus fare',
    category: 'Transport',
    amount: 30,
    date: '16 Dec 2026'
  },
  {
    id: 4,
    description: 'Movie ticket',
    category: 'Entertainment',
    amount: 25,
    date: '15 Dec 2026'
  }
]

function RecentTransaction() {
  return (
    <section className="recent-transactions">

      <h2>Recent Transactions</h2>

      <div className="transaction-list">

        {transactions.map((transaction) => {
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
