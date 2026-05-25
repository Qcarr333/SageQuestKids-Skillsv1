````markdown
# Keyboard Expedition Asset Manifest

**Game:** Keyboard Expedition  
**Module:** Sage Quest Kids – Skills  
**Asset Folder:** `/assets/skills/keyboard-expedition/`  
**Purpose:** Define the Keyboard Expedition visual/reference assets used to guide Codex planning, implementation, gameplay refinement, UI behavior, animation, sound, shared-system integration, and guardrails.

---

## 1. Asset Strategy

Keyboard Expedition is a **K–5 educational keyboard navigation and typing adventure game**.

Students explore a magical learning trail by pressing target keys, practicing home-row movement, following key paths, completing route steps, reaching checkpoints, and finishing route sequences.

The assets in this folder are intended to support:

- Keyboard Expedition environment design
- route/path gameplay visuals
- key target token visuals
- home-row/base-camp visual language
- route marker and checkpoint states
- UI state planning
- interaction/state-machine planning
- animation planning
- sound planning
- Codex implementation/refinement
- future Figma and visual design iteration

These assets should be used as:

- visual direction
- gameplay reference
- UI state reference
- interaction/state reference
- implementation planning support
- accessibility behavior reference
- guardrail reference

They should **not** be interpreted as requiring exact pixel-perfect recreation unless explicitly stated.

Codex should prioritize:

1. existing codebase structure
2. existing Shared Game Shell behavior
3. existing Keyboard Coach behavior
4. existing Accessibility / Assist Controls behavior
5. existing XP / Round Summary System behavior
6. existing Supabase Progress Layer behavior
7. Keyboard Expedition written specs/prompts
8. asset manifest
9. UI state sheet
10. interaction-state diagram
11. background image
12. sprite sheet
13. animation notes
14. sound notes
15. reference assets

---

## 2. Folder Structure

Expected Keyboard Expedition asset folder:

```text
/assets/skills/keyboard-expedition/
  background.png
  sprite-sheet.png
  ui-state-sheet.png
  interaction-state-diagram.png
  asset-manifest.md
  animation-notes.md
  sound-notes.md
  /reference/
````

Recommended optional future files:

```text
/assets/skills/keyboard-expedition/reference/README.md
/assets/skills/keyboard-expedition/reference/background-draft.png
/assets/skills/keyboard-expedition/reference/sprite-sheet-draft.png
/assets/skills/keyboard-expedition/reference/ui-state-sheet-draft.png
/assets/skills/keyboard-expedition/reference/interaction-state-diagram-draft.png
/assets/skills/keyboard-expedition/reference/route-marker-reference.png
/assets/skills/keyboard-expedition/reference/key-target-token-reference.png
/assets/skills/keyboard-expedition/reference/home-row-base-camp-reference.png
/assets/skills/keyboard-expedition/reference/checkpoint-reference.png
/assets/skills/keyboard-expedition/reference/keyboard-coach-integration-reference.png
```

---

## 3. Asset Inventory

| Asset                           | Status      | Purpose                                                                                                                             |
| ------------------------------- | ----------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `background.png`                | Required    | Magical expedition map environment background                                                                                       |
| `sprite-sheet.png`              | Required    | Transparent gameplay asset sheet for route markers, key tokens, home-row/base-camp assets, path pieces, feedback effects, and icons |
| `ui-state-sheet.png`            | Required    | Visual reference for Keyboard Expedition screen states                                                                              |
| `interaction-state-diagram.png` | Required    | Gameplay lifecycle/state-machine diagram                                                                                            |
| `asset-manifest.md`             | Required    | Explains asset purpose, usage, folder rules, and constraints                                                                        |
| `animation-notes.md`            | Required    | Defines route motion, key feedback, checkpoint behavior, reduced-motion behavior, and state transitions                             |
| `sound-notes.md`                | Required    | Defines Keyboard Expedition sound hooks, safe audio style, and mute behavior                                                        |
| `/reference/README.md`          | Recommended | Explains drafts, alternate designs, and supporting references                                                                       |

---

## 4. Related Documentation

The following files should stay in `/docs/skills-games/` and should not be moved into `/assets`.

```text
/docs/skills-games/initial-build-prompts/Mini-Game-1-Keyboard-Expedition.md
/docs/skills-games/markdown-spec/keyboard-expedition-markdown-spec.md
/docs/skills-games/markdown-spec/keyboard-expedition-visual-markdown-spec.png
/docs/skills-games/refinement-prompts/keyboard-expedition-refinement-prompt.md
/docs/skills-games/visual-one-pagers/keyboard-expedition-one-pager.md
/docs/skills-games/visual-one-pagers/keyboard-expedition-visual-one-pager.png
```

Related shared-system documentation:

```text
/docs/skills-games/shared-systems/shared-game-shell-spec.md
/docs/skills-games/shared-systems/keyboard-coach-spec.md
/docs/skills-games/shared-systems/accessibility-assist-controls-spec.md
/docs/skills-games/shared-systems/xp-round-summary-system-spec.md
/docs/skills-games/shared-systems/supabase-progress-layer-spec.md
```

The `/assets/skills/keyboard-expedition/` folder should contain implementation-support assets, not general product documentation.

---

## 5. `background.png`

### File Path

```text
/assets/skills/keyboard-expedition/background.png
```

### Purpose

The background establishes the Keyboard Expedition environment, mood, color palette, gameplay zones, and readability expectations.

### Visual Direction

Keyboard Expedition background should feel like:

```text
a magical learning trail
a friendly expedition map
a keyboard-path adventure
a home-row base camp
a structured route through key practice zones
```

### Required Background Qualities

The background should include:

```text
magical twilight expedition map
friendly winding glowing trail
soft hills and gentle terrain zones
learning-camp/base-camp details
subtle route markers
open center gameplay field
slightly darker/smoother center area for readability
calm bottom zone for Keyboard Coach overlay
soft sky/horizon near the top for Shared Game Shell top bar
```

### Background Should Avoid

```text
coins
gems
cash
treasure reward pile
wallet/store/shop signs
public leaderboard
ranking
chat bubbles
combat UI
weapons
enemies
scary cave
harsh red danger visuals
baked-in UI
title text
readable labels
actual keyboard panel baked into the image
```

### Gameplay Zones

Recommended layout zones:

```text
Top 15–20%:
soft sky/horizon and room for Shared Game Shell top bar

Middle 55–60%:
main expedition trail, route markers, key-path challenges, explorer/marker movement

Bottom 20–25%:
calm base-camp/input zone and integrated Keyboard Coach overlay area
```

### Codex Usage

Codex should use the background as an environmental reference only.

Codex should render route markers, key tokens, top bar, instruction panels, Keyboard Coach, pause modal, assist panel, and summary UI dynamically.

---

## 6. `sprite-sheet.png`

### File Path

```text
/assets/skills/keyboard-expedition/sprite-sheet.png
```

### Purpose

The sprite sheet provides isolated Keyboard Expedition-specific gameplay assets on a transparent background.

It should support:

* route marker/path step states
* key target tokens
* home-row/base-camp visuals
* path connection pieces
* feedback effects
* game-specific icons
* optional helper/marker assets

### Asset Groups

#### Route Marker / Path Step States

```text
default glowing route step
active target route step
correct/completed route step
soft retry route step
locked/upcoming route step
checkpoint route step
```

These should be generic containers for dynamic key labels or states.

Do not bake readable letters or words into the assets.

#### Key Target Tokens

```text
blank key token
active key token
completed key token
retry key token
sequence token
home-row token
```

These support dynamic key labels.

Important:

```text
Keyboard Coach renders the actual bottom keyboard.
Keyboard Expedition may render key target tokens on the map.
Do not create a second full keyboard sprite.
```

#### Home-Row / Base-Camp Assets

```text
home-row base camp marker
resting-position glow
left-hand base marker
right-hand base marker
home-row trail start marker
practice camp flag or glow
```

These reinforce home row as the “base camp” without creating a separate keyboard panel.

#### Path Connection Pieces

```text
straight glowing path segment
curved glowing path segment
dotted finger-path trail
short sparkle trail
turn arrow path cue
soft bridge/path connector
```

These support key-path movement, such as:

```text
F → R
J → U
A → Q
; → P
```

Letters should be rendered dynamically by code, not baked into the art.

#### Feedback Effects

```text
correct route sparkle
completed checkpoint burst
soft retry shimmer
gentle guidance glow
path unlock glow
tiny success ring
calm focus pulse
```

#### Game-Specific Icons / Optional Helper Assets

```text
compass icon
map icon
trail icon
flag icon
backpack icon
home-row camp icon
route progress star
optional tiny friendly firefly guide or explorer marker
```

### Sprite Sheet Constraints

```text
transparent background
no labels
no title text
no logos
no full UI panels
no shell top bar
no Keyboard Coach keyboard panel
no assist panel
no round summary panel
no baked-in readable letters
no baked-in readable words
no coins/gems/cash
no treasure reward pile
no wallet/store/shop
no public leaderboard/ranking
no chat
no combat items
no weapons
no enemies
no harsh failure visuals
no scary cave visuals
```

### Codex Usage

Codex may use the sprite sheet as a visual reference for:

```text
KeyboardExpeditionRouteMarker
KeyboardExpeditionKeyToken
KeyboardExpeditionPathSegment
KeyboardExpeditionCheckpoint
KeyboardExpeditionFeedback
KeyboardExpeditionIcon
KeyboardExpeditionHelper
```

Codex should not slice or depend on the exact sheet unless the project implements a formal sprite atlas.

---

## 7. `ui-state-sheet.png`

### File Path

```text
/assets/skills/keyboard-expedition/ui-state-sheet.png
```

### Purpose

The UI state sheet shows Keyboard Expedition screen states for Codex planning and implementation support.

It explains how route gameplay, shared systems, feedback, assist controls, pause, summary, and save behavior should appear together.

### Expected Panels

```text
Start / Ready State
Active Expedition State
Correct Key / Step State
Retry / Incorrect Key State
Checkpoint State
Route Complete State
Pause State
Assist Settings State
Round Summary / Save State
```

### Core UI Rule

Keyboard Expedition should use shared systems and should not duplicate them.

Shared ownership:

```text
Shared Game Shell owns:
top bar
Back to Gaming
grade context display
XP / accuracy / streak placement
sound control
assist access
pause access
pause modal
summary placement

Keyboard Coach owns:
bottom keyboard overlay
active key highlight
home-row guidance
finger/path guidance
Keyboard Coach modes
Keyboard Coach reduced-motion behavior

Accessibility / Assist Controls owns:
Slower Mode
Larger Key Targets
Larger Letters
Reduced Motion
High Contrast
Sound
Reduced Simultaneous Targets
Keyboard Coach settings access

XP / Round Summary System owns:
Round Complete summary
XP Earned
Routes Completed
Keys Practiced
Accuracy
Best Streak
Correct / Attempts
Level Progress
Game-Specific Stats
Play Again
Return to Gaming
Save Status

Supabase Progress Layer owns:
progress persistence
save status
sync-later fail-soft behavior

Keyboard Expedition owns:
expedition path
active route marker
current key target token
sequence progress
route/checkpoint gameplay feedback
game-specific stats
```

### Important UI Constraints

```text
no duplicate keyboards
no separate right-side Keyboard Coach panel
no full baked-in keyboard panel inside the map
no duplicate top bars
no duplicate pause modals
no duplicate assist panels
no duplicate round summaries
no coins/gems/cash
no wallet/store/shop
no treasure reward pile
no public leaderboard/ranking
no chat
no combat UI
no weapons/enemies
no scary cave/failure screen
no harsh red failure UI
no shame-based feedback
```

### Codex Usage

Codex should use the UI state sheet to understand how Keyboard Expedition should look and behave across gameplay states while relying on shared components wherever possible.

---

## 8. `interaction-state-diagram.png`

### File Path

```text
/assets/skills/keyboard-expedition/interaction-state-diagram.png
```

### Purpose

The interaction-state diagram defines the gameplay lifecycle and state machine for Keyboard Expedition.

It explains:

* route entry/setup
* start expedition/route setup
* route/key path generation
* active target/Keyboard Coach flow
* student input validation
* correct key/step branch
* retry/incorrect key branch
* checkpoint flow
* route complete flow
* pause/resume
* assist settings changes
* end round/save
* Supabase fail-soft behavior
* cleanup/route exit
* guardrails

### Key Flow Summary

#### Route Entry / Setup

```text
Enter Keyboard Expedition Route
→ Load Shared Game Shell
→ Load User / Student Profile
→ Load Saved Game Progress
→ Resolve Grade / Assignment Context
→ Load Assist Settings
→ Load Keyboard Coach Settings
→ Load Route / Key Path Dataset
→ Apply Grade-Based Defaults
→ Ready State
```

#### Start Expedition / Route Setup

```text
Ready State
→ Student selects Start Expedition
→ Initialize Route / Round
→ Reset Current Route Stats
→ Choose Grade-Based Route
→ Build Key Sequence
→ Set Current Step Index = 0
→ Determine Current Target Key
→ Send Current Target Key to Keyboard Coach
→ Highlight First Route Marker
→ Begin Expedition Gameplay Loop
```

#### Route / Key Path Generation

```text
Choose Grade-Based Route
→ Select Keyboard Skill Focus
→ Build Route Nodes
→ Assign Key Targets
→ Assign Home-Row Source Keys
→ Assign Finger Path Hints
→ Assign Checkpoints
→ Apply Assist Modifiers
→ Render Expedition Path
```

Route types:

```text
home_row_practice
top_row_reach
bottom_row_reach
left_hand_path
right_hand_path
alternating_hands
short_sequence
word_pattern_path
```

#### Active Target / Keyboard Coach Flow

```text
Route Rendered
→ Determine Current Route Step
→ Highlight Active Route Marker
→ Display Current Key Target Token
→ Display Sequence Progress
→ Display Instruction
→ Send Current Target Key to Keyboard Coach
→ Await Student Input
```

Important:

```text
Keyboard Expedition validates input.
Keyboard Coach only renders guidance.
The map shows route targets.
The bottom keyboard is the only Keyboard Coach.
```

#### Student Input / Validation

```text
Student Presses Key
→ Normalize Key Input
→ total_attempts + 1
→ Compare Key to Current Target Key
→ Correct?
```

#### Correct Key / Step Branch

```text
Correct Key
→ Mark Route Step Complete
→ route_steps_completed + 1
→ keys_practiced + 1
→ total_correct + 1
→ current_streak + 1
→ best_streak = max(best_streak, current_streak)
→ Show Lime Success Glow
→ Light Completed Path Segment
→ Award Small XP / Progress Credit
→ Advance Current Step Index
→ Checkpoint Reached?
```

#### Retry / Incorrect Key Branch

```text
Incorrect Key
→ Show Gentle Retry Feedback
→ Keep Same Active Route Marker
→ Keep Same Current Step Index
→ Keyboard Coach Keeps Same Target Key
→ Sequence Progress Does Not Advance
→ No XP Deduction
→ Allow Retry
```

Friendly message:

```text
Almost — try the highlighted key.
```

#### Checkpoint Flow

```text
Checkpoint Reached
→ checkpoints_reached + 1
→ Warm Gold Checkpoint Glow
→ Show Small Progress Card
→ Award Checkpoint XP / Progress Credit
→ Update Route Stats
→ Prepare Next Sequence
→ More Route Remaining?
```

Important:

```text
Checkpoint is learning progress, not loot.
No treasure pile, coins, gems, shop, or store-like reward.
```

#### Route Complete Flow

```text
Route Complete
→ routes_completed + 1
→ Award Route XP
→ Update Accuracy
→ Update Home-Row Accuracy
→ Update Average Response Time
→ Add Practiced Keys / Sequences
→ Route Complete Animation
→ More Round Time / Route Goal Remaining?
```

#### End Round / Save

```text
End Round
→ Stop Route Progression
→ Freeze Current Route
→ Calculate XP Earned
→ Calculate Accuracy
→ Calculate Best Streak
→ Calculate Home-Row Accuracy
→ Build Keyboard Expedition game_specific_stats
→ Build SkillGameRoundResult
→ Show XP / Round Summary System
→ Attempt Supabase Save
```

#### Supabase Fail-Soft Save

```text
SkillGameRoundResult Built
→ Supabase Progress Layer Saves Round Result
→ Save Success?

If yes:
→ status = saved
→ Shared Summary Shows “Progress saved.”

If no:
→ status = sync_later / error_soft
→ Preserve Round Summary
→ Show “Progress will sync when available.”
→ Keep Play Again Available
→ Keep Return to Gaming Available
→ Do Not Show Raw Backend Error
```

### Codex Usage

Codex should use the interaction-state diagram as the primary visual state-machine reference for Keyboard Expedition gameplay logic.

---

## 9. Keyboard Expedition Data / Stats Expectations

Keyboard Expedition should track round stats that can be passed into the shared XP / Round Summary System and Supabase Progress Layer.

Recommended round stats:

```ts
type KeyboardExpeditionRoundStats = {
  routes_completed: number;
  route_steps_completed: number;
  keys_practiced: number;
  home_row_accuracy?: number;
  finger_path_hints_used?: number;
  checkpoints_reached: number;
  average_response_time?: number;
  total_correct: number;
  total_attempts: number;
  best_streak: number;
  current_streak: number;
  keyboard_coach_mode?: "full" | "compact" | "minimal" | "hidden";
  assist_settings_used?: boolean;
  grade_level?: string;
};
```

Recommended round result shape:

```ts
type KeyboardExpeditionRoundResult = {
  game_key: "keyboard_expedition";
  grade_level?: string;
  xp_earned: number;
  accuracy?: number;
  total_correct: number;
  total_attempts: number;
  best_streak: number;
  game_specific_stats: KeyboardExpeditionRoundStats;
};
```

---

## 10. Shared System Integration

### Shared Game Shell

Keyboard Expedition should use Shared Game Shell for:

```text
route wrapper
top bar
Back to Gaming
grade context
XP display
accuracy display
streak display
sound control
assist access
pause control
summary placement
save-status placement if provided by shell
```

Do not create a separate top bar inside Keyboard Expedition if the shared shell already provides it.

### Keyboard Coach

Keyboard Expedition should use Keyboard Coach for:

```text
current target key
home-row guidance
finger/path hint
full / compact / minimal / hidden modes
reduced motion behavior
high contrast behavior
bottom overlay placement
```

Important:

```text
Keyboard Expedition validates input.
Keyboard Coach only renders guidance.
```

Do not create a second right-side keyboard panel.

Do not bake a full keyboard panel into the expedition map.

### Accessibility / Assist Controls

Keyboard Expedition should consume:

```text
soundEnabled
reducedMotion
highContrast
largerLetters
largerTargets
slowerMode
reducedSimultaneousTargets
keyboardCoachEnabled
keyboardCoachMode
showHomeRow
showFingerGuidance
showPathHint
```

Setting effects:

```text
Slower Mode → longer response window or slower sequence pacing
Larger Key Targets → larger route markers and key target tokens
Larger Letters → larger key labels and sequence text
Reduced Motion → static path glow, no pulsing trail, fewer particles
High Contrast → stronger marker borders and clearer key labels
Reduced Simultaneous Targets → one active route target at a time
Keyboard Coach Mode → shared Keyboard Coach display mode
Show Home Row → shared Keyboard Coach home-row guidance
Show Finger Guidance → shared Keyboard Coach finger guidance
Show Path Hint → shared Keyboard Coach path hint
```

Assist use should never reduce XP.

### XP / Round Summary System

Keyboard Expedition should use the shared XP / Round Summary System for:

```text
Round Complete
XP Earned
Routes Completed
Keys Practiced
Accuracy
Best Streak
Correct / Attempts
Level Progress
Game-Specific Stats
Play Again
Return to Gaming
Save Status
```

Game-specific summary stats may include:

```text
Routes Completed
Route Steps Completed
Keys Practiced
Home-Row Accuracy
Finger Path Hints Used
Checkpoints Reached
Average Response Time
Keyboard Coach Mode
Assist Used
```

### Supabase Progress Layer

Keyboard Expedition should use Supabase Progress Layer for:

```text
loading saved game progress
saving round result
merging XP/progress
saving game_specific_stats
returning save status
sync-later fail-soft behavior
```

Student-facing save messages:

```text
Progress saved.
Progress will sync when available.
```

Avoid:

```text
Save failed.
Database error.
Progress lost.
```

---

## 11. Accessibility Rules

Keyboard Expedition should support or safely stub:

```text
reduced motion
high contrast
larger letters
larger key targets
slower mode
reduced simultaneous targets
Keyboard Coach modes
show home row
show finger guidance
show path hint
sound on/off
touch-friendly controls
keyboard input
screen-reader-safe status labels where practical
```

Reduced motion should:

```text
disable or simplify pulsing route markers
disable particle trails
disable animated path shimmer
disable rapid sparkle effects
use static active markers
use shorter fades
```

High contrast should:

```text
increase route marker borders
increase key token readability
increase sequence progress readability
increase Keyboard Coach readability through shared system
reduce decorative glow where it hurts clarity
avoid relying on color alone
```

---

## 12. Feedback Language Rules

Use supportive copy:

```text
Nice work!
Almost — try the highlighted key.
Keep going — try that key again.
Checkpoint reached!
Great job!
You finished the route.
Ready to start your keyboard journey?
Ready for another path?
Progress saved.
Progress will sync when available.
```

Avoid harsh copy:

```text
Wrong
Failed
Bad typing
Too slow
Game Over
You Lost
Save failed
Progress lost
Database error
```

---

## 13. Visual Consistency Rules

Keyboard Expedition UI and gameplay should use:

```text
deep navy background
magical twilight expedition map
sky blue
twilight blue
teal glowing route paths
soft purple retry/assist states
lime success glow
warm gold checkpoint accents
white/slate rounded panels
warm orange sync-later/fail-soft status only
calm trail and base-camp details
clear readable key target tokens
```

Avoid:

```text
coins/gems/cash
wallet/store/shop visuals
treasure reward pile
public leaderboard/ranking
chat/social visuals
combat UI
weapons/enemies
scary cave/failure screen
harsh red failure states
duplicate shared UI
full baked-in keyboard panel inside the map
```

---

## 14. Guardrails

Do not add:

```text
duplicate Keyboard Coach
duplicate top bar
duplicate assist panel
duplicate round summary
full baked-in keyboard panel inside the map
coins
gems
cash
wallet
store/shop
treasure reward pile
public leaderboard
ranking
chat
combat UI
weapons/enemies
scary cave/failure screen
harsh red failure UI
XP deduction for mistakes
shame-based feedback
raw backend errors shown to students
```

---

## 15. Active Asset Summary

Current active Keyboard Expedition asset package:

```text
/assets/skills/keyboard-expedition/background.png
/assets/skills/keyboard-expedition/sprite-sheet.png
/assets/skills/keyboard-expedition/ui-state-sheet.png
/assets/skills/keyboard-expedition/interaction-state-diagram.png
/assets/skills/keyboard-expedition/asset-manifest.md
```

Recommended next Keyboard Expedition files:

```text
/assets/skills/keyboard-expedition/animation-notes.md
/assets/skills/keyboard-expedition/sound-notes.md
/assets/skills/keyboard-expedition/reference/README.md
```

---

## 16. `/reference/`

### Folder Path

```text
/assets/skills/keyboard-expedition/reference/
```

### Purpose

Stores supporting visual references, earlier drafts, alternate designs, screenshots, and future Keyboard Expedition layout experiments.

This folder is for **reference material only**.

Assets in this folder should not automatically be treated as active implementation assets.

### Suggested Contents

```text
background-draft.png
sprite-sheet-draft.png
ui-state-sheet-draft.png
interaction-state-diagram-draft.png
route-marker-reference.png
key-target-token-reference.png
home-row-base-camp-reference.png
checkpoint-reference.png
route-complete-reference.png
retry-feedback-reference.png
keyboard-coach-integration-reference.png
assist-settings-reference.png
round-summary-reference.png
```

### Important

Reference assets should support future iteration without overriding:

```text
/assets/skills/keyboard-expedition/background.png
/assets/skills/keyboard-expedition/sprite-sheet.png
/assets/skills/keyboard-expedition/ui-state-sheet.png
/assets/skills/keyboard-expedition/interaction-state-diagram.png
/docs/skills-games/markdown-spec/keyboard-expedition-markdown-spec.md
/docs/skills-games/refinement-prompts/keyboard-expedition-refinement-prompt.md
```

---

## 17. Promotion Rule

If a reference asset becomes the chosen active asset, copy or rename it into the parent folder.

Example:

From:

```text
/assets/skills/keyboard-expedition/reference/ui-state-sheet-draft.png
```

Promote to:

```text
/assets/skills/keyboard-expedition/ui-state-sheet.png
```

Then update this manifest to reflect the active asset.

---

## 18. Final Implementation Note

The Keyboard Expedition asset package is designed to help Codex refine the existing Skills module with a clear, child-safe, accessible, and reusable keyboard-path adventure game.

The final Keyboard Expedition implementation should:

```text
use Shared Game Shell
use Keyboard Coach
use Accessibility / Assist Controls
use XP / Round Summary System
use Supabase Progress Layer
render route markers dynamically
render key target tokens dynamically
validate typed input inside Keyboard Expedition
show gentle retry feedback
treat checkpoints as learning progress, not loot
avoid XP deduction for mistakes
support reduced motion
support high contrast
support larger letters
support larger key targets
support slower mode
support reduced simultaneous targets
save progress fail-soft
avoid duplicate shared UI
avoid coins/gems/cash
avoid treasure reward language
avoid leaderboards/chat/ranking
avoid combat/scary failure screens
avoid shame-based feedback
```

