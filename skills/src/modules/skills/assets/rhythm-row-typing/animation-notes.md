````markdown
# Rhythm Row Typing Animation Notes

**Game:** Rhythm Row Typing  
**Module:** Sage Quest Kids – Skills  
**File:** `/assets/skills/rhythm-row-typing/animation-notes.md`  
**Related Assets:**

```text
/assets/skills/rhythm-row-typing/background.png
/assets/skills/rhythm-row-typing/sprite-sheet.png
/assets/skills/rhythm-row-typing/ui-state-sheet.png
/assets/skills/rhythm-row-typing/interaction-state-diagram.png
/assets/skills/rhythm-row-typing/asset-manifest.md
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

This file defines animation and motion behavior for the Sage Quest Kids Skills game **Rhythm Row Typing**.

Rhythm Row Typing is a K–5 educational keyboarding and rhythm typing game where students practice typing letters, home-row patterns, key sequences, short words, and short prompts in time with gentle beat cues.

The animation goal is to help students understand:

```text
which beat target is active
which key should be pressed
when the beat reaches the timing ring
whether their timing was Perfect, Good, Early, Late, or Missed
how the rhythm pattern is progressing
when a pattern is complete
when the game is paused
when assist settings are active
when progress saves or syncs later
```

Animations should support keyboard fluency, rhythm awareness, timing confidence, pattern recognition, accessibility, and calm practice.

---

## 2. Animation Philosophy

Rhythm Row Typing animation should feel:

```text
magical
musical
friendly
rhythmic
structured
calm
supportive
readable
private-practice oriented
beginner-friendly
non-punitive
```

Rhythm Row Typing animation should not feel:

```text
nightclub-like
concert-battle based
public-performance based
competitive
combat-based
scary
punishing
overstimulating
casino-like
leaderboard-driven
```

The core feel should be:

```text
a calm rhythm studio where each typed key helps students build timing, confidence, and keyboard fluency.
```

---

## 3. Core Motion Rule

Animation should clarify beat timing and pattern progress, not distract from typing.

Every animation should help answer one of these questions:

```text
Which beat is active?
Which key should I press?
When should I press it?
Did I press at the right time?
Was I early or late?
Should I retry or keep going?
Did I complete the pattern?
Did the game pause?
Did my assist setting apply?
Did my progress save?
```

If an animation does not support one of those questions, keep it subtle or remove it.

---

## 4. System Ownership Rule

Rhythm Row Typing owns rhythm gameplay animation.

Shared systems own shared UI animation.

### Rhythm Row Typing owns

```text
rhythm lane motion
beat target movement
active timing ring
key prompt token feedback
pattern progress animation
Perfect timing glow
Good timing glow
Early / Late timing cue
Missed beat retry shimmer
pattern complete animation
game-specific rhythm effects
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
Slower Beat setting
Larger Beat Targets setting
Larger Letters setting
Reduced Motion setting
High Contrast setting
Reduced Simultaneous Targets setting
Simplified Patterns setting
Extra Timing Hints setting
Practice Without Timer setting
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
Rhythm Row Typing validates timing and input.
Keyboard Coach only renders guidance.
The rhythm lanes show beat targets.
The bottom keyboard is the only Keyboard Coach.
Early/Late is timing guidance, not punishment.
Assist settings never reduce XP.
Save failure is fail-soft.
```

---

## 5. Motion Priority

Animation priority should be:

```text
1. active beat clarity
2. active key clarity
3. timing-window clarity
4. pattern progress clarity
5. timing feedback clarity
6. accessibility
7. calm rhythm flow
8. gameplay polish
9. atmosphere
```

Atmospheric music effects should never interfere with beat targets, timing rings, key prompts, instructions, or the bottom Keyboard Coach.

---

## 6. Recommended Timing Guidelines

### Ready / Start State

```text
250ms–500ms
```

Use for:

```text
start card transition
rhythm lane preview reveal
first beat target setup
soft beat-pad glow
```

### Beat Target Movement

```text
beatIntervalMs varies by grade and assist settings
```

Suggested baseline:

```text
K–1: 1200ms–1600ms per beat
2nd–3rd: 900ms–1300ms per beat
4th–5th: 700ms–1100ms per beat
```

### Active Timing Ring Pulse

```text
300ms–600ms
```

Use for:

```text
visible timing cue
ring readiness
gentle beat pulse
```

### Perfect / Good Feedback

```text
150ms–350ms
```

Use for:

```text
timing ring ripple
key lock-in
beat target completion glow
small musical sparkle
```

### Early / Late Feedback

```text
200ms–450ms
```

Use for:

```text
soft lavender/blue timing cue
guidance message fade-in
same rhythm lane steadying
```

### Missed / Retry Feedback

```text
250ms–500ms
```

Use for:

```text
soft purple retry shimmer
needed key remains highlighted
gentle “keep going” message
```

### Pattern Complete

```text
700ms–1100ms
```

Use for:

```text
completed beat connection glow
small musical sparkle
pattern complete message
next pattern loading cue
```

### Pause

```text
150ms–300ms
```

Use for:

```text
freeze beat targets
dim rhythm studio
show shared pause modal
```

### Round End Transition

```text
400ms–700ms
```

Use for:

```text
settle rhythm lane
fade gameplay effects
transition to XP / Round Summary
```

---

## 7. Preferred Easing

Use soft, predictable easing.

Recommended:

```text
ease-out
ease-in-out
linear for beat movement when timing accuracy matters
cubic-bezier(0.22, 1, 0.36, 1)
cubic-bezier(0.16, 1, 0.3, 1)
```

Beat movement should feel steady and readable.

Avoid:

```text
hard bounce
elastic bounce
aggressive overshoot
rapid flashing
screen shake
jarring snap
club strobe effects
danger flashes
```

Rhythm Row Typing should feel guided and stable, not chaotic or stressful.

---

## 8. Core Visual States

Rhythm Row Typing should support or safely stub these animation states:

```ts
type RhythmRowTypingAnimationState =
  | "idle"
  | "ready"
  | "round_starting"
  | "pattern_rendering"
  | "beat_moving"
  | "active_timing_window"
  | "awaiting_input"
  | "perfect_timing"
  | "good_timing"
  | "early_timing"
  | "late_timing"
  | "missed_beat"
  | "wrong_key_retry"
  | "pattern_complete"
  | "next_pattern_loading"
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

The Ready state should introduce rhythm typing calmly.

### Default Behavior

Before the rhythm round starts:

```text
background is calm
rhythm lane preview is visible but inactive
beat targets are not moving
start card is readable
Keyboard Coach toggle may be visible
Reduced Motion toggle may be visible
```

### Visual Treatment

Allowed:

```text
soft rhythm lane glow
gentle beat-pad preview
subtle music-note drift
Start Rhythm Round button hover/press state
small timing ring preview
```

Avoid:

```text
rapid pulsing
countdown pressure
public performance spotlight
crowd visuals
loud concert-style energy
nightclub lighting
combat-style start animation
```

### Reduced Motion

When Reduced Motion is enabled:

```text
static rhythm lane preview
no drifting note particles
no pulsing timing rings
button state changes only
```

---

## 10. Rhythm Round Start Animation

### Purpose

Round start animation shows that the student has begun a rhythm typing pattern.

### Default Behavior

When the round begins:

```text
initialize round / pattern goal
choose grade-based rhythm pattern
build beat sequence
set current beat index = 0
determine current target key
send current target key to Keyboard Coach
render rhythm lanes / beat targets
begin rhythm gameplay loop
```

### Visual Treatment

Use:

```text
first beat target appears gently
timing ring lights softly
rhythm lane highlight activates
instruction panel appears
Keyboard Coach highlights first key
```

### Avoid

Do not:

```text
show a racing countdown unless calm and optional
show public performance pressure
show loud stage lights
show Game Start battle energy
```

---

## 11. Beat Target Animation

### Purpose

Beat targets show what should be typed and when.

### Beat Target States

```ts
type RhythmBeatTargetVisualState =
  | "default"
  | "upcoming"
  | "active"
  | "perfect"
  | "good"
  | "early"
  | "late"
  | "missed"
  | "completed"
  | "patternComplete";
```

### Default / Upcoming Beat

```text
soft blue or teal beat pad
low glow
visible but secondary
```

### Active Beat

```text
teal / sky blue glow
clear target ring
active key prompt token nearby
steady motion toward timing ring
```

### Perfect Beat

```text
lime success glow
clean timing ring ripple
small musical sparkle
```

### Good Beat

```text
sky blue / teal glow
smaller ring ripple
gentle success cue
```

### Early / Late Beat

```text
soft lavender or blue timing cue
same pattern remains stable
guidance message appears
```

### Missed Beat

```text
soft purple shimmer
no harsh red failure styling
needed key remains visually clear
```

### Pattern Complete

```text
warm gold / lime connected rhythm glow
small musical sparkle
no casino or jackpot styling
```

---

## 12. Rhythm Lane Animation

### Purpose

Rhythm lanes show timing flow and beat alignment.

### Default Behavior

When a pattern is active:

```text
active rhythm lane is highlighted
upcoming beat targets appear on lanes
timing ring remains clear
pattern progress stays visible
```

### Visual Treatment

Use:

```text
soft lane glow
gentle beat movement
thin timing guide lines
subtle waveform accents
```

### Important

```text
The rhythm lanes show beat targets.
The bottom keyboard is the only Keyboard Coach.
Do not render a second full keyboard in the rhythm lane area.
```

### Avoid

Do not:

```text
make lanes look like racing competition tracks
overload lanes with too many targets
hide the timing ring behind decorative particles
use harsh red lane warnings
```

---

## 13. Timing Ring Animation

### Purpose

The timing ring is the main timing target.

### Default Behavior

When a beat approaches:

```text
timing ring becomes active
beat target approaches or aligns with ring
student presses key during timing window
result is validated as perfect, good, early, late, missed, or wrong_key
```

### Visual Treatment

Use:

```text
soft teal active ring
lime ripple for Perfect
sky blue ripple for Good
lavender cue for Early/Late
purple shimmer for Missed/Retry
```

### Reduced Motion

When Reduced Motion is enabled:

```text
timing ring remains static
beat target state changes without moving/ripple animation
no pulsing ring loops
clear status text appears
```

---

## 14. Key Prompt Token Animation

### Purpose

Key prompt tokens show which key should be pressed for the current beat.

### Default Behavior

When current beat changes:

```text
display current key prompt token
display pattern progress
display instruction
send current target key to Keyboard Coach
await student input during timing window
```

### Visual Treatment

Use:

```text
teal active token glow
large readable dynamic key label
short focus pulse
clear link to active beat target
```

### Important

```text
Key prompt tokens are not the full Keyboard Coach.
The shared Keyboard Coach is the bottom keyboard overlay.
```

### Avoid

Do not:

```text
show a full keyboard inside the rhythm area
create duplicate keyboard panels
make the token too decorative to read
pulse rapidly
```

---

## 15. Pattern Progress Animation

### Purpose

Pattern progress shows what the student has completed.

Example:

```text
Pattern: A S D F
Typed Progress: A S _
Beat: 3 / 4
```

### Default Behavior

When a correct key is pressed:

```text
typed key locks into pattern progress
beat count advances
next key is highlighted
Keyboard Coach updates to next target
```

### Visual Treatment

Use:

```text
small key lock-in
brief glow behind completed token
soft progress underline
beat dot fill
```

### Early / Late Behavior

When input is early or late:

```text
pattern may count as partial, retry, or continue based on grade rules
typed progress does not harshly reset
guidance message appears
```

### Reduced Motion

When Reduced Motion is enabled:

```text
use static progress updates
no animated character slide
no moving sparkle trail
```

---

## 16. Perfect Timing Animation

### Purpose

Perfect feedback should clearly reinforce accurate timing.

### Default Behavior

On Perfect timing:

```text
mark beat target complete
keys_practiced + 1
total_correct + 1
perfect_beats + 1
current_streak + 1
update best_streak
update average timing offset
lock key into pattern progress
award small XP / progress credit
advance current beat index
```

### Visual Treatment

Allowed:

```text
lime timing ring ripple
small musical sparkle
beat target glow
pattern progress lock-in
brief “Perfect!” message
```

Suggested copy:

```text
Perfect!
```

### Avoid

Do not use:

```text
coin burst
gem burst
cash reward
jackpot effect
loot chest
leaderboard fanfare
huge confetti explosion
```

Perfect timing is learning progress, not currency or competition.

---

## 17. Good Timing Animation

### Purpose

Good feedback should reinforce successful timing without making students feel second-best.

### Default Behavior

On Good timing:

```text
mark beat target complete
keys_practiced + 1
total_correct + 1
good_beats + 1
current_streak + 1
update best_streak
update average timing offset
lock key into pattern progress
award small XP / progress credit
advance current beat index
```

### Visual Treatment

Allowed:

```text
sky blue / teal timing ring ripple
small glow
brief “Nice timing!” message
```

Suggested copy:

```text
Nice timing!
Great rhythm!
```

### Avoid

Do not use:

```text
“Not perfect”
“Could be better”
“Only good”
comparison language
leaderboard pressure
```

Good timing should still feel successful.

---

## 18. Early Timing Animation

### Purpose

Early feedback helps the student learn rhythm timing.

### Default Behavior

On Early timing:

```text
correct key is detected outside ideal window
early_presses + 1
update average timing offset
show soft timing cue
display guidance
no XP deduction
continue or retry based on grade rules
```

### Visual Treatment

Use:

```text
soft lavender timing cue
gentle ring offset indicator
small guidance message
same pattern remains stable
```

Suggested copy:

```text
A little early — try the next beat.
```

### Avoid

Do not use:

```text
Wrong
Failed
Too soon!
Bad timing
red X
error buzz visual
shame language
```

Early is timing guidance, not punishment.

---

## 19. Late Timing Animation

### Purpose

Late feedback helps the student adjust without shame.

### Default Behavior

On Late timing:

```text
correct key is detected outside ideal window
late_presses + 1
update average timing offset
show soft timing cue
display guidance
no XP deduction
continue or retry based on grade rules
```

### Visual Treatment

Use:

```text
soft blue/lavender timing cue
gentle delayed ring indicator
small guidance message
same pattern remains stable
```

Suggested copy:

```text
A little late — keep listening.
```

### Avoid

Do not use:

```text
Too slow
Failed
Bad rhythm
Game Over
red warning state
punitive animation
```

Late is timing guidance, not punishment.

---

## 20. Missed Beat / Retry Animation

### Purpose

Missed/retry animation should keep the student moving forward.

### Default Behavior

On missed beat or wrong key:

```text
show gentle retry feedback
missed_beats + 1 when applicable
keep or reset current beat based on grade rules
Keyboard Coach highlights needed key
typed progress does not harshly reset
no XP deduction
allow retry or continue next beat
```

### Visual Treatment

Use:

```text
soft purple retry shimmer
same needed key remains clear
steady lane guidance
small supportive message
```

Suggested copy:

```text
Keep going — try the highlighted key.
```

### Grade-Based Rule

```text
K–2:
replay same target slowly or keep the same key active

3rd–5th:
continue pattern but allow recovery
```

### Avoid

Do not use:

```text
Wrong
Failed
Bad typing
Bad rhythm
Too slow
Game Over
You Lost
red X explosion
screen shake
failure screen
```

Missed beat is a supportive retry state, not failure.

---

## 21. Pattern / Phrase Complete Animation

### Purpose

Pattern complete animation is the main success moment.

### Default Behavior

When pattern is complete:

```text
patterns_completed + 1
award pattern XP
update accuracy
update timing accuracy
update longest rhythm streak
add practiced keys / patterns
pattern complete animation
load next pattern or end round
```

### Visual Treatment

Use:

```text
completed beat targets glowing softly
beat targets connected by gentle rhythm light
small musical sparkle
warm gold / lime success accent
next pattern loading cue
```

Suggested copy:

```text
Great job!
You found the rhythm.
Next pattern loading...
```

### Avoid

Do not use:

```text
casino reward effects
coins/gems/cash
loot chest
leaderboard fanfare
public performance applause
crowd roar
concert victory blast
overwhelming full-screen confetti
```

Pattern completion is skill growth, not public performance or loot.

---

## 22. Next Pattern Loading Animation

### Purpose

Next pattern loading should bridge from pattern completion into the next rhythm challenge.

### Default Behavior

If the round continues:

```text
select next grade-based pattern
build next beat sequence
reset current beat index
send first target key to Keyboard Coach
start next pattern
```

### Visual Treatment

Use:

```text
small rhythm lane reset
short “Next pattern loading...” pill
beat dots softly reconfigure
first target key preview
```

Avoid:

```text
long full-screen loading
dramatic concert transition
reward-store unlocks
leaderboard reveal
```

---

## 23. Pause / Resume Animation

### Purpose

Pause animation should clearly freeze rhythm timing.

### Default Behavior

On pause:

```text
Shared Game Shell sets isPaused = true
Rhythm Row Typing freezes beat lanes
timer pauses
gameplay input disables
beat target movement freezes
timing windows freeze
shared pause modal appears
```

### Visual Treatment

Use:

```text
background dim
frozen beat targets
paused timing ring
modal fade in
Keyboard Coach dimmed behind modal
```

### Resume

On resume:

```text
modal closes
timer resumes
input re-enables
current target key remains
beat timing resumes safely
```

### Avoid

Do not:

```text
advance beats while paused
accept gameplay input while paused
reset active key unless restart is selected
show system error or warning overlay
```

---

## 24. Assist Settings Animation

### Purpose

Assist setting changes should apply immediately and supportively.

### Default Behavior

When assist settings change:

```text
Accessibility / Assist Controls updates local state immediately
Rhythm Row Typing receives updated settings
Rhythm Row Typing applies setting to current pattern if safe
preference save happens separately
```

### Setting Effects

```text
Slower Beat → slower beat interval and wider timing window
Larger Beat Targets → larger timing rings and beat pads
Larger Letters → larger key labels and pattern text
Reduced Motion → static beat rings / no pulsing lanes
High Contrast → stronger target borders and clearer key tokens
Reduced Simultaneous Targets → fewer visible upcoming beats
Simplified Patterns → shorter key pattern
Extra Timing Hints → visible beat count or timing cue
Practice Without Timer → no round timer pressure
Keyboard Coach Mode → update shared Keyboard Coach
Show Home Row → update shared Keyboard Coach
Show Finger Guidance → update shared Keyboard Coach
Show Path Hint → update shared Keyboard Coach
Sound → mute/unmute Rhythm Row Typing sound hooks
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
Bad Rhythm
Slow Learner
Assist penalty
lower XP warning
```

Assist settings never reduce XP.

---

## 25. Reduced Motion Rules

Reduced Motion is required.

When Reduced Motion is enabled, Rhythm Row Typing should disable or simplify:

```text
moving/falling beat targets
pulsing beat pads
animated rhythm lane shimmer
moving waveform trails
particle bursts
looping musical note drift
rapid sparkles
screen shake
strobe effects
```

Replace with:

```text
static active beat markers
simple fades
direct state changes
clear text
stable timing rings
static rhythm lane highlights
```

Reduced Motion should not make the game harder.

Recommended reduced-motion behavior:

```text
beat targets change state instead of traveling
timing ring becomes a static target cue
pattern progress updates directly
Perfect/Good/Early/Late/Missed use clear text + border/icon changes
```

---

## 26. High Contrast Rules

High Contrast should improve readability.

When High Contrast is enabled:

```text
increase beat target borders
increase timing ring contrast
increase key prompt token contrast
increase pattern progress contrast
increase Keyboard Coach key contrast through shared system
increase focus outlines
reduce decorative glow if it hurts clarity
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

## 27. Larger Beat Targets Rules

When Larger Beat Targets is enabled:

```text
increase beat target size
increase timing ring size
increase key prompt token size
increase touch/click target size where relevant
preserve rhythm lane readability
```

Layout must remain usable.

Avoid:

```text
beat targets overlapping heavily
timing rings covering instructions
beat targets covering the Keyboard Coach
hint cards covering active targets
```

---

## 28. Larger Letters Rules

When Larger Letters is enabled:

```text
increase key prompt label size
increase pattern text size
increase typed progress label size
increase instruction text size if needed
coordinate with Keyboard Coach larger key labels if supported
```

Layout must remain usable.

Avoid:

```text
labels overflowing key prompt tokens
pattern progress clipping
instruction panel crowding
```

---

## 29. Slower Beat Rules

When Slower Beat is enabled:

```text
increase beat interval
widen timing window
reduce pressure
keep scoring fair
do not reduce XP
do not label as Easy Mode
```

Recommended behavior:

```text
beatIntervalMs = baseBeatIntervalMs * 1.35
timingWindowMs = baseTimingWindowMs * 1.25
```

These can be adjusted by grade and playtesting.

---

## 30. Reduced Simultaneous Targets Rules

When Reduced Simultaneous Targets is enabled:

```text
limit visible upcoming beat targets
reduce visual clutter
show one active beat target at a time where practical
dim upcoming beat targets
prioritize current key/timing clarity
```

MVP recommendation:

```text
maxVisibleUpcomingBeats = 1 when enabled
```

This setting should reduce overload without changing the educational objective.

---

## 31. Simplified Patterns Rules

When Simplified Patterns is enabled:

```text
shorten rhythm patterns
reduce alternating-hand complexity
use simpler key sequences
reduce number-row or symbol complexity
show clearer typed progress
```

Examples:

```text
A S
instead of
A S D F

A A S S
instead of
A S D F J K

single key beat
instead of
multi-key phrase
```

Important:

```text
Simplified Patterns is supportive.
Do not label it Easy Mode.
Do not reduce XP because it is enabled.
```

---

## 32. Extra Timing Hints Rules

When Extra Timing Hints is enabled:

```text
show beat count more clearly
show timing ring cue earlier
show target key cue earlier
show visual beat pulse with less ambiguity
keep active target visible longer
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

## 33. Practice Without Timer Rules

When Practice Without Timer is enabled:

```text
remove or hide round timer pressure
allow challenge-count rounds
allow student to focus on rhythm and key accuracy
continue tracking practice stats
continue awarding XP as progress if the product model supports it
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

## 34. Round End / Summary Transition

### Purpose

Round end should transition from gameplay to shared summary clearly.

### Default Behavior

At end round:

```text
stop beat progression
freeze current rhythm state
calculate XP earned
calculate accuracy
calculate timing accuracy
calculate best streak
calculate average timing offset
build Rhythm Row Typing game_specific_stats
build SkillGameRoundResult
show XP / Round Summary System
attempt Supabase save
```

### Visual Treatment

Use:

```text
beat lanes settle
active timing ring fades to summary background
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
public applause pressure
```

---

## 35. Supabase Save / Fail-Soft Animation

Supabase save status is shown through shared systems.

Rhythm Row Typing should not create a separate raw error display.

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

When exiting Rhythm Row Typing:

```text
stop timers
stop beat loop / animation loop
clear current pattern
clear current target key
clear beat targets / temporary rhythm state
clear Keyboard Coach target / sequence
preserve saved preferences
preserve saved progress
navigate to Gaming Hub
```

Use a normal route transition from the Shared Game Shell.

Do not animate a dramatic failure, stage shutdown, public performance loss, or error screen.

---

## 37. Sound Relationship

Rhythm Row Typing animation should not depend on sound.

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
/assets/skills/rhythm-row-typing/sound-notes.md
```

---

## 38. Performance Rules

Rhythm Row Typing animation should be lightweight and timing-safe.

Prioritize:

```text
low-latency keyboard input
accurate timestamp capture
stable beat timing
readable target states
smooth Keyboard Coach updates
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
complex physics systems
animation delays that distort timing validation
```

Recommended implementation approaches:

```text
state-driven beat timing
CSS transitions for UI state changes
requestAnimationFrame only for beat movement if needed
performance.now() for input timestamps
memoized settings reads
reduced-motion branch
high-contrast CSS classes
limited particle count
```

---

## 39. Suggested Animation Config Types

Codex may use or adapt these types.

```ts
type RhythmRowTypingAnimationConfig = {
  reducedMotion: boolean;
  highContrast: boolean;
  slowerBeat: boolean;
  largerBeatTargets: boolean;
  largerLetters: boolean;
  reducedSimultaneousTargets: boolean;
  simplifiedPatterns: boolean;
  extraTimingHints: boolean;
  practiceWithoutTimer: boolean;

  enableBeatMovement: boolean;
  enableTimingRingPulse: boolean;
  enableRhythmLaneShimmer: boolean;
  enableSuccessSparkles: boolean;
  enableRetryShimmer: boolean;
  enablePatternCompleteSparkle: boolean;

  beatIntervalMs: number;
  timingWindowMs: number;
  perfectWindowMs: number;
  goodWindowMs: number;
  feedbackMs: number;
  patternCompleteMs: number;
  roundEndTransitionMs: number;
};
```

Recommended default:

```ts
const rhythmRowTypingAnimationDefaults: RhythmRowTypingAnimationConfig = {
  reducedMotion: false,
  highContrast: false,
  slowerBeat: false,
  largerBeatTargets: false,
  largerLetters: false,
  reducedSimultaneousTargets: false,
  simplifiedPatterns: false,
  extraTimingHints: false,
  practiceWithoutTimer: false,

  enableBeatMovement: true,
  enableTimingRingPulse: true,
  enableRhythmLaneShimmer: true,
  enableSuccessSparkles: true,
  enableRetryShimmer: true,
  enablePatternCompleteSparkle: true,

  beatIntervalMs: 1000,
  timingWindowMs: 300,
  perfectWindowMs: 90,
  goodWindowMs: 180,
  feedbackMs: 300,
  patternCompleteMs: 900,
  roundEndTransitionMs: 600
};
```

Reduced-motion default:

```ts
const rhythmRowTypingReducedMotionConfig: RhythmRowTypingAnimationConfig = {
  reducedMotion: true,
  highContrast: false,
  slowerBeat: false,
  largerBeatTargets: false,
  largerLetters: false,
  reducedSimultaneousTargets: false,
  simplifiedPatterns: false,
  extraTimingHints: false,
  practiceWithoutTimer: false,

  enableBeatMovement: false,
  enableTimingRingPulse: false,
  enableRhythmLaneShimmer: false,
  enableSuccessSparkles: false,
  enableRetryShimmer: false,
  enablePatternCompleteSparkle: false,

  beatIntervalMs: 1000,
  timingWindowMs: 300,
  perfectWindowMs: 90,
  goodWindowMs: 180,
  feedbackMs: 150,
  patternCompleteMs: 250,
  roundEndTransitionMs: 250
};
```

---

## 40. Suggested Gameplay Animation Types

```ts
type RhythmTimingResult =
  | "perfect"
  | "good"
  | "early"
  | "late"
  | "missed"
  | "wrong_key";

type RhythmBeatTargetVisualState =
  | "default"
  | "upcoming"
  | "active"
  | "perfect"
  | "good"
  | "early"
  | "late"
  | "missed"
  | "completed"
  | "patternComplete";

type RhythmPatternType =
  | "single_key_beat"
  | "home_row_pattern"
  | "alternating_hands_pattern"
  | "short_key_sequence"
  | "letter_pattern"
  | "word_rhythm_pattern"
  | "phrase_rhythm_pattern"
  | "number_row_rhythm"
  | "timing_practice_pattern";

type RhythmBeatStep = {
  id: string;
  targetKey: string;
  beatIndex: number;
  scheduledAtMs: number;
  timingWindowMs: number;
  perfectWindowMs: number;
  goodWindowMs: number;
  visualState: RhythmBeatTargetVisualState;
  isActive: boolean;
  completedAt?: number;
  timingResult?: RhythmTimingResult;
};

type RhythmPattern = {
  id: string;
  patternType: RhythmPatternType;
  steps: RhythmBeatStep[];
  currentBeatIndex: number;
  typedProgress: string[];
};
```

---

## 41. Testing Checklist

### Ready / Start

* [ ] Start state appears calmly.
* [ ] Rhythm lane preview is visible but inactive.
* [ ] Start Rhythm Round button works.
* [ ] Keyboard Coach and Reduced Motion toggles are clear if shown.

### Pattern Setup / Generation

* [ ] Grade-based rhythm pattern is selected.
* [ ] Beat sequence is built.
* [ ] Current beat index starts at 0.
* [ ] First target key is sent to Keyboard Coach.
* [ ] First beat target highlights.

### Active Rhythm Gameplay

* [ ] Active beat target is obvious.
* [ ] Current key prompt token is readable.
* [ ] Timing ring is clear.
* [ ] Pattern progress is readable.
* [ ] Instruction panel is clear.
* [ ] Bottom Keyboard Coach shows the target key.
* [ ] No duplicate Keyboard Coach appears.

### Timing Validation

* [ ] Input timestamp is captured correctly.
* [ ] Correct key is validated.
* [ ] Timing result is calculated.
* [ ] Perfect timing triggers Perfect feedback.
* [ ] Good timing triggers Good feedback.
* [ ] Early timing triggers gentle Early guidance.
* [ ] Late timing triggers gentle Late guidance.
* [ ] Missed/wrong key triggers supportive retry.
* [ ] Rhythm Row Typing validates timing and input.
* [ ] Keyboard Coach only renders guidance.

### Perfect / Good Feedback

* [ ] Perfect timing shows lime success feedback.
* [ ] Good timing shows sky blue / teal feedback.
* [ ] Pattern progress updates.
* [ ] Streak updates.
* [ ] Keyboard Coach advances to next key.
* [ ] No coins/gems/cash appear.
* [ ] No jackpot effects appear.

### Early / Late Feedback

* [ ] Early timing shows supportive guidance.
* [ ] Late timing shows supportive guidance.
* [ ] No XP deduction occurs.
* [ ] No harsh red error appears.
* [ ] No shame-based copy appears.
* [ ] Timing feedback does not feel punitive.

### Missed / Retry Feedback

* [ ] Missed beat message appears gently.
* [ ] Needed key remains clear.
* [ ] Keyboard Coach highlights needed key.
* [ ] Typed progress does not harshly reset.
* [ ] No XP deduction occurs.
* [ ] No Game Over screen appears.
* [ ] No failure screen appears.

### Pattern Complete

* [ ] Pattern completion animation appears.
* [ ] Patterns completed increments.
* [ ] XP awarded as progress.
* [ ] Next pattern loads if round continues.
* [ ] Round ends if goal/time is complete.

### Pause / Resume

* [ ] Pause freezes beat lanes.
* [ ] Pause stops timer.
* [ ] Pause freezes timing windows.
* [ ] Pause disables input.
* [ ] Resume restores input.
* [ ] Resume keeps current target key.
* [ ] Restart resets current pattern.
* [ ] Exit cleans up and returns to Gaming Hub.

### Assist Settings

* [ ] Slower Beat updates beat interval/timing window.
* [ ] Larger Beat Targets increases timing rings/beat pads.
* [ ] Larger Letters increases key/pattern text.
* [ ] Reduced Motion disables moving/falling targets or uses static states.
* [ ] High Contrast improves borders/readability.
* [ ] Reduced Simultaneous Targets limits visible upcoming beats.
* [ ] Simplified Patterns shortens patterns.
* [ ] Extra Timing Hints shows clearer timing cue.
* [ ] Practice Without Timer removes timer pressure.
* [ ] Keyboard Coach Mode updates shared Keyboard Coach.
* [ ] Assist usage does not reduce XP.

### Reduced Motion

* [ ] Beat movement is disabled or simplified.
* [ ] Timing ring pulse is disabled or simplified.
* [ ] Rhythm lane shimmer is disabled.
* [ ] Musical particles are disabled.
* [ ] Pattern complete sparkles are simplified.
* [ ] Game remains playable and readable.

### High Contrast

* [ ] Active beat target is clearly visible.
* [ ] Timing ring has sufficient contrast.
* [ ] Key prompt token has sufficient contrast.
* [ ] Pattern progress is readable.
* [ ] Feedback is not color-only.
* [ ] Decorative glow does not reduce clarity.

### Round Summary / Save

* [ ] End round shows shared XP / Round Summary.
* [ ] Rhythm Row Typing stats appear correctly.
* [ ] Progress saved status appears if save succeeds.
* [ ] Sync-later status appears if save fails.
* [ ] Summary remains visible if save fails.
* [ ] Raw backend errors are hidden.

### Guardrails

* [ ] No duplicate Keyboard Coach.
* [ ] No duplicate top bar.
* [ ] No duplicate assist panel.
* [ ] No duplicate round summary.
* [ ] No full baked-in keyboard panel inside the rhythm studio.
* [ ] No coins/gems/cash.
* [ ] No wallet/store/shop.
* [ ] No loot chest.
* [ ] No leaderboard/ranking.
* [ ] No chat.
* [ ] No combat UI.
* [ ] No weapons/enemies.
* [ ] No concert crowd/public performance pressure.
* [ ] No scary stage lighting.
* [ ] No harsh red failure UI.
* [ ] No Game Over failure screen.
* [ ] No XP deduction for mistakes.
* [ ] No shame-based feedback.

---

## 42. Acceptance Criteria

Rhythm Row Typing animation is acceptable when:

```text
beat targets are readable
active key prompt is obvious
timing ring is clear
pattern progress is clear
Perfect/Good feedback advances the pattern
Early/Late feedback is guidance, not punishment
Missed/Retry feedback is gentle and non-punitive
pattern completion feels rewarding without coins/gems/cash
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

## 43. Final Direction

Rhythm Row Typing animation should feel like:

```text
a calm magical rhythm studio where each beat target, timing ring, and typed key helps students build keyboard rhythm, accuracy, and confidence.
```

It should not feel like:

```text
a nightclub, concert battle, public performance contest, arcade punishment loop, casino reward system, leaderboard challenge, or pressure-heavy typing test.
```

Use motion to support timing clarity, key recognition, rhythm fluency, accessibility, and reusable product consistency.

