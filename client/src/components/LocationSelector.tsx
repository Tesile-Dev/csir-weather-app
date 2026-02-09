import { useState } from 'react';
import type { LocationPreset } from '../types/weather';

const LOCATIONS: LocationPreset[] = [
  { name: 'pretoria', label: 'Pretoria (CSIR)', latitude: -25.75, longitude: 28.19 },
  { name: 'johannesburg', label: 'Johannesburg', latitude: -26.20, longitude: 28.04 },
  { name: 'cape-town', label: 'Cape Town', latitude: -33.93, longitude: 18.42 },
  { name: 'durban', label: 'Durban', latitude: -29.86, longitude: 31.02 },
  { name: 'bloemfontein', label: 'Bloemfontein', latitude: -29.09, longitude: 26.16 },
];

interface LocationSelectorProps {
  onFetch: (lat: number, lon: number) => void;
  loading: boolean;
}

export default function LocationSelector({ onFetch, loading }: LocationSelectorProps) {
  const [selected, setSelected] = useState<LocationPreset>(LOCATIONS[0]);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const location = LOCATIONS.find((l) => l.name === e.target.value);
    if (location) setSelected(location);
  };

  const handleFetch = () => {
    onFetch(selected.latitude, selected.longitude);
  };

  return (
    <div className="flex items-center gap-3">
      <select
        value={selected.name}
        onChange={handleChange}
        className="bg-surface-800 border border-surface-600 text-white rounded-lg px-4 py-2.5 
                   text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
                   cursor-pointer"
      >
        {LOCATIONS.map((loc) => (
          <option key={loc.name} value={loc.name}>
            {loc.label}
          </option>
        ))}
      </select>

      <button
        onClick={handleFetch}
        disabled={loading}
        className="btn-primary flex items-center gap-2"
      >
        {loading ? (
          <>
            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Fetching...
          </>
        ) : (
          <>
            🔄 Fetch Weather
          </>
        )}
      </button>
    </div>
  );
}
