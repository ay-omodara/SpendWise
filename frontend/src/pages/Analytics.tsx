
import { useState } from 'react'
import type { Expense } from '../types/expense'
import type { UserProfile } from './onboarding'
import './analytics.css'

interface AnalyticsProps {
    expenses: Expense[]
    profile: UserProfile
}

function getLocalMonth() {
    const today = new Date()
    const year = today.getFullYear()
    const month = String(today.getMonth() + 1).padStart(2, '0')

    return `${year}-${month}`
}

function Analytics({ expenses, profile }: AnalyticsProps) {

    const [selectedMonth, setSelectedMonth] = useState(getLocalMonth())

    // Filter expenses for the selected month
    const monthlyExpenses = expenses.filter((expense) => {
        return expense.date.startsWith(selectedMonth)
    })

    // Calculate total spending
    const totalSpent = monthlyExpenses.reduce((sum, expense) => {
        return sum + expense.amount
    }, 0)

    // Calculate daily average
    const today = new Date()
    const [selectedYear, selectedMonthNumber] = selectedMonth.split('-').map(Number)

    const isCurrentMonth =
        selectedYear === today.getFullYear() &&
        selectedMonthNumber === today.getMonth() + 1

    const daysInMonth = new Date(
        selectedYear,
        selectedMonthNumber,
        0
    ).getDate()

    const daysElapsed = isCurrentMonth
        ? today.getDate()
        : daysInMonth

    const dailyAverage = daysElapsed > 0
        ? totalSpent / daysElapsed
        : 0

    // Find highest expense
    const highestExpense = monthlyExpenses.reduce<Expense | null>(
        (highest, expense) => {
            if (highest === null || expense.amount > highest.amount) {
                return expense
            }

            return highest
        },
        null
    )

    // Calculate spending by category
    const categoryTotals = monthlyExpenses.reduce<Record<string, number>>(
        (totals, expense) => {
            totals[expense.category] =
                (totals[expense.category] || 0) + expense.amount

            return totals
        },
        {}
    )

    const categoryData = Object.entries(categoryTotals).map(
        ([category, amount]) => ({
            category,
            amount
        })
    )

    const categoryPercentages = categoryData
        .map((item) => ({
            ...item,
            percentage: totalSpent > 0
                ? (item.amount / totalSpent) * 100
                : 0
        }))
        .sort((a, b) => b.amount - a.amount)

    // Prepare the last six months of spending
    const monthlyTrends = Array.from({ length: 6 }, (_, index) => {
        const date = new Date(
            selectedYear,
            selectedMonthNumber - 1 - (5 - index),
            1
        )

        const year = date.getFullYear()
        const month = String(date.getMonth() + 1).padStart(2, '0')
        const monthKey = `${year}-${month}`

        const amount = expenses
            .filter((expense) => expense.date.startsWith(monthKey))
            .reduce((sum, expense) => sum + expense.amount, 0)

        return {
            month: date.toLocaleString('en-AU', { month: 'short' }),
            amount
        }
    })

    const maximumMonthlySpend = Math.max(
        ...monthlyTrends.map((item) => item.amount),
        1
    )

    // Spending insights
    const highestCategory = categoryPercentages[0]

    const monthLabel = new Date(
        selectedYear,
        selectedMonthNumber - 1,
        1
    ).toLocaleString('en-AU', {
        month: 'long',
        year: 'numeric'
    })

    return (
        <main className="analytics-page">

            <header className="analytics-header">
                <div>
                    <h1>Analytics</h1>
                    <p>Understand your spending habits.</p>
                </div>

                <input
                    type="month"
                    value={selectedMonth}
                    onChange={(event) => setSelectedMonth(event.target.value)}
                    className="analytics-month-picker"
                />
            </header>

            {/* Summary cards */}

            <section className="analytics-summary">

                <div className="analytics-card">
                    <span>Total spent</span>
                    <h2>
                        {profile.userCurrency} {totalSpent.toLocaleString('en-AU', {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2
                        })}
                    </h2>
                    <p>During {monthLabel}</p>
                </div>

                <div className="analytics-card">
                    <span>Daily average</span>
                    <h2>
                        {profile.userCurrency} {dailyAverage.toFixed(2)}
                    </h2>
                    <p>Average per day</p>
                </div>

                <div className="analytics-card">
                    <span>Highest expense</span>
                    <h2>
                        {profile.userCurrency} {highestExpense
                            ? highestExpense.amount.toLocaleString('en-AU')
                            : '0.00'}
                    </h2>
                    <p>
                        {highestExpense
                            ? highestExpense.description || highestExpense.category
                            : 'No expenses recorded'}
                    </p>
                </div>

            </section>

            {/* Spending by category */}

            <section className="analytics-section">
                <div className="analytics-section-heading">
                    <div>
                        <h2>Spending by category</h2>
                        <p>See where your money goes.</p>
                    </div>
                </div>

                {categoryPercentages.length > 0 ? (
                    <div className="category-spending">

                        {categoryPercentages.map((item) => (
                            <div className="category-item" key={item.category}>

                                <div className="category-item-header">
                                    <span>{item.category}</span>

                                    <strong>
                                        {profile.userCurrency} {item.amount.toLocaleString('en-AU')}
                                    </strong>
                                </div>

                                <div className="category-progress">
                                    <div
                                        className="category-progress-fill"
                                        style={{
                                            width: `${item.percentage}%`
                                        }}
                                    />
                                </div>

                                <small>
                                    {item.percentage.toFixed(1)}% of total spending
                                </small>

                            </div>
                        ))}

                    </div>
                ) : (
                    <p className="analytics-empty">
                        No spending recorded for this month.
                    </p>
                )}
            </section>

            {/* Monthly spending trends */}

            <section className="analytics-section">
                <div className="analytics-section-heading">
                    <div>
                        <h2>Monthly spending trends</h2>
                        <p>Compare spending over the last six months.</p>
                    </div>
                </div>

                <div className="monthly-chart">

                    {monthlyTrends.map((item) => (
                        <div className="monthly-chart-column" key={item.month}>

                            <span className="monthly-chart-value">
                                {item.amount.toLocaleString('en-AU')}
                            </span>

                            <div className="monthly-chart-bar-container">
                                <div
                                    className="monthly-chart-bar"
                                    style={{
                                        height: `${(item.amount / maximumMonthlySpend) * 100}%`
                                    }}
                                />
                            </div>

                            <span className="monthly-chart-label">
                                {item.month}
                            </span>

                        </div>
                    ))}

                </div>
            </section>

            {/* Spending insights */}

            <section className="analytics-section">
                <div className="analytics-section-heading">
                    <div>
                        <h2>Spending insights</h2>
                        <p>A quick look at your spending behaviour.</p>
                    </div>
                </div>

                <div className="analytics-insight-card">

                    {highestCategory ? (
                        <>
                            <div className="analytics-insight-icon">✦</div>

                            <div>
                                <h3>Your biggest spending category</h3>

                                <p>
                                    You spent the most on <strong>{highestCategory.category}</strong>,
                                    accounting for {highestCategory.percentage.toFixed(1)}%
                                    of your spending during {monthLabel}.
                                </p>
                            </div>
                        </>
                    ) : (
                        <p>No insights available yet. Add some expenses to get started.</p>
                    )}

                </div>
            </section>

        </main>
    )
}

export default Analytics
