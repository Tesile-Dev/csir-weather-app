import type { MqttStatus } from '../types/weather';

interface LiveIndicatorProps {
  enabled: boolean;
  status: MqttStatus;
  onToggle: () => void;
}

const STATUS_CONFIG: Record<MqttStatus, { label: string; dotClass: string; badgeClass: string }> = {
  disconnected: { label: 'Off', dotClass: 'bg-surface-500', badgeClass: 'badge bg-surface-700 text-surface-400 border border-surface-600' },
  connecting: { label: 'Connecting...', dotClass: 'bg-amber-400 animate-pulse', badgeClass: 'badge-warning' },
  connected: { label: 'Live', dotClass: 'bg-emerald-400 animate-pulse-slow', badgeClass: 'badge-success' },
  error: { label: 'Error', dotClass: 'bg-red-400', badgeClass: 'badge-error' },
};

export default function LiveIndicator({ enabled, status, onToggle }: LiveIndicatorProps) {
  const config = STATUS_CONFIG[status];

  return (
    <button
      onClick={onToggle}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-all duration-200 text-sm font-medium ${
        enabled
          ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20'
          : 'bg-surface-800 border-surface-600 text-surface-400 hover:bg-surface-700'
      }`}
    >
      <span className={`w-2 h-2 rounded-full ${config.dotClass}`} />
      <span>MQTT {config.label}</span>
    </button>
  );
}
