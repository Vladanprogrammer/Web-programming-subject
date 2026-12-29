// Для власного ресурсу вставте публічну адресу MockAPI між лапками.
const MOCKAPI_URL = "";
const API_URL = MOCKAPI_URL || "./api/v1/sensors.json";
document.querySelector("#source").textContent = MOCKAPI_URL ? "MockAPI" : "Приклад JSON";
const container = document.querySelector("#sensors");
const message = document.querySelector("#load-message");

function renderSensors(sensors) {
  container.replaceChildren();
  sensors.forEach((sensor) => {
    const card = document.createElement("article");
    card.className = `sensor-card sensor-card--${sensor.status}`;
    const title = document.createElement("h3");
    title.textContent = sensor.name;
    const district = document.createElement("p");
    district.textContent = `Район: ${sensor.district}`;
    const level = document.createElement("p");
    level.textContent = `Рівень шуму: ${sensor.noiseLevel} дБ`;
    const status = document.createElement("p");
    status.textContent = `Статус: ${sensor.status}`;
    card.append(title, district, level, status);
    container.append(card);
  });
}

async function loadSensors() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const sensors = await response.json();
    renderSensors(sensors);
    message.textContent = `Завантажено сенсорів: ${sensors.length}`;
    message.className = "notice";
  } catch (error) {
    console.error("Помилка завантаження сенсорів:", error);
    message.textContent = "Не вдалося завантажити дані. Перевірте URL, мережу та консоль браузера.";
    message.className = "error";
  }
}
loadSensors();
