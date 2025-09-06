import { violations } from '../mocks/seed';
import { useIntersections } from '../hooks/useData';

export function DashboardPage() {
  const { data: intersections = [] } = useIntersections();
  const allLanes = intersections.flatMap((i) => i.lanes);
  const avgDelay = allLanes.length
    ? (allLanes.reduce((a, l) => a + l.avgDelay, 0) / allLanes.length).toFixed(1)
    : '—';

  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-4">
        <StatCard label="Avg Delay (s)" value={avgDelay} />
        <StatCard label="Throughput veh/min" value={220} />
        <StatCard label="Green Optimization %" value={78} />
        <StatCard label="Predicted Peak" value="17:30" />
      </section>
      <section>
        <h2 className="text-sm font-semibold mb-2 tracking-wide text-neutral-300">Active Incidents</h2>
        <div className="grid md:grid-cols-3 gap-3">
          {violations.slice(0, 5).map((v) => (
            <div key={v.id} className="p-3 rounded border border-neutral-800 bg-neutral-900/50">
              <div className="text-xs text-neutral-400">{v.type}</div>
              <div className="text-sm font-medium">{v.location}</div>
              <div className="text-[10px] mt-1 text-neutral-500">{new Date(v.timestamp).toLocaleTimeString()}</div>
            </div>
          ))}
        </div>
      </section>
      <section>
        <h2 className="text-sm font-semibold mb-2 tracking-wide text-neutral-300">Congestion Heat</h2>
        <div className="grid grid-cols-6 md:w-1/2 gap-1">
          {intersections.map((i) => {
            const occupancy =
              i.lanes.reduce((a, l) => a + l.occupancyPct, 0) / i.lanes.length;
            const col = occupancy > 75 ? 'bg-rose-600' : occupancy > 55 ? 'bg-amber-500' : 'bg-emerald-600';
            return (
              <div
                key={i.id}
                title={`${i.name} ${occupancy.toFixed(0)}%`}
                className={`aspect-square rounded-sm ${col} flex items-center justify-center text-[10px] font-semibold`}
              >
                {occupancy.toFixed(0)}%
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="p-4 rounded-xl glass-light dark:glass border border-white/10 shadow-sm">
      <div className="text-[10px] uppercase tracking-wide text-neutral-500 dark:text-neutral-400">
        {label}
      </div>
      <div className="text-xl font-semibold mt-1">{value}</div>
    </div>
  );
}
