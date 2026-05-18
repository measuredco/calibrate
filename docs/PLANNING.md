# Opportunity roadmap

This roadmap is intentionally fluid: items can move freely between `NOW`, `NEXT`, and `LATER` as priorities and discoveries change.

## Now

What we're working on now.

### Documentation website (`apps/documentation`)

Live at `calibrate.msrd.dev` (Cloudflare Pages), consuming the published packages and bundling Storybook at `/storybook/*`. Chrome, navigation, and all foundations pages are built; the principles below are now realised in code. Remaining work is to close out the v1 tasks below.

#### Closing tasks

- **Colour-scheme toggle** (`auto` | `light` | `dark`) via the Menu component — requires adding `menuitemradio` support to Menu first. `auto` follows the OS; explicit choices override and persist across sessions (cookie), applied by an inline head script before first paint to avoid a flash.
- **Skills pages** — render the `compose-first` and `custom-with-tokens` skill markdown as individual pages between Getting started and Storybook. Extract a shared markdown-page template (Getting started adopts it too).
- **Token preview review** — audit every token rendered without a preview; add one or consciously accept it as value-only.
- **Pre-launch hygiene** — web manifest, sitemap, favicons/meta, robots, lighthouse checks, and similar.
- **Final code review.**

#### Principles (realised in code)

- **Dogfood the stack** — chrome via `@measured/calibrate-core`, prose via `@measured/calibrate-markdown`, islands via `defineClbr*`.
- **All msrd, neutral by default** — msrd-brand site; chrome/prose use neutral tones so brand colour stays for examples. `wrfr` lives only in Storybook's switcher.
- **Generate from the system** — token/skill/version pages read from source-of-truth packages; bespoke showcases are hand-authored only where a list can't teach.
- **Versioning deferred** — single rolling tier at `/` until first release; see _Versioning_ under Later.
- **Local first, promote later** — docs-specific needs built in `apps/documentation`; broadly-useful ones promoted to `@measured/calibrate-core`.

#### IA

- Home
- Getting started
- Skills (`compose-first`, `custom-with-tokens`)
- Foundations (Color, Typography, Spacing, Layout, Motion, Radius, Breakpoint, Effect)
- Components (links out to Storybook)

#### Out of scope for v1

- Brand switcher (msrd-only; `wrfr` in Storybook's switcher)
- Inline iframed Storybook components (link-out is fine)
- Search (URL shape reserved)
- Multi-version rendering (deferred — see _Versioning_ under Later)
- Changelog page (GitHub releases / changeset PRs cover it)

## Next

What we could be working on next.

## Later

Everything we could attempt given sufficient time and resources.

### CLI bootstrap tool (`@measured/calibrate`)

Scope a `calibrate` bootstrap CLI for fast project scaffolding with sensible defaults for tokens, components, and optional assets. Allow brand selection and support tree-shaking.

### Component evolution

#### Size gaps

- Missing lg: Alert, Badge, Checkbox, Input, Menu, Nav, Radios, Range, Textarea, Sidebar
- Missing sm: Blockquote
- No size prop: Card, Details, Fieldset, Prose
- Button & Link with size lg are the same as size md if 1. appearance text and label visible or 2. appearance outline or solid, and label hidden.

#### Features

- Menu support for `menuitemcheckbox` and `menuitemradio`

#### Factory

- `Control/Listbox` (JS required, selection semantics)
- `Control/Select` (native select with thin styling)
- `Control/Form` (if it becomes a real stateful runtime abstraction)
- `Control/Tag` (delete, remove, select)
- `Status/Progress` (updating)
- `Status/Skeleton` (resolve to loaded)
- `Status/Toast` (dismissible, timer)
- `Structure/Accordion` (JS for exclusive)
- `Structure/Breadcrumb` (JS responsive)
- `Structure/Code` (copy to clipboard)
- `Structure/Tabs` (JS required, a11y)

### Versioning

Post first release, serve the latest release at `/`, `main` at `/next/*`, and pinned older releases at `/v0.x/*`. Each release publishes an immutable static archive proxied from the main site via `_redirects`; until then the docs (and bundled Storybook) stay a single rolling tier built from `main`.

### Vue framework adapter

Validate that the `packages/adapter` SPEC walker and emitter generalises by authoring a second emitter alongside `src/react`. A small archetype floor (Button, Banner, Page, Menu — pass-through + slotted + CE + events).

### Style Dictionary DTCG 2025.10 gaps

[Support for DTCG v2025.10](https://github.com/style-dictionary/style-dictionary/issues/1590)

- Revisit bridge-side DTCG `$dimension`/`$duration` normalization once Style Dictionary fully supports nested `{value, unit}` in composite CSS transforms:
  - remove `normalizeDtcgValueObjects` compatibility shim from `prepare-sd-sources.mjs` when safe
- Revisit resolver bridge scope once Style Dictionary lands native DTCG resolver support:
  - reduce/remove custom resolver->SD source adaptation where SD can natively consume resolver semantics
  - consider extracting `resolveAllContextPermutations` into a single module-level call shared by `prepare-sd-contexts.mjs` and `prepare-json-output.mjs` — eliminates duplicate resolution and stage drift risk. May be obsolete if SD's native consumption removes the per-stage iteration entirely.

### iOS / Android token emit targets

Speculative. Style Dictionary ships built-in iOS Swift, Android XML, and Compose formats; adding them potentially an SD platform extension on top of the existing CSS pipeline.
