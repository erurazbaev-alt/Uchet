import SpendCard from './components/SpendCard'

const spends = [
  { category: 'Еда', amount: 5000, date: '16 декабря 2026', comment: 'Обед' },
  { category: 'Такси', amount: 2500, date: '15 декабря 2026', comment: '' },
  { category: 'Кафе', amount: 12000, date: '14 декабря 2026', comment: 'Встреча' },
]

function App() {
  return (
    <main className="min-h-screen bg-slate-100 px-4 py-8 text-slate-900 sm:px-8">
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-8 text-3xl font-bold text-burgundy sm:text-4xl">
          Учёт расходов на React
        </h1>
        <section className="space-y-4" aria-label="Список трат">
          {spends.map((spend) => (
            <SpendCard key={`${spend.category}-${spend.date}`} {...spend} />
          ))}
        </section>
      </div>
    </main>
  )
}

export default App
