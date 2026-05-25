````markdown
# Droplets Animation Notes

**Game:** Droplets  
**Module:** Sage Quest Kids – Skills  
**File:** `/assets/skills/droplets/animation-notes.md`  
**Related Assets:**

```text
/assets/skills/droplets/background.png
/assets/skills/droplets/sprite-sheet.png
/assets/skills/droplets/ui-state-sheet.png
/assets/skills/droplets/interaction-state-diagram.png
/assets/skills/droplets/asset-manifest.md
````

---

## 1. Purpose

This file defines the animation and motion behavior for the Droplets game.

The goal is to help Codex refine the existing Droplets implementation with animation rules that are:

* calm
* readable
* accessible
* educational
* non-punitive
* low-stress
* consistent with the Sage Quest Kids Skills module

Droplets should feel like a gentle rain-powered word-building game, not a fast arcade survival game.

---

## 2. Animation Philosophy

Droplets animation should support learning, not distract from learning.

The student should always understand:

* which letter is active
* what key they need to press
* what changed after input
* whether they typed correctly
* how the word is forming
* what happens next

Animation should be used to clarify state changes.

Animation should not create confusion, urgency, or visual overload.

---

## 3. Overall Motion Style

Use:

* slow smooth movement
* soft easing
* gentle glow transitions
* light floating/swaying
* subtle ripple effects
* calm particle effects
* short positive feedback moments
* readable movement paths

Avoid:

* rapid flashing
* screen shaking
* intense lightning
* sudden jump cuts
* chaotic rain
* excessive particle bursts
* harsh red error effects
* aggressive arcade effects
* visual punishment

---

## 4. Preferred Easing

Use soft easing for most transitions.

Recommended CSS/easing concepts:

```text
ease-out
ease-in-out
cubic-bezier(0.22, 1, 0.36, 1)
cubic-bezier(0.16, 1, 0.3, 1)
```

Use more energetic but still soft easing for completion moments:

```text
spring-like ease
gentle overshoot
soft bounce
```

Avoid aggressive bounce or elastic motion that feels chaotic.

---

## 5. Timing Guidelines

### General UI Transitions

```text
150ms–250ms
```

Use for:

* button hover
* toggle changes
* small panel changes
* key highlight changes

### Droplet State Transitions

```text
250ms–450ms
```

Use for:

* droplet becoming active
* droplet stabilizing
* correct glow
* missed splash
* letter tile filling

### Word Completion Animation

```text
700ms–1200ms
```

Use for:

* letters magnetizing together
* completed word glow
* celebration particles
* next word transition

### Round Summary Animation

```text
400ms–800ms
```

Use for:

* summary panel appearing
* XP bar filling
* stat cards fading in

Avoid long animations that delay gameplay unnecessarily.

---

## 6. Core Animation States

Droplets should support the following motion states.

```text
idle
ready
falling
active
correct
stabilized
missed
word_complete
round_complete
paused
reduced_motion
```

---

## 7. Background Animation

### Default Behavior

The background should feel gently alive.

Allowed background motion:

* subtle vertical rain streaks
* soft twinkling particles
* faint puddle ripples
* very slow cloud drift
* gentle glow pulses from lanterns or puddles

### Implementation Guidance

For MVP, the background can be static.

If animation is added, it should be lightweight and optional.

Possible implementation approaches:

```text
CSS pseudo-elements for rain
SVG/CSS particles
Canvas layer for rain only
simple opacity-based glow pulses
```

Avoid complex weather systems for MVP.

### Performance Notes

Background animation should not interfere with typing input responsiveness.

Prioritize:

```text
input responsiveness > animation richness
```

---

## 8. Droplet Falling Animation

### Default Behavior

Letter droplets fall from the top of the play area toward the word formation zone or lower play area.

Motion should be:

* slow
* readable
* predictable
* slightly magical
* gentle

Droplets may use a subtle side-to-side sway.

Example movement:

```text
start y: top play area
end y: lower play area / splash zone
x: mostly fixed with slight horizontal sway
```

### Suggested Motion

```text
vertical fall
+ small horizontal sway
+ soft blue glow
+ subtle scale pulse on active droplet
```

### Droplet Speed by Grade

#### Kindergarten–1st Grade

```text
very slow
one droplet at a time
minimal sway
large droplet size
```

#### 2nd–3rd Grade

```text
slow to moderate
occasional overlap
slightly faster fall
moderate sway
```

#### 4th–5th Grade

```text
moderate pace
possible multiple active droplets
smaller reaction window
still readable and fair
```

### Avoid

Do not make droplets:

* fall too fast
* wobble unpredictably
* overlap key UI
* block the instruction panel
* hide word progress
* create panic

---

## 9. Active Droplet Animation

The active droplet should be visually clear.

Use:

* slightly brighter blue/teal glow
* subtle pulse
* letter centered inside droplet
* readable contrast
* optional faint targeting ring

Avoid:

* flashing
* harsh outlines
* excessive glow
* distracting movement

The active droplet should communicate:

```text
This is the letter to type now.
```

---

## 10. Correct Letter Animation

When the student types the correct key:

1. Droplet pauses or slows.
2. Droplet glows softly.
3. Lime success glow appears.
4. Letter moves or transfers into the word formation area.
5. Word progress tile fills.
6. Keyboard Coach advances to the next key.

### Visual Treatment

Use:

* lime glow
* soft sparkle
* subtle upward shimmer
* gentle tile fill
* calm chime if sound is enabled

### Suggested Timing

```text
correct key glow: 200ms–350ms
letter transfer / tile fill: 300ms–500ms
next key highlight: 150ms–250ms
```

### Avoid

Do not use:

* explosion
* harsh pop
* red/green flashing
* intense particle burst
* distracting confetti for every letter

Save stronger celebration for word completion.

---

## 11. Incorrect Letter Animation

When the student presses the wrong key:

1. Keep the same active droplet.
2. Show a gentle cue.
3. Keep the same Keyboard Coach target key highlighted.
4. Allow retry.

### Visual Treatment

Use:

* soft purple/blue ripple
* subtle tile wiggle
* light outline pulse
* friendly helper message

Suggested text:

```text
Almost — try the highlighted key.
```

### Important

There should be:

* no XP loss
* no harsh reset
* no red failure state
* no buzzer effect
* no angry animation

### Suggested Timing

```text
retry cue: 250ms–400ms
```

The cue should fade quickly.

---

## 12. Missed Droplet Animation

When a droplet reaches the bottom before the correct key is typed:

1. Droplet lands gently.
2. Small splash/ripple plays.
3. Miss is recorded.
4. Same letter can retry or next attempt spawns depending on difficulty.
5. Gameplay continues.

### Visual Treatment

Use:

* gentle water splash
* soft ripple
* light blue particles
* encouraging message

Suggested text:

```text
Keep going — try that letter again.
```

### Avoid

Do not use:

* failure screen
* harsh red effects
* droplet “dying”
* sad character reaction
* screen shake
* loud splash
* dramatic loss animation

---

## 13. Letter Tile Animation

Letter tiles represent word progress.

### Empty Tile

Use:

* soft white/blue tile
* rounded corners
* subtle border
* slight inner glow

### Active Tile

Use:

* teal border pulse
* gentle focus glow

### Filled Tile

When a correct letter is added:

* tile fills softly
* letter fades in or slides in
* border glows briefly

### Correct Tile

Use:

* lime outline
* subtle sparkle
* small glow pulse

### Word Complete Tile Group

When word is complete:

* tiles align together
* connected glow appears
* full word becomes visually clear
* optional pronunciation icon appears

Avoid making tiles jump aggressively.

---

## 14. Word Completion Animation

Word completion is the main reward moment.

When all letters are typed correctly:

1. Stabilized letters gather.
2. Letter tiles magnetize into a clear word.
3. Completed word glows softly.
4. Optional pronunciation button appears.
5. XP feedback appears.
6. Next word loading indicator appears.

### Visual Treatment

Use:

* smooth magnetizing movement
* lime/teal success glow
* light sparkles
* gentle word pulse
* calm celebration

### Suggested Timing

```text
letter gather: 400ms–600ms
word glow: 400ms–700ms
XP feedback: 400ms–800ms
next word transition: 600ms–1000ms
```

### Avoid

Do not use:

* huge confetti explosion
* loud arcade celebration
* chaotic movement
* full-screen flash
* casino-style reward animation

---

## 15. Keyboard Coach Animation

Droplets should use **one integrated bottom Keyboard Coach overlay**.

Do not render a separate right-side keyboard.

### Keyboard Coach Responsibilities

The bottom keyboard should animate:

* active key highlight
* home-row reference keys
* optional finger/path hint
* next key transition
* mode changes

### Target Key Highlight

When the active letter changes:

1. old key highlight fades out
2. new key highlight fades in
3. optional path hint appears
4. home-row keys remain softly visible

### Home Row Reference

Show home-row keys:

```text
A S D F / J K L ;
```

These can remain subtly highlighted.

### Finger / Path Hint

If enabled, show:

* dotted path
* subtle curved line
* finger indicator
* small hand icon

The path should help the student understand:

```text
Start from home row → move to target key → return to home row.
```

### Keyboard Coach Modes

Supported modes:

```text
Full
Compact
Minimal
Hidden
```

#### Full

* full bottom keyboard
* active key
* home row
* path/finger hint
* best for K–2

#### Compact

* smaller keyboard
* target key and nearby keys
* good for older grades or limited space

#### Minimal

* only target key and finger hint
* minimal screen footprint

#### Hidden

* no visible keyboard
* game still functions

### Suggested Timing

```text
key highlight fade: 150ms–250ms
path hint draw: 250ms–450ms
mode switch: 200ms–350ms
```

---

## 16. Pause Animation

When the game is paused:

1. Droplets freeze.
2. Rain/background may dim.
3. Pause modal fades/scales in.
4. Keyboard Coach dims behind modal.
5. Timer/active session should pause.

### Visual Treatment

Use:

* soft dark overlay
* modal fade in
* very slight scale up
* calm static background

Avoid:

* abrupt cuts
* flashing
* animated droplets continuing behind pause
* timer continuing while paused

---

## 17. Assist Settings Animation

Assist settings should open gently.

Use:

* panel fade in
* soft slide up or scale in
* toggles animate smoothly
* no abrupt state changes

When assist settings change:

* apply new values gracefully
* avoid sudden speed jumps
* if droplet speed changes, apply on next droplet or smoothly ease current droplet speed

### Examples

#### Slower Droplets Enabled

```text
future droplets fall slower
current droplet eases into slower speed if practical
```

#### Larger Letters Enabled

```text
letters scale up smoothly
tiles adjust spacing if needed
```

#### Reduced Simultaneous Targets Enabled

```text
new spawn behavior applies on next word or next round
```

---

## 18. Round Summary Animation

When a round ends:

1. Gameplay fades/dims.
2. Summary card appears.
3. XP count animates upward.
4. Accuracy and streak appear.
5. Level progress bar fills.
6. Save status appears.

### Suggested Timing

```text
summary modal fade: 250ms–400ms
XP count: 500ms–900ms
progress bar fill: 600ms–1000ms
save status fade: 250ms–400ms
```

### Save Success

Use:

* green/teal check
* soft cloud icon
* calm success text

Text:

```text
Progress saved.
```

### Save Failed / Sync Later

Use:

* soft orange or blue cloud-sync icon
* no alarming red error

Text:

```text
Progress will sync when available.
```

Avoid:

```text
Save failed!
Error!
Progress lost!
```

---

## 19. Reduced Motion Rules

Reduced motion is required.

When reduced motion is enabled:

### Disable or Reduce

* droplet sway
* particle bursts
* large magnetizing motion
* long glow pulses
* background rain movement
* path hint animation
* modal scaling
* looping sparkle effects

### Replace With

* opacity fade
* snap alignment
* static highlights
* short glow transitions
* simplified tile updates
* non-animated progress indicators

### Reduced Motion Examples

#### Droplet Falling

Default:

```text
fall + sway + glow pulse
```

Reduced:

```text
straight vertical movement only, no sway
```

#### Word Completion

Default:

```text
letters magnetize into word
```

Reduced:

```text
letters fade/snap into final word layout
```

#### Correct Feedback

Default:

```text
lime glow + sparkle
```

Reduced:

```text
short lime outline flash only
```

---

## 20. Performance Rules

Animation should remain lightweight.

Prioritize:

1. typing responsiveness
2. readability
3. accessibility
4. smooth UI
5. decorative motion

Avoid expensive effects that may hurt performance.

Recommended implementation approaches:

```text
CSS transforms
opacity transitions
requestAnimationFrame only where needed
Framer Motion only if already in project
Canvas only if existing architecture supports it
SVG for simple effects
```

Avoid adding heavy animation libraries unless the app already uses them.

---

## 21. Animation Guardrails

Do not animate:

* coins
* gems
* money
* store rewards
* public leaderboard effects
* combat actions
* enemy attacks
* scary storm strikes
* punishment effects
* angry characters
* “failure” explosions

Do not use:

* harsh red flashes
* buzzer shake
* screen shake
* intense lightning
* full-screen white flashes
* rapid flickering

---

## 22. Codex Implementation Notes

When refining Droplets, Codex should:

* reuse existing animation utilities if available
* keep animation states simple
* avoid duplicate motion systems
* respect reduced motion
* keep the bottom keyboard as the only Keyboard Coach
* keep feedback gentle and educational
* avoid rebuilding the entire game architecture

Suggested state names:

```ts
type DropletsAnimationState =
  | "idle"
  | "ready"
  | "falling"
  | "active"
  | "correct"
  | "stabilized"
  | "missed"
  | "word_complete"
  | "round_complete"
  | "paused"
  | "reduced_motion";
```

Suggested droplet animation props:

```ts
type DropletAnimationConfig = {
  fallDurationMs: number;
  swayEnabled: boolean;
  glowEnabled: boolean;
  reducedMotion: boolean;
  correctGlowDurationMs: number;
  missedSplashDurationMs: number;
  wordCompleteDurationMs: number;
};
```

Suggested Keyboard Coach animation props:

```ts
type KeyboardCoachAnimationConfig = {
  mode: "full" | "compact" | "minimal" | "hidden";
  activeKey: string;
  showHomeRow: boolean;
  showFingerPath: boolean;
  reducedMotion: boolean;
};
```

---

## 23. Acceptance Criteria

Animation behavior is acceptable when:

* droplets fall smoothly and readably
* correct input gives soft positive feedback
* incorrect input gives gentle retry feedback
* missed droplets do not feel punitive
* word completion feels rewarding but calm
* Keyboard Coach updates with the active key
* only one keyboard is shown
* pause freezes gameplay
* assist settings apply cleanly
* round summary animates clearly
* save failure is presented calmly
* reduced motion changes are respected
* no forbidden reward or punishment animations appear

---

## 24. Final Direction

Droplets animation should feel like:

```text
a calm magical rain garden helping students build words one letter at a time.
```

It should not feel like:

```text
a fast arcade survival game.
```

Use motion to support confidence, clarity, and learning.

````

