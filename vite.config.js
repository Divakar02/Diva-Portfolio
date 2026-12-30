import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages hosts project sites under /<repository-name>/.
// Keep the root path for Vercel and local deployments.
export default defineConfig({
  base: process.env.GITHUB_ACTIONS === 'true' ? '/Diva-Portfolio/' : '/',
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('/node_modules/three/')) return 'three-vendor';
          if (id.includes('/node_modules/@react-three/')) return 'react-three-vendor';
        },
      },
    },
  },
});
