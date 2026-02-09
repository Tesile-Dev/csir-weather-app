import request from 'supertest';
import express from 'express';
import weatherRoutes from '../routes/weather';

// Create a test app instance (without MQTT publisher)
const app = express();
app.use(express.json());
app.use('/api', weatherRoutes);

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'csir-weather-server' });
});

describe('Weather API', () => {
  describe('GET /api/health', () => {
    it('should return health status', async () => {
      const res = await request(app).get('/api/health');

      expect(res.status).toBe(200);
      expect(res.body.status).toBe('ok');
      expect(res.body.service).toBe('csir-weather-server');
    });
  });

  describe('GET /api/weather', () => {
    it('should return weather data with default Pretoria coordinates', async () => {
      const res = await request(app).get('/api/weather');

      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty('latitude');
      expect(res.body).toHaveProperty('longitude');
      expect(res.body).toHaveProperty('current_weather');
      expect(res.body.current_weather).toHaveProperty('temperature');
      expect(res.body.current_weather).toHaveProperty('windspeed');
      expect(res.body.current_weather).toHaveProperty('winddirection');
      expect(res.body.current_weather).toHaveProperty('weathercode');
      expect(res.body.current_weather).toHaveProperty('is_day');
      expect(res.body.current_weather).toHaveProperty('time');
    }, 15000);

    it('should return weather data for custom coordinates (Cape Town)', async () => {
      const res = await request(app)
        .get('/api/weather')
        .query({ lat: -33.93, lon: 18.42 });

      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty('current_weather');
      expect(typeof res.body.current_weather.temperature).toBe('number');
      expect(typeof res.body.current_weather.windspeed).toBe('number');
    }, 15000);

    it('should return 400 for invalid latitude (out of range)', async () => {
      const res = await request(app)
        .get('/api/weather')
        .query({ lat: 999, lon: 28 });

      expect(res.status).toBe(400);
      expect(res.body).toHaveProperty('error');
      expect(res.body.error).toContain('Latitude');
    });

    it('should return 400 for invalid longitude (out of range)', async () => {
      const res = await request(app)
        .get('/api/weather')
        .query({ lat: -25, lon: 999 });

      expect(res.status).toBe(400);
      expect(res.body).toHaveProperty('error');
      expect(res.body.error).toContain('Longitude');
    });

    it('should include current_weather_units in the response', async () => {
      const res = await request(app).get('/api/weather');

      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty('current_weather_units');
      expect(res.body.current_weather_units).toHaveProperty('temperature');
      expect(res.body.current_weather_units).toHaveProperty('windspeed');
    }, 15000);

    it('should include location metadata in the response', async () => {
      const res = await request(app).get('/api/weather');

      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty('elevation');
      expect(res.body).toHaveProperty('timezone');
      expect(res.body).toHaveProperty('generationtime_ms');
      expect(typeof res.body.elevation).toBe('number');
    }, 15000);
  });
});
