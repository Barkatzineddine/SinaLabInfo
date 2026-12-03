import { copyFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// Copies dist/index.html to dist/404.html after the build: static hosts without
// rewrite rules (GitHub Pages…) then serve the SPA for every client-side route.
function spaFallback() {
  let outDir = 'dist';
  return {
    name: 'sinalab-spa-fallback',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    async closeBundle() {
      await copyFile(resolve(outDir, 'index.html'), resolve(outDir, '404.html'));
    },
  };
}

export default defineConfig(({ command, mode }) => {
  // Reads .env files and VITE_* variables already set in the environment.
  const env = loadEnv(mode, process.cwd(), 'VITE_');

  // Without this check, a production bundle would call http://localhost:8000,
  // i.e. the visitor's own machine.
  // Applies to every build mode except "development" (e.g. --mode staging too).
  if (command === 'build' && mode !== 'development' && !env.VITE_API_URL) {
    throw new Error(
      'VITE_API_URL is required for a production build (address of the SinaLab back office). ' +
        'Example: VITE_API_URL=https://back-office.example.com npm run build',
    );
  }

  return {
    plugins: [react(), spaFallback()],
    server: { port: 5173 },
    build: {
      rolldownOptions: {
        output: {
          // React and the router in their own chunk: it rarely changes, so browsers keep it
          // cached across deployments of the site's code (pages are already split by route).
          codeSplitting: {
            groups: [
              {
                name: 'react-vendor',
                test: /node_modules[\\/](react|react-dom|scheduler|react-router|react-router-dom|cookie|set-cookie-parser)[\\/]/,
              },
            ],
          },
        },
      },
    },
  };
});
