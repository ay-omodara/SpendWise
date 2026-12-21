import './Transaction.css'
import type { Expense } from '../types/expense'
import type { UserProfile } from './onboarding'

interface TransactionProps{
     expenses: Expense[]
     profile: UserProfile

}
function Transactions({expenses,profile}: TransactionProps){
    const totalTransactions = expenses.length

    const totalSpent = expenses.reduce((sum, expense) => {
        return sum + expense.amount
        }, 0)
    const highestExpense = expenses.reduce<Expense | null>((highest, expense) => {
        if (highest === null || expense.amount > highest.amount) {
            return expense
        }

        return highest
        }, null)
    return(
    <main className="transactions-page">

    <header className="transactions-header">
      <div>
        <h1>Transactions</h1>
        <p>View and manage all your expenses.</p>
      </div>
    </header>
    <section className="transaction-summary">

        <div className="transaction-summary-card">
            <div>
            <p>Total transactions</p>
            <h2>{totalTransactions}</h2>
            </div>
            <span>Recorded expenses</span>
        </div>

        <div className="transaction-summary-card">
            <div>
            <p>Total spent</p>
            <h2>{profile.userCurrency} {totalSpent.toLocaleString()}</h2>
            </div>
            <span>Across all transactions</span>
        </div>

        <div className="transaction-summary-card">
            <div>
            <p>Highest expense</p>
            <h2>
                {profile.userCurrency} {highestExpense ? highestExpense.amount.toLocaleString() : '0'}
            </h2>
            </div>
            <span>Largest individual expense</span>
        </div>

        </section>

    <section className="transactions-container">
     {expenses.map((expense) => (
    <div className="transaction-row" key={expense.id}>
        <div>
        <h3>{expense.description || 'Untitled expense'}</h3>
        <p>{expense.category}</p>
        </div>

        <p>{expense.date}</p>

        <strong>
        {profile.userCurrency} 
        {expense.amount.toLocaleString()}
        </strong>
    </div>
    ))}
    </section>

  </main>
    
    )
}

export default Transactions