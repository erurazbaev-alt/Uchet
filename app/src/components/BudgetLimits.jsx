import { useRef, useState } from 'react'
import { formatMoney } from '../lib/expenses'
import BudgetCategoryCard from './BudgetCategoryCard'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Label } from './ui/label'

const fields = [
  { id: 'budget-food-limit', category: 'Еда' },
  { id: 'budget-home-limit', category: 'Дом' },
  { id: 'budget-transport-limit', category: 'Транспорт' },
  { id: 'budget-other-limit', category: 'Другое' },
]

// Редактирует лимиты и показывает сохранённый бюджет выбранного месяца.
export default function BudgetLimits({ limits, totals, onSave }) {
  const [draft, setDraft] = useState({})
  const [error, setError] = useState(null)
  const [isSaving, setIsSaving] = useState(false)
  const pending = useRef(false)
  const amounts = Object.values(limits)
  const totalLimit = amounts.reduce((sum, limit) => sum + BigInt(limit), 0n)

  // Сохраняет ввод для одной категории и убирает её подсказку.
  function changeLimit(category, id, value) {
    setDraft((current) => ({ ...current, [category]: value }))
    if (error && (!error.field || error.field === id)) setError(null)
  }

  // Проверяет изменённые поля и сохраняет их вместе.
  async function handleSubmit(event) {
    event.preventDefault()
    if (pending.current) return

    const changes = {}
    for (const { id, category } of fields) {
      if (!Object.hasOwn(draft, category)) continue
      const raw = draft[category].trim()
      const value = Number(raw)
      if (raw !== '' && (!/^\d+$/.test(raw) || Number.isNaN(value) || !Number.isSafeInteger(value))) {
        setError({ field: id, message: 'Введите целый лимит от нуля' })
        event.currentTarget.elements.namedItem(id)?.focus()
        return
      }
      changes[category] = raw === '' ? null : value
    }
    if (!Object.keys(changes).length) return

    pending.current = true
    setIsSaving(true)
    try {
      if (await onSave(changes)) {
        setDraft({})
        setError(null)
      } else {
        setError({ message: 'Не удалось сохранить лимиты' })
      }
    } finally {
      pending.current = false
      setIsSaving(false)
    }
  }

  return (
    <>
      <form noValidate onSubmit={handleSubmit} aria-busy={isSaving} className="mt-6">
        <fieldset disabled={isSaving} className="grid min-w-0 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {fields.map(({ id, category }) => (
            <div className="grid min-w-0 content-start gap-2" key={id}>
              <Label htmlFor={id}>{category}</Label>
              <Input
                id={id}
                name={id}
                type="text"
                inputMode="numeric"
                placeholder="Без лимита"
                className="h-11 min-w-0 rounded-sm border-outline bg-background px-4"
                value={draft[category] ?? String(limits[category] ?? '')}
                onChange={(event) => changeLimit(category, id, event.target.value)}
                aria-invalid={error?.field === id}
                aria-describedby={error?.field === id ? id + '-error' : undefined}
              />
              {error?.field === id && <p className="text-sm text-destructive" role="alert" id={id + '-error'}>{error.message}</p>}
            </div>
          ))}
          {error && !error.field && <p className="text-sm text-destructive sm:col-span-2 lg:col-span-4" role="alert">{error.message}</p>}
          <Button type="submit" className="h-11 rounded-xl px-4 font-bold sm:col-span-2 lg:col-span-4">Сохранить лимиты</Button>
        </fieldset>
      </form>

      <div className="mt-6 grid min-w-0 gap-2 sm:grid-cols-2">
        {fields.map(({ category }) => (
          <BudgetCategoryCard key={category} category={category} spent={totals.byCategory[category]} limit={limits[category]} />
        ))}
      </div>
      <div className="mt-4 grid gap-2 border-t pt-4 text-sm sm:grid-cols-2">
        <p className="wrap-anywhere">Общий лимит <strong id="budget-total-limit">{amounts.length ? formatMoney(totalLimit) : 'Без лимитов'}</strong></p>
        <p className="wrap-anywhere">Расходы <strong id="budget-total-spent">{formatMoney(totals.total)}</strong></p>
      </div>
    </>
  )
}
