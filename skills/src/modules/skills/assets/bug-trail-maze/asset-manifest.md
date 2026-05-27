````markdown
# Bug Trail Maze Asset Manifest

**Game:** Bug Trail Maze  
**Module:** Sage Quest Kids – Skills  
**Asset Folder:** `/assets/skills/bug-trail-maze/`  
**Purpose:** Define the Bug Trail Maze visual/reference assets used to guide Codex planning, implementation, gameplay refinement, UI behavior, animation, sound, shared-system integration, accessibility, and guardrails.

---

## 1. Asset Strategy

Bug Trail Maze is a **K–5 educational mouse-control and pointer-tracking game**.

Students guide a friendly bug through gentle garden trails, hover checkpoints, click targets, and smooth maze paths to build:

- pointer accuracy
- hover control
- path following
- hand-eye coordination
- smooth mouse movement
- fine motor confidence
- click accuracy
- visual tracking
- calm persistence

The assets in this folder support:

- Bug Trail Maze environment design
- path / trail-following visuals
- hover target visuals
- checkpoint visuals
- click target visuals
- friendly bug movement states
- off-path recovery feedback
- UI state planning
- interaction/state-machine planning
- animation planning
- sound planning
- Codex implementation/refinement
- accessibility behavior reference
- guardrail reference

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
3. existing Accessibility / Assist Controls behavior
4. existing XP / Round Summary System behavior
5. existing Supabase Progress Layer behavior
6. Bug Trail Maze written specs/prompts
7. asset manifest
8. UI state sheet
9. interaction-state diagram
10. background image
11. sprite sheet
12. animation notes
13. sound notes
14. reference assets

---

## 2. Folder Structure

Expected Bug Trail Maze asset folder:

```text
/assets/skills/bug-trail-maze/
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
/assets/skills/bug-trail-maze/reference/README.md
/assets/skills/bug-trail-maze/reference/background-draft.png
/assets/skills/bug-trail-maze/reference/sprite-sheet-draft.png
/assets/skills/bug-trail-maze/reference/ui-state-sheet-draft.png
/assets/skills/bug-trail-maze/reference/interaction-state-diagram-draft.png
/assets/skills/bug-trail-maze/reference/path-trail-reference.png
/assets/skills/bug-trail-maze/reference/checkpoint-reference.png
/assets/skills/bug-trail-maze/reference/hover-target-reference.png
/assets/skills/bug-trail-maze/reference/click-target-reference.png
/assets/skills/bug-trail-maze/reference/friendly-bug-reference.png
/assets/skills/bug-trail-maze/reference/off-path-retry-reference.png
/assets/skills/bug-trail-maze/reference/assist-settings-reference.png
/assets/skills/bug-trail-maze/reference/round-summary-reference.png
```

---

## 3. Asset Inventory

| Asset                           | Status      | Purpose                                                                                                                        |
| ------------------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `background.png`                | Required    | Magical bug-garden maze environment background                                                                                 |
| `sprite-sheet.png`              | Required    | Transparent gameplay asset sheet for trails, checkpoints, hover targets, bug states, feedback effects, props, and helper icons |
| `ui-state-sheet.png`            | Required    | Visual reference for Bug Trail Maze screen states                                                                              |
| `interaction-state-diagram.png` | Required    | Gameplay lifecycle/state-machine diagram                                                                                       |
| `asset-manifest.md`             | Required    | Explains asset purpose, usage, folder rules, and constraints                                                                   |
| `animation-notes.md`            | Required    | Defines trail, bug, checkpoint, hover, retry, and reduced-motion behavior                                                      |
| `sound-notes.md`                | Required    | Defines safe audio hooks, pointer-feedback sounds, and mute behavior                                                           |
| `/reference/README.md`          | Recommended | Explains drafts, alternate designs, and supporting references                                                                  |

---

## 4. Related Documentation

The following files should stay in `/docs/skills-games/` and should not be moved into `/assets`.

```text
/docs/skills-games/initial-build-prompts/Bug-Trail-Maze.md
/docs/skills-games/markdown-spec/bug-trail-maze-markdown-spec.md
/docs/skills-games/markdown-spec/bug-trail-maze-visual-markdown-spec.png
/docs/skills-games/refinement-prompts/bug-trail-maze-refinement-prompt.md
/docs/skills-games/visual-one-pagers/bug-trail-maze-one-pager.md
/docs/skills-games/visual-one-pagers/bug-trail-maze-visual-one-pager.png
```

Related shared-system documentation:

```text
/docs/skills-games/shared-systems/shared-game-shell-spec.md
/docs/skills-games/shared-systems/accessibility-assist-controls-spec.md
/docs/skills-games/shared-systems/xp-round-summary-system-spec.md
/docs/skills-games/shared-systems/supabase-progress-layer-spec.md
```

The `/assets/skills/bug-trail-maze/` folder should contain implementation-support assets, not general product documentation.

---

## 5. `background.png`

### File Path

```text
/assets/skills/bug-trail-maze/background.png
```

### Purpose

The background establishes the Bug Trail Maze environment, mood, color palette, gameplay zones, and readability expectations.

### Visual Direction

Bug Trail Maze should feel like:

```text
a magical bug-garden maze
a calm trail-following garden
a friendly pointer-control practice world
a soft nature maze
a safe fine-motor skills trail game
```

### Required Background Qualities

The background should include:

```text
magical twilight garden
soft winding garden paths
rounded leaf borders
stepping stones
flower patches
tiny mushrooms
soft glowing trail accents
subtle hedge or foliage shapes
floating firefly-like guide lights
open center gameplay area
slightly darker/smoother center area for readability
soft canopy glow or sky glow near the top for Shared Game Shell top bar placement
calm lower zone for optional instructions or larger early-grade target practice
```

### Background Should Avoid

```text
coins
gems
cash
wallet/store/shop signs
loot chest
public leaderboard
ranking
chat bubbles
combat UI
weapons
enemies
bug-smashing imagery
traps
spikes
danger signs
scary maze visuals
scary bug faces
harsh red warning visuals
baked-in UI
title text
readable labels
readable words
hard-coded required gameplay path
characters blocking the main gameplay area
```

### Gameplay Zones

Recommended layout zones:

```text
Top 15–20%:
soft canopy glow, sky glow, and space for Shared Game Shell top bar

Middle 60%:
main trail-following area, path overlays, hover targets, checkpoints, bug movement, click targets

Bottom 20–25%:
calm instruction/progress zone, larger target practice, early-grade support overlays
```

### Codex Usage

Codex should use the background as an environmental reference only.

Codex should render active trails, checkpoints, hover targets, click targets, bug movement, path accuracy feedback, pause modal, assist panel, and summary UI dynamically.

---

## 6. `sprite-sheet.png`

### File Path

```text
/assets/skills/bug-trail-maze/sprite-sheet.png
```

### Purpose

The sprite sheet provides isolated Bug Trail Maze-specific gameplay assets on a transparent background.

It should support:

* path / trail segment states
* checkpoint / node states
* hover / pointer target states
* friendly bug character states
* feedback effect assets
* nature prop / decorative gameplay assets
* progress / helper icons

### Asset Groups

#### Path / Trail Segment Assets

```text
straight trail segment
curved trail segment
gentle S-curve trail segment
corner turn trail segment
fork / split trail segment
loop segment
dotted guide trail
glowing hover path
active path segment
completed path segment
retry path segment
```

These should look like soft glowing garden trail pieces, leaf-lined path strips, or mossy route segments.

Do not make them look like roads or race tracks.

#### Checkpoint / Node Assets

```text
default checkpoint marker
active checkpoint marker
completed checkpoint marker
retry checkpoint marker
upcoming checkpoint marker
goal checkpoint marker
hover checkpoint marker
large beginner-friendly checkpoint
small advanced checkpoint
```

These should feel like glowing stones, flower-ring targets, leaf circles, or nature beacons.

#### Hover / Pointer Target Assets

```text
hover ring target
active hover target
completed hover target
retry hover target
pulsing hover target
small precision hover target
large beginner hover target
soft tracking reticle
glow halo target
```

These should feel like gentle glow circles, leaf halos, or firefly rings.

Do not make them look like military or weapon crosshairs.

#### Bug Character / Movement Assets

```text
default friendly bug
happy/active bug
moving bug
hovering bug
celebration bug
retry/confused bug
goal-reached bug
bug trail sparkle
bug motion swoosh
```

The bug should be:

```text
cute
small
friendly
kid-safe
non-scary
non-realistic
approachable
```

Recommended visual types:

```text
ladybug
glow bug
friendly beetle
tiny garden guide bug
```

Avoid creepy realism, sharp threatening insect details, bug-squishing context, or scary bug expressions.

#### Feedback Effect Assets

```text
correct sparkle burst
checkpoint completion burst
soft retry shimmer
gentle keep-going pulse
success ring
trail unlock glow
hover success glow
small celebration particles
calm guidance pulse
goal completion burst
```

These should feel encouraging and magical, not explosive, combat-like, or casino-like.

#### Nature Prop / Decorative Gameplay Assets

```text
small stepping stone
leaf marker
flower marker
tiny mushroom marker
bug home marker
glowing lantern flower
small log piece
tiny pebble cluster
mini grass tuft
soft garden sign shape without text
```

These can support checkpoint decoration, course building, tutorial visuals, or non-blocking gameplay decoration.

#### Progress / Helper Icons

```text
trail icon
checkpoint icon
hover icon
accuracy icon
streak icon
goal icon
bug icon
garden map icon
path icon
practice star
focus icon
```

### Sprite Sheet Constraints

```text
transparent background
square 1:1
no labels
no title text
no logos
no full UI panels
no shell top bar
no keyboard panel
no assist panel
no round summary panel
no baked-in readable words
no coins/gems/cash
no wallet/store/shop
no loot chest
no public leaderboard/ranking
no chat
no combat items
no weapons
no enemies
no bug-smashing imagery
no traps
no spikes
no warning signs
no scary bug faces
no harsh red failure visuals
```

### Codex Usage

Codex may use the sprite sheet as a visual reference for:

```text
BugTrailPathSegment
BugTrailCheckpoint
BugTrailHoverTarget
BugTrailClickTarget
BugTrailCharacter
BugTrailFeedbackEffect
BugTrailNatureProp
BugTrailHelperIcon
```

Codex should not slice or depend on the exact sheet unless the project implements a formal sprite atlas.

---

## 7. `ui-state-sheet.png`

### File Path

```text
/assets/skills/bug-trail-maze/ui-state-sheet.png
```

### Purpose

The UI state sheet shows Bug Trail Maze screen states for Codex planning and implementation support.

It explains how mouse/pointer gameplay, shared systems, assist controls, pause, summary, and save behavior should appear together.

### Expected Panels

```text
Start / Ready State
Active Trail Follow State
Checkpoint Hover State
Off Path / Gentle Retry State
Click Target State
Goal Reached / Trail Complete State
Pause State
Assist Settings State
Round Summary / Save State
```

### Core UI Rule

Bug Trail Maze should use shared systems and should not duplicate them.

Shared ownership:

```text
Shared Game Shell owns:
top bar
Back to Gaming
grade context display
XP / path accuracy / trail streak placement
sound control
assist access
pause access
pause modal
summary placement

Accessibility / Assist Controls owns:
Wider Trail
Larger Targets
Slower Guide
Extra Path Glow
Show Checkpoint Hints
Reduced Motion
High Contrast
Practice Without Timer
Sound
Reduced Simultaneous Targets

XP / Round Summary System owns:
Round Complete summary
XP Earned
Trails Completed
Checkpoints Reached
Path Accuracy
Hover Accuracy
Click Accuracy
Best Trail Streak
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

Bug Trail Maze owns:
bug movement
trail path overlays
hover targets
checkpoint states
click targets
pointer tracking
path accuracy
trail flow / smoothness feedback
off-path retry feedback
goal reached feedback
game-specific stats
```

### Important UI Constraints

```text
no Keyboard Coach
no keyboard panel
no duplicate top bars
no duplicate pause modals
no duplicate assist panels
no duplicate round summaries
no coins/gems/cash
no wallet/store/shop
no loot chest
no public leaderboard/ranking
no chat
no combat UI
no weapons/enemies
no bug-smashing imagery
no traps/spikes/danger signs
no scary maze visuals
no scary bug faces
no harsh red failure UI
no Game Over screen
no shame-based feedback
no race finish line or countdown pressure
```

### Codex Usage

Codex should use the UI state sheet to understand how Bug Trail Maze should look and behave across gameplay states while relying on shared components wherever possible.

---

## 8. `interaction-state-diagram.png`

### File Path

```text
/assets/skills/bug-trail-maze/interaction-state-diagram.png
```

### Purpose

The interaction-state diagram defines the gameplay lifecycle and state machine for Bug Trail Maze.

It explains:

* route entry/setup
* start trail/trail setup
* trail generation
* active pointer tracking
* on-path trail progress
* checkpoint hover flow
* click target flow
* off-path gentle retry flow
* goal reached / trail complete flow
* pause/resume
* assist settings changes
* end round/save
* Supabase fail-soft behavior
* cleanup/route exit
* guardrails

### Key Flow Summary

#### Route Entry / Setup

```text
Enter Bug Trail Maze Route
→ Load Shared Game Shell
→ Load User / Student Profile
→ Load Saved Game Progress
→ Resolve Grade / Assignment Context
→ Load Assist Settings
→ Load Trail Pattern Dataset
→ Apply Grade-Based Defaults
→ Ready State
```

Important:

```text
Missing saved progress is normal.
Saved assist preferences override grade defaults.
No Keyboard Coach is required for this pointer-focused game.
```

#### Start Trail / Trail Setup

```text
Ready State
→ Student selects Start Trail
→ Initialize Trail Round / Goal
→ Reset Current Round Stats
→ Choose Grade-Based Trail Challenge
→ Build Trail Path
→ Place Checkpoints
→ Place Hover Targets
→ Place Click Targets if used
→ Set Current Segment Index = 0
→ Set Current Checkpoint Index = 0
→ Render Active Trail Overlay
→ Begin Pointer Tracking
```

#### Trail Generation

```text
Choose Grade-Based Trail Challenge
→ Select Trail Type
→ Build Path Geometry
→ Determine Path Width
→ Determine Checkpoint Count
→ Determine Hover Hold Duration
→ Determine Click Target Size
→ Apply Assist Modifiers
→ Render Trail Overlay
```

Trail types:

```text
straight_path
gentle_curve
s_curve
checkpoint_path
hover_hold_path
click_target_path
mixed_tracking_path
wide_beginner_trail
narrow_precision_trail
multi_checkpoint_maze
```

#### Active Pointer Tracking

```text
Trail Rendered
→ Pointer Enters Gameplay Area
→ Track Pointer Position
→ Calculate Distance to Active Path
→ Pointer On Path?
```

If on path:

```text
Update Bug Position / Guide Position
→ Accumulate On-Path Time
→ Update Trail Flow / Path Accuracy
→ Show Teal / Lime Active Path Feedback
→ Move Toward Current Checkpoint
```

If off path:

```text
Off Path / Gentle Retry Branch
```

Important:

```text
Pointer tracking should be forgiving.
The bug pauses gently rather than failing the round.
```

#### On-Path / Trail Progress

```text
Pointer On Path
→ Bug Follows Pointer / Guide Trail
→ Current Segment Progress Updates
→ Trail Streak Increases
→ Path Accuracy Updates
→ Current Checkpoint Reached?
```

Checkpoint types:

```text
pass_through_checkpoint
hover_checkpoint
click_target_checkpoint
goal_checkpoint
```

#### Checkpoint Hover

```text
Checkpoint Reached
→ Activate Hover Ring
→ Start Hover Timer
→ Pointer Inside Hover Target?
```

If yes:

```text
Fill Hover Progress Ring
→ Accumulate Hover Hold Time
→ Hover Complete?
```

If hover complete:

```text
checkpoints_reached + 1
hover_targets_completed + 1
total_correct + 1
current_trail_streak + 1
Show “Nice control!”
Advance to Next Segment / Target
```

If pointer leaves hover target:

```text
Pause Hover Timer or Slowly Decay Progress
→ Show Gentle Guidance
→ No XP Loss
→ Allow Retry
```

#### Click Target

```text
Click Target Appears
→ Show Active Click Target
→ Pointer Moves Over Target
→ Student Clicks
→ Click Inside Target?
```

If yes:

```text
click_targets_completed + 1
total_correct + 1
click_accuracy updates
Show “Great click!”
Advance Trail Progress
```

If no:

```text
total_attempts + 1
Show Soft Retry Cue
Keep Target Visible
No XP Loss
Allow Retry
```

Important:

```text
Clicking is pointer accuracy practice, not bug-smashing or combat.
```

#### Off Path / Gentle Retry

```text
Pointer Leaves Active Path
→ off_path_count + 1 if threshold exceeded
→ Bug Pauses Gently
→ Show Soft Purple Retry Shimmer
→ Show Guide-Light Path Back
→ Display Supportive Message
→ No XP Deduction
→ Wait for Pointer to Return to Path
```

If pointer returns:

```text
Resume Trail Tracking
→ Restore Active Path Glow
→ Continue Current Segment
```

Important:

```text
Off-path behavior is recoverable and fail-soft.
```

#### Goal Reached / Trail Complete

```text
Goal Checkpoint Reached
→ Complete Final Hover or Click Requirement if needed
→ trails_completed + 1
→ Award Trail Completion XP
→ Calculate Path Accuracy
→ Calculate Hover Accuracy
→ Calculate Click Accuracy
→ Calculate Best Trail Streak
→ Show Trail Complete State
→ More Trails / Round Goal Remaining?
```

If yes:

```text
Load Next Trail Challenge
→ Reset Current Segment / Checkpoint Index
→ Continue Round
```

If no:

```text
End Round
```

#### End Round / Save

```text
End Round
→ Stop Pointer Tracking
→ Freeze Current Trail State
→ Calculate XP Earned
→ Calculate Path Accuracy
→ Calculate Hover Accuracy
→ Calculate Click Accuracy
→ Calculate Best Trail Streak
→ Build Bug Trail Maze game_specific_stats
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

Codex should use the interaction-state diagram as the primary visual state-machine reference for Bug Trail Maze gameplay logic.

---

## 9. Bug Trail Maze Data / Stats Expectations

Bug Trail Maze should track round stats that can be passed into the shared XP / Round Summary System and Supabase Progress Layer.

Recommended round stats:

```ts
type BugTrailMazeRoundStats = {
  trails_completed: number;
  checkpoints_reached: number;
  hover_targets_completed: number;
  click_targets_completed: number;
  path_accuracy: number;
  hover_accuracy?: number;
  click_accuracy?: number;
  off_path_count: number;
  average_off_path_count?: number;
  best_trail_streak: number;
  current_trail_streak: number;
  smoothest_trail?: number;
  average_hover_hold_time?: number;
  total_pointer_distance?: number;
  total_correct: number;
  total_attempts: number;
  assist_settings_used?: boolean;
  grade_level?: string;
};
```

Recommended round result shape:

```ts
type BugTrailMazeRoundResult = {
  game_key: "bug_trail_maze";
  grade_level?: string;
  xp_earned: number;
  accuracy?: number;
  total_correct: number;
  total_attempts: number;
  best_streak: number;
  game_specific_stats: BugTrailMazeRoundStats;
};
```

---

## 10. Shared System Integration

### Shared Game Shell

Bug Trail Maze should use Shared Game Shell for:

```text
route wrapper
top bar
Back to Gaming
grade context
XP display
path accuracy display
trail streak display
sound control
assist access
pause control
summary placement
save-status placement if provided by shell
```

Do not create a separate top bar inside Bug Trail Maze if the shared shell already provides it.

### Keyboard Coach

Bug Trail Maze should **not** use Keyboard Coach.

Important:

```text
This is a mouse-control / pointer-tracking game.
Do not show Keyboard Coach.
Do not show a keyboard panel.
Do not create keyboard guidance for this game.
```

### Accessibility / Assist Controls

Bug Trail Maze should consume:

```text
soundEnabled
reducedMotion
highContrast
largerTargets
widerTrail
slowerGuide
extraPathGlow
showCheckpointHints
practiceWithoutTimer
reducedSimultaneousTargets
```

Setting effects:

```text
Wider Trail → increase active path width
Larger Targets → increase hover/click target radius
Slower Guide → slow bug/guide movement
Extra Path Glow → brighten active path and guide-light route
Show Checkpoint Hints → show next checkpoint beacon
Reduced Motion → remove bug bounce, particle trails, and path pulsing
High Contrast → strengthen path borders and target outlines
Practice Without Timer → hide or disable timer pressure
Reduced Simultaneous Targets → show one active target/checkpoint at a time
Sound → mute/unmute Bug Trail Maze sound hooks
```

Assist use should never reduce XP.

### XP / Round Summary System

Bug Trail Maze should use the shared XP / Round Summary System for:

```text
Round Complete
XP Earned
Trails Completed
Checkpoints Reached
Path Accuracy
Hover Accuracy
Click Accuracy
Best Trail Streak
Correct / Attempts
Level Progress
Game-Specific Stats
Play Again
Return to Gaming
Save Status
```

Game-specific summary stats may include:

```text
Trails Completed
Checkpoints Reached
Hover Targets Completed
Click Targets Completed
Path Accuracy
Hover Accuracy
Click Accuracy
Average Off-Path Count
Best Trail Streak
Smoothest Trail
Average Hover Hold Time
Assist Used
```

### Supabase Progress Layer

Bug Trail Maze should use Supabase Progress Layer for:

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

Bug Trail Maze should support or safely stub:

```text
reduced motion
high contrast
larger targets
wider trail
slower guide
extra path glow
checkpoint hints
practice without timer
reduced simultaneous targets
sound on/off
touch-friendly pointer behavior where applicable
clear focus states for menus
non-color-only states
```

Reduced motion should:

```text
disable or simplify bug bounce
disable particle-heavy trail effects
disable pulsing path loops
disable rapid sparkles
use static active path markers
use shorter fades
```

High contrast should:

```text
increase path border contrast
increase hover target contrast
increase checkpoint marker contrast
increase click target contrast
increase focus outlines
reduce decorative glow where it hurts clarity
avoid relying on color alone
```

---

## 12. Feedback Language Rules

Use supportive copy:

```text
Ready to guide the bug?
Follow the glowing trail.
Hold steady.
Nice control!
Checkpoint reached.
Click the glowing leaf.
Great click!
Almost — guide the bug back to the trail.
Keep going.
Try the glowing path.
Trail complete!
Great guiding!
You helped the bug reach the garden.
Progress saved.
Progress will sync when available.
```

Avoid harsh/system-error copy:

```text
Wrong
Failed
Bad mouse
Bad control
Off track
Mistake
Game Over
You Lost
System error
Critical error
Save failed
Progress lost
Database error
```

---

## 13. Visual Consistency Rules

Bug Trail Maze UI and gameplay should use:

```text
deep navy background
magical twilight bug garden environment
leaf green
soft teal path glow
soft cyan highlights
gentle lime success glow
warm gold guide-light accents
soft purple assist/retry states
white/slate rounded panels
warm orange sync-later/fail-soft status only
calm garden paths
leaf halos
checkpoint details
friendly bug visuals
```

Avoid:

```text
coins/gems/cash
wallet/store/shop visuals
loot chest
public leaderboard/ranking
chat/social visuals
combat UI
weapons/enemies
bug-smashing imagery
traps/spikes/danger signs
scary maze visuals
scary bug faces
harsh red failure states
Game Over screens
duplicate shared UI
keyboard panel
race finish line
countdown pressure
```

---

## 14. Guardrails

Do not add:

```text
Keyboard Coach
keyboard panel
duplicate top bar
duplicate assist panel
duplicate round summary
coins
gems
cash
wallet
store/shop
loot chest
public leaderboard
ranking
chat
combat UI
weapons/enemies
bug-smashing imagery
traps
spikes
danger signs
scary maze visuals
scary bug faces
harsh red failure UI
Game Over failure screen
XP deduction for mistakes
shame-based feedback
race finish line
countdown pressure
raw backend errors shown to students
```

---

## 15. Active Asset Summary

Current active Bug Trail Maze asset package:

```text
/assets/skills/bug-trail-maze/background.png
/assets/skills/bug-trail-maze/sprite-sheet.png
/assets/skills/bug-trail-maze/ui-state-sheet.png
/assets/skills/bug-trail-maze/interaction-state-diagram.png
/assets/skills/bug-trail-maze/asset-manifest.md
```

Recommended next Bug Trail Maze files:

```text
/assets/skills/bug-trail-maze/animation-notes.md
/assets/skills/bug-trail-maze/sound-notes.md
/assets/skills/bug-trail-maze/reference/README.md
```

---

## 16. `/reference/`

### Folder Path

```text
/assets/skills/bug-trail-maze/reference/
```

### Purpose

Stores supporting visual references, earlier drafts, alternate designs, screenshots, and future Bug Trail Maze layout experiments.

This folder is for **reference material only**.

Assets in this folder should not automatically be treated as active implementation assets.

### Suggested Contents

```text
background-draft.png
sprite-sheet-draft.png
ui-state-sheet-draft.png
interaction-state-diagram-draft.png
path-trail-reference.png
active-path-reference.png
checkpoint-reference.png
hover-target-reference.png
click-target-reference.png
friendly-bug-reference.png
off-path-retry-reference.png
goal-reached-reference.png
assist-settings-reference.png
round-summary-reference.png
save-status-reference.png
reduced-motion-reference.png
high-contrast-reference.png
wider-trail-reference.png
larger-targets-reference.png
extra-path-glow-reference.png
```

### Important

Reference assets should support future iteration without overriding:

```text
/assets/skills/bug-trail-maze/background.png
/assets/skills/bug-trail-maze/sprite-sheet.png
/assets/skills/bug-trail-maze/ui-state-sheet.png
/assets/skills/bug-trail-maze/interaction-state-diagram.png
/docs/skills-games/markdown-spec/bug-trail-maze-markdown-spec.md
/docs/skills-games/refinement-prompts/bug-trail-maze-refinement-prompt.md
```

---

## 17. Promotion Rule

If a reference asset becomes the chosen active asset, copy or rename it into the parent folder.

Example:

From:

```text
/assets/skills/bug-trail-maze/reference/ui-state-sheet-draft.png
```

Promote to:

```text
/assets/skills/bug-trail-maze/ui-state-sheet.png
```

Then update this manifest to reflect the active asset.

---

## 18. Final Implementation Note

The Bug Trail Maze asset package is designed to help Codex refine the existing Skills module with a clear, child-safe, accessible, and reusable mouse-control / pointer-tracking game.

The final Bug Trail Maze implementation should:

```text
use Shared Game Shell
use Accessibility / Assist Controls
use XP / Round Summary System
use Supabase Progress Layer
not use Keyboard Coach
not show a keyboard panel
render trails dynamically
render checkpoints dynamically
render hover targets dynamically
render click targets dynamically
validate pointer movement inside Bug Trail Maze
calculate path accuracy
calculate hover accuracy where used
calculate click accuracy where used
show supportive off-path recovery
treat off-path behavior as recoverable and fail-soft
treat clicking as pointer accuracy practice, not bug-smashing
treat trail completion as skill growth
avoid XP deduction for mistakes
support reduced motion
support high contrast
support wider trail
support larger targets
support slower guide
support extra path glow
support checkpoint hints
support practice without timer
support reduced simultaneous targets
save progress fail-soft
avoid duplicate shared UI
avoid coins/gems/cash
avoid loot/store/shop language
avoid leaderboards/chat/ranking
avoid combat/weapon/enemy language
avoid scary maze/trap visuals
avoid shame-based feedback
```


