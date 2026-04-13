import test from "node:test";
import assert from "node:assert";
import { bs58encode, bs58decode } from "../bs58.js";

test("bs58 round-trip", () => {
  const bytes = new Uint8Array([1, 2, 3, 4, 5]);
  const encoded = bs58encode(bytes);
  const decoded = bs58decode(encoded);
  assert.deepStrictEqual(decoded, bytes);
});

test("bs58 handles leading zeros", () => {
  const bytes = new Uint8Array([0, 0, 1]);
  const encoded = bs58encode(bytes);
  const decoded = bs58decode(encoded);
  assert.deepStrictEqual(decoded, bytes);
});

test("bs58 rejects invalid chars", () => {
  assert.throws(() => bs58decode("0O0I"));
});
