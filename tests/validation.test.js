import test from 'node:test';
import assert from 'node:assert/strict';
import { listToolsQuery } from '../src/modules/tools/tool.validation.js';
test('tool list pagination defaults and caps', () => {
  assert.deepEqual(listToolsQuery.parse({}), { page: 1, limit: 20 });
  assert.equal(listToolsQuery.parse({ page: '2', limit: '100' }).page, 2);
  assert.throws(() => listToolsQuery.parse({ limit: '101' }));
});
