import { useState } from 'react';
import { useViolations } from '../hooks/useData';

const tabs = [
  { key: 'ALL', label: 'All' },
  { key: 'RED_LIGHT', label: 'Red Light' },
  { key: 'SPEEDING', label: 'Speeding' },
  { key: 'NO_PARKING', label: 'No Parking' },
  { key: 'LANE_BLOCK', label: 'Lane Block' }
];

export function ViolationsPage() {
  const [tab, setTab] = useState('ALL');
  const { data, isLoading } = useViolations({});
  const filtered = (data || []).filter((v) => tab === 'ALL' || v.type === tab);
  return (
    <div className="space-y-4">
      <div className="flex gap-2 flex-wrap">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`px-3 py-1 rounded text-xs border ${
              tab === t.key
                ? 'bg-primary-600/30 border-primary-500 text-primary-300'
                : 'border-neutral-700 hover:bg-neutral-800'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="overflow-auto border border-neutral-800 rounded">
        <table className="w-full text-xs">
          <thead className="bg-neutral-900/50 text-neutral-400">
            <tr>
              <th className="text-left p-2 font-medium">Type</th>
              <th className="text-left p-2 font-medium">Plate</th>
              <th className="text-left p-2 font-medium">Confidence</th>
              <th className="text-left p-2 font-medium">Location</th>
              <th className="text-left p-2 font-medium">Time</th>
              <th className="text-left p-2 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {isLoading && (
              <tr>
                <td colSpan={6} className="p-4 text-center text-neutral-500">
                  Loading...
                </td>
              </tr>
            )}
            {!isLoading && filtered.map((v) => (
              <tr key={v.id} className="odd:bg-neutral-900/30">
                <td className="p-2">{v.type}</td>
                <td className="p-2">{v.plate ?? '—'}</td>
                <td className="p-2">{(v.plateConfidence ?? 0).toFixed(2)}</td>
                <td className="p-2">{v.location}</td>
                <td className="p-2 whitespace-nowrap">{new Date(v.timestamp).toLocaleTimeString()}</td>
                <td className="p-2">{v.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
