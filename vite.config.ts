import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';

// Dos páginas: el catálogo (index.html) y por qué conviene tenerlo (ventajas.html → /ventajas en Vercel).
// base './' para que las rutas relativas (./vehicles/…) funcionen en cualquier host.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        ventajas: resolve(__dirname, 'ventajas.html'),
      },
    },
  },
});
