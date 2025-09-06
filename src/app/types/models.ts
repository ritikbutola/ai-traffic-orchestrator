// Core domain models & shared interfaces
export interface Lane {
  id: string;
  direction: string;
  currentQueue: number;
  avgDelay: number;
  occupancyPct: number;
}

export interface Intersection {
  id: string;
  name: string;
  coords: [number, number];
  lanes: Lane[];
}

export interface SignalPhase {
  phaseId: string;
  startTs: string;
  endTs: string;
  lanesGreen: string[];
}

export interface RLDecision {
  action: string; // EXTEND_GREEN | SWITCH_PHASE | HOLD
  reward: number;
  features: Record<string, number>;
  decidedAt: string;
}

export type ViolationStatus = 'PENDING' | 'ISSUED' | 'DISMISSED';

export interface Violation {
  id: string;
  type: 'RED_LIGHT' | 'SPEEDING' | 'NO_PARKING' | 'LANE_BLOCK';
  plate?: string;
  plateConfidence?: number;
  vehicleType?: 'car' | 'bike' | 'bus' | 'truck';
  evidenceUrl: string;
  thumbUrl: string;
  speed?: number;
  limit?: number;
  timestamp: string;
  location: string;
  status: ViolationStatus;
}

export interface VehicleProfile {
  plate: string;
  totalViolations: number;
  typesCount: Record<string, number>;
  lastSeen: string;
  riskScore: number;
}

export interface PredictionPoint {
  ts: string;
  laneId: string;
  predictedQueue: number;
}

export interface PolicyConfig {
  algo: string; // DQN | PPO
  exploration: number;
  rewardWeights: { delay: number; queue: number; emission: number };
  minGreen: number;
  maxCycle: number;
}

export interface RealtimeTrafficLaneUpdate {
  laneId: string;
  vehCount60s: number;
  queueEst: number;
  avgWait: number;
  occupancyPct: number;
}

export interface TrafficUpdateEvent {
  type: 'traffic.update';
  intersectionId: string;
  lanes: RealtimeTrafficLaneUpdate[];
}

export interface SignalUpdateEvent {
  type: 'signal.update';
  intersectionId: string;
  currentPhase: SignalPhase;
  nextPhase?: SignalPhase;
}

export interface RLDecisionEvent {
  type: 'rl.decision';
  intersectionId: string;
  decision: RLDecision;
}

export interface ViolationNewEvent {
  type: 'violation.new';
  violation: Violation;
}

export interface PredictionUpdateEvent {
  type: 'prediction.update';
  lanePredictions: PredictionPoint[];
}

export type RealtimeEvent =
  | TrafficUpdateEvent
  | SignalUpdateEvent
  | RLDecisionEvent
  | ViolationNewEvent
  | PredictionUpdateEvent;
