import express from 'express';
import cors from 'cors';
import weatherRoutes from './routes/weather';
import { startMqttPublisher } from './services/mqttPublisher';

const app = express();
const PORT = process.env.PORT || 3001;
const MQTT_BROKER_URL = process.env.MQTT_BROKER_URL || 'mqtt://localhost:1883';

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api', weatherRoutes);

// Health check
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'csir-weather-server',
    timestamp: new Date().toISOString(),
    mqtt: MQTT_BROKER_URL,
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`[Server] CSIR Weather API running on port ${PORT}`);
  console.log(`[Server] Health check: http://localhost:${PORT}/api/health`);
  console.log(`[Server] Weather API:  http://localhost:${PORT}/api/weather`);

  // Start MQTT IoT data publisher
  startMqttPublisher(MQTT_BROKER_URL);
});

export default app;
