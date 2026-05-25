````markdown
# Gravity Workshop Asset Manifest

**Game:** Gravity Workshop  
**Module:** Sage Quest Kids – Skills  
**Asset Folder:** `/assets/skills/gravity-workshop/`  
**Purpose:** Define the Gravity Workshop visual/reference assets used to guide Codex planning, implementation, gameplay refinement, UI behavior, interaction logic, animation, sound, accessibility, and guardrails.

---

## 1. Revised Game Direction

Gravity Workshop is a **K–5 educational physics builder sandbox game**.

Students solve challenges by:

- receiving a randomized or semi-randomized set of shapes/tools
- dragging and placing objects into a 2D physics sandbox
- stacking, balancing, supporting, or redirecting objects
- building ramps, bridges, supports, platforms, or obstacle solutions
- using Freeze mode to safely build before physics starts
- turning on Low Gravity or Earth Gravity to test the build
- observing falling, rolling, tipping, wobbling, collisions, support, balance, and stability
- revising their design after gentle retry feedback
- completing goal-based physics challenges

Gravity Workshop should feel like:

```text
a friendly STEM invention lab
a physics builder sandbox
a safe gravity experiment workshop
a hands-on shape-and-motion puzzle game
a playful build-test-revise learning experience
````

Gravity Workshop should **not** feel like:

```text
a force-arrow aiming game first
a space shooter
a combat game
a dangerous black-hole simulator
an adult physics dashboard
a destruction simulator
a scary lab accident game
```

Core methodology:

```text
Build in Freeze mode
→ Simulate in Low Gravity or Earth Gravity
→ Observe what falls, rolls, tips, balances, or succeeds
→ Adjust the build
→ Retry supportively
→ Complete the goal
```

---

## 2. Active Folder Structure

Expected Gravity Workshop asset folder:

```text
/assets/skills/gravity-workshop/
  background.png
  sprite-sheet.png
  ui-state-sheet.png
  interaction-state-diagram.png
  asset-manifest.md
  animation-notes.md
  sound-notes.md
  /reference/
```

Recommended optional future files:

```text
/assets/skills/gravity-workshop/reference/README.md
/assets/skills/gravity-workshop/reference/background-draft.png
/assets/skills/gravity-workshop/reference/sprite-sheet-draft.png
/assets/skills/gravity-workshop/reference/ui-state-sheet-draft.png
/assets/skills/gravity-workshop/reference/interaction-state-diagram-draft.png
/assets/skills/gravity-workshop/reference/build-mode-reference.png
/assets/skills/gravity-workshop/reference/gravity-control-reference.png
/assets/skills/gravity-workshop/reference/random-inventory-reference.png
/assets/skills/gravity-workshop/reference/placement-validation-reference.png
/assets/skills/gravity-workshop/reference/no-goal-spoof-rule-reference.png
/assets/skills/gravity-workshop/reference/simulation-running-reference.png
/assets/skills/gravity-workshop/reference/stable-success-reference.png
/assets/skills/gravity-workshop/reference/gentle-retry-reference.png
```

---

## 3. Active Asset Inventory

| Asset                           | Status      | Purpose                                                                                                                                                       |
| ------------------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `background.png`                | Required    | Bright magical STEM gravity workshop / invention lab environment                                                                                              |
| `sprite-sheet.png`              | Required    | Transparent gameplay assets for shapes, states, inventory, gravity controls, simulation controls, physics feedback, success/retry, assist, and progress icons |
| `ui-state-sheet.png`            | Required    | Visual reference for revised builder-sandbox screen states                                                                                                    |
| `interaction-state-diagram.png` | Required    | State-machine / implementation flow for revised Gravity Workshop methodology                                                                                  |
| `asset-manifest.md`             | Required    | Source-of-truth asset usage, rules, and constraints                                                                                                           |
| `animation-notes.md`            | Required    | Defines build, placement, gravity, simulation, stability, retry, reduced-motion, and assist animation behavior                                                |
| `sound-notes.md`                | Required    | Defines safe STEM workshop audio hooks and mute behavior                                                                                                      |
| `/reference/README.md`          | Recommended | Explains drafts, alternate designs, and supporting references                                                                                                 |

---

## 4. Related Documentation

Related planning documentation should remain in `/docs`, not `/assets`.

Recommended docs:

```text
/docs/skills-games/initial-build-prompts/Gravity-Workshop.md
/docs/skills-games/markdown-spec/gravity-workshop-markdown-spec.md
/docs/skills-games/refinement-prompts/gravity-workshop-refinement-prompt.md
/docs/skills-games/visual-one-pagers/gravity-workshop-one-pager.md
```

Related shared-system documentation:

```text
/docs/skills-games/shared-systems/shared-game-shell-spec.md
/docs/skills-games/shared-systems/accessibility-assist-controls-spec.md
/docs/skills-games/shared-systems/xp-round-summary-system-spec.md
/docs/skills-games/shared-systems/supabase-progress-layer-spec.md
```

The `/assets/skills/gravity-workshop/` folder should contain implementation-support assets and references, not general product documentation.

---

## 5. Source-of-Truth Priority

Codex should prioritize:

1. existing codebase structure
2. existing Shared Game Shell behavior
3. existing Accessibility / Assist Controls behavior
4. existing XP / Round Summary System behavior
5. existing Supabase Progress Layer behavior
6. initial build prompt / markdown spec
7. revised Gravity Workshop methodology in this manifest
8. interaction-state diagram
9. UI state sheet
10. sprite sheet
11. background image
12. animation notes
13. sound notes
14. reference folder

If there is conflict between older trajectory/force-arrow language and the revised builder-sandbox methodology, prioritize:

```text
Physics Builder / Gravity Sandbox methodology
randomized inventory
drag-and-drop placement
Freeze / Low / Earth gravity modes
placement validation
simulate / observe / revise loop
No Goal-Spoof Placement Rule
```

---

## 6. `background.png`

### File Path

```text
/assets/skills/gravity-workshop/background.png
```

### Purpose

The background establishes the environment, color palette, mood, and readability zones for Gravity Workshop.

### Visual Direction

Gravity Workshop should feel like:

```text
a bright magical STEM invention lab
a friendly gravity workshop
a physics experiment sandbox
a safe build-and-test environment
a hands-on K–5 science room
```

### Required Background Qualities

The background should support:

```text
open center build area
clear sandbox workspace
goal lines and target zones rendered dynamically
dynamic shapes and physics objects
gravity mode controls rendered dynamically
simulation controls rendered dynamically
inventory tray rendered dynamically
```

The background may include:

```text
warm cream work surfaces
soft sky-blue science glow
aqua/cyan gravity accents
soft workshop tools around the edges
floating safe science orbs
subtle ramp or block silhouettes
soft cosmic/science window glow
rounded lab furniture
tidy STEM workshop details
```

### Background Should Avoid

```text
baked-in UI
title text
readable labels
readable equations
fixed physics puzzles
fixed goal line
fixed target zone
fixed ball path
full simulation panels
adult engineering dashboards
characters blocking the gameplay area
dark sci-fi combat mood
scary black holes
destructive planets
explosions
weapons
lasers
missiles
coins
gems
cash
store/shop imagery
leaderboards
chat
```

### Gameplay Zones

Recommended layout zones:

```text
Top 15–20%:
Shared Game Shell top bar placement

Middle 60%:
main physics sandbox for shapes, obstacles, goal lines, target zones, stability feedback, and simulation

Bottom 20–25%:
inventory tray, simulation controls, instructions, assist prompts, progress strip
```

Codex should render gameplay objects dynamically over the background.

---

## 7. `sprite-sheet.png`

### File Path

```text
/assets/skills/gravity-workshop/sprite-sheet.png
```

### Purpose

The sprite sheet provides reusable isolated Gravity Workshop gameplay assets on a transparent background.

It should support the revised builder-sandbox model:

```text
shapes
building pieces
shape states
sandbox environment pieces
randomized inventory
gravity controls
simulation controls
physics feedback
success and retry effects
assist icons
progress icons
```

### Required Asset Groups

#### 7.1 Shape / Building Piece Assets

Include:

```text
square block
rectangle block
triangle wedge
circle / ball
ramp
flat platform
beam
connector piece
heavy block
lightweight block
```

Recommended state variants:

```text
default
selected
dragging
placed
stable
unstable
locked / snapped
retry highlight
completed / successful
```

Visual notes:

```text
rounded kid-safe STEM shapes
clear silhouettes
soft shadows
material differences where helpful
safe classroom physics feel
```

Avoid:

```text
dangerous projectiles
weapons
explosive objects
sharp/scary hazards
```

#### 7.2 Sandbox Environment / Puzzle Assets

Include:

```text
goal line
target zone
glowing platform
balance beam
support base
gap edge
wall obstacle
soft barrier
switch pad
gate
fragile-object stand
bridge anchor
```

These support puzzle types:

```text
stack_shapes
balance_platform
guide_ball
redirect_motion
activate_switch
support_structure
protect_object
bridge_gap
maintain_balance
chain_reaction
```

#### 7.3 Randomized Tool Inventory Assets

Include:

```text
inventory tray slot
selected tray slot
empty slot
remaining piece chip
shape-count chip
random piece token
available tool glow
used tool dim state
```

Important:

```text
Students should not always freely choose unlimited pieces.
Randomized or semi-randomized inventory is a core mechanic.
```

#### 7.4 Gravity Control Assets

The sprite sheet should support a three-preset gravity mode system:

```text
Freeze
Low Gravity
Earth Gravity
```

Include visual/iconic assets for:

```text
gravity control pill / segmented control shell
Freeze mode button state
Low Gravity mode button state
Earth Gravity mode button state
selected mode state
inactive mode state
hover / active state
disabled state
freeze icon
low gravity / floating icon
earth gravity / downward pull icon
gravity field ring icon
freeze aura
low-gravity float shimmer
earth-gravity pull glow
gravity mode indicator badge
```

These should mostly be visual/iconic containers, not baked text labels.

#### 7.5 Simulation Control Assets

Include:

```text
simulate / play button
reset button
replay button
pause simulation button
rotate button
remove object button
undo button
adjust build button
```

These controls support:

```text
build
simulate
observe
replay
adjust
retry
```

#### 7.6 Physics Feedback Assets

Include:

```text
falling motion trail
rolling trail
tipping arc
wobble cue
unstable shake cue
soft collision puff
bounce cue
stability glow
balanced platform glow
support-lock glow
structure-complete glow
```

Feedback should show:

```text
falling
rolling
tipping
wobbling
colliding
balancing
settling
support
stability
```

Avoid:

```text
explosions
danger flashes
destructive impact
harsh red failure
realistic destruction
```

#### 7.7 Success / Retry Feedback Assets

Include:

```text
goal reached glow
line-cross success burst
stable structure glow
machine activate glow
bridge completed glow
gentle retry shimmer
try-another-idea pulse
soft collapse cue
keep-going pulse
hint sparkle
```

Failure/retry should feel:

```text
experimental
gentle
recoverable
supportive
curious
```

not punishing.

#### 7.8 Assist / Accessibility Helper Assets

Include:

```text
larger objects icon
reduced gravity assist icon
highlighted target icon
stability hint icon
slower simulation icon
simplified puzzle icon
high contrast icon
reduced motion icon
touch-friendly placement icon
sound icon
```

#### 7.9 Progress / Helper Icons

Include:

```text
physics icon
builder icon
balance icon
gravity icon
structure icon
stability icon
goal icon
attempts icon
accuracy icon
XP / progress star
play again icon
return icon
```

Progress icons should communicate learning progress, not money or loot.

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
no readable equations
no full simulation dashboard
no coins/gems/cash
no wallet/store/shop
no loot chest
no public leaderboard/ranking
no chat
no combat items
no weapons
no enemies
no lasers
no missiles
no scary black holes
no destructive planets
no explosions
no harsh red failure visuals
no adult engineering control panels
```

---

## 8. `ui-state-sheet.png`

### File Path

```text
/assets/skills/gravity-workshop/ui-state-sheet.png
```

### Purpose

The UI state sheet shows the revised Gravity Workshop screen states for Codex planning and implementation.

It should reflect:

```text
randomized shape inventory
drag-and-drop building
Freeze / Low / Earth gravity modes
simulation
stability
gentle retry
assist controls
round summary
save behavior
```

### Expected Panels

```text
Start / Ready State
Puzzle Setup State
Random Shape Inventory State
Dragging / Placing Shape State
Build Complete / Ready to Simulate State
Gravity Simulation Running State
Stable Success State
Gentle Retry / Structure Falls State
Round Summary / Save State
```

### Core UI Rule

Gravity Workshop should present:

```text
Build → Freeze → Simulate Gravity → Observe → Adjust → Solve
```

not:

```text
aim with force arrow → launch → hit target
```

Force arrows or trajectory guides may appear as optional helper/advanced mechanics, but they should not be the primary methodology.

### Core UI Elements

#### Build UI

```text
sandbox area
goal line or target zone
obstacles / gaps / switches
randomized inventory tray
shape count chips
selected piece state
ghost placement preview
snap/placement guide
rotate/remove controls
```

#### Gravity UI

```text
Freeze mode
Low Gravity mode
Earth Gravity mode
gravity mode indicator
simulate button
pause simulation
reset
replay
adjust build
```

#### Feedback UI

```text
stable build success
structure held under gravity
goal reached
shape tipped
try another idea
hint / adjust build
soft retry shimmer
```

#### Summary UI

```text
Round Complete
XP Earned
Puzzles Completed
Structures Built
Attempts Used
Stability Score
Creativity Bonus
Efficiency Score
Shapes Used
Gravity Modes Used
Best Streak
Level Progress
Progress saved.
Progress will sync when available.
```

---

## 9. `interaction-state-diagram.png`

### File Path

```text
/assets/skills/gravity-workshop/interaction-state-diagram.png
```

### Purpose

The interaction-state diagram defines the revised Gravity Workshop state machine.

It should guide Codex on:

```text
route entry
profile/progress loading
grade context
puzzle generation
randomized inventory
build mode
Freeze gravity
drag-and-drop placement
placement validation
goal-proximity restrictions
gravity mode controls
simulation running
goal condition validation
stable success
gentle retry
hint/assist flow
pause/reset/replay
summary/save
cleanup
guardrails
```

### Required Flow Sections

```text
Route Entry / Setup Flow
Ready / Start Build Flow
Puzzle Generation Flow
Randomized Tool Inventory Flow
Build Mode / Freeze Gravity Flow
Placement Validation Flow
Build Complete / Ready to Simulate Flow
Gravity Mode Control Flow
Simulation Running Flow
Goal Condition Validation Flow
Stable Success Branch
Gentle Retry / Structure Falls Branch
Hint / Assist Flow
Pause / Reset / Replay Flow
End Round / Summary Flow
Supabase Save / Fail-Soft Flow
Cleanup / Route Exit Flow
```

---

## 10. Gravity Mode System

Gravity Workshop should use three primary gravity modes.

### Freeze

```text
gravity = 0
simulation paused for placement
objects do not fall
objects can be placed safely
default build mode
best for planning and construction
```

### Low Gravity

```text
gravity = 0.5 or product-defined low value
objects float or fall slowly
useful for experimentation
useful for assist settings
useful for advanced comparison puzzles
```

### Earth Gravity

```text
gravity = 1.0 or product-defined normal value
objects fall, roll, tip, collide, balance, and settle
main simulation test mode
```

### MVP Rule

For MVP, use three presets:

```text
Freeze
Low Gravity
Earth Gravity
```

Do not require a free analog gravity slider.

A free slider may be added later for advanced sandbox modes if product scope supports it.

---

## 11. Placement Validation Rules

When a student releases an object, Gravity Workshop should validate placement before accepting it.

### Required Checks

```text
object must stay inside build area
object cannot overlap locked obstacles
object cannot exceed available inventory count
object cannot be placed inside target zone
object cannot block required spawn area unless puzzle allows it
object cannot be placed outside level bounds
goal-triggering objects cannot be placed too close to end flag or target zone
```

### Valid Placement

If valid:

```text
place object
decrement inventory count
mark object as placed
allow rotate/remove/adjust
continue Build Mode
```

### Invalid Placement

If invalid:

```text
show soft purple placement shimmer
keep object in hand or return to inventory
show supportive copy
continue Build Mode
```

Suggested supportive copy:

```text
Try placing it inside the build area.
Move it away from the obstacle.
Place it farther back so your build can solve the challenge.
Start outside the goal zone. Build a way to reach it.
```

Avoid:

```text
Invalid
Wrong
Failed
Cheating
Bad placement
Not allowed
```

---

## 12. No Goal-Spoof Placement Rule

This is a required gameplay rule.

### Purpose

Prevent students from bypassing the physics puzzle by placing a sphere, ball, switch activator, fragile object, or other goal-triggering object directly beside or inside the end flag / target zone.

### Rule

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

then the game should check the object’s distance from:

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

Suggested supportive copy:

```text
Place it farther back so your build can solve the challenge.
Start outside the goal zone. Build a way to reach it.
```

### Important Distinction

Support pieces may be allowed near the goal if puzzle rules allow it.

Examples of support pieces:

```text
ramp
beam
triangle wedge
platform
connector
support block
bridge anchor
```

Goal-triggering objects should not be placed directly beside or inside the target.

### Suggested Config

```ts
type GravityWorkshopPlacementRules = {
  minDistanceFromGoalPx: number;
  restrictedGoalBufferRadiusPx: number;
  allowSupportPiecesNearGoal: boolean;
  allowGoalObjectNearGoal: boolean;
  allowGoalObjectInsideTargetZone: boolean;
};
```

Recommended default:

```ts
const defaultPlacementRules: GravityWorkshopPlacementRules = {
  minDistanceFromGoalPx: 120,
  restrictedGoalBufferRadiusPx: 96,
  allowSupportPiecesNearGoal: true,
  allowGoalObjectNearGoal: false,
  allowGoalObjectInsideTargetZone: false
};
```

Codex should adapt exact values to screen size, grade level, puzzle layout, and responsive scaling.

---

## 13. Puzzle Types

Recommended puzzle types:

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

### Puzzle Examples

#### Stack Shapes

```text
Use blocks and wedges to stack shapes above a goal line for 5 seconds.
```

#### Balance Platform

```text
Place supports so a platform stays level when gravity turns on.
```

#### Guide Ball

```text
Use ramps and blocks to help the ball roll into the target.
```

#### Redirect Motion

```text
Build a surface that redirects a falling or rolling object.
```

#### Activate Switch

```text
Build a path so a ball presses the switch pad.
```

#### Support Structure

```text
Use limited pieces to support a beam or bridge.
```

#### Protect Object

```text
Build a stable support so a fragile object does not fall.
```

#### Bridge Gap

```text
Use beams, platforms, and supports to bridge a gap.
```

#### Maintain Balance

```text
Balance objects on a platform for a required duration.
```

#### Chain Reaction

```text
Use simple shape placement to start a safe cause-and-effect motion sequence.
```

---

## 14. Grade-Based Difficulty

### K–1

Use:

```text
large shapes
simple stacking
simple balance
large targets
few pieces
few obstacles
Freeze and Earth Gravity only
no timer pressure
gentle visual hints
```

Puzzle examples:

```text
Stack two blocks.
Keep the block above the line.
Build a simple ramp for the ball.
```

### 2nd–3rd

Use:

```text
ramps
rolling balls
triangles and wedges
simple obstacles
support structures
basic low-gravity comparison
limited inventory
simple stability goals
```

Puzzle examples:

```text
Build a ramp to guide the ball.
Use a triangle to support the platform.
Bridge a small gap.
```

### 4th–5th

Use:

```text
multi-step builds
weight distribution
obstacle systems
efficiency challenges
stability duration goals
limited shape optimization
Low Gravity comparison
creative solution scoring
```

Puzzle examples:

```text
Build a support that holds for 8 seconds.
Use the fewest shapes to reach the target.
Compare Low Gravity and Earth Gravity.
Create a stable bridge across the gap.
```

---

## 15. Game-Specific Stats

Gravity Workshop should track stats for the shared XP / Round Summary System and Supabase Progress Layer.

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

## 16. Shared-System Integration

### Shared Game Shell Owns

```text
route wrapper
top bar
Back to Gaming
grade context
XP display
puzzle progress
current streak
sound control
assist access
pause control
pause modal
summary placement
save status placement where applicable
```

Do not create duplicate top bars.

### Gravity Workshop Owns

```text
physics sandbox
randomized tool inventory
drag-and-drop object placement
placement validation
No Goal-Spoof Placement Rule
gravity mode controls
simulation controls
goal lines and target zones
obstacles and locked pieces
physics simulation state
structure stability feedback
success/retry feedback
game-specific stats
```

### Accessibility / Assist Controls Owns

```text
Larger Objects
Reduced Gravity Mode
Highlighted Targets
Stability Hints
Slower Simulation
Simplified Puzzle
Reduced Motion
High Contrast
Sound
Touch-Friendly Controls
Practice Without Timer
Visual Support
```

### XP / Round Summary System Owns

```text
Round Complete
XP Earned
Puzzles Completed
Structures Built
Attempts Used
Stability Score
Creativity Bonus
Efficiency Score
Shapes Used
Gravity Modes Used
Best Streak
Level Progress
Play Again
Return to Gaming
Save Status
```

### Supabase Progress Layer Owns

```text
progress loading
round result saving
game_specific_stats persistence
sync-later fail-soft behavior
```

---

## 17. Accessibility Rules

Gravity Workshop should support or safely stub:

```text
larger objects
reduced gravity mode
highlighted targets
stability hints
slower simulation
simplified puzzle
reduced motion
high contrast
sound on/off
touch-friendly controls
practice without timer
visual support
```

### Reduced Motion

Reduced Motion should:

```text
disable excessive wobble loops
disable repeated particle effects
disable large success bursts
simplify rolling/falling trail effects
use static state highlights where possible
```

Reduced Motion should not make the game harder.

### High Contrast

High Contrast should:

```text
increase build-area boundaries
increase shape outlines
increase target-zone visibility
increase goal-line contrast
increase selected-object contrast
increase restricted-zone visibility
avoid relying only on color
```

### Touch-Friendly Controls

Touch-Friendly Controls should:

```text
increase draggable object hit areas
increase inventory tile sizes
increase rotate/remove button sizes
increase spacing between controls
make placement previews easier to see
```

---

## 18. Feedback Language Rules

Use supportive copy:

```text
Ready to build and test gravity?
Place shapes, turn on gravity, and see what happens.
These are your pieces for this challenge.
Place the shape where it can support the structure.
Ready to test your build?
Turn on gravity to see if it works.
Gravity is on. Watch what moves, rolls, or balances.
Stable build!
Your design worked!
Goal reached!
You tested gravity like an engineer!
Try another idea.
Almost — add support and test again.
Your shape tipped when gravity turned on.
Try a wider base.
Place it farther back so your build can solve the challenge.
Start outside the goal zone. Build a way to reach it.
Progress saved.
Progress will sync when available.
```

Avoid:

```text
Wrong
Failed
Bad build
Bad aim
Crash
Game Over
Cheating
Invalid
You lost
Physics failed
System error
Database error
Progress lost
```

Important:

```text
Failure is experimental feedback, not punishment.
Retries should not deduct XP.
Assist settings are private and never shame the student.
Save failure is fail-soft and never hides the summary.
```

---

## 19. Sound Direction

Sound should feel like:

```text
soft block placement
gentle snap guide
friendly build click
light simulation start chime
soft rolling sound
gentle wobble cue
calm success chime
supportive retry shimmer
friendly reset/replay tap
safe science workshop ambience
```

Avoid:

```text
explosions
crashes
danger alarms
sirens
combat sounds
weapons
lasers
missiles
horror sounds
black hole rumble
destruction sounds
cash register sounds
coins
gems
casino sounds
jackpot
failure buzzer
shame sounds
```

Sound must be optional and never required to understand gameplay.

---

## 20. Animation Direction

Animation should clarify:

```text
which object is selected
where the object can be placed
where the goal or restricted zone is
whether gravity is frozen, low, or earth-normal
what moved during simulation
what tipped or failed
what remained stable
what goal condition was met
how to adjust and try again
```

Recommended animation states:

```text
idle
ready
puzzle_setup
inventory_ready
shape_selected
dragging_shape
placement_preview
placement_valid
placement_invalid
placed
build_ready
gravity_freeze
gravity_low
gravity_earth
simulation_running
object_falling
object_rolling
object_tipping
structure_wobbling
structure_stable
goal_reached
gentle_retry
hint_active
paused
summary_transition
cleanup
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
```

---

## 21. Performance / Technical Notes

Gravity Workshop likely requires a physics layer, but it should stay MVP-friendly.

Recommended MVP physics support:

```text
gravity
collision detection
static and dynamic bodies
stacking
rotation
basic friction
basic mass
simple stability checks
object sleeping/settling
goal trigger zones
```

Avoid for MVP:

```text
advanced fluid simulation
rope simulation
destruction mechanics
hyper-realistic fracture
complex particle systems
full engineering simulation dashboard
advanced rigid-body tuning UI
```

Recommended architecture:

```text
GravityWorkshopGame
GravityWorkshopSandbox
GravityWorkshopInventory
GravityWorkshopShape
GravityModeControl
SimulationControls
PlacementValidator
GoalConditionEvaluator
StabilityMeter
HintSystem
RoundSummaryAdapter
useGravityWorkshopEngine
useGravityWorkshopPhysics
useGravityWorkshopInventory
useGravityWorkshopPlacementRules
useGravityWorkshopStats
```

Use existing project patterns and shared systems wherever possible.

---

## 22. Guardrails

Do not add:

```text
Keyboard Coach
keyboard panel
duplicate top bar
duplicate assist panel
duplicate round summary
new auth/profile/progress systems
coins
gems
cash
wallet
store
shop
loot chest
public leaderboard
ranking
chat
messaging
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
harsh red failure UI
Game Over failure screen
shame-based feedback
XP deduction for retries
adult engineering dashboard
complex simulation control panel
readable equations required for play
hyper-realistic dangerous physics
realistic destruction
raw backend errors shown to students
```

---

## 23. Active Asset Summary

Current active Gravity Workshop asset package:

```text
/assets/skills/gravity-workshop/background.png
/assets/skills/gravity-workshop/sprite-sheet.png
/assets/skills/gravity-workshop/ui-state-sheet.png
/assets/skills/gravity-workshop/interaction-state-diagram.png
/assets/skills/gravity-workshop/asset-manifest.md
```

Recommended next files:

```text
/assets/skills/gravity-workshop/animation-notes.md
/assets/skills/gravity-workshop/sound-notes.md
/assets/skills/gravity-workshop/reference/README.md
```

---

## 24. Final Implementation Note

The Gravity Workshop asset package is designed to guide Codex toward a clear, child-safe, accessible, reusable **Physics Builder / Gravity Sandbox** game.

The final implementation should:

```text
use Shared Game Shell
use Accessibility / Assist Controls
use XP / Round Summary System
use Supabase Progress Layer
use existing Gaming Hub integration
not use Keyboard Coach
not show a keyboard panel
render sandbox objects dynamically
generate randomized or semi-randomized inventories
start in Freeze mode
support Low Gravity and Earth Gravity modes
validate object placement before accepting it
enforce the No Goal-Spoof Placement Rule
allow support pieces near the goal when puzzle rules allow it
prevent goal-triggering objects from being placed directly inside or beside the goal
support Simulate / Reset / Replay / Adjust Build
track stability, attempts, shapes used, and gravity modes used
treat failed structures as experimental feedback
avoid XP deduction for retries
support hints and assist controls privately
save progress fail-soft
avoid duplicate shared UI
avoid monetization, combat, scary physics, adult dashboards, and shame-based feedback
```

```
```
