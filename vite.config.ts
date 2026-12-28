import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';
import fs from 'node:fs';
import path from 'node:path';

function copyStandaloneIndexPlugin(): Plugin {
  return {
    name: 'copy-standalone-index',
    closeBundle() {
      const distApp = path.resolve(__dirname, 'dist', 'app.html');
      const rootIndex = path.resolve(__dirname, 'index.html');
      const distIndex = path.resolve(__dirname, 'dist', 'index.html');
      if (fs.existsSync(distApp)) {
        const html = fs.readFileSync(distApp, 'utf-8');
        fs.writeFileSync(rootIndex, html, 'utf-8');
        fs.writeFileSync(distIndex, html, 'utf-8');
        fs.unlinkSync(distApp);
      }
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [
    react(),
    viteSingleFile({ removeViteModuleLoader: true }),
    copyStandaloneIndexPlugin(),
  ],
  build: {
    target: 'es2020',
    assetsInlineLimit: 100_000_000,
    cssCodeSplit: false,
    rollupOptions: {
      input: path.resolve(__dirname, 'app.html'),
      output: {
        inlineDynamicImports: true,
      },
    },
  },
});
