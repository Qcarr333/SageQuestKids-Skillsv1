````markdown
# Keyboard Coach Asset Manifest

**System:** Keyboard Coach  
**Module:** Sage Quest Kids – Skills  
**Asset Folder:** `/assets/skills/shared/keyboard-coach/`  
**Purpose:** Define the shared visual/reference assets used to guide Codex planning, shared-system refinement, UI alignment, accessibility behavior, and integration of the Keyboard Coach overlay across keyboard-based games.

---

## 1. Asset Strategy

Keyboard Coach is a **shared system**, not a standalone game.

The assets in this folder are intended to support:

- shared overlay design
- keyboard layout consistency
- display mode planning
- accessibility planning
- Codex implementation/refinement
- cross-game integration
- future Figma and visual design iteration

These assets should be used as:

- visual direction
- UI state reference
- interaction/state reference
- implementation planning support
- accessibility behavior reference

They should **not** be interpreted as requiring exact pixel-perfect recreation unless explicitly stated.

Codex should prioritize:

1. existing codebase structure
2. written Keyboard Coach spec
3. refinement prompt
4. asset manifest
5. UI state sheet
6. interaction-state diagram
7. animation notes
8. related documentation
9. reference assets

---

## 2. Folder Structure

Expected Keyboard Coach shared asset folder:

```text
/assets/skills/shared/keyboard-coach/
  ui-state-sheet.png
  interaction-state-diagram.png
  asset-manifest.md
  animation-notes.md
  /reference/
````

Recommended optional future files:

```text
/assets/skills/shared/keyboard-coach/keyboard-layout-reference.png
/assets/skills/shared/keyboard-coach/finger-map-reference.png
/assets/skills/shared/keyboard-coach/high-contrast-reference.png
/assets/skills/shared/keyboard-coach/reduced-motion-reference.png
```

---

## 3. Asset Inventory

| Asset                           | Status      | Purpose                                                                                      |
| ------------------------------- | ----------- | -------------------------------------------------------------------------------------------- |
| `ui-state-sheet.png`            | Required    | Visual reference for Keyboard Coach display modes, accessibility modes, and game integration |
| `interaction-state-diagram.png` | Required    | Shared-system lifecycle and integration flow diagram                                         |
| `asset-manifest.md`             | Required    | Explains asset purpose, usage, folder rules, and constraints                                 |
| `animation-notes.md`            | Recommended | Defines motion, highlighting, path guidance, and reduced-motion rules                        |
| `/reference/README.md`          | Recommended | Explains how to store drafts, alternate designs, and supporting references                   |
| `keyboard-layout-reference.png` | Optional    | Future visual reference for QWERTY, number row, punctuation, and symbol layouts              |
| `finger-map-reference.png`      | Optional    | Future visual reference for finger-to-key mapping                                            |
| `high-contrast-reference.png`   | Optional    | Future accessibility reference                                                               |
| `reduced-motion-reference.png`  | Optional    | Future reduced-motion behavior reference                                                     |

---

## 4. Related Documentation

The following files should stay in `/docs/skills-games/` and should not be moved into `/assets`.

```text
/docs/skills-games/shared-systems/keyboard-coach-spec.md
/docs/skills-games/shared-systems/refinement-prompt/keyboard-coach-refinement-prompt.md
```

If visual documentation or Figma exports are later created for Keyboard Coach, store them in documentation folders, not this asset folder, unless they are specifically being used as implementation reference assets.

Recommended future documentation paths:

```text
/docs/skills-games/shared-systems/visual-one-pagers/keyboard-coach-one-pager.md
/docs/skills-games/shared-systems/visual-one-pagers/keyboard-coach-visual-one-pager.png
/docs/skills-games/shared-systems/markdown-spec/keyboard-coach-visual-markdown-spec.png
```

The `/assets/skills/shared/keyboard-coach/` folder should contain implementation-support assets, not general product documentation.

---

## 5. `ui-state-sheet.png`

### File Path

```text
/assets/skills/shared/keyboard-coach/ui-state-sheet.png
```

### Purpose

Visual reference showing Keyboard Coach UI states and display modes.

This asset helps Codex understand:

* Full Mode
* Compact Mode
* Minimal Mode
* Hidden Mode
* Target Key Highlight
* Word / Sequence Mode
* Home-Row + Finger Path Guidance
* Reduced Motion Mode
* High Contrast / Accessibility Mode
* Game Integration Example

### Important Design Rule

Keyboard Coach should be **one shared overlay component**.

Do not render:

```text
a separate right-side Keyboard Coach keyboard panel
duplicate keyboards inside one game screen
multiple independent keyboard coach systems
game-specific keyboard clones
```

For keyboard games, the bottom keyboard overlay is the Keyboard Coach unless a specific game layout requires compact/floating mode.

### Key Visual Concepts

The UI state sheet should establish:

* one integrated keyboard overlay
* home-row emphasis
* active key highlight
* optional finger/path guidance
* display mode variations
* accessibility behavior
* game integration behavior
* “one keyboard only” rule

### Expected Panels

```text
full_mode
compact_mode
minimal_mode
hidden_mode
target_key_highlight
word_sequence_mode
home_row_finger_path_guidance
reduced_motion_mode
high_contrast_accessibility_mode
game_integration_example
```

### Codex Usage

Codex should use this asset to understand:

* how display modes differ
* how the coach should look when embedded into games
* how accessibility changes the visual output
* how the home-row and target-key highlights should appear
* how to avoid duplicate keyboard components

---

## 6. `interaction-state-diagram.png`

### File Path

```text
/assets/skills/shared/keyboard-coach/interaction-state-diagram.png
```

### Purpose

Visual state-machine reference for Keyboard Coach.

This asset explains:

* app/game entry flow
* provider lifecycle
* game target update flow
* single-key flow
* sequence/word flow
* mode change flow
* accessibility/assist flow
* preference save flow
* game exit/cleanup flow
* guardrails

### Key Flows

#### App / Game Entry Flow

```text
Enter Skills Game
→ Load Shared Game Shell
→ Initialize KeyboardCoachProvider
→ Load User / Student Preferences
→ Apply Grade-Based Defaults
→ Merge Assist / Accessibility Settings
→ Set Initial Coach Mode
→ Render KeyboardCoachOverlay if enabled
```

#### Game Target Update Flow

```text
Game Provides Target
→ useKeyboardCoach()
→ setTarget() or setSequence()
→ Validate Target Key / Sequence
→ Normalize Key Labels
→ Determine Finger Mapping
→ Determine Home-Row Source Key
→ Update Coach State
→ Render Active Key Highlight
→ Render Home-Row Guidance
→ Render Finger / Path Hint if enabled
```

#### Single-Key Flow

```text
setTarget(key)
→ Active Key Highlight
→ Finger Guidance
→ Optional Path Hint
→ Student Presses Key
→ Game Validates Input
→ Game Sends Next Target or Clear
```

Important:

```text
Keyboard Coach does not validate answers; the game does.
```

#### Sequence / Word Flow

```text
setSequence(sequence, currentIndex)
→ Show Word / Pattern Progress
→ Highlight Current Key
→ Show Completed Keys
→ Show Upcoming Keys
→ Student Types
→ Game Updates currentIndex
→ More Keys?
```

If yes:

```text
Update Current Key
```

If no:

```text
Sequence Complete
→ Game Sends Next Sequence or Clear
```

#### Mode Change Flow

```text
User Changes Mode
→ Full / Compact / Minimal / Hidden
→ updateSettings()
→ Update Local Coach Settings
→ Re-render KeyboardCoachOverlay
→ Attempt Preference Save if Supported
```

#### Accessibility / Assist Flow

```text
Assist Setting Changed
→ Reduced Motion?
→ High Contrast?
→ Larger Labels?
→ Show Home Row?
→ Show Finger Path?
→ Update Visual Rules
→ Continue Current Game
```

#### Preference Save Flow

```text
Settings Changed
→ Update Local State Immediately
→ Attempt Supabase Preference Save
→ Save Success?
```

If yes:

```text
Keep Saved Preference
```

If no:

```text
Continue Locally
→ Quiet Retry / Sync Later
→ Do Not Interrupt Gameplay
```

#### Game Exit / Cleanup Flow

```text
Game Exits or Route Changes
→ clear()
→ Clear Target
→ Clear Sequence
→ Reset Temporary Game Source
→ Preserve User Preferences
→ Hide or Idle Keyboard Coach
```

### Codex Usage

Codex should use this diagram to understand that Keyboard Coach is:

* shared
* provider-based
* controlled by game target data
* not responsible for answer validation
* mode-aware
* accessibility-aware
* preference-aware
* safely cleared on route/game exit

---

## 7. `animation-notes.md`

### File Path

```text
/assets/skills/shared/keyboard-coach/animation-notes.md
```

### Purpose

Defines Keyboard Coach motion and animation rules.

This file should explain:

* key highlight transitions
* finger/path hint behavior
* mode transition behavior
* reduced-motion behavior
* correct/retry visual cues
* performance rules

### Expected Animation Concepts

Keyboard Coach animation should be:

* calm
* short
* readable
* optional
* low-distraction
* accessibility-aware

Allowed:

```text
key highlight fade
subtle glow pulse
dotted path draw
mode switch fade
gentle correct-key glow
soft retry cue
```

Avoid:

```text
flashing keys
keyboard shaking
screen shake
aggressive bouncing
large hand animations covering gameplay
constant pulsing
harsh red error effects
```

### Reduced Motion

Reduced motion should:

* disable animated path drawing
* reduce glow pulsing
* use static highlights
* avoid looping motion
* keep active key visible

---

## 8. `/reference/`

### Folder Path

```text
/assets/skills/shared/keyboard-coach/reference/
```

### Purpose

Stores supporting visual references, earlier drafts, alternate designs, screenshots, and future accessibility/keyboard layout experiments.

This folder is for **reference material only**.

Assets in this folder should not automatically be treated as active implementation assets.

### Suggested Contents

```text
ui-state-sheet-draft.png
interaction-state-diagram-draft.png
keyboard-layout-reference-draft.png
finger-map-reference-draft.png
high-contrast-accessibility-reference.png
reduced-motion-reference.png
droplets-integration-example.png
```

### Important

Reference assets should support future iteration without overriding:

```text
/assets/skills/shared/keyboard-coach/ui-state-sheet.png
/assets/skills/shared/keyboard-coach/interaction-state-diagram.png
/docs/skills-games/shared-systems/keyboard-coach-spec.md
/docs/skills-games/shared-systems/refinement-prompt/keyboard-coach-refinement-prompt.md
```

---

## 9. Active Asset Summary

Current active Keyboard Coach asset package:

```text
/assets/skills/shared/keyboard-coach/ui-state-sheet.png
/assets/skills/shared/keyboard-coach/interaction-state-diagram.png
/assets/skills/shared/keyboard-coach/asset-manifest.md
```

Recommended next shared asset files:

```text
/assets/skills/shared/keyboard-coach/animation-notes.md
/assets/skills/shared/keyboard-coach/reference/README.md
```

No `background.png` is needed because Keyboard Coach is not a game environment.

No `sprite-sheet.png` is required for MVP because Keyboard Coach can be implemented with UI components, icons, CSS, and reusable layout definitions.

Optional future visual reference assets may be created if needed.

---

## 10. Asset Usage Rules for Codex

When using these assets, Codex should:

* preserve existing project architecture
* use Keyboard Coach as one shared system
* avoid duplicate keyboard displays
* avoid per-game keyboard clones
* use `KeyboardCoachProvider` or equivalent shared state pattern
* use `useKeyboardCoach()` or equivalent hook/API
* allow games to send target keys and sequences
* keep validation inside the game, not inside Keyboard Coach
* respect accessibility settings
* respect sound/mute settings
* persist settings through existing preference/profile systems if available
* fail softly if preference saving fails
* clear target/sequence on game exit

Codex should not:

* rebuild the app
* create new auth/profile systems
* create a separate game framework
* create a separate Keyboard Coach per game
* create duplicate keyboard panels
* validate game answers inside Keyboard Coach
* add monetization
* add coins/gems/cash visuals
* add public leaderboards
* add chat/messaging
* add harsh feedback
* add distracting animations

---

## 11. Visual Consistency Rules

Keyboard Coach should visually use:

* deep navy/slate base
* rounded keys
* readable labels
* sky blue active-key highlight
* teal guidance accents
* lime success state
* soft purple retry/assist state
* orange only for warnings/notes
* high contrast mode when enabled
* large readable text
* subtle shadows
* clean modern edtech styling

Avoid:

* cluttered keyboard graphics
* hard-to-read labels
* tiny keys
* excessive glow
* rapid flashing
* harsh red errors
* scary/aggressive visuals
* coin/cash/gem reward styling

---

## 12. Keyboard Layout Rules

Default QWERTY rows:

```text
Q W E R T Y U I O P
A S D F G H J K L ;
Z X C V B N M , . /
```

Optional full layout may include:

```text
Number row
Tab
Caps
Shift
Ctrl
Alt
Space
Enter
Backspace
Punctuation
Coding symbols
```

Home row must remain a primary instructional feature:

```text
A S D F    J K L ;
```

---

## 13. Finger Mapping Rules

Suggested default mapping:

```text
Left pinky: Q A Z
Left ring: W S X
Left middle: E D C
Left index: R F V T G B
Right index: Y H N U J M
Right middle: I K ,
Right ring: O L .
Right pinky: P ; /
Thumbs: Space
```

Codex may refine this mapping if the existing project has a more accurate or extensible typing/finger map.

---

## 14. Display Mode Rules

Keyboard Coach should support or safely stub:

```text
Full
Compact
Minimal
Hidden
```

### Full

Use for K–2 or students needing guidance.

Shows:

* full keyboard
* home row
* active key
* finger/path guidance

### Compact

Use for 3rd–5th or limited screen space.

Shows:

* smaller keyboard
* target key
* current sequence
* home-row reminder

### Minimal

Use for advanced/older students or fast games.

Shows:

* target key card
* short hint
* optional sequence dots

### Hidden

Use when the student chooses not to show the coach.

Shows:

* no overlay
* optional restore button

---

## 15. Accessibility Notes

Keyboard Coach should support or safely stub:

* reduced motion
* high contrast
* larger labels
* scalable UI
* hide/show controls
* keyboard-navigable settings
* touch-friendly settings
* non-audio-only feedback
* colorblind-safe state cues

Reduced motion should replace animation with static highlights.

High contrast should increase readability and outline strength.

Assist features should be framed positively.

Use labels like:

```text
Extra Guidance
Keyboard Coach
Home Row
Finger Path
Reduced Motion
High Contrast
Larger Labels
```

Avoid labels like:

```text
Easy Mode
Weak Mode
Bad at Typing
Beginner Only
```

---

## 16. Supabase / Preference Notes

Keyboard Coach settings should use the existing user/student preference architecture where available.

Suggested settings:

```ts
type SavedKeyboardCoachPreferences = {
  keyboardCoachEnabled: boolean;
  keyboardCoachMode: "full" | "compact" | "minimal" | "hidden";
  keyboardCoachShowHomeRow: boolean;
  keyboardCoachShowFingerGuidance: boolean;
  keyboardCoachShowPathHint: boolean;
  keyboardCoachShowNextKeyPreview: boolean;
  keyboardCoachKeyLabelMode: "uppercase" | "lowercase" | "match_target";
};
```

Do not create a separate profile table for Keyboard Coach unless the existing architecture clearly requires it.

If save fails:

```text
continue locally
quiet retry / sync later
do not interrupt gameplay
```

Games may save usage as part of their own stats:

```ts
game_specific_stats: {
  keyboard_coach_used: boolean;
  keyboard_coach_mode?: "full" | "compact" | "minimal" | "hidden";
}
```

---

## 17. Game Integration Notes

Keyboard games should call Keyboard Coach instead of building their own keyboard.

Supported games include:

```text
Droplets
Word Storm
Keyboard Expedition
Code Keys Workshop
Rhythm Row Typing
Math Key Quest
Shape Shifter
Discovery Trails
Typing Meteor Defense
Word Builder Farm
```

Start integration with Droplets, then reuse across the other keyboard-based games.

Important:

```text
Games send targets. Keyboard Coach renders guidance.
Keyboard Coach does not validate answers; the game does.
```

---

## 18. Guardrails

Do not add:

* duplicate keyboards
* separate per-game keyboard systems
* new auth/profile system
* game validation inside Keyboard Coach
* monetization
* coins
* gems
* cash/casino visuals
* public leaderboard
* chat/messaging
* harsh feedback
* shame-based copy
* distracting animations
* forced coach mode without hide option

---

## 19. Promotion Rule

If a reference asset becomes the chosen active asset, copy or rename it into the parent folder.

Example:

From:

```text
/assets/skills/shared/keyboard-coach/reference/ui-state-sheet-draft.png
```

Promote to:

```text
/assets/skills/shared/keyboard-coach/ui-state-sheet.png
```

Then update this manifest to reflect the active asset.

---

## 20. Final Implementation Note

The Keyboard Coach asset package is designed to help Codex refine the existing Skills module with a reusable keyboard guidance system.

The final system should:

* be shared across keyboard games
* expose a reusable hook/API
* support target keys and sequences
* show home-row guidance
* optionally show finger/path guidance
* support Full / Compact / Minimal / Hidden modes
* support reduced motion and high contrast
* persist preferences if existing infrastructure supports it
* fail softly if preference saving fails
* avoid duplicate keyboards
* avoid game-specific keyboard clones
* avoid monetization, public social systems, chat, harsh feedback, and shame-based patterns

````
