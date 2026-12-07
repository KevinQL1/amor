import { cpSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function copyMultimediaToBuild() {
  return {
    name: 'copy-multimedia-to-build',
    closeBundle() {
      cpSync(resolve('multimedia'), resolve('dist/multimedia'), { recursive: true });
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), copyMultimediaToBuild()],
});
