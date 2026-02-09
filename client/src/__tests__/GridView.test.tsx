import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import GridView from '../components/GridView';
import type { OpenMeteoResponse } from '../types/weather';

const mockData: OpenMeteoResponse = {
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

describe('GridView', () => {
  it('renders temperature card', () => {
    render(<GridView data={mockData} />);
    expect(screen.getByText('Temperature')).toBeInTheDocument();
    expect(screen.getByText('28.5°C')).toBeInTheDocument();
  });

  it('renders weather condition', () => {
    render(<GridView data={mockData} />);
    expect(screen.getByText('Condition')).toBeInTheDocument();
    expect(screen.getByText('Partly cloudy')).toBeInTheDocument();
  });

  it('renders wind speed', () => {
    render(<GridView data={mockData} />);
    expect(screen.getByText('Wind Speed')).toBeInTheDocument();
    expect(screen.getByText('12.3 km/h')).toBeInTheDocument();
  });

  it('renders wind direction as compass', () => {
    render(<GridView data={mockData} />);
    expect(screen.getByText('Wind Direction')).toBeInTheDocument();
    expect(screen.getByText('S (180°)')).toBeInTheDocument();
  });

  it('renders daytime indicator', () => {
    render(<GridView data={mockData} />);
    expect(screen.getByText('Daytime')).toBeInTheDocument();
  });

  it('renders location metadata section', () => {
    render(<GridView data={mockData} />);
    expect(screen.getByText('Location Metadata')).toBeInTheDocument();
    expect(screen.getByText('-25.75°')).toBeInTheDocument();
    expect(screen.getByText('1327m')).toBeInTheDocument();
  });
});
