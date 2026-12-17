import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Host allowlisting for the sandbox preview is handled by Vite through the
// __VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS environment variable (Vite >= 6.1),
// which the Base44 compose file passes through. Nothing sandbox-specific is
// hardcoded here.
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 3000,
    strictPort: true,
    watch: {
      usePolling: true,
      interval: 400,
    },
  },
  build: {
    target: 'es2020',
    chunkSizeWarningLimit: 1200,
  },
});
