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

The portable package is structurally complete enough for transfer planning, but
it is not yet fully self-contained. The current `/skills/memory-match` route
works because the isolated project still resolves root `@/*` aliases.

Imports that must be reviewed before copying into the main project:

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

The detailed framework for future game work now lives at:

```text
skills/src/modules/skills/docs/skills-development-framework.md
```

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
