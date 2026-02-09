/**
 * Weather Data Type Definitions
 * Based on the Open-Meteo API response structure
 * API: https://api.open-meteo.com/v1/forecast?latitude=-25.75&longitude=28.19&current_weather=true
 */

/** Current weather data from Open-Meteo API */
export interface CurrentWeather {
  temperature: number;
  windspeed: number;
  winddirection: number;
  weathercode: number;
  is_day: number;
  time: string;
}

/** Full API response from Open-Meteo */
export interface OpenMeteoResponse {
  latitude: number;
  longitude: number;
  generationtime_ms: number;
  utc_offset_seconds: number;
  timezone: string;
  timezone_abbreviation: string;
  elevation: number;
  current_weather: CurrentWeather;
  current_weather_units: CurrentWeatherUnits;
}

/** Units for current weather fields */
export interface CurrentWeatherUnits {
  time: string;
  interval: string;
  temperature: string;
  windspeed: string;
  winddirection: string;
  is_day: string;
  weathercode: string;
}

/** Location preset for the location selector */
export interface LocationPreset {
  name: string;
  label: string;
  latitude: number;
  longitude: number;
}

/** View mode toggle options */
export type ViewMode = 'grid' | 'tree';

/** MQTT connection status */
export type MqttStatus = 'disconnected' | 'connecting' | 'connected' | 'error';

/** MQTT weather message (simulated IoT sensor data) */
export interface MqttWeatherMessage {
  topic: string;
  timestamp: string;
  sensorId: string;
  data: CurrentWeather;
  location: {
    latitude: number;
    longitude: number;
    name: string;
  };
}

/** Weather code to description/icon mapping */
export interface WeatherCodeInfo {
  description: string;
  icon: string;
}

/** Map of WMO weather codes to descriptions */
export const WEATHER_CODES: Record<number, WeatherCodeInfo> = {
  0: { description: 'Clear sky', icon: '☀️' },
  1: { description: 'Mainly clear', icon: '🌤️' },
  2: { description: 'Partly cloudy', icon: '⛅' },
  3: { description: 'Overcast', icon: '☁️' },
  45: { description: 'Foggy', icon: '🌫️' },
  48: { description: 'Depositing rime fog', icon: '🌫️' },
  51: { description: 'Light drizzle', icon: '🌦️' },
  53: { description: 'Moderate drizzle', icon: '🌦️' },
  55: { description: 'Dense drizzle', icon: '🌧️' },
  61: { description: 'Slight rain', icon: '🌦️' },
  63: { description: 'Moderate rain', icon: '🌧️' },
  65: { description: 'Heavy rain', icon: '🌧️' },
  71: { description: 'Slight snowfall', icon: '🌨️' },
  73: { description: 'Moderate snowfall', icon: '🌨️' },
  75: { description: 'Heavy snowfall', icon: '❄️' },
  80: { description: 'Slight rain showers', icon: '🌦️' },
  81: { description: 'Moderate rain showers', icon: '🌧️' },
  82: { description: 'Violent rain showers', icon: '⛈️' },
  95: { description: 'Thunderstorm', icon: '⛈️' },
  96: { description: 'Thunderstorm with slight hail', icon: '⛈️' },
  99: { description: 'Thunderstorm with heavy hail', icon: '⛈️' },
};
