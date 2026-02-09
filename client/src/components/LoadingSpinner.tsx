export default function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center py-16 animate-fade-in">
      <div className="relative">
        <div className="w-12 h-12 border-4 border-surface-700 rounded-full" />
        <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin absolute inset-0" />
      </div>
      <p className="text-surface-400 text-sm mt-4">Fetching weather data...</p>
    </div>
  );
}
