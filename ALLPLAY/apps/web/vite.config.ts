import { defineConfig } from 'vite';
export default defineConfig({
  clearScreen: false,
  server: { port: 1420, strictPort: true, host: true },
  build: { outDir: 'dist', target: ['es2021', 'chrome100', 'safari13'] }
});
