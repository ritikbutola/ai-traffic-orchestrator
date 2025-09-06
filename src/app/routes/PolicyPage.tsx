import { useState } from 'react';
import { policyConfig } from '../mocks/seed';

export function PolicyPage() {
  const [cfg, setCfg] = useState(policyConfig);
  return (
    <form
      className="space-y-4 max-w-md"
      onSubmit={(e) => {
        e.preventDefault();
        // TODO: submit to backend
        alert('Saved (mock)');
      }}
    >
      <h1 className="text-lg font-semibold">RL Policy</h1>
      <div className="grid gap-3">
        <label className="flex flex-col gap-1 text-xs">
          <span>Algorithm</span>
          <select
            value={cfg.algo}
            onChange={(e) => setCfg({ ...cfg, algo: e.target.value })}
            className="bg-neutral-900 border border-neutral-700 rounded px-2 py-1 text-sm"
          >
            <option value="DQN">DQN</option>
            <option value="PPO">PPO</option>
          </select>
        </label>
        <label className="flex flex-col gap-1 text-xs">
          <span>Exploration (epsilon)</span>
          <input
            type="number"
            step="0.01"
            value={cfg.exploration}
            onChange={(e) => setCfg({ ...cfg, exploration: parseFloat(e.target.value) })}
            className="bg-neutral-900 border border-neutral-700 rounded px-2 py-1 text-sm"
          />
        </label>
      </div>
      <button
        type="submit"
        className="px-3 py-2 rounded bg-primary-600/40 border border-primary-500 text-sm"
      >
        Save
      </button>
    </form>
  );
}
