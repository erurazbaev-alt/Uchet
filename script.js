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

// Показывает подтверждение и очищает форму обратной связи.
function handleFeedbackSubmit(event) {
  event.preventDefault();

  const feedbackForm = event.currentTarget;
  const successMessage = document.querySelector("#feedback-success");

  feedbackForm.reset();
  successMessage.textContent = "Спасибо, сообщение получено";
}

// Подключает обработчики страницы после загрузки разметки.
function initializePage() {
  initializeGreeting();

  const feedbackForm = document.querySelector("#feedback-form");
  feedbackForm.addEventListener("submit", handleFeedbackSubmit);
}

document.addEventListener("DOMContentLoaded", initializePage);
