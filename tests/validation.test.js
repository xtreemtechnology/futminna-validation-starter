const test = require("node:test");
const assert = require("node:assert/strict");
const { isNonEmptyString, isValidEmail, isStrongPassword } = require("../src/validation");

test("accepts a non-empty string", () => {
  assert.equal(isNonEmptyString("Daniel"), true);
});

test("rejects empty and non-string values", () => {
  assert.equal(isNonEmptyString("   "), false);
  assert.equal(isNonEmptyString(42), false);
});

test("validates email format", () => {
  assert.equal(isValidEmail("daniel@futminna.edu.ng"), true);
  assert.equal(isValidEmail("not-an-email"), false);
  assert.equal(isValidEmail(""), false);
});

test("requires passwords of at least 8 characters with letters and numbers", () => {
  assert.equal(isStrongPassword("password123"), true);
  assert.equal(isStrongPassword("short"), false);
  assert.equal(isStrongPassword("onlyletters"), false);
});
