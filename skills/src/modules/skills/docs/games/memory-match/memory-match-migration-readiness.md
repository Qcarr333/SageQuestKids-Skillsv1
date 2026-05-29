# Memory Match Migration Readiness

Checkpoint: Implementation Checkpoint 13Z

Status: Memory Match has completed portable import closure for the Skills-owned
surface. `/skills/memory-match` remains the primary Skills route and
`/gaming/memory-match` remains compatibility. The portable Memory Match game now
imports module-owned shared controls, runtime components, runtime helpers,
content/deck helpers, progress/sound adapters, local visual assets, and local
audio assets through relative module paths. Gameplay, content, category
visibility, randomization, auto-complete, manual End Round, runtime preview, and
audio behavior were preserved.

## Route Status

- Primary Skills route: `/skills/memory-match`
- Compatibility route: `/gaming/memory-match`
- The root route wrapper remains required. The module package does not create a
  live Next.js route by itself.
- The compatibility route was not removed or redirected.

## Gameplay Status

Preserved behavior:

- category selection
- K-5 category coverage
- card-count selection
- unseeded normal-game pair selection
- separate card-position shuffling
- picture/word pictograms
- Hint Peek
- natural auto-complete
- manual End Round as early exit
- summary
- development-only runtime preview
- `previewOnly: true`
- `moduleId/gameKey = memory_match`
- `completionType` metadata
- optional looping `Piano-chill.mp3` background music
- Mute/Unmute behavior

`2nd-math-addition-8s` remains preserved as `assignment_future` and hidden from
the normal player-facing dropdown.

## Content And Category Status

Memory Match uses the shared local content package under:

```text
skills/src/modules/skills/lib/content
```

The portable game imports category and deck preview helpers from:

```text
skills/src/modules/skills/lib/content/memory-match
```

Content remains local-first and database-ready. No backend content loading,
assignment behavior, or Supabase tables were added.

## Asset And Audio Status

Required learner-facing assets are present in the portable package:

- `skills/src/modules/skills/assets/memory-match/background.png`
- `skills/src/modules/skills/assets/audio/Piano-chill.mp3`

The Memory Match asset folder also preserves the asset manifest, animation
notes, sound notes, sprite sheet, UI state sheet, and interaction diagram as
future references. Sprite/UI sheets remain deferred unless extracted assets or
atlas coordinates are supplied.

## Import Closure Status

Before 13Z, the portable Memory Match game imported directly from root aliases:

- `@/components/gaming/*`
- `@/components/skills/runtime/*`
- `@/lib/gaming/*`
- `@/lib/skills/*`
- `@/assets/skills/*`
- `@/skills/*`

13Z repointed Skills-owned imports to module-local paths:

- shared controls -> `../../shared/*`
- runtime components -> `../../runtime/*`
- progress/sound usage -> `../../../lib/adapters/*`
- runtime helpers/types -> `../../../lib/runtime/*`
- content/category/deck helpers -> `../../../lib/content/*`
- background image -> `../../../assets/memory-match/background.png`
- background music -> `../../../assets/audio/Piano-chill.mp3`

Remaining external dependencies are shared platform adapter dependencies, not
direct Memory Match game imports.

## Remaining Adapter Dependencies

| File | External dependency | Classification | Target-project requirement |
|---|---|---|---|
| `lib/adapters/progressAdapter.ts` | `@/lib/gaming/progress` | Platform adapter dependency | Provide `src/core/progress` or a scoped localStorage/no-op adapter implementation. |
| `lib/adapters/soundAdapter.ts` | `@/lib/gaming/soundEffects` | Platform adapter dependency | Provide `src/core/audio` or no-op event-sound functions. |
| `components/runtime/SkillsGameRuntimeShell.tsx` | `@/components/healthy-play/*` | Platform adapter dependency | Provide Healthy Play through `src/core/healthy-play` or a scoped module fallback. |

The top bar and summaries still link back to `/gaming`. That is a route/hub
policy dependency for the host app, not a game logic dependency. A future main
project can keep this compatibility route or provide a `/skills` landing route.

## Transfer Classification

Memory Match is classified as:

```text
Transferable with required platform adapter stubs.
```

It is not fully transferable with route-wrapper setup only because progress,
sound, and Healthy Play are still provided through platform adapter boundaries.
It is not blocked by Memory Match game imports, content imports, or asset
imports.

## Main-Project Requirements

Before moving Memory Match into the main Sage Quest Kids project:

1. Copy `/skills/src/modules/skills` to `main-project/src/modules/skills`.
2. Add a thin root route wrapper at `app/skills/memory-match/page.tsx`.
3. Provide platform adapters or temporary stubs for progress, sound, and Healthy
   Play.
4. Confirm audio/static asset import declarations are present.
5. Run lint, build, typecheck, route smoke, runtime preview smoke, and network
   safety checks.

## 13Z Validation Notes

- No gameplay behavior was intentionally changed.
- No content expansion was added.
- No API routes, Supabase writes, dashboards, assignment behavior, or per-event
  sound effects were added.
