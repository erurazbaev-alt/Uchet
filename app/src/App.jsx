import { useState } from 'react'
import Header from './components/Header'
import SpendCard from './components/SpendCard'
import SpendForm from './components/SpendForm'

const initialSpends = [
  { id: 1, category: 'Еда', amount: 5000, date: '16 декабря 2026', comment: 'Обед' },
  { id: 2, category: 'Такси', amount: 2500, date: '15 декабря 2026', comment: '' },
  { id: 3, category: 'Кафе', amount: 12000, date: '14 декабря 2026', comment: 'Встреча' },
]

function App() {
  const [isSpendsVisible, setIsSpendsVisible] = useState(false)
  const [spends, setSpends] = useState(initialSpends)
  const total = spends.reduce((sum, spend) => sum + spend.amount, 0)

  // Добавляет трату в начало списка с сегодняшней датой.
  function addSpend(spend) {
    const today = new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date())
    setSpends((currentSpends) => [{ ...spend, id: Date.now(), date: today }, ...currentSpends])
  }

  // Удаляет трату из списка по её идентификатору.
  function deleteSpend(id) {
    setSpends((currentSpends) => currentSpends.filter((spend) => spend.id !== id))
  }

  return <main className="min-h-screen bg-slate-100 px-4 py-8 text-slate-900 sm:px-8"><div className="mx-auto max-w-2xl">
    <Header title="Учёт расходов на React" subtitle="Вычеты" />
    <SpendForm onAdd={addSpend} />
    <button type="button" className="mb-4 min-h-11 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white" onClick={() => setIsSpendsVisible((visible) => !visible)}>{isSpendsVisible ? 'Скрыть траты' : 'Показать траты'}</button>
    {isSpendsVisible && (
      <section className="space-y-4" aria-label="Список трат">
        <p className="text-lg font-semibold text-burgundy">Итого: {new Intl.NumberFormat('ru-RU').format(total)} ₸</p>
        {spends.map((spend) => <SpendCard key={spend.id} {...spend} onDelete={deleteSpend} />)}
      </section>
    )}
  </div></main>
}

export default App
