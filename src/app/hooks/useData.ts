import { useQuery } from '@tanstack/react-query';
import { api } from '../services/api';

export function useIntersections() {
  return useQuery({ queryKey: ['intersections'], queryFn: () => api.getIntersections() });
}

export function useViolations(filter: { type?: string; status?: string; page?: number }) {
  return useQuery({
    queryKey: ['violations', filter],
    queryFn: () => api.getViolations(filter),
    staleTime: 5000
  });
}

export function usePolicy() {
  return useQuery({ queryKey: ['policy'], queryFn: () => api.getPolicy() });
}