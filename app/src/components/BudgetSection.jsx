import { useEffect, useState } from 'react'
import { budgetStorageKey, loadBudgets, saveBudgetLimits } from '../lib/budgetStorage'
import BudgetLimits from './BudgetLimits'
import MonthField from './MonthField'

// Показывает бюджет выбранного месяца и синхронизирует сохранённые лимиты.
export default function BudgetSection({ month, totals, onMonthChange }) {
  const [budgets, setBudgets] = useState(loadBudgets)

  // Обновляет лимиты после изменений в другой вкладке.
  useEffect(() => {
    // Перечитывает лимиты при изменении их ключа или очистке хранилища.
    function handleStorage(event) {
      if (event.key === budgetStorageKey || event.key === null) setBudgets(loadBudgets())
    }

    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [])

  // Показывает новые лимиты только после успешной записи.
  async function saveLimits(changes) {
    const saved = await saveBudgetLimits(month, changes)
    if (!saved) return false
    setBudgets(saved)
    return true
  }

  return (
    <section aria-labelledby="budget-title" className="mt-6 min-w-0 rounded-xl bg-card p-4 shadow-level-1 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <h3 id="budget-title" className="text-title font-bold">Бюджет категорий</h3>
        <MonthField id="budget-month" month={month} onChange={onMonthChange} />
      </div>
      <BudgetLimits key={month} limits={budgets[month] ?? {}} totals={totals} onSave={saveLimits} />
    </section>
  )
}
