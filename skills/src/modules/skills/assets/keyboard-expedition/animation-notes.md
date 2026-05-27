````markdown
# Keyboard Expedition Animation Notes

**Game:** Keyboard Expedition  
**Module:** Sage Quest Kids – Skills  
**File:** `/assets/skills/keyboard-expedition/animation-notes.md`  
**Related Assets:**

```text
/assets/skills/keyboard-expedition/background.png
/assets/skills/keyboard-expedition/sprite-sheet.png
/assets/skills/keyboard-expedition/ui-state-sheet.png
/assets/skills/keyboard-expedition/interaction-state-diagram.png
/assets/skills/keyboard-expedition/asset-manifest.md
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

This file defines animation and motion behavior for the Sage Quest Kids Skills game **Keyboard Expedition**.

Keyboard Expedition is a K–5 educational keyboard navigation and typing adventure game where students explore a magical learning trail by pressing target keys, practicing home-row movement, following key paths, and completing route sequences.

The animation goal is to help students understand:

```text
which route marker is active
which key comes next
where the key path starts
where the key path moves
when a key press is correct
when they should retry
when a checkpoint is reached
when a route is complete
when the round is paused
when assist settings are active
when progress saves or syncs later
```

Animations should support keyboard fluency, home-row learning, confidence, readability, and accessibility.

---

## 2. Animation Philosophy

Keyboard Expedition animation should feel:

```text
magical
adventurous
structured
path-based
clear
supportive
calm
readable
age-appropriate
non-punitive
```

Keyboard Expedition animation should not feel:

```text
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
a friendly learning trail where each key press lights the next step on a magical keyboard path.
```

---

## 3. Core Motion Rule

Animation should clarify the key path, not distract from keyboard practice.

Every animation should help answer one of these questions:

```text
Which key should I press?
Where is the active route marker?
Where did the route step move?
Did I press the right key?
Do I need to try again?
Did I reach a checkpoint?
Did I finish the route?
Did the game pause?
Did my assist setting apply?
Did my progress save?
```

If an animation does not support one of those questions, keep it subtle or remove it.

---

## 4. System Ownership Rule

Keyboard Expedition owns route/path gameplay animation.

Shared systems own shared UI animation.

### Keyboard Expedition owns

```text
route marker glow
active route marker state
route path lighting
key target token feedback
sequence progress animation
correct key route-step feedback
retry route shimmer
checkpoint glow
route complete animation
game-specific path effects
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
larger key targets setting
larger letters setting
reduced motion setting
high contrast setting
reduced simultaneous targets setting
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
Keyboard Expedition validates input.
Keyboard Coach only renders guidance.
The map shows route targets.
The bottom keyboard is the only Keyboard Coach.
Assist settings never reduce XP.
Save failure is fail-soft.
```

---

## 5. Motion Priority

Animation priority should be:

```text
1. active key clarity
2. route marker clarity
3. sequence progress clarity
4. input feedback clarity
5. accessibility
6. keyboard practice flow
7. gameplay polish
8. atmosphere
```

Atmospheric map effects should never interfere with key labels, route markers, or the bottom Keyboard Coach.

---

## 6. Recommended Timing Guidelines

### Route Start

```text
250ms–500ms
```

Use for:

```text
route preview glow
first marker activation
gentle path reveal
start expedition button transition
```

### Route Marker Activation

```text
150ms–300ms
```

Use for:

```text
active marker glow appearing
target token highlight
small route-step focus pulse
```

### Correct Key / Step Feedback

```text
150ms–300ms
```

Use for:

```text
key token lock-in
route step lighting
small lime glow
sequence progress update
```

### Retry Feedback

```text
200ms–400ms
```

Use for:

```text
soft purple shimmer
same active marker steadying
same target key remaining highlighted
message fade-in
```

### Checkpoint

```text
500ms–900ms
```

Use for:

```text
warm gold checkpoint glow
small progress card reveal
completed path behind student lighting softly
```

### Route Complete

```text
700ms–1100ms
```

Use for:

```text
completed path glow
route markers connecting by gentle light
small celebration sparkle
next route loading cue
```

### Pause

```text
150ms–300ms
```

Use for:

```text
freeze route marker
dim expedition map
show shared pause modal
```

### Round End Transition

```text
400ms–700ms
```

Use for:

```text
settle route
fade route-specific effects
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
```

Keyboard Expedition should feel guided and stable, not chaotic.

---

## 8. Core Visual States

Keyboard Expedition should support or safely stub these animation states:

```ts
type KeyboardExpeditionAnimationState =
  | "idle"
  | "ready"
  | "route_starting"
  | "route_rendering"
  | "active_marker_highlight"
  | "awaiting_input"
  | "correct_key"
  | "retry_key"
  | "checkpoint_reached"
  | "route_complete"
  | "next_route_loading"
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

The Ready state should introduce the route without overwhelming the student.

### Default Behavior

Before the expedition starts:

```text
background is calm
route preview may glow softly
no active key challenge is running
start card is readable
Keyboard Coach toggle may be visible
Reduced Motion toggle may be visible
```

### Visual Treatment

Allowed:

```text
soft path shimmer
gentle base-camp glow
subtle route preview dots
Start Expedition button hover/press state
```

Avoid:

```text
rapid route pulsing
too many animated markers
treasure/reward effects
combat-like map motion
scary cave/danger animation
```

### Reduced Motion

When Reduced Motion is enabled:

```text
static route preview
no pulsing markers
no path shimmer loop
button state changes only
```

---

## 10. Route Start Animation

### Purpose

Route start animation shows that the student has begun a keyboard path.

### Default Behavior

When the route begins:

```text
initialize route / round
choose grade-based route
build key sequence
set current step index = 0
determine current target key
send current target key to Keyboard Coach
highlight first route marker
```

### Visual Treatment

Use:

```text
first marker glow
short path reveal
small teal route pulse
start-card fade
instruction panel reveal
```

### Avoid

Do not:

```text
animate a full treasure map reveal
show coins/gems/cash
create a race countdown
play danger warning visuals
```

---

## 11. Route Marker Animation

### Purpose

Route markers show where the student is on the key path.

### Marker States

```ts
type RouteMarkerVisualState =
  | "default"
  | "active"
  | "completed"
  | "retry"
  | "locked"
  | "checkpoint";
```

### Default Marker

```text
soft blue or slate marker
low glow
available but not competing with active marker
```

### Active Marker

```text
teal / sky blue glow
clear border
subtle focus ring
current key token nearby
```

### Completed Marker

```text
lime success glow
route segment behind it lights softly
completed state remains readable
```

### Retry Marker

```text
soft purple shimmer
same marker stays active
no red failure styling
```

### Locked / Upcoming Marker

```text
muted slate / blue
low glow
visible but secondary
```

### Checkpoint Marker

```text
warm gold glow
small flag or checkpoint accent
progress card may appear
```

---

## 12. Active Target / Key Token Animation

### Purpose

The active key target token tells the student what key to press next.

### Default Behavior

When the active step changes:

```text
display current key target token
display sequence progress
display instruction
send current target key to Keyboard Coach
await student input
```

### Visual Treatment

Use:

```text
teal active token glow
key label clarity
short focus pulse
sequence progress highlight
```

### Important

```text
The map may show route markers and key target tokens.
The bottom keyboard is the only Keyboard Coach.
Do not render a second full keyboard.
```

### Avoid

Do not:

```text
show a full keyboard inside the map
create duplicate keyboard panels
make the token so decorative that the key label is hard to read
pulse rapidly
```

---

## 13. Sequence Progress Animation

### Purpose

Sequence progress animation confirms the student’s path through a key sequence.

Example:

```text
F → R
A → Q
J → U
```

### Default Behavior

When a correct key is pressed:

```text
completed step locks in
sequence progress advances
next key is highlighted
Keyboard Coach updates to next target
```

### Visual Treatment

Use:

```text
small step-to-step glow
short line connection
letter/token lock-in
soft path trail from source key to target key if enabled
```

### Reduced Motion

When Reduced Motion is enabled:

```text
use static sequence update
no animated trail
no moving sparkle path
```

---

## 14. Correct Key / Step Animation

### Purpose

Correct feedback should clearly show route progress.

### Default Behavior

On correct key:

```text
mark route step complete
route_steps_completed + 1
keys_practiced + 1
total_correct + 1
current_streak + 1
update best_streak
show lime success glow
light completed path segment
award small XP / progress credit
advance current step index
```

### Visual Treatment

Allowed:

```text
lime success glow
small path sparkle
key token check
completed route segment lighting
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
jackpot effect
large confetti explosion
combat victory effect
```

Correct input is learning progress, not currency or loot.

---

## 15. Retry / Incorrect Key Animation

### Purpose

Retry animation supports the student without shame.

### Default Behavior

On incorrect key:

```text
keep same active route marker
keep same current step index
Keyboard Coach keeps same target key
sequence progress does not advance
show gentle retry feedback
allow retry
no XP deduction
```

### Visual Treatment

Use:

```text
soft purple shimmer
active marker steadies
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
red X explosion
harsh buzzer visual
screen shake
```

Incorrect input should never feel like punishment.

---

## 16. Checkpoint Animation

### Purpose

Checkpoint animation marks meaningful learning progress through a route.

### Default Behavior

When checkpoint is reached:

```text
checkpoints_reached + 1
warm gold checkpoint glow
show small progress card
award checkpoint XP / progress credit
update route stats
prepare next sequence
```

### Visual Treatment

Use:

```text
warm gold glow
small flag shimmer
completed path behind marker lights softly
progress card fades in
small star or route-progress sparkle
```

Suggested copy:

```text
Checkpoint reached!
Great progress!
```

### Important

Checkpoint is learning progress, not loot.

### Avoid

Do not use:

```text
treasure chest
coins
gems
cash
shop unlock
loot pile
ranking trophy
leaderboard celebration
```

---

## 17. Route Complete Animation

### Purpose

Route complete animation is the main success moment.

### Default Behavior

When route is complete:

```text
routes_completed + 1
award route XP
update accuracy
update home-row accuracy
update average response time
add practiced keys / sequences
route complete animation
load next route or end round
```

### Visual Treatment

Use:

```text
completed route glowing softly
route markers connecting by gentle light
small celebration sparkle
path settles into calm glow
next route loading cue
```

Suggested copy:

```text
Great job!
You finished the route.
Next path loading...
```

### Avoid

Do not use:

```text
casino reward effects
coins/gems/cash
treasure pile
ranking fanfare
combat victory
overwhelming full-screen confetti
```

---

## 18. Next Route Loading Animation

### Purpose

Next route loading should bridge from route completion into the next path.

### Default Behavior

If the round continues:

```text
select next grade-based route
build next key sequence
reset current step index
send first target key to Keyboard Coach
start next route
```

### Visual Treatment

Use:

```text
small path shimmer
short “Next path loading...” pill
route markers softly reconfigure
base-camp marker glow
```

Avoid:

```text
long loading delays
full-screen loading during normal play
treasure unlock effects
```

---

## 19. Pause / Resume Animation

### Purpose

Pause animation should clearly freeze gameplay.

### Default Behavior

On pause:

```text
Shared Game Shell sets isPaused = true
Keyboard Expedition freezes route progression
timer pauses
input disables
shared pause modal appears
```

### Visual Treatment

Use:

```text
background dim
frozen active route marker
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
route marker remains active
```

### Avoid

Do not:

```text
advance route while paused
accept gameplay input while paused
reset active key unless restart is selected
```

---

## 20. Assist Settings Animation

### Purpose

Assist setting changes should apply immediately and supportively.

### Default Behavior

When assist settings change:

```text
Accessibility / Assist Controls updates local state immediately
Keyboard Expedition receives updated settings
Keyboard Expedition applies setting to current route if safe
preference save happens separately
```

### Setting Effects

```text
Slower Mode → longer response window / slower sequence pacing
Larger Key Targets → larger route markers and key tokens
Larger Letters → larger key labels and sequence text
Reduced Motion → static path glow / no particle trail
High Contrast → stronger borders and clearer route states
Reduced Simultaneous Targets → one active key target at a time
Keyboard Coach Mode → update shared Keyboard Coach
Show Home Row → update shared Keyboard Coach
Show Finger Guidance → update shared Keyboard Coach
Show Path Hint → update shared Keyboard Coach
Sound → mute/unmute Keyboard Expedition sound hooks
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
Assist penalty
lower XP warning
```

Assist settings never reduce XP.

---

## 21. Reduced Motion Rules

Reduced Motion is required.

When Reduced Motion is enabled, Keyboard Expedition should disable or simplify:

```text
pulsing route markers
animated path shimmer
moving sparkle trails
checkpoint burst expansion
route-complete particle burst
looping decorative glows
rapid flashing
screen shake
```

Replace with:

```text
static active highlights
simple fades
direct state changes
clear text
stable route markers
```

Reduced Motion should not make the game harder.

Recommended reduced-motion behavior:

```text
markers change state instantly or with short fade
route lines appear statically
no bobbing route tokens
no pulsing path effects
no animated finger-path trail
```

---

## 22. High Contrast Rules

High Contrast should improve readability.

When High Contrast is enabled:

```text
increase route marker borders
increase key token contrast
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

## 23. Larger Key Targets Rules

When Larger Key Targets is enabled:

```text
increase route marker size
increase key target token size
increase checkpoint marker size
increase touch/click target size where relevant
preserve route readability
```

Layout must remain usable.

Avoid:

```text
markers overlapping heavily
route labels becoming unreadable
tokens covering the top bar
tokens covering the Keyboard Coach
checkpoint card covering active target
```

---

## 24. Larger Letters Rules

When Larger Letters is enabled:

```text
increase key token label size
increase sequence progress label size
increase instruction text size if needed
coordinate with Keyboard Coach larger key labels if supported
```

Layout must remain usable.

Avoid:

```text
key labels overflowing tokens
sequence progress clipping
instruction panel becoming too crowded
```

---

## 25. Slower Mode Rules

When Slower Mode is enabled:

```text
increase response window
slow route pacing if route is timed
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

## 26. Reduced Simultaneous Targets Rules

When Reduced Simultaneous Targets is enabled:

```text
limit active route targets
reduce visual clutter
show one active key target at a time
dim upcoming markers
prioritize current key clarity
```

MVP recommendation:

```text
maxActiveTargets = 1 when enabled
```

This setting should reduce overload without changing the educational objective.

---

## 27. Round End / Summary Transition

### Purpose

Round end should transition from gameplay to shared summary clearly.

### Default Behavior

At end round:

```text
stop route progression
freeze current route
calculate XP earned
calculate accuracy
calculate best streak
calculate home-row accuracy
build Keyboard Expedition game_specific_stats
build SkillGameRoundResult
show XP / Round Summary System
attempt Supabase save
```

### Visual Treatment

Use:

```text
path settles
active route marker fades to summary background
summary card transition handled by XP / Round Summary System
```

Avoid:

```text
Game Over screen
failure screen
rank reveal
leaderboard reveal
cash/coin reward animation
treasure unlock animation
```

---

## 28. Supabase Save / Fail-Soft Animation

Supabase save status is shown through shared systems.

Keyboard Expedition should not create a separate raw error display.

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
```

Save failure is fail-soft.

---

## 29. Cleanup / Route Exit Animation

When exiting Keyboard Expedition:

```text
stop timers
clear current route
clear current target key
clear route markers / temporary path state
clear Keyboard Coach target / sequence
preserve saved preferences
preserve saved progress
navigate to Gaming Hub
```

Use a normal route transition from the Shared Game Shell.

Do not animate a dramatic failure, lost map, or storm/danger collapse.

---

## 30. Sound Relationship

Keyboard Expedition animation should not depend on sound.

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
/assets/skills/keyboard-expedition/sound-notes.md
```

---

## 31. Performance Rules

Keyboard Expedition animation should be lightweight.

Prioritize:

```text
smooth keyboard input
low-latency key validation
readable route marker states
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
physics systems that complicate simple key practice
```

Recommended implementation approaches:

```text
CSS transitions for UI elements
simple state-driven route markers
small SVG or CSS path highlights if supported
requestAnimationFrame only if actual route movement needs it
memoized settings reads
limited particle count
reduced-motion branch
high-contrast CSS classes
```

---

## 32. Suggested Animation Config Types

Codex may use or adapt these types.

```ts
type KeyboardExpeditionAnimationConfig = {
  reducedMotion: boolean;
  highContrast: boolean;
  slowerMode: boolean;
  largerKeyTargets: boolean;
  largerLetters: boolean;
  reducedSimultaneousTargets: boolean;

  enableRoutePulse: boolean;
  enablePathShimmer: boolean;
  enableSuccessSparkles: boolean;
  enableRetryShimmer: boolean;
  enableCheckpointGlow: boolean;
  enableRouteCompleteSparkle: boolean;

  routeStartMs: number;
  markerActivationMs: number;
  correctFeedbackMs: number;
  retryFeedbackMs: number;
  checkpointMs: number;
  routeCompleteMs: number;
  roundEndTransitionMs: number;
};
```

Recommended default:

```ts
const keyboardExpeditionAnimationDefaults: KeyboardExpeditionAnimationConfig = {
  reducedMotion: false,
  highContrast: false,
  slowerMode: false,
  largerKeyTargets: false,
  largerLetters: false,
  reducedSimultaneousTargets: false,

  enableRoutePulse: true,
  enablePathShimmer: true,
  enableSuccessSparkles: true,
  enableRetryShimmer: true,
  enableCheckpointGlow: true,
  enableRouteCompleteSparkle: true,

  routeStartMs: 400,
  markerActivationMs: 220,
  correctFeedbackMs: 220,
  retryFeedbackMs: 300,
  checkpointMs: 700,
  routeCompleteMs: 900,
  roundEndTransitionMs: 600
};
```

Reduced-motion default:

```ts
const keyboardExpeditionReducedMotionConfig: KeyboardExpeditionAnimationConfig = {
  reducedMotion: true,
  highContrast: false,
  slowerMode: false,
  largerKeyTargets: false,
  largerLetters: false,
  reducedSimultaneousTargets: false,

  enableRoutePulse: false,
  enablePathShimmer: false,
  enableSuccessSparkles: false,
  enableRetryShimmer: false,
  enableCheckpointGlow: false,
  enableRouteCompleteSparkle: false,

  routeStartMs: 100,
  markerActivationMs: 100,
  correctFeedbackMs: 100,
  retryFeedbackMs: 100,
  checkpointMs: 150,
  routeCompleteMs: 200,
  roundEndTransitionMs: 200
};
```

---

## 33. Suggested Gameplay Animation Types

```ts
type RouteMarkerVisualState =
  | "default"
  | "active"
  | "completed"
  | "retry"
  | "locked"
  | "checkpoint";

type KeyboardExpeditionRouteStep = {
  id: string;
  targetKey: string;
  sourceKey?: string;
  fingerHint?: string;
  pathHint?: string;
  visualState: RouteMarkerVisualState;
  isActive: boolean;
  isCheckpoint?: boolean;
  completedAt?: number;
  retriedAt?: number;
};

type KeyboardExpeditionRoute = {
  id: string;
  routeType:
    | "home_row_practice"
    | "top_row_reach"
    | "bottom_row_reach"
    | "left_hand_path"
    | "right_hand_path"
    | "alternating_hands"
    | "short_sequence"
    | "word_pattern_path";
  steps: KeyboardExpeditionRouteStep[];
  currentStepIndex: number;
};
```

---

## 34. Testing Checklist

### Ready / Start

* [ ] Start state appears calmly.
* [ ] Route preview is visible but inactive.
* [ ] Start Expedition button works.
* [ ] Keyboard Coach and Reduced Motion toggles are clear if shown.

### Route Setup / Generation

* [ ] Grade-based route is selected.
* [ ] Route nodes render.
* [ ] Current step index starts at 0.
* [ ] First target key is sent to Keyboard Coach.
* [ ] First route marker highlights.

### Active Target

* [ ] Active route marker is obvious.
* [ ] Current key target token is readable.
* [ ] Sequence progress is readable.
* [ ] Instruction panel is clear.
* [ ] Bottom Keyboard Coach shows the target key.
* [ ] No duplicate Keyboard Coach appears.

### Input Validation

* [ ] Correct key advances route step.
* [ ] Incorrect key keeps same target key.
* [ ] Keyboard Expedition validates input.
* [ ] Keyboard Coach only renders guidance.

### Correct Feedback

* [ ] Correct key shows lime success feedback.
* [ ] Route segment lights.
* [ ] Streak updates.
* [ ] Sequence progress updates.
* [ ] No coins/gems/cash appear.

### Retry Feedback

* [ ] Retry message appears gently.
* [ ] Same route marker remains active.
* [ ] Same key remains highlighted.
* [ ] No XP deduction occurs.
* [ ] No harsh red error appears.
* [ ] No shame-based copy appears.

### Checkpoint

* [ ] Checkpoint glow appears.
* [ ] Progress card appears.
* [ ] Checkpoint count updates.
* [ ] No treasure/loot visuals appear.
* [ ] Next sequence prepares correctly.

### Route Complete

* [ ] Route completion animation appears.
* [ ] Routes completed increments.
* [ ] XP awarded as progress.
* [ ] Next route loads if round continues.
* [ ] Round ends if goal/time is complete.

### Pause / Resume

* [ ] Pause freezes route state.
* [ ] Pause stops timer.
* [ ] Pause disables input.
* [ ] Resume restarts input.
* [ ] Restart resets current route.
* [ ] Exit cleans up and returns to Gaming Hub.

### Assist Settings

* [ ] Slower Mode updates response window or pacing.
* [ ] Larger Key Targets increases markers/tokens.
* [ ] Larger Letters increases key labels.
* [ ] Reduced Motion disables pulsing/particles.
* [ ] High Contrast improves borders/readability.
* [ ] Reduced Simultaneous Targets reduces active target count.
* [ ] Keyboard Coach Mode updates shared Keyboard Coach.
* [ ] Assist usage does not reduce XP.

### Reduced Motion

* [ ] Route pulse is disabled or simplified.
* [ ] Path shimmer is disabled.
* [ ] Particle trails are disabled.
* [ ] Checkpoint burst is simplified.
* [ ] Route complete sparkle is simplified.
* [ ] Game remains playable and readable.

### High Contrast

* [ ] Active route marker is clearly visible.
* [ ] Key target token has sufficient contrast.
* [ ] Sequence progress is readable.
* [ ] Feedback is not color-only.
* [ ] Decorative glow does not reduce clarity.

### Round Summary / Save

* [ ] End round shows shared XP / Round Summary.
* [ ] Keyboard Expedition stats appear correctly.
* [ ] Progress saved status appears if save succeeds.
* [ ] Sync-later status appears if save fails.
* [ ] Summary remains visible if save fails.
* [ ] Raw backend errors are hidden.

### Guardrails

* [ ] No duplicate Keyboard Coach.
* [ ] No duplicate top bar.
* [ ] No duplicate assist panel.
* [ ] No duplicate round summary.
* [ ] No full baked-in keyboard panel inside the map.
* [ ] No coins/gems/cash.
* [ ] No wallet/store/shop.
* [ ] No treasure reward pile.
* [ ] No leaderboard/ranking.
* [ ] No chat.
* [ ] No combat UI.
* [ ] No weapons/enemies.
* [ ] No scary cave/failure screen.
* [ ] No harsh red failure UI.
* [ ] No XP deduction for mistakes.
* [ ] No shame-based feedback.

---

## 35. Acceptance Criteria

Keyboard Expedition animation is acceptable when:

```text
route markers are readable
active target key is obvious
sequence progress is clear
correct feedback advances the route
retry feedback is gentle and non-punitive
checkpoints feel like learning progress, not loot
route completion feels rewarding without coins/gems/cash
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

## 36. Final Direction

Keyboard Expedition animation should feel like:

```text
a friendly magical keyboard trail where each correct key press lights the next step and helps students build confidence through home-row movement and key-path practice.
```

It should not feel like:

```text
a treasure hunt, combat challenge, casino reward loop, failure screen, or pressure-heavy typing test.
```

Use motion to support route clarity, keyboard learning, confidence, accessibility, and reusable product consistency.

````

