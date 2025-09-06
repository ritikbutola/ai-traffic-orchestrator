import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const PORT = Number(process.env.PORT || process.env.VITE_PORT || 5173);

export default defineConfig({
  plugins: [react()],
  server: {
    port: PORT,
    host: true // allow LAN access
  },
  preview: {
    port: PORT,
    host: true
  },
  build: {
    sourcemap: true
  }
});
