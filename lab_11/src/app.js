import express from 'express';
import sensorsRouter from './routes/sensors.routes.js';

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '32kb' }));
app.get('/', (_req, res) => res.json({ message: 'Acoustic Watch API is running' }));
app.use('/api/sensors', sensorsRouter);
app.use((_req, res) => res.status(404).json({ message: 'Route not found' }));
app.use((error, _req, res, _next) => {
  if (error.type === 'entity.parse.failed') return res.status(400).json({ message: 'Invalid JSON' });
  console.error('Request failed:', error);
  return res.status(500).json({ message: 'Internal server error' });
});
export default app;
