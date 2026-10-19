# Decisions

Choices the docs did not fix. Newest last.

## 2026-10-18 — Block Law installed at the repository root; `site/` stays outside the blocks

| | |
|---|---|
| What | `npx github:metaseonso/block-law init` at the root: `laws/`, `components/`, `connections/`, `app/`, `blocklint.config.json`, `.githooks/pre-commit`, `.github/workflows/block-law.yml`. |
| Why | Account rule: an existing repository gets the law in the first commit of new work. |
| Scope | `blocklint` scans the four block folders. `site/` (Astro, `.astro` + CSS) is outside them and is not linted. |
| Design tokens | `site/src/styles/tokens.css` (from `brand/DESIGN_SYSTEM.md`) stays the site's source of colour, space and motion. The account rule: each plant keeps its own look. |
| Alternative | Rebuild `site/` as law components. Cost: a rewrite of every `.astro` file into TS components with manifests, with no change a visitor can see. |
| Reversible | Yes. Delete the four folders, the config, the hook and the workflow. |

## 2026-10-18 — `lenis` removed from `site/package.json`

| | |
|---|---|
| Why | Unused since the smooth-scroll script was deleted. Founder approved removal. |
| Alternative | Keep it as an unused dependency. |
| Reversible | Yes. `npm i lenis`. |

## 2026-10-19 — The Dreamland pins light text roles under a dark OS theme

| | |
|---|---|
| What | `.dreamground` in `site/src/styles/global.css` sets `color-scheme: light` and the light values of `--text-primary`, `--text-emphasis`, `--text-muted`, `--accent-text`, `--surface`. |
| Why | The painted ground is always light. Under a dark OS theme, `tokens.css` turned text cream: forest text measured 1.1:1. `tokens.css` is a verbatim copy of DESIGN_SYSTEM §7 and is not hand-edited. |
| Alternative | A dark Dreamland: night versions of every plate and painting. Cost: new art for every plate. |
| Reversible | Yes. Delete the six declarations. |

## 2026-10-19 — No GitHub workflow for the law; the commit hook checks

| | |
|---|---|
| What | `.github/workflows/block-law.yml` removed; `.githooks/pre-commit` updated to the law's current hook (`npx blocklint .` and `npm test` on every commit). |
| Why | Seonso, 2026-10-19: GitHub billing is not the direction; the law made the workflow opt-in (`block-law` 0630c94). The workflow also failed here: it cannot fetch the private law without a token. |
| Alternative | Keep the workflow and add a `BLOCK_LAW_TOKEN` secret. |
| Reversible | Yes. `npx github:metaseonso/block-law init --with-ci`. |

## 2026-10-19 — The site is light, always; browser-forced dark mode is refused

| | |
|---|---|
| What | `<meta name="color-scheme" content="only light">` in `site/src/layouts/Layout.astro`; `:root` and `.dreamground` set `color-scheme: only light` in `site/src/styles/global.css`. |
| Why | Seonso, 2026-10-19: "reject dark mode on the page forever." Brave Night Mode / Chrome Auto Dark repainted the painted sky dark green and the pearl black on phones. Plain `light` on `.dreamground` had re-allowed it inside the sky; `only` forbids it. |
| Proof | Forced-dark emulation (CDP `Emulation.setAutoDarkModeOverride`, OS dark): landing, sky and fields stay light. |
| Alternative | A designed night version of every plate and painting. |
| Reversible | Yes. Remove the meta and the two `only` keywords. |
