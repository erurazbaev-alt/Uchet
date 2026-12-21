import { Input } from './ui/input'
import { Label } from './ui/label'

// Показывает поле обратной связи и его подсказку.
export default function FeedbackField({ field, value, error, onChange, onPhoneFocus }) {
  const { name, label, type, inputMode, autoComplete } = field
  const id = 'feedback-' + name
  const isMessage = name === 'message'
  const props = {
    id, name, value, onChange, required: true,
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? id + '-error' : undefined,
  }

  return (
    <div className={'grid min-w-0 content-start gap-2' + (isMessage ? ' md:col-span-2' : '')}>
      <Label htmlFor={id}>{label}</Label>
      {isMessage ? (
        <textarea
          {...props}
          className="min-h-32 w-full min-w-0 resize-y rounded-sm border border-outline bg-background px-4 py-3 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive"
        />
      ) : (
        <Input
          {...props}
          type={type}
          inputMode={inputMode}
          autoComplete={autoComplete}
          onFocus={name === 'phone' ? onPhoneFocus : undefined}
          className="h-11 min-w-0 rounded-sm border-outline bg-background px-4"
        />
      )}
      {error && <p id={id + '-error'} className="text-sm text-destructive" role="alert">{error}</p>}
    </div>
  )
}
