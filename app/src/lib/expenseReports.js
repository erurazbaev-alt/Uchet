import { expensePeriods } from './expensePeriods.js'
import { getSignedAmount } from './expenses.js'

const reportDateFormat = new Intl.DateTimeFormat('ru-RU', { timeZone: 'UTC' })

// Форматирует календарную дату для печатного отчёта.
export function formatReportDate(date) {
  return reportDateFormat.format(new Date(date + 'T00:00:00Z'))
}

// Собирает заголовок и имя файла для выбранного периода.
export function getExpenseReportInfo(period, today) {
  const isCustom = period.type === 'custom'
  const periodName = isCustom ? period.from + '_' + period.to : period.type
  const label = isCustom
    ? 'с ' + formatReportDate(period.from) + ' по ' + formatReportDate(period.to)
    : expensePeriods.find(({ type }) => type === period.type).reportLabel

  return {
    title: 'Отчёт о тратах — ' + label,
    fileName: 'otchet-rashody_' + periodName + '_' + today,
    date: formatReportDate(today),
  }
}

// Защищает текстовые поля от распознавания формул в Excel.
function protectSpreadsheetText(text) {
  return /^[=+\-@]/.test(text.trimStart()) ? "'" + text : text
}

// Экранирует кавычки и берёт значение CSV в кавычки.
function toCsvCell(value) {
  return '"' + String(value).replaceAll('"', '""') + '"'
}

// Формирует CSV для Excel с итогом выбранного периода.
export function createExpenseCsv(expenses, total) {
  const rows = [
    ['Дата', 'Категория', 'Комментарий', 'Сумма, ₸'],
    ...expenses.map((expense) => [
      expense.date,
      protectSpreadsheetText(expense.category),
      protectSpreadsheetText(expense.comment),
      getSignedAmount(expense),
    ]),
    ['', '', 'ИТОГ', total],
  ]
  return '\uFEFFsep=;\r\n' + rows.map((row) => row.map(toCsvCell).join(';')).join('\r\n')
}

// Скачивает сформированный CSV в браузере.
export function downloadExpenseCsv(expenses, total, fileName) {
  const blob = new Blob([createExpenseCsv(expenses, total)], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = fileName + '.csv'
  document.body.append(link)
  try {
    link.click()
  } finally {
    link.remove()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
}
