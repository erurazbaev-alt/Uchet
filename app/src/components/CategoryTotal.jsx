import { Card } from './ui/card'

// Показывает итог одной категории.
export default function CategoryTotal({ category, amount }) {
  return (
    <Card className="min-w-0 gap-2 rounded-lg p-4 ring-0">
      <span className="text-label text-muted-foreground">{category}</span>
      <strong className="text-lg wrap-anywhere">{amount}</strong>
    </Card>
  )
}
