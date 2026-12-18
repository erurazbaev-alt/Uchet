import { useState } from 'react'

function SpendForm({ onAdd }) {
  const [category, setCategory] = useState('')
  const [amount, setAmount] = useState('')
  const [comment, setComment] = useState('')
  const [categoryError, setCategoryError] = useState('')
  const [amountError, setAmountError] = useState('')

  // Проверяет поля и передаёт новую трату в App.
  function handleSubmit(event) {
    event.preventDefault()
    const trimmedCategory = category.trim()
    const numericAmount = Number(amount)
    let isValid = true
    if (trimmedCategory === '') { setCategoryError('Введите категорию'); isValid = false } else { setCategoryError('') }
    if (amount.trim() === '' || Number.isNaN(numericAmount) || numericAmount <= 0) { setAmountError('Введите сумму больше нуля'); isValid = false } else { setAmountError('') }
    if (!isValid) { document.getElementById(trimmedCategory === '' ? 'category' : 'amount').focus(); return }
    onAdd({ category: trimmedCategory, amount: numericAmount, comment: comment.trim() })
    setCategory(''); setAmount(''); setComment('')
  }

  return <form onSubmit={handleSubmit} className="mb-6 rounded-2xl bg-white p-6 shadow-md">
    <h2 className="mb-4 text-xl font-semibold text-burgundy">Добавить трату</h2>
    <label className="mb-4 block text-sm font-medium text-slate-700" htmlFor="category">Категория
      <input id="category" value={category} onChange={(event) => setCategory(event.target.value)} className="mt-2 min-h-11 w-full rounded-lg border border-slate-300 px-3 text-base" type="text" />
      {categoryError && <span className="mt-1 block text-sm text-red-700">{categoryError}</span>}
    </label>
    <label className="mb-4 block text-sm font-medium text-slate-700" htmlFor="amount">Сумма
      <input id="amount" value={amount} onChange={(event) => setAmount(event.target.value)} className="mt-2 min-h-11 w-full rounded-lg border border-slate-300 px-3 text-base" type="number" min="0" step="1" />
      {amountError && <span className="mt-1 block text-sm text-red-700">{amountError}</span>}
    </label>
    <label className="mb-4 block text-sm font-medium text-slate-700" htmlFor="comment">Комментарий
      <input id="comment" value={comment} onChange={(event) => setComment(event.target.value)} className="mt-2 min-h-11 w-full rounded-lg border border-slate-300 px-3 text-base" type="text" />
    </label>
    <button type="submit" className="min-h-11 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white">Добавить</button>
  </form>
}

export default SpendForm
