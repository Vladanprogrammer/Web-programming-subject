import { NoiseMeasurement } from "./NoiseMeasurement.js";

// Єдине місце, де зберігаються межі класифікації шуму
export const NOISE_LIMITS = Object.freeze({
  normalMax: 55,
  warningMax: 70,
});

export class NoiseSensor {
  constructor(id, district, location, noiseLevel) {
    if (!NoiseSensor.isValidNoiseLevel(noiseLevel)) {
      throw new Error(`Некоректний рівень шуму: ${noiseLevel}`);
    }
    this.id = id;
    this.district = district;
    this.location = location;
    this.noiseLevel = noiseLevel;
    this.measurements = []; // окрема історія для кожного датчика
  }

  getStatus() {
    if (this.noiseLevel <= NOISE_LIMITS.normalMax) return "normal";
    if (this.noiseLevel <= NOISE_LIMITS.warningMax) return "warning";
    return "critical";
  }

  updateNoiseLevel(value) {
    if (!NoiseSensor.isValidNoiseLevel(value)) {
      throw new Error(`Некоректний рівень шуму: ${value}`);
    }
    this.noiseLevel = value;
  }

  addMeasurement(measurement) {
    if (!(measurement instanceof NoiseMeasurement)) {
      throw new Error("Очікується об'єкт NoiseMeasurement");
    }
    if (!measurement.isValid()) {
      throw new Error(`Некоректне вимірювання: ${measurement.value}`);
    }
    this.measurements.push(measurement);
    this.noiseLevel = measurement.value;
  }

  // Не залежить від конкретного датчика, тому static
  static isValidNoiseLevel(value) {
    return Number.isFinite(value) && value >= 0 && value <= 200;
  }

  // Фабричний метод: plain object -> екземпляр
  static fromObject(data) {
    const required = ["id", "district", "location", "noiseLevel"];
    for (const field of required) {
      if (data[field] === undefined) {
        throw new Error(`Відсутнє поле "${field}"`);
      }
    }
    return new NoiseSensor(data.id, data.district, data.location, data.noiseLevel);
  }
}

// Мобільний датчик — різновид NoiseSensor («є різновидом»)
export class MobileNoiseSensor extends NoiseSensor {
  constructor(id, district, location, noiseLevel, batteryLevel) {
    super(id, district, location, noiseLevel);
    this.batteryLevel = batteryLevel;
  }

  needsCharging() {
    return this.batteryLevel < 20;
  }
}
