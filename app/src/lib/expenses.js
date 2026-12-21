export const categories = ['Еда', 'Транспорт', 'Дом', 'Другое']
export const otherCategory = 'Другое'
export const debtCategory = 'Выбытие (дал в долг)'

const moneyFormat = new Intl.NumberFormat('ru-RU', { signDisplay: 'never' })
const dateFormat = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
})

// Возвращает календарную дату по местному времени.
export function toLocalDate(date) {
  const offset = date.getTimezoneOffset() * 60_000
  return new Date(date.getTime() - offset).toISOString().slice(0, 10)
}

// Проверяет формат и существование календарной даты.
export function isExpenseDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value) || value.startsWith('0000')) {
    return false
  }
  const date = new Date(value + 'T00:00:00Z')
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value
}

// Форматирует целые тенге с разделителями тысяч и знаком минуса.
export function formatMoney(amount) {
  const sign = amount < 0 ? '−' : ''
  return sign + moneyFormat.format(amount) + ' ₸'
}

// Показывает дату записи без сдвига часового пояса.
export function formatExpenseDate(date) {
  return dateFormat.format(new Date(date + 'T00:00:00Z'))
}

// Возвращает сумму со знаком для списка записей.
export function getSignedAmount(expense) {
  return expense.entryType === 'debt' ? -expense.amount : expense.amount
}

// Определяет группу для итогов, в том числе для старых записей.
export function getCategoryGroup(expense) {
  if (expense.entryType === 'debt') return otherCategory
  if (categories.includes(expense.categoryGroup)) return expense.categoryGroup
  return categories.includes(expense.category) ? expense.category : otherCategory
}

// Считает расход и суммы категорий за указанный месяц.
export function getMonthlyTotals(expenses, month) {
  const byCategory = Object.fromEntries(categories.map((category) => [category, 0]))
  let total = 0

  for (const expense of expenses) {
    if (!expense.date.startsWith(month + '-')) continue
    total += expense.amount
    byCategory[getCategoryGroup(expense)] += expense.amount
  }

  return { total, byCategory }
}

// Сортирует по дате и времени добавления без изменения исходного списка.
export function sortExpenses(expenses) {
  return [...expenses].reverse().sort((first, second) => (
    second.date.localeCompare(first.date) || second.createdAt - first.createdAt
  ))
}
