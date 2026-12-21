import { useState } from 'react'
import { categories, debtCategory, getCategoryGroup, isExpenseDate, otherCategory, toLocalDate } from '../lib/expenses'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Label } from './ui/label'

const fieldClass = 'h-11 min-w-0 rounded-sm border-outline bg-background px-4'
const selectClass = fieldClass + ' w-full border text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50'

// Подставляет значения редактируемой записи или сегодняшнюю дату.
function createDraft(expense) {
  const category = expense?.category ?? categories[0]
  const isDebt = expense?.entryType === 'debt'
  const isCustom = expense && !isDebt
    && (!categories.includes(category) || getCategoryGroup(expense) !== category)

  return {
    entryType: isDebt ? 'debt' : 'expense',
    categoryChoice: isDebt ? otherCategory : isCustom ? 'custom' : category,
    customCategory: isCustom ? category : '',
    amount: expense ? String(expense.amount) : '',
    date: expense?.date ?? toLocalDate(new Date()),
    comment: expense?.comment ?? '',
  }
}

// Проверяет поля и передаёт готовую запись на сохранение.
export default function SpendForm({ expense, isSaving, onSave, onCancel }) {
  const [draft, setDraft] = useState(() => createDraft(expense))
  const [error, setError] = useState(null)
  const isDebt = draft.entryType === 'debt'
  const isCustom = draft.categoryChoice === 'custom'
  const amountError = error?.field === 'amount' ? error.message : ''
  const categoryError = error?.field === 'customCategory' ? error.message : ''
  const dateError = error?.field === 'date' ? error.message : ''

  // Сохраняет ввод и убирает подсказку при исправлении поля.
  function handleChange(event) {
    const { name, value } = event.target
    setDraft((current) => ({ ...current, [name]: value }))
    if (!error?.field || error.field === name
      || (error.field === 'customCategory' && (name === 'categoryChoice' || name === 'entryType'))) {
      setError(null)
    }
  }

  // Показывает подсказку и переводит фокус на поле с ошибкой.
  function showError(form, field, message) {
    setError({ field, message })
    if (field) form.elements.namedItem(field)?.focus()
  }

  // Проверяет сумму, категорию и дату перед отправкой записи.
  async function handleSubmit(event) {
    event.preventDefault()
    if (isSaving) return

    const form = event.currentTarget
    const rawAmount = draft.amount.trim()
    const amount = Number(rawAmount)
    const category = isDebt ? debtCategory : isCustom ? draft.customCategory.trim() : draft.categoryChoice

    if (!/^\d+$/.test(rawAmount) || Number.isNaN(amount) || amount <= 0 || amount > Number.MAX_SAFE_INTEGER) {
      showError(form, 'amount', 'Введите целую сумму больше нуля')
      return
    }
    if (!isDebt && isCustom && (!category || category.length > 40 || category === debtCategory)) {
      const message = category === debtCategory
        ? 'Выберите вид записи «Выбытие (дал в долг)»'
        : 'Введите название категории до 40 символов'
      showError(form, 'customCategory', message)
      return
    }
    if (!isExpenseDate(draft.date)) {
      showError(form, 'date', 'Выберите корректную дату')
      return
    }

    const result = await onSave({
      amount,
      category,
      categoryGroup: isDebt || isCustom ? otherCategory : category,
      entryType: draft.entryType,
      date: draft.date,
      comment: draft.comment.trim(),
    })
    if (result?.error) showError(form, result.field, result.error)
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="grid min-w-0 gap-4" aria-busy={isSaving}>
      <div className="grid min-w-0 gap-4 sm:grid-cols-2">
        <div className="grid min-w-0 content-start gap-2">
          <Label htmlFor="expense-type">Вид записи</Label>
          <select id="expense-type" name="entryType" className={selectClass} value={draft.entryType} onChange={handleChange}>
            <option value="expense">Трата</option>
            <option value="debt">{debtCategory}</option>
          </select>
        </div>

        <div className="grid min-w-0 content-start gap-2">
          <Label htmlFor="expense-amount">Сумма</Label>
          <div className="relative min-w-0">
            <Input
              id="expense-amount" name="amount" type="text" inputMode="numeric" required
              className={fieldClass + ' pr-10'} value={draft.amount} onChange={handleChange}
              aria-invalid={Boolean(amountError)} aria-describedby={amountError ? 'expense-amount-error' : undefined}
            />
            <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-muted-foreground">₸</span>
          </div>
          {amountError && <p id="expense-amount-error" className="text-sm text-destructive" role="alert">{amountError}</p>}
        </div>

        {!isDebt && (
          <div className="grid min-w-0 content-start gap-2">
            <Label htmlFor="expense-category">Категория</Label>
            <select id="expense-category" name="categoryChoice" className={selectClass} value={draft.categoryChoice} onChange={handleChange}>
              {categories.map((category) => <option key={category} value={category}>{category}</option>)}
              <option value="custom">Своя категория</option>
            </select>
            {isCustom && (
              <>
                <Label htmlFor="expense-custom-category">Название категории</Label>
                <Input
                  id="expense-custom-category" name="customCategory" type="text" maxLength={40} required
                  className={fieldClass} value={draft.customCategory} onChange={handleChange}
                  aria-invalid={Boolean(categoryError)} aria-describedby={categoryError ? 'expense-category-error' : undefined}
                />
                {categoryError && <p id="expense-category-error" className="text-sm text-destructive" role="alert">{categoryError}</p>}
              </>
            )}
          </div>
        )}

        <div className="grid min-w-0 content-start gap-2">
          <Label htmlFor="expense-date">Дата</Label>
          <Input
            id="expense-date" name="date" type="date" required
            className={fieldClass} value={draft.date} onChange={handleChange}
            aria-invalid={Boolean(dateError)} aria-describedby={dateError ? 'expense-date-error' : undefined}
          />
          {dateError && <p id="expense-date-error" className="text-sm text-destructive" role="alert">{dateError}</p>}
        </div>

        <div className="grid min-w-0 content-start gap-2 sm:col-span-2">
          <Label htmlFor="expense-comment">Комментарий <span className="font-normal text-muted-foreground">необязательно</span></Label>
          <Input
            id="expense-comment" name="comment" type="text" maxLength={120}
            className={fieldClass} value={draft.comment} onChange={handleChange}
          />
        </div>
      </div>

      {error && !error.field && <p className="text-sm text-destructive" role="alert">{error.message}</p>}

      <div className="flex flex-wrap justify-end gap-2">
        <Button type="button" variant="outline" className="h-11 rounded-xl border-outline px-4" onClick={onCancel} disabled={isSaving}>Отмена</Button>
        <Button type="submit" className="h-11 rounded-xl px-4 font-bold" disabled={isSaving}>Сохранить</Button>
      </div>
    </form>
  )
}
