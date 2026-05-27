
This manifest should treat Shape Shifter as a **fixed-course educational keyboard runner** with four sprite sheets, three UI-state sheets, and three interaction-state diagrams. The final interaction diagram confirms the progress layer should cover staging, shape persistence, fixed-course progress, checkpoints, typing mastery stats, shared summary, Supabase save/sync-later behavior, Healthy Play, assist settings, replay, and cleanup. 

````markdown
# Shape Shifter Asset Manifest

**Game:** Shape Shifter  
**Module:** Sage Quest Kids – Skills  
**Folder:** `/assets/skills/shape-shifter/`  
**Purpose:** Define the visual, UI, interaction, progression, accessibility, and implementation-support assets for the Shape Shifter keyboard-runner game.

---

## 1. Game Summary

Shape Shifter is a K–5 educational **keyboard timing, rhythm, obstacle-navigation, and typing-mastery runner**.

A selected geometric shape moves left to right through a fixed obstacle course. Students press the correct keyboard key at the correct time to make the shape jump over obstacles, land on platforms, climb stair sequences, and progress through mastery checkpoints.

Different shapes have different speed, friction, and timing feel.

Core loop:

```text
select course
→ select shape
→ load fixed course
→ run left to right
→ nearest obstacle becomes active
→ press correct key during timing window
→ jump / land / retry
→ reach checkpoint
→ complete course
→ show shared summary
→ save progress fail-soft
````

Shape Shifter is not a combat game, casino game, store/shop game, or public competition game.

---

## 2. Current Active Asset Package

```text
/assets/skills/shape-shifter/background.png

/assets/skills/shape-shifter/sprite-sheet-shapes.png
/assets/skills/shape-shifter/sprite-sheet-obstacles.png
/assets/skills/shape-shifter/sprite-sheet-key-prompts.png
/assets/skills/shape-shifter/sprite-sheet-effects.png

/assets/skills/shape-shifter/ui-state-sheet.png
/assets/skills/shape-shifter/ui-state-sheet-keyboard-timing.png
/assets/skills/shape-shifter/ui-state-sheet-progress-summary.png

/assets/skills/shape-shifter/interaction-state-diagram.png
/assets/skills/shape-shifter/interaction-state-diagram-keyboard-timing.png
/assets/skills/shape-shifter/interaction-state-diagram-progress-summary.png

/assets/skills/shape-shifter/asset-manifest.md
```

Planned documentation files:

```text
/assets/skills/shape-shifter/animation-notes.md
/assets/skills/shape-shifter/sound-notes.md
/assets/skills/shape-shifter/reference/README.md
/docs/skills-games/refinement-prompts/shape-shifter-refinement-prompt.md
```

---

## 3. Asset Roles

### 3.1 Background

```text
/assets/skills/shape-shifter/background.png
```

Purpose:

```text
side-scrolling futuristic educational obstacle-course environment
```

Supports:

```text
left-to-right runner lane
fixed obstacle placement
platforms
stairs
checkpoint gates
safe landing areas
Keyboard Coach lower region
Shared Game Shell top area
dynamic obstacle timing overlays
dynamic key prompts
shape movement
```

Must not include:

```text
baked-in UI
fixed keyboard letters
fixed obstacle prompts
readable course labels
full keyboard panel
coins
gems
cash
store/shop
leaderboard
combat
enemies
harsh failure visuals
```

---

### 3.2 Playable Shape Sprite Sheet

```text
/assets/skills/shape-shifter/sprite-sheet-shapes.png
```

Purpose:

```text
playable geometric shape avatars and movement/physics identity
```

Contains:

```text
circle
octagon
hexagon
square
rectangle
rhombus
ready states
running/sliding states
jump states
falling states
landing states
checkpoint-safe states
retry states
selection states
reduced-motion states
high-contrast states
```

Shape movement profile:

```text
circle     = fastest / lowest friction
octagon    = fast / smooth handling
hexagon    = balanced-fast
square     = standard default
rectangle  = slower / stable
rhombus    = slowest / highest friction / easiest timing
```

Important rule:

```text
Shape-specific spin, tilt, wobble, squash, and motion trails are visual flavor only.
Jump success is not determined by which side of the shape lands.
```

Dynamic code must render:

```text
current key prompt
selected state
assist state
high contrast state
reduced motion behavior
```

---

### 3.3 Obstacle Sprite Sheet

```text
/assets/skills/shape-shifter/sprite-sheet-obstacles.png
```

Purpose:

```text
fixed course obstacles, platforms, stairs, checkpoint gates, and safe landing structures
```

Contains:

```text
low obstacle
medium obstacle
tall obstacle
platform blocks
floating platforms
stair-step sections
descending steps
checkpoint gates
course dividers
safe landing pads
fixed course markers
```

Obstacle design should feel:

```text
training-course
geometric
safe
readable
structured
kid-friendly
```

Must not feel:

```text
trap-like
weaponized
spiky/scary
combat-based
punishing
dangerous
```

Dynamic code must control:

```text
collision boxes
active obstacle status
timing outlines
key prompt content
course placement
checkpoint behavior
```

---

### 3.4 Key Prompt / Timing Assist Sprite Sheet

```text
/assets/skills/shape-shifter/sprite-sheet-key-prompts.png
```

Purpose:

```text
dynamic key prompt containers, active-obstacle indicators, timing windows, and Keyboard Coach handoff visuals
```

Contains:

```text
blank single-key prompt containers
preview prompt containers
active prompt containers
obstacle-face prompt windows
inside-shape prompt areas
home-row prompt states
multi-key chain prompt containers
timing assist outlines
active obstacle halos
jump-now cue rings
correct input feedback
early / late / wrong-key feedback
reduced-motion timing states
high-contrast timing states
```

Core rule:

```text
Only the immediately approaching obstacle is active.
Only the key tied to the active obstacle can trigger a jump.
Future obstacles are preview-only.
```

Timing assist states:

```text
preview       = soft blue / neutral
approaching   = warm gold / yellow
ready         = stronger preparation cue
jump-now      = lime green valid window
late / missed = soft purple retry cue
expired       = neutral / disabled
```

Dynamic code must render:

```text
actual key letters
home-row sequences
number-row prompts
symbol prompts
current active key
future preview key states
```

No fixed ASDF, JKL;, numbers, symbols, words, or answers should be baked into the asset.

---

### 3.5 Effects Sprite Sheet

```text
/assets/skills/shape-shifter/sprite-sheet-effects.png
```

Purpose:

```text
runner motion, jump, landing, retry, checkpoint, mastery, Healthy Play, reduced-motion, and high-contrast effects
```

Contains:

```text
momentum trails
speed streaks
jump launch effects
landing rings
successful clear glows
correct input sparkles
soft retry shimmers
checkpoint glows
save-point shimmers
combo/rhythm flow effects
home-row mastery effects
shape physics effects
Healthy Play cues
reduced-motion static effects
high-contrast effect states
```

Must avoid:

```text
coin bursts
gem rewards
jackpots
loot effects
explosions
death bursts
broken gates
shame effects
combat effects
```

---

## 4. UI-State Sheets

### 4.1 Main Gameplay UI State Sheet

```text
/assets/skills/shape-shifter/ui-state-sheet.png
```

Covers:

```text
ready / level start
running
active obstacle
jump-now
successful jump / landing
stair / multi-key chain
checkpoint reached
retry / checkpoint restart
pause
reduced motion / high contrast preview
```

Purpose:

```text
show primary in-game UI states and runner presentation
```

---

### 4.2 Keyboard Timing UI State Sheet

```text
/assets/skills/shape-shifter/ui-state-sheet-keyboard-timing.png
```

Covers:

```text
timing tutorial
preview obstacle
active obstacle
timing assist progression
jump-now state
early / late feedback
successful jump
stair / multi-key chain
home-row checkpoint timing
timing assist / accessibility
```

Purpose:

```text
show how active obstacle timing, Keyboard Coach, and timing assist should look
```

Key visual rule:

```text
The bottom Keyboard Coach is the only keyboard guidance surface.
Do not duplicate keyboard panels.
```

---

### 4.3 Progress & Summary UI State Sheet

```text
/assets/skills/shape-shifter/ui-state-sheet-progress-summary.png
```

Covers:

```text
staging / level select
shape selection
fixed course preview
checkpoint progress
typing mastery progress
round complete summary
retry / progress preserved
save success / sync later
Healthy Play reminder
assist / accessibility progress
```

Purpose:

```text
show progress, summary, save, replay, route return, and assist-state behavior
```

Must preserve:

```text
shared XP / Round Summary System
fail-soft save behavior
private assist settings
Healthy Play as supportive, not punitive
```

---

## 5. Interaction-State Diagrams

### 5.1 Main Runner Interaction State Diagram

```text
/assets/skills/shape-shifter/interaction-state-diagram.png
```

Owns:

```text
route entry
Shared Game Shell load
staging
level selection
shape selection
fixed course loading
runner loop
movement states
obstacle approach handoff
jump
landing
collision / missed obstacle
checkpoint reached
pause / resume
retry from checkpoint
level complete
cleanup / route exit
```

Important:

```text
Main Runner detects physical obstacle order.
Keyboard Timing System owns active obstacle timing and valid input windows.
```

---

### 5.2 Keyboard Timing Interaction State Diagram

```text
/assets/skills/shape-shifter/interaction-state-diagram-keyboard-timing.png
```

Owns:

```text
keyboard timing initialization
active obstacle selection
timing state progression
timing assist visual cues
Keyboard Coach handoff
input validation
wrong-key branch
early input branch
late input branch
missed input branch
valid jump handoff
stair / multi-key timing
checkpoint timing support
retry reset
pause / resume timing freeze
timing stats
cleanup
```

Core rule:

```text
Correct key + correct timing are both required.
```

---

### 5.3 Progress & Summary Interaction State Diagram

```text
/assets/skills/shape-shifter/interaction-state-diagram-progress-summary.png
```

Owns:

```text
progress system initialization
staging / level selection progress
shape selection persistence
fixed course progress
checkpoint persistence
retry / progress preserved
typing mastery stats
level complete result assembly
shared round summary
Supabase save success
Supabase sync-later fail-soft flow
Healthy Play reminder
assist / accessibility progress
replay / return flow
cleanup / route exit
```

Save behavior:

```text
save success → show Progress saved
save failure/offline → show Progress will sync when available
summary remains visible
Play Again remains available
Return to Gaming remains available
raw backend errors are hidden from students
```

---

## 6. System Ownership Boundaries

### Main Runner / Level Engine owns

```text
route entry
course start
shape movement
speed/friction application
runner loop
physical obstacle order
jump arc execution
landing/collision checks
checkpoint trigger detection
pause/resume runner state
level complete event
route cleanup
```

### Keyboard Timing System owns

```text
active obstacle input window
required key validation
timing state progression
early / late / wrong-key branches
timing assist state
Keyboard Coach target handoff
multi-key chain timing
timing stats
input state reset
```

### Progress / Summary System owns

```text
level progress percent
course progress records
checkpoint persistence
selected shape preference
typing mastery stats
round result assembly
shared summary handoff
Supabase save
sync-later behavior
Healthy Play reminder
assist usage tracking
replay / return state
```

### Shared Game Shell owns

```text
top bar
pause modal shell
Back to Gaming
sound toggle if available
Assist entry point
shared layout framing
```

### Keyboard Coach owns

```text
bottom keyboard guidance surface
highlighted current key
home-row guidance
finger guidance if available
keyboard visibility mode
```

### XP / Round Summary System owns

```text
round summary display
XP earned display
accuracy display
progress/level display
Play Again / Return to Gaming buttons where shared
```

### Supabase Progress Layer owns

```text
progress save
safe upsert
sync-later status
fail-soft save behavior
```

---

## 7. Dynamic Content Rules

The following should be rendered dynamically by code:

```text
keyboard letters
home-row sequences
word-flow strings
number-row prompts
symbol prompts
active obstacle key
future obstacle preview keys
course titles
course progress percentages
checkpoint names
checkpoint counts
XP values
accuracy values
typing stats
save status
assist settings
Healthy Play messages
summary values
```

Static art may include:

```text
blank prompt containers
blank key chips
blank course cards
blank progress bars
blank shape cards
blank checkpoint gates
blank platform structures
blank summary cards
blank assist panels
abstract keyboard placeholders
```

Do not bake fixed ASDF, JKL;, specific numbers, specific words, or final answers into the artwork.

---

## 8. Shape Profiles

Recommended data model:

```ts
type ShapeShifterShapeId =
  | "circle"
  | "octagon"
  | "hexagon"
  | "square"
  | "rectangle"
  | "rhombus";

type ShapeMovementProfile = {
  id: ShapeShifterShapeId;
  displayName: string;
  speedMultiplier: number;
  frictionLevel: "low" | "medium-low" | "medium" | "medium-high" | "high";
  timingForgiveness: "tight" | "standard" | "wide";
  jumpArcModifier: "fast" | "balanced" | "stable" | "heavy";
  recommendedFor?: "challenge" | "standard" | "practice" | "assist";
};
```

Suggested profiles:

```ts
const shapeMovementProfiles = {
  circle: {
    id: "circle",
    displayName: "Circle",
    speedMultiplier: 2.0,
    frictionLevel: "low",
    timingForgiveness: "tight",
    jumpArcModifier: "fast",
    recommendedFor: "challenge"
  },
  octagon: {
    id: "octagon",
    displayName: "Octagon",
    speedMultiplier: 1.4,
    frictionLevel: "medium-low",
    timingForgiveness: "standard",
    jumpArcModifier: "fast",
    recommendedFor: "challenge"
  },
  hexagon: {
    id: "hexagon",
    displayName: "Hexagon",
    speedMultiplier: 1.2,
    frictionLevel: "medium",
    timingForgiveness: "standard",
    jumpArcModifier: "balanced",
    recommendedFor: "standard"
  },
  square: {
    id: "square",
    displayName: "Square",
    speedMultiplier: 1.0,
    frictionLevel: "medium",
    timingForgiveness: "standard",
    jumpArcModifier: "balanced",
    recommendedFor: "standard"
  },
  rectangle: {
    id: "rectangle",
    displayName: "Rectangle",
    speedMultiplier: 0.7,
    frictionLevel: "medium-high",
    timingForgiveness: "wide",
    jumpArcModifier: "stable",
    recommendedFor: "practice"
  },
  rhombus: {
    id: "rhombus",
    displayName: "Rhombus",
    speedMultiplier: 0.25,
    frictionLevel: "high",
    timingForgiveness: "wide",
    jumpArcModifier: "heavy",
    recommendedFor: "assist"
  }
};
```

These values are implementation guidance and can be tuned during testing.

---

## 9. Course Structure

Recommended course examples:

```text
Home Row Foundations
Building Flow
Rhythm Runner
Word Flow
Numbers / Symbols
```

Recommended data model:

```ts
type ShapeShifterCourse = {
  course_id: string;
  course_title: string;
  grade_range: string;
  obstacle_layout_id: string;
  key_sequence_map_id: string;
  checkpoints: ShapeShifterCheckpoint[];
  mastery_segments: ShapeShifterMasterySegment[];
  progress_percent?: number;
  current_checkpoint_id?: string;
};
```

Course layout rule:

```text
Obstacle placement remains fixed across retries.
Key sequence order remains consistent within the current course/checkpoint.
Retries restore from level start or current checkpoint.
```

---

## 10. Active Obstacle Rule

At any moment:

```text
one obstacle is active
the active obstacle is the nearest valid upcoming obstacle
the active obstacle owns the required key
the active obstacle owns the valid timing window
the active obstacle drives Keyboard Coach target key
future obstacles are preview-only
old obstacles are expired
```

Input rule:

```text
correct key + valid timing window = jump signal
correct key + wrong timing = no valid jump
wrong key = no jump
future key pressed early = ignored or soft feedback
```

---

## 11. Timing Assist Rule

Timing assist can show:

```text
preview
approaching
ready
jump-now
late
expired
```

Recommended color logic:

```text
preview       = blue / neutral
approaching   = cyan or warm gold
ready         = yellow
jump-now      = lime green
late          = orange or soft purple
expired       = gray / neutral
```

Assist behavior:

```text
enabled by default for onboarding / first home-row checkpoint
can reduce or fade after mastery
can be turned on/off through Assist settings
Reduced Motion uses static state borders
High Contrast uses outlines, patterns, and icons, not color alone
```

Do not make timing assist feel like a danger warning, combat targeting, or punishment system.

---

## 12. Progress & Stats

Recommended session stats:

```ts
type ShapeShifterSessionStats = {
  course_id: string;
  selected_shape: ShapeShifterShapeId;
  course_progress_percent: number;
  current_checkpoint_id?: string;

  total_correct_keys: number;
  total_incorrect_keys: number;
  total_key_attempts: number;
  accuracy_percent: number;

  valid_jump_count: number;
  early_input_count: number;
  late_input_count: number;
  wrong_key_count: number;
  missed_obstacle_count: number;

  obstacles_cleared: number;
  checkpoints_reached: number;
  checkpoint_retries: number;
  best_streak: number;
  rhythm_flow_score?: number;

  keyboard_coach_uses: number;
  timing_assist_used: boolean;
  reduced_motion_used: boolean;
  high_contrast_used: boolean;
  practice_without_timer_used: boolean;
};
```

Recommended mastery groups:

```ts
type ShapeShifterMasteryStats = {
  home_row_progress: number;
  left_hand_home_row_progress: number;
  right_hand_home_row_progress: number;
  cross_hand_transition_progress: number;
  number_row_progress: number;
  symbol_key_progress: number;
  word_flow_progress: number;
};
```

Recommended round result:

```ts
type ShapeShifterRoundResult = {
  game_key: "shape_shifter";
  course_id: string;
  grade_level?: string;
  selected_shape: ShapeShifterShapeId;
  xp_earned: number;
  accuracy_percent: number;
  total_correct_keys: number;
  total_incorrect_keys: number;
  total_attempts: number;
  best_streak: number;
  obstacles_cleared: number;
  checkpoints_reached: number;
  course_progress_percent: number;
  mastery_segment_progress?: Record<string, number>;
  game_specific_stats: ShapeShifterSessionStats;
};
```

---

## 13. Save Behavior

Save success:

```text
Progress saved.
```

Sync-later / fail-soft:

```text
Progress will sync when available.
Your results are safe for now.
You can keep playing.
```

Do not show:

```text
database error
raw backend error
save failed panic
progress lost
critical failure
```

If save fails:

```text
keep summary visible
keep Play Again available
keep Return to Gaming available
preserve local round result if possible
queue or preserve sync data if existing system supports it
```

---

## 14. Healthy Play

Healthy Play should support:

```text
session duration threshold
attempt intensity threshold
rest at checkpoint
save and pause
take a break
keep playing if policy allows
calm session reminder
```

Tone:

```text
supportive
calm
non-judgmental
confidence-building
```

Avoid:

```text
alarm styling
danger language
punishment framing
shame language
```

---

## 15. Assist / Accessibility

Assist settings may include:

```text
Timing Assist
Reduced Motion
High Contrast
Keyboard Coach Always Visible
Practice Without Timer
Larger Prompts
Slower Timing Window
Visual Support
Sound
```

Rules:

```text
Assist is private.
Assist is supportive.
No Easy Mode label.
No penalty label.
No reduced XP unless existing product policy explicitly requires it.
```

Reduced Motion should:

```text
reduce trails
reduce pulsing
reduce spin/tumble
use static borders
use static state changes
preserve gameplay clarity
```

High Contrast should:

```text
increase outlines
increase separation
use icons/patterns
not rely on color alone
preserve timing clarity
```

---

## 16. Guardrails

Shape Shifter must not include:

```text
coins
gems
cash icons
wallet
store
shop
loot chest
public leaderboard
ranking
chat
combat UI
weapons
enemies
danger signs
harsh red failure UI
explosions
fire
scary voids
rage-game intensity
Game Over framing
You Lost framing
Mission Failed framing
shame-based feedback
XP deduction for retry
direct clone framing of Geometry Dash
fixed key letters baked into art
fixed ASDF or JKL; text baked into art
raw backend errors shown to students
Easy Mode labels
penalty labels
save-failure panic states
```

---

## 17. Acceptance Criteria

Shape Shifter asset package is acceptable when:

```text
background supports side-scrolling fixed-course runner gameplay
shape sheet clearly defines playable shape profiles
obstacle sheet supports safe fixed course construction
key prompt sheet supports active obstacle timing and dynamic keys
effects sheet supports motion, success, retry, checkpoints, Healthy Play, and accessibility
main UI state sheet explains gameplay states
keyboard timing UI state sheet explains active obstacle timing
progress summary UI state sheet explains staging, save, summary, Healthy Play, and assist
main runner diagram defines lifecycle and runner state machine
keyboard timing diagram defines active obstacle and timing validation
progress summary diagram defines progress, checkpoint, summary, save, and replay flows
shared system ownership is respected
no duplicate top bar, assist panel, Keyboard Coach, round summary, auth, profile, or progress systems are created
all key letters and educational content are dynamic
save behavior is fail-soft
retry is supportive
progress is skill mastery, not currency
```

---

## 18. Final Direction

Shape Shifter should feel like:

```text
a futuristic educational fixed-course keyboard mastery runner
```

It should teach:

```text
timing
keyboard fluency
home-row transitions
rhythm
visual focus
checkpoint mastery
typing confidence
```

It should not feel like:

```text
a rage platformer
a combat runner
a casino reward loop
a store/shop economy
a public competition
a direct clone of any existing commercial runner
```

```
```
