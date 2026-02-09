import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from '../components/App';

describe('App', () => {
  it('renders the header with app title', () => {
    render(<App />);
    expect(screen.getByText('Weather Dashboard')).toBeInTheDocument();
  });

  it('renders the CSIR subtitle', () => {
    render(<App />);
    expect(screen.getByText(/Real-time IoT Weather Data/i)).toBeInTheDocument();
  });

  it('renders the footer with Tesile Solutions credit', () => {
    render(<App />);
    expect(screen.getByText(/Developed by Tesile Solutions/i)).toBeInTheDocument();
  });

  it('renders the Fetch Weather button', () => {
    render(<App />);
    const button = screen.getByRole('button', { name: /Fetch Weather/i });
    expect(button).toBeInTheDocument();
  });

  it('renders the location selector with Pretoria default', () => {
    render(<App />);
    const select = screen.getByRole('combobox');
    expect(select).toBeInTheDocument();
    expect(select).toHaveValue('pretoria');
  });

  it('renders the empty state message before fetching', () => {
    render(<App />);
    expect(screen.getByText('Select a location and fetch weather data')).toBeInTheDocument();
  });

  it('renders the Grid and Tree view toggle buttons', () => {
    render(<App />);
    expect(screen.getByText(/Grid/i)).toBeInTheDocument();
    expect(screen.getByText(/Tree/i)).toBeInTheDocument();
  });

  it('renders the MQTT live toggle button', () => {
    render(<App />);
    expect(screen.getByText(/MQTT Off/i)).toBeInTheDocument();
  });
});
