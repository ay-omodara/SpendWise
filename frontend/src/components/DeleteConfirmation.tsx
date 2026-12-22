
import type { Expense } from '../types/expense'
import './DeleteConfirmation.css'
interface DeleteConfirmationProp{
    openDeleteModal: ()=> void
    closeDeleteModal: ()=> void
    handleDeleteExpense: (expenseid: number) => void
    expense: Expense
}

function DeleteConfirmation({openDeleteModal, closeDeleteModal,expense, handleDeleteExpense}: DeleteConfirmationProp) {

    return (
        <div className="delete-overlay">

            <section className="delete-modal">

                <div className="delete-icon">
                    <span>!</span>
                </div>

                <div className="delete-modal-content">
                    <h2>Delete transaction?</h2>

                    <p>
                        Are you sure you want to delete
                        <strong> {expense.description} </strong>
                        ? This action cannot be undone.
                    </p>
                </div>

                <div className="delete-modal-actions">

                    <button
                        type="button"
                        className="cancel-delete-button"
                        onClick={closeDeleteModal}
                    >
                        Cancel
                    </button>

                    <button
                        type="button"
                        className="confirm-delete-button"
                        onClick={()=> {openDeleteModal
                                handleDeleteExpense(expense.id)}
                        }
                    >
                        Delete transaction
                    </button>

                </div>

            </section>

        </div>
    )
}

export default DeleteConfirmation
