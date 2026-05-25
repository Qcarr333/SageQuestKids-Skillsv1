````markdown
# Gravity Workshop Refinement Prompt

**File:** `/docs/skills-games/refinement-prompts/gravity-workshop-refinement-prompt.md`  
**Game:** Gravity Workshop  
**Module:** Sage Quest Kids – Skills  
**Prompt Type:** Codex refinement prompt  
**Purpose:** Refine or complete the Gravity Workshop game using the existing Sage Quest Kids codebase, shared systems, and prepared implementation-support assets.

---

## Codex Prompt

You are working inside the existing Sage Quest Kids application.

Goal:

Refine or complete the **Gravity Workshop** Skills Module game.

Gravity Workshop is a K–5 educational **physics builder sandbox** game where students solve puzzles by placing, stacking, balancing, or positioning shapes and objects inside a 2D environment, then starting a simulation to observe gravity, falling, rolling, tipping, wobbling, collisions, support, and stability.

The game helps students improve:

- physics intuition
- STEM reasoning
- problem solving
- spatial reasoning
- logic planning
- engineering thinking
- experimentation
- mouse drag-and-drop precision
- cause-and-effect reasoning
- observation and revision skills

Gravity Workshop should feel like:

```text
a friendly STEM invention lab
a playful physics builder sandbox
a safe build-and-test gravity workshop
a creative engineering puzzle game
a hands-on K–5 experiment space
````

It should not feel like:

```text
a space shooter
a combat physics game
a destruction simulator
a dangerous real-world engineering simulation
a hyper-accurate adult physics dashboard
a punishment-based failure test
```

---

## Important Architecture Rules

Do not rebuild the entire app.

Do not create a new authentication system.

Do not create a new profile system.

Do not create a new progress backend.

Do not create duplicate top bars, pause modals, assist panels, round summaries, save-status systems, or shared UI systems if existing shared versions are available.

Use existing shared systems wherever available:

```text
Shared Game Shell
Gaming Hub
grade selector
existing user profile
existing Supabase helpers
existing XP/progression helpers
existing achievement helper
Accessibility / Assist Controls
XP / Round Summary System
Supabase Progress Layer
existing shared game components
existing styling/design system
```

Do not use Keyboard Coach for Gravity Workshop.

This is a mouse/touch drag-and-drop physics game, not a typing game.

---

## Primary Route

Create, complete, or refine:

```text
/gaming/gravity-workshop
```

The game should be reachable from the existing Gaming Hub.

---

## Gaming Hub Integration

Add or verify the Gravity Workshop card in the Gaming Hub.

Game card:

```text
Title: Gravity Workshop
Description: Experiment with shapes, balance, gravity, and motion to solve physics-based challenges.
Skills: STEM reasoning, physics intuition, logic, engineering, spatial thinking
Recommended grades: K–5
```

Do not create a separate hub or route system.

---

## Primary Asset References

Use these implementation-support assets:

```text
/assets/skills/gravity-workshop/background.png
/assets/skills/gravity-workshop/sprite-sheet.png
/assets/skills/gravity-workshop/ui-state-sheet.png
/assets/skills/gravity-workshop/interaction-state-diagram.png
/assets/skills/gravity-workshop/asset-manifest.md
/assets/skills/gravity-workshop/animation-notes.md
/assets/skills/gravity-workshop/sound-notes.md
/assets/skills/gravity-workshop/reference/README.md
```

These assets are planning/reference materials. Do not force exact pixel-perfect recreation unless the current project architecture supports it.

Use written documentation as the stronger source of truth when visual assets conflict with implementation constraints.

---

## Existing Original Prompt Reference

The original build prompt established these core requirements:

```text
/docs/skills-games/initial-build-prompts/Gravity-Workshop.md
```

If this exact file path does not exist, use the available original Gravity Workshop prompt content in the repo or current planning docs.

Preserve the original intent:

* K–5 educational physics intuition game
* `/gaming/gravity-workshop`
* Gaming Hub integration
* randomized or semi-randomized shape/tool inventory
* drag-and-drop object placement
* lightweight physics sandbox
* grade-scaled puzzle system
* shape stacking, balancing, ramps, rolling balls, bridges, supports, switches, and stability
* XP/progression
* Supabase save behavior
* accessibility support
* no monetization
* no coins/gems/cash
* no store/shop
* no public leaderboard
* no chat/messaging
* no combat
* no destructive violence
* no harsh failure
* no shame-based feedback

---

## Revised Core Methodology

The current source-of-truth methodology is:

```text
Receive randomized or semi-randomized tools
→ Build in Freeze mode
→ Validate placement
→ Simulate in Low Gravity or Earth Gravity
→ Observe falling, rolling, tipping, wobbling, collisions, support, and stability
→ Succeed or revise
→ Retry supportively
→ Complete the goal
```

Gravity Workshop is primarily:

```text
Physics Builder / Gravity Sandbox
```

It is not primarily:

```text
force-arrow aiming game
trajectory launch game
space battle game
adult engineering simulator
```

Force arrows or trajectory guides may exist later as optional helper or advanced mechanics, but the MVP should prioritize the builder-sandbox loop.

---

## Core Gameplay Loop

Implement or refine this loop:

```text
Student enters /gaming/gravity-workshop
→ Shared Game Shell loads
→ user/profile/progress context loads
→ grade context is resolved
→ assist settings load
→ Gravity Workshop dataset loads
→ Ready state appears
→ student starts build round
→ grade-based puzzle set is selected
→ puzzle type is determined
→ physics sandbox level is built
→ gravity mode defaults to Freeze
→ randomized/semi-randomized inventory is generated
→ student drags and places shapes into sandbox
→ placement rules validate each object
→ student presses Simulate or selects Earth Gravity / Low Gravity
→ physics simulation runs
→ goal condition is evaluated
→ success branch or gentle retry branch occurs
→ next puzzle loads or round completes
→ shared round summary appears
→ Supabase Progress Layer saves result fail-soft
```

---

## Gravity Modes

Gravity Workshop should support three preset gravity modes.

### Freeze

```text
gravity = 0
simulation paused for placement
objects do not fall
default build mode
best for construction and planning
```

### Low Gravity

```text
gravity = 0.5 or product-defined low value
objects float or fall slowly
useful for experimentation, assist, and older-grade comparison puzzles
```

### Earth Gravity

```text
gravity = 1.0 or product-defined normal value
objects fall, roll, tip, collide, balance, and settle
main simulation test mode
```

MVP rule:

```text
Use three presets rather than a free analog slider:
Freeze, Low Gravity, Earth Gravity.
```

A free analog gravity slider may be added later for advanced sandbox experimentation if product scope supports it.

---

## Randomized Tool Inventory

This is a core mechanic.

Students should not always freely choose unlimited pieces.

Instead, each puzzle should provide a randomized or semi-randomized set of shapes/tools.

Examples:

```text
2 squares
1 triangle
1 circle
1 ramp
```

This encourages:

```text
experimentation
creative problem solving
replayability
engineering thinking
reduced optimization paralysis
```

The tool inventory should support:

```text
available pieces
remaining piece counts
selected tool state
used tool dim state
drag-and-drop placement
reset/replay behavior
```

---

## Core Puzzle Types

Implement or refine a flexible puzzle system.

Suggested puzzle types:

```ts
type GravityWorkshopPuzzleType =
  | "stack_shapes"
  | "balance_platform"
  | "guide_ball"
  | "redirect_motion"
  | "activate_switch"
  | "support_structure"
  | "protect_object"
  | "bridge_gap"
  | "maintain_balance"
  | "chain_reaction";
```

Puzzle examples:

```text
Stack shapes above a glowing line.
Use triangles to support a platform.
Build a ramp so the ball rolls into the target.
Use a beam to bridge a gap.
Guide a rolling object to activate a switch.
Protect a fragile object from tipping over.
Keep a structure stable for 10 seconds.
```

---

## Puzzle Data Structure

Use a reusable puzzle architecture.

Recommended shape:

```ts
type GravityWorkshopPuzzle = {
  id: string;
  grade_level: number;
  task_type: GravityWorkshopPuzzleType;
  instruction: string;
  available_shapes: GravityWorkshopAvailableShape[];
  goal_conditions: GravityWorkshopGoalConditions;
  obstacles?: GravityWorkshopObstacle[];
  environment_settings?: GravityWorkshopEnvironmentSettings;
  placement_rules?: GravityWorkshopPlacementRules;
  xp_value: number;
  difficulty: "easy" | "medium" | "hard";
};

type GravityWorkshopAvailableShape = {
  type:
    | "square"
    | "rectangle"
    | "circle"
    | "triangle"
    | "ramp"
    | "beam"
    | "platform"
    | "connector"
    | "heavy_block"
    | "lightweight_block"
    | "rolling_ball";
  count: number;
  mass?: number;
  friction?: number;
  bounce?: number;
  rotation_lock?: boolean;
  is_goal_triggering_object?: boolean;
};

type GravityWorkshopGoalConditions = {
  ball_in_target?: boolean;
  object_above_line?: boolean;
  stable_duration_seconds?: number;
  switch_activated?: boolean;
  bridge_holds?: boolean;
  fragile_object_protected?: boolean;
  structure_height_reached?: boolean;
  both_objects_in_targets?: boolean;
  minimal_shapes_used?: number;
};

type GravityWorkshopObstacle = {
  id: string;
  type:
    | "gap"
    | "wall"
    | "uneven_platform"
    | "locked_block"
    | "switch"
    | "gate"
    | "fragile_stand"
    | "target_zone";
  position: { x: number; y: number };
  size?: { width: number; height: number };
  locked?: boolean;
};

type GravityWorkshopEnvironmentSettings = {
  default_gravity_mode: "freeze" | "low_gravity" | "earth_gravity";
  allow_low_gravity?: boolean;
  allow_earth_gravity?: boolean;
  allow_replay?: boolean;
  allow_pause_simulation?: boolean;
  timer_enabled?: boolean;
};
```

Example Grade 2 puzzle:

```ts
const gradeTwoPuzzle: GravityWorkshopPuzzle = {
  id: "grade-2-guide-ball-gap",
  grade_level: 2,
  task_type: "guide_ball",
  instruction: "Build a ramp so the ball rolls into the glowing target.",
  available_shapes: [
    { type: "triangle", count: 1 },
    { type: "square", count: 2 },
    { type: "ramp", count: 1 },
    { type: "rolling_ball", count: 1, is_goal_triggering_object: true }
  ],
  goal_conditions: {
    ball_in_target: true
  },
  obstacles: [
    {
      id: "gap-1",
      type: "gap",
      position: { x: 360, y: 420 },
      size: { width: 140, height: 60 },
      locked: true
    }
  ],
  environment_settings: {
    default_gravity_mode: "freeze",
    allow_low_gravity: true,
    allow_earth_gravity: true,
    allow_replay: true
  },
  placement_rules: {
    minDistanceFromGoalPx: 120,
    restrictedGoalBufferRadiusPx: 96,
    allowSupportPiecesNearGoal: true,
    allowGoalObjectNearGoal: false,
    allowGoalObjectInsideTargetZone: false
  },
  xp_value: 20,
  difficulty: "easy"
};
```

Example Grade 5 puzzle:

```ts
const gradeFivePuzzle: GravityWorkshopPuzzle = {
  id: "grade-5-balance-platform-10s",
  grade_level: 5,
  task_type: "maintain_balance",
  instruction: "Keep the platform balanced for 10 seconds using only 3 shapes.",
  available_shapes: [
    { type: "rectangle", count: 1 },
    { type: "triangle", count: 1 },
    { type: "circle", count: 1 },
    { type: "heavy_block", count: 1 }
  ],
  goal_conditions: {
    stable_duration_seconds: 10,
    minimal_shapes_used: 3
  },
  obstacles: [
    {
      id: "uneven-platform-1",
      type: "uneven_platform",
      position: { x: 420, y: 400 },
      locked: true
    }
  ],
  environment_settings: {
    default_gravity_mode: "freeze",
    allow_low_gravity: true,
    allow_earth_gravity: true,
    allow_replay: true,
    allow_pause_simulation: true
  },
  xp_value: 40,
  difficulty: "medium"
};
```

---

## No Goal-Spoof Placement Rule

This is required.

Purpose:

Prevent students from bypassing the physics challenge by placing the ball, sphere, switch activator, fragile object, or any other goal-triggering object directly beside or inside the goal/flag/target area.

If the draggable object is a goal-triggering object, such as:

```text
ball
sphere
rolling object
fragile object
switch activator
target object
goal-triggering object
```

then check distance from:

```text
end flag
target zone
goal line trigger
switch trigger
goal completion area
```

If too close:

```text
block placement
show soft boundary feedback
show supportive copy
return object to valid placement preview or inventory
```

Suggested student-facing copy:

```text
Place it farther back so your build can solve the challenge.
Start outside the goal zone. Build a way to reach it.
```

Important distinction:

```text
Support pieces may be allowed near the goal if puzzle rules allow it.
Goal-triggering objects should not be placed directly beside or inside the target.
```

Suggested config:

```ts
type GravityWorkshopPlacementRules = {
  minDistanceFromGoalPx: number;
  restrictedGoalBufferRadiusPx: number;
  allowSupportPiecesNearGoal: boolean;
  allowGoalObjectNearGoal: boolean;
  allowGoalObjectInsideTargetZone: boolean;
};

const defaultPlacementRules: GravityWorkshopPlacementRules = {
  minDistanceFromGoalPx: 120,
  restrictedGoalBufferRadiusPx: 96,
  allowSupportPiecesNearGoal: true,
  allowGoalObjectNearGoal: false,
  allowGoalObjectInsideTargetZone: false
};
```

Do not use copy like:

```text
Cheating
Invalid
Wrong
Bad placement
Failed
Not allowed
```

---

## Placement Validation

When a student releases an object, validate placement before accepting it.

Required checks:

```text
object must stay inside build area
object cannot overlap locked obstacles
object cannot exceed available inventory count
object cannot be placed inside target zone
object cannot block required spawn area unless puzzle allows it
object cannot be placed outside level bounds
goal-triggering objects cannot be placed too close to end flag or target zone
```

If valid:

```text
place object
decrement inventory count
mark object as placed
allow rotate/remove/adjust
continue Build Mode
```

If invalid:

```text
show soft purple placement shimmer
keep object in hand or return to inventory
show supportive copy
continue Build Mode
```

Supportive copy:

```text
Try placing it inside the build area.
Move it away from the obstacle.
Place it farther back so your build can solve the challenge.
Start outside the goal zone. Build a way to reach it.
```

---

## Grade-Based Difficulty

Use grade context to select educational complexity.

### Kindergarten

Use:

```text
large shapes
simple stacking
basic balance
large targets
few pieces
very forgiving physics
Freeze and Earth Gravity only
no timer pressure
```

Examples:

```text
Stack the blocks without falling.
Place the circle on the platform.
Keep the block above the line.
```

### 1st Grade

Use:

```text
simple ramps
rolling balls
shape matching
easy balancing
large readable targets
```

Examples:

```text
Guide the ball to the target.
Balance the bridge.
Place the ramp under the ball.
```

### 2nd Grade

Use:

```text
obstacle navigation
multiple shapes
simple force reasoning
stability puzzles
basic ramp/support challenges
```

Examples:

```text
Use the triangle to support the platform.
Keep the object above the line.
Build a ramp to cross the gap.
```

### 3rd Grade

Use:

```text
multi-step physics puzzles
redirect motion
simple chain reactions
timing interactions
switches and gates
```

Examples:

```text
Roll the ball into the switch.
Use balance to activate the gate.
Build a path around the obstacle.
```

### 4th Grade

Use:

```text
engineering logic
weight distribution
obstacle systems
efficiency challenges
multiple goal conditions
```

Examples:

```text
Build the tallest stable structure.
Guide both objects into targets.
Use fewer shapes to solve the puzzle.
```

### 5th Grade

Use:

```text
advanced sequencing
multi-stage puzzles
friction reasoning
optimization challenges
engineering experimentation
stability duration goals
```

Examples:

```text
Use minimal shapes to solve the puzzle.
Balance the platform for 10 seconds.
Guide objects through multiple obstacles.
Compare Low Gravity and Earth Gravity.
```

---

## Physics Engine

Use a lightweight browser physics engine.

Recommended:

```text
Matter.js
```

Alternative:

```text
planck.js
```

Requirements:

```text
gravity
collision detection
object stacking
object rotation
basic friction
basic mass
stability interactions
object settling/sleeping
goal trigger zones
static and dynamic bodies
```

Avoid:

```text
overcomplicated realism
advanced fluid simulation
rope simulation for MVP
large-scale destruction systems
hyper-realistic dangerous physics
engineering dashboard controls
```

Prioritize:

```text
fun
readability
experimentation
replayability
logic discovery
smooth performance
```

over scientific precision.

---

## Screen Layout

Use the existing Shared Game Shell pattern where possible.

### Top Bar

Should come from Shared Game Shell if available.

Include or support:

```text
Back to Gaming
Gravity Workshop
Grade level
XP earned this round
Puzzle progress
Current streak
Sound toggle
Assist
Pause
```

Do not create duplicate top bars.

### Main Workshop Simulation Area

Gravity Workshop owns this area.

Include dynamic layouts for:

```text
physics sandbox
goal zones
goal lines
obstacles
platforms
environmental objects
locked pieces
placed student pieces
stability feedback
simulation state
```

### Tool Inventory Area

Include:

```text
available shapes/components
remaining piece count
selected tool slot
drag-and-drop controls
rotate object
remove object
reset button
simulate button
replay button
adjust build button
gravity mode control
```

### Instruction Panel

Include:

```text
puzzle objective
optional hints
supportive guidance
grade-appropriate instructions
```

Examples:

```text
Balance the platform above the target line.
Guide the ball into the glowing target.
Use a triangle to support the beam.
Start outside the goal zone. Build a way to reach it.
```

### End-of-Round Summary

Use XP / Round Summary System if available.

Include:

```text
XP earned
Puzzles completed
Structures built
Attempts used
Stability score
Creativity bonus
Efficiency score
Shapes used
Gravity modes used
Best streak
Level progress
Play Again
Return to Gaming
Progress saved.
Progress will sync when available.
```

---

## Simulation Controls

Required:

```text
drag-and-drop placement
rotate object
remove object
reset puzzle
simulate / play
replay simulation
adjust build
```

Optional later:

```text
slow motion
pause simulation
replay recording
advanced gravity slider
```

MVP should support:

```text
Freeze build mode
Low Gravity test mode
Earth Gravity test mode
Simulate
Reset
Replay
Adjust Build
```

---

## Failure / Retry Design

Failure should feel:

```text
playful
educational
experimental
recoverable
```

Failure should not feel:

```text
punishing
embarrassing
chaotic
dangerous
destructive
```

Examples of acceptable failure feedback:

```text
shapes wobble
structure tips softly
object rolls away
soft purple retry shimmer
“Try another idea!”
“Almost — add support and test again.”
“Your shape tipped when gravity turned on.”
“Try a wider base.”
```

Avoid:

```text
explosions
harsh failure sounds
Game Over screens
shame language
red X
destructive crashes
XP deduction
```

Retries should not deduct XP.

---

## XP and Progression

Use competency XP, not currency.

Award XP for:

```text
completing puzzles
stable solutions
creative solutions
fewer attempts
appropriate experimentation
completing challenge goals
improvement over previous attempts
new personal bests
```

Do not deduct XP.

Example XP:

```text
puzzle completion: 20 XP
stable solution bonus: 10 XP
creative solution bonus: 10 XP
first-try completion: 15 XP
new personal best: 20 XP bonus
```

Avoid:

```text
coins
gems
cash
wallet
store credit
redeem
shop
loot
treasure reward economy
jackpot
```

XP is educational progress, not money or currency.

---

## Game-Specific Stats

Track stats for shared summary and Supabase.

Recommended stats:

```ts
type GravityWorkshopRoundStats = {
  puzzles_completed: number;
  structures_built: number;
  attempts_used: number;
  stability_score: number;
  creativity_bonus?: number;
  efficiency_score?: number;
  shapes_used: number;
  object_types_used?: string[];
  gravity_modes_used: string[];
  low_gravity_tests?: number;
  earth_gravity_tests?: number;
  freeze_mode_time?: number;
  average_attempts?: number;
  average_completion_time?: number;
  creative_solution_count?: number;
  assist_mode_used?: boolean;
  mastered_puzzle_types?: string[];
  grade_level?: string;
};
```

Recommended round result:

```ts
type GravityWorkshopRoundResult = {
  game_key: "gravity_workshop";
  grade_level?: string;
  xp_earned: number;
  accuracy?: number;
  total_correct: number;
  total_attempts: number;
  best_streak: number;
  game_specific_stats: GravityWorkshopRoundStats;
};
```

---

## Supabase Integration

Use existing logged-in user profile and existing helper functions where possible.

Existing or expected helpers may include:

```text
getUserGameProgress(userId, "gravity_workshop")
saveUserGameProgress(userId, "gravity_workshop", progressData)
awardXP(userId, "gravity_workshop", amount, reason)
calculateLevelFromXP(xp)
```

Save after each completed round:

```text
user_id
game_key: gravity_workshop
grade_level
xp
level
best_score
total_sessions
total_correct
total_attempts
completion_rate
current_difficulty
best_streak
mastered_puzzle_types
game_specific_stats
updated_at
```

Game-specific stats may include:

```text
puzzles_completed
average_attempts
stability_score
object_types_used
average_completion_time
creative_solution_count
assist_mode_used
gravity_modes_used
low_gravity_tests
earth_gravity_tests
```

Use safe Supabase upsert patterns.

If Supabase save fails:

```text
continue locally
preserve summary
keep Play Again available
keep Return to Gaming available
show “Progress will sync when available.”
do not crash
do not show raw backend error
```

---

## Accessibility and Assist Controls

Required:

```text
large readable text
high contrast mode
reduced motion support
sound toggle
mute option
touch-friendly drag/drop
trackpad-friendly controls
forgiving placement zones
avoid tiny draggable objects
keyboard navigable menus where applicable
clear focus states
non-color-only feedback
```

Assist options:

```text
simplified puzzles
reduced gravity mode
larger objects
highlighted target areas
stability hints
slower simulation mode
reduced motion
high contrast
touch-friendly controls
practice without timer
visual support
```

Assist setting effects:

```text
Larger Objects → increase object size or hit area
Reduced Gravity Mode → make Low Gravity more available or default in assist modes
Highlighted Targets → strengthen goal/target visibility
Stability Hints → show wider-base, triangle-support, or contact-point hints
Slower Simulation → slow physics playback for observation
Simplified Puzzle → reduce obstacles or shape complexity
Reduced Motion → reduce trails, particles, wobble loops, and decorative motion
High Contrast → strengthen outlines, target zones, restricted zones, and selected objects
Touch-Friendly Controls → increase drag handles, object hit areas, and spacing
Practice Without Timer → remove time pressure where present
Visual Support → strengthen selected/success/retry/hint states
```

Do not shame students for using assist options.

Avoid labels such as:

```text
Easy Mode
Weak Mode
Bad Builder
Bad Physics
Slow Learner
Remedial Mode
```

---

## Animation Requirements

Use the Gravity Workshop animation notes.

Core expectations:

```text
randomized inventory is clear
shape selection is clear
dragging and ghost placement are clear
placement validation is gentle and understandable
No Goal-Spoof Placement Rule is visually supported
Freeze mode clearly allows safe building
Low Gravity and Earth Gravity are visually distinct
simulation clearly shows falling, rolling, tipping, support, and stability
success communicates stable learning progress
retry communicates experimental feedback
students can adjust and try again
reduced motion is respected
high contrast improves readability
pause/reset/replay behave predictably
shared systems are not duplicated
```

Avoid:

```text
explosions
destructive impacts
scary shaking
danger flashes
harsh red warning
screen shake
combat hits
fireworks overload
adult engineering dashboard animation
```

---

## Sound Design

Use placeholder sound hooks only if actual audio assets are unavailable.

Allowed sounds:

```text
soft block placement
friendly block snap
gentle activation tone
calm workshop hum
light rolling sound
soft collision tap
soft completion tone
supportive retry shimmer
gravity mode hum
```

Avoid:

```text
explosions
destruction sounds
harsh crashes
cash register sounds
coin sounds
gem sounds
casino sounds
jackpot sounds
slot-machine sounds
loot chest sounds
combat sounds
weapon sounds
laser sounds
missile sounds
scary black-hole rumble
failure buzzer
shame sounds
```

Audio should feel:

```text
calm
inventive
exploratory
playful
safe
```

Sound should be optional and respect:

```text
soundEnabled
global mute
Shared Game Shell sound toggle
Accessibility / Assist Controls sound setting
```

No critical feedback should be audio-only.

---

## Achievements

Use existing achievement helper if available.

Suggested achievements:

```text
first_structure_built
balance_master
gravity_explorer
engineering_pathfinder
workshop_inventor
stability_genius
low_gravity_tester
bridge_builder
ramp_designer
```

Do not build a new achievement system if one already exists.

---

## Data / Privacy Guardrails

Do not add:

```text
public leaderboards
chat
messaging
ads
monetization
external child-facing links
unnecessary personal data collection
student-to-student comparison
public ranking
```

---

## Technical Requirements

Use existing project structure.

Use React/Next.js patterns if the app uses React/Next.

Use TypeScript if the app uses TypeScript.

Use Tailwind or existing styling system if used.

Reuse shared Gaming components where practical.

Avoid unnecessary dependencies.

Recommended architecture:

```text
GravityWorkshopGame
GravityWorkshopSandbox
GravityWorkshopInventory
GravityWorkshopShape
GravityWorkshopGoalZone
GravityModeControl
SimulationControls
PlacementValidator
GoalConditionEvaluator
StabilityMeter
WorkshopInstructionPanel
HintSystem
RoundSummaryAdapter
useGravityWorkshopEngine
useGravityWorkshopPhysics
useGravityWorkshopInventory
useGravityWorkshopPlacementRules
useGravityWorkshopStats
```

Only create these components if they fit the existing repo structure.

If existing shared components already cover some responsibilities, reuse them.

---

## MVP Scope

MVP should include:

```text
/gaming/gravity-workshop route
Gaming Hub card
grade-based puzzle dataset
reusable puzzle architecture
lightweight physics sandbox
randomized/semi-randomized tool inventory
drag-and-drop object placement
placement validation
No Goal-Spoof Placement Rule
Freeze mode
Low Gravity mode
Earth Gravity mode
simulate / reset / replay / adjust build
goal condition system
at least 3 puzzle types
gentle retry flow
stable success feedback
XP awarding
round summary
Supabase save attempt
fail-soft save copy
assist settings consumption
reduced motion support
high contrast support
sound hooks or safe stubs
```

Recommended first puzzle types:

```text
stack_shapes
balance_platform
guide_ball
bridge_gap
maintain_balance
```

Do not overbuild:

```text
hyper-realistic physics
fluid simulation
rope simulation
large-scale destruction
adult simulation dashboards
free analog gravity slider
complex engineering control panels
combat mechanics
monetization systems
leaderboards
chat systems
custom auth/profile/progress systems
```

---

## Guardrails

Do not add:

```text
Keyboard Coach
keyboard panel
duplicate top bar
duplicate assist panel
duplicate round summary
new auth/profile/progress systems
monetization
coins
gems
cash
cash sounds
wallet
store/shop
loot chest
treasure reward economy
public leaderboard
ranking
chat
messaging
ads
combat UI
weapons
enemies
lasers
missiles
space battle visuals
crashing rockets
danger signs
scary black holes
destructive planets
explosions
realistic destruction
harsh red failure UI
Game Over failure screen
XP deduction for retries
shame-based feedback
adult engineering dashboard
complex simulation control panel
readable equations required for play
raw backend errors shown to students
```

---

## Testing Checklist

After implementation, run the project’s existing lint/type/build/test commands if available.

Verify:

### Route / Hub

* [ ] `/gaming/gravity-workshop` loads.
* [ ] Gravity Workshop card appears on Gaming Hub.
* [ ] Back to Gaming works.
* [ ] Shared Game Shell is used where available.

### Grade Difficulty

* [ ] Grade selector changes puzzle complexity.
* [ ] Kindergarten uses simple stacking and large objects.
* [ ] 1st grade uses simple ramps, rolling balls, and easy balancing.
* [ ] 2nd grade uses obstacle navigation and simple support structures.
* [ ] 3rd grade uses multi-step puzzles, switches, gates, or chain reactions.
* [ ] 4th/5th grade uses weight distribution, efficiency, and stability duration goals.
* [ ] Older-grade UI feels polished and not babyish.
* [ ] Younger-grade UI remains friendly and accessible.

### Inventory / Placement

* [ ] Randomized shape inventory works.
* [ ] Shape counts are clear.
* [ ] Drag-and-drop placement works.
* [ ] Touch/trackpad users can reasonably play.
* [ ] Rotate object works.
* [ ] Remove object works.
* [ ] Placement validation works.
* [ ] Invalid placement is gentle and recoverable.
* [ ] No failure occurs while dragging.

### No Goal-Spoof Rule

* [ ] Ball/sphere cannot be placed directly beside end flag.
* [ ] Goal-triggering objects cannot be placed inside target zone.
* [ ] Support pieces can be placed near goal if puzzle allows it.
* [ ] Blocked placement uses supportive copy.
* [ ] No shame/error language appears.

### Gravity Modes

* [ ] Gravity defaults to Freeze for build mode.
* [ ] Freeze mode prevents falling during placement.
* [ ] Low Gravity makes objects fall/float slowly.
* [ ] Earth Gravity runs normal simulation.
* [ ] Gravity mode changes are clear.
* [ ] Three-preset gravity model works.
* [ ] A free analog slider is not required for MVP.

### Simulation

* [ ] Simulate starts physics.
* [ ] Physics simulation behaves consistently.
* [ ] Objects fall, roll, tip, collide, and settle.
* [ ] Stability tracking works.
* [ ] Goal condition detection works.
* [ ] Reset puzzle works.
* [ ] Replay simulation works.
* [ ] Adjust Build returns to editable Freeze mode.
* [ ] Physics performance remains smooth.

### XP / Summary / Save

* [ ] XP is awarded for puzzle completion.
* [ ] Stable solution bonus works if implemented.
* [ ] Creative solution bonus works if implemented.
* [ ] Attempts are tracked.
* [ ] Round summary appears.
* [ ] Game-specific stats are passed to summary.
* [ ] Progress attempts to save to Supabase.
* [ ] Game continues if Supabase save fails.
* [ ] “Progress will sync when available.” appears if save fails.
* [ ] Raw backend errors are not shown.

### Accessibility

* [ ] Larger Objects works or is safely stubbed.
* [ ] Reduced Gravity Mode works or is safely stubbed.
* [ ] Highlighted Targets works or is safely stubbed.
* [ ] Stability Hints work or are safely stubbed.
* [ ] Slower Simulation works or is safely stubbed.
* [ ] Simplified Puzzle works or is safely stubbed.
* [ ] Reduced Motion works or is safely stubbed.
* [ ] High Contrast works or is safely stubbed.
* [ ] Sound toggle works or is safely stubbed.
* [ ] Touch-Friendly Controls work or are safely stubbed.
* [ ] Layout works on desktop and tablet sizes.
* [ ] K–2 avoids harsh time pressure.

### Sound

* [ ] Sounds are optional.
* [ ] Sound toggle mutes Gravity Workshop sounds.
* [ ] No explosion sounds.
* [ ] No destruction sounds.
* [ ] No harsh crash sounds.
* [ ] No coin sounds.
* [ ] No cash register sounds.
* [ ] No casino sounds.
* [ ] No failure/shame sounds.
* [ ] No combat sounds.
* [ ] No weapon/laser/missile sounds.
* [ ] Visual feedback still works with sound off.

### Guardrails

* [ ] No monetization language.
* [ ] No coins/gems/cash.
* [ ] No store/shop.
* [ ] No loot chest.
* [ ] No public leaderboard/ranking.
* [ ] No chat/messaging.
* [ ] No combat UI.
* [ ] No weapons/enemies.
* [ ] No lasers/missiles.
* [ ] No scary black holes.
* [ ] No destructive planets.
* [ ] No explosions.
* [ ] No realistic destruction.
* [ ] No harsh red failure UI.
* [ ] No Game Over failure screen.
* [ ] No shame-based feedback.
* [ ] No XP deduction for retries.
* [ ] No duplicate shared systems.
* [ ] No Keyboard Coach.
* [ ] No keyboard panel.

If any commands fail, summarize:

1. what failed
2. why it failed
3. what was fixed
4. what still needs human review

---

## Deliverable

Deliver a working or refined Gravity Workshop MVP that:

```text
loads at /gaming/gravity-workshop
appears in the Gaming Hub
uses the shared game architecture
uses shared assist controls
uses shared XP / Round Summary
uses Supabase save helpers if available
uses a lightweight physics engine or existing physics helper
supports randomized/semi-randomized shape inventory
supports drag-and-drop object placement
supports placement validation
enforces the No Goal-Spoof Placement Rule
supports Freeze, Low Gravity, and Earth Gravity modes
supports simulate/reset/replay/adjust-build flow
supports grade-scaled physics builder puzzles
tracks structures built, attempts, stability, shapes used, gravity modes used, and puzzle completion
handles unstable builds supportively
awards XP as educational progress
supports reduced motion/high contrast/larger objects/reduced gravity/highlighted targets/stability hints/slower simulation where practical
saves progress fail-soft
avoids monetization/social/combat/casino/destruction/harsh-failure patterns
```

Prioritize:

```text
experimentation
educational intuition
playful STEM discovery
readable physics feedback
accessibility
maintainability
reusable architecture
```

Over:

```text
hyper-realistic physics
advanced engineering realism
visual chaos
punishment mechanics
public scoring
unnecessary new systems
```

```
```
