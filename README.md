## What

`midori-fuwafuwa`: a repository under the Block Law. Four laws, components, connections, one root.

## Where

| thing | place |
|---|---|
| the law | `node_modules/@seonso/block-law/LAW.md` |
| the four laws | `laws/` (re-exports of `@seonso/block-law/laws/*`; add a law as `laws/<name>/`) |
| a component | `components/<name>/` with `manifest.json`, `index.ts`, `<name>.test.ts`, `README.md` |
| a connection | `connections/<name>/` with `manifest.json`, `index.ts`, `<name>.test.ts`, `README.md` |
| the root | `app/main.ts` |
| the referee | `npx blocklint .` (`blocklint.config.json`, `.githooks/pre-commit`, `.github/workflows/block-law.yml`) |

## When

Before every commit (`npx blocklint .`, the hook) and before claiming done (`npm test`, `npm run typecheck`).
