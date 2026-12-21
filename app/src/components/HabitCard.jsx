import { Trash2 } from 'lucide-react'
import { Button } from './ui/button'
import { Card } from './ui/card'

// Показывает недельный прогресс и доступные действия с привычкой.
export default function HabitCard({ habit, today, isSaving, onToggle, onDelete }) {
  const count = habit.markedDates.length
  const markedToday = habit.markedDates.includes(today)
  const isComplete = count >= habit.goal

  return (
    <li className="min-w-0">
      <Card className="grid min-w-0 items-center gap-4 rounded-lg p-4 ring-0 sm:grid-cols-[minmax(0,1fr)_auto]">
        <div className="min-w-0">
          <div className="flex min-w-0 items-start justify-between gap-4">
            <h3 className="min-w-0 text-base font-bold wrap-anywhere">{habit.name}</h3>
            <strong className="shrink-0">{count} из {habit.goal}</strong>
          </div>
          <p className={'mt-2 text-sm ' + (isComplete ? 'font-bold text-tertiary' : 'text-muted-foreground')}>
            {isComplete ? 'Цель выполнена' : 'Цель ещё не выполнена'}
          </p>
        </div>
        <div className="flex min-w-0 gap-2">
          <Button
            type="button" disabled={isSaving} aria-pressed={markedToday}
            className="h-11 flex-1 rounded-xl bg-tertiary px-4 font-bold text-on-tertiary hover:bg-tertiary/90 focus-visible:ring-tertiary aria-pressed:bg-tertiary-container aria-pressed:text-on-tertiary-container"
            onClick={() => onToggle(habit.id)}
          >
            {markedToday ? 'Отменить сегодня' : 'Отметить'}
          </Button>
          <Button
            type="button" size="icon" variant="ghost" className="size-11" disabled={isSaving}
            aria-label={'Удалить привычку «' + habit.name + '»'}
            onClick={() => onDelete(habit.id)}
          >
            <Trash2 aria-hidden="true" />
          </Button>
        </div>
      </Card>
    </li>
  )
}
