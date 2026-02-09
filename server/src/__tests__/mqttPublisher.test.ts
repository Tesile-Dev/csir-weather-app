import { fetchWeatherFromApi } from '../services/weatherService';

describe('Weather Service', () => {
  it('should fetch weather data from Open-Meteo API', async () => {
    const data = await fetchWeatherFromApi(-25.75, 28.19);

    expect(data).toHaveProperty('latitude');
    expect(data).toHaveProperty('longitude');
    expect(data).toHaveProperty('current_weather');
    expect(data.current_weather).toHaveProperty('temperature');
    expect(data.current_weather).toHaveProperty('windspeed');
    expect(data.current_weather).toHaveProperty('weathercode');
    expect(typeof data.current_weather.temperature).toBe('number');
  }, 15000);

  it('should return data for different coordinates', async () => {
    const data = await fetchWeatherFromApi(-33.93, 18.42);

    expect(data).toHaveProperty('current_weather');
    expect(data.latitude).toBeCloseTo(-34, 0);
    expect(typeof data.current_weather.temperature).toBe('number');
  }, 15000);

  it('should include elevation and timezone metadata', async () => {
    const data = await fetchWeatherFromApi(-25.75, 28.19);

    expect(data).toHaveProperty('elevation');
    expect(data).toHaveProperty('timezone');
    expect(data).toHaveProperty('timezone_abbreviation');
    expect(data).toHaveProperty('generationtime_ms');
    expect(typeof data.elevation).toBe('number');
    expect(typeof data.generationtime_ms).toBe('number');
  }, 15000);
});
