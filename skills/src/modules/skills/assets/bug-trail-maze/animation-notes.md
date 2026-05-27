````markdown
# Bug Trail Maze Animation Notes

**Game:** Bug Trail Maze  
**Module:** Sage Quest Kids – Skills  
**File:** `/assets/skills/bug-trail-maze/animation-notes.md`  
**Related Assets:**

```text
/assets/skills/bug-trail-maze/background.png
/assets/skills/bug-trail-maze/sprite-sheet.png
/assets/skills/bug-trail-maze/ui-state-sheet.png
/assets/skills/bug-trail-maze/interaction-state-diagram.png
/assets/skills/bug-trail-maze/asset-manifest.md
````

**Related Shared Systems:**

```text
Shared Game Shell
Accessibility / Assist Controls
XP / Round Summary System
Supabase Progress Layer
```

---

## 1. Purpose

This file defines animation and motion behavior for the Sage Quest Kids Skills game **Bug Trail Maze**.

Bug Trail Maze is a K–5 educational mouse-control and pointer-tracking game where students guide a friendly bug through gentle garden trails, hover checkpoints, click targets, and smooth maze paths.

The animation goal is to help students understand:

```text
where the active trail is
where the bug is
where the next checkpoint is
whether the pointer is on the trail
when to hover steadily
when to click a target
how close they are to completing the trail
how to recover if they move off path
when the trail is complete
when assist settings are active
when gameplay is paused
when progress saves or syncs later
```

Animations should support pointer accuracy, hover control, click accuracy, hand-eye coordination, fine motor confidence, accessibility, and calm persistence.

---

## 2. Animation Philosophy

Bug Trail Maze animation should feel:

```text
magical
calm
friendly
playful
nature-based
skill-building
precision-focused
supportive
readable
forgiving
kid-safe
```

Bug Trail Maze animation should not feel:

```text
scary
punishing
combat-based
bug-smashing based
trap-based
maze-horror based
race-based
high-pressure
casino-like
leaderboard-driven
```

The core feel should be:

```text
a calm magical bug garden where the student helps a friendly bug follow a glowing trail with care and confidence.
```

---

## 3. Core Motion Rule

Animation should clarify pointer control and trail progress, not distract from mouse movement.

Every animation should help answer one of these questions:

```text
Where should I move?
Where is the active trail?
Is my pointer still on the path?
Where is the bug going?
Where is the next checkpoint?
Should I hover here?
Should I click this target?
How do I get back to the trail?
Did I complete the trail?
Did my support setting apply?
Did my progress save?
```

If an animation does not support one of those questions, keep it subtle or remove it.

---

## 4. System Ownership Rule

Bug Trail Maze owns mouse/pointer gameplay animation.

Shared systems own shared UI animation.

### Bug Trail Maze owns

```text
active trail glow
path overlay animation
bug movement
bug idle/active/retry/goal states
checkpoint activation
hover ring progress
click target feedback
off-path recovery shimmer
guide-light path back to trail
goal reached animation
game-specific visual feedback
```

### Shared Game Shell owns

```text
top bar
pause modal
shell layout transitions
Back to Gaming behavior
shared sound / assist / pause access
```

### Accessibility / Assist Controls owns

```text
assist settings panel
setting toggles
Wider Trail setting
Larger Targets setting
Slower Guide setting
Extra Path Glow setting
Show Checkpoint Hints setting
Reduced Motion setting
High Contrast setting
Practice Without Timer setting
Reduced Simultaneous Targets setting
preference save/sync-later status
```

### XP / Round Summary System owns

```text
round summary reveal
XP earned display
level progress display
stat reveal
Play Again / Return to Gaming buttons
save-status display inside summary
```

### Supabase Progress Layer owns

```text
save result
sync-later state
progress persistence
fail-soft save behavior
```

Important:

```text
Bug Trail Maze validates pointer movement, hover control, click targets, and path accuracy.
This is a mouse-control game.
Do not show Keyboard Coach.
Do not show a keyboard panel.
Off-path behavior is recoverable and fail-soft.
Assist settings never reduce XP.
Save failure is fail-soft.
Clicking is pointer accuracy practice, not bug-smashing or combat.
```

---

## 5. Motion Priority

Animation priority should be:

```text
1. active trail clarity
2. pointer / bug position clarity
3. checkpoint clarity
4. hover target clarity
5. click target clarity
6. off-path recovery clarity
7. accessibility
8. calm garden atmosphere
9. gameplay polish
```

Atmospheric particles, fireflies, sparkles, and garden glows should never interfere with the active path, pointer target, checkpoints, hover rings, click targets, or instruction text.

---

## 6. Recommended Timing Guidelines

### Ready / Start State

```text
250ms–500ms
```

Use for:

```text
start card reveal
inactive trail preview
friendly bug idle animation
soft guide-light preview
```

### Trail Overlay Reveal

```text
300ms–700ms
```

Use for:

```text
active trail fade-in
path glow activation
checkpoint placement
starting bug position
```

### Bug Movement

```text
continuous but gentle
```

Bug movement should follow pointer or guide logic smoothly, without snapping or racing.

Suggested smoothing:

```text
100ms–250ms interpolation for visual position
```

The game logic should not wait for decorative animation to validate pointer state.

### Checkpoint Activation

```text
200ms–400ms
```

Use for:

```text
checkpoint glow
hover ring activation
checkpoint focus cue
```

### Hover Progress Ring

```text
duration varies by grade and assist settings
```

Suggested baseline:

```text
K–1: 800ms–1200ms hover hold
2nd–3rd: 700ms–1000ms hover hold
4th–5th: 500ms–900ms hover hold
```

### Click Target Feedback

```text
150ms–350ms
```

Use for:

```text
target ring pulse
click confirmation
small success glow
```

### Off-Path Retry

```text
250ms–600ms
```

Use for:

```text
bug pause
soft purple retry shimmer
guide-light path back
supportive message reveal
```

### Goal Reached / Trail Complete

```text
700ms–1200ms
```

Use for:

```text
completed trail glow
goal checkpoint glow
friendly bug celebration
small garden sparkle
next trail loading cue
```

### Pause

```text
150ms–300ms
```

Use for:

```text
freeze pointer tracking
freeze bug movement
dim garden maze
show shared pause modal
```

### Round End Transition

```text
400ms–700ms
```

Use for:

```text
settle trail effects
freeze final state
transition to XP / Round Summary
```

---

## 7. Preferred Easing

Use soft, predictable easing.

Recommended:

```text
ease-out
ease-in-out
linear for guide-light trail timing when clarity matters
cubic-bezier(0.22, 1, 0.36, 1)
cubic-bezier(0.16, 1, 0.3, 1)
```

Bug movement should feel stable and easy to track.

Avoid:

```text
hard bounce
elastic bounce
aggressive overshoot
rapid flashing
screen shake
jarring snap
danger flashes
trap-style motion
racing-speed movement
```

Bug Trail Maze should feel guided and calm, not frantic or stressful.

---

## 8. Core Visual States

Bug Trail Maze should support or safely stub these animation states:

```ts
type BugTrailMazeAnimationState =
  | "idle"
  | "ready"
  | "trail_starting"
  | "trail_rendering"
  | "tracking_pointer"
  | "on_path"
  | "near_path_edge"
  | "off_path"
  | "returning_to_path"
  | "checkpoint_active"
  | "hovering_checkpoint"
  | "hover_complete"
  | "click_target_active"
  | "click_success"
  | "click_retry"
  | "goal_reached"
  | "trail_complete"
  | "next_trail_loading"
  | "paused"
  | "assist_changed"
  | "round_ending"
  | "summary_transition"
  | "reduced_motion"
  | "high_contrast"
  | "cleanup";
```

---

## 9. Ready / Start State Animation

### Purpose

The Ready state should introduce pointer control calmly.

### Default Behavior

Before the trail begins:

```text
background is calm
bug is visible and friendly
inactive trail preview may glow softly
Start Trail button is prominent
support toggles may be visible
no timer pressure is shown by default
```

### Visual Treatment

Allowed:

```text
soft bug idle blink
small antenna wiggle
gentle guide-light twinkle
inactive path glow
Start Trail button hover/press state
```

Avoid:

```text
race countdown
trap-door animation
danger warning
maze escape language
scary bug movement
bug panic animation
```

### Reduced Motion

When Reduced Motion is enabled:

```text
static bug pose
no antenna bounce loop
no firefly drift
no pulsing trail preview
button state changes only
```

---

## 10. Trail Start Animation

### Purpose

Trail start animation shows that pointer tracking has begun.

### Default Behavior

When the student selects Start Trail:

```text
initialize trail round / goal
choose grade-based trail challenge
build trail path
place checkpoints
place hover targets
place click targets if used
set segment and checkpoint indexes
render active trail overlay
begin pointer tracking
```

### Visual Treatment

Use:

```text
active trail fades in
first segment glows teal
first checkpoint appears gently
bug moves or appears at start point
instruction panel appears
```

### Avoid

Do not:

```text
start with a race horn
show “escape the maze”
show danger lights
show bug being chased
show failure timer pressure
```

---

## 11. Active Trail Animation

### Purpose

The active trail shows where the student should guide the pointer.

### Trail States

```ts
type BugTrailVisualState =
  | "inactive"
  | "active"
  | "completed"
  | "retry"
  | "hint"
  | "goal";
```

### Inactive Trail

```text
low-contrast garden path
soft muted glow
visible but secondary
```

### Active Trail

```text
teal / soft cyan path glow
clear border or edge
gentle lime guide accents
visible enough for pointer tracking
```

### Completed Trail

```text
gentle lime glow
small leaf sparkle
trail segment remains readable
```

### Retry Trail

```text
soft purple shimmer
guide-light route back to active path
no harsh red failure styling
```

### Hint Trail

```text
warm gold guide-light dots
subtle route preview
short-lived glow cue
```

### Goal Trail

```text
warm gold / lime glow
calm completion accents
no race finish line
```

---

## 12. Bug Movement Animation

### Purpose

The bug gives students a friendly visual anchor.

### Default Behavior

The bug may:

```text
follow the pointer along the active trail
move toward the current checkpoint
pause when off path
wait during hover checkpoints
celebrate gently at trail complete
```

### Visual Treatment

Use:

```text
small smooth glide
gentle bob only if reduced motion is off
friendly blink
subtle antenna movement
small happy pose at checkpoint
```

### Off-Path Behavior

When pointer leaves the path:

```text
bug pauses gently
bug may look toward the trail
bug does not panic
bug does not fall
bug does not get hurt
bug does not show fear
```

### Goal Behavior

When goal is reached:

```text
bug smiles
small celebration pose
tiny garden sparkle
warm goal glow
```

### Avoid

Do not use:

```text
bug squashing
bug damage
bug fear
bug crying
bug explosion
bug trapped
bug chased by enemies
bug falling into holes
```

The bug should always feel safe.

---

## 13. Pointer Tracking Animation

### Purpose

Pointer tracking feedback shows whether the student is controlling the mouse smoothly.

### Default Behavior

When pointer is on path:

```text
active path remains bright
trail flow / path accuracy updates
bug follows smoothly
current segment progress updates
```

### Near Path Edge

When pointer is close to path edge but not fully off:

```text
path edge may glow slightly brighter
small guide-light cue may appear
no warning language
```

### Off Path

When pointer leaves active path beyond threshold:

```text
soft purple retry state
bug pauses
guide-light route back appears
supportive message appears
no XP deduction
```

### Avoid

Do not use:

```text
red danger border
alarm pulse
screen shake
path collapse
failure explosion
Game Over screen
```

---

## 14. Path Accuracy Animation

### Purpose

Path accuracy feedback should show progress without pressure.

### Default Behavior

As the student follows the path:

```text
path accuracy meter updates
trail flow meter updates
completed segments glow gently
trail streak increases when applicable
```

### Visual Treatment

Use:

```text
smooth meter fill
lime/teal positive feedback
small completed segment glow
subtle progress dot movement
```

### Avoid

Do not show:

```text
public rank
leaderboard
red failure bar
punishment meter
shame meter
```

Path accuracy is a practice stat, not a public score comparison.

---

## 15. Checkpoint Activation Animation

### Purpose

Checkpoints show where the student should pause, hover, or transition.

### Checkpoint States

```ts
type BugTrailCheckpointState =
  | "upcoming"
  | "active"
  | "hovering"
  | "completed"
  | "retry"
  | "goal";
```

### Upcoming

```text
soft muted marker
small guide-light glow
```

### Active

```text
teal checkpoint glow
clear ring or flower marker
focus pulse if reduced motion is off
```

### Hovering

```text
hover progress ring fills
bug waits inside or near checkpoint
calm steady glow
```

### Completed

```text
lime glow
small checkpoint sparkle
trail segment advances
```

### Retry

```text
soft purple shimmer
ring remains visible
supportive cue remains calm
```

### Goal

```text
warm gold / lime glow
larger completion ring
small garden sparkle
```

---

## 16. Hover Checkpoint Animation

### Purpose

Hover checkpoints help students practice steady pointer control.

### Default Behavior

When checkpoint is reached:

```text
activate hover ring
start hover timer
track whether pointer remains inside hover target
fill progress ring while pointer is inside
pause or slowly decay progress if pointer leaves
complete checkpoint when hold duration is met
```

### Visual Treatment

Use:

```text
teal active ring
lime progress fill
steady center glow
small “Hold steady.” message
“Nice control!” on completion
```

### If Pointer Leaves Target

Use:

```text
soft purple edge shimmer
progress pauses or decays slowly
message stays supportive
no XP loss
```

### Avoid

Do not use:

```text
Don’t move!
Failed!
Hold perfectly!
red error flash
buzzer-style visual
progress harshly resets instantly for young grades
```

Hover control should feel supportive, not strict.

---

## 17. Click Target Animation

### Purpose

Click target animation supports pointer accuracy practice.

### Default Behavior

When click target appears:

```text
show active click target
student moves pointer over target
student clicks
validate whether click is inside target
```

### Visual Treatment

Use:

```text
glowing leaf or flower target
gentle ring pulse
larger beginner target where appropriate
smaller advanced target for older grades
lime glow on success
soft purple retry cue on miss
```

### Successful Click

```text
show “Great click!”
small target glow
click_targets_completed + 1
advance trail progress
```

### Missed Click

```text
show soft retry cue
keep target visible
no XP loss
allow retry
```

### Avoid

Do not use:

```text
weapon crosshair
military reticle
shooting target
bug-smashing target
hit marker
red X
combat flash
```

Clicking is pointer accuracy practice, not combat.

---

## 18. Off-Path / Gentle Retry Animation

### Purpose

Off-path animation should help the student recover.

### Default Behavior

When pointer leaves the active path:

```text
off_path_count + 1 if threshold exceeded
bug pauses gently
active trail remains visible
guide-light route back appears
supportive message appears
no XP deduction
wait for pointer to return
```

### Visual Treatment

Use:

```text
soft purple retry shimmer
warm gold guide-light dots back to trail
bug waiting calmly
active trail edge remains visible
small “Almost — guide the bug back to the trail.” message
```

### Return to Path

When pointer returns:

```text
restore teal/lime path glow
resume pointer tracking
continue current segment
bug resumes movement
```

### Avoid

Do not use:

```text
Wrong
Failed
You lost
Game Over
Off track
Mistake
red alert UI
screen shake
path collapse
bug panic
bug injury
```

Off-path behavior is recoverable and fail-soft.

---

## 19. Goal Reached / Trail Complete Animation

### Purpose

Goal reached is the main success moment.

### Default Behavior

When the final checkpoint is reached:

```text
complete final hover or click requirement if needed
trails_completed + 1
award trail completion XP
calculate path accuracy
calculate hover accuracy
calculate click accuracy
calculate best trail streak
show trail complete state
load next trail or end round
```

### Visual Treatment

Use:

```text
goal checkpoint glowing lime / warm gold
completed trail glow
friendly bug celebration pose
small garden sparkle burst
next trail loading cue
```

Suggested copy:

```text
Trail complete!
Great guiding!
You helped the bug reach the garden.
Next trail loading...
```

### Avoid

Do not use:

```text
winner podium
race finish banner
leaderboard reveal
treasure chest
coins
gems
cash
jackpot burst
public ranking
crowd applause pressure
```

Trail completion is skill growth, not racing, loot, or competition.

---

## 20. Next Trail Loading Animation

### Purpose

Next trail loading should transition smoothly to another path challenge.

### Default Behavior

If round continues:

```text
load next trail challenge
reset current segment / checkpoint index
render new active trail
continue round
```

### Visual Treatment

Use:

```text
small “Next trail loading...” cue
trail glow gently fades and reappears
bug returns to starting point or new trail start
checkpoint markers reconfigure
```

Avoid:

```text
long loading screen
race restart countdown
level-up store unlock
leaderboard reveal
```

---

## 21. Pause / Resume Animation

### Purpose

Pause animation should clearly freeze pointer tracking and trail progress.

### Default Behavior

On pause:

```text
Shared Game Shell sets isPaused = true
Bug Trail Maze freezes pointer tracking
timer pauses
bug movement freezes
checkpoint progress freezes
gameplay input disables
shared pause modal appears
```

### Visual Treatment

Use:

```text
background dim
frozen bug
frozen active trail
frozen hover ring if active
modal fade in
```

### Resume

On resume:

```text
modal closes
timer resumes
pointer tracking re-enables
current trail segment remains
current checkpoint progress remains
```

### Avoid

Do not:

```text
advance progress while paused
accept gameplay input while paused
reset active checkpoint unless restart is selected
show system error or warning overlay
```

---

## 22. Assist Settings Animation

### Purpose

Assist setting changes should apply immediately and supportively.

### Default Behavior

When assist settings change:

```text
Accessibility / Assist Controls updates local state immediately
Bug Trail Maze receives updated settings
Bug Trail Maze applies setting to current trail if safe
preference save happens separately
```

### Setting Effects

```text
Wider Trail → increase active path width
Larger Targets → increase hover/click target radius
Slower Guide → slow bug/guide movement
Extra Path Glow → brighten guide route
Show Checkpoint Hints → show next checkpoint beacon
Reduced Motion → remove bug bounce, particle trails, and path pulsing
High Contrast → strengthen path borders and target outlines
Practice Without Timer → hide or disable timer pressure
Reduced Simultaneous Targets → show one active target/checkpoint at a time
Sound → mute/unmute Bug Trail Maze sound hooks
```

### Visual Treatment

Use:

```text
simple setting transition
no shame label
no XP penalty cue
no public assist marker
```

Avoid:

```text
Easy Mode
Weak Mode
Bad at Mouse
Poor Control
Slow Learner
Remedial Mode
Assist penalty
lower XP warning
```

Assist settings never reduce XP.

---

## 23. Reduced Motion Rules

Reduced Motion is required.

When Reduced Motion is enabled, Bug Trail Maze should disable or simplify:

```text
bug bounce loops
antenna wiggle loops
moving firefly particles
particle-heavy trail effects
pulsing path loops
hover ring pulse loops
sparkle bursts
screen shake
rapid flashes
```

Replace with:

```text
static active path markers
direct state changes
simple fades
clear text
stable checkpoint rings
static guide-light path
short non-looping success cues
```

Reduced Motion should not make the game harder.

Recommended reduced-motion behavior:

```text
active trail changes state instead of pulsing
bug position updates smoothly without bounce
hover ring fills without looping glow
off-path recovery uses static guide-light dots
goal complete uses static glow plus text
```

---

## 24. High Contrast Rules

High Contrast should improve readability.

When High Contrast is enabled:

```text
increase active trail border contrast
increase checkpoint ring contrast
increase hover target contrast
increase click target contrast
increase bug outline clarity
increase instruction panel contrast
increase focus outlines
reduce decorative glow where it hurts clarity
avoid color-only feedback
```

State should be readable through:

```text
text
icon
border
layout
highlight
status copy
shape
```

Do not rely only on color.

---

## 25. Wider Trail Rules

When Wider Trail is enabled:

```text
increase path width
increase active trail hit area
increase visual trail width
make path boundaries clearer
preserve path shape and challenge intent
```

Recommended behavior:

```text
pathHitRadius = basePathHitRadius * 1.35
visualPathWidth = baseVisualPathWidth * 1.25
```

For K–1, wider trail may be enabled by default.

Important:

```text
Wider Trail is supportive.
Do not label it Easy Mode.
Do not reduce XP because it is enabled.
```

---

## 26. Larger Targets Rules

When Larger Targets is enabled:

```text
increase hover target radius
increase click target radius
increase checkpoint marker size
increase touch target size where relevant
preserve layout readability
```

Recommended behavior:

```text
targetRadius = baseTargetRadius * 1.3
hoverRadius = baseHoverRadius * 1.3
```

Avoid:

```text
targets overlapping heavily
targets covering instructions
targets covering the bug
target rings hiding the path
```

---

## 27. Slower Guide Rules

When Slower Guide is enabled:

```text
slow bug or guide movement
slow checkpoint preview timing
increase hover patience
reduce pressure
keep scoring fair
do not reduce XP
do not label as Easy Mode
```

Recommended behavior:

```text
guideSpeed = baseGuideSpeed * 0.75
hoverHoldDurationMs = baseHoverHoldDurationMs * 1.1
```

These can be adjusted through playtesting.

---

## 28. Extra Path Glow Rules

When Extra Path Glow is enabled:

```text
brighten active trail
show stronger guide-light route
increase next checkpoint cue
increase path boundary clarity
```

Use:

```text
teal path glow
warm gold guide-light dots
stronger edge outline
short route-back cue when off path
```

Avoid:

```text
overly bright glow that hides pointer/bug
flashing path effects
strobe-like route cues
```

---

## 29. Show Checkpoint Hints Rules

When Show Checkpoint Hints is enabled:

```text
show next checkpoint beacon
show subtle arrow or guide-light trail
show checkpoint type cue
show hover/click instruction earlier
```

Hints should remain:

```text
private
supportive
short
non-shaming
```

Avoid:

```text
public hint flags
penalty animations
remedial labels
```

---

## 30. Practice Without Timer Rules

When Practice Without Timer is enabled:

```text
remove or hide round timer pressure
allow challenge-count rounds
allow student to focus on pointer movement and control
continue tracking practice stats
continue awarding XP as progress if product model supports it
```

Do not show:

```text
lower score warning
reduced XP warning
practice penalty
public assist label
```

Practice Without Timer is a support setting, not a penalty.

---

## 31. Reduced Simultaneous Targets Rules

When Reduced Simultaneous Targets is enabled:

```text
show one active checkpoint or target at a time
hide or dim non-active targets
reduce visual clutter
prioritize current trail segment
prioritize active instruction
```

MVP recommendation:

```text
maxVisibleActiveTargets = 1
```

This setting should reduce overload without changing the educational objective.

---

## 32. Round End / Summary Transition

### Purpose

Round end should transition from gameplay to shared summary clearly.

### Default Behavior

At end round:

```text
stop pointer tracking
freeze current trail state
calculate XP earned
calculate path accuracy
calculate hover accuracy
calculate click accuracy
calculate best trail streak
build Bug Trail Maze game_specific_stats
build SkillGameRoundResult
show XP / Round Summary System
attempt Supabase save
```

### Visual Treatment

Use:

```text
trail settles
bug pauses safely
goal glow remains soft
summary card transition handled by XP / Round Summary System
```

Avoid:

```text
Game Over screen
failure screen
rank reveal
leaderboard reveal
cash/coin reward animation
loot unlock animation
public race finish screen
```

---

## 33. Supabase Save / Fail-Soft Animation

Supabase save status is shown through shared systems.

Bug Trail Maze should not create a separate raw error display.

Student-facing statuses:

```text
Progress saved.
Progress will sync when available.
```

If save fails:

```text
preserve round summary
keep Play Again available
keep Return to Gaming available
do not show raw backend error
do not hide XP/stats
do not block gameplay
```

Avoid:

```text
Save failed.
Database error.
Progress lost.
Critical error.
```

Save failure is fail-soft.

---

## 34. Cleanup / Route Exit Animation

When exiting Bug Trail Maze:

```text
stop timers
stop pointer tracking loop
clear current trail
clear current bug position
clear active checkpoint
clear hover timer
clear click target
clear temporary pointer state
preserve saved preferences
preserve saved progress
navigate to Gaming Hub
```

Use a normal route transition from the Shared Game Shell.

Do not animate:

```text
bug failure
trail collapse
maze escape failure
danger screen
error screen
```

---

## 35. Sound Relationship

Bug Trail Maze animation should not depend on sound.

All feedback must be understandable visually.

Sound hooks should be optional and respect:

```text
soundEnabled
global mute
shared sound system
```

Animation and sound should coordinate, but sound should not be required.

Sound details belong in:

```text
/assets/skills/bug-trail-maze/sound-notes.md
```

---

## 36. Performance Rules

Bug Trail Maze animation should be lightweight and pointer-safe.

Prioritize:

```text
low-latency pointer tracking
accurate pointer position capture
stable path collision / distance calculation
readable active path states
smooth bug position updates
minimal rerenders
accessibility settings
```

Avoid:

```text
heavy particle systems
expensive per-frame DOM updates
large continuous background animation
large context updates every frame
blocking animations before pointer validation
complex physics systems
animation delays that distort path detection
```

Recommended implementation approaches:

```text
state-driven trail progress
requestAnimationFrame only for pointer/bug movement if needed
CSS transitions for UI state changes
performance.now() for timing where needed
memoized settings reads
reduced-motion branch
high-contrast CSS classes
limited particle count
path math kept separate from visual effects
```

---

## 37. Suggested Animation Config Types

Codex may use or adapt these types.

```ts
type BugTrailMazeAnimationConfig = {
  reducedMotion: boolean;
  highContrast: boolean;
  widerTrail: boolean;
  largerTargets: boolean;
  slowerGuide: boolean;
  extraPathGlow: boolean;
  showCheckpointHints: boolean;
  practiceWithoutTimer: boolean;
  reducedSimultaneousTargets: boolean;

  enableBugBounce: boolean;
  enableAntennaWiggle: boolean;
  enableTrailPulse: boolean;
  enableGuideLightParticles: boolean;
  enableCheckpointPulse: boolean;
  enableHoverRingPulse: boolean;
  enableSuccessSparkles: boolean;
  enableRetryShimmer: boolean;
  enableGoalSparkle: boolean;

  bugMoveSmoothingMs: number;
  trailRevealMs: number;
  checkpointActivateMs: number;
  hoverHoldDurationMs: number;
  clickFeedbackMs: number;
  retryFeedbackMs: number;
  goalCompleteMs: number;
  roundEndTransitionMs: number;
};
```

Recommended default:

```ts
const bugTrailMazeAnimationDefaults: BugTrailMazeAnimationConfig = {
  reducedMotion: false,
  highContrast: false,
  widerTrail: false,
  largerTargets: false,
  slowerGuide: false,
  extraPathGlow: false,
  showCheckpointHints: false,
  practiceWithoutTimer: false,
  reducedSimultaneousTargets: false,

  enableBugBounce: true,
  enableAntennaWiggle: true,
  enableTrailPulse: true,
  enableGuideLightParticles: true,
  enableCheckpointPulse: true,
  enableHoverRingPulse: true,
  enableSuccessSparkles: true,
  enableRetryShimmer: true,
  enableGoalSparkle: true,

  bugMoveSmoothingMs: 180,
  trailRevealMs: 500,
  checkpointActivateMs: 300,
  hoverHoldDurationMs: 900,
  clickFeedbackMs: 250,
  retryFeedbackMs: 400,
  goalCompleteMs: 900,
  roundEndTransitionMs: 600
};
```

Reduced-motion default:

```ts
const bugTrailMazeReducedMotionConfig: BugTrailMazeAnimationConfig = {
  reducedMotion: true,
  highContrast: false,
  widerTrail: false,
  largerTargets: false,
  slowerGuide: false,
  extraPathGlow: false,
  showCheckpointHints: false,
  practiceWithoutTimer: false,
  reducedSimultaneousTargets: false,

  enableBugBounce: false,
  enableAntennaWiggle: false,
  enableTrailPulse: false,
  enableGuideLightParticles: false,
  enableCheckpointPulse: false,
  enableHoverRingPulse: false,
  enableSuccessSparkles: false,
  enableRetryShimmer: false,
  enableGoalSparkle: false,

  bugMoveSmoothingMs: 120,
  trailRevealMs: 200,
  checkpointActivateMs: 150,
  hoverHoldDurationMs: 900,
  clickFeedbackMs: 150,
  retryFeedbackMs: 200,
  goalCompleteMs: 250,
  roundEndTransitionMs: 250
};
```

---

## 38. Suggested Gameplay Animation Types

```ts
type BugTrailMazeTrailType =
  | "straight_path"
  | "gentle_curve"
  | "s_curve"
  | "checkpoint_path"
  | "hover_hold_path"
  | "click_target_path"
  | "mixed_tracking_path"
  | "wide_beginner_trail"
  | "narrow_precision_trail"
  | "multi_checkpoint_maze";

type BugTrailVisualState =
  | "inactive"
  | "active"
  | "completed"
  | "retry"
  | "hint"
  | "goal";

type BugTrailCheckpointType =
  | "pass_through_checkpoint"
  | "hover_checkpoint"
  | "click_target_checkpoint"
  | "goal_checkpoint";

type BugTrailCheckpointState =
  | "upcoming"
  | "active"
  | "hovering"
  | "completed"
  | "retry"
  | "goal";

type BugTrailPointerState =
  | "outside_gameplay_area"
  | "on_path"
  | "near_path_edge"
  | "off_path"
  | "inside_hover_target"
  | "inside_click_target"
  | "goal_reached";

type BugTrailSegment = {
  id: string;
  trailType: BugTrailMazeTrailType;
  visualState: BugTrailVisualState;
  pathWidth: number;
  hitRadius: number;
  completed: boolean;
};

type BugTrailCheckpoint = {
  id: string;
  checkpointType: BugTrailCheckpointType;
  state: BugTrailCheckpointState;
  targetRadius: number;
  hoverHoldDurationMs?: number;
  hoverProgressMs?: number;
  completed: boolean;
};
```

---

## 39. Testing Checklist

### Ready / Start

* [ ] Start state appears calmly.
* [ ] Friendly bug preview is visible.
* [ ] Trail preview is visible but inactive.
* [ ] Start Trail button works.
* [ ] Reduced Motion / Larger Targets / Practice Mode toggles are clear if shown.

### Trail Setup / Generation

* [ ] Grade-based trail challenge is selected.
* [ ] Trail path is built.
* [ ] Checkpoints are placed.
* [ ] Hover targets are placed where applicable.
* [ ] Click targets are placed where applicable.
* [ ] Active trail overlay appears.
* [ ] Pointer tracking starts only after trail begins.

### Active Pointer Tracking

* [ ] Pointer position is captured correctly.
* [ ] Distance to active path is calculated.
* [ ] On-path state is detected.
* [ ] Off-path state is detected with threshold forgiveness.
* [ ] Bug position updates smoothly.
* [ ] Trail flow / path accuracy updates.
* [ ] Active trail remains clear.
* [ ] No Keyboard Coach appears.
* [ ] No keyboard panel appears.

### Checkpoint / Hover

* [ ] Active checkpoint is obvious.
* [ ] Hover ring appears.
* [ ] Hover progress fills while pointer stays inside.
* [ ] Hover progress pauses or slowly decays if pointer leaves.
* [ ] Hover completion increments checkpoint stats.
* [ ] Feedback says “Nice control!” or similar.
* [ ] No harsh hover failure copy appears.

### Click Target

* [ ] Click target appears clearly.
* [ ] Click inside target is validated.
* [ ] Successful click shows “Great click!” or similar.
* [ ] Missed click allows retry.
* [ ] No XP deduction occurs.
* [ ] No bug-smashing or combat visuals appear.
* [ ] No weapon crosshair appears.

### Off Path / Retry

* [ ] Off-path threshold is forgiving.
* [ ] Bug pauses gently.
* [ ] Guide-light path back appears.
* [ ] Retry shimmer is soft purple, not harsh red.
* [ ] Message is supportive.
* [ ] No XP deduction occurs.
* [ ] No Game Over screen appears.
* [ ] Pointer can return to path and continue.

### Goal / Trail Complete

* [ ] Goal checkpoint activates.
* [ ] Trail completion glow appears.
* [ ] Bug celebration is safe and friendly.
* [ ] Trail completion increments stats and XP.
* [ ] Next trail loads if round continues.
* [ ] Round ends if goal/time is complete.

### Pause / Resume

* [ ] Pause freezes pointer tracking.
* [ ] Pause stops timer.
* [ ] Pause freezes bug movement.
* [ ] Pause freezes checkpoint progress.
* [ ] Pause disables gameplay input.
* [ ] Resume restores pointer tracking.
* [ ] Resume keeps current trail segment.
* [ ] Resume keeps checkpoint progress.
* [ ] Restart resets current trail.
* [ ] Exit cleans up and returns to Gaming Hub.

### Assist Settings

* [ ] Wider Trail increases path width and hit area.
* [ ] Larger Targets increases hover/click target size.
* [ ] Slower Guide slows guide or bug movement.
* [ ] Extra Path Glow strengthens path visibility.
* [ ] Show Checkpoint Hints shows next checkpoint cue.
* [ ] Reduced Motion disables looping motion and particles.
* [ ] High Contrast improves borders/readability.
* [ ] Practice Without Timer removes timer pressure.
* [ ] Reduced Simultaneous Targets limits visible active targets.
* [ ] Assist usage does not reduce XP.

### Reduced Motion

* [ ] Bug bounce is disabled.
* [ ] Antenna wiggle loops are disabled.
* [ ] Trail pulse is disabled or simplified.
* [ ] Firefly/particle motion is disabled.
* [ ] Hover ring pulse is disabled or simplified.
* [ ] Goal sparkle is simplified.
* [ ] Game remains playable and readable.

### High Contrast

* [ ] Active trail is clearly visible.
* [ ] Checkpoint markers have sufficient contrast.
* [ ] Hover targets have sufficient contrast.
* [ ] Click targets have sufficient contrast.
* [ ] Feedback is not color-only.
* [ ] Decorative glow does not reduce clarity.

### Round Summary / Save

* [ ] End round shows shared XP / Round Summary.
* [ ] Bug Trail Maze stats appear correctly.
* [ ] Progress saved status appears if save succeeds.
* [ ] Sync-later status appears if save fails.
* [ ] Summary remains visible if save fails.
* [ ] Raw backend errors are hidden.

### Guardrails

* [ ] No Keyboard Coach.
* [ ] No keyboard panel.
* [ ] No duplicate top bar.
* [ ] No duplicate assist panel.
* [ ] No duplicate round summary.
* [ ] No coins/gems/cash.
* [ ] No wallet/store/shop.
* [ ] No loot chest.
* [ ] No leaderboard/ranking.
* [ ] No chat.
* [ ] No combat UI.
* [ ] No weapons/enemies.
* [ ] No bug-smashing imagery.
* [ ] No traps/spikes/danger signs.
* [ ] No scary maze visuals.
* [ ] No scary bug faces.
* [ ] No harsh red failure UI.
* [ ] No Game Over failure screen.
* [ ] No XP deduction for mistakes.
* [ ] No shame-based feedback.
* [ ] No race finish line or countdown pressure.

---

## 40. Acceptance Criteria

Bug Trail Maze animation is acceptable when:

```text
active trail is readable
bug position is clear
pointer tracking feels responsive
hover targets are easy to understand
click targets are clearly non-combat
off-path recovery is gentle and fail-soft
goal completion feels rewarding without coins/gems/cash
pause freezes gameplay correctly
assist settings apply immediately where safe
reduced motion is respected
high contrast improves readability
round summary uses shared system
save failure is fail-soft
shared systems are not duplicated
Keyboard Coach is not shown
keyboard panel is not shown
guardrails are preserved
```

---

## 41. Final Direction

Bug Trail Maze animation should feel like:

```text
a calm magical bug garden where the student carefully guides a friendly bug along glowing trails, practices steady hovering, clicks friendly garden targets, and builds fine motor confidence.
```

It should not feel like:

```text
a scary maze, trap course, bug-smashing game, combat game, racing game, public competition, casino reward system, or pressure-heavy pointer test.
```

Use motion to support trail clarity, pointer accuracy, hover control, click confidence, accessibility, and reusable product consistency.

