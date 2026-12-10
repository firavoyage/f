// node:assert — zero deps, ships with Node
const assert = require("node:assert");

function sum(a, b) {
  return a + b
}

assert.strictEqual(sum(1, 2), 3); // throws + non-zero exit
// assert.strictEqual(sum("1", 2), 3); // ❌ throws — bug caught
console.log("all passed");
