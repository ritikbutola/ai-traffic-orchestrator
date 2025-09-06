import { useState } from 'react';
import { vehicles } from '../mocks/seed';

export function VehiclesPage() {
  const [query, setQuery] = useState('');
  const list = vehicles.filter((v) => v.plate.toLowerCase().includes(query.toLowerCase()));
  return (
    <div className="space-y-4">
      <div className="flex gap-2 items-center">
        <input
          value={query}
            onChange={(e) => setQuery(e.target.value)}
          placeholder="Search plate"
          className="bg-neutral-900 border border-neutral-700 rounded px-2 py-1 text-sm"
        />
      </div>
      <div className="grid md:grid-cols-3 gap-3">
        {list.map((v) => (
          <div key={v.plate} className="p-3 rounded border border-neutral-800 bg-neutral-900/50">
            <div className="text-sm font-semibold">{v.plate}</div>
            <div className="text-[10px] text-neutral-400">Violations {v.totalViolations}</div>
            <div className="text-[10px] text-neutral-400">Risk {v.riskScore}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
