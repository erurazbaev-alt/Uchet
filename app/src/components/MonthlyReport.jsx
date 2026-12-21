import { useState } from 'react'
import { formatMoney } from '../lib/expenses'
import { copyMonthlyReport, formatMonthlyReport } from '../lib/monthlyReport'
import MonthField from './MonthField'
import MonthlyReportCategory from './MonthlyReportCategory'
import { Button } from './ui/button'

// Показывает месячный отчёт и кнопку копирования текста.
export default function MonthlyReport({ month, report, onMonthChange }) {
  const [copyResult, setCopyResult] = useState(null)
  const [isCopying, setIsCopying] = useState(false)
  const text = formatMonthlyReport(report)
  const message = copyResult?.text === text ? copyResult : null

  // Передаёт текущий текст в буфер и показывает результат копирования.
  async function handleCopy() {
    setIsCopying(true)
    try {
      await copyMonthlyReport(text)
      setCopyResult({ text, message: 'Скопировано' })
    } catch {
      setCopyResult({ text, message: 'Не удалось скопировать', failed: true })
    } finally {
      setIsCopying(false)
    }
  }

  return (
    <section aria-labelledby="monthly-report-title" className="mt-6 grid min-w-0 gap-4 rounded-xl bg-card p-4 shadow-level-1 sm:p-6">
      <div className="flex min-w-0 flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="grid w-full min-w-0 gap-4 sm:w-auto">
          <h3 id="monthly-report-title" className="text-title font-bold">Отчёт за месяц</h3>
          <MonthField id="monthly-report-month" month={month} onChange={onMonthChange} />
        </div>
        <strong id="monthly-report-total" className="min-w-0 text-title wrap-anywhere sm:text-right">{formatMoney(report.total)}</strong>
      </div>

      <div className="min-w-0">
        <h4 className="text-sm font-bold">Самые затратные категории</h4>
        {report.topCategories.length ? (
          <ol id="monthly-report-categories" className="mt-2 grid list-decimal gap-2 pl-6 text-sm">
            {report.topCategories.map(([category, amount]) => (
              <MonthlyReportCategory key={category} category={category} amount={amount} />
            ))}
          </ol>
        ) : (
          <p className="mt-2 text-sm text-muted-foreground">В выбранном месяце трат нет</p>
        )}
      </div>

      <p id="monthly-report-comparison" className="border-t pt-4 font-bold wrap-anywhere">{report.comparison}</p>
      <div className="flex flex-col items-start gap-2 sm:flex-row sm:flex-wrap sm:items-center">
        <Button
          id="copy-monthly-report"
          type="button"
          className="h-11 w-full rounded-xl px-4 font-bold sm:w-auto"
          disabled={isCopying}
          onClick={handleCopy}
        >
          Скопировать отчёт
        </Button>
        <p
          id="monthly-report-message"
          className={message?.failed ? 'text-sm text-destructive' : 'text-sm text-muted-foreground'}
          role="status"
        >
          {message?.message}
        </p>
      </div>
    </section>
  )
}
