import test from 'node:test';
import assert from 'node:assert/strict';
import app from '../src/app.js';
test('API health and unauthenticated admin boundary', async (t) => {
  const server = app.listen(0, '127.0.0.1');
  await new Promise((resolve) => server.once('listening', resolve));
  t.after(() => server.close());
  const origin = `http://127.0.0.1:${server.address().port}`;
  const health = await fetch(`${origin}/health`);
  assert.equal(health.status, 200);
  const healthData = (await health.json()).data;
  assert.equal(healthData.status, 'degraded');
  assert.equal(healthData.database, 'disconnected');
  const tools = await fetch(`${origin}/api/v1/tools`);
  assert.equal(tools.status, 503);
  const protectedResponse = await fetch(`${origin}/api/v1/admin/tools`);
  assert.equal(protectedResponse.status, 401);

  const missingImage = await fetch(`${origin}/api/v1/images/process`, { method: 'POST' });
  assert.equal(missingImage.status, 400);

  const tinyPng = Buffer.from(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=',
    'base64',
  );
  const form = new FormData();
  form.append('file', new Blob([tinyPng], { type: 'image/png' }), 'dot.png');
  form.append('format', 'webp');
  form.append('quality', '80');
  const processed = await fetch(`${origin}/api/v1/images/process`, { method: 'POST', body: form });
  assert.equal(processed.status, 200);
  assert.equal(processed.headers.get('content-type'), 'image/webp');
  assert.ok(Number(processed.headers.get('x-output-size')) > 0);
});
