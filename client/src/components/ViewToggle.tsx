import type { ViewMode } from '../types/weather';

interface ViewToggleProps {
  mode: ViewMode;
  onChange: (mode: ViewMode) => void;
}

export default function ViewToggle({ mode, onChange }: ViewToggleProps) {
  return (
    <div className="flex bg-surface-800 border border-surface-700 rounded-lg p-1">
      <button
        onClick={() => onChange('grid')}
        className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all duration-200 ${
          mode === 'grid'
            ? 'bg-primary-600 text-white shadow-sm'
            : 'text-surface-400 hover:text-white'
        }`}
      >
        📊 Grid
      </button>
      <button
        onClick={() => onChange('tree')}
        className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all duration-200 ${
          mode === 'tree'
            ? 'bg-primary-600 text-white shadow-sm'
            : 'text-surface-400 hover:text-white'
        }`}
      >
        🌳 Tree
      </button>
    </div>
  );
}
