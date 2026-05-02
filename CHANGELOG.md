# Changelog

## [0.2.0] - 2026-05-02

### Added
- ECDH shared secret helper with auto Montgomery conversion
- Point addition utility
- hashToScalar helper for SHA-512 → mod L

### Changed
- Refactored base58 implementation for smaller bundle size

## [0.1.0] - 2026-04-18

### Added
- Initial release
- Base58 encode/decode (no Buffer dependency)
- Random scalar generation with proper clamping
- scalarMultBase wrapper around noble-curves
