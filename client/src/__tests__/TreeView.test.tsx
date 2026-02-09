import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import TreeView from '../components/TreeView';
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

describe('TreeView', () => {
  it('renders the tree view heading', () => {
    render(<TreeView data={mockData} />);
    expect(screen.getByText('Interactive JSON Tree View')).toBeInTheDocument();
  });

  it('renders the root response node', () => {
    render(<TreeView data={mockData} />);
    expect(screen.getByText('response')).toBeInTheDocument();
  });

  it('renders expandable child nodes', () => {
    render(<TreeView data={mockData} />);
    // Root is open by default, so first-level keys should be visible
    expect(screen.getByText('latitude')).toBeInTheDocument();
    expect(screen.getByText('longitude')).toBeInTheDocument();
    expect(screen.getByText('current_weather')).toBeInTheDocument();
  });

  it('shows numeric values with correct formatting', () => {
    render(<TreeView data={mockData} />);
    expect(screen.getByText('-25.75')).toBeInTheDocument();
    expect(screen.getByText('28.25')).toBeInTheDocument();
  });

  it('can collapse and expand nodes by clicking', () => {
    render(<TreeView data={mockData} />);

    // current_weather should be visible (root is open by default)
    const currentWeatherNode = screen.getByText('current_weather');
    expect(currentWeatherNode).toBeInTheDocument();

    // Click to collapse the root
    const rootNode = screen.getByText('response');
    fireEvent.click(rootNode);

    // After collapse, child nodes should not be visible
    expect(screen.queryByText('latitude')).not.toBeInTheDocument();
  });
});
