# Skills Games Integration Plan Prompt

**File path:** `/docs/skills-games/refinement-prompts/skills-games-integration-plan-prompt.md`  
**Use with:** Copilot / Codex Plan Mode  
**Scope:** Skills games + shared Skills systems only  
**Do not include yet:** landing page, app module selector page, Skills Hub redesign, `/gaming` to `/skills` route migration UI

---

## Purpose

You are working in Plan Mode. Your job is to review the complete Skills games implementation package and produce a safe, detailed integration-readiness plan.

The current project has many game assets, prompts, helper files, and shared systems for the Skills module. Before any hub page, landing page, or app-level UI work begins, confirm that the individual games and shared systems are complete, aligned, and ready to connect cleanly into the broader app.

The output should be a plan, not a broad rewrite.

---

## Important Scope Boundary

Focus only on:

```text
Skills games
Shared Skills game systems
Shared assets
Shared documentation
Healthy Play
Progress / XP helpers
Accessibility helpers
Sound / animation notes
Game implementation readiness
Integration contract readiness
```

Do **not** plan or implement these yet:

```text
Main landing page
Four-module app selection page
Skills Hub visual redesign
Route migration UI
/gaming to /skills route migration execution
Student dashboard
Parent dashboard
Teacher dashboard
Billing or plan gates
Production Supabase migrations
API route implementation
```

You may mention those as future phases if required, but keep this plan focused on game and shared-system readiness.

---

## Project Context

The Skills module contains keyboard, mouse, clicking, tracking, drag-and-drop, focus, memory, typing, and related computer-skill games for K-5 learners.

Some project files currently use `/gaming` naming or routing. Treat those as part of the Skills module, but do **not** migrate routes in this phase. Route migration is a later phase.

The immediate goal is:

```text
Confirm that all Skills games and shared Skills systems have the assets, prompts,
components, helper files, documentation, and integration contracts needed for
Codex/Copilot to assemble them safely in a later implementation phase.
```

---

## Required Documents and Folders to Review First

Start by reviewing these folders and files:

```text
/docs/skills-games/initial-build-prompts
/docs/skills-games/refinement-prompts
/docs/skills-games/integration/Skills_Module_Integration_Contract.md

/assets/skills
/assets/skills/shared

/components/healthy-play
/lib/healthy-play
```

Also review any game-specific component folders, shared game shell files, or supporting libraries that exist in the repo.

---

## Required Review Order

### Step 1: Review Initial Build Prompts

Review:

```text
/docs/skills-games/initial-build-prompts
```

For each game or shared system, identify the intended final output:

```text
game concept
skill objective
intended gameplay loop
visual asset requirements
sprite/icon/background requirements
sound requirements
animation requirements
accessibility requirements
progress/XP requirements
shared system dependencies
expected component files
expected helper files
```

Do not assume a missing file is acceptable. First determine whether it was expected by the initial prompt.

### Step 2: Review Refinement Prompts

Review:

```text
/docs/skills-games/refinement-prompts
```

Use these prompts to understand updated direction, later refinements, visual design changes, implementation expectations, route expectations, and shared-system requirements.

If the initial prompt and refinement prompt differ, treat the refinement prompt as the newer design direction unless there is a clear conflict or broken implementation risk.

### Step 3: Review Assets

Review:

```text
/assets/skills
/assets/skills/shared
```

Confirm whether assets appear to exist for each game and shared system.

For each game/shared system, check for expected files such as:

```text
background images
sprite sheets
icon sheets
UI state sheets
interaction diagrams
asset manifests
animation notes
sound notes
reference README files
```

If expected assets are missing, do not create them yet. Record:

```text
missing asset name
expected location
why it appears required
which prompt or doc implies it
recommended replacement or creation path
risk if missing
```

### Step 4: Review Shared Skills Systems

Review shared systems such as:

```text
/assets/skills/shared/accessibility-assist-controls
/assets/skills/shared/healthy-play
/assets/skills/shared/keyboard-coach
/assets/skills/shared/shared-game-shell
/assets/skills/shared/supabase-progress-layer
/assets/skills/shared/xp-round-summary-system

/components/healthy-play
/lib/healthy-play
```

Confirm that each shared system has enough assets, docs, and code structure to be integrated by game components.

Pay special attention to:

```text
Healthy Play provider/hooks/components
session tracking
XP efficiency
reminder rules
persistence helpers
module balance helpers
accessibility rules
progress layer assumptions
sound placeholder behavior
animation/reduced-motion support
```

### Step 5: Review Game Components

Find and review all 23 Skills game components.

For each game, evaluate:

```text
Does the component exist?
Does it have a clear gameKey/moduleId?
Does it have a route or route expectation?
Does it use or support grade level?
Does it use or support progress/XP?
Does it have game-end output?
Does it emit completion data?
Does it avoid raw keystroke storage?
Does it preserve accessibility?
Does it align with its visual assets?
Does it depend on shared systems correctly?
Does it have obvious import/path issues?
Does it use client/server boundaries correctly?
Does it include hardcoded placeholder data that must be replaced later?
```

---

## Missing Asset or Missing Component Rule

If something expected was not built, compare all available context before making a recommendation.

Use this reasoning sequence:

```text
1. Review the initial build prompt for the game/system.
2. Review the refinement prompt for the game/system.
3. Review the asset folder for that game/system.
4. Review shared asset folders if it is a shared dependency.
5. Review asset-manifest.md, animation-notes.md, sound-notes.md, and reference/README.md if present.
6. Review existing component/helper files that are related.
7. Determine the intended direction.
8. Report the missing item and recommended implementation path.
```

Use this wording in the output:

```text
Missing item:
Expected location:
Evidence from documentation:
Likely intended purpose:
Recommended implementation:
Risk if skipped:
Priority:
```

Do not invent a new direction if the existing documentation already establishes one.

---

## Integration Contract Review

Review:

```text
/docs/skills-games/integration/Skills_Module_Integration_Contract.md
```

Use it as the integration boundary document.

Important: In this phase, the contract is for planning and alignment only. Do not implement the database schema, API routes, dashboards, or educator/parent views yet unless explicitly requested later.

The contract should guide your plan for:

```text
auth boundaries
student-only gameplay writes
XP event shape
progress payload shape
idempotency expectations
moduleId and lessonId expectations
aggregated telemetry only
privacy guardrails
future API route contracts
future schema needs
future dashboard integration
```

---

## Required Integration Contract Checks

For each game, determine whether it can eventually produce or support the following fields.

### XP Event Readiness

```json
{
  "moduleId": "string",
  "activityType": "lesson_complete | challenge_complete | streak_bonus | milestone_bonus",
  "score": 87,
  "accuracy": 0.92,
  "durationMs": 123000,
  "attempt": 2,
  "difficulty": "medium",
  "xpProposed": 35,
  "sessionId": "uuid-or-local-session-id",
  "idempotencyKey": "skills:{moduleId}:{activityType}:user:{userId}:session:{sessionId}:attempt:{attempt}"
}
```

### Progress Readiness

```json
{
  "moduleId": "string",
  "lessonId": "string",
  "status": "not_started | in_progress | completed | mastered",
  "score": 74,
  "accuracy": 0.81,
  "durationMs": 98000,
  "attempt": 1,
  "maxCombo": 12,
  "mistakeCount": 6,
  "completedAt": "ISO timestamp"
}
```

Do not require every game to already emit these payloads. Instead, identify whether each game has enough internal state to produce them later.

---

## Privacy and Safety Requirements

The plan must verify that game telemetry is privacy-safe.

Do not allow:

```text
raw keystroke logs
typed freeform private text storage
surveillance-style event logs
student comparison data
leaderboards
ranking systems
shame language
hard lockouts
currency/store/wallet mechanics
```

Allowed:

```text
accuracy
duration
score
round completion
attempt count
mistake count
reaction time bucket
max combo
module progress
XP proposal
completion status
aggregate interaction counts
```

---

## Healthy Play Requirements

Review whether games can support Healthy Play consistently.

Check for:

```text
session start/end
active time tracking
idle exclusion
break-safe pause/resume
Calm Mode compatibility
reduced motion compatibility
sound off / quiet sound compatibility
XP efficiency future-XP-only logic
progress preservation before navigation
summary state or round-end state
```

If games do not currently connect to Healthy Play, recommend where the connection should occur.

Do not force every game to render Healthy Play UI directly. Prefer shared wrappers or providers where appropriate.

---

## Accessibility Requirements

For each game, check whether it can support:

```text
keyboard navigation where possible
visible focus states
large touch targets
reduced motion mode
sound-off mode
quiet mode
high contrast
larger text
clear instructions
no animation-only critical cues
no sound-only critical cues
```

Use `/lib/healthy-play/accessibilityRules.ts` and any accessibility shared-system docs as guidance.

---

## Sound and Animation Requirements

For each game/shared system, check whether sound and animation are documented and safely optional.

Confirm:

```text
sound is optional
sound has quiet/off states
no harsh alarms
no casino-style reward bursts
animation supports reduced motion
animations do not block learning
success feedback is calm and child-friendly
```

If sound hooks are placeholders, that is acceptable if the implementation is designed to fail safely.

---

## Progress and XP Requirements

Check whether each game has enough information to eventually write progress and XP.

Expected concepts:

```text
gameKey or moduleId
lessonId or roundId
grade level
difficulty
score
accuracy
duration
attempt count
completion status
xp proposed or base xp
idempotency key source
```

The plan should identify where these values are already available and where adapters are needed.

---

## Output Format Required

Produce the plan in the following structure.

# Skills Games Integration Readiness Plan

## 1. Executive Summary

Brief summary of overall readiness.

Include:

```text
number of games reviewed
number of shared systems reviewed
high-level readiness
biggest blockers
safe next implementation step
```

## 2. Source Review Checklist

List reviewed sources:

```text
initial-build-prompts reviewed: yes/no
refinement-prompts reviewed: yes/no
assets/skills reviewed: yes/no
assets/skills/shared reviewed: yes/no
components reviewed: yes/no
lib helpers reviewed: yes/no
integration contract reviewed: yes/no
```

## 3. Expected Skills Games Inventory

Create a table:

```markdown
| # | Game | Expected moduleId/gameKey | Current component found? | Assets found? | Prompt found? | Status |
```

Status values:

```text
ready
mostly ready
missing assets
missing component
needs adapter
blocked
unknown
```

## 4. Shared Systems Inventory

Create a table:

```markdown
| System | Assets found? | Components found? | Lib helpers found? | Docs found? | Status |
```

Include at minimum:

```text
Healthy Play
Shared Game Shell
Accessibility Assist Controls
Supabase Progress Layer
XP Round Summary System
Keyboard Coach Shared System
Sound Effects
Animation Notes
```

## 5. Per-Game Readiness Review

For each game, include:

```markdown
### <Game Name>
- Current files found:
- Assets found:
- Prompt/refinement docs found:
- Expected gameplay output:
- Progress/XP readiness:
- Healthy Play readiness:
- Accessibility readiness:
- Missing items:
- Risks:
- Recommended next action:
```

## 6. Missing Items Report

Use this table:

```markdown
| Priority | Missing Item | Expected Location | Evidence | Recommended Action | Risk |
```

Priority values:

```text
P0 blocker
P1 important
P2 polish
P3 future
```

## 7. Integration Contract Alignment

Explain how the current Skills games align with:

```text
moduleId/gameKey
lessonId/roundId
XP event contract
progress contract
idempotency key requirements
privacy-safe telemetry
future API route integration
```

Also list gaps.

## 8. Healthy Play Alignment

Summarize:

```text
what is ready
what needs adapters
which games need provider wrapping
which games need pause/resume handling
which games need XP efficiency connection
which games need Calm Mode/reduced-motion connection
```

## 9. Accessibility Alignment

Summarize accessibility readiness and gaps.

## 10. Sound and Animation Alignment

Summarize sound/animation readiness and gaps.

## 11. Implementation Order Recommendation

Provide a safe order, such as:

```text
1. Fix P0 missing files/imports
2. Add gameKey/moduleId consistency
3. Add progress/XP adapter interface
4. Add Healthy Play wrapper integration
5. Add accessibility adapter pass
6. Add sound/animation no-op safe hooks
7. Add game-end output standardization
8. Add smoke tests
```

## 12. Explicitly Deferred Work

List these as deferred:

```text
Skills Hub page visual redesign
Main landing page
Four-module app selector
/gaming to /skills route migration
student dashboard
parent dashboard
teacher dashboard
Supabase migration execution
production API route implementation
billing/plan gating
```

## 13. Acceptance Criteria for This Phase

The plan should be considered complete when:

```text
Every game has a readiness status.
Every shared system has a readiness status.
All missing assets/components are listed.
Every game has a recommended next action.
Integration contract gaps are identified.
No landing page or Skills Hub UI work is included.
No API/schema/dashboard implementation is performed.
```

---

## Final Instruction

Stay in Plan Mode.

Do not modify files unless explicitly asked.

Do not implement the Skills Hub or landing page in this phase.

Do not migrate `/gaming` routes in this phase.

Your only task is to produce a precise integration-readiness plan for the Skills games and shared Skills systems.
