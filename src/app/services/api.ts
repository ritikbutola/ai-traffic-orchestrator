import axios from 'axios';
import { env, useMocks } from '../../config/env';
import { intersections, violations, vehicles, policyConfig } from '../mocks/seed';
import { Intersection, Violation, VehicleProfile, PolicyConfig } from '../types/models';

const http = axios.create({ baseURL: env.VITE_API_BASE });

async function realGet<T>(url: string) {
  const { data } = await http.get<T>(url);
  return data;
}

export const api = {
  async getIntersections(): Promise<Intersection[]> {
    if (useMocks) return intersections;
    return realGet('/intersections');
  },
  async getViolations(params?: { type?: string; status?: string; page?: number }): Promise<Violation[]> {
    if (useMocks) return violations;
    const qs = new URLSearchParams();
    if (params?.type) qs.set('type', params.type);
    if (params?.status) qs.set('status', params.status);
    if (params?.page) qs.set('page', String(params.page));
    return realGet('/violations?' + qs.toString());
  },
  async getVehicle(plate: string): Promise<VehicleProfile | null> {
    if (useMocks) return vehicles.find((v) => v.plate === plate) || null;
    return realGet('/vehicles/' + plate);
  },
  async getPolicy(): Promise<PolicyConfig> {
    if (useMocks) return policyConfig;
    return realGet('/policy');
  }
};