import { z } from 'zod';

const EnvSchema = z.object({
  VITE_API_BASE: z.string().default('/api'),
  VITE_WS_URL: z.string().url().optional(),
  VITE_USE_MOCKS: z.string().optional() // 'false' disables mocks
});

export type Env = z.infer<typeof EnvSchema>;

export const env: Env = EnvSchema.parse(import.meta.env);

export const useMocks = env.VITE_USE_MOCKS !== 'false';