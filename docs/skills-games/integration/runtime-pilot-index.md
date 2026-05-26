# Skills Runtime Pilot Index

Purpose: compact navigation for future Codex sessions and local development
agents. This is not the full integration contract and not a long handoff.

## Where To Look

- Technical runtime guide: `/lib/skills/runtime/README.md`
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
- Debug panel must stay guarded by `process.env.NODE_ENV !== 'production'`.
- Store aggregate telemetry only; no raw pointer trails or raw click streams.
- Do not re-enable `SessionTracker` until the Healthy Play update loop is fixed.

## Known Non-Blockers

- Audible sound playback is not implemented yet.
- Galaxy Click Command targets do not move in the initial build, so Slower Mode
  has no visible movement effect yet.
- Galaxy Click Command Larger Targets works visibly.
- `SessionTracker` is intentionally deferred.
- `npm run lint` opens the deprecated interactive Next lint prompt.

## Validation Status

- `cmd /c npx tsc --noEmit --pretty false` passes.
- `cmd /c npm run build` passes.
- `cmd /c npm run lint` still opens the deprecated interactive Next lint prompt.

## Recommended Next Checkpoints

- 10A: Decide whether to migrate lint from deprecated interactive Next lint.
- 10B: Continue additional runtime pilots after accepting the lint prompt state.
