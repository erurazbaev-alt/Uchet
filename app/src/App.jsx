import { useEffect, useRef, useState } from 'react'
import Header from './components/Header'
import ExpensesOverview from './components/ExpensesOverview'
import ExpenseDialog from './components/ExpenseDialog'
import FeedbackSection from './components/FeedbackSection'
import HabitsSection from './components/HabitsSection'
import banknote from './assets/20000-tenge.png'
import { expenseStorageKey, loadExpenses, updateExpenses } from './lib/expenseStorage'
import { getMonthlyTotals, toLocalDate } from './lib/expenses'

// Добавляет к данным текущую дату по местному времени.
function withCurrentDate(records) {
  return { ...records, today: toLocalDate(new Date()) }
}

// Собирает главный экран учёта трат.
function App() {
  const [records, setRecords] = useState(() => withCurrentDate(loadExpenses()))
  const [editor, setEditor] = useState({ open: false, expense: null, version: 0 })
  const [deletionError, setDeletionError] = useState('')
  const editorTrigger = useRef(null)
  const monthlyTotals = getMonthlyTotals(records.expenses, records.today.slice(0, 7))

  // Подхватывает изменение записей в другой вкладке.
  useEffect(() => {
    // Перечитывает записи и текущую дату.
    function refreshRecords() {
      setRecords(withCurrentDate(loadExpenses()))
    }

    // Обновляет список после записи или очистки хранилища.
    function handleStorage(event) {
      if (event.key === expenseStorageKey || event.key === null) refreshRecords()
    }

    window.addEventListener('storage', handleStorage)
    window.addEventListener('focus', refreshRecords)
    return () => {
      window.removeEventListener('storage', handleStorage)
      window.removeEventListener('focus', refreshRecords)
    }
  }, [])

  // Запоминает кнопку открытия и создаёт новое состояние формы.
  function openEditor(expense, trigger) {
    editorTrigger.current = trigger
    setEditor((current) => ({ open: true, expense, version: current.version + 1 }))
  }

  // Закрывает диалог.
  function closeEditor() {
    setEditor((current) => ({ ...current, open: false }))
  }

  // Обновляет сегодняшнюю дату перед действием, зависящим от календаря.
  function refreshToday() {
    const today = toLocalDate(new Date())
    setRecords((current) => current.today === today ? current : { ...current, today })
  }

  // Возвращает фокус на кнопку, открывшую диалог.
  function restoreEditorFocus(event) {
    event.preventDefault()
    const trigger = editorTrigger.current
    if (trigger?.isConnected) trigger.focus()
    else document.getElementById('add-expense')?.focus()
  }

  // Добавляет запись или обновляет её с сохранением исходного времени добавления.
  async function saveExpense(expense, values) {
    const result = await updateExpenses((current) => {
      if (!expense) {
        const id = globalThis.crypto?.randomUUID?.() ?? (Date.now() + '-' + Math.random())
        return [...current, { ...values, id, createdAt: Date.now() }]
      }
      if (!current.some((item) => item.id === expense.id)) return null
      return current.map((item) => item.id === expense.id ? { ...item, ...values } : item)
    })

    if (result.error) return result
    setRecords(withCurrentDate(result))
    setDeletionError('')
  }

  // Убирает запись из списка после успешного сохранения.
  async function deleteExpense(id) {
    const result = await updateExpenses((current) => current.filter((expense) => expense.id !== id))
    if (result.error) {
      setDeletionError(result.error)
      return
    }
    setRecords(withCurrentDate(result))
    setDeletionError('')
  }

  return (
    <main className="mx-auto w-full max-w-[1080px] px-4 py-8 sm:px-6 sm:py-16 lg:py-20 print:max-w-none print:p-0">
      <div className="print:hidden">
        <Header title="Учёт трат" />

        <figure className="mb-8 flex justify-center">
          <img
            className="block h-auto w-full max-w-3xl rounded-lg shadow-level-2"
            src={banknote}
            alt="Банкнота 20 000 тенге"
          />
        </figure>
      </div>

      <ExpensesOverview
        expenses={records.expenses}
        monthlyTotals={monthlyTotals}
        today={records.today}
        warning={deletionError || records.warning}
        onPeriodChange={refreshToday}
        onOpenEditor={openEditor}
        onDelete={deleteExpense}
      />
      <HabitsSection today={records.today} onDateChange={refreshToday} />
      <FeedbackSection />
      <ExpenseDialog editor={editor} onClose={closeEditor} onSave={saveExpense} onRestoreFocus={restoreEditorFocus} />
    </main>
  )
}

export default App
