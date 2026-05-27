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

## Recommended Next Checkpoints

- 11: Continue additional runtime pilots using the game build packet template.
- 11B: Focused QA pass for Math Key Quest after local review.
- 11C: Continue runtime rollout with one approved target game, using the packet
  template and four-pilot pattern.
- 11F: Focused QA/status pass after Bug Trail Maze, or continue one
  approved runtime pilot with the packet template.
- 11G: Continue one approved runtime pilot with the packet template, or pause
  runtime rollout for a cleanup/merge checkpoint.
- Future content expansion planning for one approved game, with no backend work
  unless explicitly scoped.
