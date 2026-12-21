import { formatReportDate } from '../lib/expenseReports'
import { formatMoney, getSignedAmount } from '../lib/expenses'

// Показывает одну запись в печатном отчёте.
export default function ExpenseReportRow({ expense }) {
  return (
    <tr className="break-inside-avoid">
      <td>{formatReportDate(expense.date)}</td>
      <td>{expense.category}</td>
      <td className="whitespace-pre-wrap">{expense.comment || '—'}</td>
      <td className="text-right">{formatMoney(getSignedAmount(expense))}</td>
    </tr>
  )
}
