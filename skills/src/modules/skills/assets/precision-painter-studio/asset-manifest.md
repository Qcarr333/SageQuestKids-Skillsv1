````markdown
# Precision Painter Studio Asset Manifest

**Game:** Precision Painter Studio  
**Module:** Sage Quest Kids – Skills  
**Asset Folder:** `/assets/skills/precision-painter-studio/`  
**Purpose:** Define the Precision Painter Studio visual/reference assets used to guide Codex planning, implementation, gameplay refinement, UI behavior, animation, sound, shared-system integration, accessibility, and guardrails.

---

## 1. Asset Strategy

Precision Painter Studio is a **K–5 educational mouse-control and pointer-precision game**.

Students practice:

- fine motor control
- click accuracy
- drag control
- tracing
- shape filling
- color targeting
- controlled brush movement
- staying inside boundaries
- visual focus
- hand-eye coordination
- calm persistence

The assets in this folder support:

- bright art-studio environment design
- brush / pointer tool states
- trace path states
- shape fill zones
- color target tokens
- precision target assets
- inside-boundary success feedback
- outside-boundary gentle retry feedback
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
6. Precision Painter Studio written specs/prompts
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

Expected Precision Painter Studio asset folder:

```text
/assets/skills/precision-painter-studio/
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
/assets/skills/precision-painter-studio/reference/README.md
/assets/skills/precision-painter-studio/reference/background-draft.png
/assets/skills/precision-painter-studio/reference/sprite-sheet-draft.png
/assets/skills/precision-painter-studio/reference/ui-state-sheet-draft.png
/assets/skills/precision-painter-studio/reference/interaction-state-diagram-draft.png
/assets/skills/precision-painter-studio/reference/brush-state-reference.png
/assets/skills/precision-painter-studio/reference/trace-path-reference.png
/assets/skills/precision-painter-studio/reference/shape-fill-reference.png
/assets/skills/precision-painter-studio/reference/precision-target-reference.png
/assets/skills/precision-painter-studio/reference/boundary-success-reference.png
/assets/skills/precision-painter-studio/reference/boundary-retry-reference.png
/assets/skills/precision-painter-studio/reference/assist-settings-reference.png
/assets/skills/precision-painter-studio/reference/round-summary-reference.png
```

---

## 3. Asset Inventory

| Asset                           | Status      | Purpose                                                                                                                                                                  |
| ------------------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `background.png`                | Required    | Bright polished art-studio tabletop / digital creative desk environment                                                                                                  |
| `sprite-sheet.png`              | Required    | Transparent gameplay asset sheet for brush states, trace paths, fill zones, color tokens, precision targets, feedback effects, progress icons, and accessibility helpers |
| `ui-state-sheet.png`            | Required    | Visual reference for Precision Painter Studio screen states                                                                                                              |
| `interaction-state-diagram.png` | Required    | Gameplay lifecycle/state-machine diagram                                                                                                                                 |
| `asset-manifest.md`             | Required    | Explains asset purpose, usage, folder rules, and constraints                                                                                                             |
| `animation-notes.md`            | Required    | Defines brush, path, fill, target, success, retry, guide, reduced-motion, and assist animation behavior                                                                  |
| `sound-notes.md`                | Required    | Defines safe audio hooks, success/retry/guide/fill sounds, and mute behavior                                                                                             |
| `/reference/README.md`          | Recommended | Explains drafts, alternate designs, and supporting references                                                                                                            |

---

## 4. Related Documentation

The following files should stay in `/docs/skills-games/` and should not be moved into `/assets`.

```text
/docs/skills-games/initial-build-prompts/Precision-Painter-Studio.md
/docs/skills-games/markdown-spec/precision-painter-studio-markdown-spec.md
/docs/skills-games/markdown-spec/precision-painter-studio-visual-markdown-spec.png
/docs/skills-games/refinement-prompts/precision-painter-studio-refinement-prompt.md
/docs/skills-games/visual-one-pagers/precision-painter-studio-one-pager.md
/docs/skills-games/visual-one-pagers/precision-painter-studio-visual-one-pager.png
```

Related shared-system documentation:

```text
/docs/skills-games/shared-systems/shared-game-shell-spec.md
/docs/skills-games/shared-systems/accessibility-assist-controls-spec.md
/docs/skills-games/shared-systems/xp-round-summary-system-spec.md
/docs/skills-games/shared-systems/supabase-progress-layer-spec.md
```

The `/assets/skills/precision-painter-studio/` folder should contain implementation-support assets, not general product documentation.

---

## 5. `background.png`

### File Path

```text
/assets/skills/precision-painter-studio/background.png
```

### Purpose

The background establishes the Precision Painter Studio environment, color palette, gameplay zones, and readability expectations.

### Visual Direction

Precision Painter Studio should feel like:

```text
a bright polished creative art studio
a modern K–5 art-lab workspace
a clean digital canvas desk
a focused pointer-control practice space
a creative studio for tracing, filling, and brush control
```

### Required Background Qualities

The background should include:

```text
warm cream and soft white surfaces
clean open canvas-like center
soft paper texture
gentle daylight
organized pastel art supplies near edges
rounded brush or stylus shapes
small paint swatches
geometric stencil accents
soft color cards
tidy creative-tool tray
bright modern art-studio mood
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
military crosshairs
harsh red failure visuals
scary visuals
messy paint explosion
overly childish finger-paint look
professional adult software interface
baked-in UI
title text
readable labels
readable words
fixed canvas activity
fixed toolbar
fixed color picker
characters blocking the main gameplay area
```

### Gameplay Zones

Recommended layout zones:

```text
Top 15–20%:
soft open area for Shared Game Shell top bar

Middle 60%:
main canvas/play area for trace paths, fill zones, precision targets, brush cursor, guide paths, and pointer-control overlays

Bottom 20–25%:
calm instruction/progress zone, early-grade larger controls, progress strips, tool prompts
```

### Codex Usage

Codex should use the background as an environmental reference only.

Codex should render the dynamic canvas/play area, brush cursor, trace paths, fill zones, color tokens, precision targets, assist overlays, pause modal, summary UI, and save status dynamically.

---

## 6. `sprite-sheet.png`

### File Path

```text
/assets/skills/precision-painter-studio/sprite-sheet.png
```

### Purpose

The sprite sheet provides isolated Precision Painter Studio gameplay assets on a transparent background.

It should support:

* brush / pointer tool states
* stroke / trace path states
* shape fill / paint zone assets
* precision target assets
* color / paint token assets
* feedback effect assets
* progress / game-specific icons
* assist / accessibility helper assets

### Asset Groups

#### Brush / Pointer Tool States

```text
default brush cursor
active brush cursor
precision brush tip
wide brush tip
fine detail brush tip
dragging brush cursor
hover brush cursor
completed brush cursor
retry brush cursor
reduced-motion brush marker
```

These should look like rounded brush or stylus assets with soft pastel handles, clean slate outlines, subtle paint-tip glow, and polished edtech styling.

Do not create a full toolbar.

#### Stroke / Trace Path States

```text
default trace path segment
active trace path segment
completed trace path segment
retry trace path segment
wide beginner trace path
narrow advanced trace path
dotted guide path
curved trace segment
corner trace segment
smooth S-curve trace segment
```

Use:

```text
soft teal active glow
lime completed glow
soft purple retry shimmer
warm gold guide dots
clear boundaries for pointer accuracy
```

These should support dynamic path tracing and controlled pointer movement.

#### Shape Fill / Paint Zone Assets

```text
blank fill shape
active fill shape
completed fill shape
retry fill shape
partial-fill shape
large beginner fill zone
small advanced fill zone
high-contrast fill zone
inside-boundary marker
outside-boundary marker
```

Possible shapes:

```text
circle
rounded square
triangle
star
leaf
simple blob shape
geometric stencil shape
```

Do not bake in a fixed canvas task.

#### Precision Target Assets

```text
default target dot
active target dot
completed target dot
retry target dot
large beginner target
small precision target
color target ring
paint drop target
tap target sparkle
focus target halo
```

These should feel like friendly art targets or paint-here markers.

Avoid:

```text
military crosshairs
weapon targets
combat UI
harsh red target indicators
```

#### Color / Paint Token Assets

```text
blank color swatch token
active color swatch token
selected color token
completed color token
retry color token
paint drop token
paint dab token
palette chip
color match token
high-contrast color token
```

These should support color matching, selected color, shape filling, and paint target tasks.

Do not include readable color names.

#### Feedback Effect Assets

```text
clean success sparkle
paint-complete glow
soft retry shimmer
gentle brush correction cue
inside-boundary success ring
outside-boundary guide shimmer
stroke completion burst
shape-fill completion glow
calm focus pulse
small celebratory paint sparkle
```

Use:

```text
lime for success
soft purple for retry
teal or sky blue for active/focus
peach/gold for hints
warm orange only for sync-later/fail-soft states
```

Avoid:

```text
harsh red failure effects
messy paint explosions
casino-like bursts
combat effects
```

#### Progress / Game-Specific Icons

```text
brush control icon
trace path icon
shape fill icon
color match icon
accuracy icon
steady hand icon
stroke streak icon
focus icon
completed canvas icon
target icon
practice star
level progress star
play again icon
return icon
```

These should use educational progress styling, not game-currency styling.

#### Assist / Accessibility Helper Assets

```text
larger targets icon
wider path icon
slower guide icon
reduced motion icon
high contrast icon
show guide path icon
snap assist icon
practice without timer icon
sound icon
touch-friendly icon
visual support icon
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
no fixed gameplay canvas
no fixed toolbar
no fixed color picker
no professional adult software interface
no overly childish finger-paint look
no messy paint explosion
no coins/gems/cash
no wallet/store/shop
no loot chest
no public leaderboard/ranking
no chat
no combat items
no weapons
no enemies
no military crosshairs
no harsh red failure visuals
no scary visuals
```

### Codex Usage

Codex may use the sprite sheet as a visual reference for:

```text
PrecisionPainterBrushCursor
PrecisionPainterTracePath
PrecisionPainterFillZone
PrecisionPainterPrecisionTarget
PrecisionPainterColorToken
PrecisionPainterFeedbackEffect
PrecisionPainterProgressIcon
PrecisionPainterAssistIcon
```

Codex should not slice or depend on the exact sheet unless the project implements a formal sprite atlas.

---

## 7. `ui-state-sheet.png`

### File Path

```text
/assets/skills/precision-painter-studio/ui-state-sheet.png
```

### Purpose

The UI state sheet shows Precision Painter Studio screen states for Codex planning and implementation support.

It explains how pointer-control gameplay, shared systems, assist controls, pause, summary, and save behavior should appear together.

### Expected Panels

```text
Start / Ready State
Active Canvas / Gameplay State
Stroke / Trace Progress State
Inside Boundary Success State
Outside Boundary / Gentle Retry State
Shape Fill / Color Target Complete State
Pause State
Assist Settings State
Round Summary / Save State
```

### Core UI Rule

Precision Painter Studio should use shared systems and should not duplicate them.

Shared ownership:

```text
Shared Game Shell owns:
top bar
Back to Gaming
grade context display
XP / accuracy / stroke streak placement
sound control
assist access
pause access
pause modal
summary placement

Accessibility / Assist Controls owns:
Larger Targets
Wider Paths
Slower Guide
Show Guide Path
Snap Assist
Reduced Motion
High Contrast
Sound
Practice Without Timer
Visual Support
Touch-Friendly Controls

XP / Round Summary System owns:
Round Complete summary
XP Earned
Accuracy
Strokes Completed
Shapes Filled
Targets Completed
Best Stroke Streak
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

Precision Painter Studio owns:
dynamic canvas/play area
brush cursor states
trace paths
shape fill zones
color target tokens
precision targets
stroke accuracy
fill accuracy
inside/outside boundary feedback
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
no fixed toolbar
no fixed color picker
no fixed baked-in canvas task
no professional adult software interface
no overly childish finger-paint look
no messy paint explosion
no military crosshairs
no weapons/enemies/combat UI
no coins/gems/cash
no wallet/store/shop
no loot chest
no public leaderboard/ranking
no chat
no harsh red failure UI
no Game Over screen
no XP deduction for boundary exits
no shame-based feedback
no dark/scary mood
```

### Codex Usage

Codex should use the UI state sheet to understand how Precision Painter Studio should look and behave across gameplay states while relying on shared components wherever possible.

---

## 8. `interaction-state-diagram.png`

### File Path

```text
/assets/skills/precision-painter-studio/interaction-state-diagram.png
```

### Purpose

The interaction-state diagram defines the gameplay lifecycle and state machine for Precision Painter Studio.

It explains:

* route entry/setup
* ready/start studio round
* grade and assist challenge rules
* active canvas / pointer flow
* trace path branch
* shape fill branch
* precision target branch
* color target / match fill branch
* inside-boundary success branch
* outside-boundary gentle retry branch
* task complete / next task flow
* hint / guide path flow
* pause/resume
* assist settings changes
* end round/save
* Supabase fail-soft behavior
* cleanup/route exit
* guardrails

### Key Flow Summary

#### Route Entry / Setup

```text
Enter Precision Painter Studio Route
→ Load Shared Game Shell
→ Load User / Student Profile
→ Load Saved Game Progress
→ Resolve Grade / Assignment Context
→ Load Assist Settings
→ Load Precision Painter Dataset
→ Apply Grade-Based Defaults
→ Ready State
```

Important:

```text
Missing saved progress is normal.
Saved assist preferences override grade defaults.
No Keyboard Coach is required for this mouse-control game.
Do not create a fixed toolbar, fixed color picker, or adult software interface.
```

#### Ready / Start Studio Round

```text
Ready State
→ Student selects Start Studio Round
→ Initialize Round Goal
→ Reset Current Round Stats
→ Choose Grade-Based Precision Challenge
→ Determine Challenge Type
→ Build Canvas Task
→ Place Trace Path / Fill Shape / Color Target / Precision Target
→ Apply Assist Modifiers
→ Render Active Canvas Task
→ Enable Pointer Tracking
→ Active Canvas State
```

#### Grade + Assist Challenge Rules

```text
Choose Grade-Based Precision Challenge
→ Apply Grade Difficulty
→ Apply Assist Modifiers
→ Build Studio Task
```

Grade notes:

```text
K–1:
large targets, wide paths, simple shapes, short traces, large brush cursor, minimal accuracy pressure

2nd–3rd:
moderate paths, more shape variety, simple color-target tasks, basic patterns, short multi-step strokes

4th–5th:
clean mature UI, narrower but fair paths, precise target zones, multi-step patterns, symmetry/design challenges, controlled fills
```

Challenge types:

```text
trace_path
fill_shape
tap_target
color_match_fill
paint_inside_boundary
follow_dotted_guide
multi_stroke_pattern
stencil_path
shape_sequence
precision_dot_path
```

Assist modifiers:

```text
Larger Targets → increase precision target radius and tap area
Wider Paths → increase trace-path hit radius and visual width
Slower Guide → slow moving guide/path cue if used
Show Guide Path → make the guide path more visible
Snap Assist → gently keep brush near valid path/zone
Reduced Motion → static state changes, no animated guide loops
High Contrast → stronger path, boundary, target, and focus outlines
Practice Without Timer → remove timer pressure
Visual Support → strengthen selected/active/success/retry cues
Touch-Friendly Controls → increase touch target size and spacing
Sound → mute/unmute Precision Painter sound hooks
```

#### Active Canvas / Pointer Flow

```text
Active Canvas Task Rendered
→ Await Pointer Input
→ Pointer Enters Canvas Area
→ Start Pointer Tracking
→ Update Brush Cursor Position
→ Determine Active Task Type
```

Branches:

```text
trace_path → Trace Path Branch
fill_shape → Shape Fill Branch
tap_target / precision_target → Precision Target Branch
color_match_fill → Color Target / Fill Branch
```

If pointer/input is invalid:

```text
Ignore Gameplay Input
→ Keep Current State
```

Invalid examples:

```text
round paused
task complete
currently resolving completion
pointer outside canvas
input disabled
summary open
```

#### Trace Path Branch

```text
Trace Path Task Active
→ Pointer Moves Along Canvas
→ Calculate Distance to Active Trace Path
→ Pointer Inside Allowed Path?
```

If inside path:

```text
Update Brush Position
→ Paint Completed Segment
→ Increase Stroke Progress
→ Accumulate Clean Stroke Time
→ Update Trace Accuracy
→ Increase Current Stroke Streak
→ Show Teal Active Path + Lime Completed Path
→ Stroke Complete?
```

If complete:

```text
strokes_completed + 1
total_correct + 1
best_stroke_streak updates
longest_clean_stroke updates
Show “Great control!”
Award XP / progress credit
Advance to Next Task or Round Complete Check
```

If outside path:

```text
Outside Boundary / Gentle Retry Branch
```

#### Shape Fill Branch

```text
Shape Fill Task Active
→ Student Selects / Confirms Color if required
→ Pointer / Brush Paints Inside Shape
→ Calculate Painted Area Inside Boundary
→ Calculate Painted Area Outside Boundary
→ Fill Progress Updates
→ Fill Accuracy Updates
→ Shape Fill Complete?
```

If fill complete:

```text
shapes_filled + 1
total_correct + 1
Show “Shape complete!” / “Clean fill!”
Show Shape-Fill Completion Glow
Award XP / progress credit
Advance to Next Task or Round Complete Check
```

#### Precision Target Branch

```text
Precision Target Task Active
→ Show Active Target Dot / Paint-Here Marker
→ Student Moves Pointer Over Target
→ Student Clicks or Taps
→ Is Click/Tap Inside Target?
```

If yes:

```text
targets_completed + 1
total_correct + 1
Update Accuracy
Show “Great control!”
Show Success Ring / Tap Target Sparkle
Award XP / progress credit
Advance to Next Target / Task
```

If no:

```text
total_attempts + 1
target_misses + 1
Show Soft Retry Cue
Keep Target Visible
No XP Loss
Allow Retry
```

#### Color Target / Match Fill Branch

```text
Color Match Task Active
→ Show Color Token / Paint Dab
→ Student Selects Color Token if required
→ Student Paints / Taps Matching Zone
→ Selected Color Correct?
```

If correct:

```text
Apply Color to Zone
→ Update Color Match Progress
→ Completed Color Zone?
```

If incorrect:

```text
Show Gentle Color Cue
→ No XP Loss
→ Keep Task Active
→ Allow Retry
```

#### Outside Boundary / Gentle Retry

```text
Pointer Leaves Valid Path / Shape / Target Boundary
→ boundary_exits + 1 if threshold exceeded
→ Show Soft Purple Retry Shimmer
→ Keep Guide Path / Shape Boundary Visible
→ Pause Brush Progress or Slow Progress
→ Optional Snap Assist Guides Brush Back
→ Show Supportive Message
→ No XP Deduction
→ Wait for Pointer to Return to Valid Area
```

Supportive copy:

```text
Almost — guide the brush back to the path.
Keep going.
Try the glowing guide.
```

When pointer returns:

```text
Restore Active Teal / Lime Path Feedback
→ Resume Pointer Tracking
→ Continue Current Task
```

Important:

```text
Outside-boundary behavior is recoverable and fail-soft.
```

#### Hint / Guide Path

```text
Student Selects Hint / Show Guide
→ Is Hint Available?
```

If yes:

```text
hints_used + 1
→ Highlight Guide Path / Target / Boundary
→ Show Warm Gold Guide Dots
→ Show “Follow the guide path.”
→ Start Hint Timer
→ Hint Fades or Stays if Setting Enabled
→ Continue Active Task
```

Hint types:

```text
show_guide_path
highlight_target_zone
highlight_boundary
show_next_stroke
show_color_match_hint
reduce_visual_clutter
```

#### End Round / Save

```text
All Tasks Complete OR Round Goal Complete
→ Stop Pointer Tracking
→ Stop Timers
→ Calculate XP Earned
→ Calculate Overall Accuracy
→ Calculate Trace Accuracy
→ Calculate Fill Accuracy
→ Calculate Best Stroke Streak
→ Calculate Longest Clean Stroke
→ Calculate Average Stroke Control
→ Build Precision Painter Studio game_specific_stats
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

Codex should use the interaction-state diagram as the primary visual state-machine reference for Precision Painter Studio gameplay logic.

---

## 9. Precision Painter Studio Data / Stats Expectations

Precision Painter Studio should track round stats that can be passed into the shared XP / Round Summary System and Supabase Progress Layer.

Recommended round stats:

```ts
type PrecisionPainterRoundStats = {
  strokes_completed: number;
  shapes_filled: number;
  targets_completed: number;
  trace_accuracy: number;
  fill_accuracy: number;
  overall_accuracy: number;
  boundary_exits: number;
  target_misses?: number;
  hints_used: number;
  current_stroke_streak: number;
  best_stroke_streak: number;
  longest_clean_stroke?: number;
  average_stroke_control?: number;
  selected_color_accuracy?: number;
  tasks_completed?: number;
  task_types_completed?: string[];
  selected_color_id?: string | null;
  active_task_id?: string | null;
  assist_settings_used?: boolean;
  grade_level?: string;
};
```

Recommended round result shape:

```ts
type PrecisionPainterRoundResult = {
  game_key: "precision_painter_studio";
  grade_level?: string;
  xp_earned: number;
  accuracy?: number;
  total_correct: number;
  total_attempts: number;
  best_streak: number;
  game_specific_stats: PrecisionPainterRoundStats;
};
```

---

## 10. Shared System Integration

### Shared Game Shell

Precision Painter Studio should use Shared Game Shell for:

```text
route wrapper
top bar
Back to Gaming
grade context
XP display
accuracy display
stroke streak display
sound control
assist access
pause control
summary placement
save-status placement if provided by shell
```

Do not create a separate top bar inside Precision Painter Studio if the shared shell already provides it.

### Keyboard Coach

Precision Painter Studio should **not** use Keyboard Coach.

Important:

```text
This is a mouse-control and pointer-precision game.
Do not show Keyboard Coach.
Do not show a keyboard panel.
Do not create keyboard guidance for this game.
```

### Accessibility / Assist Controls

Precision Painter Studio should consume:

```text
soundEnabled
reducedMotion
highContrast
largerTargets
widerPaths
slowerGuide
showGuidePath
snapAssist
practiceWithoutTimer
visualSupport
touchFriendlyControls
```

Setting effects:

```text
Larger Targets → increase precision target radius and tap area
Wider Paths → increase trace-path hit radius and visual width
Slower Guide → slow moving guide/path cue if used
Show Guide Path → make guide path visible
Snap Assist → gently keep brush near valid path/zone
Reduced Motion → static state changes, no brush bounce, no animated guide loops
High Contrast → stronger path, boundary, target, and focus outlines
Practice Without Timer → hide or disable timer pressure
Visual Support → strengthen selected/active/success/retry cues
Touch-Friendly Controls → increase touch target size and spacing
Sound → mute/unmute Precision Painter Studio sound hooks
```

Assist use should never shame the student.

### XP / Round Summary System

Precision Painter Studio should use the shared XP / Round Summary System for:

```text
Round Complete
XP Earned
Accuracy
Strokes Completed
Shapes Filled
Targets Completed
Best Stroke Streak
Correct / Attempts
Level Progress
Game-Specific Stats
Play Again
Return to Gaming
Save Status
```

Game-specific summary stats may include:

```text
Trace Accuracy
Fill Accuracy
Boundary Exits
Target Misses
Hints Used
Longest Clean Stroke
Average Stroke Control
Selected Color Accuracy
Assist Used
```

### Supabase Progress Layer

Precision Painter Studio should use Supabase Progress Layer for:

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

Precision Painter Studio should support or safely stub:

```text
reduced motion
high contrast
larger targets
wider paths
slower guide
show guide path
snap assist
practice without timer
visual support
touch-friendly controls
sound on/off
clear focus states for menus
non-color-only states
```

Reduced motion should:

```text
disable animated brush bounce
disable looping guide pulsing
disable large sparkles
disable repeated brush particle trails
use static brush reveal / path progress states
use simple fades
use direct state changes
```

High contrast should:

```text
increase trace path border contrast
increase fill-zone boundary contrast
increase target boundary contrast
increase selected color token contrast
increase focus outlines
reduce decorative glow where it hurts clarity
avoid relying on color alone
```

---

## 12. Feedback Language Rules

Use supportive copy:

```text
Ready to paint with control?
Follow the guide path and fill the shapes carefully.
Trace the glowing path.
Nice steady brush.
Great control!
You stayed inside the guide.
Almost — guide the brush back to the path.
Keep going.
Try the glowing guide.
Shape complete!
Clean fill!
Next shape loading...
Round Complete!
Great work — you painted with control and focus!
Progress saved.
Progress will sync when available.
```

Avoid harsh/system-error language:

```text
Wrong
Failed
Bad control
Bad at painting
Messy
You lost
Game Over
System error
Critical error
Save failed
Progress lost
Database error
```

Important:

```text
Outside-boundary behavior is recoverable and fail-soft.
Boundary exits should not deduct XP.
Hints are private support tools.
Trace/fill/target completion is skill growth, not currency or competition.
```

---

## 13. Visual Consistency Rules

Precision Painter Studio UI and gameplay should use:

```text
warm cream background
soft white canvas panels
light sky blue
mint green
aqua teal
soft lavender
peach
coral accents
butter yellow
lime success glow
soft purple retry shimmer
peach/gold guide glow
warm orange sync-later/fail-soft status only
light slate typography and borders
subtle graphite accents
readable text
soft shadows
bright modern art-studio workspace feel
```

Avoid:

```text
dark fantasy styling
coins/gems/cash
wallet/store/shop visuals
loot chest
public leaderboard/ranking
chat/social visuals
combat UI
weapons/enemies
military crosshairs
harsh red failure states
Game Over screens
duplicate shared UI
Keyboard Coach
keyboard panel
fixed toolbar
fixed color picker
fixed baked-in canvas task
professional adult software interface
overly childish finger-paint look
messy paint explosion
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
fixed toolbar
fixed color picker
fixed baked-in canvas task
professional adult software interface
overly childish finger-paint look
messy paint explosion
military crosshairs
weapons/enemies/combat UI
coins
gems
cash
wallet
store/shop
loot chest
public leaderboard
ranking
chat
harsh red failure UI
Game Over failure screen
XP deduction for boundary exits
shame-based feedback
dark/scary mood
raw backend errors shown to students
```

---

## 15. Active Asset Summary

Current active Precision Painter Studio asset package:

```text
/assets/skills/precision-painter-studio/background.png
/assets/skills/precision-painter-studio/sprite-sheet.png
/assets/skills/precision-painter-studio/ui-state-sheet.png
/assets/skills/precision-painter-studio/interaction-state-diagram.png
/assets/skills/precision-painter-studio/asset-manifest.md
```

Recommended next Precision Painter Studio files:

```text
/assets/skills/precision-painter-studio/animation-notes.md
/assets/skills/precision-painter-studio/sound-notes.md
/assets/skills/precision-painter-studio/reference/README.md
```

---

## 16. `/reference/`

### Folder Path

```text
/assets/skills/precision-painter-studio/reference/
```

### Purpose

Stores supporting visual references, earlier drafts, alternate designs, screenshots, and future Precision Painter Studio layout experiments.

This folder is for **reference material only**.

Assets in this folder should not automatically be treated as active implementation assets.

### Suggested Contents

```text
background-draft.png
sprite-sheet-draft.png
ui-state-sheet-draft.png
interaction-state-diagram-draft.png
brush-state-reference.png
default-brush-reference.png
active-brush-reference.png
precision-brush-reference.png
retry-brush-reference.png
trace-path-reference.png
active-trace-path-reference.png
completed-trace-path-reference.png
retry-trace-path-reference.png
wide-path-reference.png
narrow-path-reference.png
shape-fill-reference.png
active-fill-zone-reference.png
completed-fill-zone-reference.png
partial-fill-reference.png
precision-target-reference.png
paint-here-target-reference.png
target-success-reference.png
target-retry-reference.png
color-token-reference.png
selected-color-reference.png
color-match-reference.png
inside-boundary-reference.png
outside-boundary-reference.png
guide-path-reference.png
snap-assist-reference.png
assist-settings-reference.png
round-summary-reference.png
save-status-reference.png
sync-later-reference.png
reduced-motion-reference.png
high-contrast-reference.png
larger-targets-reference.png
wider-paths-reference.png
slower-guide-reference.png
touch-friendly-controls-reference.png
```

### Important

Reference assets should support future iteration without overriding:

```text
/assets/skills/precision-painter-studio/background.png
/assets/skills/precision-painter-studio/sprite-sheet.png
/assets/skills/precision-painter-studio/ui-state-sheet.png
/assets/skills/precision-painter-studio/interaction-state-diagram.png
/docs/skills-games/markdown-spec/precision-painter-studio-markdown-spec.md
/docs/skills-games/refinement-prompts/precision-painter-studio-refinement-prompt.md
```

---

## 17. Promotion Rule

If a reference asset becomes the chosen active asset, copy or rename it into the parent folder.

Example:

From:

```text
/assets/skills/precision-painter-studio/reference/ui-state-sheet-draft.png
```

Promote to:

```text
/assets/skills/precision-painter-studio/ui-state-sheet.png
```

Then update this manifest to reflect the active asset.

---

## 18. Final Implementation Note

The Precision Painter Studio asset package is designed to help Codex refine the existing Skills module with a clear, child-safe, accessible, reusable, bright, art-studio mouse-control game.

The final Precision Painter Studio implementation should:

```text
use Shared Game Shell
use Accessibility / Assist Controls
use XP / Round Summary System
use Supabase Progress Layer
not use Keyboard Coach
not show a keyboard panel
render canvas/play tasks dynamically
render brush cursor dynamically
render trace paths dynamically
render fill zones dynamically
render color tokens dynamically
render precision targets dynamically
validate pointer tracking inside Precision Painter Studio
track trace accuracy
track fill accuracy
track target completion
track boundary exits
track best stroke streak
track longest clean stroke where practical
show supportive outside-boundary retry
treat boundary exits as recoverable
treat hints as private support
treat completion as skill growth
avoid XP deduction for boundary exits
support reduced motion
support high contrast
support larger targets
support wider paths
support slower guide
support show guide path
support snap assist
support practice without timer
support visual support
support touch-friendly controls
save progress fail-soft
avoid duplicate shared UI
avoid fixed toolbars and color pickers
avoid adult software interface complexity
avoid overly childish finger-paint styling
avoid messy paint explosions
avoid military crosshairs
avoid coins/gems/cash
avoid loot/store/shop language
avoid leaderboards/chat/ranking
avoid combat/weapon/enemy language
avoid shame-based feedback
```

```
```
