import { isExpenseDate } from './expenses.js'

export const expensePeriods = [
  { type: '1', label: 'День', reportLabel: 'за день' },
  { type: '7', label: 'Неделя', reportLabel: 'за неделю' },
  { type: '14', label: '14 дней', reportLabel: 'за 14 дней' },
  { type: 'month', label: 'Месяц', reportLabel: 'за текущий месяц' },
  { type: 'custom', label: 'С — По' },
  { type: 'all', label: 'Все', reportLabel: 'за всё время' },
]

// Проверяет обе даты произвольного периода и их порядок.
export function validatePeriod({ type, from, to }) {
  if (type !== 'custom') return ''
  if (!isExpenseDate(from) || !isExpenseDate(to)) return 'Выберите обе даты'
  if (from > to) return 'Дата «С» должна быть не позже даты «По»'
  return ''
}

// Отбирает записи за выбранные календарные дни включительно.
export function filterExpenses(expenses, period, today) {
  if (period.type === 'all') return expenses
  if (period.type === 'month') {
    const month = today.slice(0, 7) + '-'
    return expenses.filter((expense) => expense.date.startsWith(month))
  }
  if (period.type === 'custom') {
    return expenses.filter((expense) => expense.date >= period.from && expense.date <= period.to)
  }

  const start = new Date(today + 'T00:00:00Z')
  start.setUTCDate(start.getUTCDate() - Number(period.type) + 1)
  const from = start.toISOString().slice(0, 10)
  return expenses.filter((expense) => expense.date >= from && expense.date <= today)
}
