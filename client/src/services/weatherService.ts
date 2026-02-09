import type { OpenMeteoResponse } from '../types/weather';

const API_BASE = '/api';

/**
 * Fetch current weather data from the backend API
 */
export async function fetchWeatherData(
  latitude: number,
  longitude: number
): Promise<OpenMeteoResponse> {
  const url = `${API_BASE}/weather?lat=${latitude}&lon=${longitude}`;

  const response = await fetch(url);

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(`API Error (${response.status}): ${errorBody}`);
  }

  const data: OpenMeteoResponse = await response.json();
  return data;
}

/**
 * Health check for the backend server
 */
export async function checkServerHealth(): Promise<boolean> {
  try {
    const response = await fetch(`${API_BASE}/health`);
    return response.ok;
  } catch {
    return false;
  }
}
