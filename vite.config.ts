import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { servePortfolioAsk } from './server/portfolio-assistant.js';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  const apiKey = env.GEMINI_API_KEY || env.VITE_GEMINI_API_KEY;
  const assistantMiddleware = (req: IncomingMessage, res: ServerResponse) => {
    void servePortfolioAsk(req, res, apiKey);
  };
  return {
    plugins: [
      react(),
      {
        name: 'local-portfolio-assistant',
        configureServer(server) {
          server.middlewares.use('/api/ask', assistantMiddleware);
        },
        configurePreviewServer(server) {
          server.middlewares.use('/api/ask', assistantMiddleware);
        }
      }
    ],
    server: { port: 3000, host: '0.0.0.0' }
  };
});
