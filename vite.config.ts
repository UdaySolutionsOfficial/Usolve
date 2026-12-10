import { defineConfig, loadEnv, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { handleContactSubmission } from './functions/api/contactHandler';

function usolveLocalApiPlugin(mode: string): Plugin {
  const env = loadEnv(mode, process.cwd(), '');

  return {
    name: 'usolve-local-api',
    configureServer(server) {
      server.middlewares.use('/api/contact', async (req, res, next) => {
        if (req.method !== 'POST') {
          return next();
        }

        const chunks: Buffer[] = [];
        for await (const chunk of req) {
          chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
        }
        const rawBody = Buffer.concat(chunks).toString('utf-8');

        const webRequest = new Request('http://localhost/api/contact', {
          method: 'POST',
          headers: {
            'Content-Type': req.headers['content-type'] || 'application/json',
          },
          body: rawBody,
        });

        const webResponse = await handleContactSubmission(webRequest, {
          TURNSTILE_SECRET_KEY: env.TURNSTILE_SECRET_KEY,
          RESEND_API_KEY: env.RESEND_API_KEY,
          CONTACT_NOTIFICATION_EMAIL: env.CONTACT_NOTIFICATION_EMAIL,
          VERIFIED_SENDER_EMAIL: env.VERIFIED_SENDER_EMAIL,
        });

        res.statusCode = webResponse.status;
        webResponse.headers.forEach((value, key) => {
          res.setHeader(key, value);
        });
        res.end(await webResponse.text());
      });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react(), usolveLocalApiPlugin(mode)],
  define: {
    __DEFINES__: {},
    'process.env': {},
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 3000,
    open: false,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'motion-vendor': ['framer-motion'],
          'three-vendor': ['three'],
          'icons-vendor': ['lucide-react'],
        },
      },
    },
  },
}));
