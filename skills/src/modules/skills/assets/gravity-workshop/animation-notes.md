````markdown
# Gravity Workshop Animation Notes

**Game:** Gravity Workshop  
**Module:** Sage Quest Kids – Skills  
**File:** `/assets/skills/gravity-workshop/animation-notes.md`

**Related Assets:**

```text
/assets/skills/gravity-workshop/background.png
/assets/skills/gravity-workshop/sprite-sheet.png
/assets/skills/gravity-workshop/ui-state-sheet.png
/assets/skills/gravity-workshop/interaction-state-diagram.png
/assets/skills/gravity-workshop/asset-manifest.md
````

---

## 1. Purpose

This file defines animation and motion behavior for **Gravity Workshop**.

Gravity Workshop is a K–5 educational **physics builder sandbox** game where students solve challenges by:

```text
receiving a randomized shape inventory
dragging shapes into a 2D sandbox
stacking, balancing, supporting, or redirecting objects
building with blocks, ramps, wedges, circles, platforms, beams, and connectors
using Freeze mode to build safely
turning on Low Gravity or Earth Gravity to test
observing falling, rolling, tipping, wobbling, collision, support, and stability
adjusting the build after retry feedback
solving the goal condition
```

Animation should make the build-test-revise loop clear:

```text
Build in Freeze mode
→ Validate placement
→ Simulate gravity
→ Observe physics
→ Succeed or adjust
→ Try again supportively
```

---

## 2. Animation Philosophy

Gravity Workshop animation should feel:

```text
curious
scientific
hands-on
safe
playful
inventive
readable
polished
experimental
K–5 appropriate
```

It should not feel:

```text
dangerous
destructive
punishing
space-combat themed
adult-engineering-heavy
scary
chaotic
failure-focused
```

The animation identity should be:

```text
a friendly STEM invention lab where students build, test, observe, and revise structures under gravity.
```

Motion should teach cause and effect without turning the game into a scary destruction simulator.

---

## 3. Core Motion Rule

Every animation should help answer one of these questions:

```text
What object did I select?
Where can I place it?
Is this placement allowed?
Is gravity frozen, low, or earth-normal?
What moved when gravity turned on?
What stayed stable?
What tipped or fell?
Did the structure solve the challenge?
How can I adjust and try again?
```

If an animation does not support gameplay clarity, reduce it or remove it.

---

## 4. System Ownership

### Gravity Workshop owns

```text
sandbox object selection animation
dragging / ghost placement preview
snap guide / placement guide animation
placement valid and invalid feedback
randomized inventory state changes
gravity mode transitions
simulation start and stop transitions
object falling / rolling / tipping / wobbling motion
stability feedback
goal reached feedback
gentle retry / structure falls feedback
hint / guide animation
build reset / replay / adjust-build transitions
game-specific progress feedback
```

### Shared Game Shell owns

```text
top bar animation
Back to Gaming behavior
pause modal
shared sound / assist / pause access
shell layout transitions
```

### Accessibility / Assist Controls owns

```text
assist panel animation
larger objects
reduced gravity mode
highlighted targets
stability hints
slower simulation
simplified puzzle
reduced motion
high contrast
sound
touch-friendly controls
practice without timer
visual support
```

### XP / Round Summary System owns

```text
round summary reveal
XP earned display
level progress display
stat reveal
Play Again / Return to Gaming buttons
save-status display
```

### Supabase Progress Layer owns

```text
save result
sync-later state
fail-soft save behavior
```

Important:

```text
Do not show Keyboard Coach.
Do not show a keyboard panel.
Do not duplicate shared top bar, assist panel, pause modal, or round summary.
```

---

## 5. Core Animation States

Recommended state names:

```ts
type GravityWorkshopAnimationState =
  | "idle"
  | "ready"
  | "puzzle_setup"
  | "inventory_ready"
  | "shape_selected"
  | "dragging_shape"
  | "placement_preview"
  | "placement_valid"
  | "placement_invalid"
  | "placed"
  | "build_ready"
  | "gravity_freeze"
  | "gravity_low"
  | "gravity_earth"
  | "simulation_starting"
  | "simulation_running"
  | "object_falling"
  | "object_rolling"
  | "object_tipping"
  | "structure_wobbling"
  | "structure_stable"
  | "goal_reached"
  | "gentle_retry"
  | "hint_active"
  | "paused"
  | "resetting"
  | "replaying"
  | "adjust_build"
  | "summary_transition"
  | "cleanup";
```

Recommended object visual states:

```ts
type GravityWorkshopObjectVisualState =
  | "inventory"
  | "selected"
  | "dragging"
  | "ghost"
  | "valid_preview"
  | "invalid_preview"
  | "placed"
  | "locked"
  | "stable"
  | "unstable"
  | "falling"
  | "rolling"
  | "tipping"
  | "colliding"
  | "goal_triggered"
  | "disabled"
  | "high_contrast";
```

Recommended gravity mode visual states:

```ts
type GravityWorkshopGravityVisualState =
  | "freeze"
  | "low_gravity"
  | "earth_gravity"
  | "changing"
  | "disabled";
```

---

## 6. Timing Guidelines

### Ready / Start

```text
250ms–500ms
```

Use for:

```text
start panel reveal
shape preview reveal
gravity mode preview
Start Build button hover/press
```

### Puzzle Setup

```text
350ms–700ms
```

Use for:

```text
sandbox appearing
goal line appearing
obstacles appearing
instruction card appearing
inventory tray appearing
```

### Shape Selection

```text
100ms–220ms
```

Use for:

```text
selected tool glow
inventory tile lift
selected-object outline
```

### Drag / Placement Preview

```text
immediate to 120ms
```

Use for:

```text
ghost preview
snap guide
valid / invalid preview state
```

### Placement Accepted

```text
150ms–300ms
```

Use for:

```text
object settling into place
inventory count decrement
placed state glow
```

### Placement Blocked

```text
250ms–500ms
```

Use for:

```text
soft purple invalid shimmer
restricted-zone cue
return-to-inventory motion
supportive message reveal
```

### Gravity Mode Change

```text
200ms–450ms
```

Use for:

```text
Freeze selected
Low Gravity selected
Earth Gravity selected
gravity mode control transition
gravity aura shift
```

### Simulation Start

```text
250ms–600ms
```

Use for:

```text
Simulate button press
build lock transition
gravity activation glow
object physics begins
```

### Physics Motion

Use physics-timestep-driven motion.

Visual feedback can include:

```text
falling trail: 150ms–500ms
rolling trail: 250ms–900ms
wobble cue: 300ms–800ms
tipping arc: 300ms–900ms
collision puff: 120ms–300ms
```

### Stable Success

```text
500ms–1000ms
```

Use for:

```text
stability glow
goal reached glow
structure-complete sparkle
XP/streak pulse
```

### Gentle Retry

```text
500ms–1200ms
```

Use for:

```text
soft collapse cue
retry shimmer
show what tipped/fell
Adjust Build prompt
```

### Summary Transition

```text
500ms–900ms
```

Use for:

```text
physics settles
round-complete transition
shared summary reveal
```

---

## 7. Easing Guidelines

Use calm, clear easing.

Recommended:

```text
ease-out
ease-in-out
cubic-bezier(0.22, 1, 0.36, 1)
cubic-bezier(0.16, 1, 0.3, 1)
```

Avoid:

```text
aggressive bounce
screen shake
violent impact motion
rapid flashing
alarm pulses
explosive bursts
chaotic physics exaggeration
```

---

## 8. Ready / Start State Animation

### Purpose

Introduce Gravity Workshop as a build-and-test physics game.

### Behavior

On ready screen:

```text
show soft workshop background
show Gravity Workshop title
show shape preview
show gravity mode preview
show Start Build button
```

Allowed:

```text
gentle glow around shape previews
soft gravity mode icon shimmer
subtle workshop light movement
```

Avoid:

```text
rocket launch countdown
space battle effects
black hole animation
danger lights
destructive physics preview
```

---

## 9. Puzzle Setup Animation

### Purpose

Clearly establish the puzzle goal.

### Behavior

When a puzzle loads:

```text
render sandbox bounds
render goal line / target zone
render obstacles / gap / switch if used
render instruction card
set gravity mode to Freeze
render randomized inventory tray
```

Visual treatment:

```text
goal line softly draws in
target zone gently pulses
obstacles fade in
instruction card slides in gently
gravity mode shows Freeze selected
```

Avoid:

```text
readable equations as required instructions
complex simulation dashboard
adult engineering grid overload
```

---

## 10. Randomized Inventory Animation

### Purpose

Show students their limited tool set.

### Behavior

When inventory appears:

```text
shape tiles appear in tray
shape-count chips appear
available pieces are clear
used pieces dim after placement
remaining count updates
```

Visual treatment:

```text
gentle tile pop-in
small count-chip update
teal selected slot glow
used tool dim state
```

Avoid:

```text
loot chest reveal
card-pack opening
casino reward animation
coin/gem sounds or visuals
```

Important:

```text
Inventory should feel like a design challenge, not a reward economy.
```

---

## 11. Shape Selection Animation

### Purpose

Show which object the student is about to place.

### Behavior

When a shape is selected:

```text
inventory tile lifts slightly
selected shape receives teal outline
sandbox may show valid build area
shape count remains visible
```

Visual treatment:

```text
teal selection glow
soft lift
clear outline
cursor/touch-follow preparation
```

Avoid:

```text
weapon targeting
combat reticle
danger lock-on
```

---

## 12. Dragging / Ghost Placement Animation

### Purpose

Help students understand where an object will be placed.

### Behavior

While dragging:

```text
object follows pointer/touch
ghost preview appears in sandbox
valid placement uses warm gold or teal guide
invalid placement uses soft purple guide
snap guide appears near compatible surfaces
goal line / target stays visible
```

Visual treatment:

```text
semi-transparent ghost object
dashed placement outline
warm gold snap guide
teal valid preview
soft purple invalid preview
```

Avoid:

```text
harsh red invalid flashing
error buzz animation
screen shake
```

Important:

```text
No failure occurs while dragging.
Placement is only evaluated when the object is released or committed.
```

---

## 13. Placement Validation Animation

### Purpose

Accept or block placement clearly and gently.

### Validation checks:

```text
inside build area
not overlapping locked obstacles
inventory count available
not inside target zone
not blocking required spawn area unless allowed
not outside level bounds
goal-triggering object not too close to end flag / target zone
```

### Valid placement

When valid:

```text
object settles into place
small support-lock or placement glow appears
inventory count decrements
rotate/remove controls appear if selected
```

Visual treatment:

```text
soft snap
light shadow settle
small teal-to-gold confirmation
```

### Invalid placement

When invalid:

```text
show soft purple placement shimmer
show valid boundary hint
keep object in hand or return to inventory
show supportive copy
```

Suggested copy:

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

## 14. No Goal-Spoof Placement Rule Animation

### Purpose

Prevent students from bypassing the physics challenge by placing the ball/sphere directly beside the goal.

### Applies to

```text
ball
sphere
rolling object
fragile object
switch activator
target object
goal-triggering object
```

### Behavior

If a goal-triggering object is released too close to:

```text
end flag
target zone
goal trigger
switch trigger
goal completion area
```

then:

```text
block placement
show soft no-build buffer
show supportive copy
return object to last valid preview or inventory
```

### Visual treatment

Use:

```text
soft gold valid build boundary
soft purple blocked-placement shimmer
dashed no-build buffer around goal
gentle arrow pointing farther back
```

Suggested copy:

```text
Place it farther back so your build can solve the challenge.
Start outside the goal zone. Build a way to reach it.
```

Important distinction:

```text
Support pieces may be placed near the goal if puzzle rules allow it.
Goal-triggering objects should not be placed directly beside or inside the target.
```

Avoid:

```text
Cheating
Blocked
Invalid
Nope
red X
alarm
shame cue
```

---

## 15. Rotate / Remove / Adjust Animation

### Rotate

When rotating a selected shape:

```text
shape rotates in clear increments
ghost preview updates
snap guide recalculates
placement validity updates
```

Use:

```text
smooth 90-degree or configured step rotation
teal active outline
```

Avoid:

```text
continuous uncontrolled spinning
motion that makes placement unclear
```

### Remove

When removing:

```text
object fades or slides back to inventory
inventory count increments
sandbox updates
```

Use:

```text
soft return-to-tray motion
no punishment cue
```

### Adjust Build

When returning from simulation:

```text
gravity mode returns to Freeze
physics pauses
objects restore to editable state if product supports it
selected/placed states become editable
```

---

## 16. Build Ready / Simulate Button Animation

### Purpose

Show that the structure can be tested.

### Behavior

When one or more valid pieces are placed:

```text
Simulate button becomes active
Reset button remains available
Replay may be disabled until simulation has run
Gravity Mode remains Freeze until simulation starts
```

Visual treatment:

```text
Simulate button teal glow
placed structure receives subtle ready shimmer
instruction copy updates
```

Suggested copy:

```text
Ready to test your build?
Turn on gravity to see if it works.
```

Avoid:

```text
pressure countdown
urgent warning
danger tone
```

---

## 17. Gravity Mode Animation

Gravity modes are central to the revised methodology.

### Freeze Mode

Visual meaning:

```text
build safely
objects do not fall
physics is paused for placement
```

Animation:

```text
soft snowflake/freeze icon glow
still objects
calm static placement state
no falling or wobbling
```

### Low Gravity Mode

Visual meaning:

```text
objects float or fall slowly
useful for comparison and experimentation
```

Animation:

```text
soft float shimmer
slower downward movement
longer arc trails
gentle lift/hover particles
```

### Earth Gravity Mode

Visual meaning:

```text
normal simulation test
objects fall, roll, tip, collide, balance, settle
```

Animation:

```text
gravity pull glow
objects begin physics motion
falling / rolling / tipping feedback appears
stability meter begins
```

### Transition rule

When switching:

```text
Student changes gravity mode
→ Apply gravity mode safely
→ If Freeze, pause/hold simulation and allow placement
→ If Low or Earth, run or preview simulation depending on state
```

MVP recommendation:

```text
Use three presets: Freeze, Low Gravity, Earth Gravity.
Do not require a free analog gravity slider for MVP.
```

---

## 18. Simulation Start Animation

### Purpose

Signal the transition from building to testing.

### Behavior

On Simulate:

```text
lock build placement
hide or disable drag handles
apply selected gravity mode
start physics engine
start simulation timer
track stability and goal condition
```

Visual treatment:

```text
brief gravity pulse
sandbox shifts from build outlines to physics state
objects become active
stability meter appears
simulation controls update
```

Avoid:

```text
explosive start
danger alarm
rocket-launch visual
combat start cue
```

---

## 19. Physics Motion Animation

Physics motion should be readable and educational.

### Falling

Use:

```text
soft falling trail
clear downward movement
optional gravity pull glow
```

### Rolling

Use:

```text
subtle rolling trail
small rotation
path is visible but not overdone
```

### Tipping

Use:

```text
clear tipping arc
pivot point implied
soft wobble before falling
```

### Wobbling

Use:

```text
gentle wobble cue
stability meter change
soft orange/yellow caution if needed
```

### Collision

Use:

```text
small collision puff
soft contact sparkle
slight bounce
```

Avoid:

```text
explosions
destructive shattering
scary crash
screen shake
harsh red impact
realistic damage
```

---

## 20. Stability Meter Animation

### Purpose

Show whether the structure is holding.

### Behavior

During simulation:

```text
stability meter appears
meter increases or holds while structure stays stable
meter decreases or wobbles if structure tips
required duration may count up or down
```

Visual treatment:

```text
lime for stable
gold for caution
soft purple for retry state
clear numeric or bar progress if used
```

Avoid:

```text
harsh red danger meter
alarm warning
failure countdown
```

Stability should feel like observation, not punishment.

---

## 21. Goal Reached / Stable Success Animation

### Purpose

Confirm that the student’s design solved the challenge.

### Behavior

When goal condition is achieved:

```text
stop or settle simulation
show lime stability glow
show goal reached glow
show small structure-complete sparkle
update XP / streak / puzzle progress
offer Next Puzzle / Replay / Adjust Build
```

Suggested copy:

```text
Stable build!
Your design worked!
Goal reached!
You tested gravity like an engineer!
```

Visual treatment:

```text
lime success glow
soft gold celebration accents
small safe sparkle
goal zone pulse
stable structure halo
```

Avoid:

```text
coin burst
gem burst
cash reward
jackpot
loot chest
leaderboard jump
firework explosion
```

Success is learning progress, not currency.

---

## 22. Gentle Retry / Structure Falls Animation

### Purpose

Show what happened and invite revision.

### Behavior

If goal condition is not achieved:

```text
attempts_used + 1
show what moved / tipped / fell
show soft purple retry shimmer
keep goal visible
offer Hint / Adjust Build / Reset / Replay
return to Build Mode with Gravity Mode Freeze
```

Suggested copy:

```text
Try another idea.
Almost — add support and test again.
Your shape tipped when gravity turned on.
Try a wider base.
```

Visual treatment:

```text
soft purple shimmer
gentle collapse cue
dotted replay arc showing what moved
goal remains visible
Adjust Build button becomes prominent
```

Avoid:

```text
Wrong
Failed
Bad build
Bad aim
Crash
Game Over
red X
danger signs
explosions
destructive impact
harsh red outline
```

Important:

```text
Failure is experimental feedback, not punishment.
Retries should not deduct XP.
```

---

## 23. Hint / Guide Animation

### Purpose

Help students reason about the build.

### Hint types:

```text
highlight target area
show stability hint
show wider base suggestion
highlight valid build area
highlight no-build goal buffer
suggest using ramp
suggest using triangle support
suggest low gravity comparison
```

Visual treatment:

```text
warm gold highlight
dotted guide outline
soft target pulse
valid build area glow
gentle support cue
```

Suggested copy:

```text
Try a wider base.
A triangle can help support a beam.
Place the ball farther back and build a path to the goal.
Try Low Gravity to compare the motion.
```

Avoid:

```text
Easy Mode
Weak Mode
Bad Physics Help
Penalty warning
public assist label
```

Hints are private support tools.

---

## 24. Pause / Resume Animation

### Pause

When paused:

```text
Shared Game Shell sets isPaused = true
pause simulation timer
pause physics stepping
freeze object states
show shared pause modal
```

Visual treatment:

```text
sandbox dims slightly
object motion freezes
shared pause modal appears
```

### Resume

When resumed:

```text
resume physics if simulation was running
preserve gravity mode
preserve current object states
continue simulation if applicable
```

Avoid:

```text
resetting active build
changing gravity mode unexpectedly
clearing placed objects
```

---

## 25. Reset / Replay / Adjust Build Animation

### Reset

```text
clear placed objects
reset inventory
gravity mode returns to Freeze
return to Build Mode
```

Visual treatment:

```text
objects fade/slide back
inventory replenishes
sandbox clears
```

### Replay

```text
restore last built arrangement
re-run simulation
preserve inventory and build snapshot
```

Visual treatment:

```text
simulation rewinds softly
objects return to start arrangement
Replay button triggers motion again
```

### Adjust Build

```text
stop simulation
restore editable build state
gravity mode returns to Freeze
allow object editing
```

Visual treatment:

```text
physics trails fade
edit handles reappear
placed objects regain draggable outlines
```

---

## 26. Assist Setting Animation

Assist settings should never shame the student.

### Larger Objects

```text
increase shape size or hit area
increase inventory tile size
increase placement handles
```

### Reduced Gravity Mode

```text
make Low Gravity easier to access
slow object falling
support comparison learning
```

### Highlighted Targets

```text
increase target-zone glow
show goal line more clearly
```

### Stability Hints

```text
show wider base suggestion
show support triangle suggestion
highlight unstable contact point
```

### Slower Simulation

```text
slow physics stepping or visual playback
make cause-and-effect easier to observe
```

### Simplified Puzzle

```text
reduce obstacles
reduce number of required steps
increase target size
reduce inventory complexity
```

### Reduced Motion

```text
disable excessive trails
disable decorative particles
simplify object wobble
use static status highlights
```

### High Contrast

```text
strengthen outlines
increase target and restricted-zone visibility
make selected objects clear without relying only on color
```

### Touch-Friendly Controls

```text
increase drag targets
increase rotate/remove buttons
increase inventory spacing
```

---

## 27. Reduced Motion Rules

Reduced Motion is required.

When enabled, disable or simplify:

```text
looping object wobble
decorative particles
large success bursts
motion trails
repeated float shimmer
large collapse effects
```

Replace with:

```text
static selected outline
static placement preview
static valid/invalid border
simple fade transitions
simple stability state changes
minimal rolling/falling trails
```

Reduced Motion should not make the game harder.

---

## 28. High Contrast Rules

High Contrast should improve readability.

When enabled:

```text
increase build-area boundary contrast
increase shape outlines
increase goal-line contrast
increase target-zone contrast
increase selected-object contrast
increase restricted-zone contrast
avoid color-only feedback
```

State should be readable through:

```text
shape
outline
icon
position
copy
border
pattern
```

---

## 29. Performance Rules

Gravity Workshop animation should remain lightweight.

Prioritize:

```text
stable drag performance
clear placement validation
consistent physics stepping
safe pause/resume
clean reset/replay
minimal particles
simple collision feedback
responsive inventory updates
```

Avoid:

```text
large particle systems
continuous full-screen effects
expensive per-frame layout recalculation
hyper-realistic physics visuals
destruction simulation
complex lighting
```

Recommended implementation:

```text
state-driven visual classes
CSS transitions for UI states
physics engine handles simulation motion
single animation loop for physics
reduced-motion branch
high-contrast branch
timer cleanup on unmount
dispose physics world on route exit
```

---

## 30. Suggested Animation Config

```ts
type GravityWorkshopAnimationConfig = {
  reducedMotion: boolean;
  highContrast: boolean;
  largerObjects: boolean;
  reducedGravityMode: boolean;
  highlightedTargets: boolean;
  stabilityHints: boolean;
  slowerSimulation: boolean;
  simplifiedPuzzle: boolean;
  touchFriendlyControls: boolean;

  enableGhostPreview: boolean;
  enableSnapGuide: boolean;
  enablePlacementGlow: boolean;
  enableInvalidPlacementShimmer: boolean;
  enableGravityModeGlow: boolean;
  enableMotionTrails: boolean;
  enableWobbleCue: boolean;
  enableCollisionPuff: boolean;
  enableSuccessSparkles: boolean;
  enableRetryShimmer: boolean;

  readyRevealMs: number;
  puzzleSetupMs: number;
  shapeSelectMs: number;
  placementAcceptedMs: number;
  placementInvalidMs: number;
  gravityModeChangeMs: number;
  simulationStartMs: number;
  successFeedbackMs: number;
  retryFeedbackMs: number;
  summaryTransitionMs: number;
};
```

Recommended default:

```ts
const gravityWorkshopAnimationDefaults: GravityWorkshopAnimationConfig = {
  reducedMotion: false,
  highContrast: false,
  largerObjects: false,
  reducedGravityMode: false,
  highlightedTargets: false,
  stabilityHints: true,
  slowerSimulation: false,
  simplifiedPuzzle: false,
  touchFriendlyControls: false,

  enableGhostPreview: true,
  enableSnapGuide: true,
  enablePlacementGlow: true,
  enableInvalidPlacementShimmer: true,
  enableGravityModeGlow: true,
  enableMotionTrails: true,
  enableWobbleCue: true,
  enableCollisionPuff: true,
  enableSuccessSparkles: true,
  enableRetryShimmer: true,

  readyRevealMs: 400,
  puzzleSetupMs: 500,
  shapeSelectMs: 160,
  placementAcceptedMs: 220,
  placementInvalidMs: 400,
  gravityModeChangeMs: 300,
  simulationStartMs: 450,
  successFeedbackMs: 800,
  retryFeedbackMs: 900,
  summaryTransitionMs: 700
};
```

Reduced-motion default:

```ts
const gravityWorkshopReducedMotionConfig: GravityWorkshopAnimationConfig = {
  reducedMotion: true,
  highContrast: false,
  largerObjects: false,
  reducedGravityMode: false,
  highlightedTargets: false,
  stabilityHints: true,
  slowerSimulation: false,
  simplifiedPuzzle: false,
  touchFriendlyControls: false,

  enableGhostPreview: true,
  enableSnapGuide: true,
  enablePlacementGlow: true,
  enableInvalidPlacementShimmer: false,
  enableGravityModeGlow: false,
  enableMotionTrails: false,
  enableWobbleCue: false,
  enableCollisionPuff: false,
  enableSuccessSparkles: false,
  enableRetryShimmer: false,

  readyRevealMs: 120,
  puzzleSetupMs: 160,
  shapeSelectMs: 100,
  placementAcceptedMs: 120,
  placementInvalidMs: 150,
  gravityModeChangeMs: 120,
  simulationStartMs: 150,
  successFeedbackMs: 180,
  retryFeedbackMs: 180,
  summaryTransitionMs: 180
};
```

---

## 31. Testing Checklist

### Ready / Setup

* [ ] Ready state appears calmly.
* [ ] Start Build works.
* [ ] Puzzle setup renders sandbox, goal, obstacles, and inventory.
* [ ] Gravity mode defaults to Freeze.
* [ ] No Keyboard Coach appears.
* [ ] No keyboard panel appears.

### Inventory / Placement

* [ ] Randomized inventory appears.
* [ ] Shape counts are clear.
* [ ] Selecting a shape highlights it.
* [ ] Dragging shows ghost preview.
* [ ] Valid placement shows supportive guide.
* [ ] Invalid placement is gentle and recoverable.
* [ ] Inventory count decrements after valid placement.
* [ ] Rotate/remove controls work.
* [ ] No failure occurs during dragging.

### No Goal-Spoof Rule

* [ ] Ball/sphere cannot be placed directly beside end flag.
* [ ] Goal-triggering objects cannot be placed inside target zone.
* [ ] Support pieces can be placed near goal if puzzle allows it.
* [ ] Blocked placement uses supportive copy.
* [ ] No shame/error language appears.

### Gravity Modes

* [ ] Freeze mode stops objects from falling.
* [ ] Low Gravity makes objects fall/float slowly.
* [ ] Earth Gravity runs normal simulation.
* [ ] Gravity mode changes are visually clear.
* [ ] Three-preset gravity model works.
* [ ] No analog slider is required for MVP.

### Simulation

* [ ] Simulate locks placement.
* [ ] Physics starts when Simulate is pressed.
* [ ] Objects fall, roll, tip, collide, and settle.
* [ ] Stability meter updates.
* [ ] Goal condition checks run.
* [ ] Pause stops physics stepping.
* [ ] Resume continues correctly.
* [ ] Reset clears build and returns to Freeze.
* [ ] Replay re-runs last build.
* [ ] Adjust Build returns to editable Freeze mode.

### Success / Retry

* [ ] Stable success uses lime feedback.
* [ ] Goal reached feedback is clear.
* [ ] Retry uses soft purple shimmer.
* [ ] Retry shows what moved/tipped/fell.
* [ ] Retry returns to Build Mode.
* [ ] No XP is deducted.
* [ ] No Game Over appears.
* [ ] No destructive crash visuals appear.

### Assist / Accessibility

* [ ] Larger Objects works or is safely stubbed.
* [ ] Reduced Gravity Mode works or is safely stubbed.
* [ ] Highlighted Targets works or is safely stubbed.
* [ ] Stability Hints work or are safely stubbed.
* [ ] Slower Simulation works or is safely stubbed.
* [ ] Simplified Puzzle works or is safely stubbed.
* [ ] Reduced Motion works.
* [ ] High Contrast works.
* [ ] Touch-Friendly Controls works or is safely stubbed.
* [ ] Assist settings do not shame the student.

### Guardrails

* [ ] No Keyboard Coach.
* [ ] No keyboard panel.
* [ ] No duplicate shared UI.
* [ ] No coins/gems/cash.
* [ ] No store/shop.
* [ ] No public leaderboard/ranking.
* [ ] No chat.
* [ ] No combat UI.
* [ ] No weapons/enemies.
* [ ] No lasers/missiles.
* [ ] No scary black holes.
* [ ] No destructive planets.
* [ ] No explosions.
* [ ] No harsh red failure UI.
* [ ] No shame-based feedback.
* [ ] No adult engineering dashboard.
* [ ] No realistic destruction.

---

## 32. Acceptance Criteria

Gravity Workshop animation is acceptable when:

```text
the randomized inventory is clear
shape selection is clear
dragging and ghost placement are clear
placement validation is gentle and understandable
the No Goal-Spoof Placement Rule is visually supported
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
guardrails are preserved
```

---

## 33. Final Direction

Gravity Workshop animation should feel like:

```text
a friendly physics invention lab where students build structures, turn on gravity, observe what happens, and revise their designs with confidence.
```

It should not feel like:

```text
a destruction simulator, space combat game, scary black-hole scene, adult physics dashboard, or punishment-based failure test.
```

Use animation to support **building, placement clarity, gravity experimentation, observation, stability, gentle retry, accessibility, and the build-test-revise loop**.

```
```
