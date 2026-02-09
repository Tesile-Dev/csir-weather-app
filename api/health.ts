import type { VercelRequest, VercelResponse } from '@vercel/node';

/**
 * Vercel Serverless Function — Health Check
 * GET /api/health
 */
export default function handler(_req: VercelRequest, res: VercelResponse) {
  res.status(200).json({
    status: 'ok',
    service: 'csir-weather-server',
    platform: 'vercel',
    timestamp: new Date().toISOString(),
  });
}
