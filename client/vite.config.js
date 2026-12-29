import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    // Sends API requests to the Express server during development
    proxy: { '/api': 'http://localhost:8080' },
  },
  // Both server.js and Vercel serve the app from this folder
  build: { outDir: '../public', emptyOutDir: true },
});
