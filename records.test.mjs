import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

test("缺键证明在不相干变动下可复用，新添键时不能沿用。", async () => {
  const source = new URL('./fixtures/records.json', import.meta.url);
  const records = JSON.parse(await readFile(source, 'utf8'));
  assert.equal(Object.hasOwn(records.snapshots.d2,"demo"),false);
  assert.equal(Object.hasOwn(records.snapshots.d3,"demo"),true);
  assert.equal(records.events[3].request,records.events[4].request);
});
