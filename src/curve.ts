import { ed25519 } from "@noble/curves/ed25519";
import { sha512 } from "@noble/hashes/sha2";
import { randomBytes } from "@noble/hashes/utils";

const Point = ed25519.ExtendedPoint;
const L = ed25519.CURVE.n;

export function bytesToNumberLE(bytes: Uint8Array): bigint {
  let n = 0n;
  for (let i = bytes.length - 1; i >= 0; i--) n = (n << 8n) | BigInt(bytes[i]);
  return n;
}

export function numberToBytesLE(n: bigint, len: number): Uint8Array {
  const out = new Uint8Array(len);
  let x = n;
  for (let i = 0; i < len; i++) { out[i] = Number(x & 0xffn); x >>= 8n; }
  return out;
}

export function randomScalar(): bigint {
  const seed = randomBytes(32);
  const h = sha512(seed);
  const sb = new Uint8Array(h.slice(0, 32));
  sb[0] &= 248; sb[31] &= 127; sb[31] |= 64;
  return bytesToNumberLE(sb) % L;
}

export function scalarMultBase(scalar: bigint): Uint8Array {
  return Point.BASE.multiply(scalar).toRawBytes();
}

export function pointAdd(A: Uint8Array, B: Uint8Array): Uint8Array {
  return Point.fromHex(A).add(Point.fromHex(B)).toRawBytes();
}

export function ecdhSharedSecret(myPriv: bigint, theirPub: Uint8Array): Uint8Array {
  return Point.fromHex(theirPub).multiply(myPriv).toRawBytes();
}

export function hashToScalar(data: Uint8Array): bigint {
  return bytesToNumberLE(sha512(data)) % L;
}

export { L };
