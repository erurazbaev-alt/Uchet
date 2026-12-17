const adviceList = [
  "Записывайте траты сразу после покупки.",
  "Проверяйте итог расходов каждый вечер.",
  "Сравнивайте план бюджета с реальными тратами.",
  "Отдельно отмечайте небольшие ежедневные покупки.",
  "Оставляйте часть дохода на непредвиденные расходы.",
];

let tipIndex = 0;

// Показывает приветствие и случайный совет дня.
function showGreeting() {
  const greetingElement = document.querySelector("#greeting");
  const adviceElement = document.querySelector("#daily-advice");
  const currentHour = new Date().getHours();
  let greeting = "";

  if (currentHour < 12) {
    greeting = "Доброе утро";
  } else if (currentHour < 18) {
    greeting = "Добрый день";
  } else {
    greeting = "Добрый вечер";
  }

  tipIndex = Math.floor(Math.random() * adviceList.length);
  greetingElement.textContent = greeting;
  adviceElement.textContent = `Совет дня: ${adviceList[tipIndex]}`;
}

// Показывает следующий совет по кругу.
function showNextTip() {
  const adviceElement = document.querySelector("#daily-advice");

  tipIndex += 1;
  if (tipIndex === adviceList.length) {
    tipIndex = 0;
  }

  adviceElement.textContent = `Совет дня: ${adviceList[tipIndex]}`;
}

// Запускает приветствие и подключает кнопку следующего совета.
function initializeGreeting() {
  const nextTipButton = document.querySelector("#next-tip");

  showGreeting();
  nextTipButton.addEventListener("click", showNextTip);
}

// Проверяет имя и возвращает текст ошибки или пустую строку.
function validateFeedbackName(value) {
  const name = value.trim();

  if (name === "") {
    return "Введите имя и фамилию";
  }

  if (name.length > 100) {
    return "Имя должно быть не длиннее 100 символов";
  }

  if (!/^[\p{L}]+(?:[ -][\p{L}]+)*$/u.test(name)) {
    return "Используйте только буквы, пробел и дефис";
  }

  return "";
}

// Проверяет email и возвращает текст ошибки или пустую строку.
function validateFeedbackEmail(value) {
  const email = value.trim();
  const emailPattern = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?)+$/;

  if (email === "") {
    return "Введите email";
  }

  if (email.length > 254) {
    return "Email должен быть не длиннее 254 символов";
  }

  if (!emailPattern.test(email)) {
    return "Используйте латинские буквы: name@example.com";
  }

  return "";
}

// Оставляет в телефоне только цифры и ограничивает их количество.
function getPhoneDigits(value) {
  return value.replace(/\D/g, "").slice(0, 11);
}

// Форматирует цифры телефона по маске +7 (xxx) xxx xx xx.
function formatFeedbackPhone(value) {
  const digits = getPhoneDigits(value);
  let formattedPhone = "+";

  if (digits.length > 0) {
    formattedPhone += digits.slice(0, 1);
  }

  if (digits.length > 1) {
    formattedPhone += ` (${digits.slice(1, 4)}`;
  }

  if (digits.length >= 4) {
    formattedPhone += ")";
  }

  if (digits.length > 4) {
    formattedPhone += ` ${digits.slice(4, 7)}`;
  }

  if (digits.length > 7) {
    formattedPhone += ` ${digits.slice(7, 9)}`;
  }

  if (digits.length > 9) {
    formattedPhone += ` ${digits.slice(9, 11)}`;
  }

  return formattedPhone;
}

// Проверяет номер телефона и возвращает текст ошибки или пустую строку.
function validateFeedbackPhone(value) {
  const phoneDigits = getPhoneDigits(value.trim());
  const phoneNumber = Number(phoneDigits);

  if (phoneDigits === "") {
    return "Введите номер телефона";
  }

  if (Number.isNaN(phoneNumber) || phoneDigits.length !== 11 || phoneDigits.charAt(0) !== "7") {
    return "Введите номер в формате +7 (xxx) xxx xx xx";
  }

  return "";
}

// Проверяет сообщение и возвращает текст ошибки или пустую строку.
function validateFeedbackMessage(value) {
  const message = value.trim();

  if (message === "") {
    return "Введите сообщение";
  }

  if (message.length > 300) {
    return "Сообщение должно быть не длиннее 300 символов";
  }

  return "";
}

// Показывает текст ошибки под полем и отмечает его состояние.
function showFeedbackError(input, errorElement, message) {
  errorElement.textContent = message;
  input.setAttribute("aria-invalid", String(message !== ""));
}

// Настраивает автоматическое форматирование телефона при вводе.
function initializeFeedbackPhone() {
  const phoneInput = document.querySelector("#feedback-phone");

  phoneInput.addEventListener("focus", () => {
    if (phoneInput.value === "") {
      phoneInput.value = "+";
    }
  });

  phoneInput.addEventListener("input", () => {
    phoneInput.value = formatFeedbackPhone(phoneInput.value);
  });
}

// Проверяет поля и показывает подтверждение отправки обратной связи.
function handleFeedbackSubmit(event) {
  event.preventDefault();

  const nameInput = document.querySelector("#feedback-name");
  const emailInput = document.querySelector("#feedback-email");
  const phoneInput = document.querySelector("#feedback-phone");
  const messageInput = document.querySelector("#feedback-message");
  const nameError = document.querySelector("#feedback-name-error");
  const emailError = document.querySelector("#feedback-email-error");
  const phoneError = document.querySelector("#feedback-phone-error");
  const messageError = document.querySelector("#feedback-message-error");
  const successMessage = document.querySelector("#feedback-success");
  const nameErrorText = validateFeedbackName(nameInput.value);
  const emailErrorText = validateFeedbackEmail(emailInput.value);
  const phoneErrorText = validateFeedbackPhone(phoneInput.value);
  const messageErrorText = validateFeedbackMessage(messageInput.value);
  let firstInvalidInput = null;

  showFeedbackError(nameInput, nameError, nameErrorText);
  showFeedbackError(emailInput, emailError, emailErrorText);
  showFeedbackError(phoneInput, phoneError, phoneErrorText);
  showFeedbackError(messageInput, messageError, messageErrorText);

  if (nameErrorText !== "") {
    firstInvalidInput = nameInput;
  } else if (emailErrorText !== "") {
    firstInvalidInput = emailInput;
  } else if (phoneErrorText !== "") {
    firstInvalidInput = phoneInput;
  } else if (messageErrorText !== "") {
    firstInvalidInput = messageInput;
  }

  if (firstInvalidInput !== null) {
    firstInvalidInput.focus();
    successMessage.textContent = "";
    return;
  }

  successMessage.textContent = "Спасибо, сообщение получено";
}

// Подключает обработчики страницы после загрузки разметки.
function initializePage() {
  initializeGreeting();

  const feedbackForm = document.querySelector("#feedback-form");
  feedbackForm.addEventListener("submit", handleFeedbackSubmit);
  initializeFeedbackPhone();
}

document.addEventListener("DOMContentLoaded", initializePage);
