import { debtCategory, formatMoney } from './expenses.js'

const monthFormat = new Intl.DateTimeFormat('ru-RU', { month: 'long', year: 'numeric', timeZone: 'UTC' })

// Выбирает фразу сравнения с предыдущим месяцем.
function compareMonths(total, previousTotal) {
  if (previousTotal === 0) return 'В прошлом месяце трат не было'
  if (total === previousTotal) return 'Без изменений к прошлому месяцу'
  const direction = total > previousTotal ? 'больше' : 'меньше'
  return 'На ' + formatMoney(Math.abs(total - previousTotal)) + ' ' + direction + ' прошлого месяца'
}

// Считает отчёт за календарный месяц только по обычным тратам.
export function getMonthlyReport(expenses, month) {
  const monthDate = new Date(month + '-01T00:00:00Z')
  const label = monthFormat.format(monthDate)
  monthDate.setUTCMonth(monthDate.getUTCMonth() - 1)
  const previousMonth = monthDate.toISOString().slice(0, 7)
  const byCategory = new Map()
  let total = 0
  let previousTotal = 0

  for (const expense of expenses) {
    if (expense.entryType === 'debt' || expense.category === debtCategory) continue
    const expenseMonth = expense.date.slice(0, 7)
    if (expenseMonth === month) {
      total += expense.amount
      byCategory.set(expense.category, (byCategory.get(expense.category) ?? 0) + expense.amount)
    } else if (expenseMonth === previousMonth) {
      previousTotal += expense.amount
    }
  }

  const topCategories = [...byCategory]
    .sort(([firstCategory, firstAmount], [secondCategory, secondAmount]) => (
      secondAmount - firstAmount || firstCategory.localeCompare(secondCategory, 'ru')
    ))
    .slice(0, 3)

  return { label, total, topCategories, comparison: compareMonths(total, previousTotal) }
}

// Собирает текст отчёта для буфера обмена.
export function formatMonthlyReport(report) {
  const categories = report.topCategories.length
    ? report.topCategories.map(([category, amount], index) => (index + 1) + '. ' + category + ' — ' + formatMoney(amount)).join('\n')
    : 'Трат по категориям нет'

  return [
    'Отчёт за ' + report.label,
    'Итог: ' + formatMoney(report.total),
    'Самые затратные категории:',
    categories,
    report.comparison,
  ].join('\n')
}

// Копирует отчёт, поддерживая браузеры без современного буфера обмена.
export async function copyMonthlyReport(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text)
    return
  }

  const active = document.activeElement
  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.readOnly = true
  textarea.className = 'fixed top-0 left-0 opacity-0'
  document.body.append(textarea)
  try {
    textarea.select()
    if (!document.execCommand('copy')) throw new Error('Clipboard unavailable')
  } finally {
    textarea.remove()
    active?.focus()
  }
}
