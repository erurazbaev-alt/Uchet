import { debtCategory, isExpenseDate } from './expenses.js'

export const expenseStorageKey = 'uchet-expenses'
const unreadableMessage = 'Не удалось прочитать сохранённые записи'

// Проверяет одну запись в формате корневой страницы.
function isStoredExpense(expense) {
  if (!expense || typeof expense !== 'object') return false
  if (typeof expense.id !== 'string' || expense.id === '') return false
  if (!Number.isSafeInteger(expense.amount) || expense.amount <= 0) return false
  if (typeof expense.category !== 'string' || !expense.category.trim() || expense.category.length > 40) return false
  if (typeof expense.comment !== 'string' || expense.comment.length > 120) return false
  if (!Number.isFinite(expense.createdAt) || !isExpenseDate(expense.date)) return false
  if (expense.entryType === 'debt') return expense.category === debtCategory
  if (expense.entryType === 'expense') return expense.category !== debtCategory
  return expense.entryType === undefined
}

// Читает записи, пропуская повреждённые строки и суммы за пределом точного итога.
function readExpenses() {
  const raw = localStorage.getItem(expenseStorageKey)
  if (raw === null) return { expenses: [], warning: '' }

  let saved
  try {
    saved = JSON.parse(raw)
  } catch {
    return { expenses: [], warning: unreadableMessage }
  }
  if (!Array.isArray(saved)) return { expenses: [], warning: unreadableMessage }

  const expenses = []
  const ids = new Set()
  let total = 0
  for (const expense of saved) {
    if (!isStoredExpense(expense) || ids.has(expense.id) || !Number.isSafeInteger(total + expense.amount)) {
      continue
    }
    expenses.push(expense)
    ids.add(expense.id)
    total += expense.amount
  }

  const warning = expenses.length === saved.length ? '' : 'Некоторые сохранённые записи не удалось прочитать'
  return { expenses, warning }
}

// Загружает записи при запуске и сообщает о недоступном хранилище.
export function loadExpenses() {
  try {
    return readExpenses()
  } catch {
    return { expenses: [], warning: unreadableMessage + '. Проверьте настройки браузера' }
  }
}

// Применяет изменение к свежим данным и сохраняет только точные суммы.
export async function updateExpenses(change) {
  // Читает и записывает данные внутри одной операции.
  function commit() {
    const next = change(readExpenses().expenses)
    if (!next) return { error: 'Запись уже удалена' }

    const total = next.reduce((sum, expense) => sum + expense.amount, 0)
    if (!Number.isSafeInteger(total)) return { error: 'Общая сумма слишком большая', field: 'amount' }

    localStorage.setItem(expenseStorageKey, JSON.stringify(next))
    return { expenses: next, warning: '' }
  }

  try {
    if (navigator.locks) return await navigator.locks.request(expenseStorageKey, commit)
    return commit()
  } catch {
    return { error: 'Не удалось сохранить записи. Проверьте настройки браузера' }
  }
}
