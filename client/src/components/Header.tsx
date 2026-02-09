export default function Header() {
  return (
    <header className="bg-surface-900 border-b border-surface-800 sticky top-0 z-50 backdrop-blur-sm bg-opacity-90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Title */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-primary-600 rounded-lg flex items-center justify-center text-lg">
              ⛅
            </div>
            <div>
              <h1 className="text-lg font-semibold text-white leading-tight">
                Weather Dashboard
              </h1>
              <p className="text-xs text-surface-400 leading-tight">
                CSIR — Real-time IoT Weather Data
              </p>
            </div>
          </div>

          {/* Tech badges */}
          <div className="hidden sm:flex items-center gap-2">
            <span className="badge-info">React</span>
            <span className="badge-info">Express.js</span>
            <span className="badge-info">MQTT</span>
            <span className="badge-info">Docker</span>
          </div>
        </div>
      </div>
    </header>
  );
}
