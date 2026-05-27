````markdown id="rxlgqq"
# Shape Shifter Animation Notes

**Game:** Shape Shifter  
**Module:** Sage Quest Kids – Skills  
**File:** `/assets/skills/shape-shifter/animation-notes.md`  
**Purpose:** Define animation behavior, motion timing, feedback states, accessibility variants, and implementation guardrails for the Shape Shifter keyboard-runner game.

---

## 1. Animation Summary

Shape Shifter is a K–5 educational **fixed-course keyboard mastery runner**.

A selected geometric shape moves from left to right through a fixed obstacle course. Students press the correct key at the correct time to jump, land, climb stair sequences, reach checkpoints, and build typing confidence.

Animations should support:

```text
keyboard timing
shape movement feel
fixed-course mastery
active obstacle clarity
jump and landing readability
checkpoint confidence
gentle retry recovery
typing rhythm
Healthy Play
accessibility
````

Animations should not create:

```text
rage-game intensity
combat feeling
danger feeling
punishment loops
visual chaos
casino-like reward bursts
```

The core visual rhythm should be:

```text
ready
→ run
→ active obstacle
→ timing cue
→ jump
→ land
→ continue
→ checkpoint
→ summary
```

---

## 2. Source Asset References

Use these visual assets:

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

The core systems are split into:

```text
Main Runner / Level Engine
Keyboard Timing System
Progress / Summary System
Shared Game Shell
Keyboard Coach
XP / Round Summary System
Supabase Progress Layer
```

The main runner owns physical motion and jump execution; the Keyboard Timing System owns active obstacle input windows; the Progress / Summary System owns checkpoints, mastery stats, summary, and save behavior.  

---

## 3. Animation Principles

### 3.1 Readability First

Animations must make the timing system easier to understand.

Prioritize:

```text
clear active obstacle state
clear jump-now state
clear selected shape location
clear landing moment
clear retry restart point
clear checkpoint progress
```

Avoid:

```text
fast flashing
screen shake
visual overload
too many simultaneous particles
background motion that competes with key prompts
```

---

### 3.2 Skill Support Over Spectacle

Animations should teach:

```text
when to press
which key matters
where the shape is going
what happens after a correct key
what happens after a timing mistake
where progress is preserved
```

Animations should not feel like:

```text
punishment
failure
danger
combat
money reward
jackpot
public competition
```

---

### 3.3 Fixed-Course Mastery

Because the course layout remains consistent across retries, animation should reinforce predictable learning.

Use:

```text
consistent obstacle approach motion
consistent checkpoint glow
consistent retry-from-checkpoint reset
consistent prompt timing states
consistent stair-chain rhythm
```

Do not randomize obstacle placement animation or imply that the course changes after a retry.

---

## 4. Shape Movement Animation

### 4.1 General Runner Motion

The selected shape should move smoothly left to right through the course.

Recommended behavior:

```text
steady horizontal movement
subtle bob or glide while running
small directional glow or trail
camera/lane scroll that keeps player readable
momentum accents that scale with selected shape
```

Avoid:

```text
chaotic bounce
excessive rotation
unreadable motion blur
aggressive shake
falling into scary voids
```

---

### 4.2 Shape-Specific Motion Identity

Shape animation should communicate speed and friction.

```text
circle     = smooth fast roll / glide, low-friction trail
octagon    = quick clipped tumble, clean fast handling
hexagon    = balanced forward tumble or glide
square     = standard stable hop / slide
rectangle  = slower grounded glide, heavier landing
rhombus    = slowest, high-friction drag shimmer, widest timing feel
```

Important:

```text
Shape-specific spin, tilt, wobble, squash, and motion trails are visual flavor only.
Jump success is determined by key timing, obstacle placement, selected speed/friction profile, and level design — not by which side the shape lands on.
```

The shape sprite prompt intentionally avoids making side-rotation a required gameplay rule. 

---

### 4.3 Running State

Use:

```text
subtle forward trail
small ground shimmer
shape glow at leading edge
light bob / squash only if readable
```

Timing:

```text
loop duration: 600ms–1200ms depending on shape speed
trail opacity: low
movement easing: linear or near-linear
```

Reduced Motion:

```text
no bob
no rolling spin
static forward glow
static movement indicator
```

---

### 4.4 Jump Start State

When valid jump input is accepted:

```text
shape compresses slightly
jump launch glow appears
small upward arc indicator appears if assist is enabled
active obstacle completes pulse
Keyboard Coach target briefly confirms input
```

Timing:

```text
compression: 80ms–120ms
launch glow: 120ms–180ms
jump arc begins immediately after valid input
```

Avoid delay that makes input feel sluggish.

---

### 4.5 Airborne State

Use:

```text
smooth jump arc
small midair trail
shape-specific tumble or tilt
subtle vertical glow
```

Shape-specific visual flavor:

```text
circle: smooth roll / low-friction arc trail
octagon: fast clean segmented tumble
hexagon: balanced tumble
square: simple stable flip or tilt
rectangle: slower tilt with heavier arc
rhombus: controlled heavy lift with small drag trail
```

Reduced Motion:

```text
no spin
no tumble
simple position interpolation
static arc indicator optional
```

---

### 4.6 Falling State

Use:

```text
gentle downward easing
small shadow tightening under shape
reduced trail intensity
landing surface highlight if near platform
```

Avoid:

```text
panic fall animation
danger flash
falling hazard scare
```

---

### 4.7 Landing State

On safe landing:

```text
small landing ring
soft impact glow
brief squash / rebound
momentum continuation trail
resume running state
```

Timing:

```text
landing ring: 150ms–250ms
squash/rebound: 100ms–180ms
momentum trail resumes within 100ms
```

For heavy shapes:

```text
slightly larger dust/glow puff
slower rebound
grounded stability shimmer
```

For fast shapes:

```text
shorter puff
longer speed streak
faster return to running
```

No injury, crash, or death effect.

---

## 5. Obstacle Animation

### 5.1 Obstacle Placement

Obstacles are part of the fixed course.

Use:

```text
static obstacle placement
subtle idle glow only if active/nearby
clear edge outlines
consistent collision silhouette
```

Do not animate obstacles as if they are attacking, chasing, or threatening the student.

---

### 5.2 Future Obstacle Preview

Future obstacles may appear:

```text
dimmed
lower opacity
thin outline
muted prompt container
no active glow
no jump-now cue
```

Future obstacles must not appear actionable.

Core rule:

```text
Future obstacles are preview-only.
Only the immediately approaching obstacle can trigger a jump.
```

This rule is central to the key prompt/timing sheet and keyboard timing diagram. 

---

### 5.3 Active Obstacle Animation

When an obstacle becomes active:

```text
outline brightens
active halo appears
base glow turns on
prompt container arms
Keyboard Coach receives target key
future obstacles remain muted
```

Timing:

```text
activation glow in: 150ms–250ms
halo fade in: 180ms–300ms
prompt container arm: 100ms–200ms
```

Do not overuse pulsing. The active obstacle should be obvious but not stressful.

---

## 6. Timing Assist Animation

Timing Assist is optional and assist-driven.

Recommended states:

```text
preview
approaching
ready
jump-now
late
expired
```

Visual mapping:

```text
preview       = soft blue / neutral
approaching   = cyan or warm gold
ready         = yellow / preparation cue
jump-now      = lime green valid window
late          = orange or soft purple
expired       = gray / neutral
```

The timing assist sheet defines the active obstacle outline states, including far/upcoming, approaching, jump-now, and late/missed states. 

---

### 6.1 Preview State

Use:

```text
thin outline
low glow
no strong pulse
prompt container muted
```

Motion:

```text
optional slow fade in
no pulsing required
```

---

### 6.2 Approaching State

Use:

```text
outline brightens
subtle approach halo
small lane marker or edge sweep
Keyboard Coach target begins focus
```

Timing:

```text
halo build: distance-based
sweep duration: 300ms–500ms
```

---

### 6.3 Ready State

Use:

```text
stronger preparation outline
gentle warm glow
prompt container fully readable
target key highlighted
```

Avoid urgent alarm styling.

---

### 6.4 Jump-Now State

Use:

```text
lime green outline
valid timing ring
brief glow pulse
active key highlight peak
optional small upward cue
```

Timing:

```text
valid window pulse: 120ms–250ms
no rapid flashing
do not exceed accessibility-safe flash rates
```

Important:

```text
Correct key + correct timing are both required.
Correct key outside the valid window does not count as a valid jump.
```

---

### 6.5 Late State

Use:

```text
soft orange or purple cue
outline softens
prompt container remains readable
no harsh red failure state
```

If still recoverable, keep state calm.

---

### 6.6 Expired State

Use:

```text
outline fades to neutral
input ownership clears
obstacle no longer accepts input
retry logic begins if collision/miss occurs
```

Do not show:

```text
red X
Game Over stamp
danger sign
explosion
death burst
```

---

## 7. Keyboard Prompt Animation

### 7.1 Prompt Appearance

When key prompt appears:

```text
prompt container fades in
target key placeholder arms
Keyboard Coach key highlights
future prompt chips stay ghosted
```

Timing:

```text
fade in: 100ms–180ms
highlight transition: 120ms–220ms
```

Do not bake fixed letters into the art. Actual key letters, symbols, and word-flow strings must render dynamically by code.

---

### 7.2 Correct Input Confirmation

On valid input:

```text
target key glow confirms
prompt container flashes softly
active obstacle completed pulse
jump signal sends to runner
```

Timing:

```text
confirmation glow: 150ms–250ms
prompt clear: after jump begins or obstacle passes
```

Avoid coin-like or casino-like bursts.

---

### 7.3 Wrong Key Feedback

Wrong key should:

```text
show soft nudge
brief purple/coral hint shimmer
keep active obstacle if timing window remains
not trigger jump
not clear the prompt harshly
not shame the student
```

Timing:

```text
nudge: 80ms–120ms
soft shimmer: 150ms–250ms
```

Avoid:

```text
buzzing shake
red X
Wrong! label
failure stamp
```

---

### 7.4 Early Input Feedback

Correct key too early:

```text
show soft wait cue
small timing ring continues
prompt remains active
no jump triggers
```

Student should understand they pressed the correct key but before the window.

---

### 7.5 Late Input Feedback

Correct key too late:

```text
show soft late-window cue
obstacle may expire
runner proceeds toward collision/missed state if needed
```

Keep feedback calm.

---

## 8. Stair / Multi-Key Chain Animation

Stair and multi-key segments should feel rhythmic, structured, and readable.

Animation flow:

```text
activate first step
highlight first prompt
student presses valid key
shape jumps/steps
first step completes
second step activates
future steps remain ghosted
repeat until chain complete
```

Visual behavior:

```text
only one step strongly active
next step ghost preview
chain beads fill one at a time
home-row path line progresses
Keyboard Coach updates target key per step
```

Timing:

```text
step activation: 120ms–200ms
chain bead fill: 100ms–180ms
completed-chain glow: 250ms–400ms
```

Do not highlight the full chain as actionable at once.

---

## 9. Checkpoint Animation

Checkpoint reached:

```text
checkpoint gate glows warm gold
shape enters checkpoint-safe state
local checkpoint saves
progress percent updates
short mastery pulse plays
runner continues or shows confirmation
```

Timing:

```text
checkpoint glow: 500ms–900ms
progress pulse: 300ms–500ms
save shimmer: 300ms–600ms
```

Checkpoint animation should feel:

```text
relieving
supportive
motivating
safe
```

Not:

```text
jackpot
loot unlock
treasure
public ranking
combat victory
```

---

## 10. Retry / Restart Animation

When the shape hits an obstacle or misses a landing:

```text
runner stops safely
soft purple retry shimmer appears
shape pauses or gently resets
course layout remains visible
checkpoint anchor glows
restart-from-checkpoint cue appears
temporary timing state clears
```

Timing:

```text
safe stop: immediate or 100ms ease out
retry shimmer: 300ms–600ms
checkpoint anchor glow: 400ms–800ms
reset transition: 300ms–700ms
```

Do not use:

```text
explosion
death burst
falling scream
harsh crash
Game Over
You Lost
Mission Failed
XP deduction animation
```

Retry is a recovery moment, not a failure spectacle.

---

## 11. Pause / Resume Animation

Pause:

```text
freeze runner loop
freeze shape position
freeze active obstacle state
freeze Keyboard Timing state
dim gameplay lane slightly
show Shared Game Shell pause modal
```

Resume:

```text
remove dim overlay
restore active obstacle context
restore Keyboard Coach target
resume runner loop from same point
```

Do not reset the course unless the student chooses restart.

The main runner diagram requires pause to preserve runner, obstacle, and checkpoint state. 

---

## 12. Level Complete Animation

On finish marker reached:

```text
shape slows safely
finish checkpoint glows
course complete aura appears
summary handoff begins
round stats finalize
shared round summary opens
```

Timing:

```text
finish glow: 600ms–1000ms
summary handoff delay: 500ms–900ms
```

Avoid:

```text
jackpot burst
coin shower
loot chest
public ranking celebration
combat victory
```

---

## 13. Progress / Summary Animation

The progress-summary UI should animate gently.

Use:

```text
XP count-up
accuracy ring fill
checkpoint count fill
obstacles cleared count-up
streak wave draw-in
progress saved cloud check
sync-later cloud shimmer
```

Save success:

```text
small lime check
calm cloud glow
Progress saved
```

Sync-later:

```text
soft purple/blue cloud shimmer
calm status message
summary remains visible
Play Again remains available
Return to Gaming remains available
```

The progress-summary flow requires fail-soft save behavior and keeps summary/replay/navigation available even when sync is delayed. 

---

## 14. Healthy Play Animation

Healthy Play reminders should be calm.

Use:

```text
soft focus reset ring
gentle heart/leaf glow
subtle dim layer
calm session balance pulse
rest checkpoint glow
```

Timing:

```text
slow pulse: 1200ms–2400ms
no rapid flashing
no alarms
```

Avoid:

```text
warning siren
danger sign
punishment tone
shame language
urgent red alert
```

The effects sheet specifically reserves gentle break reminders, reduced stimulation aura, calm-down shimmer, rest checkpoint glow, and focus-friendly dim layer accents for Healthy Play support. 

---

## 15. Reduced Motion Rules

When Reduced Motion is enabled:

Reduce or disable:

```text
shape spin
shape tumble
motion trails
particle bursts
timing pulses
large checkpoint bursts
screen shake
combo wave animations
background parallax
rapid key highlight pulsing
```

Replace with:

```text
static active obstacle border
static jump-now outline
static correct key border
static retry outline
static landing ring
static checkpoint reached border
static progress update
simple before/after state changes
```

Reduced Motion should not:

```text
make timing harder
hide active obstacle state
remove jump-now clarity
reduce checkpoint clarity
reduce reward clarity
```

---

## 16. High Contrast Rules

When High Contrast is enabled:

Use:

```text
thicker outlines
stronger active obstacle border
patterned jump-window edge
clear prompt container border
stronger shape silhouette
clear landing surface edge
high-contrast checkpoint ring
icon support
```

Do not rely only on:

```text
color
glow
particle effects
animation
```

High Contrast should preserve:

```text
active obstacle clarity
target key clarity
timing window clarity
shape position clarity
retry checkpoint clarity
summary readability
```

---

## 17. Performance Guidance

Use efficient animation methods:

```text
CSS transform
opacity
requestAnimationFrame for runner loop
sprite-sheet slicing where appropriate
GPU-friendly translate / scale / rotate
lightweight particle counts
memoized static course layout
```

Avoid:

```text
layout thrashing
animating expensive filters on many objects
too many simultaneous shadows
large particle systems
DOM-heavy per-frame updates
```

Recommended maximum visible intensity:

```text
1 active shape
1 active obstacle highlight
1 Keyboard Coach target glow
1 timing assist layer
1 small motion trail
future obstacles muted
```

---

## 18. Animation State Ownership

### Main Runner / Level Engine owns

```text
shape horizontal movement
jump arc
airborne state
landing state
collision / missed landing stop
checkpoint trigger
pause/resume runner freeze
finish marker reached
route cleanup
```

### Keyboard Timing System owns

```text
active obstacle timing outline
prompt arming
jump-now cue
wrong-key nudge
early/late cue
valid input confirmation
multi-key chain prompt progression
Keyboard Coach target handoff
```

### Progress / Summary System owns

```text
progress percent animation
checkpoint progress fill
typing mastery rings
summary count-up
save success shimmer
sync-later shimmer
Healthy Play reminder animation
```

### Shared Game Shell owns

```text
pause modal transition
top bar behavior
assist panel entry transition
Back to Gaming behavior
sound toggle if available
```

### Keyboard Coach owns

```text
bottom keyboard visibility
target key highlight
home-row guidance animation
finger guidance animation if available
```

---

## 19. Animation Timing Reference

Recommended ranges:

```text
prompt fade in: 100ms–180ms
target key highlight: 120ms–220ms
active obstacle glow in: 150ms–250ms
timing assist sweep: 300ms–500ms
jump launch: 80ms–180ms
jump arc: shape/profile dependent
landing ring: 150ms–250ms
success glow: 200ms–400ms
soft retry shimmer: 300ms–600ms
checkpoint glow: 500ms–900ms
level complete glow: 600ms–1000ms
summary count-up: 600ms–1200ms
Healthy Play pulse: 1200ms–2400ms
```

---

## 20. Guardrails

Do not animate or introduce:

```text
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

## 21. Acceptance Checklist

Animation implementation is acceptable when:

```text
selected shape movement feels distinct but readable
shape-specific motion supports speed/friction identity
active obstacle is always clear
future obstacles are visibly preview-only
jump-now cue is obvious but not stressful
Keyboard Coach handoff is clear
correct input feels responsive
wrong/early/late input is supportive
stair/multi-key chains activate one step at a time
checkpoint animation reduces frustration
retry animation is calm and non-punitive
course layout remains visually consistent across retries
summary animation preserves shared system behavior
save success and sync-later are fail-soft
Healthy Play animation is calm
Reduced Motion meaningfully reduces movement
High Contrast meaningfully improves clarity
no duplicate shared systems are introduced
no monetization, combat, danger, rage, or shame animation appears
```

---

## 22. Final Animation Direction

Shape Shifter animation should feel like:

```text
fast enough to feel rhythmic
clear enough to teach timing
supportive enough for K–5 learners
polished enough for premium edtech
calm enough to avoid rage-game energy
```

The animation goal is not to overwhelm the student.

The goal is to help the student build:

```text
keyboard confidence
timing awareness
home-row fluency
rhythm
focus
persistence
checkpoint mastery
```

```
```
