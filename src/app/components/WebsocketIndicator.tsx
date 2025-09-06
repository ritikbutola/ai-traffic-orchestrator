import { useRealtimeConnectionStore } from '../state/realtime';

export function WebsocketIndicator() {
  const { status } = useRealtimeConnectionStore();
  const color =
    status === 'open' ? 'bg-emerald-500' : status === 'connecting' ? 'bg-amber-400' : 'bg-rose-500';
  return (
    <div className="flex items-center gap-1" aria-label={`Connection ${status}`}>
      <span className={`h-2 w-2 rounded-full ${color} animate-pulse`} />
      <span className="uppercase tracking-wide text-[10px]">{status}</span>
    </div>
  );
}
