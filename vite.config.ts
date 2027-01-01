import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Lightweight dev-only bridge that invokes the exact same Vercel
      // serverless handlers under /api during local/preview `vite` dev.
      // Never bundled into production builds (Vercel serves /api directly).
      {
        name: 'vercel-api-dev-bridge',
        apply: 'serve',
        async configureServer(server) {
          const dotenv = await import('dotenv');
          dotenv.config();

          const routeMap: Record<string, string> = {
            '/api/health': '/api/health.ts',
            '/api/gifts/recommend': '/api/gifts/recommend.ts',
            '/api/gifts/message': '/api/gifts/message.ts',
          };

          server.middlewares.use(async (req, res, next) => {
            const rawUrl = req.url || '';
            const pathname = rawUrl.split('?')[0];

            if (!pathname.startsWith('/api/')) {
              next();
              return;
            }

            const targetModule = routeMap[pathname];
            if (!targetModule) {
              res.statusCode = 404;
              res.setHeader('Content-Type', 'application/json; charset=utf-8');
              res.end(
                JSON.stringify({error: 'API endpoint not found.', code: 'NOT_FOUND'}),
              );
              return;
            }

            try {
              const mod = await server.ssrLoadModule(targetModule);
              await mod.default(req, res);
            } catch (err) {
              console.error(`[dev-api] ${pathname}`, err);
              if (!res.headersSent) {
                res.statusCode = 500;
                res.setHeader('Content-Type', 'application/json; charset=utf-8');
                res.end(
                  JSON.stringify({
                    error: 'Internal server error.',
                    code: 'INTERNAL_ERROR',
                  }),
                );
              }
            }
          });
        },
      },
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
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
    },
  };
});
