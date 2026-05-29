# Skills Runtime Pilot Index

Purpose: compact navigation for future Codex sessions and local development
agents. This is not the full integration contract and not a long handoff.

## Where To Look

- Technical runtime guide: `/lib/skills/runtime/README.md`
- Portable route/mobile strategy: `/docs/skills-games/integration/portable-skills-module-strategy.md`
- Content/data strategy: `/docs/skills-games/integration/skills-game-content-data-strategy.md`
- Game build packet template: `/docs/skills-games/integration/game-build-packet-template.md`
- Full implementation log: `/docs/skills-games/integration/skills-games-integration-plan-notes.md`
- Long-term Supabase/API/dashboard contract: `/docs/skills-games/integration/Skills_Module_Integration_Contract.md`
- Pilot examples:
  - `/components/gaming/word-builder-farm/WordBuilderFarmGame.tsx`
  - `/components/gaming/memory-match/MemoryMatchGame.tsx`
  - `/components/gaming/galaxy-click-command/GalaxyClickCommandGame.tsx`
  - `/components/gaming/math-key-quest/MathKeyQuestGame.tsx`
  - `/components/gaming/code-keys-workshop/CodeKeysWorkshopGame.tsx`
  - `/components/gaming/target-tracker/TargetTrackerGame.tsx`
  - `/components/gaming/bug-trail-maze/BugTrailMazeGame.tsx`

## Completed Checkpoints

- 1: Skills runtime registry and local preview adapter.
- 2: Shared runtime shell pilot for Word Builder Farm.
- 3: Healthy Play and accessibility plumbing for Word Builder Farm.
- 4: Development-only local runtime debug panel.
- 5: Memory Match second pilot.
- 6: Shared runtime hardening and next-game checklist.
- 7: Galaxy Click Command third pilot.
- 8: Three-pilot QA pass.
- 9A: Compact runtime pilot index.
- 9B: Healthy Play persistence TypeScript blocker fix.
- 9C: Clean validation pass and documentation update.
- 10A: Git and validation baseline record.
- 10B: Non-interactive ESLint CLI lint gate.
- 10C: Portable Skills module route/mobile strategy.
- 10D: Skills game content/data architecture plan.
- 10E: Reusable game build packet template.
- 11A: Math Key Quest fourth local runtime pilot.
- 11C: Code Keys Workshop local runtime pilot.
- 11D: Target Tracker Adventure local runtime pilot.
- 11E: Bug Trail Maze local runtime pilot.
- 11F: Seven-pilot QA and runtime rollout status update.
- 12A: Shared Skills content-bank skeleton and selector randomization tests.
- 12B: Memory Match content category config and local deck preview helper.
- 12C: Live Memory Match standard gameplay wired to shared local content deck
  preview.
- 12D: Memory Match shared-content QA and status pass.
- 12E: Memory Match small shared local content expansion packet.
- 12F: Memory Match post-expansion QA and status pass.
- 12G: Memory Match natural auto-complete and manual early-exit behavior.
- 12H: Memory Match responsive visual/mobile board presentation polish.
- 12H.1: Memory Match asset-driven visual polish fix.
- 12I: Memory Match shared local content expansion batch 2.
- 12J: Memory Match final content and visual QA status pass.
- 12K: Portable Skills module transfer scaffold.
- 12L: Stable Memory Match copied into the portable Skills module package.
- 12M: `/skills/memory-match` thin route wrapper wired to the portable package.
- 12M.1: Memory Match post-route product polish fixes for category exposure,
  picture/word card rendering, temporary hint peek behavior, and motion toggle
  verification.
- 12M.2: Memory Match K-5 category coverage, final picture-card cleanup, and
  portable admin content guide.
- 12M.3: Memory Match optional looping `Piano-chill.mp3` background music and
  player-facing hide of future assignment Addition 8s category.
- 12N: Portable package import-path review and reusable Skills development
  framework.
- 13A/B: Word Builder Farm review, portable module copy, and closed-module
  import-path plan.
- 13C: Word Builder Farm portable import surface closure.
- 13D: Word Builder Farm natural round completion and runtime parity.
- 13E: Word Builder Farm `/skills/word-builder-farm` thin route wrapper.
- 13F: Word Builder Farm two-route QA/status pass.
- 13G: Word Builder Farm asset-driven visual/mobile/accessibility polish and
  optional `Piano-chill.mp3` background music for the `/skills` route.
- 13H: Word Builder Farm content depth and asset-utilization pass.
- 13I: Word Builder Farm UX bugfix, hydration fix, and growth-stage polish.
- 13J: Word Builder Farm extracted growth asset alignment and UI fix pass.
- 13J.1: Word Builder Farm compact horizontal/responsive growth tracker layout
  correction.
- 13J.2: Word Builder Farm final UX compression, 0/5 growth state correction,
  mobile Keyboard Guide default, and `Word Clue` label cleanup.
- 13J.3: Word Builder Farm final visual alignment with `empty.png`/`banner.png`,
  keyboard default fix, icon controls, narrower play/keyboard layout, and image
  aspect-ratio warning fix.
- 13J.4: Word Builder Farm visual-only incorrect typed-letter slot highlighting.
- 13K: Word Builder Farm final two-route QA and closure status.
- 13K.1: Word Builder Farm transfer-readiness import audit.
- 13Z: Memory Match closed-module import finalization and first-two-build
  closure audit.

## Current Baseline

- Branch: `skills_Phase3_runtime_rollout_and_game_packets`.
- Remote tracking: confirm before push.
- Post-10E packet baseline is the starting point for Phase 3 runtime rollout.
- Recommendation: push/keep this baseline before adding more runtime pilots or
  validation-gate changes.

## Current Pilots

- Word Builder Farm: proves typing/keyboard runtime integration.
- Memory Match: proves card/memory runtime integration.
- Galaxy Click Command: proves click/pointer integration with aggregate telemetry.
- Math Key Quest: proves keyboard/input runtime integration for math-answer flow.
- Code Keys Workshop: proves keyboard/input runtime integration for coding-style
  pattern and command flow.
- Target Tracker Adventure: proves pointer/tracking integration with canonical
  alias handling for `/gaming/target-tracker`.
- Bug Trail Maze: proves pointer/path-following integration with aggregate path
  accuracy and item collection telemetry.

## Seven Pilot QA Status

Latest focused QA pass: Implementation Checkpoint 11F.

Verified local-only runtime pilots:

- `/gaming/word-builder-farm`
- `/gaming/memory-match`
- `/gaming/galaxy-click-command`
- `/gaming/math-key-quest`
- `/gaming/code-keys-workshop`
- `/gaming/target-tracker`
- `/gaming/bug-trail-maze`

All seven pilots were verified for route load, start, mute toggle state, reduced
motion toggle state, pause/resume, round completion, normal summary, hidden
debug panel before round end, development-only preview panel after round end,
expandable `roundResult`, `xpEvent`, `progress`, and `registryEntry`,
`previewOnly: true`, canonical `moduleId/gameKey`, `sessionId`, `roundId`,
sound/reduced-motion metadata, aggregate-only telemetry, console
`[skills-runtime-preview]`, and no `/api/skills`, Supabase, or `/rest/v1`
traffic. The QA pass also checked that runtime previews do not include raw
keystroke logs, raw pointer trails, raw click streams, raw coordinates, or raw
frame-by-frame movement arrays.

## Reusable Runtime Pattern

- Wrap game with `SkillsGameRuntimeShell`.
- Use `useSkillsGameRuntime()` inside the game body.
- Call `runtime.beginRound()`, `runtime.pauseRound()`,
  `runtime.resumeRound()`, and `runtime.endRound()` with existing game state.
- Use `runtime.createPreviewMetadata(...)` for shared local metadata.
- Use `runtime.createRoundResult(...)` for normalized round results.
- Use `runtime.createPayloadPreview(...)` for local XP/progress preview payloads.
- Render `SkillsRuntimeDebugPanel` only after round end in development mode.
- Preserve console preview with `logSkillPayloadPreview(...)`.

## Hard Rules

- Local-only.
- `previewOnly: true` only.
- No API routes, Supabase writes, dashboards, billing gates, or route migration.
- Current playable routes stay `/gaming/[game]` until route migration is
  explicitly scoped.
- Future route target is `/skills/[game]`.
- Debug panel must stay guarded by `process.env.NODE_ENV !== 'production'`.
- Store aggregate telemetry only; no raw pointer trails or raw click streams.
- Do not re-enable `SessionTracker` until the Healthy Play update loop is fixed.

## Known Non-Blockers

- Audible sound playback is not implemented yet.
- Galaxy Click Command targets do not move in the initial build, so Slower Mode
  has no visible movement effect yet.
- Galaxy Click Command Larger Targets works visibly.
- `SessionTracker` is intentionally deferred.
- `npm run lint` runs non-interactively through ESLint CLI and currently passes
  with warnings.

## Validation Status

- `cmd /c npx tsc --noEmit --pretty false` passes.
- `cmd /c npm run build` passes.
- `cmd /c npm run lint` passes non-interactively with existing warnings.

## Portable Package Status

Checkpoint 12N adds the migration-readiness audit and reusable framework:

- Framework:
  `/skills/src/modules/skills/docs/skills-development-framework.md`
- Package guide: `/skills/README.md`

The portable Memory Match package is structurally copied under
`/skills/src/modules/skills`, but it is not fully self-contained yet. The
current `/skills/memory-match` route works because the isolated app still
resolves root `@/*` aliases. Before copying into the main project, imports that
point to root `@/components/*`, `@/lib/*`, `@/assets/*`, or `@/skills/*` should
be rewritten to either `src/modules/skills/*` for Skills-owned code or
`src/core/*` adapters for platform-owned services.

Checkpoint 13A/B adds the Word Builder Farm portable copy and review:

- Game copy:
  `/skills/src/modules/skills/components/games/word-builder-farm`
- Asset copy:
  `/skills/src/modules/skills/assets/word-builder-farm`
- Migration-readiness doc:
  `/skills/src/modules/skills/docs/games/word-builder-farm/word-builder-farm-migration-readiness.md`

No `/skills/word-builder-farm` route is added yet. The next Word Builder Farm
checkpoint should close the portable import surface before route wiring.

Checkpoint 13C closes the avoidable portable Word Builder Farm imports. The
portable game now uses Skills-owned shared controls, keyboard helpers, runtime
imports, and module adapters for progress/sound. Remaining root dependencies are
intentional adapter internals or Healthy Play platform dependencies. No
`/skills/word-builder-farm` route is added yet.

Checkpoint 13D adds Word Builder Farm natural completion parity. The live and
portable copies now auto-complete after 5 completed tasks/words, while manual
End Round remains an early-exit path. Both completion paths use the same
guarded runtime preview flow and include `completionType` metadata. No
`/skills/word-builder-farm` route is added yet.

Checkpoint 13E adds `/skills/word-builder-farm` as a thin root app wrapper that
imports the portable Word Builder Farm implementation. `/gaming/word-builder-farm`
remains unchanged as the compatibility route. Registry metadata now treats
`/skills/word-builder-farm` as the primary route and keeps `/gaming` aliases for
compatibility.

Checkpoint 13F documents two-route status. `/skills/word-builder-farm` is the
primary Skills route and `/gaming/word-builder-farm` is compatibility. Keyboard
Coach / Keyboard Guide visuals can differ temporarily because `/skills` uses the
portable module-owned helper components and `/gaming` uses the older original
helpers. Behavior is accepted as correct; final visual unification is deferred.

Checkpoint 13G polishes the portable `/skills/word-builder-farm` learner
experience using the real Word Builder Farm `background.png` and the available
asset/design notes. The task card, farm progress, letter slots, wrapped
controls, focus states, and mobile-friendly keyboard coach presentation were
improved for the `/skills` route. Optional looping background music now uses
`/skills/src/modules/skills/assets/audio/Piano-chill.mp3`, starts only after
Start/user interaction, respects Mute/Unmute and Pause/Resume, and stops on End
Round, auto-complete, page exit, and unmount. Sprite/UI sheets remain unused
because no atlas metadata exists for safe slicing. `/gaming/word-builder-farm`
remains the compatibility route and visual differences are still expected.
Content expansion, route migration, API/Supabase/dashboard, and assignment work
remain deferred.

Checkpoint 13H expands the portable Word Builder Farm task bank and records a
more explicit asset-utilization decision log. The portable task model now has
stable task IDs and optional skill categories, with 10 local tasks for each
grade K-5, 60 tasks total. Normal 5-task rounds now avoid repeating the same
task unless the grade pool is exhausted. The `/skills` route also has clearer
CSS-based farm/growth stages. `background.png` and `Piano-chill.mp3` remain the
only direct learner-facing assets; sprite sheets and UI state sheets are
deferred because no safe atlas/slicing metadata exists, while interaction
diagrams remain implementation references. `/gaming/word-builder-farm` remains
the compatibility route, and no backend/API/Supabase/dashboard/assignment work
was added.

Checkpoint 13I fixes learner-facing UX issues found after the content-depth
pass. The portable `/skills/word-builder-farm` route now uses a deterministic
initial task for hydration safety, randomizes only after Start or task
advancement, clears retry feedback when the learner edits or advances, focuses
the input after Start/Resume/new task, and auto-submits exact normalized full
answers. The growth area now uses clearer horizontal/responsive CSS-based beds
with `Seed`, `Sprout`, `Leaf`, `Bud`, and `Bloom` stages. Growth sprite/UI
sheets remain reference-only until atlas metadata or individual exported assets
exist. `/gaming/word-builder-farm` remains compatibility, and no
backend/API/Supabase/dashboard/assignment work was added.

Checkpoint 13J uses the manually extracted Word Builder Farm growth assets. The
root files `seed.png`, `sprout.png`, `leaf.png`, `bud.png`, `bloom.png`, and
`farm-bed.png` were copied into the portable package and imported by
`/skills/word-builder-farm`. The route now has one compact horizontal/responsive
growth tracker: future stages use `farm-bed.png`, and current/completed stages
use the matching growth image. The lower duplicate farm-stage UI was removed.
Background music loop reliability was tightened by reasserting `music.loop =
true` before play and restarting if an unexpected `ended` event fires while the
round is running with sound enabled. `/gaming/word-builder-farm` remains
compatibility, and no backend/API/Supabase/dashboard/assignment work was added.

Checkpoint 13J.1 corrects the growth tracker layout after user QA found the
plots still visually stacked and too dominant. The `/skills/word-builder-farm`
tracker now sits near the prompt/input and Round Goals flow, uses explicit
flex wrapping so desktop/tablet can show Seed, Sprout, Leaf, Bud, and Bloom
side by side, constrains extracted image sizing so farm beds do not stretch
into banners, and preserves one primary growth tracker only. `/gaming` remains
compatibility, and no backend/API/Supabase/dashboard/assignment work was added.

Checkpoint 13J.2 compresses the learner flow before final QA. At `0/5`, all
growth plots remain empty with `farm-bed.png`; `seed.png` appears only after the
first correct word, and later stages progress through sprout, leaf, bud, and
bloom as words are completed. The control row now sits higher in the game
panel, the Keyboard Guide defaults hidden when a mobile/narrow-screen learner
starts a round, extra vertical spacing and repeated instruction text were
reduced, and the visible `Prompt` label is now `Word Clue`. Gameplay, runtime
preview, music, `/gaming` compatibility, and backend/network boundaries were
preserved.

Checkpoint 13J.3 aligns the final `/skills/word-builder-farm` polish more
closely to the prepared visual target. `empty.png` and `banner.png` were found
in the root asset package, copied into the portable package, and used directly:
empty plots now use `empty.png`, while the banner appears in the game-panel
header. The root `addl_assets` folder was copied into the portable package and
contains duplicate extracted growth stage images. The play panel and keyboard
guide are narrower, controls remain high in the panel with icons for
sound/motion/keyboard guide, desktop/tablet ready state restores Keyboard Guide
visibility for all grades while mobile round start hides it, and growth images
use fixed wrappers with `fill`/`objectFit: contain` to avoid Next Image
aspect-ratio warnings. No backend/API/Supabase/dashboard/assignment behavior was
added.

Checkpoint 13J.4 adds visual-only self-correction guidance to
`/skills/word-builder-farm`. Letter slots now compare typed characters to the
expected character by position and highlight typed mismatches with a rose
error state. Empty future slots remain neutral, correct typed slots remain
friendly/neutral, and attempts/scoring/auto-submit/submitted-answer behavior are
unchanged. No backend/API/Supabase/dashboard/assignment behavior was added.

Checkpoint 13K closes Word Builder Farm as the second completed Skills game
build after Memory Match. `/skills/word-builder-farm` is the primary portable
Skills route, while `/gaming/word-builder-farm` remains compatibility with no
redirect or removal. Final status confirms submitted-attempt accuracy, red
wrong-letter slot guidance, input focus, exact-answer auto-submit, five-task
auto-complete, manual End Round, Pause/Resume, development-only runtime preview,
optional `Piano-chill.mp3` background music, K-5 task coverage with 60 total
tasks, visible farm background/banner/growth assets, responsive desktop/mobile
layout, and no backend/API/Supabase/REST/dashboard/assignment behavior.

Checkpoint 13K.1 audits Word Builder Farm's portable import surface. The direct
Word Builder Farm game, tasks, summary, shared controls, keyboard helpers,
runtime helpers, visual assets, and `Piano-chill.mp3` imports are module-local.
A module-local MP3 declaration was added under
`/skills/src/modules/skills/types/audio-assets.d.ts`. The package is classified
as transferable with required platform adapter stubs: `progressAdapter.ts`,
`soundAdapter.ts`, and `SkillsGameRuntimeShell.tsx` still depend on root
progress, sound, and Healthy Play services that a target project must provide
through `src/core/*` adapters or replace with approved module-local fallbacks.
Portable Memory Match root aliases remain outside this Word Builder Farm audit
and should be handled in 13Z.

Checkpoint 13Z closes Memory Match's Skills-owned portable imports. The
portable Memory Match game now imports module-local shared controls, runtime,
runtime helpers/types, content/category/deck helpers, adapters, memory-match
background asset, and `Piano-chill.mp3`. Remaining external dependencies are
the shared platform adapter seams: progress, sound, and Healthy Play. The
first-two-build audit at
`/skills/src/modules/skills/docs/first-two-builds-closure-audit.md` classifies
both Memory Match and Word Builder Farm as transferable with required platform
adapter stubs.

## Shared Content Foundation

Checkpoint 12A adds a local-first, database-ready content skeleton under
`/lib/skills/content`.

- Shared types: `/lib/skills/content/types.ts`
- Subject seed banks: math, literacy, science, and social studies
- Selectors: `/lib/skills/content/selectors/contentFilters.ts`
- Randomization: `/lib/skills/content/selectors/randomization.ts`
- Memory Match adapter:
  `/lib/skills/content/adapters/memoryMatchContentAdapter.ts`
- Lightweight validation preview:
  `/lib/skills/content/selectors/contentSelectionPreview.ts`

The content layer is not wired into live gameplay yet. It is intended to support
future Memory Match standard Skills Hub gameplay and future assignment-driven
practice. Normal gameplay should use unseeded pair selection and separate card
position shuffling; seeded selection is reserved for QA/debugging and future
stable assignment behavior.

Checkpoint 12B adds Memory Match-specific category and deck-preview helpers:

- Category config:
  `/lib/skills/content/memory-match/memoryMatchCategories.ts`
- Deck preview:
  `/lib/skills/content/memory-match/memoryMatchDeckPreview.ts`
- Barrel export:
  `/lib/skills/content/memory-match/index.ts`

The preview helper accepts a `categoryId`, requested card count, and optional
seed. It filters shared content, maps card count to pair count, selects pairs,
converts pairs to cards, and shuffles card positions separately from pair
selection. It remains local-only and is not connected to live Memory Match
gameplay.

Checkpoint 12C wires `/gaming/memory-match` standard gameplay to the local deck
preview layer. The live game now uses category/card-count config, unseeded pair
selection, and separate unseeded card-position shuffling. Assignment mode remains
future-only, and no backend/API/Supabase/dashboard/route behavior was added.

Checkpoint 12D QA confirms the shared-content Memory Match path loads, exposes
category and card-count selectors, starts from shared content, preserves matching
and round summary behavior, emits the local runtime preview with deck metadata,
and makes no backend/API/Supabase/REST requests. Randomization QA confirmed five
normal starts with the same category/card count produced five unique board
orders. Future polish should add natural auto-completion when all pairs are
matched; current QA still uses End Round to force summary/preview validation.

Checkpoint 12E expands the shared local content pools for existing Memory Match
categories:

- `k-uppercase-lowercase`: 26 pairs, supports 10/12/16/20-card boards.
- `k-picture-word`: 20 pairs, supports 10/12/16/20-card boards.
- `k-beginning-sound`: 12 guided/future-sensitive pairs, supports
  10/12/16/20-card boards.
- `2nd-math-addition`: 19 pairs, supports 10/12/16/20-card boards.
- `2nd-math-addition-8s`: 13 focus-8 pairs, supports 10/12/16/20-card boards.

No assignment/dashboard/backend/route/runtime behavior changed.

Checkpoint 12F verifies the post-expansion Memory Match path. Live standard
gameplay categories `k-uppercase-lowercase`, `k-picture-word`, and
`2nd-math-addition` all produced playable 10, 12, 16, and 20-card boards.
Randomization still produced different board orders across starts, runtime
preview metadata remained intact, and no backend/API/Supabase/REST traffic was
observed. `k-beginning-sound` and `2nd-math-addition-8s` remain
guided/future-preview categories rather than standard UI categories, but their
eligible pools support the current card-count options.

Checkpoint 12G adds natural Memory Match completion. The game now completes
automatically when all active pairs are matched, while End Round remains a
manual early-exit option. Runtime previews include `completionType` with
`auto_complete` or `manual_end`, and the preview flow still logs exactly once
per completed round in focused QA. No backend/API/Supabase/dashboard/route or
assignment behavior was added.

Checkpoint 12H polishes the Memory Match learner-facing board presentation.
The ready state now uses a cleaner setup panel, the active round shows progress
and board context, and cards use a responsive two-to-five-column grid with
larger tap targets, visible focus states, ARIA state, clearer face-down,
revealed, and matched visuals, and reduced-motion-safe transitions. Shared
content wiring, unseeded randomization, natural auto-complete, manual End
Round, local runtime preview, and `/gaming/memory-match` routing were preserved.
No content expansion, backend/API/Supabase/dashboard/route migration, or
assignment behavior was added.

Checkpoint 12H.1 tightens the Memory Match visual layer against the available
`/assets/skills/memory-match` direction. The game now uses the real classroom
tabletop `background.png`, and the card/panel CSS mirrors the active asset
package guidance: rounded educational cards, blue star card backs, cream
revealed faces, lime matched state, soft classroom panels, and clean mobile
spacing. The sprite and UI state sheets were used as visual references only; no
sprite slicing or new asset paths were introduced. Shared content,
randomization, auto-complete, manual early exit, runtime preview, and current
route behavior were preserved. Content expansion remains deferred to 12I, and
assignment mode remains future-only.

Checkpoint 12I expands shared local Memory Match content without changing live
game behavior. Kindergarten picture/word now has 40 records, Kindergarten
beginning sound has 20 guided/future-sensitive records, 2nd grade addition has
40 records, focus-8 addition remains at 13 records, and science/social studies
starter term-definition banks each have 12 records for future category growth.
Memory Match category config was not changed; standard UI categories remain the
same. The expansion is local-first, database-ready, and still picked up through
the shared content index.

Checkpoint 12J verifies Memory Match as stable after shared content expansion,
natural auto-complete, and asset-driven visual polish. Content QA confirmed 150
shared records, no duplicate content IDs, no duplicate exact math equations, and
current standard categories supporting 10, 12, 16, and 20-card boards. Live QA
confirmed desktop/mobile ready states, 10-card and 20-card boards, card flips,
manual End Round, auto-complete, development-only runtime preview metadata,
unseeded randomization, and no backend/API/Supabase/REST traffic. Science and
social studies pools are present for future category work but are not exposed as
standard Memory Match UI categories.

Checkpoint 12K creates the portable Skills module transfer scaffold at
`/skills/src/modules/skills`. This package is intended to map into the main
project as `src/modules/skills/*`, while shared platform services remain under
`src/core/*`. The scaffold is structure/documentation only: current live code,
imports, `/gaming/memory-match`, runtime behavior, content, UI, API/Supabase,
dashboard, and assignment behavior were not changed. See `/skills/README.md`
for the transfer and route-wrapper strategy.

Checkpoint 12L copies the stable Memory Match module surface into the portable
package without changing live imports or routes. The package now mirrors:

- `/components/gaming/memory-match`
  -> `/skills/src/modules/skills/components/games/memory-match`
- `/components/skills/runtime`
  -> `/skills/src/modules/skills/components/runtime`
- `/lib/skills/runtime`
  -> `/skills/src/modules/skills/lib/runtime`
- `/lib/skills/content`
  -> `/skills/src/modules/skills/lib/content`
- `/assets/skills`
  -> `/skills/src/modules/skills/assets`
- `/docs/skills-games/integration`
  -> `/skills/src/modules/skills/docs/integration`

The live app still uses the original working files and `/gaming/memory-match`
remains the active route.

Checkpoint 12M adds `/app/skills/memory-match/page.tsx` as a thin root app
wrapper importing Memory Match from the portable package at
`/skills/src/modules/skills/components/games/memory-match`. The canonical
Memory Match registry route now points to `/skills/memory-match`, while
`/gaming/memory-match` remains available as a temporary compatibility route.
No backend/API/Supabase/dashboard/assignment behavior was added.

Checkpoint 12M.1 fixes learner-facing Memory Match polish on both
`/skills/memory-match` and `/gaming/memory-match`. The category selector now
includes the safe local category configs, picture/word prompt cards render as
visual clue tiles instead of text such as `door picture`, Hint Reveal is now a
temporary Hint Peek, and motion remains enabled by default with the existing
Reduce Motion toggle preserved. Sound playback remains deferred.

Checkpoint 12M.2 adds at least one safe visible Memory Match category path for
every grade K-5. It adds modest local-first content for 1st grade literacy
vocabulary, 3rd grade science terms, 4th grade social studies terms, and 5th
grade science terms. Picture/word cards now show only pictograms on the picture
side, with accessible labels preserved. The portable admin content guide lives
at `/skills/src/modules/skills/docs/memory-match-admin-content-guide.md`.

Checkpoint 12M.3 wires the provided
`/skills/src/modules/skills/assets/audio/Piano-chill.mp3` as optional looping
Memory Match background music. Music starts only after Start/unmute interaction,
respects Mute/Unmute, pauses on Pause, resumes on Resume when sound is enabled,
and stops on round end or unmount. Per-event sound effects remain future-only.
`2nd-math-addition-8s` remains in code/content for future assignment use but is
hidden from the normal player-facing category selector.

## Recommended Next Checkpoints

- 11: Continue additional runtime pilots using the game build packet template.
- 11B: Focused QA pass for Math Key Quest after local review.
- 11C: Continue runtime rollout with one approved target game, using the packet
  template and four-pilot pattern.
- 11F: Focused QA/status pass after Bug Trail Maze, or continue one
  approved runtime pilot with the packet template.
- 11G: Continue one approved runtime pilot with the packet template, or pause
  runtime rollout for a cleanup/merge checkpoint.
- 12B: Wire Memory Match to the shared content bank for standard Skills Hub
  gameplay only, preserving current runtime behavior and keeping assignment
  mode future-only.
- 12C: Wire live Memory Match standard gameplay to the local deck preview layer,
  using unseeded standard-game selection and separate card-position shuffling.
- 12D: Focused Memory Match content QA/status pass, then decide between a small
  content expansion checkpoint or a visual/mobile redesign packet.
- 12E: Memory Match content expansion packet, or 12E-alt Memory Match
  learner-experience polish packet, depending on priority.
- 12F: Focused Memory Match post-expansion QA/status pass, or begin a scoped
  learner-experience polish packet.
- 12G: Scoped Memory Match learner-experience polish, such as natural
  auto-completion and mobile-friendly board presentation, if approved.
- 12H: Focused Memory Match learner-flow QA/status pass, or begin mobile-friendly
  board presentation polish if explicitly approved.
- 12N: Portable package import-path review/migration-readiness audit, if
  explicitly approved, without removing the compatibility route.
- 14A: Start the next approved game build using the combined framework:
  packet/review, portable copy, import closure, runtime parity, route wrapper,
  asset/mobile/accessibility polish, and final QA as scoped.
- Future content expansion planning for one approved game, with no backend work
  unless explicitly scoped.
