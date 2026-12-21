import ExpenseReportRow from './ExpenseReportRow'
import { formatMoney } from '../lib/expenses'

// Размечает отдельный вид отчёта для печати и сохранения в PDF.
export default function PrintableExpenseReport({ report, expenses, total }) {
  return (
    <section className="hidden text-foreground print:block" aria-labelledby="expense-report-title">
      <h1 id="expense-report-title" className="text-title font-bold">{report.title}</h1>
      <p className="mt-2 text-sm text-muted-foreground">Дата создания {report.date}</p>
      <table className="mt-6 w-full table-fixed border-collapse text-sm wrap-anywhere [&_td]:border [&_td]:p-2 [&_td]:align-top [&_th]:border [&_th]:p-2">
        <thead className="bg-muted text-left">
          <tr>
            <th scope="col" className="w-[18%]">Дата</th>
            <th scope="col" className="w-1/4">Категория</th>
            <th scope="col">Комментарий</th>
            <th scope="col" className="w-1/5 text-right">Сумма</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((expense) => <ExpenseReportRow key={expense.id} expense={expense} />)}
        </tbody>
        <tfoot className="table-row-group font-bold">
          <tr className="break-inside-avoid">
            <th scope="row" colSpan={3} className="text-right">ИТОГ</th>
            <td className="text-right">{formatMoney(total)}</td>
          </tr>
        </tfoot>
      </table>
    </section>
  )
}
