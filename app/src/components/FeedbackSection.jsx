import { useState } from 'react'
import { formatFeedbackPhone, validateFeedback } from '../lib/feedback'
import FeedbackField from './FeedbackField'
import { Button } from './ui/button'

const fields = [
  { name: 'name', label: 'Имя', type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'E-mail', type: 'text', inputMode: 'email', autoComplete: 'email' },
  { name: 'phone', label: 'Номер', type: 'tel', autoComplete: 'tel' },
  { name: 'message', label: 'Сообщение' },
]

// Показывает форму обратной связи с локальной проверкой.
export default function FeedbackSection() {
  const [draft, setDraft] = useState({ name: '', email: '', phone: '', message: '' })
  const [errors, setErrors] = useState({})
  const [isValid, setIsValid] = useState(false)

  // Сохраняет ввод и применяет маску к номеру телефона.
  function handleChange(event) {
    const { name, value } = event.target
    const nextValue = name === 'phone' ? formatFeedbackPhone(value) : value
    setDraft((current) => ({ ...current, [name]: nextValue }))
    setErrors((current) => ({ ...current, [name]: '' }))
    setIsValid(false)
  }

  // Подставляет начальный плюс для пустого номера.
  function handlePhoneFocus() {
    setDraft((current) => current.phone ? current : { ...current, phone: '+' })
  }

  // Проверяет форму и ставит фокус на первое поле с ошибкой.
  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validateFeedback(draft)
    const firstInvalid = fields.find(({ name }) => nextErrors[name])
    setErrors(nextErrors)
    setIsValid(!firstInvalid)
    if (firstInvalid) event.currentTarget.elements.namedItem(firstInvalid.name)?.focus()
  }

  return (
    <section className="mt-16 min-w-0 rounded-xl bg-card p-4 shadow-level-2 sm:p-6 lg:p-8 print:hidden" aria-labelledby="feedback-title">
      <h2 id="feedback-title" className="text-title font-bold">Обратная связь</h2>
      <form id="feedback-form" noValidate onSubmit={handleSubmit} className="mt-6 grid min-w-0 gap-4 md:grid-cols-2">
        {fields.map((field) => (
          <FeedbackField
            key={field.name}
            field={field}
            value={draft[field.name]}
            error={errors[field.name]}
            onChange={handleChange}
            onPhoneFocus={handlePhoneFocus}
          />
        ))}
        <Button type="submit" className="min-h-14 rounded-xl px-4 font-bold md:col-span-2">Отправить</Button>
      </form>
      <p id="feedback-success" className="mt-4 font-bold text-tertiary empty:mt-0" role="status">
        {isValid ? 'Спасибо, сообщение получено' : ''}
      </p>
    </section>
  )
}
