````markdown
# Shape Shifter Reference README

**Game:** Shape Shifter  
**Module:** Sage Quest Kids – Skills  
**Folder:** `/assets/skills/shape-shifter/reference/`  
**Purpose:** Provide implementation reference notes for the Shape Shifter fixed-course keyboard-runner game.

---

## 1. Game Identity

Shape Shifter is a K–5 educational keyboard-runner game focused on:

```text
keyboard timing
home-row fluency
typing rhythm
reaction timing
obstacle navigation
checkpoint mastery
fixed-course learning
typing confidence
````

A selected geometric shape moves left to right through a fixed obstacle course. The student presses the correct keyboard key at the correct time to jump, land, climb stair sequences, and progress through checkpoints.

Shape Shifter should feel like:

```text
a futuristic educational fixed-course keyboard mastery runner
```

Shape Shifter should not feel like:

```text
a rage platformer
a combat runner
a casino reward loop
a store/shop economy
a public competition
a direct clone of any existing commercial runner
```

---

## 2. Primary Asset Package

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
/assets/skills/shape-shifter/animation-notes.md
/assets/skills/shape-shifter/sound-notes.md
/assets/skills/shape-shifter/reference/README.md
```

---

## 3. Source of Truth Priority

When implementation details conflict, use this priority order:

```text
1. Existing app architecture and shared systems
2. Initial build prompt / game requirements
3. Refinement prompt
4. Asset manifest
5. Interaction-state diagrams
6. UI-state sheets
7. Animation notes
8. Sound notes
9. Sprite sheets and background art
```

Visual assets are implementation aids. They should not override the existing app architecture.

---

## 4. Core Gameplay Loop

```text
student enters /gaming/shape-shifter
→ Shared Game Shell loads
→ profile/progress/grade/assist settings load
→ student selects fixed course
→ student selects shape
→ course layout loads from fixed obstacle map
→ runner starts
→ nearest obstacle becomes active
→ active obstacle sends target key to Keyboard Coach
→ student presses correct key during valid timing window
→ shape jumps / lands / continues
→ checkpoint reached
→ progress preserved
→ course completed or retried
→ shared round summary appears
→ Supabase save attempts fail-soft
```

---

## 5. System Ownership

### Main Runner / Level Engine owns

```text
route entry
course setup
shape movement
speed and friction profile
runner loop
physical obstacle order
jump execution
landing checks
collision / missed landing checks
checkpoint triggers
pause / resume runner state
level complete event
route cleanup
```

### Keyboard Timing System owns

```text
active obstacle selection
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

The keyboard timing diagram defines the active obstacle timing window, jump cue logic, assist states, key validation, retry reset, and progress logging handoff. 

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

The progress-summary diagram defines staging progress, shape persistence, checkpoint persistence, retry preservation, shared summary, Supabase save/sync-later behavior, Healthy Play, assist settings, replay, and cleanup. 

### Shared Game Shell owns

```text
top bar
Back to Gaming
pause shell
sound toggle if available
assist entry point
shared layout framing
```

### Keyboard Coach owns

```text
bottom keyboard guidance surface
target key highlight
home-row guidance
finger guidance if available
keyboard visibility mode
```

---

## 6. Active Obstacle Rule

At any moment:

```text
one obstacle is active
the active obstacle is the nearest valid upcoming obstacle
the active obstacle owns the required key
the active obstacle owns the valid timing window
the active obstacle drives the Keyboard Coach target key
future obstacles are preview-only
old obstacles are expired
```

Input logic:

```text
correct key + valid timing window = valid jump signal
correct key + wrong timing = no valid jump
wrong key = no jump
future key pressed early = ignored or soft feedback
```

This rule is central to Shape Shifter.

---

## 7. Timing Assist Rule

Timing Assist may show the active obstacle moving through these states:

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
High Contrast uses outlines, patterns, and icons
```

Timing Assist should not feel like danger, combat targeting, or punishment.

---

## 8. Shape Profiles

Recommended shape behavior:

```text
circle     = fastest / lowest friction / tightest timing
octagon    = fast / smooth handling
hexagon    = balanced-fast
square     = standard default
rectangle  = slower / stable / wider timing
rhombus    = slowest / highest friction / easiest timing
```

Implementation guidance:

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

Important:

```text
Shape spin, tilt, squash, tumble, or glow is visual flavor only.
Jump success is not based on which side the shape lands on.
```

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

Recommended course object:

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

Course rules:

```text
obstacle placement remains fixed across retries
key sequence order remains consistent within the current course/checkpoint
retries restore from level start or current checkpoint
fixed course learning supports mastery through repetition
```

---

## 10. Checkpoint Behavior

Checkpoint event flow:

```text
checkpoint reached
→ validate checkpoint id
→ save local checkpoint state
→ update level progress percent
→ update checkpoint list
→ update mastery segment status if applicable
→ continue runner or show checkpoint confirmation
```

Checkpoint types:

```text
level_start
home_row_checkpoint
stair_chain_checkpoint
word_flow_checkpoint
number_symbol_checkpoint
finish_checkpoint
```

Checkpoint record may include:

```ts
type ShapeShifterCheckpointRecord = {
  checkpoint_id: string;
  checkpoint_type:
    | "level_start"
    | "home_row_checkpoint"
    | "stair_chain_checkpoint"
    | "word_flow_checkpoint"
    | "number_symbol_checkpoint"
    | "finish_checkpoint";
  course_id: string;
  progress_percent: number;
  segment_id?: string;
  timestamp?: string;
  shape_used?: ShapeShifterShapeId;
  assist_settings_snapshot?: Record<string, unknown>;
};
```

Checkpoints should reduce frustration and preserve progress.

---

## 11. Retry Behavior

On missed obstacle or collision:

```text
stop runner safely
trigger gentle retry feedback
preserve fixed course layout
preserve selected course
preserve selected shape
preserve current checkpoint if available
preserve key sequence map
clear temporary timing state
restart from checkpoint or level start
```

Do not use:

```text
Game Over
You Lost
Mission Failed
death burst
explosion
XP deduction
shame feedback
randomized course reset
```

Retry is a recovery loop, not a punishment loop.

---

## 12. Session Stats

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

Recommended mastery stats:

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

## 13. Supabase Save Behavior

Use existing Supabase progress helpers where available.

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

If save fails:

```text
keep summary visible
keep Play Again available
keep Return to Gaming available
preserve local round result if possible
queue or preserve sync data if existing system supports it
do not show raw backend error
```

Potential saved fields:

```text
user_id
game_key: shape_shifter
course_id
selected_shape
grade_level
xp_total
level
best_score
total_sessions
total_correct_keys
total_incorrect_keys
accuracy_percent
best_streak
current_course_id
current_checkpoint_id
course_progress_percent
checkpoint_progress
mastery_stats
game_specific_stats
updated_at
```

---

## 14. Healthy Play

Healthy Play may use:

```text
session duration threshold
attempt intensity threshold
rest at checkpoint
save and pause
take a break
keep playing if product policy allows
calm session reminder
```

Tone:

```text
calm
supportive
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

## 16. Dynamic Content Rules

Render dynamically in code:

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

## 17. Implementation Notes

Preferred route:

```text
/gaming/shape-shifter
```

Recommended components:

```text
ShapeShifterGame
ShapeShifterStaging
ShapeSelector
CourseSelector
ShapeRunnerScene
FixedCourseRenderer
ShapeAvatar
ObstacleRenderer
ActiveObstaclePrompt
TimingAssistLayer
ShapeShifterKeyboardTiming
StairChainPrompt
CheckpointGate
ShapeShifterStatsTracker
ShapeShifterSummaryAdapter
HealthyPlayPrompt
```

Recommended hooks/utilities:

```text
useShapeShifterCourse
useShapeMovementProfile
useShapeRunnerLoop
useActiveObstacle
useKeyboardTimingWindow
useShapeShifterStats
useShapeShifterProgress
useShapeShifterSave
useShapeShifterAssist
```

Only create these if they fit the existing codebase. Prefer reusing shared app systems.

---

## 18. Testing Checklist

### Route / Setup

* [ ] `/gaming/shape-shifter` loads.
* [ ] Shared Game Shell is used.
* [ ] No duplicate top bar appears.
* [ ] Existing profile/progress helpers are reused where available.
* [ ] Existing assist settings are respected where available.

### Course / Shape

* [ ] Student can select a fixed course.
* [ ] Student can select a shape.
* [ ] Shape selection affects speed/friction/timing feel.
* [ ] Slower shapes feel strategic, not punitive.
* [ ] Course layout remains fixed after retry.

### Active Obstacle / Timing

* [ ] Only the nearest obstacle becomes active.
* [ ] Future obstacles are preview-only.
* [ ] Active obstacle owns the current key.
* [ ] Keyboard Coach highlights the current target key.
* [ ] Correct key plus valid timing triggers jump.
* [ ] Correct key too early does not trigger jump.
* [ ] Correct key too late does not trigger jump.
* [ ] Wrong key does not trigger jump.
* [ ] Timing Assist is optional / assist-controlled.

### Runner

* [ ] Shape moves left to right.
* [ ] Jump arc is readable.
* [ ] Landing is readable.
* [ ] Stair/multi-key chain activates one step at a time.
* [ ] Collision/miss triggers gentle retry.
* [ ] Pause preserves runner/timing state.
* [ ] Resume continues from same point.

### Checkpoint / Progress

* [ ] Checkpoints save locally during the run.
* [ ] Retry can restore from checkpoint.
* [ ] Progress percent updates.
* [ ] Typing mastery stats update.
* [ ] Round result is assembled at completion.
* [ ] Shared round summary appears.

### Save

* [ ] Supabase save is attempted with existing helpers.
* [ ] Save success shows calm confirmation.
* [ ] Save failure shows sync-later copy.
* [ ] Raw backend errors are hidden.
* [ ] Summary remains visible after save failure.
* [ ] Play Again remains available.
* [ ] Return to Gaming remains available.

### Accessibility

* [ ] Reduced Motion reduces trails, pulses, and spin.
* [ ] High Contrast increases clarity.
* [ ] Keyboard Coach can remain visible.
* [ ] Timing Assist can be enabled.
* [ ] Practice Without Timer is respected if implemented.
* [ ] Sound toggle is respected.
* [ ] No critical information is audio-only.

---

## 19. Guardrails

Do not add:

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

## 20. Final Direction

Shape Shifter should support the feeling of:

```text
“I am learning the keyboard through rhythm, timing, and repeated mastery.”
```

The student should feel:

```text
focused
supported
challenged but safe
motivated to retry
proud of progress
confident with keys
```

The final implementation should prioritize:

```text
clarity
timing fairness
checkpoint support
keyboard confidence
shared-system integration
accessibility
progress preservation
```

```
```
