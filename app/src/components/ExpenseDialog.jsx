import { useRef, useState } from 'react'
import SpendForm from './SpendForm'
import { Dialog, DialogContent, DialogTitle } from './ui/dialog'

// Открывает форму добавления или редактирования в модальном окне.
export default function ExpenseDialog({ editor, onClose, onSave, onRestoreFocus }) {
  const pending = useRef(false)
  const [isSaving, setIsSaving] = useState(false)

  // Закрывает окно, когда сохранение не выполняется.
  function handleClose() {
    if (!pending.current) onClose()
  }

  // Блокирует повторную отправку и закрывает окно после записи в хранилище.
  async function handleSave(values) {
    if (pending.current) return
    pending.current = true
    setIsSaving(true)
    try {
      const error = await onSave(editor.expense, values)
      if (!error) onClose()
      return error
    } finally {
      pending.current = false
      setIsSaving(false)
    }
  }

  return (
    <Dialog open={editor.open} onOpenChange={handleClose}>
      <DialogContent
        showCloseButton={false}
        aria-describedby={undefined}
        className="max-h-[calc(100dvh-2rem)] overflow-y-auto overscroll-contain bg-background text-foreground sm:max-w-xl sm:p-6"
        onCloseAutoFocus={onRestoreFocus}
      >
        <DialogTitle className="text-title font-bold">
          {editor.expense ? 'Изменить запись' : 'Новая трата'}
        </DialogTitle>
        <SpendForm
          key={editor.version}
          expense={editor.expense}
          isSaving={isSaving}
          onSave={handleSave}
          onCancel={handleClose}
        />
      </DialogContent>
    </Dialog>
  )
}
