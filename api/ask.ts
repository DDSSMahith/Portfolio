import type { IncomingMessage, ServerResponse } from 'node:http';
import { servePortfolioAsk } from '../server/portfolio-assistant';

export default function handler(req: IncomingMessage & { body?: unknown }, res: ServerResponse) {
  return servePortfolioAsk(req, res);
}
