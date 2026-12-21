import { useState } from 'react'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Label } from './ui/label'

const emptyDraft = { name: '', goal: '' }
const fieldClass = 'h-11 min-w-0 rounded-sm border-outline bg-background px-4'

// Проверяет название и недельную цель новой привычки.
export default function HabitForm({ isSaving, onAdd }) {
  const [draft, setDraft] = useState(emptyDraft)
  const [error, setError] = useState(null)
  const nameError = error?.field === 'name' ? error.message : ''
  const goalError = error?.field === 'goal' ? error.message : ''

  // Сохраняет ввод и убирает подсказку исправляемого поля.
  function handleChange(event) {
    const { name, value } = event.target
    setDraft((current) => ({ ...current, [name]: value }))
    if (error?.field === name) setError(null)
  }

  // Показывает подсказку и ставит фокус на ошибочное поле.
  function showError(form, field, message) {
    setError({ field, message })
    form.elements.namedItem(field)?.focus()
  }

  // Передаёт привычку на сохранение и очищает успешно отправленный ввод.
  async function handleSubmit(event) {
    event.preventDefault()
    if (isSaving) return

    const form = event.currentTarget
    const name = draft.name.trim()
    const rawGoal = draft.goal.trim()
    const goal = Number(rawGoal)
    if (!name) {
      showError(form, 'name', 'Введите название привычки')
      return
    }
    if (name.length > 40) {
      showError(form, 'name', 'Не больше 40 символов')
      return
    }
    if (!/^\d+$/.test(rawGoal) || Number.isNaN(goal) || goal < 1 || goal > 7) {
      showError(form, 'goal', 'Введите цель от 1 до 7')
      return
    }

    if (await onAdd(name, goal)) {
      setDraft((current) => current === draft ? emptyDraft : current)
      setError(null)
      form.elements.namedItem('name')?.focus()
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="mt-6 grid min-w-0 gap-4 rounded-xl bg-card p-4 shadow-level-1 sm:grid-cols-2 sm:p-6">
      <div className="grid min-w-0 content-start gap-2">
        <Label htmlFor="habit-name">Название привычки</Label>
        <Input
          id="habit-name" name="name" type="text" required placeholder="Например, прогулка"
          className={fieldClass} value={draft.name} onChange={handleChange}
          aria-invalid={Boolean(nameError)} aria-describedby={nameError ? 'habit-name-error' : undefined}
        />
        {nameError && <p id="habit-name-error" className="text-sm text-destructive" role="alert">{nameError}</p>}
      </div>
      <div className="grid min-w-0 content-start gap-2">
        <Label htmlFor="habit-goal">Цель на неделю</Label>
        <div className="relative min-w-0">
          <Input
            id="habit-goal" name="goal" type="text" inputMode="numeric" required placeholder="1–7"
            className={fieldClass + ' pr-12'} value={draft.goal} onChange={handleChange}
            aria-invalid={Boolean(goalError)} aria-describedby={goalError ? 'habit-goal-error' : undefined}
          />
          <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-muted-foreground" aria-hidden="true">раз</span>
        </div>
        {goalError && <p id="habit-goal-error" className="text-sm text-destructive" role="alert">{goalError}</p>}
      </div>
      <Button
        type="submit" disabled={isSaving}
        className="h-11 rounded-xl bg-tertiary px-4 font-bold text-on-tertiary hover:bg-tertiary/90 focus-visible:ring-tertiary sm:col-span-2"
      >
        Добавить привычку
      </Button>
    </form>
  )
}
