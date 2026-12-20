import { useState, type FormEvent } from "react";
import './addExpense.css'
import type { Expense } from "../types/expense";

interface AddExpenseProps{
    closeModal: () => void
    onAddExpense: (expense: Expense) => void
}
function AddExpense({ closeModal, onAddExpense }:AddExpenseProps) {
    const [description, setDescription] = useState('')
    const [value, setValue] = useState('')
    const [date, setDate] = useState(
            new Date().toISOString().split('T')[0]
                )
    const [category, setCategory] = useState('')
    function handleSubmit(event: FormEvent<HTMLFormElement>){
        event.preventDefault()
      const newExpense: Expense = {
        id: Date.now(),
        description: description,
        amount: Number(value),
        date: date,
        category: category
        }
        onAddExpense(newExpense)
    }

  return (
    <div className="expense-overlay">

      <section className="expense-modal">

        <div className="expense-modal-header">
          <div>
            <h2>Add Expense</h2>
            <p>Record a new transaction.</p>
          </div>

          <button
          onClick={closeModal}>×</button>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="expense-form-group">
            <label>Description</label>
            <input type="text" 
            placeholder="What did you spend on?" 
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            required/>
          </div>

          <div className="expense-form-group">
            <label>Amount</label>
            <input type="number" 
            placeholder="0.00" 
            value={value}
            onChange={(event) => setValue(event.target.value)}
            required/>
          </div>

          <div className="expense-form-group">
            <label>Category</label>
            <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            required>
              <option>Food</option>
              <option>Housing</option>
              <option>Transport</option>
              <option>Entertainment</option>
              <option>Shopping</option>
              <option>Other</option>
            </select>
          </div>

          <div className="expense-form-group">
            <label>Date</label>
            <input type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
            required/>
          </div>

          <div className="expense-form-actions">
            <button 
            type="button"
            onClick={closeModal}>Cancel</button>
            <button type="submit">Save Expense</button>
          </div>

        </form>

      </section>

    </div>
  )
}

export default AddExpense