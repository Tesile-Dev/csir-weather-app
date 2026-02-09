const OPEN_METEO_API = process.env.OPEN_METEO_API || 'https://api.open-meteo.com/v1/forecast';

/**
 * Fetch current weather data from the Open-Meteo API
 * This is the API endpoint specified in the CSIR EOI:
 * https://api.open-meteo.com/v1/forecast?latitude=-25.75&longitude=28.19&current_weather=true
 */
export interface WeatherApiResponse {
  latitude: number;
  longitude: number;
  generationtime_ms: number;
  utc_offset_seconds: number;
  timezone: string;
  timezone_abbreviation: string;
  elevation: number;
  current_weather: {
    temperature: number;
    windspeed: number;
    winddirection: number;
    weathercode: number;
    is_day: number;
    time: string;
  };
}

export async function fetchWeatherFromApi(
  latitude: number = -25.75,
  longitude: number = 28.19
): Promise<WeatherApiResponse> {
  const url = `${OPEN_METEO_API}?latitude=${latitude}&longitude=${longitude}&current_weather=true`;

  console.log(`[Weather Service] Fetching: ${url}`);

  const response = await fetch(url);

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Open-Meteo API error (${response.status}): ${errorText}`);
  }

  const data = await response.json() as WeatherApiResponse;
  console.log(`[Weather Service] Data received for (${latitude}, ${longitude})`);

  return data;
}
