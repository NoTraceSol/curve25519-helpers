import test from "node:test";
import assert from "node:assert";
import { randomScalar, scalarMultBase, ecdhSharedSecret, L } from "../curve.js";

test("randomScalar produces value in [0, L)", () => {
  const s = randomScalar();
  assert.ok(s >= 0n && s < L);
});

test("ECDH is symmetric — both sides get same secret", () => {
  const aliceScalar = randomScalar();
  const alicePub = scalarMultBase(aliceScalar);
  const bobScalar = randomScalar();
  const bobPub = scalarMultBase(bobScalar);

  const aliceSees = ecdhSharedSecret(aliceScalar, bobPub);
  const bobSees = ecdhSharedSecret(bobScalar, alicePub);

  assert.deepStrictEqual(aliceSees, bobSees);
});
