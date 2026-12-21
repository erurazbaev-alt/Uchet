import { Input } from './ui/input'
import { Label } from './ui/label'

// Показывает поле выбора месяца для одного из разделов.
export default function MonthField({ id, month, onChange }) {
  return (
    <div className="grid w-full min-w-0 gap-2 sm:w-48">
      <Label htmlFor={id}>Месяц</Label>
      <Input
        id={id}
        type="month"
        className="h-11 min-w-0 rounded-sm border-outline bg-background px-4"
        value={month}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  )
}
