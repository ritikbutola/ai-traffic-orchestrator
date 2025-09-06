import { create } from 'zustand';
import { VehicleDetection, DetectionStats } from '../types/detection';

interface RealtimeState {
  status: 'connecting' | 'open' | 'closed';
  setStatus: (s: RealtimeState['status']) => void;
  detections: VehicleDetection[];
  stats: DetectionStats;
  ingestDetections: (d: VehicleDetection[]) => void;
}

export const useRealtimeConnectionStore = create<RealtimeState>((set) => ({
  status: 'connecting',
  detections: [],
  stats: {
    totalSeen: 0,
    perKind: { car: 0, bike: 0, bus: 0, truck: 0 },
    plates: {},
    lastUpdated: Date.now()
  },
  setStatus: (s) => set({ status: s }),
  ingestDetections: (d) =>
    set((state) => {
      const now = Date.now();
      // expire old
      const active = state.detections.filter((ex) => ex.ts + ex.ttl > now);
      // merge new (simplified: append)
      const merged = [...active, ...d];
      // stats accumulation
      const perKind = { ...state.stats.perKind };
      const plates = { ...state.stats.plates };
      d.forEach((det) => {
        perKind[det.kind]++;
        if (det.plate) plates[det.plate] = (plates[det.plate] || 0) + 1;
      });
      return {
        detections: merged,
        stats: {
          totalSeen: state.stats.totalSeen + d.length,
            perKind,
          plates,
          lastUpdated: now
        }
      };
    })
}));
