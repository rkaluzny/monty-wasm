# Monty — WASM release assets

Standalone release repository for the browser build of **Monty**
(Rust, licence: AGPL-3.0).

Original repository: https://github.com/official-monty/Monty.git

## Release files

These generated files are required at runtime; they are uploaded to a
GitHub Release and intentionally **gitignored** here:

- `engine.js`
- `monty.js`
- `monty_bg.wasm`
- `monty.d.ts`
- `monty_bg.wasm.d.ts`
- `policy.network.zst`
- `value.network.zst`

Network files and build tools (if any) are build inputs, not runtime files —
the network is embedded in or fetched alongside the WASM module by the worker.

## Licence

AGPL-3.0. Keep the upstream licence notice with the release.
