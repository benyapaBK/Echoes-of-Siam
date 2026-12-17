import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import {readFileSync} from 'node:fs';
import path from 'path';
import {defineConfig} from 'vite';

const firebaseConfig = JSON.parse(
  readFileSync(path.resolve(__dirname, 'firebase-applet-config.json'), 'utf8')
);

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
      proxy: {
        '/api/gemini-chat': {
          target: 'http://127.0.0.1:5001',
          changeOrigin: true,
          rewrite: () => `/${firebaseConfig.projectId}/asia-southeast1/geminiChat`
        }
      },
    },
  };
});
