# Word Builder Farm Migration Readiness

Checkpoint: Implementation Checkpoint 13K

Status: Word Builder Farm is closed as the second completed Skills game build
after Memory Match. `/skills/word-builder-farm` is the primary portable Skills
route, while `/gaming/word-builder-farm` remains a compatibility route with no
redirect. The polished `/skills` route preserves the visible farm background,
banner, compact high-position controls, icon controls, `Word Clue` label,
compact growth row, empty/seed/sprout/leaf/bud/bloom growth logic, red
wrong-letter slot highlighting, mobile Keyboard Guide default, input focus,
exact-answer auto-submit, five-task auto-complete, submitted-attempt accuracy,
and optional `Piano-chill.mp3` background music. Runtime preview remains
local-only and development-only after completion. No backend, API, Supabase,
dashboard, assignment behavior, route removal, content expansion, per-event
sound effects, or scoring-policy changes were added in 13K.

## 1. Files Reviewed

Live game:

- `/components/gaming/word-builder-farm/WordBuilderFarmGame.tsx`
- `/components/gaming/word-builder-farm/RoundSummary.tsx`
- `/components/gaming/word-builder-farm/tasks.ts`
- `/components/gaming/word-builder-farm/types.ts`
- `/app/gaming/word-builder-farm/page.tsx`

Assets:

- `/assets/skills/word-builder-farm/background.png`
- `/assets/skills/word-builder-farm/sprite-sheet.png`
- `/assets/skills/word-builder-farm/sprite-sheet-growth.png`
- `/assets/skills/word-builder-farm/ui-state-sheet.png`
- `/assets/skills/word-builder-farm/ui-state-sheet-growth.png`
- `/assets/skills/word-builder-farm/interaction-state-diagram.png`
- `/assets/skills/word-builder-farm/interaction-state-diagram-growth.png`
- `/assets/skills/word-builder-farm/asset-manifest.md`
- `/assets/skills/word-builder-farm/animation-notes.md`
- `/assets/skills/word-builder-farm/sound-notes.md`
- `/assets/skills/word-builder-farm/reference/README.md`

Prompt and framework docs:

- `/docs/skills-games/initial-build-prompts/Game-4-Word-Builder-Farm.md`
- `/docs/skills-games/refinement-prompts/word-builder-farm-refinement-prompt.md`
- `/skills/src/modules/skills/docs/skills-development-framework.md`
- `/docs/skills-games/integration/runtime-pilot-index.md`
- `/docs/skills-games/integration/portable-skills-module-strategy.md`

## 2. Copied Paths

Game files:

```text
/components/gaming/word-builder-farm
  -> /skills/src/modules/skills/components/games/word-builder-farm
```

Assets:

```text
/assets/skills/word-builder-farm
  -> /skills/src/modules/skills/assets/word-builder-farm
```

Game docs:

```text
/docs/skills-games/initial-build-prompts/Game-4-Word-Builder-Farm.md
  -> /skills/src/modules/skills/docs/games/word-builder-farm/initial-build-prompt.md

/docs/skills-games/refinement-prompts/word-builder-farm-refinement-prompt.md
  -> /skills/src/modules/skills/docs/games/word-builder-farm/refinement-prompt.md
```

## 3. Current Live Route

Current live routes:

```text
/skills/word-builder-farm
/gaming/word-builder-farm
```

Primary Skills route:

```text
/app/skills/word-builder-farm/page.tsx
  imports from /skills/src/modules/skills/components/games/word-builder-farm/WordBuilderFarmGame
```

Compatibility route:

```text
/app/gaming/word-builder-farm/page.tsx
  imports from /components/gaming/word-builder-farm/WordBuilderFarmGame
```

## 4. Future Route Target

Future route target is now active:

```text
/skills/word-builder-farm
```

Expected route wrapper pattern:

```text
/app/skills/word-builder-farm/page.tsx
  imports from /skills/src/modules/skills/components/games/word-builder-farm
```

Keep `/gaming/word-builder-farm` as a compatibility route until route retirement
is explicitly scoped.

Registry metadata:

- primary route: `/skills/word-builder-farm`
- compatibility aliases: `word-builder-farm`, `gaming/word-builder-farm`,
  `/gaming/word-builder-farm`
- component folder:
  `skills/src/modules/skills/components/games/word-builder-farm`
- `/gaming/word-builder-farm` remains documented as temporary compatibility

## 5. Current Runtime Status

Word Builder Farm is already a local Skills runtime pilot.

Current runtime behavior:

- wraps with `SkillsGameRuntimeShell`
- uses `useSkillsGameRuntime`
- calls `beginRound`, `pauseRound`, `resumeRound`, and `endRound`
- creates normalized round results
- creates local payload previews
- logs `[skills-runtime-preview]`
- renders `SkillsRuntimeDebugPanel` after round end in development
- keeps preview behavior local-only
- supports `completionType` metadata with `auto_complete` and `manual_end`
- auto-completes after 5 completed tasks/words
- preserves manual End Round as an early-exit path
- uses a deterministic first task for initial render to avoid server/client
  hydration mismatch
- random task selection happens only after Start or when advancing to the next
  task

Known runtime notes:

- SessionTracker remains deferred globally.
- Runtime preview is already useful for future migration checks.
- No backend/API/Supabase production writes were added by this checkpoint.
- The runtime debug panel remains development-only and appears after round
  completion. It is not intended for production learner UI, and a release sweep
  should confirm it is hidden in production builds.

## 6. Gameplay Loop Status

Current loop:

- learner selects grade
- starts a round
- receives one typing/literacy task at a time
- types an answer
- correct answers increase words completed, XP, streak, and farm progress text
- incorrect answers reset streak and allow retry
- completing 5 tasks/words automatically creates summary and local runtime
  preview
- End Round still creates summary and local runtime preview as an early-exit
  path
- normal gameplay avoids repeating the same task in a 5-task round unless the
  grade pool is exhausted
- input auto-focuses after Start, Resume, and task advancement
- exact normalized full answers auto-submit without requiring Enter
- retry feedback is explicit and clears when the learner edits or advances to a
  new task

Current gaps for future polish:

- farm growth now uses extracted growth assets, but letter tiles/slots and
  richer planting interactions remain CSS/component-based
- the prompt docs describe richer letter tiles, planting, sorting, phonics, and
  growth systems than the current implementation provides
- broader prompt/content docs include encoding artifacts; learner-facing polish
  should continue cleaning these as game content expands

## 7. Task And Content Status

Current portable content lives in:

```text
/skills/src/modules/skills/components/games/word-builder-farm/tasks.ts
```

Current portable task counts:

- Kindergarten: 10 tasks
- 1st: 10 tasks
- 2nd: 10 tasks
- 3rd: 10 tasks
- 4th: 10 tasks
- 5th: 10 tasks
- Total: 60 tasks

Content examples:

- K: letter recognition plus CVC words such as `cat`, `dog`, `sun`, `map`,
  `hen`, `pig`, and `cup`
- 1st: sight words and simple spelling such as `the`, `and`, `play`, `jump`,
  `read`, and `little`
- 2nd: spelling/vocabulary/phonics patterns such as `friend`, `bright`,
  `train`, `shell`, `chair`, `garden`, and `sprout`
- 3rd: vocabulary and academic definitions such as `compare`, `describe`,
  `predict`, `explain`, and `season`
- 4th: prefixes, suffixes, and academic vocabulary such as `preview`,
  `rewrite`, `helpful`, `fraction`, and `organize`
- 5th: academic/context vocabulary such as `evidence`, `analyze`,
  `conclusion`, `resource`, `strategy`, and `persuade`

The current portable structure is still local and component-adjacent, but it is
deep enough for repeated 5-task runtime rounds without immediate repetition.

Future content work should:

- move or mirror word/phonics/vocabulary tasks into a Skills-owned content bank
- keep content outside the UI/game loop
- include unique content IDs
- include grade, difficulty, skill category, locale, tags, and metadata
- support unseeded normal gameplay
- reserve seeded behavior for QA or future assignments only
- avoid raw child input telemetry

## 8. Asset Status

The Word Builder Farm asset folder is strong and guided the 13G polish pass.

Available assets include:

- background image
- main sprite sheet
- growth sprite sheet
- extracted growth stage images: `seed.png`, `sprout.png`, `leaf.png`,
  `bud.png`, `bloom.png`, and `farm-bed.png`
- extracted empty plot and banner images: `empty.png` and `banner.png`
- additional copied growth assets under `addl_assets`
- UI state sheet
- growth UI state sheet
- main interaction diagram
- growth interaction diagram
- manifest
- animation notes
- sound notes
- reference README

Assets/design references inspected in 13G/13H:

- `/skills/src/modules/skills/assets/word-builder-farm/asset-manifest.md`
- `/skills/src/modules/skills/assets/word-builder-farm/reference/README.md`
- `/skills/src/modules/skills/assets/word-builder-farm/animation-notes.md`
- `/skills/src/modules/skills/assets/word-builder-farm/sound-notes.md`
- `/skills/src/modules/skills/assets/word-builder-farm/background.png`
- `/skills/src/modules/skills/assets/word-builder-farm/sprite-sheet.png`
- `/skills/src/modules/skills/assets/word-builder-farm/sprite-sheet-growth.png`
- `/skills/src/modules/skills/assets/word-builder-farm/ui-state-sheet.png`
- `/skills/src/modules/skills/assets/word-builder-farm/ui-state-sheet-growth.png`
- `/skills/src/modules/skills/assets/word-builder-farm/interaction-state-diagram.png`
- `/skills/src/modules/skills/assets/word-builder-farm/interaction-state-diagram-growth.png`
- `/assets/skills/word-builder-farm/seed.png`
- `/assets/skills/word-builder-farm/sprout.png`
- `/assets/skills/word-builder-farm/leaf.png`
- `/assets/skills/word-builder-farm/bud.png`
- `/assets/skills/word-builder-farm/bloom.png`
- `/assets/skills/word-builder-farm/farm-bed.png`

Asset usage in 13G:

- `background.png` is used as the `/skills/word-builder-farm` page background
  with a soft readable overlay.
- The asset docs informed the farm/growth visual direction, progress garden,
  and reduced-motion-safe presentation.
- Sprite sheets and UI state sheets were reviewed but not sliced because no safe
  atlas metadata was available.

13I asset/reference usage:

- `ui-state-sheet-growth.png`, `sprite-sheet-growth.png`, and
  `interaction-state-diagram-growth.png` were used as visual references for the
  horizontal 5-stage growth-bed layout.
- The live UI still uses CSS-based growth plots rather than direct sprite
  slicing because no reliable atlas metadata is available.
- Stage labels now use child-friendly growth wording: `Seed`, `Sprout`, `Leaf`,
  `Bud`, and `Bloom`.

13J extracted growth asset usage:

- New extracted files found in `/assets/skills/word-builder-farm`:
  `seed.png`, `sprout.png`, `leaf.png`, `bud.png`, `bloom.png`, and
  `farm-bed.png`.
- These files were copied into
  `/skills/src/modules/skills/assets/word-builder-farm`.
- `/skills/word-builder-farm` now imports the portable copies directly.
- One compact growth tracker uses:
  - `farm-bed.png` for future/empty stages
  - `seed.png` for Stage 1
  - `sprout.png` for Stage 2
  - `leaf.png` for Stage 3
  - `bud.png` for Stage 4
  - `bloom.png` for Stage 5
- The duplicate lower `Farm stage` growth summary was removed/merged into the
  main tracker.
- Sprite-sheet slicing and background-position cropping remain deferred.

13J.1 growth tracker layout correction:

- The growth tracker was moved from the top header into the gameplay panel near
  the prompt/input, letter slots, and Round Goals area.
- The tracker uses explicit flex wrapping so desktop/tablet layouts show the
  five stages side by side, while narrow mobile widths can wrap compactly.
- Stage image sizing is constrained with fixed heights and `object-contain` so
  `farm-bed.png` and the growth images do not stretch across the page.
- Only one primary growth tracker remains.

13J.2 final UX compression and growth state polish:

- At `0/5`, all five stages use `farm-bed.png`; `seed.png` is not shown until
  the first correct submitted word.
- Completed stages show their extracted growth image, the next stage is
  highlighted with the empty farm bed, and future stages remain empty/ready.
- On mobile/narrow screens, starting a round hides the Keyboard Guide by
  default so the learner sees the prompt and input sooner.
- The control row moved into the top of the game panel so Start, Pause/Resume,
  End Round, Mute/Unmute, Reduce Motion, and Show/Hide Keyboard Guide are
  easier to reach.
- Vertical spacing was tightened around the header, prompt card, input, letter
  slots, growth tracker, and Round Goals.
- The visible task label changed from `Prompt` to `Word Clue`.

13J.3 final visual alignment and compression:

- `empty.png` was found in the root Word Builder Farm assets, copied into the
  portable package, and now replaces `farm-bed.png` for uncompleted/future
  stages.
- `banner.png` was found, copied into the portable package, and used in the
  game-panel header without replacing the accessible route/top-bar title.
- The root `addl_assets` folder was copied into the portable package; it
  contains duplicate extracted growth images, not a separate empty/banner set.
- The play area max width was narrowed so the farm background remains more
  visible around the sides.
- The growth row now uses a responsive grid so planters distribute across the
  play area on desktop/tablet and wrap compactly on mobile.
- The Keyboard Guide is hidden on mobile round start only; desktop/tablet ready
  state restores the guide even for 3rd, 4th, and 5th grade.
- The keyboard/coach area was narrowed so it does not dominate the desktop
  layout.
- Sound, motion, and Keyboard Guide controls now include inline icons.
- Growth images render inside fixed-size wrappers with `fill` and
  `objectFit: contain` to avoid Next Image aspect-ratio warnings.
- 13J.3 headless browser smoke observed zero hydration or Next Image
  aspect-ratio console warnings on `/skills/word-builder-farm`.

13J.4 letter slot error highlighting:

- Each visible letter slot now compares the typed character to the expected
  character at the same position.
- Typed wrong letters use a rose border/background/text treatment so the
  learner can see which character needs fixing.
- Empty future slots remain neutral and are not marked as errors.
- Correct typed slots remain neutral/friendly.
- Each slot has a `title` and `aria-label`; wrong slots say the typed character
  and that a different letter is expected without exposing the correct answer.
- This is visual guidance only. It does not count attempts, change scoring,
  change auto-submit, or alter the submitted incorrect-answer path.

13K final two-route QA and closure status:

- `/skills/word-builder-farm` is the primary learner route and uses the portable
  module copy.
- `/gaming/word-builder-farm` still loads as compatibility and was not
  redirected or removed.
- User QA confirmed no hydration mismatch, exact-answer auto-submit, five-task
  auto-complete, manual End Round, background music behavior, and no forbidden
  `/api/skills`, Supabase, or `/rest/v1` traffic.
- Wrong typed letters highlight only the affected slot. Fixing the letter clears
  the red state. Empty future slots and correct typed slots remain neutral.
- Accuracy is intentionally submitted-attempt based for v1: temporary wrong
  typing does not count as a missed attempt, correct auto-submit counts as a
  submitted correct attempt, and wrong answers submitted with Enter count as
  incorrect attempts.
- Desktop is usable at 100% with the farm background visible around the narrower
  play panel. Mobile around 360/375px remains usable with no horizontal
  overflow and a hidden-by-default Keyboard Guide on round start.
- K-5 task coverage remains 60 total tasks: 10 tasks per grade. Normal five-task
  rounds avoid immediate repeats unless a grade pool is exhausted.
- Asset usage is stable: `background.png`, `banner.png`, `empty.png`,
  `seed.png`, `sprout.png`, `leaf.png`, `bud.png`, `bloom.png`, and
  `Piano-chill.mp3` are used. `addl_assets` remains copied/preserved.
- Larger sprite and UI sheets remain reference/deferred until extracted assets
  or atlas coordinates are supplied.
- `favicon.ico` 404, if observed in local smoke, is a global static asset polish
  item and does not block Word Builder Farm closure.

13K lessons for future game polish:

- Game backgrounds should remain visible; avoid burying prepared scenes behind
  edge-to-edge panels.
- Gameplay should fit one desktop screen at 100% whenever practical.
- Use direct extracted assets when they are available.
- If sprite/UI sheets cannot be safely used, request extracted assets or atlas
  coordinates before attempting sprite slicing.

13K.1 transfer-readiness import audit:

- Classification: transferable with required platform adapter stubs.
- Word Builder Farm's direct game imports are module-local or framework imports:
  React, Next `Image`, Next `Link` in the summary/top bar, module-owned shared
  controls, module-owned keyboard helpers, module-owned runtime components,
  module-owned runtime helpers, module adapters, module-local tasks/types,
  module-local visual assets, and module-local `Piano-chill.mp3`.
- The portable task files, types, and `RoundSummary` are module-local.
- Keyboard helper imports are module-local under
  `/skills/src/modules/skills/components/keyboard`.
- Shared controls are module-local under
  `/skills/src/modules/skills/components/shared`.
- Audio and visual assets used by Word Builder Farm are present under the
  portable package.
- Added `/skills/src/modules/skills/types/audio-assets.d.ts` so an MP3 import
  declaration travels with the module package.

Remaining Word Builder Farm transfer dependencies:

| File | External import | Classification | Target-project requirement |
|---|---|---|---|
| `lib/adapters/progressAdapter.ts` | `@/lib/gaming/progress` | Platform adapter dependency | Provide a `src/core/*` progress service or replace adapter internals with module-local localStorage/no-op behavior. |
| `lib/adapters/soundAdapter.ts` | `@/lib/gaming/soundEffects` | Platform adapter dependency | Provide a `src/core/*` sound service or replace adapter internals with no-op event-sound functions. |
| `components/runtime/SkillsGameRuntimeShell.tsx` | `@/components/healthy-play/*` | Platform adapter dependency | Provide Healthy Play from `src/core/*`/platform UI, or copy an approved module-owned fallback before transfer. |

Findings outside the Word Builder Farm dependency path:

- Portable Memory Match still has root alias imports such as `@/components/*`,
  `@/lib/*`, `@/assets/*`, and `@/skills/*`.
- Those are not required for Word Builder Farm transfer, but they should be
  resolved during the planned 13Z Memory Match closed-module import pass.

Route-wrapper requirement:

- `/skills/src/modules/skills` is source code and assets only. It does not
  create a live route by itself.
- A target project still needs a thin root app route wrapper, such as
  `/app/skills/word-builder-farm/page.tsx`, importing the module game component.
- This route wrapper requirement is expected and is not a transfer blocker.

13H asset utilization decision log:

| Asset | Current use | Decision | Recommended next use |
|---|---|---|---|
| `background.png` | Used in `/skills/word-builder-farm` as the full-page farm background. | Keep using now. | Tune crop/overlay during final responsive QA. |
| `farm-bed.png` | Used directly for empty/future growth stages. | Keep using now. | Tune display size after final responsive QA. |
| `seed.png` | Used directly for Stage 1. | Keep using now. | Consider light reduced-motion-safe completion treatment later. |
| `sprout.png` | Used directly for Stage 2. | Keep using now. | Consider light reduced-motion-safe completion treatment later. |
| `leaf.png` | Used directly for Stage 3. | Keep using now. | Consider light reduced-motion-safe completion treatment later. |
| `bud.png` | Used directly for Stage 4. | Keep using now. | Consider light reduced-motion-safe completion treatment later. |
| `bloom.png` | Used directly for Stage 5. | Keep using now. | Consider light reduced-motion-safe completion treatment later. |
| `sprite-sheet.png` | Not directly rendered. | Deferred because the manifest describes asset groups but does not provide reliable coordinates/atlas metadata. | Add atlas metadata or export individual tile/slot/feedback sprites before implementation. |
| `sprite-sheet-growth.png` | Not directly rendered. | Deferred because crop/plant growth sprites cannot be safely sliced from the sheet. | Export individual seed/sprout/bloom/mastery assets or provide atlas coordinates. |
| `ui-state-sheet.png` | Used as a design reference only. | Deferred as a learner-facing image because it is a state/reference sheet, not a single UI asset. | Use as a checklist for future task-panel, tile, retry, assist, and summary polish. |
| `ui-state-sheet-growth.png` | Used as a design reference only. | Deferred as a learner-facing image because it is a state/reference sheet. | Use to guide future planted-word rows and bloom/mastery UI once components are built. |
| `interaction-state-diagram.png` | Used as implementation reference only. | Not a learner-facing asset. | Continue using for route/gameplay QA and state-machine checks. |
| `interaction-state-diagram-growth.png` | Used as implementation reference only. | Not a learner-facing asset. | Continue using for future growth-system and completion-state planning. |
| `asset-manifest.md` | Used for visual/system decisions. | Keep as source-of-truth asset guidance. | Update when atlas or exported sprite assets are added. |
| `animation-notes.md` | Used for reduced-motion-safe growth direction. | Keep as design guidance. | Apply during future animation checkpoint. |
| `sound-notes.md` | Used for optional/non-required audio behavior. | Keep as audio guidance. | Apply when per-event sounds are explicitly scoped. |
| `reference/README.md` | Used for overall concept direction. | Keep as reference. | Use with future full game rebuild or asset slicing/export pass. |

Future visual work should continue inspecting real assets before designing
CSS-only polish. Do not invent asset paths or slice sprites unless the asset
docs provide usable atlas metadata.

## 9. Mobile And Tablet Readiness

Current readiness: improved for the primary `/skills` route; partial for final
release.

Positive:

- main layout uses responsive max width and flexible spacing
- input and controls are large enough for basic interaction
- keyboard guide can be hidden
- `/skills/word-builder-farm` now uses a responsive task card, flexible letter
  slots, wrapped controls, and a non-fixed Keyboard Coach so the core task area
  is not blocked on small screens
- progress toward 5 words is visible through both text and a compact progress
  garden

Gaps:

- the task/content bank is still small
- deeper manual QA at 320px, 375px, 768px, 1024px, and desktop widths should be
  repeated before release
- `/gaming/word-builder-farm` intentionally remains the older compatibility UI

Future QA should include responsive checks at those widths.

## 9.1 Two-Route UI Helper Difference

Known temporary difference:

- `/skills/word-builder-farm` uses the portable module-owned shared controls and
  keyboard helpers under `/skills/src/modules/skills/components/shared` and
  `/skills/src/modules/skills/components/keyboard`.
- `/gaming/word-builder-farm` uses the original compatibility component path and
  older shared helpers from `/components/gaming/*`.
- Keyboard Coach and Keyboard Guide presentation may therefore look different
  between the two routes.

This is acceptable temporarily because the behavior is correct on both routes.
Do not force the routes to look identical as part of migration plumbing. A later
visual/mobile/accessibility checkpoint should standardize the final
`/skills/word-builder-farm` learner experience, and compatibility route
retirement or unification should be explicitly scoped later.

## 9.2 Two-Route QA Status

User QA confirmed for `/skills/word-builder-farm`:

- route loads
- Start Round works
- correct answer path works
- incorrect answer path works
- auto-complete after 5 completed tasks works
- manual End Round works
- Pause/Resume works
- summary appears
- runtime preview appears after auto-complete and manual End Round
- network shows no `/api/skills`, Supabase, or `/rest/v1` traffic

User QA confirmed for `/gaming/word-builder-farm`:

- route still loads
- compatibility route remains available

Build validation also confirms both routes are compiled.

## 10. Accessibility Readiness

Current readiness: improved for the primary `/skills` route; still needs final
release QA.

Positive:

- typed input is keyboard-native
- controls are reachable as buttons/inputs
- runtime reduced motion and sound preference plumbing are available
- visual keyboard and hand placement guide support the learning goal
- 13G adds stronger visible focus rings to module-owned game controls
- 13G adds a labeled answer input and live progress/status text
- 13G keeps visual feedback independent of audio
- 13G avoids requiring motion for game comprehension

Gaps:

- richer ARIA labels and status messaging should continue to be reviewed
- feedback should avoid relying on sound
- encoding artifacts should be cleaned
- reduced-motion behavior should be reviewed during visual polish
- focus states and target sizes should be checked again on mobile and tablet

## 11. Audio Readiness

Current state:

- existing sound helper calls are present for correct, retry, and completion
- 13G adds optional looping background music to `/skills/word-builder-farm`
  using `/skills/src/modules/skills/assets/audio/Piano-chill.mp3`

Background music behavior:

- do not autoplay
- start only after Start/user interaction
- loop gently during active gameplay
- respect mute/unmute
- pause on Pause
- resume on Resume if sound is enabled
- explicitly keeps `music.loop = true` when created and before playback
- restarts playback if the audio `ended` event fires unexpectedly while the
  round is running and sound is enabled
- stop/reset on End Round, auto-complete, page exit, and unmount
- keep visual feedback independent of audio
- do not add per-event sound effects until explicitly scoped

## 12. Import-Path Audit

The portable Word Builder Farm game now imports module-owned shared controls,
keyboard helpers, runtime components, runtime helpers, and platform adapters.

Imports closed in Checkpoint 13C:

- `GradeSelector` -> `../../shared/GradeSelector`
- `GameControlRow` -> `../../shared/GameControlRow`
- `GameTopBar` -> `../../shared/GameTopBar`
- `VisualKeyboard` -> `../../keyboard/VisualKeyboard`
- `HandPlacementGuide` -> `../../keyboard/HandPlacementGuide`
- `KeyboardCoachDock` -> `../../keyboard/KeyboardCoachDock`
- `SkillsGameRuntimeShell` -> `../../runtime/SkillsGameRuntimeShell`
- `SkillsRuntimeDebugPanel` -> `../../runtime/SkillsRuntimeDebugPanel`
- runtime payload helpers/types -> `../../../lib/runtime/*`
- progress helper usage -> `../../../lib/adapters/progressAdapter`
- sound helper usage -> `../../../lib/adapters/soundAdapter`

Module-owned components created or copied:

- `/skills/src/modules/skills/components/shared/GradeSelector.tsx`
- `/skills/src/modules/skills/components/shared/GameControlRow.tsx`
- `/skills/src/modules/skills/components/shared/GameTopBar.tsx`
- `/skills/src/modules/skills/components/keyboard/keymap.ts`
- `/skills/src/modules/skills/components/keyboard/VisualKeyboard.tsx`
- `/skills/src/modules/skills/components/keyboard/HandPlacementGuide.tsx`
- `/skills/src/modules/skills/components/keyboard/KeyboardCoachDock.tsx`

Adapters created:

- `/skills/src/modules/skills/lib/adapters/progressAdapter.ts`
- `/skills/src/modules/skills/lib/adapters/soundAdapter.ts`

These adapters temporarily call the isolated project's local root helpers. In
the main project, they should be rewritten to `src/core/*` services instead of
owning platform policy inside the Skills module.

Remaining intentional external dependencies:

- `progressAdapter.ts` imports `@/lib/gaming/progress`
- `soundAdapter.ts` imports `@/lib/gaming/soundEffects`
- `SkillsGameRuntimeShell.tsx` imports Healthy Play from
  `@/components/healthy-play/*`

These are acceptable only in this isolated project. 13K.1 classifies Word
Builder Farm as transferable with required platform adapter stubs, not fully
transferable with only a route wrapper. Before main-project transfer, progress,
sound, Healthy Play, auth/profile, analytics, feature flags, and API clients
should be provided by `src/core/*` adapters or replaced by explicit module-local
fallbacks where scoped.

## 13. Closed-Module Plan

Checkpoint 13C closed the avoidable portable game imports. The package is closer
to route wiring, but platform adapters still need a main-project ownership pass
before final transfer.

Completed closure steps:

1. Created Skills-owned shared UI components under
   `/skills/src/modules/skills/components/shared`.
2. Created Skills-owned keyboard components under
   `/skills/src/modules/skills/components/keyboard`.
3. Repointed the portable game to module-local runtime imports under
   `/skills/src/modules/skills/components/runtime` and
   `/skills/src/modules/skills/lib/runtime`.
4. Isolated platform-owned progress/sound behavior behind module adapters.
5. Kept live `/gaming/word-builder-farm` unchanged while the portable copy is
   verified.

Next closure steps:

1. Add `/skills/word-builder-farm` as a thin route wrapper only after approval.
2. Keep `/gaming/word-builder-farm` as compatibility route.
3. In the main project, replace temporary adapter internals with `src/core/*`
   services.
4. Revisit Healthy Play ownership when the app-wide platform boundary is ready.

## 14. Recommended Checkpoints 13C-13K

- 13C: Close portable import paths for Word Builder Farm copy only. Complete.
- 13D: Add natural round completion and runtime parity before route wiring.
  Complete.
- 13E: Add `/skills/word-builder-farm` thin route wrapper and preserve
  `/gaming/word-builder-farm`. Complete.
- 13F: Two-route QA/status pass. Complete.
- 13G: Asset-driven visual, mobile, accessibility, and background music polish.
  Complete.
- 13H: Word Builder Farm content depth and asset-utilization pass. Complete.
- 13I: UX bugfix, hydration fix, and growth-stage polish. Complete.
- 13J: Extracted growth asset alignment, duplicate growth UI removal, and music
  loop reliability pass. Complete.
- 13J.1: Growth tracker layout correction from stacked/dominant rows to a
  compact horizontal/responsive row near the gameplay area. Complete.
- 13J.2: Final UX compression, 0/5 growth state correction, mobile Keyboard
  Guide default, and `Word Clue` label cleanup. Complete.
- 13J.3: Final visual alignment, `empty.png`/`banner.png` usage, keyboard
  default fix, control icons, keyboard width reduction, and image warning fix.
  Complete.
- 13J.4: Visual-only typed-letter slot error highlighting for learner
  self-correction. Complete.
- 13K: Final two-route QA/status pass and Word Builder Farm closure as the
  second completed Skills build. Complete.
- 13K.1: Transfer-readiness import audit. Complete; Word Builder Farm is
  transferable with required platform adapter stubs.

## 15. Risks And Blockers

- Current portable task bank is much deeper, but it is still local and should
  eventually move into a shared Skills content bank.
- Sprite/UI sheets remain unused until atlas metadata or a safe asset-slicing
  plan exists.
- Shared keyboard components currently live under other game folders.
- Local progress and sound helpers are root app dependencies.
- Prompt and docs contain text encoding artifacts that should be cleaned before
  learner-facing polish is finalized.
- Remaining platform dependencies are intentionally isolated behind adapters but
  still point to root helpers in this isolated project.

## 16. Proceed/Do Not Proceed Recommendation

Word Builder Farm is safe to proceed as the next game because:

- it is already a runtime pilot
- it is keyboard/literacy focused and complements Memory Match
- route behavior is stable at `/gaming/word-builder-farm`
- the asset package is complete enough for future visual polish
- the gaps are clear and can be handled in small checkpoints

The portable `/skills/word-builder-farm` route is approved to close as the
second completed Skills game build after Memory Match. Do not treat this as
final main-project transfer readiness until platform adapter internals are
replaced with `src/core/*` services and the local task bank is migrated or
mirrored into a shared Skills content structure.

Recommended next checkpoint: 13Z, a Memory Match closed-module import
finalization and first-two-build closure audit across Memory Match and Word
Builder Farm.

13Z result: first-two-build closure audit completed. Word Builder Farm's
transfer classification remains unchanged:

```text
Transferable with required platform adapter stubs.
```

Shared progress, sound, and Healthy Play adapter requirements are documented in
`/skills/src/modules/skills/docs/first-two-builds-closure-audit.md`.
