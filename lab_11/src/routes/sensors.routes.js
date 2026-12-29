import { Router } from 'express';
import sensors from '../data/sensors.js';

const router = Router();
let nextId = Math.max(0, ...sensors.map((sensor) => sensor.id)) + 1;
const allowedStatuses = new Set(['active', 'inactive']);

function parseId(value) {
  const id = Number(value);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

function isValidSensor(body) {
  return body !== null
    && typeof body === 'object'
    && !Array.isArray(body)
    && typeof body.name === 'string'
    && body.name.trim().length > 0
    && typeof body.district === 'string'
    && body.district.trim().length > 0
    && typeof body.noiseLevel === 'number'
    && Number.isFinite(body.noiseLevel)
    && body.noiseLevel >= 0
    && body.noiseLevel <= 120
    && allowedStatuses.has(body.status);
}

function cleanSensor(body) {
  return { name: body.name.trim(), district: body.district.trim(), noiseLevel: body.noiseLevel, status: body.status };
}

// Register the static path before /:id so "stats" is not parsed as an ID.
router.get('/stats', (_req, res) => {
  const active = sensors.filter((sensor) => sensor.status === 'active').length;
  const totalNoise = sensors.reduce((sum, sensor) => sum + sensor.noiseLevel, 0);
  const averageNoiseLevel = sensors.length === 0 ? 0 : Number((totalNoise / sensors.length).toFixed(1));
  res.status(200).json({ total: sensors.length, active, inactive: sensors.length - active, averageNoiseLevel });
});

router.get('/', (req, res) => {
  const { status, district } = req.query;
  const result = sensors.filter((sensor) => {
    const matchesStatus = status === undefined || sensor.status === status;
    const matchesDistrict = district === undefined || sensor.district.toLocaleLowerCase('uk-UA') === String(district).trim().toLocaleLowerCase('uk-UA');
    return matchesStatus && matchesDistrict;
  });
  res.status(200).json(result);
});

router.get('/:id', (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) return res.status(400).json({ message: 'Invalid sensor ID' });
  const sensor = sensors.find((item) => item.id === id);
  if (!sensor) return res.status(404).json({ message: 'Sensor not found' });
  return res.status(200).json(sensor);
});

router.post('/', (req, res) => {
  if (!isValidSensor(req.body)) return res.status(400).json({ message: 'Invalid sensor data' });
  const sensor = { id: nextId++, ...cleanSensor(req.body) };
  sensors.push(sensor);
  return res.status(201).json(sensor);
});

router.put('/:id', (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) return res.status(400).json({ message: 'Invalid sensor ID' });
  const sensor = sensors.find((item) => item.id === id);
  if (!sensor) return res.status(404).json({ message: 'Sensor not found' });
  if (!isValidSensor(req.body)) return res.status(400).json({ message: 'Invalid sensor data' });
  Object.assign(sensor, cleanSensor(req.body));
  return res.status(200).json(sensor);
});

router.delete('/:id', (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) return res.status(400).json({ message: 'Invalid sensor ID' });
  const index = sensors.findIndex((item) => item.id === id);
  if (index === -1) return res.status(404).json({ message: 'Sensor not found' });
  sensors.splice(index, 1);
  return res.status(204).send();
});

export default router;
