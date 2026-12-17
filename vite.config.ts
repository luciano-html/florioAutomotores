import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Un solo sitio. base './' para que las rutas relativas (./vehicles/…) funcionen en cualquier host.
export default defineConfig({
  base: './',
  plugins: [react()],
});
