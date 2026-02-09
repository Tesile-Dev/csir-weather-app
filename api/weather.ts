import type { VercelRequest, VercelResponse } from '@vercel/node';

const OPEN_METEO_API = 'https://api.open-meteo.com/v1/forecast';

/**
 * Vercel Serverless Function — Weather API Proxy
 * GET /api/weather?lat=-25.75&lon=28.19
 */
export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Only allow GET
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const latitude = parseFloat(req.query.lat as string) || -25.75;
    const longitude = parseFloat(req.query.lon as string) || 28.19;

    // Validate
    if (latitude < -90 || latitude > 90) {
      return res.status(400).json({ error: 'Latitude must be between -90 and 90' });
    }
    if (longitude < -180 || longitude > 180) {
      return res.status(400).json({ error: 'Longitude must be between -180 and 180' });
    }

    const url = `${OPEN_METEO_API}?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
    const response = await fetch(url);

    if (!response.ok) {
      const errorText = await response.text();
      return res.status(502).json({ error: `Open-Meteo API error: ${errorText}` });
    }

    const data = await response.json();

    // CORS headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate=300');

    return res.status(200).json(data);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Internal server error';
    return res.status(500).json({ error: message });
  }
}
