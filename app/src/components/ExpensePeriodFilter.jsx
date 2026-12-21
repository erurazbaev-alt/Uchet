import { useEffect, useRef } from 'react'
import { expensePeriods } from '../lib/expensePeriods'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Label } from './ui/label'

const dateFields = [
  { name: 'from', label: 'С' },
  { name: 'to', label: 'По' },
]

// Показывает готовые периоды и поля для произвольного диапазона.
export default function ExpensePeriodFilter({ period, error, onChange }) {
  const isCustom = period.type === 'custom'
  const fromInput = useRef(null)

  // Переводит фокус на начальную дату при выборе произвольного периода.
  useEffect(() => {
    if (isCustom) fromInput.current?.focus()
  }, [isCustom])

  return (
    <div className="mt-6 grid gap-4 border-b pb-6" role="group" aria-labelledby="expense-period-title">
      <h3 id="expense-period-title" className="text-sm font-bold text-muted-foreground">Период</h3>
      <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
        {expensePeriods.map(({ type, label }) => (
          <Button
            key={type}
            type="button"
            variant="outline"
            className="h-11 rounded-xl border-outline px-4 aria-pressed:border-primary aria-pressed:bg-primary-container aria-pressed:font-bold aria-pressed:text-on-primary-container"
            aria-pressed={period.type === type}
            onClick={() => onChange({ ...period, type })}
          >
            {label}
          </Button>
        ))}
      </div>
      {isCustom && (
        <div className="grid min-w-0 gap-4 rounded-lg bg-card p-4 sm:grid-cols-2">
          {dateFields.map(({ name, label }) => (
            <div key={name} className="grid min-w-0 gap-2">
              <Label htmlFor={'period-' + name}>{label}</Label>
              <Input
                ref={name === 'from' ? fromInput : undefined}
                id={'period-' + name}
                type="date"
                className="h-11 min-w-0 rounded-sm border-outline bg-background px-4"
                value={period[name]}
                onChange={(event) => onChange({ ...period, [name]: event.target.value })}
                aria-invalid={Boolean(error && (!period[name] || (period.from && period.to)))}
                aria-describedby={error ? 'expense-period-error' : undefined}
              />
            </div>
          ))}
          {error && <p id="expense-period-error" className="text-sm text-destructive sm:col-span-2" role="alert">{error}</p>}
        </div>
      )}
    </div>
  )
}
