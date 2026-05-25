


---

Absolutely — final documentation file for Shape Shifter:

/docs/skills-games/refinement-prompts/shape-shifter-refinement-prompt.md

The attached initial build prompt defines Shape Shifter as a K–5 physics-inspired educational keyboard runner focused on keyboard fluency, home-row mastery, typing rhythm, reaction timing, fixed obstacle courses, shape-based speed/friction, checkpoints, Keyboard Coach integration, Healthy Play, accessibility, XP/progression, and Supabase save behavior.

# Shape Shifter Refinement Prompt

**File:** `/docs/skills-games/refinement-prompts/shape-shifter-refinement-prompt.md`  
**Game:** Shape Shifter  
**Module:** Sage Quest Kids – Skills  
**Prompt Type:** Codex refinement prompt  
**Purpose:** Refine or complete the Shape Shifter game using the existing Sage Quest Kids codebase, shared systems, prepared visual assets, fixed-course runner logic, keyboard timing system, shape physics profiles, checkpoints, accessibility controls, Healthy Play, XP/progression, and Supabase save behavior.

---

## Codex Prompt

You are working inside the existing Sage Quest Kids application.

Goal:

Refine or complete the **Shape Shifter** Skills Module game.

Shape Shifter is a K–5 educational **keyboard runner (where the correct active key triggers an immediate jump attempt), rhythm, obstacle-navigation, reaction timing, home-row mastery, finger-transition, and typing fluency runner**.

The game separates input permission from timing quality:

Input permission:
- only the nearest active obstacle owns the current required key
- pressing the correct active key triggers a jump attempt immediately
- pressing the wrong key does not trigger a jump
- pressing a future obstacle key does not trigger that future obstacle early

Timing quality:
- early jump may land short and collide
- ideal jump clears the obstacle
- late jump may clip the obstacle or fail to clear
- missed input causes the shape to run into the obstacle

Timing Assist:
- shows the best timing moment
- does not control whether the jump can happen
- can be turned on/off without changing the core jump rule

Crash / retry:
- failed clearance triggers a full geometric squash/flatten collision
- shape phases into harmless geometric shimmer/particles
- screen transitions back to the previous checkpoint
- shape reforms at checkpoint
- runner resumes automatically without requiring another key press

A selected geometric shape moves from left to right through a fixed obstacle course. Students press the correct keyboard key for the current active obstacle to make the shape jump immediately over obstacles, land on platforms, climb stair sequences, reach checkpoints, and build typing confidence. Good timing helps the shape clear the obstacle; poor timing may cause the shape to jump too early, jump too late, land short, clip the obstacle, or collide and retry from the last checkpoint.

The game should combine:

```text
fixed obstacle course
+ shape-based speed/friction
+ active obstacle timing windows
+ Keyboard Coach guidance
+ checkpoint mastery

The game should feel like:

a futuristic educational fixed-course keyboard mastery runner
a rhythm-based typing confidence course
a skill-building obstacle path
a supportive checkpoint-based keyboard trainer

It should not feel like:

a rage platformer
a combat runner
a casino reward loop
a store/shop economy
a public competition
a direct clone of any existing commercial runner
Important Original Direction

Preserve the original build prompt intent:

/gaming/shape-shifter route
Gaming Hub integration
K–5 educational keyboard runner
recommended grades 2–5
keyboard fluency
home-row mastery
typing rhythm
reaction timing
finger transitions
typing endurance
keyboard confidence
muscle memory
shape-based movement physics
fixed replayable obstacle courses
Keyboard Coach overlay integration
Healthy Play integration
accessibility settings
XP/progression
Supabase save behavior

Important original guardrail:

Shape Shifter is inspired by rhythm-based movement and obstacle-runner concepts, but it must be completely original.

Do not:

reference Geometry Dash branding
imitate Geometry Dash visuals/audio/UI
copy exact level design patterns
recreate copyrighted gameplay feel
use identical movement pacing/music style
reference, imitate, or recreate Geometry Dash branding, visuals, UI, audio, movement pacing, level design patterns, music style, or copyrighted gameplay feel.

Instead create:

a physics-inspired educational keyboard runner
Primary Route

Create, complete, or refine:

/gaming/shape-shifter

The game should be reachable from the existing Gaming Hub.

Gaming Hub Integration

Add or verify the Shape Shifter card in the Gaming Hub.

Game card:

Title: Shape Shifter
Description: Shift across obstacle paths using keyboard mastery, rhythm, and shape-based movement physics.
Skills: Typing fluency, keyboard mastery, reaction timing, finger transitions
Recommended grades: 2–5

Do not create a separate hub or route system.

Architecture Rules

Do not rebuild the app.

Do not create:

new authentication system
new profile system
new progress backend
monetization
coins
gems
cash sounds
cash icons
store/shop systems
public leaderboards
chat/messaging
ads
external child-facing links

Use existing shared systems wherever available:

Shared Game Shell
Gaming Hub
grade selector
existing user profile
existing Supabase helpers
existing XP/progression helpers
existing achievement helper
Accessibility / Assist Controls
Keyboard Coach overlay
Healthy Play system
XP / Round Summary System
Supabase Progress Layer
existing shared game components
existing styling/design system
Primary Asset References

Use these implementation-support assets:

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

These assets are planning/reference materials.

Do not force exact pixel-perfect recreation if the current project architecture does not support it.

Use written documentation as the stronger source of truth when visual assets conflict with implementation constraints.

Existing Original Prompt Reference

The original build prompt established these core requirements:

/docs/skills-games/initial-build-prompts/ShapeShifter.md

If this exact file path does not exist, use the available original Shape Shifter prompt content in the repo or current planning docs.

Preserve the original intent:

K–5 educational keyboard runner
/gaming/shape-shifter route
Gaming Hub integration
existing grade selector
existing XP/progression system
existing user profile
existing Supabase helper functions
existing accessibility settings
shared game components
Keyboard Coach overlay integration
Healthy Play system integration
shape-based speed/friction/momentum
fixed obstacle placement
home-row mastery
typing rhythm
finger transitions
reaction timing
checkpoints
progress summary
Supabase save
no monetization
no coins/gems/cash/shop/store
no public leaderboard
no chat
Current Source-of-Truth Methodology

Three-System Methodology

Shape Shifter has three major systems:

1. Main Runner / Level Engine
2. Keyboard Timing / Active Obstacle System
3. Progress / Checkpoint / Summary / Save System
1. Main Runner / Level Engine

Owns:

route entry
course start
shape movement
selected shape speed/friction
runner loop
physical obstacle order
fixed course layout
jump arc execution
landing checks
collision / missed landing checks
checkpoint trigger detection
pause / resume runner state
level complete event
route cleanup

The Main Runner detects the physical nearest obstacle and hands that information to the Keyboard Timing System.

2. Keyboard Timing / Active Obstacle System

Owns:

active obstacle selection
active obstacle timing window
required key validation
correct key + timing validation
early / late / wrong-key branches
timing assist visual state
Keyboard Coach target handoff
multi-key chain timing
home-row sequence timing
timing stats
input state reset

Core rule:

Only the immediately approaching obstacle is active.
Only the key tied to the active obstacle can trigger a jump.
Future obstacles are preview-only.
Correct active key triggers a jump attempt.
3. Progress / Checkpoint / Summary / Save System

Owns:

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
cleanup after summary
Core Gameplay Loop

Implement or refine this loop:

Student enters /gaming/shape-shifter
→ Shared Game Shell loads
→ profile/progress/grade/assist settings load
→ student selects fixed course
→ student selects shape
→ fixed obstacle layout loads
→ key sequence map loads
→ course starts from beginning or saved checkpoint
→ selected shape moves left to right
→ nearest obstacle becomes active
→ active obstacle sends target key to Keyboard Coach
→ student presses correct key during valid timing window
→ shape jumps / lands / continues
→ checkpoint reached
→ progress preserved
→ course completed or retried
→ shared round summary appears
→ Supabase save attempts fail-soft
Gameplay Differentiator: Fixed Courses

Obstacle placement must not randomize.

This is central to the educational design.

Game Concept

Students guide a geometric shape through a fixed obstacle course using keyboard mastery.

The player must:

press specific keyboard keys
trigger jumps
navigate platforms
climb obstacle sequences
maintain typing rhythm
master home-row transitions
build keyboard confidence

Keyboard input is educationally meaningful.

Students train:

typing
finger placement
home-row transitions
reaction timing
rhythm fluency
keyboard confidence
muscle memory
typing endurance
Important Gameplay Differentiator

Obstacle placement does not randomize.

Fixed courses support:

pattern learning
repetition
home-row muscle memory
measurable improvement
checkpoint mastery
replayable skill building

Rules:

Course layout remains fixed across retries.
Key sequence order remains consistent within the current course/checkpoint.
Retries restore from level start or current checkpoint.
Student learns through repeated attempts and mastery.
Shape System

Shape choice affects movement feel, speed, friction, timing forgiveness, and learning strategy.

Screen Layout

Use the existing Shared Game Shell pattern where possible.

Top Bar

Should come from Shared Game Shell if available.

Include or support:

Back to Gaming
Shape Shifter title
Grade level
XP earned this run
Accuracy
Current streak
Checkpoint progress
Sound toggle
Assist
Pause

Do not create duplicate top bars.

Main Gameplay Area

Shape Shifter owns this area.

Include:

shape movement path
fixed obstacles
platforms
stairs
checkpoint gates
active obstacle state
Keyboard prompts near/inside shape or obstacle
visual rhythm effects
timing assist overlay if enabled
Keyboard Coach Integration Area

Use shared Keyboard Coach overlay if available.

Include or support:

bottom Keyboard Coach guidance
current target key
finger guidance if available
home-row visualization
transition guidance
show/hide support
reduced motion compatibility
high contrast compatibility

The bottom Keyboard Coach is the only keyboard guidance surface.

Do not create duplicate keyboard panels.

Progress Panel

Include or support:

current level progress %
typing accuracy
correct key streak
current speed/friction
checkpoint progress
selected shape
End-of-Round Summary

Use shared XP / Round Summary System if available.

Include or support:

XP earned
accuracy
checkpoints reached
typing mastery
best streak
level completion %
Play Again
Return to Gaming
progress saved / sync-later status

Do not create duplicate round summary systems if a shared one exists.

Shape System

Shapes affect movement speed and handling.


Recommended shape profiles:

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

Suggested implementation values:

const shapeMovementProfiles: Record<ShapeShifterShapeId, ShapeMovementProfile> = {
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

These values are implementation guidance and can be tuned during testing.

Important:

Shape spin, tilt, squash, tumble, or glow is visual flavor only.
Jump success is not based on which side the shape lands on.
Slower shapes should feel strategic, supportive, or practice-friendly — not weak or bad.
No paid unlock framing.
No currency.
No store/shop behavior.
Course Structure
Do not make side-rotation a required gameplay rule.

Course System

Recommended courses:

Home Row Foundations
Building Flow
Rhythm Runner
Word Flow
Numbers / Symbols

Recommended course data model:

type ShapeShifterCheckpointType =
  | "level_start"
  | "home_row_checkpoint"
  | "stair_chain_checkpoint"
  | "word_flow_checkpoint"
  | "number_symbol_checkpoint"
  | "finish_checkpoint";

type ShapeShifterCheckpoint = {
  checkpoint_id: string;
  checkpoint_type: ShapeShifterCheckpointType;
  progress_percent: number;
  x_position?: number;
  segment_id?: string;
};

type ShapeShifterMasterySegment = {
  segment_id: string;
  segment_type:
    | "home_row"
    | "left_hand_home_row"
    | "right_hand_home_row"
    | "cross_hand_transition"
    | "number_row"
    | "symbol_keys"
    | "word_flow";
  start_checkpoint_id?: string;
  end_checkpoint_id?: string;
};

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


Level Examples
Level 1: Home Row Foundations

Focus:

single jumps
simple transitions
ASDF / JKL; familiarity
home-row confidence

Examples:

F → J
D → K
S → L
ASDF → JKL;
reverse patterns
Level 2: Building Flow

Focus:

larger sequences
word fragments
multi-step jumps
moderate pacing
Level 3: Numbers / Symbols

Focus:

number row
shift timing
symbol prompts
semicolon and slash practice where useful
Level 4+: Advanced Flow

Focus:

full words
coding symbols
grammar patterns
rhythm chains
longer sequences
advanced timing

Actual key prompts and strings should render dynamically in code.

Do not bake fixed ASDF, JKL;, number strings, symbols, or word answers into art.

Grade-Based Difficulty

Course rules:

fixed obstacle layout
fixed checkpoint positions
fixed key sequence map
course progress percent persists
checkpoint progress persists
retries preserve layout
course repetition supports mastery
Grade-Based Difficulty

Use grade context to choose pacing, key complexity, prompt density, and assist defaults.

2nd Grade

Use:

simple home-row keys
slow pacing
forgiving jumps
basic transitions
larger prompts
Keyboard Coach visible by default
Timing Assist enabled by default
few obstacles per segment
checkpoint support strong

Examples:

F
J
D
K
F → J
D → K


3rd Grade

Use:

larger sequences
moderate speed
word fragments
basic stair chains
Keyboard Coach visible or collapsible
Timing Assist available

Examples:

S → L
F → J → D
AS → DF
short word fragments

4th Grade

Use:

advanced transitions
number row integration
rhythm chaining
longer stair sequences
moderate challenge
Keyboard Coach optional/collapsible

Examples:

ASDF
JKL;
number row drills
short symbol transitions

5th Grade

Use:

coding symbols
long sequences
advanced timing
faster movement
word-flow sequences
number/symbol transitions
more precise transitions
Keyboard Coach optional/collapsible

Examples:

number row
Shift timing
slash
semicolon
coding symbols
full words
grammar patterns

Older-grade UI should feel polished and not babyish.

Younger-grade UI should remain supportive and readable.

Keyboard Input System

The shape jumps when:

the correct key is pressed
for the current active obstacle

Timing determines whether the jump successfully clears the obstacle.

Correct active key:
- triggers an immediate jump attempt
- may clear the obstacle if timed well
- may fail if pressed too early or too late

Wrong key:
- does not trigger a jump

Future obstacle key:
- does not trigger that future obstacle early
- may be ignored or receive soft feedback

Supported inputs may include:

home-row letters
ASDF
JKL;
finger transitions
number row
symbols
Shift timing where appropriate
word fragments
full words in later levels

Prompt display:

inside shape
above shape
on active obstacle
near active obstacle
in Keyboard Coach

Prompt rules:

appear early enough to react
remain readable
sync to movement timing
render dynamically by code
do not bake fixed letters into art

Difficulty should remain fair and educational.

Avoid impossible reaction windows.

Active Obstacle Rule

At any moment:

one obstacle is active
the active obstacle is the nearest valid upcoming obstacle
the active obstacle owns the required key
the active obstacle owns the current jump key and timing quality zone
the active obstacle drives the Keyboard Coach target key
future obstacles are preview-only
old obstacles are expired

Input logic:

- Only the nearest active obstacle owns the current required key.
- Pressing the correct key for the active obstacle triggers an immediate jump attempt.
- Pressing the correct key early may still jump, but the shape may land too soon and collide.
- Pressing the correct key late may still jump, but the shape may not clear the obstacle.
- Pressing the wrong key does not trigger a jump.
- Pressing a future obstacle key does not trigger that future obstacle early.
- Timing Assist does not control whether jumping is allowed; it only helps the student understand better timing.
- Jump success is determined by timing, jump arc, shape speed/friction, obstacle placement, and landing/collision checks.

This rule is critical.

Do not allow multiple visible obstacles to accept input simultaneously.

Do not allow any key to trigger a jump.

Timing State System

Recommended active obstacle timing states:

type ShapeShifterTimingState =
  | "preview"
  | "approaching"
  | "ready"
  | "ideal"
  | "late"
  | "expired";

State meaning:

preview     = obstacle visible but not yet owned by the active obstacle system
approaching = obstacle is becoming relevant and may soon become active
ready       = active obstacle key is visible and jump timing is approaching
ideal       = best timing zone for clearing the obstacle
late        = jump may still occur, but successful clearance is less likely
expired     = obstacle has passed; input ownership clears and collision/miss resolves if needed

Core rule:

Timing states guide jump quality, not jump permission.

Correct active key = immediate jump attempt.
Better timing = better chance to clear.
Poor timing = early jump, late jump, collision, missed landing, or retry.

Timing Assist

Timing Assist is a visual helper, not a rule change.

Timing Assist may show active obstacle timing quality:

preview
approaching
ready
ideal
late
expired

Recommended visual logic:

preview       = blue / neutral
approaching   = cyan or warm gold
ready         = yellow
ideal         = lime green best-clearance cue
late          = orange or soft purple
expired       = gray / neutral

Behavior:

- Timing Assist helps students see the best time to jump.
- Timing Assist does not decide whether the shape can jump.
- With Timing Assist on, students get clearer visual cues.
- With Timing Assist off, the same jump physics remains, but students rely on rhythm, memory, and feel.
- Reduced Motion uses static state borders.
- High Contrast uses outlines, patterns, and icons.

Timing Assist should not feel like danger, combat targeting, punishment, or rage-game pressure.

Timing Assist should not feel like:

danger warning
combat targeting
punishment
rage-game pressure
Keyboard Coach Integration

Use the shared Keyboard Coach overlay if available.

Requirements:

highlight active keys
show finger guidance
visualize transitions
reinforce home row
support hide/show
support reduced motion
support high contrast
support Keyboard Coach always visible

Key rule:

The bottom Keyboard Coach is the only keyboard guidance surface.
Do not create duplicate keyboard panels.

Keyboard Coach should receive target key updates from the Keyboard Timing System.

Input Validation

When student presses a key:

Student presses key
→ Check if active obstacle exists
→ Check if key matches active obstacle required key

If no active obstacle:
→ Ignore input or show soft feedback only

If wrong key:
→ No jump
→ Soft correction feedback
→ Keep runner moving

If correct key for active obstacle:
→ Send immediate jump attempt to Main Runner
→ Record timing quality at the moment of press
→ Apply selected shape jump profile
→ Resolve jump arc, landing, obstacle clearance, collision, or miss

Important:

Correct active key triggers a jump attempt.
Timing determines whether the jump clears the obstacle.
Wrong key does not trigger a jump.
Future obstacle keys do not trigger future jumps early.

Jump Quality Resolution

After a correct active key triggers a jump attempt, the Main Runner resolves the outcome.

Possible timing outcomes:

early_jump:
- shape jumps before the best clearance point
- shape may land before the obstacle
- shape may collide after landing
- track early_input_count if useful

ideal_jump:
- shape clears obstacle cleanly
- trigger successful clear feedback
- continue runner loop

late_jump:
- shape jumps after the best clearance point
- shape may clip the obstacle
- shape may not clear the obstacle
- track late_input_count if useful

missed_input:
- no correct active key was pressed before collision
- shape continues into obstacle
- trigger collision / retry flow

wrong_key:
- no jump
- shape continues moving
- may later collide if correct key is not pressed in time


Collision / Crash / Retry Behavior

When the shape fails to clear an obstacle, use a satisfying but kid-safe geometric crash.

Failure cases:

- correct key pressed too early and shape lands short
- correct key pressed too late and clips obstacle
- wrong key pressed and no jump occurs
- no key pressed in time
- missed landing after a jump
- stair chain missed or broken

Crash animation:

Shape moves into obstacle
→ shape fully squishes/flatten against the obstacle face
→ geometric compression reaches full squash state
→ short impact ripple appears
→ shape dissolves or phases into harmless geometric particles/shimmer
→ screen briefly transitions or rewinds to last checkpoint
→ shape reforms at previous checkpoint
→ once the checkpoint scene is fully visible, runner resumes automatically

Important:

- The crash may be visually satisfying and bigger than a slight squash.
- The shape can fully flatten into the obstacle.
- The effect should still feel geometric, playful, and nonviolent.
- Do not show gore, injury, death, broken body parts, scary impact, or harsh punishment.
- Do not show Game Over, You Lost, Mission Failed, or shame copy.

Auto-Restart From Checkpoint

After a crash, the player should not need to press a key to restart.

Flow:

collision / missed obstacle
→ crash animation plays
→ checkpoint transition begins
→ course view reforms at last checkpoint
→ runner countdown or short ready beat may play automatically
→ shape begins moving again without requiring Start / Enter / Space / click

Rules:

- Do not require the student to press a key after each crash.
- Do not show a blocking Retry button during normal course retry.
- Keep the rhythm loop moving.
- The student can still pause, exit, or manually restart from the pause menu if needed.
- Use automatic restart for normal gameplay retry.


Friendly copy:

Wait for the cue.
Almost — try the timing again.
Keep your eyes on the active obstacle.
Nice timing!
Great jump!

Avoid:

Wrong!
Failed!
Game Over!
You Lost!
Bad typing!
Stair / Multi-Key Chain System

Stair and multi-key sequences should activate one step at a time.

Flow:

stair or multi-key segment detected
→ load short ordered key sequence
→ activate first step timing window
→ student presses correct key in valid window
→ shape jumps/steps
→ advance to next step
→ repeat until chain complete
→ return to normal obstacle timing flow

Rules:

only one step is strongly active
future steps are ghost previews
Keyboard Coach updates target key per step
chain beads fill one at a time
actual key strings render dynamically

Do not make the full chain actionable at once.

Home-Row Mastery System

This game is fundamentally a home-row typing mastery trainer.

Early levels should focus heavily on:

ASDF
JKL;
reversals
finger transitions
cross-hand transitions

Examples:

F → J
D → K
S → L
ASDF → JKL;
reverse patterns
GH transitions

These should reinforce:

finger memory
typing speed
finger transitions
home-row confidence

Actual key strings should be dynamic data.

Do not bake fixed ASDF or JKL; text into art.

Checkpoint System

Checkpoints are a very important feature.

Students should not always restart from the beginning.

Use:

checkpoint nodes
mastery checkpoints
saved progression points
course progress percent

Example checkpoint locations:

25%
50%
75%
finish
home-row checkpoint
stair-chain checkpoint
word-flow checkpoint
number/symbol checkpoint

Checkpoint event flow:

checkpoint reached
→ validate checkpoint id
→ save local checkpoint state
→ update level progress percent
→ update checkpoint list
→ update mastery segment status if applicable
→ continue runner or show checkpoint confirmation

Checkpoint types:

level_start
home_row_checkpoint
stair_chain_checkpoint
word_flow_checkpoint
number_symbol_checkpoint
finish_checkpoint

Checkpoint record:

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

Checkpoint




````markdown
---

## Suggested Implementation Order

Implement Shape Shifter in phases so the game remains testable after each step.

### Phase 1: Route + Hub Integration

```text
Create /gaming/shape-shifter route
Add Shape Shifter card to Gaming Hub
Wrap route in existing Shared Game Shell
Confirm Back to Gaming works
Confirm grade context loads
Confirm assist/sound settings are available
````

Acceptance:

```text
The game route loads without crashing.
The Gaming Hub card opens the correct route.
No duplicate top bar, profile system, or progress system appears.
```

---

### Phase 2: Staging + Shape Selection

```text
Add course selection screen
Add shape selection screen
Load default Home Row Foundations course
Load default Square shape
Allow student to choose shape
Persist selected shape locally or through existing progress state
Display shape movement feel clearly
```

Acceptance:

```text
Student can select a course.
Student can select a shape.
Shape selection changes speed/friction/timing feel.
Shape selection does not use paid unlocks, currency, store language, or weakness labels.
```

---

### Phase 3: Fixed Course Renderer

```text
Render side-scrolling course lane
Render fixed obstacle layout
Render platforms
Render stair segments
Render checkpoint gates
Render finish marker
Keep layout deterministic across retries
```

Acceptance:

```text
Course layout stays the same after retry.
Obstacle positions do not randomize.
Student can learn the pattern through repeated attempts.
```

---

### Phase 4: Runner Movement

```text
Move selected shape left to right
Apply selected shape speed profile
Apply selected shape friction/timing forgiveness
Support ready, running, jump, airborne, landing, retry, paused, and complete states
```

Acceptance:

```text
Shape movement is smooth.
Jump arc is readable.
Landing is readable.
Fast shapes feel faster.
Slow shapes feel stable and supportive.
No shape is uncontrollably chaotic.
```

---

### Phase 5: Active Obstacle + Keyboard Timing

```text
Detect nearest valid upcoming obstacle
Promote it to active obstacle
Assign required key from key sequence map
Send required key to Keyboard Coach
Open timing window based on obstacle distance and shape profile
Validate active obstacle key
Send jump signal immediately on correct active key
Record timing quality for outcome/stat tracking
Resolve success/fail through runner physics and collision checks
```

Acceptance:

```text
Only one obstacle is active at a time.
Future obstacles are preview-only.
Wrong key does not trigger jump.
Correct active key triggers an immediate jump attempt.
Early correct key can jump but may land short or collide.
Late correct key can jump but may clip or fail to clear.
Wrong key does not trigger jump.
Future obstacle key does not trigger future jump early.
Timing Assist guides ideal jump timing but does not control jump permission.
```

---

### Phase 6: Timing Assist + Accessibility

```text
Add optional Timing Assist state visuals
Support preview, approaching, ready, jump-now, late, expired
Respect Reduced Motion
Respect High Contrast
Support larger prompts where available
Support practice-friendly timing where available
```

Acceptance:

```text
Timing Assist helps without feeling stressful.
Reduced Motion reduces pulses, spin, trails, and rapid effects.
High Contrast increases outlines and uses non-color cues.
No critical information is color-only or audio-only.
```

---

### Phase 7: Checkpoints + Retry

```text
Trigger checkpoints when reached
Save local checkpoint state
Update course progress percent
Retry from current checkpoint when available
Clear temporary timing state on retry
Preserve selected course, shape, layout, key map, and assist settings
```

Acceptance:

```text
Checkpoint reached state is clear.
Retry is supportive.
Retry does not deduct XP.
Retry does not show Game Over / You Lost / Mission Failed.
Retry does not randomize the course.
```

---

### Phase 8: Stats + XP + Summary

```text
Track correct keys
Track incorrect keys
Track early inputs
Track late inputs
Track wrong keys
Track valid jumps
Track obstacles cleared
Track checkpoints reached
Track best streak
Track Keyboard Coach usage
Track assist usage if needed
Assemble ShapeShifterRoundResult
Send result to shared XP / Round Summary System
```
Stat meaning update:

early_input_count = correct active key pressed before ideal clearance timing; jump still occurs but may fail
late_input_count = correct active key pressed after ideal clearance timing; jump still occurs but may fail
wrong_key_count = pressed key did not match active obstacle key; no jump occurs
missed_obstacle_count = no successful clearance before collision/miss
valid_jump_count = correct active key triggered jump attempt
successful_clear_count = jump attempt cleared obstacle

Acceptance:

```text
Round summary displays XP, accuracy, checkpoints, streak, and progress.
XP is educational progress, not currency.
No coins, gems, cash, jackpots, shops, or loot are introduced.
```

---

### Phase 9: Supabase Save + Fail-Soft Sync

```text
Use existing Supabase progress helpers
Save course progress
Save checkpoint progress
Save mastery stats
Save XP/progression
Use safe upsert patterns
Handle save failure calmly
```

Acceptance:

```text
Save success shows “Progress saved.”
Save failure shows “Progress will sync when available.”
Summary remains visible if save fails.
Play Again remains available.
Return to Gaming remains available.
Raw backend errors are hidden from students.
```

---

### Phase 10: Healthy Play + Final Polish

```text
Connect Healthy Play threshold if shared system exists
Show calm reminder after session threshold
Offer break / rest at checkpoint / save and pause where available
Tune animation intensity
Tune sound intensity
Run lint/type/build/tests
```

Acceptance:

```text
Healthy Play feels supportive, not punitive.
Sound toggle works.
Reduced stimulation behavior is respected where available.
Final implementation passes available project checks or reports remaining issues clearly.
```

---

## Minimal MVP Fallback

If the full game is too large for one pass, build a safe MVP with:

```text
/gaming/shape-shifter route
Gaming Hub card
Shared Game Shell
one fixed Home Row Foundations course
four starter shapes: circle, square, rectangle, rhombus
single-lane runner
static fixed obstacles
one active obstacle at a time
dynamic key prompt
Keyboard Coach target handoff if available
correct active key triggers immediate jump attempt
early/ideal/late timing affects clearance outcome
wrong key does not trigger jump
collision triggers full squash + checkpoint auto-restart
three checkpoints: 25%, 50%, 75%
finish marker
shared round summary
XP award
Supabase save attempt
sync-later fallback
Reduced Motion support
High Contrast support
sound toggle support
basic Healthy Play hook or safe stub
```

Do not wait for every advanced feature before creating a working route.

---

## Safe Stub Rules

If an existing shared system is not available or cannot be located, create a safe stub only when necessary.

Safe stubs may include:

```text
no-op Healthy Play reminder hook
no-op achievement award helper
local-only progress fallback
local-only selected shape state
silent sound manager fallback
basic assist settings fallback
```

Safe stubs must:

```text
not create competing shared systems
not replace existing systems when they exist
not introduce new auth/profile/progress architecture
not expose raw backend errors
not block gameplay
```

Document any stub clearly in comments.

---

## File / Component Search Guidance for Codex

Before adding new systems, search the codebase for existing patterns such as:

```text
Gaming Hub
game cards
Keyboard Coach
Round Summary
XP
awardXP
Supabase progress helper
getUserGameProgress
saveUserGameProgress
Healthy Play
Assist
Reduced Motion
High Contrast
Sound Toggle
Back to Gaming
```

Prefer matching the existing naming, folder structure, and styling conventions.

Do not assume exact helper names exist. Search first, then adapt.

---

## Suggested Data Constants

Use static local course data for MVP if the app does not already have a course content system.

```ts
export const SHAPE_SHIFTER_GAME_KEY = "shape_shifter";

export const SHAPE_SHIFTER_COURSES = [
  {
    course_id: "home_row_foundations",
    course_title: "Home Row Foundations",
    grade_range: "2-3",
    obstacle_layout_id: "home_row_foundations_layout",
    key_sequence_map_id: "home_row_foundations_keys",
    checkpoints: [
      {
        checkpoint_id: "start",
        checkpoint_type: "level_start",
        progress_percent: 0,
      },
      {
        checkpoint_id: "home_row_25",
        checkpoint_type: "home_row_checkpoint",
        progress_percent: 25,
      },
      {
        checkpoint_id: "home_row_50",
        checkpoint_type: "home_row_checkpoint",
        progress_percent: 50,
      },
      {
        checkpoint_id: "home_row_75",
        checkpoint_type: "home_row_checkpoint",
        progress_percent: 75,
      },
      {
        checkpoint_id: "finish",
        checkpoint_type: "finish_checkpoint",
        progress_percent: 100,
      },
    ],
  },
];
```

Key prompts should be generated dynamically from a key sequence map, not baked into art.

---

## Suggested UI Copy

Use supportive, student-safe copy.

### Ready State

```text
Ready to shift?
Watch the next key.
Press at the jump moment.
```

### Correct Input

```text
Nice timing!
Good jump!
Great focus!
```

### Early Input

```text
Almost — try jumping a little later.
```

### Late Input

```text
Close — try jumping a little earlier.
```

### Wrong Key

```text
Check the target key.
Try the shown key next.
```

### Retry

```text
Let’s retry from your checkpoint.
You kept your progress.
```

### Crash

```text
Back to the checkpoint!
Find the rhythm again.
```

### Checkpoint

```text
Checkpoint saved!
Progress protected.
```

### Save Success

```text
Progress saved.
```

### Sync Later

```text
Progress will sync when available.
Your results are safe for now.
You can keep playing.
```

### Healthy Play

```text
Nice effort. Want to rest at your checkpoint?
```

Avoid:

```text
Wrong!
Failed!
Game Over!
You Lost!
Mission Failed!
Bad job!
Try harder!
Progress lost!
```

---

## Visual Implementation Notes

Use the prepared background and sprite sheets when practical.

If sprite slicing is not ready yet, acceptable MVP alternatives include:

```text
CSS geometric shapes
CSS obstacle blocks
CSS platform blocks
CSS checkpoint gates
CSS timing rings
CSS key prompt chips
CSS progress bars
```

Keep visual identity aligned with:

```text
futuristic educational rhythm world
glowing geometric pathways
clean readable obstacles
smooth physics movement
colorful but readable UI
modern premium edtech
```

Avoid:

```text
dark aggressive visuals
combat aesthetics
danger signs
seizure-risk flashing
hyper-chaotic effects
cash/coin/gem visuals
store or purchase visuals
```

---

## Collision + Timing Fairness

Collision boxes should be generous and educational.

Use:

```text
readable obstacle bounds
clear landing surfaces
forgiving jump timing for early grades
shape-specific timing forgiveness
wide timing support for assist/practice shapes
no hidden hazards
no impossible reaction windows
```

Avoid:

```text
pixel-perfect punishment
unfair collision boxes
trick obstacles
hidden traps
random hazards
reaction windows that are too short for children
```

---

## Responsive Layout

Prioritize desktop and tablet.

The game should remain usable at:

```text
desktop browser widths
large tablets
school laptop screens
```

Responsive behavior:

```text
maintain visible runner lane
keep prompt readable
keep Keyboard Coach usable
avoid overlapping top bar
avoid overlapping summary
avoid tiny key prompts
```

If phone layout is not practical for MVP, degrade gracefully with a friendly message or simplified layout.

---

## Performance Notes

Use efficient browser animation techniques:

```text
CSS transform
opacity
requestAnimationFrame
memoized fixed course layout
small number of active particles
single active obstacle highlight
single Keyboard Coach target
```

Avoid:

```text
layout thrashing
per-frame React state updates for every object
large DOM-heavy obstacle lists
many simultaneous shadows
large particle systems
constant re-rendering of Keyboard Coach
```

Recommended pattern:

```text
Use React state for high-level state.
Use refs/requestAnimationFrame for per-frame runner position.
Commit summary/progress state at checkpoint, retry, and completion boundaries.
```

---

## Final Review Notes for Codex

When finished, provide a concise implementation summary:

```text
Files created or modified
Route added
Hub card added
Shared systems reused
Shape profiles implemented
Course data implemented
Active obstacle timing implemented
Keyboard Coach integration status
Checkpoint behavior status
Summary / XP status
Supabase save status
Healthy Play status
Accessibility status
Known limitations
Commands run
Any failing commands and why
```

Do not claim a shared system was integrated unless it actually was.

If a helper or component was not found, say what fallback was used.

---

## Final Acceptance Statement

The Shape Shifter refinement is complete when the game:

```text
loads from the Gaming Hub
runs at /gaming/shape-shifter
uses existing shared app systems
lets students select a fixed course
lets students select a shape
moves the selected shape through a fixed course
activates only the nearest obstacle
requires the correct active key to trigger a jump attempt, while timing/physics determine whether the obstacle is cleared
- Correct active key triggers jump immediately.
- Timing Assist guides ideal timing but does not gate jump permission.
- Early jumps and late jumps can fail through collision/landing physics.
- Crash uses full geometric squash/flatten effect, not violence.
- Retry automatically reforms at last checkpoint and resumes movement without requiring a new key press.
uses Keyboard Coach target guidance where available
supports checkpoints
supports retry from checkpoint
tracks educational typing stats
shows a shared round summary
awards competency XP
saves progress fail-soft
supports accessibility and assist settings
uses Healthy Play where available
avoids monetization, combat, public ranking, shame, rage-game framing, and clone framing
```

```
```
