import { Router, Request, Response } from 'express';
import { fetchWeatherFromApi } from '../services/weatherService';

const router = Router();

/**
 * GET /api/weather
 * Fetch current weather data from Open-Meteo API
 * Query params: lat (latitude), lon (longitude)
 * Defaults to Pretoria (CSIR) coordinates
 */
router.get('/weather', async (req: Request, res: Response) => {
  try {
    const latitude = parseFloat(req.query.lat as string) || -25.75;
    const longitude = parseFloat(req.query.lon as string) || 28.19;

    // Validate coordinate ranges
    if (latitude < -90 || latitude > 90) {
      res.status(400).json({ error: 'Latitude must be between -90 and 90' });
      return;
    }
    if (longitude < -180 || longitude > 180) {
      res.status(400).json({ error: 'Longitude must be between -180 and 180' });
      return;
    }

    const data = await fetchWeatherFromApi(latitude, longitude);
    res.json(data);
  } catch (error) {
    console.error('[Weather Route] Error:', error);
    const message = error instanceof Error ? error.message : 'Internal server error';
    res.status(500).json({ error: message });
  }
});

export default router;
