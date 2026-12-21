import { Pencil, Trash2 } from 'lucide-react'
import { formatExpenseDate, formatMoney, getSignedAmount } from '../lib/expenses'
import { Badge } from './ui/badge'
import { Button } from './ui/button'
import { Card } from './ui/card'

// Показывает запись, её сумму и действия в списке.
export default function SpendCard({ expense, onEdit, onDelete }) {
  const { id, category, date, comment, entryType } = expense

  return (
    <li className="min-w-0">
      <Card className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-lg p-4 ring-0 sm:grid-cols-[minmax(0,1fr)_minmax(0,auto)_auto] sm:gap-4">
        <div className="col-span-2 min-w-0 sm:col-span-1">
          <h3 className="text-base font-bold wrap-anywhere">
            {entryType === 'debt' ? (
              <Badge variant="secondary" className="h-auto max-w-full bg-primary-container py-1 text-sm whitespace-normal text-on-primary-container">
                {category}
              </Badge>
            ) : category}
          </h3>
          <time dateTime={date} className="mt-2 block text-muted-foreground">{formatExpenseDate(date)}</time>
          {comment && <p className="mt-2 whitespace-pre-wrap wrap-anywhere text-muted-foreground">{comment}</p>}
        </div>
        <strong className="min-w-0 text-lg wrap-anywhere sm:text-right">{formatMoney(getSignedAmount(expense))}</strong>
        <div className="flex gap-2">
          <Button
            type="button" size="icon" variant="ghost" className="size-11"
            aria-label={'Изменить запись «' + category + '»'}
            onClick={(event) => onEdit(expense, event.currentTarget)}
          >
            <Pencil aria-hidden="true" />
          </Button>
          <Button
            type="button" size="icon" variant="ghost" className="size-11"
            aria-label={'Удалить запись «' + category + '»'}
            onClick={() => onDelete(id)}
          >
            <Trash2 aria-hidden="true" />
          </Button>
        </div>
      </Card>
    </li>
  )
}
