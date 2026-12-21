import { isExpenseDate } from './expenses.js'

export const habitStorageKey = 'uchet-habits'
const storageHint = 'Проверьте настройки браузера'

// Находит понедельник и воскресенье по местной календарной дате.
export function getHabitWeek(today) {
  const monday = new Date(today + 'T00:00:00Z')
  monday.setUTCDate(monday.getUTCDate() - (monday.getUTCDay() + 6) % 7)
  const start = monday.toISOString().slice(0, 10)
  monday.setUTCDate(monday.getUTCDate() + 6)
  return [start, monday.toISOString().slice(0, 10)]
}

// Проверяет поля сохранённой привычки.
function isStoredHabit(habit) {
  return habit && typeof habit === 'object'
    && typeof habit.id === 'string' && habit.id !== ''
    && typeof habit.name === 'string' && habit.name.trim() !== '' && habit.name.trim().length <= 40
    && Number.isInteger(habit.goal) && habit.goal >= 1 && habit.goal <= 7
    && Array.isArray(habit.markedDates)
}

// Оставляет корректные привычки и уникальные даты текущей недели.
function readHabits(today) {
  const raw = localStorage.getItem(habitStorageKey)
  let saved
  try {
    saved = JSON.parse(raw)
  } catch {
    return { habits: [], changed: false }
  }
  if (!Array.isArray(saved)) return { habits: [], changed: false }

  const [start, end] = getHabitWeek(today)
  const ids = new Set()
  const habits = []
  for (const habit of saved) {
    if (!isStoredHabit(habit) || ids.has(habit.id)) continue
    ids.add(habit.id)
    const markedDates = [...new Set(habit.markedDates.filter((date) => isExpenseDate(date) && date >= start && date <= end))]
    habits.push({ ...habit, name: habit.name.trim(), markedDates })
  }
  return { habits, changed: JSON.stringify(habits) !== JSON.stringify(saved) }
}

// Загружает или меняет привычки и записывает только данные текущей недели.
export async function syncHabits(today, change) {
  // Читает и записывает привычки в одной операции.
  function commit() {
    const { habits, changed } = readHabits(today)
    if (!change && !changed) return { habits, warning: '' }

    const nextHabits = change ? change(habits) : habits
    try {
      localStorage.setItem(habitStorageKey, JSON.stringify(nextHabits))
      return { habits: nextHabits, warning: '' }
    } catch {
      const message = change ? 'Не удалось сохранить изменения' : 'Не удалось очистить старые отметки'
      return { habits, warning: message + '. ' + storageHint }
    }
  }

  try {
    if (navigator.locks) return await navigator.locks.request(habitStorageKey, commit)
    return commit()
  } catch {
    return { warning: 'Не удалось открыть привычки. ' + storageHint }
  }
}
