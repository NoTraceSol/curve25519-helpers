# curve25519-helpers

Small TypeScript helpers for working with curve25519 / X25519 / base58 in the browser.

Mostly thin wrappers around [`@noble/curves`](https://github.com/paulmillr/noble-curves)
with sensible defaults for Solana use-cases (ed25519 → Montgomery conversion,
base58 encode/decode without bringing in `bs58` or `Buffer`).

## Install

```bash
npm install @notracesol/stealth-sdk
```

## Usage

```ts
import { bs58encode, bs58decode, ecdhSharedSecret } from "@notracesol/stealth-sdk";

// base58 — works in browser without Buffer polyfill
const addr = bs58encode(new Uint8Array(32));
const bytes = bs58decode(addr);

// ECDH on ed25519 keys (auto-converts to Montgomery internally)
const shared = ecdhSharedSecret(myPriv, theirPub);
```

## API

- `bs58encode(bytes: Uint8Array): string`
- `bs58decode(str: string): Uint8Array`
- `randomScalar(): bigint`           — clamped, in [0, L)
- `scalarMultBase(scalar: bigint): Uint8Array`  — scalar · G
- `pointAdd(A: Uint8Array, B: Uint8Array): Uint8Array`  — point addition
- `ecdhSharedSecret(myPriv: bigint, theirPub: Uint8Array): Uint8Array`
- `hashToScalar(data: Uint8Array): bigint`  — SHA512 → mod L

All operations are constant-time where the underlying noble-curves call is.
Pure ESM. No runtime dependencies beyond noble-curves and noble-hashes.

## License

MIT

## Tree shaking

The package ships `sideEffects: false` in `package.json` and ESM build,
so unused helpers are dropped by `esbuild`, `rollup`, `vite`, and `tsup`
without manual configuration.
