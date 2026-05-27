````markdown
# Shared Game Shell Asset Manifest

**System:** Shared Game Shell  
**Module:** Sage Quest Kids – Skills  
**Asset Folder:** `/assets/skills/shared/shared-game-shell/`  
**Purpose:** Define the shared visual/reference assets used to guide Codex planning, shared-system refinement, UI alignment, accessibility behavior, game wrapper behavior, and integration of the Shared Game Shell across all Skills Module games.

---

## 1. Asset Strategy

Shared Game Shell is a **shared system**, not a standalone game.

The assets in this folder are intended to support:

- shared wrapper design
- reusable game layout planning
- consistent top bar behavior
- pause modal behavior
- assist/settings behavior
- round summary behavior
- save status behavior
- Keyboard Coach placement behavior
- responsive layout planning
- Codex implementation/refinement
- future Figma and visual design iteration

These assets should be used as:

- visual direction
- UI state reference
- interaction/state reference
- implementation planning support
- accessibility behavior reference
- cross-game layout reference

They should **not** be interpreted as requiring exact pixel-perfect recreation unless explicitly stated.

Codex should prioritize:

1. existing codebase structure
2. written Shared Game Shell spec
3. refinement prompt
4. asset manifest
5. UI state sheet
6. interaction-state diagram
7. animation notes
8. related documentation
9. reference assets

---

## 2. Folder Structure

Expected Shared Game Shell asset folder:

```text
/assets/skills/shared/shared-game-shell/
  ui-state-sheet.png
  interaction-state-diagram.png
  asset-manifest.md
  animation-notes.md
  /reference/
````

Recommended optional future files:

```text
/assets/skills/shared/shared-game-shell/responsive-layout-reference.png
/assets/skills/shared/shared-game-shell/pause-modal-reference.png
/assets/skills/shared/shared-game-shell/assist-panel-reference.png
/assets/skills/shared/shared-game-shell/round-summary-reference.png
/assets/skills/shared/shared-game-shell/save-status-reference.png
```

---

## 3. Asset Inventory

| Asset                             | Status      | Purpose                                                                                                               |
| --------------------------------- | ----------- | --------------------------------------------------------------------------------------------------------------------- |
| `ui-state-sheet.png`              | Required    | Visual reference for Shared Game Shell layouts, game types, pause, assist, summary, save, and responsive states       |
| `interaction-state-diagram.png`   | Required    | Shared-system lifecycle and route/game interaction flow diagram                                                       |
| `asset-manifest.md`               | Required    | Explains asset purpose, usage, folder rules, and constraints                                                          |
| `animation-notes.md`              | Recommended | Defines shell transitions, pause modal motion, assist panel motion, summary/save animations, and reduced-motion rules |
| `/reference/README.md`            | Recommended | Explains how to store drafts, alternate designs, screenshots, and supporting references                               |
| `responsive-layout-reference.png` | Optional    | Future visual reference for tablet/smaller layouts                                                                    |
| `pause-modal-reference.png`       | Optional    | Future focused visual reference for pause behavior                                                                    |
| `assist-panel-reference.png`      | Optional    | Future focused visual reference for assist controls                                                                   |
| `round-summary-reference.png`     | Optional    | Future focused visual reference for end-of-round UI                                                                   |
| `save-status-reference.png`       | Optional    | Future focused visual reference for save/sync/fail-soft messaging                                                     |

---

## 4. Related Documentation

The following files should stay in `/docs/skills-games/` and should not be moved into `/assets`.

```text
/docs/skills-games/shared-systems/shared-game-shell-spec.md
/docs/skills-games/shared-systems/refinement-prompt/shared-game-shell-refinement-prompt.md
```

If visual documentation or Figma exports are later created for Shared Game Shell, store them in documentation folders, not this asset folder, unless they are specifically being used as implementation reference assets.

Recommended future documentation paths:

```text
/docs/skills-games/shared-systems/visual-one-pagers/shared-game-shell-one-pager.md
/docs/skills-games/shared-systems/visual-one-pagers/shared-game-shell-visual-one-pager.png
/docs/skills-games/shared-systems/markdown-spec/shared-game-shell-visual-markdown-spec.png
```

The `/assets/skills/shared/shared-game-shell/` folder should contain implementation-support assets, not general product documentation.

---

## 5. `ui-state-sheet.png`

### File Path

```text
/assets/skills/shared/shared-game-shell/ui-state-sheet.png
```

### Purpose

Visual reference showing Shared Game Shell UI states and layout patterns.

This asset helps Codex understand:

* Standard Game Shell Layout
* Keyboard Game Layout
* Mouse / Click Game Layout
* Drag / Drop Game Layout
* STEM / Sandbox Game Layout
* Pause State
* Assist Settings State
* Round Summary State
* Save Status / Sync Later State
* Responsive / Compact Shell State

### Important Design Rule

Shared Game Shell should be **one shared wrapper system** used across Skills games.

Do not render:

```text
duplicate top bars
duplicate pause modals
duplicate sound controls
duplicate assist panels
duplicate round summary wrappers
duplicate Keyboard Coach panels
game-specific shell clones
```

The shell owns shared UI.

The game owns gameplay.

### Key Visual Concepts

The UI state sheet should establish:

* one consistent top bar
* one shared pause modal pattern
* one shared assist/settings pattern
* one shared round summary wrapper
* one shared save status pattern
* one Keyboard Coach placement area when relevant
* responsive/compact shell behavior
* clear separation of shell-owned UI and game-owned gameplay

### Expected Panels

```text
standard_game_shell_layout
keyboard_game_layout
mouse_click_game_layout
drag_drop_game_layout
stem_sandbox_game_layout
pause_state
assist_settings_state
round_summary_state
save_status_sync_later_state
responsive_compact_shell_state
```

### Codex Usage

Codex should use this asset to understand:

* how the shell wraps different game types
* where shared controls should live
* how Keyboard Coach placement should work
* how to avoid duplicate shell UI
* how pause, assist, summary, save, and responsive states should appear
* how to maintain a consistent Skills module experience

---

## 6. `interaction-state-diagram.png`

### File Path

```text
/assets/skills/shared/shared-game-shell/interaction-state-diagram.png
```

### Purpose

Visual state-machine reference for Shared Game Shell.

This asset explains:

* game route entry flow
* shell render flow
* game-to-shell update flow
* pause/resume flow
* assist/accessibility flow
* Keyboard Coach placement flow
* round complete/summary flow
* save status/Supabase flow
* game exit/cleanup flow
* guardrails

### Key Flows

#### Game Route Entry Flow

```text
Enter Game Route
→ Load Game Metadata
→ Validate gameKey / route
→ Load User / Student Profile
→ Load Grade / Assignment Context
→ Load Game Progress if available
→ Initialize SharedGameShell
→ Mount Game Component
```

#### Shared Shell Render Flow

```text
Initialize SharedGameShell
→ Render GameTopBar
→ Render Main Game Area
→ Render Assist Access
→ Render Sound Toggle
→ Render Pause Button
→ Render Save Status Area
→ Render Optional Keyboard Coach Placement
```

Important:

```text
Shell owns shared UI. Game owns gameplay.
```

#### Game-to-Shell Update Flow

```text
Game Emits State Update
→ Update XP / Accuracy / Streak
→ Update Grade / Difficulty if needed
→ Update Save Status if needed
→ Update Round Summary Data
→ Shell Re-renders Shared UI
```

Possible game state values:

```text
xpEarned
accuracy
streak
correctAttempts
roundComplete
saveStatus
gameSpecificStats
```

#### Pause / Resume Flow

```text
User Clicks Pause
→ Shell sets isPaused = true
→ Call game onPause if provided
→ Freeze timers / spawning / input where supported
→ Dim Game Area
→ Show GamePauseModal
```

Resume:

```text
Shell sets isPaused = false
→ Call game onResume if provided
→ Continue Game
```

Restart:

```text
Call game onRestart
→ Reset round/game state
```

Exit:

```text
Navigate Back to Gaming Hub
```

#### Assist / Accessibility Flow

```text
User Opens Assist Panel
→ Shell shows GameAssistPanel
→ User changes setting
→ Update Shared Assist Settings
→ Apply to Shell UI
→ Notify Game if relevant
→ Notify Keyboard Coach if relevant
→ Persist Preference if supported
→ Continue Current Game
```

Supported settings:

```text
Reduced Motion
High Contrast
Sound
Larger Targets / Letters
Slower Mode
Keyboard Coach Settings
Reduced Simultaneous Targets
```

#### Keyboard Coach Placement Flow

```text
Game Config says usesKeyboardCoach?
```

If yes:

```text
Reserve Keyboard Coach Placement Area
→ Game sends target keys through useKeyboardCoach()
→ Render KeyboardCoachOverlay in shell placement area
→ No duplicate game keyboard
```

If no:

```text
Do not render Keyboard Coach placement
→ Preserve main game area
```

Important:

```text
The shell provides placement. Keyboard Coach provides behavior.
```

#### Round Complete / Summary Flow

```text
Game Signals Round Complete
→ Build Round Summary Data
→ Shell Shows GameRoundSummary
→ Display XP / Accuracy / Streak / Attempts
→ Display Game-Specific Stats
→ Show Play Again / Return to Gaming
→ Attempt Save if not already saved
```

Play Again:

```text
Call game onRestart / new round
```

Return to Gaming:

```text
Navigate to Gaming Hub
```

#### Save Status / Supabase Flow

```text
Save Requested
→ Use Existing Supabase / Progress Helper
→ Save In Progress
→ Save Success?
```

If yes:

```text
Show “Progress saved.”
```

If no:

```text
Continue Locally
→ Preserve Round Summary
→ Show “Progress will sync when available.”
→ Quiet Retry if supported
```

Important:

```text
Save failure is fail-soft and never interrupts gameplay.
```

#### Game Exit / Cleanup Flow

```text
User Exits Game
→ Stop Timers / Animations
→ Clear Temporary Game State
→ Clear Keyboard Coach Target / Sequence if used
→ Preserve Saved Preferences
→ Navigate to Gaming Hub
```

### Codex Usage

Codex should use this diagram to understand that Shared Game Shell is:

* shared
* route-aware
* metadata-aware
* responsible for shared UI
* not responsible for gameplay logic
* capable of receiving state updates from games
* pause-aware
* assist/accessibility-aware
* Keyboard Coach placement-aware
* round-summary-aware
* save-status-aware
* fail-soft
* safely cleaned up on exit

---

## 7. `animation-notes.md`

### File Path

```text
/assets/skills/shared/shared-game-shell/animation-notes.md
```

### Purpose

Defines Shared Game Shell motion and animation rules.

This file should explain:

* shell transitions
* top bar interactions
* pause modal animation
* assist panel animation
* round summary animation
* save status animation
* responsive layout changes
* reduced-motion rules
* performance rules

### Expected Animation Concepts

Shared Game Shell animation should be:

* calm
* short
* readable
* optional
* low-distraction
* accessibility-aware
* consistent across games

Allowed:

```text
modal fade
soft panel slide
button hover transition
status chip fade
summary card fade-in
progress bar fill
save status transition
compact layout transition
```

Avoid:

```text
screen shake
harsh flashing
large bounces
casino reward animations
coin/gem/cash effects
loud visual failure states
excessive confetti
```

### Reduced Motion

Reduced motion should:

* disable or reduce panel slide animations
* reduce modal scaling
* reduce progress bar motion
* avoid looping effects
* use simple fade or instant state changes

---

## 8. `/reference/`

### Folder Path

```text
/assets/skills/shared/shared-game-shell/reference/
```

### Purpose

Stores supporting visual references, earlier drafts, alternate designs, screenshots, and future layout experiments.

This folder is for **reference material only**.

Assets in this folder should not automatically be treated as active implementation assets.

### Suggested Contents

```text
ui-state-sheet-draft.png
interaction-state-diagram-draft.png
responsive-shell-draft.png
pause-modal-draft.png
assist-panel-draft.png
round-summary-draft.png
save-status-draft.png
droplets-shell-integration-example.png
keyboard-coach-placement-example.png
```

### Important

Reference assets should support future iteration without overriding:

```text
/assets/skills/shared/shared-game-shell/ui-state-sheet.png
/assets/skills/shared/shared-game-shell/interaction-state-diagram.png
/docs/skills-games/shared-systems/shared-game-shell-spec.md
/docs/skills-games/shared-systems/refinement-prompt/shared-game-shell-refinement-prompt.md
```

---

## 9. Active Asset Summary

Current active Shared Game Shell asset package:

```text
/assets/skills/shared/shared-game-shell/ui-state-sheet.png
/assets/skills/shared/shared-game-shell/interaction-state-diagram.png
/assets/skills/shared/shared-game-shell/asset-manifest.md
```

Recommended next shared asset files:

```text
/assets/skills/shared/shared-game-shell/animation-notes.md
/assets/skills/shared/shared-game-shell/reference/README.md
```

No `background.png` is needed because Shared Game Shell is not a game environment.

No `sprite-sheet.png` is required for MVP because Shared Game Shell can be implemented with UI components, icons, CSS, and reusable layout definitions.

Optional future visual reference assets may be created if needed.

---

## 10. Asset Usage Rules for Codex

When using these assets, Codex should:

* preserve existing project architecture
* use Shared Game Shell as one shared wrapper system
* avoid duplicate top bars
* avoid duplicate pause modals
* avoid duplicate sound controls
* avoid duplicate assist panels
* avoid duplicate round summary wrappers
* avoid duplicate Keyboard Coach panels
* use existing route/game metadata patterns where available
* use existing profile/progress systems
* use existing Supabase helpers
* allow games to pass state upward
* keep gameplay logic inside each game
* keep shell-owned UI inside the shell
* respect accessibility settings
* respect sound/mute settings
* fail softly if progress saving fails
* clear temporary game/shell state on game exit

Codex should not:

* rebuild the app
* create a new auth/profile system
* create a separate game framework
* create separate shell systems per game
* validate game answers inside the shell
* add monetization
* add coins/gems/cash visuals
* add public leaderboards
* add chat/messaging
* add harsh feedback
* add distracting animations

---

## 11. Visual Consistency Rules

Shared Game Shell should visually use:

* deep navy/slate base
* sky blue top bars
* teal active controls
* lime success states
* soft purple assist states
* warm orange sync-later/fail-soft states
* rounded panels
* readable labels
* large touch-friendly buttons
* subtle shadows
* calm modern edtech styling

Avoid:

* cluttered shell UI
* duplicated top bars
* hard-to-read labels
* tiny controls
* excessive glow
* rapid flashing
* harsh red errors
* scary/aggressive visuals
* coin/cash/gem reward styling

---

## 12. Shared UI Ownership Rules

The shell owns:

```text
GameTopBar
Back to Gaming
Grade display / selector placement
XP display
Accuracy display
Streak display
Sound toggle
Pause button
Assist access
Pause modal
Assist panel
Round summary wrapper
Save status area
Keyboard Coach placement area
Responsive shell behavior
```

The game owns:

```text
gameplay logic
game-specific visuals
game-specific input handling
game-specific scoring details
game-specific educational content
game-specific state machine
game-specific animations inside the game area
```

Important:

```text
Shell owns shared UI. Game owns gameplay.
```

---

## 13. Game Type Layout Rules

Shared Game Shell should support:

```text
keyboard games
mouse/click games
drag/drop games
logic games
STEM/sandbox games
mixed games
```

### Keyboard Games

Use:

```text
top bar
main typing/game area
word/progress area if needed
Keyboard Coach placement area
```

Avoid duplicate keyboards.

### Mouse / Click Games

Use:

```text
top bar
large click/play area
instruction card
accuracy/streak chips
assist access
```

No Keyboard Coach unless the game specifically needs typed input.

### Drag / Drop Games

Use:

```text
top bar
instruction panel
item bank
workspace
drop zones
assist controls
```

### STEM / Sandbox Games

Use:

```text
top bar
large sandbox area
tool palette
goal panel
simulate/reset controls
attempts/status chips
```

The shell should not become the physics engine, drag/drop engine, or game runtime engine.

---

## 14. Display / Responsive Rules

Shared Game Shell should adapt to:

* desktop
* tablet
* smaller browser widths

Responsive behavior may include:

```text
condensed top bar
stats as chips
assist controls in menu
Keyboard Coach Compact or Minimal mode
stacked round summary
touch-friendly buttons
larger tap targets
```

Avoid:

```text
overlapping controls
tiny unreadable stats
hidden exit navigation
blocked gameplay area
unusable pause controls
```

---

## 15. Accessibility Notes

Shared Game Shell should support or safely stub:

* reduced motion
* high contrast
* sound toggle
* larger text / larger targets
* keyboard-navigable menus
* touch-friendly buttons
* clear focus states
* readable labels
* non-audio-only feedback

Assist features should be framed positively.

Use labels like:

```text
Extra Guidance
Slower Mode
Larger Targets
Keyboard Coach
Reduced Motion
High Contrast
```

Avoid labels like:

```text
Easy Mode
Weak Mode
Bad at Typing
Beginner Only
```

Accessibility changes should not reset gameplay.

---

## 16. Supabase / Progress Notes

Shared Game Shell should use the existing user/student profile and progress architecture where available.

It may display or coordinate:

```text
save status
XP display
round summary
progress saved
sync later
```

It should not create a new profile system.

If saving fails:

```text
continue locally
preserve round summary
show “Progress will sync when available.”
quiet retry if supported
do not interrupt gameplay
```

---

## 17. Keyboard Coach Integration Notes

Shared Game Shell should provide placement support for Keyboard Coach, but Keyboard Coach should provide its own behavior.

Important:

```text
The shell provides placement.
Keyboard Coach provides behavior.
Games send target keys through useKeyboardCoach().
```

If a game uses Keyboard Coach:

```text
reserve placement area
render KeyboardCoachOverlay in shell placement area
avoid duplicate game keyboard
```

If a game does not use Keyboard Coach:

```text
do not render Keyboard Coach placement
preserve main game area
```

---

## 18. Guardrails

Do not add:

* duplicate top bars
* duplicate pause modals
* duplicate assist panels
* duplicate round summaries
* duplicate Keyboard Coach panels
* separate per-game shell systems
* new auth/profile system
* game validation inside Shared Game Shell
* monetization
* coins
* gems
* cash/casino visuals
* public leaderboard
* chat/messaging
* harsh failure UI
* shame-based copy
* distracting animations

---

## 19. Promotion Rule

If a reference asset becomes the chosen active asset, copy or rename it into the parent folder.

Example:

From:

```text
/assets/skills/shared/shared-game-shell/reference/ui-state-sheet-draft.png
```

Promote to:

```text
/assets/skills/shared/shared-game-shell/ui-state-sheet.png
```

Then update this manifest to reflect the active asset.

---

## 20. Final Implementation Note

The Shared Game Shell asset package is designed to help Codex refine the existing Skills module with a reusable game wrapper system.

The final system should:

* be shared across Skills games
* provide one shared top bar
* provide one pause modal pattern
* provide one assist/settings pattern
* provide one round summary wrapper
* provide one save status pattern
* support Keyboard Coach placement
* support reduced motion and high contrast
* support sound/mute settings
* use existing user/profile/progress systems
* fail softly if saving fails
* avoid duplicate shell UI
* avoid game-specific shell clones
* avoid monetization, public social systems, chat, harsh punishment, and shame-based patterns

```
```
