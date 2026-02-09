import { useState, useCallback } from 'react';
import type { OpenMeteoResponse } from '../types/weather';
import { fetchWeatherData } from '../services/weatherService';
import { formatRelativeTime } from '../utils/formatters';

interface UseWeatherApiReturn {
  data: OpenMeteoResponse | null;
  loading: boolean;
  error: string | null;
  lastUpdated: string | null;
  fetchWeather: (lat: number, lon: number) => void;
  setData: (data: OpenMeteoResponse) => void;
}

export function useWeatherApi(): UseWeatherApiReturn {
  const [data, setData] = useState<OpenMeteoResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);

  const fetchWeather = useCallback(async (lat: number, lon: number) => {
    setLoading(true);
    setError(null);

    try {
      const result = await fetchWeatherData(lat, lon);
      setData(result);
      setLastUpdated(formatRelativeTime(new Date().toISOString()));
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unknown error occurred';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleSetData = useCallback((newData: OpenMeteoResponse) => {
    setData(newData);
    setLastUpdated(formatRelativeTime(new Date().toISOString()));
  }, []);

  return {
    data,
    loading,
    error,
    lastUpdated,
    fetchWeather,
    setData: handleSetData,
  };
}
