import express from 'express';
import sensors from './data/sensors.js';

const app = express();
const PORT = Number(process.env.PORT) || 3000;
app.disable('x-powered-by');
app.use(express.json({ limit: '32kb' }));

app.get('/', (_req, res) => {
  res.json({ message: 'Acoustic Watch API is running' });
});

app.get('/api/sensors', (_req, res) => {
  res.status(200).json(sensors);
});

app.get('/api/sensors/:id', (req, res) => {
  const sensorId = Number(req.params.id);
  if (!Number.isInteger(sensorId) || sensorId < 1) {
    return res.status(404).json({ message: 'Sensor not found' });
  }
  const sensor = sensors.find((item) => item.id === sensorId);
  if (!sensor) {
    return res.status(404).json({ message: 'Sensor not found' });
  }
  return res.status(200).json(sensor);
});

app.use((_req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

app.use((error, _req, res, _next) => {
  console.error('Request failed:', error);
  res.status(500).json({ message: 'Internal server error' });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server is running on port ${PORT}`);
});
