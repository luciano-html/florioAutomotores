import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';

// Multi-página: "/" es la portada para elegir propuesta y v2.html, v3.html y v4.html son las demos.
// Todos viven en la raíz del sitio para que las rutas relativas (./vehicles/…) funcionen igual.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        v2: resolve(__dirname, 'v2.html'),
        v3: resolve(__dirname, 'v3.html'),
        v4: resolve(__dirname, 'v4.html'),
        ventajas: resolve(__dirname, 'ventajas.html'),
      },
    },
  },
});
