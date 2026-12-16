const test = require('node:test');
const assert = require('node:assert');
const server = require('./app');

test('home page responds', async (t) => {
  await new Promise(resolve => server.listen(0, resolve));
  t.after(() => server.close());
  const res = await fetch(`http://localhost:${server.address().port}`);
  assert.strictEqual(res.status, 200);
  await res.text();
});
