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

## Current Baseline

- Branch: `skills_Phase2_integrated_pilots`.
- Remote tracking: `origin/skills_Phase2_integrated_pilots`.
- Post-9C baseline is safe to use as the starting point for future checkpoints.
- Recommendation: push/keep this baseline before adding more runtime pilots or
  validation-gate changes.

## Current Pilots

- Word Builder Farm: proves typing/keyboard runtime integration.
- Memory Match: proves card/memory runtime integration.
- Galaxy Click Command: proves click/pointer integration with aggregate telemetry.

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
- Future content expansion planning for one approved game, with no backend work
  unless explicitly scoped.
