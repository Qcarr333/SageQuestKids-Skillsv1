````markdown
# Precision Painter Studio Animation Notes

**Game:** Precision Painter Studio  
**Module:** Sage Quest Kids – Skills  
**File:** `/assets/skills/precision-painter-studio/animation-notes.md`  
**Related Assets:**

```text
/assets/skills/precision-painter-studio/background.png
/assets/skills/precision-painter-studio/sprite-sheet.png
/assets/skills/precision-painter-studio/ui-state-sheet.png
/assets/skills/precision-painter-studio/interaction-state-diagram.png
/assets/skills/precision-painter-studio/asset-manifest.md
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

This file defines animation and motion behavior for the Sage Quest Kids Skills game **Precision Painter Studio**.

Precision Painter Studio is a K–5 mouse-control and pointer-precision game where students practice:

```text
fine motor control
click accuracy
drag control
tracing
shape filling
color targeting
controlled brush movement
staying inside boundaries
hand-eye coordination
visual focus
calm persistence
```

Animation should help students understand:

```text
where the brush is
where the guide path is
which area is active
how much of the stroke is complete
whether the brush is inside the boundary
how to recover if the brush leaves the path
which shape or target is complete
which task comes next
when gameplay is paused
when progress saves or syncs later
```

---

## 2. Animation Philosophy

Precision Painter Studio animation should feel:

```text
bright
creative
calm
polished
focused
modern
supportive
skill-building
K–5 appropriate
```

It should not feel:

```text
babyish
messy
chaotic
punishing
dark
scary
combat-like
overstimulating
like adult design software
like a professional editing suite
like a toddler finger-paint app
```

The core feel should be:

```text
a bright modern art-studio practice space where students build pointer control through calm tracing, filling, and guided brush movement.
```

---

## 3. Core Motion Rule

Animation should clarify precision and control.

Every animation should help answer one of these questions:

```text
Where should I move the brush?
Am I inside the guide path?
How much progress have I made?
Did I complete the stroke?
Did I fill the shape cleanly?
Did I click/tap the target?
How do I recover if I leave the path?
Is a hint or guide active?
Is the game paused?
Did my progress save?
```

If an animation does not support one of those questions, keep it subtle or remove it.

---

## 4. System Ownership Rule

Precision Painter Studio owns gameplay animation.

Shared systems own shared UI animation.

### Precision Painter Studio owns

```text
brush cursor movement
brush hover / active / retry states
trace path progress
shape fill progress
precision target feedback
color token feedback
inside-boundary success feedback
outside-boundary recovery feedback
guide path / hint animation
task completion transition
game-specific progress feedback
```

### Shared Game Shell owns

```text
top bar
pause modal
shell layout transitions
Back to Gaming behavior
sound / assist / pause access
```

### Accessibility / Assist Controls owns

```text
assist settings panel
setting toggles
Larger Targets
Wider Paths
Slower Guide
Show Guide Path
Snap Assist
Reduced Motion
High Contrast
Practice Without Timer
Visual Support
Touch-Friendly Controls
Sound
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
This is a mouse-control and pointer-precision game.
Do not show Keyboard Coach.
Do not show a keyboard panel.
Do not create a fixed toolbar, fixed color picker, or adult software interface.
Outside-boundary behavior is recoverable and fail-soft.
Boundary exits should not deduct XP.
Targets are friendly paint-here markers, not weapon or military crosshairs.
```

---

## 5. Motion Priority

Animation priority should be:

```text
1. brush position clarity
2. guide path readability
3. active task clarity
4. inside/outside boundary clarity
5. trace/fill/target progress clarity
6. supportive recovery
7. accessibility
8. polished art-studio feel
9. gameplay delight
```

Decorative sparkles, glow, brush trails, paint particles, and completion bursts should never interfere with gameplay readability.

---

## 6. Recommended Timing Guidelines

### Ready / Start State

```text
250ms–500ms
```

Use for:

```text
start card reveal
inactive brush preview
soft guide-path preview
button hover/press state
```

### Task Setup / Canvas Reveal

```text
300ms–700ms
```

Use for:

```text
trace path appearing
shape fill zone appearing
target dot appearing
color token appearing
task panel settling
```

### Brush Cursor Movement

```text
immediate to 80ms smoothing
```

Use minimal smoothing only if it improves feel.

Pointer tracking should remain responsive.

### Trace Progress

```text
continuous
```

Use for:

```text
completed path fill
active segment glow
guide path visibility
stroke progress meter
```

### Inside-Boundary Success

```text
200ms–500ms
```

Use for:

```text
success ring
small sparkle
milestone glow
streak increment
```

### Outside-Boundary Retry

```text
250ms–600ms
```

Use for:

```text
soft purple shimmer
guide path re-emphasis
gentle brush correction cue
snap assist transition if enabled
```

### Shape Fill Completion

```text
350ms–700ms
```

Use for:

```text
shape-fill glow
clean fill confirmation
next-shape loading cue
```

### Precision Target Completion

```text
250ms–500ms
```

Use for:

```text
target success ring
tap sparkle
target completed state
```

### Hint / Guide Path

```text
800ms–2000ms
```

Use for:

```text
guide path highlight
warm gold guide dots
target/boundary hint glow
```

### Pause

```text
150ms–300ms
```

Use for:

```text
freeze input
dim canvas
show shared pause modal
```

### Round Complete

```text
500ms–900ms
```

Use for:

```text
final task success
canvas settle
transition to XP / Round Summary
```

---

## 7. Preferred Easing

Use soft, predictable easing.

Recommended:

```text
ease-out
ease-in-out
cubic-bezier(0.22, 1, 0.36, 1)
cubic-bezier(0.16, 1, 0.3, 1)
```

Avoid:

```text
hard bounce
aggressive elastic motion
rapid flashing
screen shake
paint explosion
messy splatter blast
combat hit motion
jarring snap
dramatic failure animation
```

---

## 8. Core Animation States

Precision Painter Studio should support or safely stub these animation states:

```ts
type PrecisionPainterAnimationState =
  | "idle"
  | "ready"
  | "task_rendering"
  | "active_canvas"
  | "pointer_tracking"
  | "trace_in_progress"
  | "fill_in_progress"
  | "target_active"
  | "color_match_active"
  | "inside_boundary"
  | "outside_boundary_retry"
  | "snap_assist_guiding"
  | "hint_guide_active"
  | "task_complete"
  | "next_task_loading"
  | "round_complete"
  | "paused"
  | "assist_changed"
  | "summary_transition"
  | "reduced_motion"
  | "high_contrast"
  | "cleanup";
```

Brush visual states:

```ts
type PrecisionPainterBrushVisualState =
  | "default"
  | "hover"
  | "active"
  | "dragging"
  | "inside_boundary"
  | "outside_boundary"
  | "completed"
  | "retry"
  | "snap_assist"
  | "reduced_motion"
  | "focused";
```

Task visual states:

```ts
type PrecisionPainterTaskVisualState =
  | "inactive"
  | "active"
  | "in_progress"
  | "success"
  | "retry"
  | "hinted"
  | "complete"
  | "disabled"
  | "high_contrast";
```

---

## 9. Ready / Start State Animation

### Purpose

The Ready state should introduce creative pointer-control practice without pressure.

### Default Behavior

Before the round begins:

```text
background is bright and calm
inactive brush / trace preview may appear
Start Studio Round button is prominent
assist toggles may be visible
no fixed toolbar is shown
no fixed color picker is shown
```

### Visual Treatment

Allowed:

```text
soft brush preview
gentle dotted guide path
subtle canvas glow
calm button hover/press state
small sparkle accents
```

Avoid:

```text
race countdown
pressure timer flash
messy paint burst
adult design-app toolbar reveal
dramatic challenge intro
```

### Reduced Motion

When Reduced Motion is enabled:

```text
static brush preview
no looping guide path animation
button state changes only
```

---

## 10. Active Canvas Task Animation

### Purpose

Task setup should make the active goal clear.

### Default Behavior

When the round begins:

```text
choose grade-based challenge
determine challenge type
build canvas task
place trace path / fill shape / color target / precision target
apply assist modifiers
render active canvas task
enable pointer tracking
```

### Visual Treatment

Use:

```text
trace path fades in
fill zone appears with soft boundary
target dot appears with gentle halo
color token appears as a dynamic gameplay asset
instruction panel updates
```

Avoid:

```text
fixed toolbar
fixed color picker
full adult design software interface
baked-in canvas task that cannot change
overly complex tool panels
```

The game canvas should feel dynamic and task-based, not like a professional editing app.

---

## 11. Brush Cursor Animation

### Purpose

Brush cursor animation should clearly show pointer position.

### Default Behavior

The brush should:

```text
follow pointer position responsively
show active state while drawing/tracing/filling
show hover state over valid targets
show retry state when outside a valid area
show completed state after task completion
```

### Visual Treatment

Use:

```text
small teal glow for active brush
subtle shadow lift while dragging
lime accent when inside boundary
soft purple accent when outside boundary
clear tip position
```

### Avoid

Do not use:

```text
large brush bounce that harms precision
long paint trail that obscures task
messy splatter trail
screen shake
combat hit effects
weapon targeting effects
```

### Responsiveness Rule

Pointer control must feel immediate.

Avoid heavy smoothing that makes the cursor lag behind the student’s actual pointer.

---

## 12. Trace Path Animation

### Purpose

Trace path animation shows movement progress.

### Default Behavior

During trace tasks:

```text
guide path is visible
active path segment glows teal
completed segment turns lime
remaining guide path stays soft teal or warm gold dotted
stroke progress meter updates
trace accuracy updates
```

### Visual Treatment

Use:

```text
clean brush-path strip
soft teal active glow
lime completed glow
warm gold guide dots
small clean sparkle at milestones
```

### Avoid

Do not use:

```text
messy paint splatter
path collapse
red danger line
failure flash
race-track styling
combat trail
```

### Wider Paths

When Wider Paths is enabled:

```text
increase visual path width
increase hit radius
keep centerline readable
avoid covering instruction panels
```

### Show Guide Path

When Show Guide Path is enabled:

```text
show full guide path more clearly
use warm gold dots or subtle teal outline
keep guide visible during recovery
```

---

## 13. Inside-Boundary Success Animation

### Purpose

Inside-boundary feedback confirms control.

### Default Behavior

When the brush stays inside a valid area:

```text
update accuracy
update stroke progress
increase clean stroke timer
increase current stroke streak
show success ring at milestones
```

### Visual Treatment

Use:

```text
lime success glow
inside-boundary success ring
small clean sparkle
subtle streak pulse
```

Suggested copy:

```text
Nice steady brush.
Great control!
You stayed inside the guide.
```

### Avoid

Do not use:

```text
coin burst
cash reward
jackpot
leaderboard jump
public ranking
overly large confetti
```

Inside-boundary success is skill progress, not currency or competition.

---

## 14. Outside-Boundary Gentle Retry Animation

### Purpose

Outside-boundary animation should guide recovery without shame.

### Default Behavior

When the pointer leaves a valid path, shape, or target boundary:

```text
boundary_exits + 1 if threshold exceeded
show soft purple retry shimmer
keep guide path / shape boundary visible
pause brush progress or slow progress
optional Snap Assist guides brush back
show supportive message
no XP deduction
wait for pointer to return to valid area
```

### Visual Treatment

Use:

```text
soft purple shimmer near boundary
gentle guide-path re-highlight
subtle brush pause
warm guide dots back to path
small correction halo
```

Suggested copy:

```text
Almost — guide the brush back to the path.
Keep going.
Try the glowing guide.
```

### Avoid

Do not use:

```text
Wrong
Failed
Bad control
Bad at painting
Messy
You lost
Game Over
red X
harsh red outline
alarm flash
screen shake
```

Key rule:

```text
Outside-boundary behavior is recoverable and fail-soft.
```

---

## 15. Snap Assist Animation

### Purpose

Snap Assist can help students stay near the valid path or zone.

### Default Behavior

When Snap Assist is enabled:

```text
detect pointer near valid path/zone
gently guide brush visual toward valid area
do not hijack pointer control
do not make movement feel automated
do not shame student
```

### Visual Treatment

Use:

```text
soft magnet-like guide glow
small path pull cue
gentle brush correction shimmer
```

### Avoid

Do not use:

```text
hard snap
sudden jump
control seizure
penalty flash
Easy Mode label
Weak Mode label
```

Snap Assist should feel like support, not replacement control.

---

## 16. Shape Fill Animation

### Purpose

Shape fill animation shows controlled filling and boundary awareness.

### Default Behavior

During shape fill tasks:

```text
shape boundary remains visible
paint fills only inside the intended zone when possible
fill progress updates
fill accuracy updates
outside-boundary painting triggers gentle cue
shape complete triggers completion glow
```

### Visual Treatment

Use:

```text
smooth fill overlay
soft boundary line
selected color paint dab
partial-fill progress
lime completion glow
```

### Avoid

Do not use:

```text
messy paint explosion
huge splatter
paint spilling across screen
harsh red boundary warning
adult vector-design anchor handles
complex layer panels
```

### Shape Fill Complete

On completion:

```text
shapes_filled + 1
total_correct + 1
show shape-fill completion glow
award XP / progress credit
advance to next task or round check
```

Suggested copy:

```text
Shape complete!
Clean fill!
```

---

## 17. Precision Target Animation

### Purpose

Precision target animation supports click or tap accuracy.

### Default Behavior

For target tasks:

```text
show active target dot / paint-here marker
student moves pointer over target
student clicks or taps
validate click/tap inside target
show success or retry feedback
```

### Successful Target

Use:

```text
lime success ring
small tap sparkle
target completed state
brief accuracy update
```

Suggested copy:

```text
Great control!
```

### Missed Target

Use:

```text
soft purple retry cue
target remains visible
no XP loss
allow retry
```

Suggested copy:

```text
Almost — try the center of the target.
Keep going.
```

### Avoid

Do not use:

```text
military crosshair
weapon target
shooting reticle
hit marker
combat flash
red X
harsh miss animation
```

Targets should feel like friendly paint-here markers.

---

## 18. Color Target / Match Fill Animation

### Purpose

Color tasks should show selected color and correct zone clearly.

### Default Behavior

For color match tasks:

```text
show color token / paint dab
student selects color token if required
student paints or taps matching zone
validate selected color
apply color or show gentle cue
```

### Correct Color

Use:

```text
selected color glow
paint dab applies to zone
soft completion ring
clean fill cue
```

### Incorrect Color

Use:

```text
gentle color cue
soft purple or peach guidance
no XP loss
allow retry
```

Suggested copy:

```text
Try matching the color.
Look for the same paint dab.
```

### Avoid

Do not use:

```text
fixed color picker
adult software palette panel
harsh red error
wrong buzzer visual
messy paint dump
```

Color tokens are dynamic gameplay assets, not a fixed toolbar or professional picker.

---

## 19. Hint / Guide Path Animation

### Purpose

Hint animation provides private support.

### Default Behavior

When a hint or guide is requested:

```text
hints_used + 1
highlight guide path / target / boundary
show warm gold guide dots
show supportive copy
start hint timer
hint fades or stays if setting enabled
continue active task
```

### Visual Treatment

Use:

```text
peach/gold guide glow
warm dotted path
boundary highlight
target halo
brief clue shimmer
```

Suggested copy:

```text
Follow the guide path.
Try the glowing guide.
Look for the matching paint dab.
```

### Avoid

Do not use:

```text
Easy Mode
Weak Mode
Bad Control Help
Penalty warning
public assist label
reduced-score animation
```

Hints are private support tools and should not shame the student.

---

## 20. Task Complete / Next Task Animation

### Purpose

Task completion should confirm progress and prepare the next activity.

### Default Behavior

When a task completes:

```text
freeze task input briefly
show completion feedback
update round stats
award XP / progress credit
check if more tasks remain
```

If tasks remain:

```text
show next task loading cue
build next task
render new active canvas task
enable pointer tracking
```

If no tasks remain:

```text
round complete
```

### Visual Treatment

Use:

```text
lime completion glow
small clean sparkle
soft canvas settle
brief “Next shape loading...” cue
```

Suggested copy:

```text
Shape complete!
Next shape loading...
Next path loading...
```

### Avoid

Do not use:

```text
paint explosion
coin shower
loot unlock
jackpot burst
race finish banner
```

---

## 21. Round Complete Animation

### Purpose

Round completion celebrates skill growth.

### Default Behavior

At round end:

```text
stop pointer tracking
stop timers
calculate XP earned
calculate overall accuracy
calculate trace accuracy
calculate fill accuracy
calculate best stroke streak
calculate longest clean stroke
calculate average stroke control
build Precision Painter Studio game_specific_stats
build SkillGameRoundResult
show XP / Round Summary System
attempt Supabase save
```

### Visual Treatment

Use:

```text
final task success glow
soft canvas settle
small non-casino sparkle
summary transition handled by XP / Round Summary System
```

Suggested copy:

```text
Round Complete!
Great work — you painted with control and focus!
```

### Avoid

Do not use:

```text
Game Over screen
failure screen
rank reveal
leaderboard reveal
cash/coin reward animation
loot unlock animation
messy paint explosion
```

Round completion is educational progress, not a reward economy or competition.

---

## 22. Pause / Resume Animation

### Purpose

Pause animation should clearly freeze pointer tracking and task progress.

### Default Behavior

On pause:

```text
Shared Game Shell sets isPaused = true
Precision Painter Studio freezes input
pointer tracking pauses
stroke timers pause
guide animation pauses
fill progress pauses
hint timers pause
shared pause modal appears
```

### Visual Treatment

Use:

```text
background dim
frozen brush cursor
frozen trace path / fill zone
shared pause modal fade in
```

### Resume

On resume:

```text
modal closes
timers resume
pointer tracking re-enables if safe
active task / stroke / fill state is preserved
```

### Avoid

Do not:

```text
clear the active canvas task
reset stroke progress
advance guide timers while paused
accept pointer input while paused
restart unless Restart Round is selected
```

Pause should not clear the active canvas task unless Restart Round is selected.

---

## 23. Assist Settings Animation

### Purpose

Assist setting changes should apply supportively and privately.

### Default Behavior

When assist settings change:

```text
Accessibility / Assist Controls updates local state immediately
Precision Painter Studio receives updated settings
game applies setting to current task if safe
otherwise applies on next task or next round
```

### Setting Effects

```text
Larger Targets → increase target radius and tap area
Wider Paths → increase path visual width and hit radius
Slower Guide → slow guide animation or moving cue
Show Guide Path → make guide path visible
Snap Assist → gently pull brush toward valid path/zone
Reduced Motion → disable animated brush bounce, guide pulsing, and large sparkles
High Contrast → strengthen path/shape/target borders and focus rings
Practice Without Timer → hide timer pressure
Visual Support → strengthen inside/outside/success/retry cues
Touch-Friendly Controls → increase target sizes and spacing
Sound → mute/unmute sound hooks
```

### Visual Treatment

Use:

```text
simple setting transition
supportive toggle state
no public assist marker
no XP penalty cue
```

Avoid:

```text
Easy Mode
Weak Mode
Bad at Painting
Bad Control
Slow Learner
Remedial Mode
Assist penalty
lower XP warning
```

Assist settings update locally and never shame the student.

---

## 24. Reduced Motion Rules

Reduced Motion is required.

When Reduced Motion is enabled, Precision Painter Studio should disable or simplify:

```text
animated brush bounce
looping guide pulsing
large sparkles
paint particles
long brush trails
animated guide loops
rapid target pulses
large completion bursts
```

Replace with:

```text
static brush position
direct path progress updates
static guide path
static success border
static retry border
simple fades
clear outlines
direct state changes
```

Reduced Motion should not make the game harder.

Recommended reduced-motion behavior:

```text
brush follows pointer without decorative bounce
trace path fills directly
success uses static lime border
retry uses static purple border
hints use static peach/gold border
summary appears with simple fade
```

---

## 25. High Contrast Rules

High Contrast should improve readability.

When High Contrast is enabled:

```text
increase trace path border contrast
increase fill-zone boundary contrast
increase precision target outline contrast
increase selected color token contrast
increase brush tip contrast
increase focus outlines
reduce decorative glow where it hurts clarity
avoid relying on color alone
```

State should be readable through:

```text
text
icon
border
layout
highlight
shape
status copy
```

Do not rely only on color.

---

## 26. Larger Targets Rules

When Larger Targets is enabled:

```text
increase target diameter
increase tap/click hit radius
increase spacing where possible
increase active target halo
preserve layout readability
```

Recommended behavior:

```text
targetRadius = baseTargetRadius * 1.25
targetHitRadius = baseTargetHitRadius * 1.35
```

If current task cannot safely resize mid-task:

```text
apply next task
or show supportive restart option if shared UX supports it
```

Avoid:

```text
overlapping targets
targets covering instruction panels
targets extending off canvas
```

---

## 27. Wider Paths Rules

When Wider Paths is enabled:

```text
increase trace path visual width
increase trace path hit radius
increase guide path visibility
keep completed path distinct from active path
```

Recommended behavior:

```text
pathWidth = basePathWidth * 1.25
pathHitRadius = basePathHitRadius * 1.35
```

Avoid:

```text
wide path covering the full canvas
path obscuring fill zones
loss of challenge for older grades unless assist is intentionally applied
```

Do not shame the student or reduce XP because Wider Paths is enabled.

---

## 28. Slower Guide Rules

When Slower Guide is enabled:

```text
slow moving guide cues
extend hint timing if guide is animated
reduce pressure from moving path prompts
```

Recommended behavior:

```text
guideSpeed = baseGuideSpeed * 0.7
```

If no moving guide exists, this setting can safely stub or apply to hint duration.

---

## 29. Show Guide Path Rules

When Show Guide Path is enabled:

```text
make full trace guide visible
show next segment clearly
increase warm guide dots
show boundary/target hint if applicable
```

Avoid:

```text
cluttered overlay
covering student stroke
flashing guide
```

Guide visibility should support focus.

---

## 30. Snap Assist Rules

When Snap Assist is enabled:

```text
if pointer is close to valid path/zone, brush visual can gently align toward valid area
do not override raw pointer data
do not make input feel automated
do not hide actual boundary exits from stats unless product policy says so
```

Recommended behavior:

```text
snapAssistRange = pathHitRadius * 0.75
brushVisualPosition = lerp(pointerPosition, nearestValidPoint, 0.25)
```

Avoid:

```text
hard snapping
teleport movement
automatic task completion
shame copy
```

---

## 31. Practice Without Timer Rules

When Practice Without Timer is enabled:

```text
hide or disable timer pressure
allow completion-based play
continue tracking accuracy and progress
continue awarding XP as product model supports
```

Do not show:

```text
lower score warning
reduced XP warning
practice penalty
public assist label
```

Practice Without Timer is a support setting, not a lower-status mode.

---

## 32. Visual Support Rules

When Visual Support is enabled:

```text
strengthen active path cues
strengthen selected target cues
strengthen boundary outlines
strengthen success/retry cues
reduce decorative clutter
increase instructional clarity
```

Visual Support should make task state clearer without making the experience feel remedial.

---

## 33. Touch-Friendly Controls Rules

When Touch-Friendly Controls is enabled:

```text
increase target hit areas
increase spacing
increase button sizes
make brush/touch cursor easier to track
avoid tiny targets
```

Recommended behavior:

```text
minTapTarget = 44px or project standard
touchTargetGap = baseGap * 1.15
```

Avoid requiring precise tiny taps, especially for K–2.

---

## 34. Round End / Summary Transition

### Purpose

Round end should transition from canvas gameplay to shared summary clearly.

### Default Behavior

At round end:

```text
stop pointer tracking
stop timers
calculate stats
build SkillGameRoundResult
show XP / Round Summary System
attempt Supabase save
```

### Visual Treatment

Use:

```text
canvas settles
final task remains visible briefly
shared summary appears
```

Avoid:

```text
Game Over screen
failure screen
rank reveal
leaderboard reveal
cash/coin reward animation
loot unlock animation
messy paint explosion
```

---

## 35. Supabase Save / Fail-Soft Animation

Supabase save status is shown through shared systems.

Precision Painter Studio should not create a separate raw error display.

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

## 36. Cleanup / Route Exit Animation

When exiting Precision Painter Studio:

```text
stop pointer tracking
stop timers
clear active stroke timer
clear guide timer
clear hint timer
clear active task state
clear temporary brush state
clear temporary canvas state
clear temporary completion state
preserve saved preferences
preserve saved progress
navigate to Gaming Hub
```

Use normal route transition from Shared Game Shell.

Do not animate:

```text
failure
paint spill
lost progress
error screen
danger screen
```

---

## 37. Sound Relationship

Precision Painter Studio animation should not depend on sound.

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
/assets/skills/precision-painter-studio/sound-notes.md
```

---

## 38. Performance Rules

Precision Painter Studio animation should be lightweight and reliable.

Prioritize:

```text
responsive pointer tracking
stable brush state updates
clear task geometry validation
accurate trace/fill/target progress
safe timer cleanup
accessibility settings
minimal rerenders
```

Avoid:

```text
heavy particle systems
continuous full-screen paint effects
expensive per-frame layout recalculation
complex physics engine
advanced drawing engine for MVP
large animated splatter effects
blocking animations before validation
```

Recommended implementation approaches:

```text
state-driven brush visual state
CSS transitions for glows and task states
requestAnimationFrame only for pointer tracking when needed
reduced-motion class branch
high-contrast CSS classes
memoized task geometry
single active stroke timer
single guide timer
single hint timer
cleanup timers on unmount
```

---

## 39. Suggested Animation Config Types

Codex may use or adapt these types.

```ts
type PrecisionPainterAnimationConfig = {
  reducedMotion: boolean;
  highContrast: boolean;
  largerTargets: boolean;
  widerPaths: boolean;
  slowerGuide: boolean;
  showGuidePath: boolean;
  snapAssist: boolean;
  practiceWithoutTimer: boolean;
  visualSupport: boolean;
  touchFriendlyControls: boolean;

  enableBrushSmoothing: boolean;
  enableBrushLift: boolean;
  enableGuidePulse: boolean;
  enableSuccessSparkles: boolean;
  enableRetryShimmer: boolean;
  enableFillGlow: boolean;
  enableTargetPulse: boolean;
  enableSummaryTransition: boolean;

  brushSmoothingMs: number;
  taskRevealMs: number;
  traceProgressMs: number;
  successFeedbackMs: number;
  retryFeedbackMs: number;
  hintGuideMs: number;
  fillCompleteMs: number;
  targetCompleteMs: number;
  pauseTransitionMs: number;
  roundEndTransitionMs: number;
};
```

Recommended default:

```ts
const precisionPainterAnimationDefaults: PrecisionPainterAnimationConfig = {
  reducedMotion: false,
  highContrast: false,
  largerTargets: false,
  widerPaths: false,
  slowerGuide: false,
  showGuidePath: true,
  snapAssist: false,
  practiceWithoutTimer: false,
  visualSupport: false,
  touchFriendlyControls: false,

  enableBrushSmoothing: true,
  enableBrushLift: true,
  enableGuidePulse: true,
  enableSuccessSparkles: true,
  enableRetryShimmer: true,
  enableFillGlow: true,
  enableTargetPulse: true,
  enableSummaryTransition: true,

  brushSmoothingMs: 40,
  taskRevealMs: 500,
  traceProgressMs: 120,
  successFeedbackMs: 450,
  retryFeedbackMs: 500,
  hintGuideMs: 1400,
  fillCompleteMs: 600,
  targetCompleteMs: 350,
  pauseTransitionMs: 200,
  roundEndTransitionMs: 650
};
```

Reduced-motion default:

```ts
const precisionPainterReducedMotionConfig: PrecisionPainterAnimationConfig = {
  reducedMotion: true,
  highContrast: false,
  largerTargets: false,
  widerPaths: false,
  slowerGuide: false,
  showGuidePath: true,
  snapAssist: false,
  practiceWithoutTimer: false,
  visualSupport: false,
  touchFriendlyControls: false,

  enableBrushSmoothing: false,
  enableBrushLift: false,
  enableGuidePulse: false,
  enableSuccessSparkles: false,
  enableRetryShimmer: false,
  enableFillGlow: false,
  enableTargetPulse: false,
  enableSummaryTransition: false,

  brushSmoothingMs: 0,
  taskRevealMs: 120,
  traceProgressMs: 0,
  successFeedbackMs: 150,
  retryFeedbackMs: 150,
  hintGuideMs: 1400,
  fillCompleteMs: 180,
  targetCompleteMs: 150,
  pauseTransitionMs: 120,
  roundEndTransitionMs: 180
};
```

---

## 40. Suggested Gameplay Animation Types

```ts
type PrecisionPainterTaskType =
  | "trace_path"
  | "fill_shape"
  | "tap_target"
  | "color_match_fill"
  | "paint_inside_boundary"
  | "follow_dotted_guide"
  | "multi_stroke_pattern"
  | "stencil_path"
  | "shape_sequence"
  | "precision_dot_path";

type PrecisionPainterBoundaryState =
  | "inside"
  | "near_edge"
  | "outside"
  | "recovering";

type PrecisionPainterTaskState =
  | "ready"
  | "active"
  | "in_progress"
  | "complete"
  | "retry"
  | "paused"
  | "disabled";

type PrecisionPainterTask = {
  id: string;
  type: PrecisionPainterTaskType;
  state: PrecisionPainterTaskState;
  boundaryState?: PrecisionPainterBoundaryState;
  progress: number;
  accuracy: number;
  targetId?: string;
  shapeId?: string;
  colorId?: string;
};

type PrecisionPainterCanvasState = {
  activeTask?: PrecisionPainterTask;
  isTrackingPointer: boolean;
  isResolvingCompletion: boolean;
  brushVisualState: PrecisionPainterBrushVisualState;
  selectedColorId?: string | null;
};
```

---

## 41. Testing Checklist

### Ready / Start

* [ ] Start state appears calmly.
* [ ] Bright art-studio aesthetic is preserved.
* [ ] Start Studio Round button works.
* [ ] Larger Targets / Wider Paths / Reduced Motion toggles are clear if shown.
* [ ] No fixed toolbar appears.
* [ ] No fixed color picker appears.
* [ ] No Keyboard Coach appears.

### Task Setup

* [ ] Grade-based challenge is selected.
* [ ] Challenge type is determined.
* [ ] Canvas task is built.
* [ ] Trace path / fill shape / target / color token renders dynamically.
* [ ] Assist modifiers are applied.
* [ ] Pointer tracking enables only after task is ready.

### Brush / Pointer Tracking

* [ ] Brush follows pointer responsively.
* [ ] Brush active state is clear.
* [ ] Pointer input is ignored when paused.
* [ ] Pointer input is ignored when summary is open.
* [ ] Pointer input is ignored while resolving completion.

### Trace Path

* [ ] Guide path appears clearly.
* [ ] Active path state is teal.
* [ ] Completed path state is lime.
* [ ] Stroke progress updates.
* [ ] Trace accuracy updates.
* [ ] Leaving path triggers gentle retry.
* [ ] Returning to path resumes progress.
* [ ] No XP is deducted for boundary exits.

### Shape Fill

* [ ] Fill zone appears clearly.
* [ ] Shape boundary remains visible.
* [ ] Fill progress updates.
* [ ] Fill accuracy updates.
* [ ] Outside-boundary cue is gentle.
* [ ] Shape complete state appears.
* [ ] No messy paint explosion appears.

### Precision Targets

* [ ] Target dot appears as friendly paint-here marker.
* [ ] Click/tap inside target succeeds.
* [ ] Click/tap outside target gives gentle retry.
* [ ] Target remains available after miss.
* [ ] No military crosshair appears.
* [ ] No combat hit marker appears.

### Color Target

* [ ] Color token appears dynamically.
* [ ] Correct color applies to zone.
* [ ] Incorrect color gives gentle cue.
* [ ] No fixed color picker appears.
* [ ] No adult software interface appears.

### Assist Settings

* [ ] Larger Targets increases target radius or applies next task.
* [ ] Wider Paths increases path width/hit radius or applies next task.
* [ ] Slower Guide slows guide cues if applicable.
* [ ] Show Guide Path makes guide path visible.
* [ ] Snap Assist gently supports brush control.
* [ ] Reduced Motion disables decorative motion.
* [ ] High Contrast improves outlines and state clarity.
* [ ] Practice Without Timer removes timer pressure.
* [ ] Visual Support strengthens cues.
* [ ] Touch-Friendly Controls increases target sizes.
* [ ] Assist settings do not shame the student.

### Reduced Motion

* [ ] Brush bounce is disabled.
* [ ] Guide pulsing is disabled.
* [ ] Large sparkles are disabled.
* [ ] Paint particles are disabled.
* [ ] Task states remain clear.
* [ ] Gameplay remains playable.

### High Contrast

* [ ] Trace path is clearly visible.
* [ ] Fill boundary is clearly visible.
* [ ] Target boundary is clearly visible.
* [ ] Selected color token is clearly visible.
* [ ] Brush tip is clearly visible.
* [ ] Feedback is not color-only.

### Pause / Resume

* [ ] Pause freezes pointer tracking.
* [ ] Pause freezes stroke timers.
* [ ] Pause freezes guide animation.
* [ ] Pause freezes fill progress.
* [ ] Pause freezes hint timers.
* [ ] Resume restores current task state.
* [ ] Restart resets the round.
* [ ] Exit cleans up and returns to Gaming Hub.

### Round Summary / Save

* [ ] End round shows shared XP / Round Summary.
* [ ] Precision Painter stats appear correctly.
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
* [ ] No fixed toolbar.
* [ ] No fixed color picker.
* [ ] No fixed baked-in canvas task.
* [ ] No professional adult software interface.
* [ ] No overly childish finger-paint look.
* [ ] No messy paint explosion.
* [ ] No military crosshairs.
* [ ] No weapons/enemies/combat UI.
* [ ] No coins/gems/cash.
* [ ] No wallet/store/shop.
* [ ] No loot chest.
* [ ] No public leaderboard/ranking.
* [ ] No chat.
* [ ] No harsh red failure UI.
* [ ] No Game Over screen.
* [ ] No XP deduction for boundary exits.
* [ ] No shame-based feedback.
* [ ] No dark/scary mood.

---

## 42. Acceptance Criteria

Precision Painter Studio animation is acceptable when:

```text
brush position is clear
active task is clear
trace path progress is readable
shape fill progress is readable
precision target state is readable
inside-boundary success is supportive
outside-boundary recovery is gentle and fail-soft
hints and guide paths are private and supportive
pause freezes gameplay correctly
assist settings apply safely
reduced motion is respected
high contrast improves readability
round summary uses shared system
save failure is fail-soft
shared systems are not duplicated
Keyboard Coach is not shown
keyboard panel is not shown
fixed toolbar and color picker are avoided
adult software interface complexity is avoided
messy paint explosions are avoided
military crosshairs are avoided
guardrails are preserved
```

---

## 43. Final Direction

Precision Painter Studio animation should feel like:

```text
a bright modern creative art-studio practice space where students calmly guide a brush, follow paths, fill shapes, target colors, and build fine motor control.
```

It should not feel like:

```text
a toddler finger-paint toy, adult design software suite, messy splatter app, combat target game, casino reward system, public competition, or shame-based precision test.
```

Use motion to support brush clarity, pointer precision, boundary recovery, accessibility, and reusable product consistency.

````
