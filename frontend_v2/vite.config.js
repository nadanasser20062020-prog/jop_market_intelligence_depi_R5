import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
const backend = 'https://backend-depi-r5.vercel.app';
export default defineConfig({
  plugins: [react()],
  server: { proxy: { '/api': { target: backend, changeOrigin: true, secure: true } } }
});
