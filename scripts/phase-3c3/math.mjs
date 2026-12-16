import assert from 'node:assert/strict';
import { balance, initial, count, compare, pesos } from './model.mjs';
assert.deepEqual([balance, initial, count], [1000000, 100000, 10]);
for (let i = 0; i < 1000; i++) {
  const a = i % 2 === 0,
    rate = a ? 25 : 50,
    r = compare(rate);
  assert.deepEqual(
    r,
    a
      ? { price: 125000, thirds: 24, whole: 8, fraction: 0, equivalent: 800000, approximate: false }
      : { price: 150000, thirds: 20, whole: 6, fraction: 2, equivalent: 666667, approximate: true }
  );
  assert.equal(r.price * r.thirds, 3000000);
  assert.equal(Math.round((balance * 100) / (100 + rate)), r.equivalent);
  assert.equal(pesos(r.equivalent), a ? '800\u00a0000 COP' : '666\u00a0667 COP');
}
assert.equal(pesos(balance), '1\u00a0000\u00a0000 COP');
for (const x of [null, 0, '25', -1, NaN, Infinity, 26]) assert.throws(() => compare(x), RangeError);
console.log('Exact products, reverse ratios, grouping, rounding and domain passed');
