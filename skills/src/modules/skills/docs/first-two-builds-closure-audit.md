# First Two Skills Builds Closure Audit

Checkpoint: Implementation Checkpoint 13Z

Covered builds:

- Memory Match
- Word Builder Farm

Both builds are closed as learner-facing local Skills builds with primary
`/skills/[game]` routes, compatibility `/gaming/[game]` routes, local-only
runtime preview, no backend writes, and no assignment/dashboard behavior.

## Transfer Classifications

| Build | Classification | Reason |
|---|---|---|
| Memory Match | Transferable with required platform adapter stubs | Game/content/assets imports are module-local after 13Z; progress, sound, and Healthy Play still require platform adapters. |
| Word Builder Farm | Transferable with required platform adapter stubs | Game/tasks/assets imports are module-local after 13K.1; progress, sound, and Healthy Play still require platform adapters. |

No first-two build is currently classified as fully transferable with route
wrapper only.

## Memory Match Final Status

Route status:

- Primary route: `/skills/memory-match`
- Compatibility route: `/gaming/memory-match`
- Target project still needs a thin root route wrapper.

Gameplay status:

- category selection works
- K-5 category coverage exists
- Addition 8s is preserved as `assignment_future` and hidden from the normal
  player-facing selector
- card-count selection works
- picture/word pictograms are used
- Hint Peek works
- natural auto-complete works
- manual End Round remains early exit
- summary and development-only runtime preview work
- `previewOnly: true`
- `moduleId/gameKey = memory_match`
- `completionType` metadata exists
- optional `Piano-chill.mp3` background music is wired

Content/category status:

- shared local content banks are used through
  `skills/src/modules/skills/lib/content`
- standard gameplay uses unseeded pair selection and separate card-position
  shuffling
- assignment mode remains future-only

Asset/audio status:

- `assets/memory-match/background.png` is used
- `assets/audio/Piano-chill.mp3` is used
- sprite/UI state sheets remain reference/deferred

Import-closure status:

- Memory Match game imports now point to module-local shared controls, runtime,
  content, adapters, assets, and audio.
- Remaining external dependencies are shared adapter/platform dependencies.

Remaining adapter dependencies:

- progress persistence through `lib/adapters/progressAdapter.ts`
- event sound helper surface through `lib/adapters/soundAdapter.ts`
- Healthy Play/accessibility runtime through `components/runtime/SkillsGameRuntimeShell.tsx`

## Word Builder Farm Final Status

Route status:

- Primary route: `/skills/word-builder-farm`
- Compatibility route: `/gaming/word-builder-farm`
- Target project still needs a thin root route wrapper.

Gameplay status:

- input focus works after Start/Resume/new task
- exact correct answer auto-submits
- wrong typed letter slot highlights red without changing scoring
- accuracy is based on submitted attempts
- five-task auto-complete works
- manual End Round remains early exit
- Pause/Resume works
- summary and development-only runtime preview work
- `previewOnly: true`
- `moduleId/gameKey = word_builder_farm`
- `completionType` metadata exists
- optional `Piano-chill.mp3` background music is wired

Content/task status:

- K-5 task coverage exists
- 60 total local tasks
- 10 tasks per grade
- five-task rounds avoid immediate repeats unless the pool is exhausted
- future shared content-bank migration remains deferred

Asset/audio status:

- `background.png`, `banner.png`, `empty.png`, `seed.png`, `sprout.png`,
  `leaf.png`, `bud.png`, and `bloom.png` are used
- `Piano-chill.mp3` is used
- `addl_assets` is copied/preserved
- sprite/UI state sheets remain reference/deferred

Import-closure status:

- Word Builder Farm game imports point to module-local shared controls,
  keyboard helpers, runtime, adapters, assets, audio, tasks, and types.
- Remaining external dependencies are shared adapter/platform dependencies.

Remaining adapter dependencies:

- progress persistence through `lib/adapters/progressAdapter.ts`
- event sound helper surface through `lib/adapters/soundAdapter.ts`
- Healthy Play/accessibility runtime through `components/runtime/SkillsGameRuntimeShell.tsx`

## Shared Adapter Requirements

The first two builds still require target-project platform services for:

- progress persistence
- sound effects/event audio helpers
- Healthy Play runtime
- accessibility preferences
- runtime preview/dev-only visibility policy
- future feature flags
- future auth/profile identity
- future analytics/progress API

Recommended main-project ownership:

- `src/core/progress`
- `src/core/audio`
- `src/core/healthy-play`
- `src/core/feature-flags`
- `src/core/auth`
- `src/core/analytics`

The current adapter boundaries are acceptable for this isolated project. Do not
wire API/Supabase/dashboard/assignment behavior without an explicitly scoped
checkpoint.

## Shared Lessons Learned

- Game backgrounds should stay visible.
- Gameplay should fit one desktop screen at 100% whenever practical.
- Use direct extracted assets when available.
- If sprite sheets cannot be safely used, ask for extracted assets or atlas
  coordinates.
- Keep developer runtime preview development-only.
- Do not count temporary typing mistakes as attempts unless submitted.
- Store aggregate telemetry only; no raw keystroke logs, pointer trails, click
  streams, card flip history, or answer streams.
- Do not add API/Supabase/dashboard/assignment behavior unless explicitly
  scoped.
- Keep root app route wrappers thin and put game behavior inside the module.

## Main-Project Transfer Checklist

1. Copy `/skills/src/modules/skills` to `main-project/src/modules/skills`.
2. Create root route wrappers under `app/skills/[game]/page.tsx`.
3. Provide `src/core/*` adapters or temporary stubs for progress, sound, and
   Healthy Play.
4. Confirm audio/static asset import declarations are present.
5. Confirm game assets and audio files copy with the module.
6. Run lint, build, and typecheck.
7. Smoke `/skills/memory-match` and `/skills/word-builder-farm`.
8. Confirm compatibility routes if the target project keeps them.
9. Confirm no `/api/skills`, Supabase, `/rest/v1`, dashboard, or assignment
   behavior unless deliberately wired.

## Closure Decision

Memory Match and Word Builder Farm are closed as the first two completed Skills
builds in this isolated project. For transfer, both are ready at classification:

```text
Transferable with required platform adapter stubs.
```
