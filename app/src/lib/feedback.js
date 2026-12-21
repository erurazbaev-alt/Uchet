const emailPattern = /^[A-Za-z0-9.!#$%&'*+/=?^_\x60{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?)+$/

// Оставляет до 11 цифр и добавляет символы телефонной маски.
export function formatFeedbackPhone(value) {
  const digits = value.replace(/\D/g, '').slice(0, 11)
  let phone = '+' + digits.slice(0, 1)

  if (digits.length > 1) phone += ' (' + digits.slice(1, 4)
  if (digits.length > 4) phone += ') ' + digits.slice(4, 7)
  if (digits.length > 7) phone += ' ' + digits.slice(7, 9)
  if (digits.length > 9) phone += ' ' + digits.slice(9, 11)

  return phone
}

// Проверяет имя на длину и допустимые символы.
function validateName(name) {
  if (!name) return 'Введите имя и фамилию'
  if (name.length > 100) return 'Имя должно быть не длиннее 100 символов'
  if (!/^[\p{L}]+(?:[ -][\p{L}]+)*$/u.test(name)) return 'Используйте только буквы, пробел и дефис'
  return ''
}

// Проверяет адрес электронной почты.
function validateEmail(email) {
  if (!email) return 'Введите email'
  if (email.length > 254) return 'Email должен быть не длиннее 254 символов'
  if (!emailPattern.test(email)) return 'Введите email латиницей, например name@example.com'
  return ''
}

// Проверяет номер с российским и казахстанским кодом +7.
function validatePhone(phone) {
  if (!phone || phone === '+') return 'Введите номер телефона'
  if (!/^\+7 \(\d{3}\) \d{3} \d{2} \d{2}$/.test(phone)) return 'Введите номер в формате +7 (xxx) xxx xx xx'
  return ''
}

// Проверяет наличие и длину сообщения.
function validateMessage(message) {
  if (!message) return 'Введите сообщение'
  if (message.length > 300) return 'Сообщение должно быть не длиннее 300 символов'
  return ''
}

// Проверяет все поля и возвращает подсказки для формы.
export function validateFeedback({ name, email, phone, message }) {
  return {
    name: validateName(name.trim()),
    email: validateEmail(email.trim()),
    phone: validatePhone(phone.trim()),
    message: validateMessage(message.trim()),
  }
}
