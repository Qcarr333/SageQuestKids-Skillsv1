````markdown
# Word Storm Animation Notes

**Game:** Word Storm  
**Module:** Sage Quest Kids – Skills  
**File:** `/assets/skills/word-storm/animation-notes.md`  
**Related Assets:**

```text
/assets/skills/word-storm/background.png
/assets/skills/word-storm/sprite-sheet.png
/assets/skills/word-storm/ui-state-sheet.png
/assets/skills/word-storm/interaction-state-diagram.png
/assets/skills/word-storm/asset-manifest.md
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

This file defines animation and motion behavior for the Sage Quest Kids Skills game **Word Storm**.

Word Storm is a K–5 educational falling-word typing game where words drift and fall through a magical word-weather sky. Students type words to clear them before they reach the bottom.

The animation goal is to help students understand:

```text
which word is active
which letter comes next
when a typed key is correct
when they should retry
when a word was missed
when a word is complete
when the round is paused
when assist settings are active
when the round is complete
when progress saves or syncs later
```

Animations should support literacy practice, keyboard fluency, confidence, readability, and accessibility.

---

## 2. Animation Philosophy

Word Storm animation should feel:

```text
magical
windy
literacy-themed
clear
supportive
energetic but calm
readable
age-appropriate
non-scary
non-punitive
```

Word Storm animation should not feel:

```text
dangerous
scary
storm-disaster themed
combat-like
punishing
overstimulating
casino-like
competitive against other students
```

The core feel should be:

```text
friendly magical wind carries words through the sky, and students calmly type them away.
```

---

## 3. Core Motion Rule

Animation should clarify gameplay, not distract from typing.

Every animation should help answer one of these questions:

```text
Which word do I type?
Which letter do I press next?
Did I press the right key?
Do I need to try again?
Did I complete the word?
Did the word reach the bottom?
Did the game pause?
Did my assist setting apply?
Did my progress save?
```

If an animation does not support one of those questions, keep it subtle or remove it.

---

## 4. System Ownership Rule

Word Storm owns gameplay animation.

Shared systems own shared UI animation.

### Word Storm owns

```text
falling word movement
word drift paths
active word highlight
typed progress animation
correct letter feedback
retry feedback
missed word cloud poof
word complete animation
word spawn/despawn
game-specific wind/sparkle effects
```

### Shared Game Shell owns

```text
top bar
pause modal
shell layout transitions
Back to Gaming behavior
shared sound/assist/pause access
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
Word Storm validates input.
Keyboard Coach only renders guidance.
Assist settings never reduce XP.
Save failure is fail-soft.
```

---

## 5. Motion Priority

Animation priority should be:

```text
1. readability
2. active word clarity
3. input feedback clarity
4. accessibility
5. typing flow
6. gameplay polish
7. atmosphere
```

Atmospheric wind and cloud motion should never interfere with reading the falling words.

---

## 6. Recommended Timing Guidelines

### Word Spawn

```text
150ms–300ms
```

Use for:

```text
new word container fade in
soft wind carry-in
small scale from 96% to 100%
```

### Falling Word Movement

```text
continuous during active gameplay
```

Speed should vary by:

```text
grade level
word length
slower mode
round difficulty
assist settings
```

### Active Word Highlight

```text
200ms–400ms
```

Use for:

```text
teal/sky blue glow appearing
active word border emphasis
subtle wind ring around active word
```

### Correct Letter Feedback

```text
150ms–300ms
```

Use for:

```text
letter lock-in
small lime glow
typed progress update
small sparkle
```

### Retry Feedback

```text
200ms–400ms
```

Use for:

```text
soft purple shimmer
active key remains highlighted
message fade in
word container gently steadies
```

### Missed Word Feedback

```text
300ms–600ms
```

Use for:

```text
gentle cloud poof
wind swirl
retry message
same word retry cue
```

### Word Complete

```text
500ms–900ms
```

Use for:

```text
letters magnetizing into word
word glow
wind sparkle burst
word clearing/floating away
next word loading cue
```

### Pause

```text
150ms–300ms
```

Use for:

```text
freeze falling words
dim gameplay
show shared pause modal
```

### Round End Transition

```text
400ms–700ms
```

Use for:

```text
stop spawning
settle/fade remaining words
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
scary storm flashes
```

Word Storm should feel windy and magical, not chaotic.

---

## 8. Core Visual States

Word Storm should support or safely stub these animation states:

```ts
type WordStormAnimationState =
  | "idle"
  | "ready"
  | "round_starting"
  | "word_spawning"
  | "word_falling"
  | "active_word_highlight"
  | "correct_letter"
  | "retry_letter"
  | "missed_word"
  | "word_complete"
  | "next_word_loading"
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

The Ready state should prepare the student without overwhelming them.

### Default Behavior

Before the round starts:

```text
background is calm
no falling words are active
start card is readable
wind and cloud details are subtle
Keyboard Coach toggle may be visible
Reduced Motion toggle may be visible
```

### Visual Treatment

Allowed:

```text
soft cloud drift
gentle wind ribbon movement
small letter particle sparkle
Start Round button hover/press state
```

Avoid:

```text
falling word clutter before start
fast storm movement
scary lightning
loud animated title
screen shake
```

### Reduced Motion

When Reduced Motion is enabled:

```text
static background
no drifting letters
no cloud loops
button state changes only
```

---

## 10. Word Spawn Animation

### Purpose

Word spawn animation introduces a new target without distracting from the current task.

### Default Behavior

When a word is selected:

```text
create falling word object
assign container state
assign fall speed
assign wind drift path
render word container
fade in word container
begin falling movement
```

### Visual Treatment

Use:

```text
soft fade in
light wind carry-in
subtle container glow
short sparkle if not reduced motion
```

### Avoid

Do not:

```text
flash the word aggressively
spawn too many words at once for MVP
cover the Keyboard Coach
cover the typed progress panel
spawn behind bright background clutter
```

### Assist Effects

```text
Slower Mode → lower fall speed
Reduced Simultaneous Targets → fewer active words
Larger Letters → larger word text
Reduced Motion → no sway, simplified path
High Contrast → stronger container border
```

---

## 11. Falling Word Movement

### Purpose

Falling word movement is the core Word Storm gameplay animation.

### Default Behavior

Words should:

```text
fall from upper/mid screen toward bottom zone
drift slightly on wind paths
remain readable throughout movement
avoid overlapping critical UI
avoid hiding behind top bar or Keyboard Coach
```

### Movement Style

Use:

```text
gentle vertical fall
subtle horizontal wind drift
small floating bob only if readable
slow enough for K–5 typing
```

Avoid:

```text
fast zigzags
random chaotic motion
spinning word containers
screen shake
rotation that makes text hard to read
overlapping many words
```

### MVP Recommendation

For MVP:

```text
one primary active word at a time
optional non-active decorative word containers
fall speed based on grade and assist settings
```

Reduced Simultaneous Targets may limit gameplay to one visible active target.

---

## 12. Active Word Highlight Animation

### Purpose

The active word highlight tells the student which word to type.

### Default Behavior

When a word becomes active:

```text
highlight container in teal / sky blue
show current word prompt
show typed progress
send current target key to Keyboard Coach
```

### Visual Treatment

Use:

```text
teal border glow
soft wind ring
slightly brighter word text
small active marker if needed
```

### Avoid

Do not:

```text
pulse rapidly
use harsh red
use scary warning states
make non-active words compete visually
```

### High Contrast

When High Contrast is enabled:

```text
stronger border
clearer active state
larger word label if largerLetters is enabled
less decorative glow
```

---

## 13. Typed Progress Animation

### Purpose

Typed progress animation confirms the student is building the word.

### Default Behavior

When a correct key is typed:

```text
letter appears in typed progress
active word may briefly stabilize
Keyboard Coach advances to next key
```

### Visual Treatment

Use:

```text
letter fade in
letter lock-in
small lime glow
subtle click/settle motion
```

### Avoid

Do not:

```text
make letters jump too much
use slot-machine movement
delay input response
shake on errors
```

### Reduced Motion

When Reduced Motion is enabled:

```text
letters appear immediately or with short fade
no scale pop
no particle burst
```

---

## 14. Correct Letter Animation

### Purpose

Correct feedback should be satisfying and clear.

### Default Behavior

On correct key:

```text
mark letter correct
add to typed progress
increment total_correct
increment current_streak
update best_streak if needed
advance letter index
Keyboard Coach moves to next target
```

### Visual Treatment

Allowed:

```text
lime success glow
small sparkle
short check-like shimmer
active word container brightens briefly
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
```

Correct input is learning progress, not monetized reward.

---

## 15. Retry / Incorrect Key Animation

### Purpose

Retry animation supports the student without shame.

### Default Behavior

On incorrect key:

```text
keep same active word
keep same letter index
Keyboard Coach keeps same target key
show gentle retry feedback
allow retry
no XP deduction
```

### Visual Treatment

Use:

```text
soft purple shimmer
gentle word-container steadying
same key remains highlighted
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
red X explosion
harsh buzzer
screen shake
```

### Important

Incorrect input should never feel like punishment.

---

## 16. Missed Word Animation

### Purpose

Missed word animation shows that the word reached the bottom while keeping the tone supportive.

### Default Behavior

When active word reaches bottom zone:

```text
word stops or settles near bottom
gentle cloud poof / wind swirl
missed_words + 1
show retry message
retry same word or select next word
no XP deduction
```

### Visual Treatment

Use:

```text
soft cloud poof
wind swirl
gentle fade
calm retry cue
```

Suggested copy:

```text
Keep going — try that word again.
```

### Avoid

Do not use:

```text
explosion
storm damage
danger siren
red failure screen
Game Over
You Lost
XP lost
```

Missed words are retry moments, not failure states.

---

## 17. Word Complete Animation

### Purpose

Word complete animation is the main success moment.

### Default Behavior

When all letters are complete:

```text
words_completed + 1
words_typed + 1
award Word XP
update accuracy
update average response time
add word to practiced words
optional pronunciation hook
start next word or end round
```

### Visual Treatment

Use:

```text
completed word glows softly
letters magnetize into word
wind sparkle burst
word floats upward or dissolves into calm glow
next word loading cue
```

Suggested copy:

```text
Great job!
You built the word.
```

### Optional Pronunciation Hook

If supported:

```text
small listen icon appears
word may be spoken aloud
sound respects mute setting
```

### Avoid

Do not use:

```text
casino reward effects
coins/gems/cash
ranking celebration
combat victory
overwhelming full-screen confetti
```

---

## 18. Next Word Loading Animation

### Purpose

Next word loading should bridge between word completion and the next target.

### Default Behavior

If the round continues:

```text
select next grade-based word
split word into letters
reset current letter index
send first letter to Keyboard Coach
spawn next falling word
```

### Visual Treatment

Use:

```text
small wind swirl
short “Next word loading...” pill
soft fade between words
```

Avoid:

```text
long loading delays
progress blockers
full-screen loading screen during normal play
```

---

## 19. Pause / Resume Animation

### Purpose

Pause animation should clearly freeze gameplay.

### Default Behavior

On pause:

```text
Shared Game Shell sets isPaused = true
Word Storm freezes falling words
timer pauses
input disables
shared pause modal appears
```

### Visual Treatment

Use:

```text
background dim
frozen word positions
modal fade in
keyboard dimmed behind modal
```

### Resume

On resume:

```text
modal closes
timer resumes
falling words resume
input re-enables
Keyboard Coach remains in correct state
```

### Avoid

Do not:

```text
let words continue falling behind pause
accept gameplay input while paused
reset active word unless restart is selected
```

---

## 20. Assist Settings Animation

### Purpose

Assist setting changes should apply immediately and supportively.

### Default Behavior

When assist settings change:

```text
Accessibility / Assist Controls updates local state immediately
Word Storm receives updated settings
Word Storm applies setting to current round if safe
preference save happens separately
```

### Setting Effects

```text
Slower Mode → reduce fall speed multiplier
Larger Letters → increase word text size and typed progress
Reduced Motion → disable sway / particles / pulsing
High Contrast → stronger borders / clearer word text
Reduced Simultaneous Targets → reduce active word count
Keyboard Coach Mode → update shared Keyboard Coach
Sound → mute/unmute Word Storm sound hooks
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

When Reduced Motion is enabled, Word Storm should disable or simplify:

```text
word sway
wind drift complexity
letter particles
sparkle bursts
pulsing active word glow
cloud poof expansion
word complete particle burst
background drifting particles
progress count-up if shared summary handles it
screen shake
rapid flashing
```

Replace with:

```text
static active highlights
simple fades
direct position changes
short non-motion status changes
clear text
stable word containers
```

Reduced Motion should not make the game harder.

Recommended reduced-motion movement:

```text
words fall in a mostly straight vertical path
no bobbing
no side-to-side sway
minimal particle effects
clear high-contrast active state
```

---

## 22. High Contrast Rules

High Contrast should improve readability.

When High Contrast is enabled:

```text
increase active word border contrast
increase word text contrast
increase typed-progress contrast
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

## 23. Larger Letters Rules

When Larger Letters is enabled:

```text
increase falling word text size
increase active word prompt size
increase typed-progress letter size
increase current-letter cue size
coordinate with Keyboard Coach larger key labels if supported
```

Layout must remain usable.

Avoid:

```text
word text overlapping container edges
word containers covering the top bar
word containers covering the Keyboard Coach
typed progress overflowing its panel
```

---

## 24. Slower Mode Rules

When Slower Mode is enabled:

```text
reduce fall speed
extend response time
reduce pressure
keep scoring fair
do not reduce XP
do not label as Easy Mode
```

Recommended multiplier:

```text
fallSpeed = baseFallSpeed * 0.65
```

This can be adjusted by grade and playtesting.

---

## 25. Reduced Simultaneous Targets Rules

When Reduced Simultaneous Targets is enabled:

```text
limit visible active words
reduce spawn count
increase spacing
reduce visual clutter
prioritize one active word at a time
```

MVP recommendation:

```text
maxActiveWords = 1 when enabled
```

This setting should reduce overload without changing the educational objective.

---

## 26. Round End / Summary Transition

### Purpose

Round end should transition from gameplay to shared summary clearly.

### Default Behavior

At end round:

```text
stop word spawning
freeze or fade remaining words
calculate XP earned
calculate accuracy
calculate best streak
build game_specific_stats
build SkillGameRoundResult
show XP / Round Summary System
attempt Supabase save
```

### Visual Treatment

Use:

```text
gentle wind settle
remaining words fade
summary card transition handled by XP / Round Summary System
```

Avoid:

```text
Game Over screen
failure screen
rank reveal
leaderboard reveal
cash/coin reward animation
```

---

## 27. Supabase Save / Fail-Soft Animation

Supabase save status is shown through shared systems.

Word Storm should not create a separate raw error display.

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

## 28. Cleanup / Route Exit Animation

When exiting Word Storm:

```text
stop timers
stop spawning
clear falling word objects
clear current word
clear Keyboard Coach target / sequence
preserve saved preferences
preserve saved progress
navigate to Gaming Hub
```

Use a normal route transition from the Shared Game Shell.

Do not animate a dramatic “loss” or “storm collapse” exit.

---

## 29. Sound Relationship

Word Storm animation should not depend on sound.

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
/assets/skills/word-storm/sound-notes.md
```

---

## 30. Performance Rules

Word Storm animation should be lightweight.

Prioritize:

```text
smooth typing input
readable word movement
low-latency key validation
stable Keyboard Coach updates
minimal rerenders
accessibility settings
```

Avoid:

```text
heavy particle systems
expensive canvas effects unless already used
physics systems that complicate typing
large continuous background animation
large context updates every frame
blocking animations before input validation
```

Recommended implementation approaches:

```text
CSS transitions for UI elements
requestAnimationFrame or existing game loop for word movement
simple object arrays for falling words
memoized settings reads
limited particle count
reduced-motion branch
high-contrast CSS classes
```

---

## 31. Suggested Animation Config Types

Codex may use or adapt these types.

```ts
type WordStormAnimationConfig = {
  reducedMotion: boolean;
  highContrast: boolean;
  slowerMode: boolean;
  largerLetters: boolean;
  reducedSimultaneousTargets: boolean;

  enableWordSway: boolean;
  enableWindParticles: boolean;
  enableSuccessSparkles: boolean;
  enableRetryShimmer: boolean;
  enableMissedCloudPoof: boolean;
  enableWordCompleteBurst: boolean;

  wordSpawnMs: number;
  correctFeedbackMs: number;
  retryFeedbackMs: number;
  missedFeedbackMs: number;
  wordCompleteMs: number;
  roundEndTransitionMs: number;
};
```

Recommended default:

```ts
const wordStormAnimationDefaults: WordStormAnimationConfig = {
  reducedMotion: false,
  highContrast: false,
  slowerMode: false,
  largerLetters: false,
  reducedSimultaneousTargets: false,

  enableWordSway: true,
  enableWindParticles: true,
  enableSuccessSparkles: true,
  enableRetryShimmer: true,
  enableMissedCloudPoof: true,
  enableWordCompleteBurst: true,

  wordSpawnMs: 250,
  correctFeedbackMs: 220,
  retryFeedbackMs: 300,
  missedFeedbackMs: 500,
  wordCompleteMs: 700,
  roundEndTransitionMs: 600
};
```

Reduced-motion default:

```ts
const wordStormReducedMotionConfig: WordStormAnimationConfig = {
  reducedMotion: true,
  highContrast: false,
  slowerMode: false,
  largerLetters: false,
  reducedSimultaneousTargets: false,

  enableWordSway: false,
  enableWindParticles: false,
  enableSuccessSparkles: false,
  enableRetryShimmer: false,
  enableMissedCloudPoof: false,
  enableWordCompleteBurst: false,

  wordSpawnMs: 100,
  correctFeedbackMs: 100,
  retryFeedbackMs: 100,
  missedFeedbackMs: 150,
  wordCompleteMs: 200,
  roundEndTransitionMs: 200
};
```

---

## 32. Suggested Gameplay Animation Types

```ts
type WordContainerVisualState =
  | "default"
  | "active"
  | "correct"
  | "retry"
  | "missed"
  | "complete"
  | "disabled";

type FallingWordObject = {
  id: string;
  word: string;
  letters: string[];
  currentLetterIndex: number;
  typedProgress: string[];
  visualState: WordContainerVisualState;
  x: number;
  y: number;
  fallSpeed: number;
  driftAmount: number;
  driftPhase?: number;
  isActive: boolean;
  spawnedAt: number;
  completedAt?: number;
  missedAt?: number;
};
```

---

## 33. Testing Checklist

### Ready / Start

* [ ] Start state appears calmly.
* [ ] No falling words spawn before round start.
* [ ] Start Round button works.
* [ ] Keyboard Coach and Reduced Motion toggles are clear if shown.

### Word Spawn / Movement

* [ ] Word spawns visibly.
* [ ] Active word is readable.
* [ ] Word does not overlap top bar.
* [ ] Word does not overlap Keyboard Coach.
* [ ] Fall speed is grade-appropriate.
* [ ] Slower Mode reduces fall speed.
* [ ] Reduced Simultaneous Targets reduces active word count.

### Input Validation

* [ ] Correct key advances typed progress.
* [ ] Incorrect key keeps same target letter.
* [ ] Keyboard Coach target updates after correct input.
* [ ] Keyboard Coach target remains after incorrect input.
* [ ] Word Storm validates input, not Keyboard Coach.

### Correct Feedback

* [ ] Correct letter shows lime success feedback.
* [ ] Typed progress updates.
* [ ] Streak updates.
* [ ] No coins/gems/cash appear.

### Retry Feedback

* [ ] Retry message appears gently.
* [ ] Same word remains active.
* [ ] Same key remains highlighted.
* [ ] No XP deduction occurs.
* [ ] No harsh red error appears.
* [ ] No shame-based copy appears.

### Missed Word

* [ ] Word reaching bottom triggers gentle cloud/wind feedback.
* [ ] Missed word count updates.
* [ ] No XP deduction occurs.
* [ ] Message says “Keep going — try that word again.”
* [ ] No scary failure screen appears.

### Word Complete

* [ ] Word completion animation appears.
* [ ] Words completed increments.
* [ ] XP awarded as progress.
* [ ] Next word loads if round continues.
* [ ] Round ends if goal/time is complete.

### Pause / Resume

* [ ] Pause freezes falling words.
* [ ] Pause stops timer.
* [ ] Pause disables input.
* [ ] Resume restarts movement and input.
* [ ] Restart resets current round.
* [ ] Exit cleans up and returns to Gaming Hub.

### Assist Settings

* [ ] Slower Mode updates current/future fall speed.
* [ ] Larger Letters increases word text.
* [ ] Reduced Motion disables sway/particles.
* [ ] High Contrast improves borders/readability.
* [ ] Reduced Simultaneous Targets reduces word count.
* [ ] Keyboard Coach Mode updates shared Keyboard Coach.
* [ ] Assist usage does not reduce XP.

### Reduced Motion

* [ ] Word sway is disabled or simplified.
* [ ] Particles are disabled.
* [ ] Pulsing is disabled.
* [ ] Cloud poof is simplified.
* [ ] Word complete burst is simplified.
* [ ] Game remains playable and readable.

### High Contrast

* [ ] Active word is clearly visible.
* [ ] Word text has sufficient contrast.
* [ ] Typed progress is readable.
* [ ] Feedback is not color-only.
* [ ] Decorative glow does not reduce clarity.

### Round Summary / Save

* [ ] End round shows shared XP / Round Summary.
* [ ] Word Storm stats appear correctly.
* [ ] Progress saved status appears if save succeeds.
* [ ] Sync-later status appears if save fails.
* [ ] Summary remains visible if save fails.
* [ ] Raw backend errors are hidden.

### Guardrails

* [ ] No duplicate Keyboard Coach.
* [ ] No duplicate top bar.
* [ ] No duplicate assist panel.
* [ ] No duplicate round summary.
* [ ] No coins/gems/cash.
* [ ] No wallet/store.
* [ ] No leaderboard/ranking.
* [ ] No chat.
* [ ] No combat UI.
* [ ] No scary storm failure screen.
* [ ] No harsh red failure UI.
* [ ] No XP deduction for mistakes.
* [ ] No shame-based feedback.

---

## 34. Acceptance Criteria

Word Storm animation is acceptable when:

```text
falling words are readable
active target word is obvious
typed progress is clear
correct feedback is positive and subtle
retry feedback is gentle and non-punitive
missed words feel like retry moments
word completion feels rewarding without coins/gems/cash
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

## 35. Final Direction

Word Storm animation should feel like:

```text
a friendly magical literacy storm where words drift through the sky and students build confidence by typing them clearly and calmly.
```

It should not feel like:

```text
a dangerous storm, combat challenge, casino reward loop, failure screen, or pressure-heavy typing test.
```

Use motion to support reading, typing, confidence, accessibility, and reusable product consistency.

