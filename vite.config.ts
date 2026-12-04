import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {fileURLToPath} from 'url';
import {defineConfig} from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * GitHub Pages base path configuration:
 * - For a custom domain or `<username>.github.io` root repo, use `/`.
 * - For a project repository (`https://<username>.github.io/<repo-name>/`),
 *   set VITE_BASE_PATH=/<repo-name>/ (automatically handled in `.github/workflows/deploy.yml`).
 */
const rawBase = (process.env.VITE_BASE_PATH || '/').trim();
const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
  server: {
    hmr: process.env.DISABLE_HMR !== 'true',
    watch: process.env.DISABLE_HMR === 'true' ? null : {},
  },
});
