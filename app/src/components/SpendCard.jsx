function SpendCard({ id, category, amount, date, comment, onDelete }) {
  const formattedAmount = new Intl.NumberFormat('ru-RU').format(amount)

  return (
    <article className="rounded-2xl bg-white p-6 shadow-md">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-burgundy">{category}</h2>
          <p className="mt-2 text-sm text-slate-600">{date}</p>
        </div>
        <p className="shrink-0 text-lg font-semibold text-burgundy">
          {formattedAmount} ₸
        </p>
      </div>
      {comment && <p className="mt-4 text-base text-slate-700">{comment}</p>}
      <button
        type="button"
        className="mt-4 min-h-11 rounded-lg border border-burgundy px-4 py-2 text-sm font-medium text-burgundy"
        aria-label={`Удалить трату: ${category}`}
        onClick={() => onDelete(id)}
      >
        Удалить
      </button>
    </article>
  )
}

export default SpendCard
