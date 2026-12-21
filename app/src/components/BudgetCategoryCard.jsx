import { formatMoney } from '../lib/expenses'
import { Card } from './ui/card'

// Показывает расход, остаток и использование лимита одной категории.
export default function BudgetCategoryCard({ category, spent, limit }) {
  const hasLimit = limit !== undefined
  const exceeded = hasLimit && spent > limit
  const percentage = limit > 0
    ? (BigInt(spent) * 100n + BigInt(limit) / 2n) / BigInt(limit)
    : null

  return (
    <Card className={'min-w-0 gap-2 rounded-lg border p-4 ring-0 '
      + (exceeded ? 'border-destructive bg-primary-container text-on-primary-container' : 'border-outline bg-background text-foreground')}>
      <h4 className="text-base font-bold">{category}</h4>
      <p className="wrap-anywhere">Расходы <strong>{formatMoney(spent)}</strong></p>
      {hasLimit ? (
        <>
          <p className="wrap-anywhere">Лимит <strong>{formatMoney(limit)}</strong></p>
          <p className="wrap-anywhere">Остаток <strong>{formatMoney(Math.max(0, limit - spent))}</strong></p>
          {limit > 0 && (
            <>
              <progress
                className="h-2 w-full accent-primary"
                aria-label={'Использовано по категории «' + category + '»'}
                max={limit}
                value={Math.min(spent, limit)}
              />
              <p className="wrap-anywhere">Израсходовано {percentage.toLocaleString('ru-RU')}%</p>
            </>
          )}
          {exceeded && <p className="font-bold wrap-anywhere">Превышение {formatMoney(spent - limit)}</p>}
        </>
      ) : (
        <p className="text-muted-foreground">Лимит не установлен</p>
      )}
    </Card>
  )
}
