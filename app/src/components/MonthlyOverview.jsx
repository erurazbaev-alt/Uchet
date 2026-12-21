import { useState } from 'react'
import { isBudgetMonth, loadBudgetMonth, rememberBudgetMonth } from '../lib/budgetStorage'
import { getMonthlyTotals } from '../lib/expenses'
import { getMonthlyReport } from '../lib/monthlyReport'
import BudgetSection from './BudgetSection'
import MonthlyReport from './MonthlyReport'

// Показывает бюджет и отчёт за один выбранный месяц.
export default function MonthlyOverview({ expenses, currentMonth }) {
  const [selectedMonth, setSelectedMonth] = useState(loadBudgetMonth)
  const month = selectedMonth || currentMonth
  const totals = getMonthlyTotals(expenses, month)
  const report = getMonthlyReport(expenses, month)

  // Меняет месяц в обоих блоках и запоминает выбор.
  function changeMonth(value) {
    const next = value || currentMonth
    if (!isBudgetMonth(next)) return
    setSelectedMonth(next)
    rememberBudgetMonth(next)
  }

  return (
    <>
      <BudgetSection month={month} totals={totals} onMonthChange={changeMonth} />
      <MonthlyReport month={month} report={report} onMonthChange={changeMonth} />
    </>
  )
}
