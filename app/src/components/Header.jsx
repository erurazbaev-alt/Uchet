import { useState } from 'react'
import { Button } from './ui/button'

const tips = [
  'Записывайте траты сразу после покупки.',
  'Проверяйте итог расходов каждый вечер.',
  'Сравнивайте план бюджета с реальными тратами.',
  'Отдельно отмечайте небольшие ежедневные покупки.',
  'Оставляйте часть дохода на непредвиденные расходы.',
]

// Выбирает приветствие по местному времени.
function getGreeting() {
  const hour = new Date().getHours()

  if (hour < 12) return 'Доброе утро'
  if (hour < 18) return 'Добрый день'
  return 'Добрый вечер'
}

// Показывает заголовок, приветствие и советы по кругу.
export default function Header({ title }) {
  const [greeting] = useState(getGreeting)
  const [tipIndex, setTipIndex] = useState(() => Math.floor(Math.random() * tips.length))

  // Переключает совет и возвращается к первому после последнего.
  function showNextTip() {
    setTipIndex((currentIndex) => (currentIndex + 1) % tips.length)
  }

  return (
    <header className="mb-8 flex items-end justify-between gap-4 sm:mb-12 sm:gap-8">
      <div className="min-w-0">
        <h1 className="text-5xl leading-none font-bold tracking-[-0.055em] sm:text-display">{title}</h1>
        <div className="mt-4 space-y-2 text-body">
          <p className="font-bold text-primary-text">{greeting}</p>
          <p className="max-w-xl text-muted-foreground" aria-live="polite">Совет дня: {tips[tipIndex]}</p>
          <Button
            type="button"
            variant="outline"
            className="h-11 rounded-xl border-outline px-4 font-bold focus-visible:ring-ring"
            onClick={showNextTip}
          >
            Ещё совет
          </Button>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="hidden size-20 shrink-0 rotate-6 place-items-center rounded-xl bg-primary-container text-headline font-bold text-on-primary-container shadow-level-1 sm:grid"
      >
        ₸
      </div>
    </header>
  )
}
