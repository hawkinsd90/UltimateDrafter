import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

export default defineConfig({
  plugins: [react()],
  root: './app',
  envDir: path.resolve(process.cwd()),
  build: {
    outDir: '../dist',
    emptyOutDir: true,
  },
});
