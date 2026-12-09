import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
  root: resolve(__dirname, 'app'),
  base: './',
  plugins: [react()],
  publicDir: false,
  build: {
    outDir: resolve(__dirname, 'docs'),
    emptyOutDir: false,
    assetsDir: 'app-assets',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'app/index.html'),
        blocks: resolve(__dirname, 'app/blocks.html'),
        company: resolve(__dirname, 'app/google-executives.html'),
      },
    },
  },
  server: {
    port: 5173,
    fs: {
      allow: [resolve(__dirname)],
    },
  },
});
