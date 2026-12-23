import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Vite dev-server plugin so `POST /api/contact` works locally during `npm run dev`
 * without needing `vercel dev`. Production on Vercel runs `/api/contact.js` natively.
 */
function localApiPlugin() {
  return {
    name: 'local-api-contact',
    apply: 'serve',
    configureServer(server) {
      const initialEnvKeys = new Set(Object.keys(process.env));

      server.middlewares.use(async (req, res, next) => {
        const urlPath = (req.url || '').split('?')[0];
        if (urlPath !== '/api/contact') return next();

        try {
          // Reload .env and .env.local on each request so edits apply immediately
          const env = loadEnv(server.config.mode, process.cwd(), '');
          for (const [key, value] of Object.entries(env)) {
            if (!initialEnvKeys.has(key)) {
              process.env[key] = value;
            }
          }

          // Collect raw request body for JSON POST requests
          const chunks = [];
          for await (const chunk of req) {
            chunks.push(chunk);
          }
          const rawBody = Buffer.concat(chunks).toString('utf8');

          const contentType = req.headers['content-type'] || '';
          let parsedBody = rawBody;
          if (rawBody && contentType.includes('application/json')) {
            try {
              parsedBody = JSON.parse(rawBody);
            } catch {
              parsedBody = null;
            }
          }
          req.body = parsedBody;

          // Shim Vercel-style res.status().json() / .end() helpers
          res.status = (code) => {
            res.statusCode = code;
            return res;
          };
          res.json = (payload) => {
            if (!res.headersSent) {
              res.setHeader('Content-Type', 'application/json; charset=utf-8');
            }
            res.end(JSON.stringify(payload));
            return res;
          };

          const { default: handler } = await import('./api/contact.js');
          await handler(req, res);
        } catch (error) {
          console.error('[local-api-contact] Error:', error);
          if (!res.headersSent) {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.end(
              JSON.stringify({
                ok: false,
                error: error?.message || 'Local API handler error.',
              })
            );
          }
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), localApiPlugin()],
  server: {
    port: 5173,
    open: false,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
