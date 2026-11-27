import express from 'express';
import sensors from './data/sensors.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// 1. Головний маршрут
app.get('/', (req, res) => {
  res.json({ message: 'Acoustic Watch API is running' });
});

// 2. Отримання всіх датчиків
app.get('/api/sensors', (req, res) => {
  res.json(sensors);
});

// 3. Отримання одного датчика за id
app.get('/api/sensors/:id', (req, res) => {
  const sensorId = Number(req.params.id);
  const sensor = sensors.find((item) => item.id === sensorId);

  if (!sensor) {
    return res.status(404).json({ message: 'Sensor not found' });
  }

  res.json(sensor);
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server is running on port ${PORT}`);
});