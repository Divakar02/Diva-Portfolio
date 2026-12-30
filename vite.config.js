import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages hosts project sites under /<repository-name>/.
// Keep the root path for Vercel and local deployments.
export default defineConfig({
  base: process.env.GITHUB_ACTIONS === 'true' ? '/Diva-Portfolio/' : '/',
  plugins: [react()],
  build: {
    // The 3D portrait is intentionally loaded after the hero content.
    // Its Three.js payload is deferred and compressed over the wire.
    chunkSizeWarningLimit: 800,
  },
});
