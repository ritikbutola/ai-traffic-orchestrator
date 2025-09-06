export type VehicleKind = 'car' | 'bike' | 'bus' | 'truck';

export interface VehicleDetection {
  id: string;
  kind: VehicleKind;
  plate?: string; // recognized plate if available
  plateConfidence?: number;
  box: [number, number, number, number]; // x,y,w,h in % (0-100)
  confidence: number; // model confidence
  ts: number; // epoch ms
  ttl: number; // ms until expiry (for active set)
}

export interface DetectionStats {
  totalSeen: number; // cumulative across session
  perKind: Record<VehicleKind, number>;
  plates: Record<string, number>; // plate -> occurrences
  lastUpdated: number;
}