import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { Readable } from 'node:stream';
import { createServer } from 'vite';
import productionHandler from '../api/ask.js';

let server;
let servePortfolioAsk;
before(async () => {
  server = await createServer({
    configFile: false,
    optimizeDeps: { noDiscovery: true, include: [] },
    server: { middlewareMode: true },
    appType: 'custom'
  });
  ({ servePortfolioAsk } = await server.ssrLoadModule('/server/portfolio-assistant.js'));
});
after(async () => { await server?.close(); });

async function request(method, body, key = '') {
  const req = Readable.from([Buffer.from(typeof body === 'string' ? body : JSON.stringify(body))]);
  req.method = method;
  const result = {};
  const res = {
    writeHead(status, headers) { result.status = status; result.headers = headers; },
    end(body) { result.body = JSON.parse(body); }
  };
  await servePortfolioAsk(req, res, key);
  return result;
}
const question = { messages: [{ role: 'user', text: 'What did Mahith build?' }] };

test('the production entry point loads using native Node ESM', async () => {
  const result = {};
  await productionHandler({ method: 'GET' }, {
    writeHead(status) { result.status = status; },
    end(body) { result.body = JSON.parse(body); }
  });
  assert.equal(result.status, 405);
  assert.deepEqual(result.body, { error: 'Method not allowed' });
});

test('rejects unsupported methods and invalid conversations', async () => {
  assert.equal((await request('GET', '')).status, 405);
  assert.equal((await request('POST', '{')).status, 400);
  assert.equal((await request('POST', { messages: [null] })).status, 400);
  assert.equal((await request('POST', { messages: [{ role: 'assistant', text: 'hello' }] })).status, 400);
  assert.equal((await request('POST', { messages: [{ role: 'user', text: 'x'.repeat(50001) }] })).status, 400);
});

test('reports missing server credentials without calling Gemini', async () => {
  assert.equal((await request('POST', question)).status, 503);
});

test('returns the Gemini answer and keeps the key in the server request', async (t) => {
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    assert.ok(url.includes('generativelanguage.googleapis.com'));
    assert.equal(options.headers['x-goog-api-key'], 'test-key');
    const data = JSON.parse(options.body);
    assert.equal(data.contents[0].role, 'user');
    assert.ok(data.systemInstruction.parts[0].text.includes('Indico Labs'));
    return Response.json({ candidates: [{ content: { parts: [{ text: 'Report Builder.' }] } }] });
  });
  const result = await request('POST', question, 'test-key');
  assert.equal(result.status, 200);
  assert.equal(result.headers['Cache-Control'], 'no-store');
  assert.deepEqual(result.body, { answer: 'Report Builder.' });
});

test('handles provider failures without exposing provider details', async (t) => {
  t.mock.method(console, 'error', () => {});
  t.mock.method(globalThis, 'fetch', async () => new Response('provider details', { status: 500 }));
  const result = await request('POST', question, 'test-key');
  assert.equal(result.status, 502);
  assert.deepEqual(result.body, { error: 'Assistant temporarily unavailable' });
});
