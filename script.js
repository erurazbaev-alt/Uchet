// Показывает приветствие и случайный совет дня.
function showGreeting() {
  const greetingElement = document.querySelector("#greeting");
  const adviceElement = document.querySelector("#daily-advice");
  const adviceList = [
    "Записывайте траты сразу после покупки.",
    "Проверяйте итог расходов каждый вечер.",
    "Сравнивайте план бюджета с реальными тратами.",
    "Отдельно отмечайте небольшие ежедневные покупки.",
    "Оставляйте часть дохода на непредвиденные расходы.",
  ];
  const currentHour = new Date().getHours();
  let greeting = "";

  if (currentHour < 12) {
    greeting = "Доброе утро";
  } else if (currentHour < 18) {
    greeting = "Добрый день";
  } else {
    greeting = "Добрый вечер";
  }

  const randomAdviceIndex = Math.floor(Math.random() * adviceList.length);
  greetingElement.textContent = greeting;
  adviceElement.textContent = `Совет дня: ${adviceList[randomAdviceIndex]}`;
}

document.addEventListener("DOMContentLoaded", showGreeting);
