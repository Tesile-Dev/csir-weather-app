import Header from './Header';
import WeatherDashboard from './WeatherDashboard';

export default function App() {
  return (
    <div className="min-h-screen bg-surface-950">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <WeatherDashboard />
      </main>
      <footer className="text-center text-surface-500 text-sm py-6 border-t border-surface-800">
        <p>CSIR Weather Dashboard &mdash; Developed by Tesile Solutions (Pty) Ltd</p>
        <p className="mt-1 text-surface-600">EOI No. 8121/10/02/2026</p>
      </footer>
    </div>
  );
}
