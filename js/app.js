import { NoiseSensor } from "./models/NoiseSensor.js";
import { NoiseMeasurement } from "./models/NoiseMeasurement.js";
import { MonitoringSystem } from "./services/MonitoringSystem.js";

const sensorsData = [
  { id: "NS-01", district: "Галицький", location: "просп. Свободи", noiseLevel: 58 },
  { id: "NS-02", district: "Франківський", location: "вул. Наукова", noiseLevel: 74 },
  { id: "NS-03", district: "Шевченківський", location: "просп. Чорновола", noiseLevel: 83 },
];

// Відповідність статусу моделі та оформлення сторінки (лабораторна №3)
const STATUS_VIEW = {
  normal: { badge: "status-ok", label: "Норма" },
  warning: { badge: "status-warn", label: "Увага" },
  critical: { badge: "status-alert", label: "Перевищення" },
};

const system = new MonitoringSystem();
sensorsData
  .map((data) => NoiseSensor.fromObject(data))
  .forEach((sensor) => system.addSensor(sensor));

const list = document.querySelector("#sensor-list");
const summary = document.querySelector("#sensor-summary");

// Логіка представлення: окрема функція, а не метод NoiseSensor
function renderSensorCard(sensor) {
  const status = sensor.getStatus();
  const view = STATUS_VIEW[status];
  const card = document.createElement("article");
  card.className = `card measure-card sensor-card sensor-card--${status}`;
  card.innerHTML = `
    <span class="status-badge ${view.badge}">${view.label}</span>
    <h3 class="object-name">${sensor.id} · ${sensor.district}</h3>
    <p class="level"><span class="level-value">${sensor.noiseLevel}</span> дБА</p>
    <p class="meta">Адреса: ${sensor.location}</p>
    <p class="meta">Статус: ${status}</p>
    <p class="meta">Вимірювань у історії: ${sensor.measurements.length}</p>
    <form class="measurement-form">
      <label class="visually-hidden" for="m-${sensor.id}">Новий рівень для ${sensor.id}</label>
      <input type="number" id="m-${sensor.id}" name="value" min="0" max="200" step="1" placeholder="дБА" required>
      <button type="submit" class="btn">Додати вимірювання</button>
    </form>`;
  card.querySelector("form").addEventListener("submit", (event) => {
    event.preventDefault();
    const value = Number(event.target.elements.value.value);
    try {
      sensor.addMeasurement(new NoiseMeasurement(value));
      render();
    } catch (error) {
      alert(error.message);
    }
  });
  return card;
}

function render() {
  list.replaceChildren(...system.sensors.map(renderSensorCard));
  summary.textContent =
    `Середній рівень: ${system.getAverageNoiseLevel().toFixed(2)} дБА. ` +
    `Критичних датчиків: ${system.getCriticalSensors().length}.`;
}

render();
