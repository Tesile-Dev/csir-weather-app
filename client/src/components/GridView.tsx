import type { OpenMeteoResponse } from '../types/weather';
import {
  getWeatherInfo,
  formatTemperature,
  formatWindSpeed,
  formatWindDirection,
  formatTimestamp,
} from '../utils/formatters';

interface GridViewProps {
  data: OpenMeteoResponse;
}

export default function GridView({ data }: GridViewProps) {
  const weather = data.current_weather;
  const weatherInfo = getWeatherInfo(weather.weathercode);

  const cards = [
    {
      label: 'Temperature',
      value: formatTemperature(weather.temperature),
      icon: '🌡️',
      color: weather.temperature > 30 ? 'text-red-400' : weather.temperature < 10 ? 'text-blue-400' : 'text-emerald-400',
    },
    {
      label: 'Condition',
      value: weatherInfo.description,
      icon: weatherInfo.icon,
      color: 'text-primary-400',
    },
    {
      label: 'Wind Speed',
      value: formatWindSpeed(weather.windspeed),
      icon: '💨',
      color: weather.windspeed > 30 ? 'text-amber-400' : 'text-surface-200',
    },
    {
      label: 'Wind Direction',
      value: formatWindDirection(weather.winddirection),
      icon: '🧭',
      color: 'text-surface-200',
    },
    {
      label: 'Day / Night',
      value: weather.is_day ? 'Daytime' : 'Nighttime',
      icon: weather.is_day ? '☀️' : '🌙',
      color: weather.is_day ? 'text-amber-400' : 'text-indigo-400',
    },
    {
      label: 'Observation Time',
      value: formatTimestamp(weather.time),
      icon: '🕐',
      color: 'text-surface-300',
    },
  ];

  const metaCards = [
    { label: 'Latitude', value: `${data.latitude}°` },
    { label: 'Longitude', value: `${data.longitude}°` },
    { label: 'Elevation', value: `${data.elevation}m` },
    { label: 'Timezone', value: data.timezone_abbreviation },
  ];

  return (
    <div className="space-y-6">
      {/* Main Weather Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map((card) => (
          <div key={card.label} className="card group">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-surface-400 text-sm font-medium">{card.label}</p>
                <p className={`text-2xl font-bold mt-1 ${card.color}`}>{card.value}</p>
              </div>
              <span className="text-3xl opacity-80 group-hover:scale-110 transition-transform">
                {card.icon}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Location Metadata */}
      <div className="card">
        <h3 className="text-sm font-semibold text-surface-400 uppercase tracking-wider mb-3">
          Location Metadata
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {metaCards.map((meta) => (
            <div key={meta.label}>
              <p className="text-xs text-surface-500">{meta.label}</p>
              <p className="text-sm font-medium text-surface-200 mt-0.5">{meta.value}</p>
            </div>
          ))}
        </div>
        <p className="text-xs text-surface-600 mt-3">
          API Response Time: {data.generationtime_ms.toFixed(2)}ms
        </p>
      </div>
    </div>
  );
}
