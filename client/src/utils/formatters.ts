import { WEATHER_CODES } from '../types/weather';
import type { WeatherCodeInfo } from '../types/weather';

/**
 * Get weather description and icon from WMO weather code
 */
export function getWeatherInfo(code: number): WeatherCodeInfo {
  return WEATHER_CODES[code] || { description: 'Unknown', icon: '❓' };
}

/**
 * Format temperature with unit
 */
export function formatTemperature(temp: number, unit = '°C'): string {
  return `${temp.toFixed(1)}${unit}`;
}

/**
 * Format wind speed with unit
 */
export function formatWindSpeed(speed: number, unit = 'km/h'): string {
  return `${speed.toFixed(1)} ${unit}`;
}

/**
 * Format wind direction degrees to compass direction
 */
export function formatWindDirection(degrees: number): string {
  const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE',
                       'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  const index = Math.round(degrees / 22.5) % 16;
  return `${directions[index]} (${degrees}°)`;
}

/**
 * Format ISO timestamp to human-readable local time
 */
export function formatTimestamp(isoString: string): string {
  const date = new Date(isoString);
  return date.toLocaleString('en-ZA', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}

/**
 * Format the "last updated" relative time
 */
export function formatRelativeTime(isoString: string): string {
  const now = new Date();
  const then = new Date(isoString);
  const diffSeconds = Math.floor((now.getTime() - then.getTime()) / 1000);

  if (diffSeconds < 10) return 'just now';
  if (diffSeconds < 60) return `${diffSeconds}s ago`;
  if (diffSeconds < 3600) return `${Math.floor(diffSeconds / 60)}m ago`;
  return formatTimestamp(isoString);
}
