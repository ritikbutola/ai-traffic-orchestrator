import { ReactNode, useCallback, useEffect } from 'react';
import { intersections, violations, vehicles, policyConfig } from './seed';
import { RealtimeEvent } from '../types/models';
import { useRealtimeConnectionStore } from '../state/realtime';
import { VehicleDetection } from '../types/detection';

// Simple in-page mock WebSocket using BroadcastChannel fallback
class MockWS {
  onopen?: () => void;
  onclose?: () => void;
  onmessage?: (ev: MessageEvent) => void;
  closed = false;
  constructor() {
    setTimeout(() => this.onopen && this.onopen(), 100);
  }
  send(_: string) {}
  close() {
    this.closed = true;
    this.onclose && this.onclose();
  }
}

function startEmitter(cb: (e: RealtimeEvent) => void) {
  let t = 0;
  const id = setInterval(() => {
    t++;
    const lane = intersections[0].lanes[0];
    cb({
      type: 'traffic.update',
      intersectionId: intersections[0].id,
      lanes: [
        {
          laneId: lane.id,
          vehCount60s: 20 + (t % 5),
          queueEst: lane.currentQueue + (t % 3),
            avgWait: lane.avgDelay + (t % 4),
          occupancyPct: lane.occupancyPct + (t % 10)
        }
      ]
    });
    if (t % 5 === 0) {
      cb({
        type: 'rl.decision',
        intersectionId: intersections[0].id,
        decision: {
          action: ['EXTEND_GREEN', 'SWITCH_PHASE', 'HOLD'][t % 3],
          reward: Math.random() * 2 - 1,
          features: { queue: Math.random() * 30, delay: Math.random() * 10 },
          decidedAt: new Date().toISOString()
        }
      });
    }
  }, 2500);
  return () => clearInterval(id);
}

function startDetectionSimulator(ingest: (d: VehicleDetection[]) => void) {
  const kinds: VehicleDetection['kind'][] = ['car', 'bike', 'bus', 'truck'];
  let seq = 0;
  const id = setInterval(() => {
    const batch: VehicleDetection[] = Array.from({ length: 1 + (seq % 3) }).map(() => {
      const kind = kinds[Math.floor(Math.random() * kinds.length)];
      const plate = Math.random() < 0.4 ? `DL-${Math.floor(1000 + Math.random() * 9000)}` : undefined;
      return {
        id: `d${seq++}`,
        kind,
        plate,
        plateConfidence: plate ? 0.75 + Math.random() * 0.2 : undefined,
        box: [Math.random() * 70, Math.random() * 60, 20 + Math.random() * 20, 10 + Math.random() * 15],
        confidence: 0.6 + Math.random() * 0.35,
        ts: Date.now(),
        ttl: 8000
      } satisfies VehicleDetection;
    });
    ingest(batch);
  }, 2500);
  return () => clearInterval(id);
}

export function MockServerProvider({ children }: { children: ReactNode }) {
  const { setStatus, ingestDetections } = useRealtimeConnectionStore();
  const handleEvent = useCallback((e: RealtimeEvent) => {
    window.dispatchEvent(new CustomEvent('realtime-event', { detail: e }));
  }, []);

  useEffect(() => {
    const ws = new MockWS();
    ws.onopen = () => setStatus('open');
    ws.onclose = () => setStatus('closed');
    const stop = startEmitter(handleEvent);
    const stopDet = startDetectionSimulator(ingestDetections);
    return () => {
      stop();
      stopDet();
      ws.close();
    };
  }, [handleEvent, setStatus, ingestDetections]);

  // Mock fetch override
  // @ts-expect-error augment
  window.mockGet = (url: string) => {
    if (url.startsWith('/api/intersections')) return intersections;
    if (url.startsWith('/api/violations')) return violations;
    if (url.startsWith('/api/vehicles/')) {
      const plate = url.split('/').pop();
      return vehicles.find((v) => v.plate === plate);
    }
    if (url.startsWith('/api/policy')) return policyConfig;
    if (url.startsWith('/api/audit')) return [
      { id: 'e1', ts: new Date().toISOString(), type: 'POLICY_CHANGE', message: 'Exploration -> 0.1' }
    ];
    return null;
  };

  return <>{children}</>;
}
