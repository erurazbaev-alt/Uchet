import { categories, isExpenseDate } from './expenses.js'

export const budgetStorageKey = 'uchet-budgets'
const budgetMonthKey = 'uchet-budget-month'

// Проверяет, что год и месяц образуют календарную дату.
export function isBudgetMonth(month) {
  return typeof month === 'string' && isExpenseDate(month + '-01')
}

// Читает сохранённые лимиты в формате корневой страницы.
function readBudgets() {
  const raw = localStorage.getItem(budgetStorageKey)
  let stored
  try {
    stored = JSON.parse(raw)
  } catch {
    return {}
  }
  if (!stored || typeof stored !== 'object' || Array.isArray(stored)) return {}

  return Object.fromEntries(Object.entries(stored)
    .filter(([month, limits]) => isBudgetMonth(month) && limits && typeof limits === 'object' && !Array.isArray(limits))
    .map(([month, limits]) => [month, Object.fromEntries(Object.entries(limits).filter(
      ([category, amount]) => categories.includes(category) && Number.isSafeInteger(amount) && amount >= 0,
    ))]))
}

// Загружает доступные лимиты при открытии приложения.
export function loadBudgets() {
  try {
    return readBudgets()
  } catch {
    return {}
  }
}

// Сохраняет изменения категорий одного месяца поверх актуальных данных.
export async function saveBudgetLimits(month, changes) {
  // Применяет изменения внутри одной операции записи.
  function commit() {
    const budgets = readBudgets()
    const limits = { ...budgets[month] }

    for (const [category, amount] of Object.entries(changes)) {
      if (amount === null) delete limits[category]
      else limits[category] = amount
    }

    if (Object.keys(limits).length) budgets[month] = limits
    else delete budgets[month]
    localStorage.setItem(budgetStorageKey, JSON.stringify(budgets))
    return budgets
  }

  try {
    if (navigator.locks) return await navigator.locks.request(budgetStorageKey, commit)
    return commit()
  } catch {
    return null
  }
}

// Возвращает сохранённый выбор месяца, если он доступен.
export function loadBudgetMonth() {
  try {
    const month = localStorage.getItem(budgetMonthKey)
    return isBudgetMonth(month) ? month : ''
  } catch {
    return ''
  }
}

// Запоминает выбранный месяц без блокировки переключения при ошибке.
export function rememberBudgetMonth(month) {
  try {
    localStorage.setItem(budgetMonthKey, month)
  } catch {
    // Выбор доступен до перезагрузки, даже если хранилище заблокировано.
  }
}
