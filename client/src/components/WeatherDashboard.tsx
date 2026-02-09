import { useState } from 'react';
import type { ViewMode, OpenMeteoResponse } from '../types/weather';
import LocationSelector from './LocationSelector';
import ViewToggle from './ViewToggle';
import GridView from './GridView';
import TreeView from './TreeView';
import LiveIndicator from './LiveIndicator';
import LoadingSpinner from './LoadingSpinner';
import { useWeatherApi } from '../hooks/useWeatherApi';
import { useMqtt } from '../hooks/useMqtt';

export default function WeatherDashboard() {
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [liveEnabled, setLiveEnabled] = useState(false);

  const {
    data,
    loading,
    error,
    lastUpdated,
    fetchWeather,
    setData,
  } = useWeatherApi();

  const { status: mqttStatus } = useMqtt({
    enabled: liveEnabled,
    onMessage: (weatherData: OpenMeteoResponse) => {
      setData(weatherData);
    },
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Controls Row */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <LocationSelector onFetch={fetchWeather} loading={loading} />
        <div className="flex items-center gap-3">
          <LiveIndicator
            enabled={liveEnabled}
            status={mqttStatus}
            onToggle={() => setLiveEnabled(!liveEnabled)}
          />
          <ViewToggle mode={viewMode} onChange={setViewMode} />
        </div>
      </div>

      {/* Error State */}
      {error && (
        <div className="card border-red-500/30 bg-red-500/5 text-red-400 text-sm">
          <p className="font-medium">Failed to fetch weather data</p>
          <p className="text-red-400/70 mt-1">{error}</p>
        </div>
      )}

      {/* Loading State */}
      {loading && <LoadingSpinner />}

      {/* Data Display */}
      {data && !loading && (
        <div className="animate-slide-up">
          {lastUpdated && (
            <p className="text-xs text-surface-500 mb-4">
              Last updated: {lastUpdated}
            </p>
          )}
          {viewMode === 'grid' ? (
            <GridView data={data} />
          ) : (
            <TreeView data={data} />
          )}
        </div>
      )}

      {/* Empty State */}
      {!data && !loading && !error && (
        <div className="card text-center py-16">
          <p className="text-4xl mb-4">🌍</p>
          <p className="text-surface-400 text-lg">Select a location and fetch weather data</p>
          <p className="text-surface-600 text-sm mt-2">
            Data is sourced from the Open-Meteo API via our Express.js backend
          </p>
        </div>
      )}
    </div>
  );
}
