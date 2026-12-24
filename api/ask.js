// @ts-check
import { servePortfolioAsk } from '../server/portfolio-assistant.js';

/**
 * @param {import('node:http').IncomingMessage & { body?: unknown }} req
 * @param {import('node:http').ServerResponse} res
 */
export default function handler(req, res) {
  return servePortfolioAsk(req, res);
}
