const assert = require('assert');
const { add } = require('../src/add');

assert.strictEqual(add(2, 3), 5);
assert.strictEqual(add(0, 0), 0);

console.log('All tests passed.');
