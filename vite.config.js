import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // `host: true` lets you open the site on your phone (same Wi-Fi) while developing.
  server: { host: true, port: 5173 },
  preview: { host: true, port: 4173 },
});
