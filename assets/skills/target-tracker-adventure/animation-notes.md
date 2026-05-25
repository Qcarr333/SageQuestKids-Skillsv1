````markdown
# Target Tracker Adventure Animation Notes

**Game:** Target Tracker Adventure  
**Module:** Sage Quest Kids – Skills  
**File:** `/assets/skills/target-tracker-adventure/animation-notes.md`

**Related Assets:**

```text
/assets/skills/target-tracker-adventure/background.png
/assets/skills/target-tracker-adventure/sprite-sheet.png
/assets/skills/target-tracker-adventure/sprite-sheet-characters.png
/assets/skills/target-tracker-adventure/ui-state-sheet.png
/assets/skills/target-tracker-adventure/interaction-state-diagram.png
/assets/skills/target-tracker-adventure/asset-manifest.md
````

---

## 1. Purpose

This file defines animation and motion behavior for **Target Tracker Adventure**.

Target Tracker Adventure is a K–5 educational **mouse-movement, cursor tracking, click accuracy, reaction timing, target acquisition, focus, hand-eye coordination, and educational recognition game**.

The student follows a friendly moving character with the mouse cursor, keeps the cursor inside or near a tracking zone around that character, and clicks correct learning objects that the character drops along the path.

Core loop:

```text
Follow character
→ stay near tracking zone
→ character drops learning object
→ click correct object
→ collect / retry
→ increase skill
→ summarize progress
```

---

## 2. Animation Philosophy

Animation should feel:

```text
friendly
adventurous
safe
clear
readable
supportive
skill-building
playful but polished
premium K–5 edtech
```

Animation should not feel:

```text
combat-based
hunting-based
surveillance-based
dangerous
scary
punitive
chaotic
shame-based
```

The animation identity is:

```text
a friendly character-follow cursor-control game where students help collect learning objects along a safe adventure trail.
```

Not:

```text
a hunting, enemy tracking, weapon aiming, chase, theft, or survival game.
```

---

## 3. Core Animation Rule

Every animation should clarify one of these questions:

```text
Where is the moving character?
What direction is the character moving?
Is my cursor close enough to the character?
Did the character drop a learning object?
Which dropped object is active?
Did I click the correct object?
Was that object a distractor?
Is an object fading or expired?
Did my tracking accuracy improve?
Is the game getting slightly harder?
Can I keep going after a miss?
```

If animation does not improve clarity, reduce or remove it.

---

## 4. System Ownership

### Target Tracker Adventure owns

```text
moving character animation
directional character state changes
tracking zone movement
cursor-inside / cursor-outside feedback
object drop animation
dropped object active states
collectible hover / focus states
correct collection animation
incorrect / distractor animation
missed / expired object animation
difficulty ramp animation
hint animation
game-specific stat feedback
reduced-motion character behavior
```

### Shared Game Shell owns

```text
top bar
Back to Gaming
pause modal
shared sound / assist / pause access
shell transitions
```

### Accessibility / Assist Controls owns

```text
larger tracking zone
slower character
larger objects
longer object lifetime
fewer distractors
reduced movement
target highlight
high contrast
sound
visual support
touch-friendly targets
practice without timer
```

### XP / Round Summary System owns

```text
round summary reveal
XP earned display
level progress display
Play Again / Return to Gaming
save status display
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

Recommended game animation states:

```ts
type TargetTrackerAnimationState =
  | "idle"
  | "ready"
  | "round_setup"
  | "character_moving"
  | "character_direction_change"
  | "character_dropping_object"
  | "object_freshly_dropped"
  | "object_active"
  | "object_hover"
  | "object_collected_correct"
  | "object_clicked_incorrect"
  | "object_missed"
  | "object_fading"
  | "object_expired"
  | "cursor_inside_zone"
  | "cursor_outside_zone"
  | "tracking_success"
  | "tracking_guidance"
  | "difficulty_ramp"
  | "hint_active"
  | "assist_active"
  | "reduced_motion_static"
  | "paused"
  | "resumed"
  | "round_complete"
  | "summary_transition"
  | "cleanup";
```

Recommended character visual states:

```ts
type TargetTrackerCharacterVisualState =
  | "idle_front"
  | "idle_back"
  | "moving_right"
  | "moving_left"
  | "moving_up_away"
  | "moving_down_toward"
  | "moving_up_right"
  | "moving_up_left"
  | "moving_down_right"
  | "moving_down_left"
  | "dropping_object"
  | "happy_collected"
  | "surprised_missed"
  | "speed_up"
  | "reduced_motion_static";
```

Recommended object visual states:

```ts
type TargetTrackerObjectVisualState =
  | "freshly_dropped"
  | "active"
  | "hover"
  | "collected_correct"
  | "clicked_incorrect"
  | "missed"
  | "fading"
  | "expired"
  | "hint_highlighted"
  | "disabled";
```

---

## 6. Timing Guidelines

### Ready / Setup

```text
250ms–500ms
```

Use for:

```text
ready panel reveal
character preview reveal
Start Round button hover / press
soft adventure course glow
```

### Character Movement

```text
continuous during round
```

Character movement should run smoothly but remain predictable.

Recommended:

```text
30–60fps where practical
requestAnimationFrame loop if implementation supports it
CSS transform updates where possible
```

### Directional Sprite Swap

```text
80ms–180ms
```

Use a quick, readable state swap when direction changes.

Avoid flickering between directions too quickly.

### Tracking Zone Feedback

```text
100ms–250ms
```

Use for:

```text
cursor-inside pulse
cursor-outside soft guidance edge
tracking success pulse
tracking zone radius change
```

### Object Drop

```text
180ms–350ms
```

Use for:

```text
character drop state
small drop puff
learning object appears
object glow-in
```

### Collectible Hover / Focus

```text
80ms–160ms
```

Use for:

```text
hover glow
focus outline
slight object lift
touch-ready highlight
```

### Correct Collection

```text
150ms–350ms
```

Use for:

```text
collect pop
lime success glow
correct collection sparkle
object complete ring
small XP tick
```

### Incorrect / Distractor

```text
250ms–500ms
```

Use for:

```text
soft purple retry shimmer
gentle object shake or pulse
quiet attempt feedback
```

### Object Fade / Expire

```text
350ms–700ms
```

Use for:

```text
object opacity fade
soft dissolve
neutral timeout shimmer
```

### Difficulty Ramp

```text
400ms–900ms
```

Use for:

```text
speed-up cue
tracking-zone smaller cue
object-size change cue
new distractor cue
```

### Round Complete

```text
600ms–1000ms
```

Use for:

```text
character happy state
round complete glow
safe celebration burst
summary transition
```

---

## 7. Character Direction Animation

The dedicated character sheet includes multiple directional and state views for the moving characters. It documents front/back/side/diagonal movement, dropping-object states, happy collected reactions, missed-object reactions, speed-up states, and reduced-motion static poses. 

### Directional States

Use directional sprites for:

```text
moving right
moving left
moving up / away from user
moving down / toward user
moving up-right
moving up-left
moving down-right
moving down-left
```

### Direction Selection Rule

Recommended logic:

```ts
function getDirectionFromDelta(dx: number, dy: number): TargetTrackerCharacterVisualState {
  const absX = Math.abs(dx);
  const absY = Math.abs(dy);

  if (absX < 0.2 && absY < 0.2) return "reduced_motion_static";

  if (absX > absY * 1.5) {
    return dx > 0 ? "moving_right" : "moving_left";
  }

  if (absY > absX * 1.5) {
    return dy < 0 ? "moving_up_away" : "moving_down_toward";
  }

  if (dx > 0 && dy < 0) return "moving_up_right";
  if (dx < 0 && dy < 0) return "moving_up_left";
  if (dx > 0 && dy > 0) return "moving_down_right";
  return "moving_down_left";
}
```

### Visual Rules

```text
Moving up / away should show back/top/body orientation.
Moving down / toward should show more front/face.
Left and right should be clear side views.
Diagonal movement should be readable from the slightly elevated/isometric perspective.
```

Avoid:

```text
direction jitter
random spinning
unclear character orientation
aggressive chase posture
panic running
```

---

## 8. Character Movement Behavior

Character movement is the main cursor-follow skill.

Allowed movement patterns:

```text
horizontal_wave
gentle_diagonal
circular_path
figure_eight_path
checkpoint_path
```

### Younger Grades

Use:

```text
slow character
large character
simple paths
wide turns
few direction changes
longer object lifetime
larger tracking zone
```

### Older Grades

Use:

```text
moderately faster character
smaller tracking zone
more direction changes
shorter object lifetime
more distractors
still predictable paths
```

### Avoid

```text
chaotic bouncing
random teleporting
aggressive movement
impossible reaction timing
danger flashes
enemy chase behavior
```

---

## 9. Character Personality Animation

### Snail

```text
slow glide
soft body stretch
tiny motion trail
gentle shell bob
excellent early character
```

### Turtle

```text
steady step
stable body
large readable shape
calm movement
```

### Caterpillar

```text
soft inching wave
friendly segmented motion
cheerful beginner/mid pace
```

### Rabbit

```text
gentle hop
quick but safe movement
small bounce arc
```

### Fox

```text
smooth trot
friendly focused movement
light tail motion
```

### Bird

```text
small flap/glide
light movement
safe readable arc
```

### Snake

```text
friendly curved slither
smooth wave motion
not predatory
not scary
```

### Dragonfly

```text
quick hover drift
gentle wing shimmer
agile but safe
```

### Comet

```text
smooth streaking arc
cute face
light trail
advanced but friendly
```

### Robot Drone

```text
hover bob
small propeller tilt
friendly screen face
advanced but cute
```

---

## 10. Tracking Zone Animation

### Purpose

Show whether the student is following the moving character closely enough.

### Behavior

Tracking zone follows the character.

When cursor is inside zone:

```text
show cyan/aqua tracking zone
show lime success pulse
increment successful tracking time
soft sparkle may appear
```

When cursor is outside zone:

```text
show soft purple edge
show gentle guidance cue
do not flash harshly
do not punish visually
```

### Tracking Zone Size Changes

When difficulty increases:

```text
tracking zone may shrink slightly
use gentle transition
show warm gold focus cue
avoid sudden snap shrink
```

### Reduced Motion

Use:

```text
static ring
minimal glow change
no pulsing loop
clear outline state
```

Avoid:

```text
crosshairs
weapon lock-on
hunting reticles
military target rings
danger warning rings
harsh red failure rings
```

---

## 11. Cursor Feedback Animation

### Purpose

Support computer-skills practice.

Allowed:

```text
friendly cursor glow
cursor-near-character indicator
cursor-follow trail
cursor-inside-zone sparkle
cursor-outside-zone soft hint
touch-friendly tap ring
trackpad-friendly hover glow
```

The cursor should feel like:

```text
a learning tool
a computer-skills control
a focus guide
```

Not:

```text
an aiming reticle
a weapon sight
a hunting scope
a surveillance pointer
```

### Hover / Focus

When hovering an object:

```text
increase object outline
show soft cyan glow
slightly lift object
increase hit-area clarity
```

Reduced Motion:

```text
static outline
no scale bounce
minimal glow
```

---

## 12. Object Drop Animation

### Purpose

Show that the character has left behind a learning object.

### Behavior

When drop timer triggers:

```text
character briefly enters dropping_object state
small drop sparkle or soft puff appears
learning object appears near character trail
object fades or pops in softly
object lifetime timer starts
```

The drop should feel like:

```text
trail clue
learning token
backpack learning supply
helper item
```

Not:

```text
money falling
loot drop
treasure drop
stealing
tricking the character
punishment
```

### Object Spawn Placement

Object should spawn:

```text
near the character trail
not directly under top bar
not hidden behind character
not outside readable area
not too close to other objects unless intentional
```

---

## 13. Dropped Object Active Animation

### Active State

Use:

```text
warm gold active ring
soft glow
clear label container
gentle idle shimmer
```

### Hover State

Use:

```text
cyan hover glow
slight lift
stronger outline
cursor/touch focus ring
```

### Hint-Highlighted State

Use:

```text
warm gold hint glow
soft pulse
optional arrow or glow trail
```

Avoid:

```text
rapid flashing
red warning
aggressive bounce
danger cue
```

---

## 14. Correct Collection Animation

### Purpose

Confirm that the student clicked the correct learning object.

### Behavior

When correct object is clicked:

```text
collect pop
lime success glow
correct collection sparkle
object complete ring
object fades out cleanly
current streak updates
objects collected updates
XP tick may appear if supported
character may briefly show happy_collected reaction
```

Suggested copy:

```text
Collected!
Nice click!
Great tracking!
Correct object!
Keep following!
```

### Visual Tone

```text
positive
quick
satisfying
not overwhelming
not currency-like
```

Avoid:

```text
coin burst
gem sparkle as currency
jackpot effect
loot reward
leaderboard trophy
enemy hit
weapon impact
```

---

## 15. Incorrect / Distractor Animation

### Purpose

Support retry after clicking an incorrect object or distractor.

### Behavior

```text
show soft purple retry shimmer
object may pulse gently
quietly update accuracy
reset or reduce streak according to product policy
continue round
optional hint after repeated misses
```

Suggested copy:

```text
Try the next object.
Almost — look for the matching one.
Keep following the character.
New object coming up!
```

### Avoid

```text
Wrong
Failed
Bad Click
You Missed
Game Over
You Lost
red X
buzzer visuals
danger warning
shame-based feedback
```

No XP deduction.

---

## 16. Missed / Expired Object Animation

### Purpose

Gracefully remove an uncollected object.

### Behavior

```text
object fades softly
optional neutral shimmer
missed object count updates quietly if policy counts it
new opportunity appears later
```

Suggested copy:

```text
Watch for the next object.
Keep following!
Another clue is coming.
```

Avoid:

```text
failure stamp
red warning
harsh penalty
alarm
Game Over
```

---

## 17. Cursor Tracking Success Animation

### Purpose

Reward staying close to the character.

### Behavior

When student maintains cursor inside tracking zone:

```text
tracking zone gives subtle lime pulse
follow-time meter may increase
best-follow streak may update
tracking accuracy improves
small success sparkle may appear occasionally
```

This should not fire constantly.

Use milestone-based celebration:

```text
5 seconds inside zone
10 seconds inside zone
personal best follow streak
high tracking accuracy threshold
```

Avoid:

```text
constant particles
overwhelming glow
casino-like streak effects
currency reward bursts
```

---

## 18. Difficulty Ramp Animation

### Purpose

Show the game is getting slightly more challenging.

Possible difficulty changes:

```text
character speed increases
object size decreases
object lifetime shortens
distractors appear
tracking zone radius decreases
movement complexity increases
drop frequency increases
```

### Visual Behavior

Use gentle cues:

```text
speed-up shimmer
small character speed line
tracking zone shrink transition
object size change preview
warm gold next-level glow
```

Suggested copy for UI, not baked into sprites:

```text
Speed up!
Smaller objects!
New distractors!
Great tracking!
```

Avoid:

```text
danger warnings
red alerts
panic effects
threatening countdown
aggressive speed lines
```

Difficulty should remain fair and assist-aware.

---

## 19. Hint Animation

### Purpose

Help the student continue without shame.

Hint types:

```text
highlight correct object
enlarge next object
slow character
enlarge tracking zone
show objective reminder
reduce distractors
extend object lifetime
reduce movement
show path cue
```

Visual treatment:

```text
warm gold hint glow
soft object outline
small trail sparkle
tracking-zone guidance pulse
objective reminder pulse
```

Avoid:

```text
Easy Mode labels
Bad Clicker Help
penalty warning
remedial cue
public assist label
```

---

## 20. Assist Setting Animation

Assist settings should never shame the student.

### Larger Tracking Zone

```text
increase tracking zone radius
show gentle ring expansion
```

### Slower Character

```text
reduce character speed
smooth transition to slower movement
```

### Larger Objects

```text
increase dropped object size
increase hit radius
```

### Longer Object Lifetime

```text
extend object timer
slow fade behavior
```

### Fewer Distractors

```text
reduce distractor spawn rate
remove extra distractors at next safe moment
```

### Reduced Movement

```text
use simpler movement paths
reduce bobbing, blur, and quick turns
```

### Target Highlight

```text
strengthen correct object outline
add soft hint glow
```

### High Contrast

```text
increase outlines
increase object-background separation
increase tracking-zone clarity
```

### Touch-Friendly Targets

```text
larger hit areas
more spacing
fewer simultaneous objects
```

### Practice Without Timer

```text
remove or soften timer pressure
avoid timeout-punishment language
```

---

## 21. Reduced Motion Rules

Reduced Motion is required.

When enabled, reduce or disable:

```text
motion blur
constant bobbing
rapid character direction effects
trail particles
pulsing tracking rings
object pop bounce
large success bursts
speed-line effects
continuous sparkle loops
```

Replace with:

```text
static character pose where needed
simple directional state swaps
static tracking zone
clear object outlines
static success border
static retry shimmer
minimal opacity fade
simple path cue
```

Reduced Motion should not make the game harder.

---

## 22. High Contrast Rules

High Contrast should improve readability.

When enabled:

```text
increase tracking-zone outline
increase cursor-inside / cursor-outside distinction
increase dropped object outlines
increase correct / distractor distinction
increase instruction panel contrast
increase object label readability
avoid color-only state differences
```

State should be readable through:

```text
shape
outline
icon
border
position
copy
pattern
```

---

## 23. Pause / Resume Animation

### Pause

When paused:

```text
Shared Game Shell sets isPaused = true
pause round timer
pause character movement
pause drop timers
pause object lifetimes
freeze active collectibles
show shared pause modal
```

Visual treatment:

```text
scene dims slightly
character freezes
tracking zone freezes
objects freeze
shared pause modal appears
```

### Resume

When resumed:

```text
resume timer
resume character movement
resume drop timers
resume object lifetimes
preserve active objects where appropriate
continue gameplay safely
```

Avoid:

```text
clearing objects unexpectedly
teleporting the character
changing the objective unexpectedly
resetting the round unintentionally
```

---

## 24. Round Complete Animation

### Purpose

Celebrate successful practice safely.

When round timer ends or goal is complete:

```text
stop character movement
stop object drops
clear active objects
show character happy state
show safe round-complete glow
calculate stats
transition to shared summary
```

Visual treatment:

```text
small sparkle
warm success glow
friendly character celebration
soft path completion cue
```

Avoid:

```text
jackpot
coin shower
loot chest
combat victory
enemy defeat
overwhelming fireworks
```

---

## 25. Summary Transition Animation

Summary display should be handled by XP / Round Summary System if available.

Before summary:

```text
stop character movement
finish or cancel object animations
clear active objects
build game-specific stats
```

Then:

```text
show shared summary
show save status
keep Play Again available
keep Return to Gaming available
```

If save fails:

```text
do not show error animation
do not show raw backend error
show fail-soft sync-later state
```

Student-facing status:

```text
Progress saved.
Progress will sync when available.
```

---

## 26. Performance Rules

Target Tracker Adventure animation should remain lightweight.

Prioritize:

```text
responsive cursor tracking
smooth character movement
clear tracking-zone feedback
readable dropped objects
clean click collection feedback
predictable object lifetime fade
simple difficulty-ramp cues
timer cleanup
reduced-motion branch
high-contrast branch
touch-friendly hit targets
```

Avoid:

```text
large particle systems
continuous full-scene animations
complex physics engine
enemy AI
combat systems
projectiles
procedural world generation
advanced pathfinding
expensive per-frame layout recalculation
```

Recommended implementation:

```text
requestAnimationFrame for character position and cursor-distance tracking
CSS transforms for character movement where possible
state-driven visual classes
sprite/state swaps for character direction
small effect sprites for drops and collection
timer cleanup on pause/unmount
reduced-motion conditional branch
high-contrast conditional branch
```

---

## 27. Suggested Animation Config

```ts
type TargetTrackerAnimationConfig = {
  reducedMotion: boolean;
  highContrast: boolean;
  largerTrackingZone: boolean;
  slowerCharacter: boolean;
  largerObjects: boolean;
  longerObjectLifetime: boolean;
  fewerDistractors: boolean;
  reducedMovement: boolean;
  targetHighlight: boolean;
  touchFriendlyTargets: boolean;
  practiceWithoutTimer: boolean;

  enableCharacterBob: boolean;
  enableCharacterMotionBlur: boolean;
  enableTrackingZonePulse: boolean;
  enableCursorTrail: boolean;
  enableDropSparkle: boolean;
  enableCollectPop: boolean;
  enableSuccessSparkle: boolean;
  enableRetryShimmer: boolean;
  enableObjectFade: boolean;
  enableDifficultyCue: boolean;
  enableHintGlow: boolean;

  readyRevealMs: number;
  directionSwapMs: number;
  trackingFeedbackMs: number;
  objectDropMs: number;
  objectHoverMs: number;
  correctCollectMs: number;
  retryFeedbackMs: number;
  objectFadeMs: number;
  difficultyRampMs: number;
  roundCompleteMs: number;
  summaryTransitionMs: number;
};
```

Recommended default:

```ts
const targetTrackerAnimationDefaults: TargetTrackerAnimationConfig = {
  reducedMotion: false,
  highContrast: false,
  largerTrackingZone: false,
  slowerCharacter: false,
  largerObjects: false,
  longerObjectLifetime: false,
  fewerDistractors: false,
  reducedMovement: false,
  targetHighlight: true,
  touchFriendlyTargets: false,
  practiceWithoutTimer: false,

  enableCharacterBob: true,
  enableCharacterMotionBlur: true,
  enableTrackingZonePulse: true,
  enableCursorTrail: true,
  enableDropSparkle: true,
  enableCollectPop: true,
  enableSuccessSparkle: true,
  enableRetryShimmer: true,
  enableObjectFade: true,
  enableDifficultyCue: true,
  enableHintGlow: true,

  readyRevealMs: 400,
  directionSwapMs: 120,
  trackingFeedbackMs: 180,
  objectDropMs: 260,
  objectHoverMs: 120,
  correctCollectMs: 260,
  retryFeedbackMs: 450,
  objectFadeMs: 550,
  difficultyRampMs: 700,
  roundCompleteMs: 850,
  summaryTransitionMs: 700
};
```

Reduced-motion default:

```ts
const targetTrackerReducedMotionConfig: TargetTrackerAnimationConfig = {
  reducedMotion: true,
  highContrast: false,
  largerTrackingZone: false,
  slowerCharacter: false,
  largerObjects: false,
  longerObjectLifetime: false,
  fewerDistractors: false,
  reducedMovement: true,
  targetHighlight: true,
  touchFriendlyTargets: false,
  practiceWithoutTimer: false,

  enableCharacterBob: false,
  enableCharacterMotionBlur: false,
  enableTrackingZonePulse: false,
  enableCursorTrail: false,
  enableDropSparkle: false,
  enableCollectPop: false,
  enableSuccessSparkle: false,
  enableRetryShimmer: false,
  enableObjectFade: true,
  enableDifficultyCue: false,
  enableHintGlow: true,

  readyRevealMs: 120,
  directionSwapMs: 80,
  trackingFeedbackMs: 120,
  objectDropMs: 140,
  objectHoverMs: 80,
  correctCollectMs: 150,
  retryFeedbackMs: 160,
  objectFadeMs: 200,
  difficultyRampMs: 200,
  roundCompleteMs: 250,
  summaryTransitionMs: 180
};
```

---

## 28. Testing Checklist

### Character Movement

* [ ] Character appears clearly.
* [ ] Character moves predictably.
* [ ] Directional sprites update correctly.
* [ ] Front/back/side/diagonal states are readable.
* [ ] Movement does not feel chaotic.
* [ ] Younger grades use slower, simpler movement.
* [ ] Older grades remain fair even when faster.
* [ ] Reduced Motion reduces non-essential movement.

### Cursor Tracking Zone

* [ ] Tracking zone follows character.
* [ ] Cursor-inside state is visible.
* [ ] Cursor-outside state is supportive.
* [ ] Tracking accuracy updates.
* [ ] Successful tracking time updates.
* [ ] Zone size changes by grade or difficulty.
* [ ] Zone does not look like a weapon reticle.

### Dropped Objects

* [ ] Character drop state triggers.
* [ ] Dropped objects appear near the trail.
* [ ] Educational labels render dynamically.
* [ ] Objects remain readable.
* [ ] Objects avoid critical UI.
* [ ] Object lifetime works.
* [ ] Object fade is gentle.

### Click Validation

* [ ] Correct object click triggers collect feedback.
* [ ] Incorrect object click triggers gentle retry.
* [ ] Distractor click is handled safely.
* [ ] Empty click is handled safely.
* [ ] Expired object fades softly.
* [ ] Accuracy updates.
* [ ] Reaction time updates.
* [ ] Streak updates.
* [ ] No XP is deducted for retries.

### Difficulty Ramp

* [ ] Character speed can increase.
* [ ] Object size can decrease.
* [ ] Object lifetime can shorten.
* [ ] Distractors can appear.
* [ ] Tracking zone can shrink.
* [ ] Difficulty remains fair.
* [ ] Assist settings cap or reduce difficulty.

### Assist / Accessibility

* [ ] Larger Tracking Zone works or is safely stubbed.
* [ ] Slower Character works or is safely stubbed.
* [ ] Larger Objects works or is safely stubbed.
* [ ] Longer Object Lifetime works or is safely stubbed.
* [ ] Fewer Distractors works or is safely stubbed.
* [ ] Reduced Movement works.
* [ ] Target Highlight works or is safely stubbed.
* [ ] High Contrast works.
* [ ] Sound toggle works or is safely stubbed.
* [ ] Touch-Friendly Targets works or is safely stubbed.
* [ ] Practice Without Timer works or is safely stubbed.
* [ ] Assist settings do not shame the student.

### Pause / Resume / Summary

* [ ] Pause freezes timer.
* [ ] Pause freezes character movement.
* [ ] Pause freezes object drops.
* [ ] Pause freezes object lifetimes.
* [ ] Resume restores gameplay safely.
* [ ] Round complete clears active objects.
* [ ] Shared summary appears.
* [ ] Save status appears.
* [ ] Save failure is fail-soft.

### Guardrails

* [ ] No Keyboard Coach.
* [ ] No keyboard panel.
* [ ] No duplicate shared UI.
* [ ] No coins/gems/cash.
* [ ] No wallet/store/shop.
* [ ] No loot chest.
* [ ] No public leaderboard/ranking.
* [ ] No chat/messaging.
* [ ] No combat UI.
* [ ] No weapons.
* [ ] No bows/arrows as weapons.
* [ ] No traps.
* [ ] No enemies/monsters/predators.
* [ ] No hunting visuals.
* [ ] No surveillance visuals.
* [ ] No military targeting reticles.
* [ ] No stealing/theft framing.
* [ ] No angry character reactions.
* [ ] No Game Over failure screen.
* [ ] No shame-based feedback.
* [ ] No XP deduction for retries.
* [ ] No fixed educational answers baked into art.
* [ ] No fixed click targets baked into background.
* [ ] No raw backend errors shown to students.

---

## 29. Acceptance Criteria

Target Tracker Adventure animation is acceptable when:

```text
the moving character is easy to follow
directional character states are readable
the tracking zone clearly communicates cursor proximity
students can tell when they are inside or outside the zone
dropped objects are easy to identify and click
correct collection feels satisfying
misses feel recoverable
difficulty increases gradually and fairly
assist settings improve accessibility without shame
reduced motion meaningfully reduces non-essential motion
shared systems are not duplicated
guardrails are preserved
```

---

## 30. Final Direction

Target Tracker Adventure animation should feel like:

```text
a friendly character-follow computer-skills adventure where students keep the cursor near a moving character and collect correct learning objects along the trail.
```

It should not feel like:

```text
a hunting game, combat targeting game, enemy tracking game, monster chase, theft game, weapon aiming game, military targeting simulator, or punishment-based reflex test.
```

Use animation to support **cursor control, character following, click accuracy, reaction timing, target acquisition, educational recognition, accessibility, and confidence-building progress**.

```
```
