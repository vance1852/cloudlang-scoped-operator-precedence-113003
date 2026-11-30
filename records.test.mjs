import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

test("同符号在两个作用域选择不同定义。", async () => {
  const source = new URL('./fixtures/records.json', import.meta.url);
  const records = JSON.parse(await readFile(source, 'utf8'));
  assert.equal(records.events[0].symbol,records.events[1].symbol);
  assert.notEqual(records.events[0].binding,records.events[1].binding);
});
