````markdown
# Code Keys Workshop Animation Notes

**Game:** Code Keys Workshop  
**Module:** Sage Quest Kids – Skills  
**File:** `/assets/skills/code-keys-workshop/animation-notes.md`  
**Related Assets:**

```text
/assets/skills/code-keys-workshop/background.png
/assets/skills/code-keys-workshop/sprite-sheet.png
/assets/skills/code-keys-workshop/ui-state-sheet.png
/assets/skills/code-keys-workshop/interaction-state-diagram.png
/assets/skills/code-keys-workshop/asset-manifest.md
````

**Related Shared Systems:**

```text
Shared Game Shell
Keyboard Coach
Accessibility / Assist Controls
XP / Round Summary System
Supabase Progress Layer
```

---

## 1. Purpose

This file defines animation and motion behavior for the Sage Quest Kids Skills game **Code Keys Workshop**.

Code Keys Workshop is a K–5 educational keyboarding and beginner coding game where students practice typing commands, symbols, sequences, and simple code-like patterns through a friendly magical maker-lab environment.

The animation goal is to help students understand:

```text
which command tile is active
which key or symbol comes next
what has already been typed
how the sequence is progressing
when a command is correct
when they should retry
when a hint is available
when a machine activates
when a sequence is complete
when the game is paused
when assist settings are active
when progress saves or syncs later
```

Animations should support keyboard fluency, beginner coding confidence, command sequencing, symbol recognition, readability, and accessibility.

---

## 2. Animation Philosophy

Code Keys Workshop animation should feel:

```text
magical
creative
STEM-focused
friendly
structured
clear
supportive
calm
readable
beginner-friendly
non-punitive
```

Code Keys Workshop animation should not feel:

```text
hacker-themed
surveillance-themed
combat-based
loot-based
dangerous
scary
punishing
overstimulating
casino-like
competitive against other students
```

The core feel should be:

```text
a friendly coding workbench where each correct key press powers a safe maker-lab sequence.
```

---

## 3. Core Motion Rule

Animation should clarify command progress, not distract from keyboard practice.

Every animation should help answer one of these questions:

```text
Which command or key should I type?
Where is the active command tile?
What part of the command is complete?
Did I type the correct key?
Do I need to try again?
Is there a hint?
Did the machine activate?
Did I complete the sequence?
Did the game pause?
Did my assist setting apply?
Did my progress save?
```

If an animation does not support one of those questions, keep it subtle or remove it.

---

## 4. System Ownership Rule

Code Keys Workshop owns command/challenge gameplay animation.

Shared systems own shared UI animation.

### Code Keys Workshop owns

```text
command tile glow
active command tile state
symbol/key target token feedback
typed input buffer animation
sequence connector lighting
correct key / command feedback
retry shimmer
hint card reveal
machine activation glow
sequence complete animation
game-specific workbench effects
```

### Shared Game Shell owns

```text
top bar
pause modal
shell layout transitions
Back to Gaming behavior
shared sound / assist / pause access
```

### Keyboard Coach owns

```text
bottom keyboard overlay
active key highlight
home-row guidance
finger/path hint
Keyboard Coach mode transitions
keyboard-specific reduced motion
```

### Accessibility / Assist Controls owns

```text
assist settings panel
setting toggles
slower mode setting
larger command tiles setting
larger letters setting
reduced motion setting
high contrast setting
reduced simultaneous targets setting
simplified commands setting
extra hints setting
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
Code Keys Workshop validates input.
Keyboard Coach only renders guidance.
The workbench shows command targets.
The bottom keyboard is the only Keyboard Coach.
Assist settings never reduce XP.
Machine activation is learning progress, not combat or loot.
Save failure is fail-soft.
```

---

## 5. Motion Priority

Animation priority should be:

```text
1. active command clarity
2. active key / symbol clarity
3. typed progress clarity
4. sequence progress clarity
5. input feedback clarity
6. accessibility
7. beginner coding flow
8. gameplay polish
9. atmosphere
```

Atmospheric workshop effects should never interfere with command tiles, typed progress, instructions, or the bottom Keyboard Coach.

---

## 6. Recommended Timing Guidelines

### Start Workshop

```text
250ms–500ms
```

Use for:

```text
start card transition
first challenge reveal
command tile activation
workbench glow
```

### Command Tile Activation

```text
150ms–300ms
```

Use for:

```text
active tile glow appearing
target token highlight
short command focus pulse
```

### Correct Key / Command Feedback

```text
150ms–300ms
```

Use for:

```text
typed character lock-in
command tile success glow
sequence connector lighting
small lime sparkle
```

### Retry Feedback

```text
200ms–400ms
```

Use for:

```text
soft purple shimmer
same command tile steadying
same target key remaining highlighted
message fade-in
```

### Hint Card Reveal

```text
250ms–450ms
```

Use for:

```text
gentle hint card slide/fade
target cue emphasis
optional simplified prompt reveal
```

### Machine Activation

```text
500ms–900ms
```

Use for:

```text
teal/lime machine port glow
workbench device lighting up
small progress card reveal
circuit line activation
```

### Sequence Complete

```text
700ms–1100ms
```

Use for:

```text
completed command sequence glow
tile connection lighting
small celebration sparkle
next challenge loading cue
```

### Pause

```text
150ms–300ms
```

Use for:

```text
freeze command tiles
dim coding workshop
show shared pause modal
```

### Round End Transition

```text
400ms–700ms
```

Use for:

```text
settle sequence
fade workshop-specific effects
transition to XP / Round Summary
```

---

## 7. Preferred Easing

Use soft easing.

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
elastic bounce
jarring snap
aggressive overshoot
rapid pulsing
screen shake
danger flashes
hacker-alert blinking
```

Code Keys Workshop should feel guided, creative, and stable, not chaotic or alarming.

---

## 8. Core Visual States

Code Keys Workshop should support or safely stub these animation states:

```ts
type CodeKeysWorkshopAnimationState =
  | "idle"
  | "ready"
  | "workshop_starting"
  | "challenge_rendering"
  | "active_command_highlight"
  | "awaiting_input"
  | "correct_input"
  | "retry_input"
  | "hint_reveal"
  | "machine_activated"
  | "sequence_complete"
  | "next_challenge_loading"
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

The Ready state should introduce the workshop without overwhelming the student.

### Default Behavior

Before the workshop starts:

```text
background is calm
challenge preview may glow softly
no active command is running
start card is readable
Keyboard Coach toggle may be visible
Reduced Motion toggle may be visible
```

### Visual Treatment

Allowed:

```text
soft workbench glow
subtle circuit shimmer
gentle challenge preview highlight
Start Workshop button hover/press state
friendly robot helper idle glow if present
```

Avoid:

```text
rapid flashing
alarm lights
hacker terminal animations
too many animated tiles
combat-machine motion
loot/reward effects
```

### Reduced Motion

When Reduced Motion is enabled:

```text
static challenge preview
no pulsing command tiles
no circuit shimmer loop
button state changes only
```

---

## 10. Workshop Start Animation

### Purpose

Workshop start animation shows that the student has begun a coding challenge.

### Default Behavior

When the workshop begins:

```text
initialize round / challenge goal
choose grade-based challenge
build command pattern / sequence
set current step index = 0
determine current target key / symbol / command
send current target key to Keyboard Coach
render active command tile
begin workshop gameplay loop
```

### Visual Treatment

Use:

```text
first command tile glow
short circuit path reveal
small teal workbench pulse
start-card fade
instruction panel reveal
```

### Avoid

Do not:

```text
show a full IDE boot sequence
show warning/error terminal effects
show hacker/security breach visuals
show coins/gems/cash
create race countdown pressure
```

---

## 11. Command Tile Animation

### Purpose

Command tiles show the current command pattern or sequence step.

### Tile States

```ts
type CodeKeysCommandTileVisualState =
  | "default"
  | "active"
  | "completed"
  | "retry"
  | "locked"
  | "sequenceComplete";
```

### Default Tile

```text
soft blue or slate command tile
low circuit glow
available but not competing with active tile
```

### Active Tile

```text
teal / sky blue glow
clear border
subtle focus ring
current key or symbol target nearby
```

### Completed Tile

```text
lime success glow
small check or completed marker if the UI pattern supports it
sequence connector behind it lights softly
```

### Retry Tile

```text
soft purple shimmer
same tile stays active
no red failure styling
```

### Locked / Upcoming Tile

```text
muted slate / blue
low glow
visible but secondary
```

### Sequence Complete Tile

```text
teal-lime connected glow
soft completed state
no casino or loot visual
```

---

## 12. Active Target / Symbol Token Animation

### Purpose

The active key or symbol target tells the student what to type next.

### Default Behavior

When the active step changes:

```text
display current key / symbol target token
display typed progress
display sequence progress
display instruction
send current target key to Keyboard Coach
await student input
```

### Visual Treatment

Use:

```text
teal active token glow
key/symbol label clarity
short focus pulse
typed progress highlight
```

### Important

```text
The workbench can show command tiles and symbol/key target tokens.
The bottom keyboard is the only Keyboard Coach.
Do not render a second full keyboard.
```

### Avoid

Do not:

```text
show a full keyboard inside the workbench
create duplicate keyboard panels
make the token too decorative to read
pulse rapidly
show scary red system warnings
```

---

## 13. Typed Input Buffer Animation

### Purpose

Typed input buffer animation confirms what the student has typed so far.

Example:

```text
R _
RUN
MOVE → TURN → RUN
```

### Default Behavior

When a correct key is pressed:

```text
typed character locks in
typed progress advances
sequence progress updates
next key is highlighted
Keyboard Coach updates to next target
```

### Visual Treatment

Use:

```text
small character lock-in
brief glow behind correct character
soft tile-to-input connection
short progress underline
```

### Incorrect Input

When an incorrect key is pressed:

```text
typed progress does not advance
same active target remains
retry message appears
```

### Reduced Motion

When Reduced Motion is enabled:

```text
use static typed progress update
no animated character slide
no moving sparkle path
```

---

## 14. Sequence Progress Animation

### Purpose

Sequence progress animation shows progress through command order.

Example:

```text
MOVE → TURN → RUN
1 → 2 → 3
```

### Default Behavior

When a command step is completed:

```text
completed step locks in
sequence connector lights
next command step highlights
Keyboard Coach updates to next target
```

### Visual Treatment

Use:

```text
small step-to-step glow
short circuit connector lighting
command tile lock-in
soft flow path highlight
```

### Reduced Motion

When Reduced Motion is enabled:

```text
use static sequence update
no animated circuit path
no moving sparkle trail
```

---

## 15. Correct Command / Key Animation

### Purpose

Correct feedback should clearly show command progress.

### Default Behavior

On correct input:

```text
mark current command step complete
commands_typed + 1 when command-based
symbols_practiced + 1 when symbol-based
total_correct + 1
current_streak + 1
update best_streak
show lime success glow
light circuit connector / sequence step
award small XP / progress credit
advance current step index
```

### Visual Treatment

Allowed:

```text
lime success glow
small circuit sparkle
key/token check
completed command connector lighting
brief “Nice work!” message
```

Suggested copy:

```text
Nice work!
```

### Avoid

Do not use:

```text
coin burst
gem burst
cash reward
loot chest
jackpot effect
large confetti explosion
combat victory effect
```

Correct input is learning progress, not currency or loot.

---

## 16. Retry / Incorrect Key Animation

### Purpose

Retry animation supports the student without shame.

### Default Behavior

On incorrect input:

```text
keep same active command tile
keep same current step index
Keyboard Coach keeps same target key
typed progress does not advance
show gentle retry feedback
increment attempt count for hint logic
allow retry
no XP deduction
```

### Visual Treatment

Use:

```text
soft purple shimmer
active command tile steadies
same target key remains highlighted
small guidance message
```

Suggested copy:

```text
Almost — try the highlighted key.
```

### Avoid

Do not use:

```text
Wrong
Failed
Bad typing
Too slow
Game Over
You Lost
System error
Critical error
red X explosion
harsh buzzer visual
screen shake
warning siren
```

Incorrect input should never feel like punishment or a system failure.

---

## 17. Hint / Extra Help Animation

### Purpose

Hint animation gives supportive guidance after repeated retry attempts or when Extra Hints is enabled.

### Default Behavior

When hint conditions are met:

```text
repeated retry attempt occurs
hint is available
gentle hint card appears
extra hints may show simplified cue or highlighted target
same target remains active
student can retry
```

### Visual Treatment

Use:

```text
small hint card fade/slide
soft cyan or purple border
gentle focus highlight on target token
optional simplified cue reveal
```

Suggested hint copy:

```text
Look at the highlighted key.
Start with the first letter.
Try the next command tile.
```

### Important

```text
Hints are private support.
Hints do not reduce XP.
Do not label hint use publicly.
```

### Avoid

Do not use:

```text
warning animations
failure labels
diagnostic/remedial labels
public hint indicators
XP penalty visuals
```

---

## 18. Machine Activation Animation

### Purpose

Machine activation marks meaningful STEM progress.

### Default Behavior

When machine activation is ready:

```text
machines_activated + 1
friendly machine port glows teal/lime
show “Machine activated!”
mark command tile complete
show small progress card
award machine activation XP / progress credit
prepare next step or complete sequence
```

### Visual Treatment

Use:

```text
teal/lime machine port glow
soft workbench device light-up
small circuit flow into machine
friendly energy pulse
small progress card fade-in
```

Suggested copy:

```text
Machine activated!
```

### Important

Machine activation is learning progress, not combat or loot.

### Avoid

Do not use:

```text
combat machine weapons
lasers aimed at targets
enemy damage
explosions
alarm lights
treasure chest
coins
gems
cash
loot unlock
shop reward
```

---

## 19. Sequence Complete Animation

### Purpose

Sequence complete animation is the main success moment.

### Default Behavior

When sequence is complete:

```text
sequences_completed + 1
award sequence XP
update accuracy
update average response time
add practiced commands / symbols
sequence complete animation
load next challenge or end round
```

### Visual Treatment

Use:

```text
completed command sequence glowing softly
command tiles connected by gentle circuit light
small celebration sparkle
workbench light settles into calm glow
next challenge loading cue
```

Suggested copy:

```text
Great job!
You built the sequence.
Next challenge loading...
```

### Avoid

Do not use:

```text
casino reward effects
coins/gems/cash
loot chest
leaderboard fanfare
combat victory
overwhelming full-screen confetti
hacker success terminal spam
```

---

## 20. Next Challenge Loading Animation

### Purpose

Next challenge loading should bridge from sequence completion into the next command challenge.

### Default Behavior

If the round continues:

```text
select next grade-based challenge
build next command pattern
reset current step index
send first target key to Keyboard Coach
start next challenge
```

### Visual Treatment

Use:

```text
small circuit shimmer
short “Next challenge loading...” pill
command tiles softly reconfigure
workbench pad glow
```

Avoid:

```text
long loading delays
full-screen loading during normal play
loot unlock effects
dramatic system boot animations
```

---

## 21. Pause / Resume Animation

### Purpose

Pause animation should clearly freeze gameplay.

### Default Behavior

On pause:

```text
Shared Game Shell sets isPaused = true
Code Keys Workshop freezes challenge progression
timer pauses
input disables
shared pause modal appears
```

### Visual Treatment

Use:

```text
background dim
frozen command tiles
modal fade in
Keyboard Coach dimmed behind modal
```

### Resume

On resume:

```text
modal closes
timer resumes
input re-enables
Keyboard Coach remains on the current target key
active command tile remains active
```

### Avoid

Do not:

```text
advance sequence while paused
accept gameplay input while paused
reset active key unless restart is selected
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
Code Keys Workshop receives updated settings
Code Keys Workshop applies setting to current challenge if safe
preference save happens separately
```

### Setting Effects

```text
Slower Mode → longer response window / slower sequence pacing
Larger Command Tiles → larger command cards and symbol/key tokens
Larger Letters → larger command text and typed progress
Reduced Motion → static circuit glow / no particle trail
High Contrast → stronger borders and clearer target tokens
Reduced Simultaneous Targets → one active command target at a time
Simplified Commands → shorter pattern or simpler prompt
Extra Hints → earlier/more visible hint card
Keyboard Coach Mode → update shared Keyboard Coach
Show Home Row → update shared Keyboard Coach
Show Finger Guidance → update shared Keyboard Coach
Show Path Hint → update shared Keyboard Coach
Sound → mute/unmute Code Keys Workshop sound hooks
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
Bad at Typing
Slow Learner
Assist penalty
lower XP warning
```

Assist settings never reduce XP.

---

## 23. Reduced Motion Rules

Reduced Motion is required.

When Reduced Motion is enabled, Code Keys Workshop should disable or simplify:

```text
pulsing command tiles
animated circuit shimmer
moving sparkle trails
machine activation bursts
sequence complete particle bursts
looping decorative glows
rapid flashing
screen shake
hacker-alert flicker
```

Replace with:

```text
static active highlights
simple fades
direct state changes
clear text
stable command tiles
static circuit lines
```

Reduced Motion should not make the game harder.

Recommended reduced-motion behavior:

```text
tiles change state instantly or with short fade
sequence lines appear statically
no bobbing tokens
no pulsing circuit effects
no animated path trail
```

---

## 24. High Contrast Rules

High Contrast should improve readability.

When High Contrast is enabled:

```text
increase command tile borders
increase key/symbol token contrast
increase typed progress contrast
increase sequence-progress contrast
increase Keyboard Coach key contrast through shared system
increase focus outlines
reduce decorative glow if it reduces clarity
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
```

Do not rely only on color.

---

## 25. Larger Command Tiles Rules

When Larger Command Tiles is enabled:

```text
increase command tile size
increase symbol/key token size
increase machine target size if relevant
increase touch/click target size where relevant
preserve sequence readability
```

Layout must remain usable.

Avoid:

```text
tiles overlapping heavily
tile labels becoming unreadable
tokens covering the top bar
tokens covering the Keyboard Coach
hint card covering active target
```

---

## 26. Larger Letters Rules

When Larger Letters is enabled:

```text
increase command tile label size
increase symbol/key token label size
increase typed progress label size
increase instruction text size if needed
coordinate with Keyboard Coach larger key labels if supported
```

Layout must remain usable.

Avoid:

```text
labels overflowing command tiles
typed progress clipping
instruction panel becoming too crowded
```

---

## 27. Slower Mode Rules

When Slower Mode is enabled:

```text
increase response window
slow sequence pacing if challenge is timed
reduce pressure
keep scoring fair
do not reduce XP
do not label as Easy Mode
```

Recommended behavior:

```text
responseWindow = baseResponseWindow * 1.35
sequencePacing = baseSequencePacing * 0.75
```

These can be adjusted by grade and playtesting.

---

## 28. Reduced Simultaneous Targets Rules

When Reduced Simultaneous Targets is enabled:

```text
limit active command targets
reduce visual clutter
show one active key or symbol target at a time
dim upcoming command tiles
prioritize current target clarity
```

MVP recommendation:

```text
maxActiveTargets = 1 when enabled
```

This setting should reduce overload without changing the educational objective.

---

## 29. Simplified Commands Rules

When Simplified Commands is enabled:

```text
shorten command sequences
reduce symbol complexity
use simpler command words
reduce simultaneous pattern complexity
show clearer typed progress
```

Examples:

```text
MOVE → RUN
instead of
MOVE → TURN → RUN

R
instead of
RUN

single symbol target
instead of
multi-symbol sequence
```

Important:

```text
Simplified Commands is supportive.
Do not label it Easy Mode.
Do not reduce XP because it is enabled.
```

---

## 30. Extra Hints Rules

When Extra Hints is enabled:

```text
show hint card earlier
make target guidance clearer
show optional simplified cue
highlight target token more clearly
keep same target active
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

## 31. Round End / Summary Transition

### Purpose

Round end should transition from gameplay to shared summary clearly.

### Default Behavior

At end round:

```text
stop challenge progression
freeze current workshop state
calculate XP earned
calculate accuracy
calculate best streak
build Code Keys Workshop game_specific_stats
build SkillGameRoundResult
show XP / Round Summary System
attempt Supabase save
```

### Visual Treatment

Use:

```text
sequence settles
active command tile fades to summary background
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
system-error display
```

---

## 32. Supabase Save / Fail-Soft Animation

Supabase save status is shown through shared systems.

Code Keys Workshop should not create a separate raw error display.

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

## 33. Cleanup / Route Exit Animation

When exiting Code Keys Workshop:

```text
stop timers
clear current challenge
clear current target key
clear command tiles / temporary sequence state
clear typed input buffer
clear Keyboard Coach target / sequence
preserve saved preferences
preserve saved progress
navigate to Gaming Hub
```

Use a normal route transition from the Shared Game Shell.

Do not animate a dramatic failure, system crash, hacked terminal, or workshop breakdown.

---

## 34. Sound Relationship

Code Keys Workshop animation should not depend on sound.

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
/assets/skills/code-keys-workshop/sound-notes.md
```

---

## 35. Performance Rules

Code Keys Workshop animation should be lightweight.

Prioritize:

```text
smooth keyboard input
low-latency key validation
readable command tile states
stable Keyboard Coach updates
minimal rerenders
accessibility settings
```

Avoid:

```text
heavy particle systems
expensive canvas effects unless already used
large continuous background animation
large context updates every frame
blocking animations before input validation
physics systems that complicate simple command practice
complex IDE-like animations
```

Recommended implementation approaches:

```text
CSS transitions for UI elements
simple state-driven command tiles
small SVG or CSS circuit highlights if supported
requestAnimationFrame only if actual workshop animation needs it
memoized settings reads
limited particle count
reduced-motion branch
high-contrast CSS classes
```

---

## 36. Suggested Animation Config Types

Codex may use or adapt these types.

```ts
type CodeKeysWorkshopAnimationConfig = {
  reducedMotion: boolean;
  highContrast: boolean;
  slowerMode: boolean;
  largerCommandTiles: boolean;
  largerLetters: boolean;
  reducedSimultaneousTargets: boolean;
  simplifiedCommands: boolean;
  extraHints: boolean;

  enableCommandTilePulse: boolean;
  enableCircuitShimmer: boolean;
  enableSuccessSparkles: boolean;
  enableRetryShimmer: boolean;
  enableMachineActivationGlow: boolean;
  enableSequenceCompleteSparkle: boolean;

  workshopStartMs: number;
  commandActivationMs: number;
  correctFeedbackMs: number;
  retryFeedbackMs: number;
  hintRevealMs: number;
  machineActivationMs: number;
  sequenceCompleteMs: number;
  roundEndTransitionMs: number;
};
```

Recommended default:

```ts
const codeKeysWorkshopAnimationDefaults: CodeKeysWorkshopAnimationConfig = {
  reducedMotion: false,
  highContrast: false,
  slowerMode: false,
  largerCommandTiles: false,
  largerLetters: false,
  reducedSimultaneousTargets: false,
  simplifiedCommands: false,
  extraHints: false,

  enableCommandTilePulse: true,
  enableCircuitShimmer: true,
  enableSuccessSparkles: true,
  enableRetryShimmer: true,
  enableMachineActivationGlow: true,
  enableSequenceCompleteSparkle: true,

  workshopStartMs: 400,
  commandActivationMs: 220,
  correctFeedbackMs: 220,
  retryFeedbackMs: 300,
  hintRevealMs: 350,
  machineActivationMs: 700,
  sequenceCompleteMs: 900,
  roundEndTransitionMs: 600
};
```

Reduced-motion default:

```ts
const codeKeysWorkshopReducedMotionConfig: CodeKeysWorkshopAnimationConfig = {
  reducedMotion: true,
  highContrast: false,
  slowerMode: false,
  largerCommandTiles: false,
  largerLetters: false,
  reducedSimultaneousTargets: false,
  simplifiedCommands: false,
  extraHints: false,

  enableCommandTilePulse: false,
  enableCircuitShimmer: false,
  enableSuccessSparkles: false,
  enableRetryShimmer: false,
  enableMachineActivationGlow: false,
  enableSequenceCompleteSparkle: false,

  workshopStartMs: 100,
  commandActivationMs: 100,
  correctFeedbackMs: 100,
  retryFeedbackMs: 100,
  hintRevealMs: 150,
  machineActivationMs: 200,
  sequenceCompleteMs: 200,
  roundEndTransitionMs: 200
};
```

---

## 37. Suggested Gameplay Animation Types

```ts
type CodeKeysCommandTileVisualState =
  | "default"
  | "active"
  | "completed"
  | "retry"
  | "locked"
  | "sequenceComplete";

type CodeKeysChallengeType =
  | "single_key_command"
  | "symbol_practice"
  | "command_word"
  | "short_command_sequence"
  | "code_pattern_sequence"
  | "logic_order_sequence"
  | "modifier_key_practice"
  | "debug_the_pattern"
  | "machine_activation_sequence";

type CodeKeysCommandStep = {
  id: string;
  targetKey?: string;
  targetSymbol?: string;
  commandText?: string;
  instruction?: string;
  visualState: CodeKeysCommandTileVisualState;
  isActive: boolean;
  completedAt?: number;
  retriedAt?: number;
  hintShownAt?: number;
};

type CodeKeysChallenge = {
  id: string;
  challengeType: CodeKeysChallengeType;
  commandPattern: CodeKeysCommandStep[];
  currentStepIndex: number;
  typedInputBuffer: string;
  machineGoal?: string;
};
```

---

## 38. Testing Checklist

### Ready / Start

* [ ] Start state appears calmly.
* [ ] Challenge preview is visible but inactive.
* [ ] Start Workshop button works.
* [ ] Keyboard Coach and Reduced Motion toggles are clear if shown.

### Challenge Setup / Generation

* [ ] Grade-based challenge is selected.
* [ ] Command tiles render.
* [ ] Current step index starts at 0.
* [ ] First target key is sent to Keyboard Coach.
* [ ] First command tile highlights.

### Active Challenge

* [ ] Active command tile is obvious.
* [ ] Current key/symbol target token is readable.
* [ ] Typed progress is readable.
* [ ] Sequence progress is readable.
* [ ] Instruction panel is clear.
* [ ] Bottom Keyboard Coach shows the target key.
* [ ] No duplicate Keyboard Coach appears.

### Input Validation

* [ ] Correct input advances command step.
* [ ] Incorrect input keeps same target key.
* [ ] Code Keys Workshop validates input.
* [ ] Keyboard Coach only renders guidance.

### Correct Feedback

* [ ] Correct key shows lime success feedback.
* [ ] Circuit connector lights.
* [ ] Streak updates.
* [ ] Sequence progress updates.
* [ ] No coins/gems/cash appear.
* [ ] No loot chest appears.

### Retry Feedback

* [ ] Retry message appears gently.
* [ ] Same command tile remains active.
* [ ] Same key remains highlighted.
* [ ] No XP deduction occurs.
* [ ] No harsh red error appears.
* [ ] No system-error styling appears.
* [ ] No shame-based copy appears.

### Hint / Extra Help

* [ ] Hint appears only when appropriate.
* [ ] Hint copy is short and supportive.
* [ ] Hint use does not reduce XP.
* [ ] Hint use is not shown publicly.
* [ ] Extra Hints applies without restarting challenge unless necessary.

### Machine Activation

* [ ] Machine activation glow appears.
* [ ] Progress card appears.
* [ ] Machine activation count updates.
* [ ] No combat/weapon visuals appear.
* [ ] No loot/store visuals appear.
* [ ] Next sequence prepares correctly.

### Sequence Complete

* [ ] Sequence completion animation appears.
* [ ] Sequences completed increments.
* [ ] XP awarded as progress.
* [ ] Next challenge loads if round continues.
* [ ] Round ends if goal/time is complete.

### Pause / Resume

* [ ] Pause freezes challenge state.
* [ ] Pause stops timer.
* [ ] Pause disables input.
* [ ] Resume restarts input.
* [ ] Restart resets current challenge.
* [ ] Exit cleans up and returns to Gaming Hub.

### Assist Settings

* [ ] Slower Mode updates response window or pacing.
* [ ] Larger Command Tiles increases tiles/tokens.
* [ ] Larger Letters increases labels.
* [ ] Reduced Motion disables pulsing/particles.
* [ ] High Contrast improves borders/readability.
* [ ] Reduced Simultaneous Targets reduces active target count.
* [ ] Simplified Commands shortens or simplifies challenge where supported.
* [ ] Extra Hints shows earlier hints where supported.
* [ ] Keyboard Coach Mode updates shared Keyboard Coach.
* [ ] Assist usage does not reduce XP.

### Reduced Motion

* [ ] Command tile pulse is disabled or simplified.
* [ ] Circuit shimmer is disabled.
* [ ] Particle trails are disabled.
* [ ] Machine activation burst is simplified.
* [ ] Sequence complete sparkle is simplified.
* [ ] Game remains playable and readable.

### High Contrast

* [ ] Active command tile is clearly visible.
* [ ] Key/symbol target token has sufficient contrast.
* [ ] Typed progress is readable.
* [ ] Feedback is not color-only.
* [ ] Decorative glow does not reduce clarity.

### Round Summary / Save

* [ ] End round shows shared XP / Round Summary.
* [ ] Code Keys Workshop stats appear correctly.
* [ ] Progress saved status appears if save succeeds.
* [ ] Sync-later status appears if save fails.
* [ ] Summary remains visible if save fails.
* [ ] Raw backend errors are hidden.

### Guardrails

* [ ] No duplicate Keyboard Coach.
* [ ] No duplicate top bar.
* [ ] No duplicate assist panel.
* [ ] No duplicate round summary.
* [ ] No full baked-in keyboard panel inside the workbench.
* [ ] No coins/gems/cash.
* [ ] No wallet/store/shop.
* [ ] No loot chest.
* [ ] No leaderboard/ranking.
* [ ] No chat.
* [ ] No combat UI.
* [ ] No weapons/enemies.
* [ ] No scary robots.
* [ ] No hacker/surveillance imagery.
* [ ] No harsh red failure UI.
* [ ] No system-error style failure screen.
* [ ] No XP deduction for mistakes.
* [ ] No shame-based feedback.

---

## 39. Acceptance Criteria

Code Keys Workshop animation is acceptable when:

```text
command tiles are readable
active target key or symbol is obvious
typed progress is clear
sequence progress is clear
correct feedback advances the command sequence
retry feedback is gentle and non-punitive
hints are supportive and private
machine activation feels like learning progress, not combat or loot
sequence completion feels rewarding without coins/gems/cash
pause freezes gameplay correctly
assist settings apply immediately where safe
reduced motion is respected
high contrast improves readability
round summary uses shared system
save failure is fail-soft
shared systems are not duplicated
guardrails are preserved
```

---

## 40. Final Direction

Code Keys Workshop animation should feel like:

```text
a friendly magical coding workbench where each correct key press lights a command tile, powers a safe machine, and helps students build confidence with keyboard-to-code thinking.
```

It should not feel like:

```text
a hacker terminal, combat robot game, loot reward loop, casino system, failure screen, surveillance dashboard, or pressure-heavy typing test.
```

Use motion to support command clarity, symbol recognition, beginner coding confidence, accessibility, and reusable product consistency.

