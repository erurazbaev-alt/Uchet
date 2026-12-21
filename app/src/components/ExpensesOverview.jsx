import { useState } from 'react'
import CategoryTotal from './CategoryTotal'
import ExpensePeriodFilter from './ExpensePeriodFilter'
import ExpenseReportActions from './ExpenseReportActions'
import MonthlyOverview from './MonthlyOverview'
import PrintableExpenseReport from './PrintableExpenseReport'
import SpendCard from './SpendCard'
import { Button } from './ui/button'
import { categories, formatMoney, getSignedAmount, sortExpenses } from '../lib/expenses'
import { filterExpenses, validatePeriod } from '../lib/expensePeriods'
import { getExpenseReportInfo } from '../lib/expenseReports'

// Показывает список записей и отдельные итоги списка и текущего месяца.
export default function ExpensesOverview({ expenses, monthlyTotals, today, warning, onPeriodChange, onOpenEditor, onDelete }) {
  const [period, setPeriod] = useState({ type: 'all', from: '', to: '' })
  const periodError = validatePeriod(period)
  const activePeriod = periodError ? { type: 'all' } : period
  const visibleExpenses = sortExpenses(filterExpenses(expenses, activePeriod, today))
  const listTotal = visibleExpenses.reduce((sum, expense) => sum + getSignedAmount(expense), 0)
  const report = getExpenseReportInfo(activePeriod, today)

  // Применяет новый период с учётом местной даты.
  function changePeriod(next) {
    onPeriodChange()
    setPeriod(next)
  }

  return (
    <>
      <section className="print:hidden" aria-labelledby="expenses-title">
        <div className="flex flex-col items-start justify-between gap-4 border-b pb-6 sm:flex-row sm:items-end">
          <div className="grid w-full justify-items-start gap-4 sm:w-auto">
            <h2 id="expenses-title" className="text-title font-bold">Последние траты</h2>
            <Button
              id="add-expense" type="button"
              size="xl"
              className="w-full rounded-xl font-bold sm:w-auto"
              onClick={(event) => onOpenEditor(null, event.currentTarget)}
            >
              Добавить трату
            </Button>
          </div>
          <dl className="grid w-full min-w-0 grid-cols-1 gap-2 sm:w-auto sm:grid-cols-2 sm:gap-4">
            <div className="min-w-0 rounded-lg bg-primary-container p-4 text-on-primary-container">
              <dt className="mb-2 text-label font-bold">ИТОГ</dt>
              <dd className="text-2xl font-bold wrap-anywhere">{formatMoney(listTotal)}</dd>
            </div>
            <div className="min-w-0 p-4">
              <dt className="mb-2 text-label text-muted-foreground">За текущий месяц</dt>
              <dd className="text-2xl font-bold wrap-anywhere">{formatMoney(monthlyTotals.total)}</dd>
            </div>
          </dl>
        </div>

        <div
          aria-label="Итоги по категориям за текущий месяц"
          role="group"
          className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-4"
        >
          {categories.map((category) => (
            <CategoryTotal key={category} category={category} amount={formatMoney(monthlyTotals.byCategory[category])} />
          ))}
        </div>

        <MonthlyOverview expenses={expenses} currentMonth={today.slice(0, 7)} />
        {warning && <p className="mt-4 text-sm text-destructive" role="alert">{warning}</p>}
        <ExpensePeriodFilter period={period} error={periodError} onChange={changePeriod} />
        <ExpenseReportActions
          key={report.fileName + ':' + visibleExpenses.length}
          report={report}
          expenses={visibleExpenses}
          total={listTotal}
        />
        {visibleExpenses.length === 0 ? (
          <p className="border-b px-6 py-14 text-center text-lg font-bold">
            {expenses.length ? 'За этот период трат нет' : 'Трат пока нет'}
          </p>
        ) : (
          <ul className="mt-6 grid min-w-0 gap-2" aria-label="Список трат">
            {visibleExpenses.map((expense) => (
              <SpendCard key={expense.id} expense={expense} onEdit={onOpenEditor} onDelete={onDelete} />
            ))}
          </ul>
        )}
      </section>
      {visibleExpenses.length > 0 && (
        <PrintableExpenseReport report={report} expenses={visibleExpenses} total={listTotal} />
      )}
    </>
  )
}
