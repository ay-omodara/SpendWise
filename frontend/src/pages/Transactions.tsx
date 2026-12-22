
import './Transaction.css'
import { useRef, useEffect, useState } from 'react'
import type { Expense } from '../types/expense'
import type { UserProfile } from './onboarding'
import AddExpense from '../components/AddExpense'
import DeleteConfirmation from '../components/DeleteConfirmation'

interface TransactionProps {
    expenses: Expense[]
    profile: UserProfile
    handleEditExpense: (updatedExpense: Expense) => void
    handleDuplicateExpense: (expense: Expense) => void
    handleDeleteExpense: (expenseId: number) => void
}

function Transactions({
    expenses,
    profile,
    handleEditExpense,
    handleDuplicateExpense,
    handleDeleteExpense
}: TransactionProps) {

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

    const dropdownRef = useRef<HTMLDivElement | null>(null)

    const [searchTerm, setSearchTerm] = useState('')

    const filteredExpenses = expenses.filter((expense) => {
        return (
            (expense.description ?? '')
                .toLowerCase()
                .includes(searchTerm.toLowerCase()) ||
            (expense.category ?? '')
                .toLowerCase()
                .includes(searchTerm.toLowerCase())
        )
    })

    const [openMenuId, setOpenMenuId] = useState<number | null>(null)

    const [editingExpense, setEditingExpense] = useState<Expense | null>(null)
    const [showEditModal, setShowEditModal] = useState(false)

    const [deleteModal, setDeleteModal] = useState(false)

    function handleToggleMenu(expenseId: number) {
        if (openMenuId === expenseId) {
            setOpenMenuId(null)
        } else {
            setOpenMenuId(expenseId)
        }
    }

    function handleStartEdit(expense: Expense) {
        setEditingExpense(expense)
        setOpenMenuId(null)
        setShowEditModal(true)
    }

    function handleCloseEditModal() {
        setShowEditModal(false)
        setEditingExpense(null)
    }

    function closeDeleteModal() {
        setDeleteModal(false)
    }

    function openDeleteModal() {
        setDeleteModal(true)
    }

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target as Node)
            ) {
                setOpenMenuId(null)
            }
        }

        document.addEventListener('mousedown', handleClickOutside)

        return () => {
            document.removeEventListener('mousedown', handleClickOutside)
        }
    }, [])

    return (
        <main className="transactions-page">
            
            <header className="transactions-header">
                <div>
                    <h1>Transactions</h1>
                    <p>View and manage all your expenses.</p>
                </div>
            </header>

            <section className="transaction-search">
                <input
                    type="text"
                    placeholder="Search transactions..."
                    value={searchTerm}
                    onChange={(event) => setSearchTerm(event.target.value)}
                />
            </section>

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
                        <h2>
                            {profile.userCurrency} {totalSpent.toLocaleString()}
                        </h2>
                    </div>
                    <span>Across all transactions</span>
                </div>

                <div className="transaction-summary-card">
                    <div>
                        <p>Highest expense</p>
                        <h2>
                            {profile.userCurrency}{' '}
                            {highestExpense
                                ? highestExpense.amount.toLocaleString()
                                : '0'}
                        </h2>
                    </div>
                    <span>Largest individual expense</span>
                </div>

            </section>

            <section className="transactions-container">

                {filteredExpenses.map((expense) => (
                    <div className="transaction-row" key={expense.id}>

                        <div>
                            <h3>{expense.description || 'Untitled expense'}</h3>
                            <p>{expense.category}</p>
                        </div>

                        <p className="transaction-date">{expense.date}</p>

                        <strong>
                            {profile.userCurrency}
                            {expense.amount.toLocaleString()}
                        </strong>

                        
                        <div
                            ref={openMenuId === expense.id ? dropdownRef : null}
                            className="transaction-menu-wrapper"
                            >

                            <button
                                type="button"
                                className="transaction-menu-button"
                                onClick={() => handleToggleMenu(expense.id)}
                            >
                                ⋮
                            </button>

                            {openMenuId === expense.id && (
                                <div className="transaction-dropdown">

                                    <button
                                        type="button"
                                        onClick={() => handleStartEdit(expense)}
                                    >
                                        Edit transaction
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => {
                                            handleDuplicateExpense(expense)
                                            setOpenMenuId(null)
                                        }}
                                    >
                                        Duplicate transaction
                                    </button>

                                    <button
                                        type="button"
                                        className="delete-action"
                                        onClick={openDeleteModal}
                                    >
                                        Delete transaction
                                    </button>

                                    {deleteModal && (
                                        <DeleteConfirmation
                                            expense={expense}
                                            closeDeleteModal={closeDeleteModal}
                                            openDeleteModal={openDeleteModal}
                                            handleDeleteExpense={handleDeleteExpense}
                                        />
                                    )}

                                </div>
                            )}

                        </div>

                    </div>
                ))}

                {filteredExpenses.length === 0 && (
                    <p className="no-transactions">
                        No matching transactions found.
                    </p>
                )}

            </section>

            {showEditModal && editingExpense && (
                <AddExpense
                    closeModal={handleCloseEditModal}
                    onAddExpense={() => {}}
                    editingExpense={editingExpense}
                    onEditExpense={handleEditExpense}
                />
            )}

        </main>
    )
}

export default Transactions
