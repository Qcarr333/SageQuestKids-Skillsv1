
This document keeps the initial implementation focused on **child-facing `/skills` Healthy Play only**, while documenting future parent/teacher animation references as non-build scope for now. The current manifest defines the initial scope, approved flows, guardrails, button behavior, XP balance rules, and future-only adult controls. 

````markdown
# Healthy Play System — Animation Notes

System name: Healthy Play System  
Asset root: `/assets/skills/shared/healthy-play/`  
Initial implementation scope: `/skills` games only  
Primary file: `/assets/skills/shared/healthy-play/animation-notes.md`

---

## 1. Animation Purpose

Healthy Play animations should make wellness prompts feel:

- calm
- kind
- optional
- safe
- supportive
- low-stimulation
- easy for K–5 students to understand

Animations should help the student notice a Healthy Play state without making the state feel like an alarm, punishment, lockout, or reward burst.

Healthy Play animations should support:

- soft reminders
- break prompts
- hydration reminders
- eye-rest reminders
- stretch / movement / hand break prompts
- Calm Mode transitions
- XP efficiency messages
- progress protected states
- save/sync states
- summary states
- simple child-facing settings
- navigation prompts

---

## 2. Animation Tone

Healthy Play animation should feel like:

```text
a gentle nudge
a calm wellness layer
a soft pause
a friendly reminder
a safe return-to-learning cue
````

Healthy Play animation should not feel like:

```text
a warning
a penalty
a countdown
a forced timeout
a parent control lock
a medical emergency
a slot-machine reward
a leaderboard celebration
a surveillance alert
```

---

## 3. Global Animation Principles

Use these principles across all Healthy Play animations:

```text
slow enough to feel calm
short enough to avoid distraction
low contrast unless High Contrast is enabled
soft easing
limited repetition
no flashing
no aggressive bounce
no urgent shake
no red alarm pulse
no reward explosion
no forced attention trap
```

Preferred motion style:

```text
soft fade
gentle slide
slow scale-in
light breathing pulse
subtle glow
small leaf drift
quiet cloud movement
gentle ring expansion
smooth dim/undim
```

Avoid:

```text
fast flashing
screen shake
jitter
aggressive pop
oversized confetti
rapid sparkles
red pulse
countdown shake
warning vibration
slot-machine spin
coin burst
trophy fanfare
```

---

## 4. Motion Timing Guidelines

Recommended default durations:

```ts
export const HEALTHY_PLAY_MOTION_TIMING = {
  toastEnterMs: 280,
  toastExitMs: 220,
  panelEnterMs: 360,
  panelExitMs: 260,
  modalEnterMs: 320,
  modalExitMs: 240,
  calmModeTransitionMs: 600,
  breakCardTransitionMs: 400,
  summaryEnterMs: 420,
  saveSuccessMs: 700,
  syncLaterPulseMs: 1400,
  gentlePulseLoopMs: 1800,
  breathingLoopMs: 4000,
} as const;
```

General limits:

```text
Most entrance animations should finish under 500ms.
Calm Mode transitions may take 500–800ms.
Breathing animations may loop slowly.
Reminder loops should be subtle and limited.
Reduced Motion should disable looping motion.
```

---

## 5. Easing Guidelines

Use calm easing curves:

```ts
export const HEALTHY_PLAY_EASING = {
  gentleOut: "cubic-bezier(0.16, 1, 0.3, 1)",
  softInOut: "cubic-bezier(0.45, 0, 0.55, 1)",
  calmSlide: "cubic-bezier(0.22, 1, 0.36, 1)",
  breathe: "cubic-bezier(0.37, 0, 0.63, 1)",
} as const;
```

Avoid sharp motion curves that feel like alerts:

```text
no hard snap
no elastic bounce
no aggressive overshoot
no warning-style pulse
```

---

# 6. State-Specific Animation Notes

## 6.1 Healthy Play Idle / Not Triggered

Purpose:

Healthy Play should be almost invisible while the student is playing.

Animation behavior:

```text
small leaf/status chip may softly fade in
no pulsing unless a reminder is near
no constant animation
no distraction from the game
```

Recommended animation:

```text
status chip fade-in: 250ms
optional idle leaf shimmer: disabled by default
```

Do not:

```text
animate continuously
show timer pressure
show warning color
show active tracking animation
```

---

## 6.2 Soft Reminder Toast

Used for:

```text
stretch reminder
hydration reminder
eye-rest reminder
breathing reminder
hands reminder
posture reminder
calm focus reminder
```

Animation behavior:

```text
toast slides in gently from lower corner or side
toast opacity fades from 0 to 1
soft glow expands once behind icon
game remains visible and playable
```

Recommended animation:

```text
enter: fade + 8px slide, 280ms
icon glow: one soft ring expansion, 700ms
exit: fade + slight slide, 220ms
```

Do not:

```text
block the game with aggressive modal
shake the toast
flash red
play warning animation
pulse indefinitely
```

---

## 6.3 Reminder Icon Pulse

Use a very subtle pulse for reminder icons.

Recommended:

```text
scale 1.0 → 1.04 → 1.0
opacity 0.9 → 1.0 → 0.9
duration 1800ms
maximum 2 loops
```

Reduced Motion replacement:

```text
static icon with stronger outline
no pulse
```

---

## 6.4 Hydration Reminder

Animation behavior:

```text
small water droplet glow
slow ripple ring
optional tiny water shimmer
```

Recommended:

```text
droplet fade-in: 250ms
ripple ring: 1200ms, one loop
```

Avoid:

```text
splashy reward effects
sports-drink energy visuals
urgent medical warning tone
```

---

## 6.5 Eye-Rest Reminder

Animation behavior:

```text
soft eye/cloud icon fades in
background behind toast subtly cools
optional slow blink icon
```

Recommended:

```text
blink cycle: 2200ms, maximum 2 loops
cloud drift: optional and very subtle
```

Reduced Motion replacement:

```text
static eye/cloud icon
no blink animation
```

Avoid:

```text
scary eye strain visuals
red eye warning
medical emergency styling
```

---

## 6.6 Stretch / Movement Reminder

Animation behavior:

```text
small stretch figure gently rises or expands
leaf accent drifts once
button area remains still
```

Recommended:

```text
figure scale: 0.96 → 1.0, 300ms
leaf drift: 900ms, one pass
```

Avoid:

```text
fitness challenge animation
race animation
exercise pressure
fast bouncing character
```

---

## 6.7 Gentle Break Panel

Animation behavior:

```text
panel slides in softly from side
game behind panel dims or softens
background blur may increase slightly
panel actions appear after panel settles
```

Recommended:

```text
background soften: 250ms
panel slide/fade: 360ms
button fade stagger: 60ms each
```

Do not:

```text
hard-lock the screen
use access-denied visual
show countdown alarm
use red overlay
```

---

## 6.8 Break Started State

Animation behavior:

```text
center card fades in
soft breathing circle appears
game state remains visible behind softened overlay
break icon gently scales in
```

Recommended:

```text
overlay fade: 300ms
card scale/fade: 320ms
breathing circle start: after card enters
```

Do not:

```text
make the break feel like punishment
show lock icon
show forced timeout animation
show red timer
```

---

## 6.9 Break In Progress State

Animation behavior:

```text
breathing circle slowly expands and contracts
optional soft leaf/cloud movement
break activity icons remain calm and static unless selected
```

Recommended breathing loop:

```text
inhale expand: 2000ms
exhale contract: 2000ms
total loop: 4000ms
scale range: 1.0 → 1.08 → 1.0
opacity range: 0.7 → 1.0 → 0.7
```

Reduced Motion replacement:

```text
static breathing circle
instructional icon remains visible
no loop
```

Do not:

```text
use urgent countdown
force a timer
show punishment lock
flash screen
```

---

## 6.10 Break Activity Selection

When a student selects a break activity:

```text
selected activity chip softly highlights
icon glow appears once
card content fades to selected activity
```

Recommended:

```text
chip highlight: 180ms
icon glow: 600ms
content fade: 220ms
```

Do not:

```text
reward with coins/gems
make selection feel like winning
use excessive celebration
```

---

## 6.11 Break Complete / Resume Ready

Animation behavior:

```text
leaf/check glow appears
sunrise/cloud accent softly fades in
Resume button becomes visually primary
```

Recommended:

```text
check glow: 700ms
sunrise fade: 400ms
button emphasis: 250ms
```

Do not:

```text
use confetti overload
use trophy fanfare
show streak fire
make break completion reward-addictive
```

---

## 6.12 Calm Mode Suggestion

Animation behavior:

```text
Calm Mode card softly fades in
preview area shows gentle before/after reduction
moon/cloud/leaf icon glows softly
```

Recommended:

```text
card fade: 320ms
preview transition: 600ms
icon glow: 900ms, one loop
```

Do not:

```text
use clinical warning visuals
make student feel overstimulated or wrong
use dark scary dimming
```

---

## 6.13 Calm Mode Active

When Calm Mode is enabled:

```text
colors soften over 600ms
sparkles reduce or disappear
animations become slower or static
audio intensity may lower
Calm Mode chip fades in
```

Recommended:

```text
global visual transition: 600–800ms
chip fade-in: 250ms
effect reduction: immediate or within 300ms
```

Rules:

```text
Calm Mode changes presentation, not progress.
Calm Mode does not reset XP efficiency automatically.
Calm Mode should not feel like punishment.
```

---

## 6.14 Soft Cooldown / Variety Suggestion

Animation behavior:

```text
branching path icon appears with soft glow
four abstract module tiles fade in
Try Something Else button may receive a subtle glow
```

Recommended:

```text
path glow: 800ms, one pass
tiles fade/stagger: 80ms each
button glow: 1000ms, maximum 1 loop
```

Do not:

```text
show full Math/Reading/Coding screens
show heavy module-specific UI
force navigation
block Keep Playing
```

---

## 6.15 XP Efficiency Message

Animation behavior:

```text
sprout/progress ring gently fills or glows
XP message card appears calmly
Take a Break button may receive subtle supportive emphasis
```

Recommended:

```text
card fade/slide: 300ms
progress ring fill: 600ms
sprout glow: 800ms, one pass
```

Do not:

```text
use coins
use gems
use cash
use treasure
use store visuals
use slot-machine effects
use red warning
use shame language
```

XP animation rule:

```text
XP efficiency modifies future awards only.
Already-earned XP is never removed.
Animation should never imply lost rewards.
```

---

## 6.16 Progress Protected State

Animation behavior:

```text
shield/check fades in
cloud/check softly connects with dotted line
saved state chip appears
```

Recommended:

```text
shield fade/scale: 300ms
cloud fade: 250ms
check glow: 650ms
```

Do not:

```text
show danger or failure
show raw technical error
make local save look scary
```

---

## 6.17 Save Success

Animation behavior:

```text
cloud/check icon appears
soft green/teal confirmation glow
summary state remains visible
```

Recommended:

```text
cloud check fade: 250ms
confirmation glow: 700ms
status chip fade: 200ms
```

Do not:

```text
use reward burst
use confetti overload
use loud celebration
```

---

## 6.18 Sync Later

Animation behavior:

```text
cloud/clock icon appears
slow calm pulse
local progress protected chip appears
```

Recommended:

```text
cloud clock fade: 250ms
sync pulse: 1400ms, maximum 2 loops
local chip fade: 200ms
```

Reduced Motion replacement:

```text
static cloud/clock icon
status text visible
no pulse
```

Do not:

```text
show red error
show scary offline warning
show backend/database error
show panic animation
```

---

## 6.19 Simple Healthy Play Settings

Animation behavior:

```text
settings panel fades in
toggle changes animate softly
Save Settings button becomes active when dirty
```

Recommended:

```text
panel fade: 280ms
toggle slide: 160ms
dirty-state button emphasis: 240ms
save confirmation: 650ms
```

Do not:

```text
show adult controls
show parent dashboard
show teacher dashboard
show daily/session limit controls in child settings
```

---

## 6.20 Accessibility Presentation States

### Reduced Motion

Disable or replace:

```text
looping pulses
sweeping rings
animated sparkles
leaf drift
large transitions
breathing loop motion
```

Use instead:

```text
static outlines
opacity changes only
instant state changes where appropriate
simple fades under 150ms
```

### High Contrast

Use:

```text
stronger outlines
pattern-supported states
non-color-only active indicators
clear focus rings
higher button contrast
```

Avoid:

```text
color-only distinction
low-contrast pastel-only states
thin outlines
```

### Larger Text

Use:

```text
larger labels
more spacious cards
less text per card
no clipped buttons
```

### Quiet Breaks

Use:

```text
lower visual intensity
minimal icons
no sparkle effects
sound-off cue
soft palette
```

---

# 7. Button Animation Notes

Approved child-facing buttons:

```text
Keep Playing
Take a Break
Remind Me Later
Resume
Try Something Else
Return to Skills Page
Yes, Make It Calm
Save Settings
Done
```

## Button Hover / Focus

Use:

```text
soft outline glow
slight elevation
subtle color shift
visible focus ring
```

Recommended:

```text
hover/focus: 120–160ms
active press: 80–120ms
```

Avoid:

```text
large bounce
shake
red warning focus
confetti on click
coin burst
```

## Button-Specific Animation

### Keep Playing

```text
small play-arrow glow
quick fade after click
returns to game immediately
```

### Take a Break

```text
leaf/cushion glow
break panel opens softly
game state preserved
```

### Remind Me Later

```text
clock/cloud icon glow
toast fades out
snooze state stored
```

### Resume

```text
play-arrow/sunrise glow
overlay fades out
exact game state returns
```

### Try Something Else

```text
branching path glow
save/sync runs first
route to future Site Module Landing Page placeholder
```

### Return to Skills Page

```text
skills-grid/return-arrow glow
save/sync runs first
route to /skills or Skills games hub
```

### Yes, Make It Calm

```text
moon/cloud glow
Calm Mode transition begins
```

### Save Settings

```text
button shows soft saving state
then Save Success or Sync Later
```

### Done

```text
settings panel closes softly
returns to previous state
```

---

# 8. Route Transition Animation

## Try Something Else

Route purpose:

```text
Future Site Module Landing Page
```

Animation:

```text
save/sync status appears briefly
current state softens
branching path icon glows
transition out with fade
```

Important:

```text
Do not show full Site Module Landing Page in initial build.
Route may be a placeholder until landing page is designed and built.
```

## Return to Skills Page

Route purpose:

```text
/skills or Skills games hub
```

Animation:

```text
save/sync status appears briefly
skills grid icon glows
return arrow animates softly
transition out with fade
```

Important:

```text
Return to Skills Page is not the same as Try Something Else.
```

## Resume

Animation:

```text
overlay fades out
background game undims
student returns to exact prior state
```

Important:

```text
Current game state must be preserved.
No game reset.
No round reset.
No progress loss.
```

---

# 9. XP Balance Animation Notes

XP balance animation should communicate learning rhythm, not reward value.

Use:

```text
sprout growth
gentle progress ring
soft shield/check
balanced wave
healthy rhythm marker
```

Avoid:

```text
coins
gems
cash
wallet
store
shop
loot
treasure
jackpot
slot-machine effects
trophy race
leaderboard shine
```

XP slowdown animation:

```text
calm progress ring shift
no dramatic loss animation
no shrinking XP pile
no negative red animation
```

Break restoration animation:

```text
sprout brightens
rhythm wave smooths
healthy rhythm chip appears
```

Never imply:

```text
earned XP was removed
student failed
student is being punished
```

---

# 10. Save / Sync Animation Notes

Save/sync animation should feel reassuring.

States:

```text
saving
saved
sync_later
retrying
failed_soft
```

## Saving

```text
small cloud loop or dot pulse
duration should be brief
no spinner overload
```

## Saved

```text
cloud/check glow
soft confirmation
```

## Sync Later

```text
cloud/clock icon
slow pulse
local protected chip
```

## Retry

```text
quiet sync loop
no warning alarm
```

## Failed Soft

```text
show calm local protection state
do not expose backend error
do not block student
```

---

# 11. Future Parent / Teacher Animation Notes

These animations are future-aligned only.

Do not build in initial `/skills` implementation unless parent/teacher dashboards already exist.

Future adult settings animation may include:

```text
settings card fade-in
toggle movement
slider drag
save confirmation
sync-later status
privacy shield glow
adult override approval glow
future badge fade
```

Adult settings animation should feel:

```text
calm
trustworthy
private
administrative
supportive
```

Adult settings animation should not feel:

```text
surveillance-like
punitive
high-stakes
monitoring-heavy
scoreboard-like
```

---

# 12. Guardrails

Hard animation guardrails:

```text
No harsh lockouts
No shame animation
No red alarm pulse
No flashing
No siren motion
No countdown pressure
No screen shake
No aggressive modal slam
No coins/gems/cash
No loot/reward burst
No jackpot/slot-machine animation
No leaderboard shine
No public comparison animation
No surveillance scan
No angry mascot
No crying child
No medical emergency styling
No raw backend error animation
No accessibility penalty animation
No parent/teacher dashboard animation in initial build
```

---

# 13. Recommended Implementation Helpers

```ts
export const HEALTHY_PLAY_MOTION_PRESETS = {
  softFadeIn: {
    opacity: [0, 1],
    durationMs: 280,
  },

  softFadeOut: {
    opacity: [1, 0],
    durationMs: 220,
  },

  gentleSlideIn: {
    opacity: [0, 1],
    translateY: [8, 0],
    durationMs: 280,
  },

  panelSlideIn: {
    opacity: [0, 1],
    translateX: [24, 0],
    durationMs: 360,
  },

  calmScaleIn: {
    opacity: [0, 1],
    scale: [0.96, 1],
    durationMs: 320,
  },

  softGlowOnce: {
    opacity: [0, 0.45, 0],
    scale: [0.96, 1.08, 1.12],
    durationMs: 700,
  },

  breathingCircle: {
    scale: [1, 1.08, 1],
    opacity: [0.7, 1, 0.7],
    durationMs: 4000,
  },

  reducedMotionFade: {
    opacity: [0, 1],
    durationMs: 120,
  },
} as const;
```

---

# 14. CSS Variable Suggestions

```css
:root {
  --healthy-play-motion-fast: 160ms;
  --healthy-play-motion-default: 280ms;
  --healthy-play-motion-panel: 360ms;
  --healthy-play-motion-calm: 600ms;
  --healthy-play-motion-breathe: 4000ms;

  --healthy-play-ease-gentle-out: cubic-bezier(0.16, 1, 0.3, 1);
  --healthy-play-ease-soft-in-out: cubic-bezier(0.45, 0, 0.55, 1);
  --healthy-play-ease-calm-slide: cubic-bezier(0.22, 1, 0.36, 1);
}
```

Reduced Motion override:

```css
@media (prefers-reduced-motion: reduce) {
  .healthy-play-motion {
    animation: none !important;
    transition-duration: 120ms !important;
  }

  .healthy-play-loop {
    animation: none !important;
  }
}
```

---

# 15. QA Checklist

Before shipping Healthy Play animations, confirm:

```text
Animations are calm and short.
No animation feels like punishment.
No animation blocks learning unnecessarily.
Reduced Motion disables loops and sweeping motion.
High Contrast states do not rely on color alone.
Break state preserves current game state.
Resume returns to exact game state.
Save/sync failures are fail-soft.
XP animations do not look like currency.
No coins, gems, loot, cash, or store visuals appear.
No leaderboards or rankings appear.
No red alarm styling appears.
No parent/teacher dashboard animations are included in the first /skills build.
Try Something Else and Return to Skills Page animate as separate routes.
```

---

# 16. Final Animation Goal

Healthy Play animation should make the system feel:

```text
kind
calm
supportive
safe
private
child-friendly
low-stimulation
easy to leave
easy to resume
easy to trust
```

The student should understand:

```text
I can keep playing.
I can take a break.
I can come back safely.
My progress is protected.
This is guidance, not punishment.
```

```
```
