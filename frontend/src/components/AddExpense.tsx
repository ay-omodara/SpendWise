
import { useState, type FormEvent } from "react";
import './addExpense.css'
import type { Expense } from "../types/expense";

interface AddExpenseProps {
    closeModal: () => void
    onAddExpense: (expense: Expense) => void
    editingExpense?: Expense | null
    onEditExpense?: (expense: Expense) => void
}

function AddExpense({
    closeModal,
    onAddExpense,
    editingExpense,
    onEditExpense
}: AddExpenseProps) {

    const [description, setDescription] = useState(
        editingExpense?.description ?? ''
    )

    const [value, setValue] = useState(
        editingExpense ? String(editingExpense.amount) : ''
    )

    const [date, setDate] = useState(
        editingExpense?.date ?? new Date().toISOString().split('T')[0]
    )

    const [category, setCategory] = useState(
        editingExpense?.category ?? ''
    )

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()

        const expenseData: Expense = {
            id: editingExpense ? editingExpense.id : Date.now(),
            description: description,
            amount: Number(value),
            date: date,
            category: category
        }

        if (editingExpense) {
            onEditExpense?.(expenseData)
        } else {
            onAddExpense(expenseData)
        }

        closeModal()
    }

    return (
        <div className="expense-overlay">

            <section className="expense-modal">

                <div className="expense-modal-header">
                    <div>
                        <h2>
                            {editingExpense ? 'Edit Expense' : 'Add Expense'}
                        </h2>

                        <p>
                            {editingExpense
                                ? 'Update your transaction details.'
                                : 'Record a new transaction.'}
                        </p>
                    </div>

                    <button type="button" onClick={closeModal}>×</button>
                </div>

                <form onSubmit={handleSubmit}>

                    <div className="expense-form-group">
                        <label>Description</label>

                        <input
                            type="text"
                            placeholder="What did you spend on?"
                            value={description}
                            onChange={(event) => setDescription(event.target.value)}
                            required
                        />
                    </div>

                    <div className="expense-form-group">
                        <label>Amount</label>

                        <input
                            type="number"
                            placeholder="0.00"
                            min="0.01"
                            step="0.01"
                            value={value}
                            onChange={(event) => setValue(event.target.value)}
                            required
                        />
                    </div>

                    <div className="expense-form-group">
                        <label>Category</label>

                        <select
                            value={category}
                            onChange={(event) => setCategory(event.target.value)}
                            required
                        >
                            <option value="" disabled>
                                Select a Category
                            </option>
                            <option value="Food">Food</option>
                            <option value="Housing">Housing</option>
                            <option value="Transport">Transport</option>
                            <option value="Entertainment">Entertainment</option>
                            <option value="Shopping">Shopping</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>

                    <div className="expense-form-group">
                        <label>Date</label>

                        <input
                            type="date"
                            value={date}
                            onChange={(event) => setDate(event.target.value)}
                            required
                        />
                    </div>

                    <div className="expense-form-actions">

                        <button
                            type="button"
                            onClick={closeModal}
                        >
                            Cancel
                        </button>

                        <button type="submit">
                            {editingExpense ? 'Save Changes' : 'Save Expense'}
                        </button>

                    </div>

                </form>

            </section>

        </div>
    )
}

export default AddExpense