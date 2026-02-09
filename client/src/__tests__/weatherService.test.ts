import { describe, it, expect, vi, beforeEach } from 'vitest';
import { fetchWeatherData } from '../services/weatherService';

// Mock the global fetch
const mockFetch = vi.fn();
global.fetch = mockFetch;

const mockApiResponse = {
  latitude: -25.75,
  longitude: 28.25,
  generationtime_ms: 0.05,
  utc_offset_seconds: 0,
  timezone: 'GMT',
  timezone_abbreviation: 'GMT',
  elevation: 1327,
  current_weather: {
    temperature: 28.5,
    windspeed: 12.3,
    winddirection: 180,
    weathercode: 2,
    is_day: 1,
    time: '2026-02-09T14:00',
  },
  current_weather_units: {
    time: 'iso8601',
    interval: 'seconds',
    temperature: '°C',
    windspeed: 'km/h',
    winddirection: '°',
    is_day: '',
    weathercode: 'wmo code',
  },
};

beforeEach(() => {
  mockFetch.mockClear();
});

describe('weatherService', () => {
  describe('fetchWeatherData', () => {
    it('should call the correct API endpoint with coordinates', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockApiResponse,
      });

      await fetchWeatherData(-25.75, 28.19);

      expect(mockFetch).toHaveBeenCalledWith('/api/weather?lat=-25.75&lon=28.19');
    });

    it('should return weather data on success', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockApiResponse,
      });

      const data = await fetchWeatherData(-25.75, 28.19);

      expect(data).toEqual(mockApiResponse);
      expect(data.current_weather.temperature).toBe(28.5);
    });

    it('should throw an error on API failure', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 500,
        text: async () => 'Internal Server Error',
      });

      await expect(fetchWeatherData(-25.75, 28.19)).rejects.toThrow('API Error (500)');
    });

    it('should construct URL with different coordinates', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockApiResponse,
      });

      await fetchWeatherData(-33.93, 18.42);

      expect(mockFetch).toHaveBeenCalledWith('/api/weather?lat=-33.93&lon=18.42');
    });
  });
});
