import { useEffect, useRef, useState } from 'react'
import { toLocalDate } from '../lib/expenses'
import { habitStorageKey, syncHabits } from '../lib/habitStorage'
import HabitCard from './HabitCard'
import HabitForm from './HabitForm'

// Показывает скрытый раздел недельных привычек и ведёт отметки в браузере.
export default function HabitsSection({ today, onDateChange }) {
  const [habits, setHabits] = useState([])
  const [warning, setWarning] = useState('')
  const [isSaving, setIsSaving] = useState(false)
  const pending = useRef(false)

  // Загружает данные для текущей недели и следит за другими вкладками.
  useEffect(() => {
    let active = true

    // Перечитывает привычки и очищает даты других недель.
    async function refresh() {
      const result = await syncHabits(today)
      if (!active) return
      if (result.habits) setHabits(result.habits)
      setWarning(result.warning)
    }

    // Подхватывает обновление списка в другой вкладке.
    function handleStorage(event) {
      if (event.key === habitStorageKey || event.key === null) refresh()
    }

    refresh()
    window.addEventListener('storage', handleStorage)
    return () => {
      active = false
      window.removeEventListener('storage', handleStorage)
    }
  }, [today])

  // Сохраняет действие для сегодняшней местной даты.
  async function changeHabits(change) {
    if (pending.current) return false
    pending.current = true
    setIsSaving(true)
    try {
      const date = toLocalDate(new Date())
      onDateChange()
      const result = await syncHabits(date, (current) => change(current, date))
      if (result.habits) setHabits(result.habits)
      setWarning(result.warning)
      return !result.warning
    } finally {
      pending.current = false
      setIsSaving(false)
    }
  }

  // Добавляет привычку с пустым списком отметок.
  function addHabit(name, goal) {
    const id = globalThis.crypto?.randomUUID?.() ?? (Date.now() + '-' + Math.random())
    return changeHabits((current) => [...current, { id, name, goal, markedDates: [] }])
  }

  // Добавляет сегодняшнюю дату или отменяет её.
  function toggleHabit(id) {
    return changeHabits((current, date) => current.map((habit) => {
      if (habit.id !== id) return habit
      const markedDates = habit.markedDates.includes(date)
        ? habit.markedDates.filter((mark) => mark !== date)
        : [...habit.markedDates, date]
      return { ...habit, markedDates }
    }))
  }

  // Удаляет выбранную привычку и её отметки.
  function deleteHabit(id) {
    return changeHabits((current) => current.filter((habit) => habit.id !== id))
  }

  return (
    <section id="habits-section" hidden className="mt-16 border-t-4 border-tertiary pt-8 print:hidden" aria-labelledby="habits-title">
      <h2 id="habits-title" className="text-title font-bold">Привычки</h2>
      <HabitForm isSaving={isSaving} onAdd={addHabit} />
      {warning && <p id="habit-storage-error" className="mt-4 text-sm text-destructive" role="alert">{warning}</p>}
      <div id="habit-list" className="mt-6" aria-live="polite">
        {habits.length ? (
          <ul className="grid min-w-0 gap-2">
            {habits.map((habit) => (
              <HabitCard key={habit.id} habit={habit} today={today} isSaving={isSaving} onToggle={toggleHabit} onDelete={deleteHabit} />
            ))}
          </ul>
        ) : (
          <p className="border-b px-4 py-8 text-center text-muted-foreground">Привычек пока нет. Добавьте первую цель на неделю.</p>
        )}
      </div>
    </section>
  )
}
