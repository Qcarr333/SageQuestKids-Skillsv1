# Portable Skills Module Transfer Package

This folder is a portable transfer package for the Sage Quest Kids Skills
module. As of Implementation Checkpoint 12M, the isolated project has one live
root app route wired to this package: `/skills/memory-match`.

## Target Architecture

The preferred long-term main-project destination is:

```text
main-project/src/modules/skills/*
```

The package root maps directly:

```text
/skills/src/modules/skills -> /src/modules/skills
```

This supports a one-repository architecture with strict module boundaries:

- module-owned Skills code under `src/modules/skills/*`
- shared platform services under `src/core/*`
- staging/production promotion controlled by feature flags and release gates

## Important Routing Note

Next.js will not automatically route from:

```text
/skills/src/modules/skills/app
```

Routes must still be wired by the root app router. In the main project, the
future route can be a thin wrapper such as:

```text
main-project/app/skills/memory-match/page.tsx
```

That wrapper should import the module implementation from:

```text
main-project/src/modules/skills/components/games/memory-match
```

Do not treat this package's `app` folder as a live route folder by itself. The
root app router owns live routing; `/app/skills/memory-match/page.tsx` is the
current thin wrapper that imports from this package.

## Portable Package Contents

As of Implementation Checkpoint 12L, this package contains a copied mirror of
the stable Memory Match module surface:

- Memory Match game files under
  `skills/src/modules/skills/components/games/memory-match`
- shared runtime React components under
  `skills/src/modules/skills/components/runtime`
- shared runtime helpers under `skills/src/modules/skills/lib/runtime`
- shared local content banks and Memory Match content adapters under
  `skills/src/modules/skills/lib/content`
- Skills assets under `skills/src/modules/skills/assets`
- integration docs under `skills/src/modules/skills/docs/integration`
- Memory Match admin content guide at
  `skills/src/modules/skills/docs/memory-match-admin-content-guide.md`

This is still a transfer package. Only the new `/skills/memory-match` root app
route imports from this folder so far.

## Current Live Code Status

The current stable Memory Match implementation still lives in the existing
working project structure:

- `components/gaming/memory-match`
- `app/gaming/memory-match`
- `lib/skills/runtime`
- `lib/skills/content`
- `components/skills/runtime`
- `assets/skills/memory-match`

The primary live Skills route is now:

```text
/skills/memory-match
```

The temporary compatibility route remains:

```text
/gaming/memory-match
```

Checkpoint 12M added the `/skills/memory-match` wrapper. The compatibility
`/gaming/memory-match` route was not removed or redirected.

## Source-To-Package Mapping

The current copied mapping is:

```text
components/gaming/memory-match
  -> skills/src/modules/skills/components/games/memory-match

components/skills/runtime
  -> skills/src/modules/skills/components/runtime

lib/skills/runtime
  -> skills/src/modules/skills/lib/runtime

lib/skills/content
  -> skills/src/modules/skills/lib/content

assets/skills
  -> skills/src/modules/skills/assets

docs/skills-games/integration
  -> skills/src/modules/skills/docs
```

Keep route wrappers thin. Game behavior should live in the module, not in the
route file.

## Future Migration Checkpoint

A future approved checkpoint may update import paths inside the copied package
or retire the compatibility route. That work should happen separately so
`/skills/memory-match` and `/gaming/memory-match` stay easy to verify.

## Checkpoint 12N Import-Path Audit

Historical note: at Checkpoint 12N, the portable package was structurally
complete enough for transfer planning, but it was not yet fully
self-contained. At that point, the `/skills/memory-match` route worked because
the isolated project still resolved root `@/*` aliases.

Imports identified at 12N for later review:

- `skills/src/modules/skills/components/games/memory-match/MemoryMatchGame.tsx`
  still imports shared controls from `@/components/gaming/*`, runtime helpers
  from `@/components/skills/*` and `@/lib/skills/*`, local progress/audio
  helpers from `@/lib/gaming/*`, the Memory Match background from
  `@/assets/skills/*`, and the background music through the current package
  path `@/skills/src/modules/skills/assets/audio/Piano-chill.mp3`.
- `skills/src/modules/skills/components/runtime/SkillsGameRuntimeShell.tsx`
  still imports Healthy Play from `@/components/healthy-play/*` and runtime
  helpers from `@/lib/skills/runtime/*`.
- `skills/src/modules/skills/components/runtime/SkillsRuntimeDebugPanel.tsx`
  still imports runtime types from `@/lib/skills/runtime/*`.

Temporary outside imports are acceptable inside this isolated project while the
compatibility route and copied package are both active. Before transfer,
Skills-owned imports should point to `src/modules/skills/*`, while platform
services should come from `src/core/*` adapters.

## Checkpoint 13Z First-Two-Build Closure

Checkpoint 13Z closes the Memory Match portable import surface to the same
standard as Word Builder Farm:

- Memory Match shared controls now import from
  `skills/src/modules/skills/components/shared`.
- Memory Match runtime imports now import from
  `skills/src/modules/skills/components/runtime` and
  `skills/src/modules/skills/lib/runtime`.
- Memory Match content/category/deck helpers now import from
  `skills/src/modules/skills/lib/content`.
- Memory Match progress and sound usage now routes through
  `skills/src/modules/skills/lib/adapters`.
- Memory Match background and `Piano-chill.mp3` imports now use module-local
  asset paths.

The first two closed builds are:

- `/skills/memory-match`
- `/skills/word-builder-farm`

Compatibility routes remain:

- `/gaming/memory-match`
- `/gaming/word-builder-farm`

Both builds are classified as:

```text
Transferable with required platform adapter stubs.
```

The remaining shared platform requirements are progress persistence, sound
helpers, and Healthy Play/accessibility runtime. In the main project, these
should be provided through `src/core/progress`, `src/core/audio`, and
`src/core/healthy-play` adapters or explicitly scoped local stubs.

The first-two-build closure audit lives at:

```text
skills/src/modules/skills/docs/first-two-builds-closure-audit.md
```

The detailed framework for future game work now lives at:

```text
skills/src/modules/skills/docs/skills-development-framework.md
```

## Word Builder Farm Package Status

Checkpoint 13A/B copies Word Builder Farm into the portable package without
changing the live `/gaming/word-builder-farm` route and without adding a
`/skills/word-builder-farm` route.

Copied areas:

- `skills/src/modules/skills/components/games/word-builder-farm`
- `skills/src/modules/skills/assets/word-builder-farm`
- `skills/src/modules/skills/docs/games/word-builder-farm`

Migration-readiness notes:

```text
skills/src/modules/skills/docs/games/word-builder-farm/word-builder-farm-migration-readiness.md
```

The Word Builder Farm copy is intentionally not import-closed yet. Close the
portable imports in a later checkpoint before adding a root route wrapper.

Checkpoint 13C closes the avoidable portable Word Builder Farm imports:

- shared game controls now come from `skills/src/modules/skills/components/shared`
- keyboard helpers now come from `skills/src/modules/skills/components/keyboard`
- runtime imports point to the portable runtime package
- progress and sound helper usage is isolated behind
  `skills/src/modules/skills/lib/adapters`

Remaining external dependencies are intentional temporary adapters for this
isolated project. In the main project, those adapter internals should connect to
`src/core/*` services.

Checkpoint 13E adds the live root app wrapper:

```text
/app/skills/word-builder-farm/page.tsx
```

The wrapper imports from:

```text
@/skills/src/modules/skills/components/games/word-builder-farm/WordBuilderFarmGame
```

`/skills/word-builder-farm` is now the primary Skills route for Word Builder
Farm. `/gaming/word-builder-farm` remains as a compatibility route and was not
removed or redirected.

Checkpoint 13F documents the two-route QA/status state:

- `/skills/word-builder-farm` is the primary Skills route and uses the portable
  module-owned Word Builder Farm copy.
- `/gaming/word-builder-farm` remains the original compatibility route.
- Keyboard Coach / Keyboard Guide presentation can differ between the routes
  because `/skills` uses module-owned shared and keyboard components, while
  `/gaming` still uses the older root game helpers.
- This difference is acceptable temporarily; a later visual/mobile/accessibility
  checkpoint should standardize the final `/skills` experience.

Checkpoint 13G polishes the portable `/skills/word-builder-farm` route:

- uses the real Word Builder Farm `background.png` asset with a readable farm
  scene overlay
- keeps sprite/UI sheets unused because no atlas metadata is available for safe
  slicing
- improves the task card, progress garden, wrapped controls, letter slots,
  focus states, and mobile-friendly keyboard coach placement
- wires optional looping `Piano-chill.mp3` background music after Start/user
  interaction
- respects Mute/Unmute, Pause/Resume, End Round, auto-complete, page exit, and
  unmount cleanup
- keeps `/gaming/word-builder-farm` as the older compatibility route; visual
  differences between `/skills` and `/gaming` remain expected until explicitly
  unified
- does not add content expansion, route migration, API/Supabase/dashboard, or
  assignment behavior

Checkpoint 13H deepens the portable Word Builder Farm product pass:

- expands the portable task bank to 60 total local tasks, with 10 tasks for each
  grade K-5
- adds stable task IDs and skill categories to the portable task model
- avoids repeating the same task within a normal 5-task round unless the grade
  pool is exhausted
- improves the `/skills` route's farm/growth stage presentation with clearer
  growth markers and CSS-based plant beds
- documents each Word Builder Farm asset decision in the migration-readiness
  guide
- keeps sprite/UI sheets deferred until atlas metadata or individually exported
  assets are available
- preserves `/gaming/word-builder-farm` compatibility and does not add
  API/Supabase/dashboard/assignment behavior

Checkpoint 13I stabilizes the polished Word Builder Farm route:

- replaces initial random task selection with a deterministic initial task to
  avoid hydration mismatch
- keeps random task selection for Start and next-task advancement only
- adds explicit retry feedback state so old retry messages clear on edit or
  task advancement
- focuses the answer input after Start, Resume, and each new task
- auto-submits normalized exact full answers without requiring Enter
- reshapes the growth area into clearer horizontal/responsive growth beds with
  `Seed`, `Sprout`, `Leaf`, `Bud`, and `Bloom` stages
- continues using growth sprite/UI sheets as visual references only until atlas
  metadata or individual exported assets exist

Checkpoint 13J aligns Word Builder Farm with the newly extracted growth assets:

- finds extracted root assets `seed.png`, `sprout.png`, `leaf.png`, `bud.png`,
  `bloom.png`, and `farm-bed.png`
- copies those files into
  `skills/src/modules/skills/assets/word-builder-farm`
- imports the portable copies from `/skills/word-builder-farm`
- replaces CSS-only growth boxes with one compact horizontal/responsive tracker
  using the extracted images
- uses `farm-bed.png` for future/empty plots and the matching stage image for
  current/completed stages
- removes the lower duplicate farm-stage growth UI
- keeps background music looping more defensively by resetting `loop = true`
  before play and restarting if an unexpected `ended` event fires while running
  with sound enabled

Checkpoint 13K closes Word Builder Farm as the second completed Skills game
build:

- `/skills/word-builder-farm` remains the primary portable Skills route.
- `/gaming/word-builder-farm` remains a compatibility route with no redirect or
  removal.
- The polished `/skills` route keeps the visible farm background, banner,
  compact controls, icon controls, `Word Clue` label, extracted growth assets,
  submitted-attempt accuracy behavior, wrong-letter slot highlighting,
  five-task auto-complete, manual End Round, runtime preview, and optional
  `Piano-chill.mp3` background music.
- K-5 task coverage remains 60 total local tasks, with 10 tasks per grade and
  five-task rounds avoiding immediate repeats unless the pool is exhausted.
- Larger sprite/UI sheets remain reference/deferred until extracted assets or
  atlas coordinates are supplied.
- No backend/API/Supabase/dashboard/assignment behavior was added.

Checkpoint 13K.1 audits Word Builder Farm transfer readiness:

- Final classification is transferable with required platform adapter stubs.
- The Word Builder Farm game component, tasks, types, summary, shared controls,
  keyboard helpers, runtime helpers, visual assets, and background music imports
  are module-local.
- A module-local MP3 declaration now lives at
  `skills/src/modules/skills/types/audio-assets.d.ts`.
- Remaining external dependencies are adapter/platform seams:
  `progressAdapter.ts` still points to `@/lib/gaming/progress`,
  `soundAdapter.ts` still points to `@/lib/gaming/soundEffects`, and
  `SkillsGameRuntimeShell.tsx` still points to
  `@/components/healthy-play/*`.
- A target project must provide those services through `src/core/*` adapters or
  replace the adapter internals with approved module-local fallbacks.
- The package still requires a thin root route wrapper; this is expected and not
  a blocker.

## Platform Boundary

Shared platform concerns should remain in `src/core/*` in the main project.
Examples:

- auth
- billing
- entitlements
- analytics
- permissions
- feature flags
- shared API clients
- deployment and release gates

The Skills module may consume these services through explicit adapters, but it
should not own platform policy.

## Future Modules

Reading, Math, and Code can follow the same pattern:

```text
src/modules/reading/*
src/modules/math/*
src/modules/code/*
src/modules/skills/*
```

Each module should keep portable game/activity components, runtime adapters,
content banks, assets, and module docs grouped under its own module directory.

## Guardrails

- Do not migrate `/gaming` routes from this package alone.
- Do not add API routes, Supabase writes, dashboards, assignment behavior, or
  billing/auth changes from this package scaffold.
- Do not duplicate shared platform services inside the Skills module.
- Do not assume this scaffold is production-wired until a root app route and
  feature flag explicitly connect it.
- Memory Match uses the provided `Piano-chill.mp3` as optional background music
  after learner interaction. Per-event sound effects remain a future checkpoint.
