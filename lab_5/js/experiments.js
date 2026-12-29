// Консольні експерименти (node js/experiments.js)
import { NoiseSensor, MobileNoiseSensor } from "./models/NoiseSensor.js";
import { NoiseMeasurement } from "./models/NoiseMeasurement.js";
import { MonitoringSystem } from "./services/MonitoringSystem.js";

const a = new NoiseSensor("NS-01", "Галицький", "просп. Свободи", 58);
const b = new NoiseSensor("NS-02", "Франківський", "вул. Наукова", 74);
a.updateNoiseLevel(40);
console.log("1. Незалежність станів:", a.noiseLevel, b.noiseLevel);
console.log("2. a.getStatus === b.getStatus:", a.getStatus === b.getStatus);
console.log("3. hasOwn(a,'noiseLevel'):", Object.hasOwn(a, "noiseLevel"));
console.log("4. hasOwn(a,'getStatus'):", Object.hasOwn(a, "getStatus"));
console.log("5. getStatus у prototype:", Object.hasOwn(NoiseSensor.prototype, "getStatus"));

const data = [
  { id: "NS-01", district: "Галицький", location: "просп. Свободи", noiseLevel: 58 },
  { id: "NS-02", district: "Франківський", location: "вул. Наукова", noiseLevel: 74 },
  { id: "NS-03", district: "Шевченківський", location: "просп. Чорновола", noiseLevel: 83 },
];
const system = new MonitoringSystem();
data.map((d) => NoiseSensor.fromObject(d)).forEach((s) => system.addSensor(s));
console.log("6. Статуси:", system.sensors.map((s) => `${s.id}=${s.getStatus()}`).join(", "));
console.log("7. Середнє:", system.getAverageNoiseLevel().toFixed(2));
console.log("8. Критичні:", system.getCriticalSensors().map((s) => s.id).join(", "));
console.log("9. findSensorById('NS-02'):", system.findSensorById("NS-02").district);
console.log("10. findSensorById('X'):", system.findSensorById("X"));
console.log("11. Район Галицький:", system.getSensorsByDistrict("Галицький").map((s) => s.id).join(", "));
try { system.addSensor(NoiseSensor.fromObject(data[0])); } catch (e) { console.log("12. Дубль:", e.message); }
try { system.sensors[0].updateNoiseLevel(-5); } catch (e) { console.log("13. Некоректне значення:", e.message); }
const s1 = system.findSensorById("NS-01");
s1.addMeasurement(new NoiseMeasurement(73));
console.log("14. Після вимірювання 73:", s1.noiseLevel, s1.getStatus(), s1.measurements.length);
console.log("15. Середнє після:", system.getAverageNoiseLevel().toFixed(2));
const m = new MobileNoiseSensor("MS-01", "Личаківський", "вул. Зелена", 60, 15);
console.log("16. Mobile:", m instanceof NoiseSensor, m.getStatus(), m.needsCharging());
const fn = s1.getStatus;
try { fn(); } catch (e) { console.log("17. Відокремлений виклик:", e.constructor.name); }
