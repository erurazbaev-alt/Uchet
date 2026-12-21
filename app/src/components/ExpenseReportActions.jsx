import { useState } from 'react'
import { downloadExpenseCsv } from '../lib/expenseReports'
import { Button } from './ui/button'

const emptyMessage = 'Нет трат для отчёта'

// Запускает выгрузку CSV или нативную печать выбранных записей.
export default function ExpenseReportActions({ report, expenses, total }) {
  const [message, setMessage] = useState('')

  // Проверяет, что в отчёте есть записи, и запускает выбранное действие.
  function runReport(action, errorMessage) {
    if (!expenses.length) {
      setMessage(emptyMessage)
      return
    }

    try {
      action()
      setMessage('')
    } catch {
      setMessage(errorMessage)
    }
  }

  // Открывает предпросмотр печати с именем файла выбранного периода.
  function printReport() {
    const title = document.title
    document.title = report.fileName
    try {
      window.print()
    } finally {
      document.title = title
    }
  }

  return (
    <div className="grid gap-2 border-b py-6 sm:grid-cols-2">
      <Button
        type="button"
        variant="outline"
        className="h-11 rounded-xl border-outline px-4 font-bold"
        onClick={() => runReport(() => downloadExpenseCsv(expenses, total, report.fileName), 'Не удалось скачать отчёт')}
      >
        Скачать Excel
      </Button>
      <Button
        type="button"
        variant="outline"
        className="h-11 rounded-xl border-outline px-4 font-bold"
        onClick={() => runReport(printReport, 'Не удалось открыть печать')}
      >
        Сохранить PDF
      </Button>
      <p className="text-sm text-destructive empty:hidden sm:col-span-2" role="status">
        {message}
      </p>
    </div>
  )
}
