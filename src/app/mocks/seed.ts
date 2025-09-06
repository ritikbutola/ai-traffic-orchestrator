import { Intersection, Violation, VehicleProfile, PolicyConfig } from '../types/models';

export const intersections: Intersection[] = [1, 2, 3].map((n) => ({
  id: `i${n}`,
  name: `Intersection ${n}`,
  coords: [28.6 + n * 0.001, 77.2 + n * 0.001],
  lanes: ['N', 'S', 'E', 'W'].map((d, idx) => ({
    id: `i${n}-l${idx}`,
    direction: d,
    currentQueue: 5 + idx * 3,
    avgDelay: 12 + idx * 2,
    occupancyPct: 40 + idx * 10
  }))
}));

function randomPlate(i: number) {
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  return `DL${letters[i]}-${1000 + i}`;
}

export const violations: Violation[] = Array.from({ length: 12 }).map((_, i) => ({
  id: `v${i}`,
  type: ['RED_LIGHT', 'SPEEDING', 'NO_PARKING', 'LANE_BLOCK'][i % 4] as Violation['type'],
  plate: i % 3 === 0 ? randomPlate(i) : undefined,
  plateConfidence: 0.7 + (i % 3) * 0.1,
  vehicleType: ['car', 'bike', 'bus', 'truck'][i % 4] as any,
  evidenceUrl: '/assets/evidence-placeholder.jpg',
  thumbUrl: '/assets/evidence-thumb.jpg',
  speed: 40 + i * 2,
  limit: 50,
  timestamp: new Date(Date.now() - i * 60000).toISOString(),
  location: intersections[i % intersections.length].name,
  status: 'PENDING'
}));

export const vehicles: VehicleProfile[] = Array.from({ length: 5 }).map((_, i) => ({
  plate: randomPlate(i),
  totalViolations: 1 + (i % 5),
  typesCount: { RED_LIGHT: 1, SPEEDING: i % 2, NO_PARKING: i % 3 },
  lastSeen: new Date(Date.now() - i * 3600000).toISOString(),
  riskScore: 40 + i * 10
}));

export const policyConfig: PolicyConfig = {
  algo: 'DQN',
  exploration: 0.1,
  rewardWeights: { delay: 0.5, queue: 0.3, emission: 0.2 },
  minGreen: 8,
  maxCycle: 120
};
