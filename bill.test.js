const test = require("node:test");
const assert = require("node:assert");
const total = require("./bill");
 
test("100 + 50 must be 150", () => {
  assert.equal(total(100, 50), 150);
});
