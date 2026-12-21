import { formatMoney } from '../lib/expenses'

// Показывает одну категорию среди самых затратных за месяц.
export default function MonthlyReportCategory({ category, amount }) {
  return (
    <li className="min-w-0 marker:font-bold">
      <div className="flex min-w-0 flex-col gap-1 sm:flex-row sm:justify-between sm:gap-4">
        <span className="min-w-0 wrap-anywhere">{category}</span>
        <strong className="min-w-0 wrap-anywhere sm:text-right">{formatMoney(amount)}</strong>
      </div>
    </li>
  )
}
