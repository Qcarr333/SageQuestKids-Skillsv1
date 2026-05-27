````markdown id="1p8i6s"
# Memory Match Animation Notes

**Game:** Memory Match  
**Module:** Sage Quest Kids – Skills  
**File:** `/assets/skills/memory-match/animation-notes.md`  
**Related Assets:**

```text
/assets/skills/memory-match/background.png
/assets/skills/memory-match/sprite-sheet.png
/assets/skills/memory-match/ui-state-sheet.png
/assets/skills/memory-match/interaction-state-diagram.png
/assets/skills/memory-match/asset-manifest.md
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

This file defines animation and motion behavior for the Sage Quest Kids Skills game **Memory Match**.

Memory Match is a K–5 educational memory and matching game where students flip cards, remember positions, find matching pairs, and complete calm matching rounds.

The animation goal is to help students understand:

```text
which card was selected
which cards are being compared
when a pair matches
when a pair does not match yet
when cards will flip back
when a hint is active
which cards are solved
when the round is complete
when assist settings are active
when gameplay is paused
when progress saves or syncs later
```

Animations should support visual memory, focus, calm recall, pattern recognition, accessibility, and confidence.

---

## 2. Animation Philosophy

Memory Match animation should feel:

```text
bright
calm
cheerful
organized
friendly
focused
supportive
classroom-card based
premium K–5 edtech
```

Memory Match animation should not feel:

```text
casino-like
poker-like
gambling-based
competitive
dark
scary
punishing
combat-based
leaderboard-driven
high-pressure
overstimulating
```

The core feel should be:

```text
a bright classroom tabletop memory game where students calmly flip educational cards, notice patterns, and build recall confidence.
```

---

## 3. Core Motion Rule

Animation should clarify card state and memory flow, not distract from recall.

Every animation should help answer one of these questions:

```text
Which card did I select?
Which card should I choose next?
Are these two cards being compared?
Did I find a match?
Will these cards flip back?
Which cards are already solved?
Is a hint active?
Is the game paused?
Did the round finish?
Did my progress save?
```

If an animation does not support one of those questions, keep it subtle or remove it.

---

## 4. System Ownership Rule

Memory Match owns card gameplay animation.

Shared systems own shared UI animation.

### Memory Match owns

```text
card grid reveal
card flip / static reveal
selected card highlight
second card reveal
match success glow
matched-card lock state
mismatch retry shimmer
cards flipping back
hint preview glow
pair progress animation
attempt feedback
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
Larger Cards setting
Fewer Cards setting
Show Hints setting
Longer Preview setting
Reduced Motion setting
High Contrast setting
Practice Without Timer setting
Visual Support setting
Touch-Friendly Controls setting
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
Memory Match validates card selection, pair matching, attempts, hints, and memory stats.
This is a card matching game.
Do not show Keyboard Coach.
Do not show a keyboard panel.
Use educational memory cards, not casino/poker/playing-card styling.
Mismatch is feedback and memory practice, not failure.
Hints are private support tools and should not shame the student.
Assist settings never shame the student.
Save failure is fail-soft.
```

---

## 5. Motion Priority

Animation priority should be:

```text
1. selected card clarity
2. second-card comparison clarity
3. match / mismatch clarity
4. solved card clarity
5. hint / preview clarity
6. accessibility
7. calm classroom-card polish
8. gameplay delight
```

Decorative sparkles, glows, confetti, or card-settle effects should never interfere with card readability or make the game feel like gambling, loot, or a jackpot.

---

## 6. Recommended Timing Guidelines

### Ready / Start State

```text
250ms–500ms
```

Use for:

```text
start card reveal
inactive card preview
soft tabletop entrance
button hover/press state
```

### Grid Reveal

```text
300ms–700ms
```

Use for:

```text
face-down cards appearing
gentle staggered card placement
pair grid settling into place
```

### Card Flip / Reveal

```text
180ms–350ms
```

Use for:

```text
first card reveal
second card reveal
card face display
```

### Match Success

```text
300ms–600ms
```

Use for:

```text
matched pair glow
success sparkle
lock matched cards
pair progress update
```

### Mismatch Preview

```text
700ms–1400ms
```

Use for:

```text
show both unmatched cards
allow student to remember card locations
show gentle retry shimmer
prepare flip-back
```

Suggested grade baseline:

```text
K–1: 1300ms–1800ms preview
2nd–3rd: 1000ms–1500ms preview
4th–5th: 800ms–1300ms preview
```

### Hint Preview

```text
800ms–2000ms
```

Use for:

```text
brief card preview
hint glow
category pair preview
possible match cue
```

### Pause

```text
150ms–300ms
```

Use for:

```text
freeze card input
dim grid
show shared pause modal
```

### Round Complete

```text
500ms–900ms
```

Use for:

```text
final pair success
settle grid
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

Card motion should feel calm and readable.

Avoid:

```text
hard bounce
aggressive elastic motion
rapid flashing
screen shake
slot-machine flipping
casino dealing animations
spinning-card gambling effects
jarring snap
dramatic failure animation
```

---

## 8. Core Animation States

Memory Match should support or safely stub these animation states:

```ts
type MemoryMatchAnimationState =
  | "idle"
  | "ready"
  | "grid_rendering"
  | "active_grid"
  | "first_card_selected"
  | "second_card_selected"
  | "validating_match"
  | "match_found"
  | "mismatch_preview"
  | "cards_flipping_back"
  | "hint_preview"
  | "hint_fading"
  | "matched_locked"
  | "round_complete"
  | "paused"
  | "assist_changed"
  | "summary_transition"
  | "reduced_motion"
  | "high_contrast"
  | "cleanup";
```

Card visual states:

```ts
type MemoryMatchCardVisualState =
  | "face_down"
  | "selected"
  | "revealed"
  | "matched"
  | "mismatch"
  | "hint"
  | "disabled"
  | "high_contrast"
  | "focused";
```

---

## 9. Ready / Start State Animation

### Purpose

The Ready state should introduce calm memory play.

### Default Behavior

Before the round begins:

```text
background is bright and calm
inactive card preview may appear
Start Round button is prominent
assist toggles may be visible
no casino or pressure language is shown
```

### Visual Treatment

Allowed:

```text
soft card preview glow
gentle button hover/press state
small card-settle animation
subtle tabletop light
```

Avoid:

```text
card-dealing casino motion
race countdown
jackpot flash
slot-machine reveal
dark dramatic intro
```

### Reduced Motion

When Reduced Motion is enabled:

```text
static card preview
no card bounce
no looping glow
button state changes only
```

---

## 10. Grid Reveal Animation

### Purpose

Grid reveal shows that the round is ready.

### Default Behavior

When the student selects Start Round:

```text
initialize round goal
reset stats
choose grade-based match set
determine grid size
build pair deck
shuffle cards
render face-down grid
enable card selection
```

### Visual Treatment

Use:

```text
cards fade in gently
optional small stagger by row
soft card settle shadow
consistent spacing
face-down backs remain readable
```

### Avoid

Do not use:

```text
casino dealing animation
playing-card fan spread
poker-table layout
dramatic shuffle animation
slot-machine style cycling
```

The card grid should feel like educational memory cards, not gambling cards.

---

## 11. Card Selection Animation

### Purpose

Card selection must clearly show which card is active.

### First Card Selected

When the first card is selected:

```text
reveal card face
highlight selected card in soft sky blue / teal
show message “Pick one more card.”
keep remaining cards selectable
```

Allowed visuals:

```text
soft teal border
focus halo
slight lift shadow
calm reveal
```

Avoid:

```text
red warning border
aggressive shake
competitive timer flash
casino card flip
```

### Second Card Selected

When the second card is selected:

```text
reveal second card face
temporarily disable additional card selection
compare card pair IDs / match keys
transition to match or mismatch branch
```

Important:

```text
While is_resolving_pair = true, prevent additional card clicks/taps.
```

---

## 12. Card Flip Animation

### Purpose

Flip animation should support memory recall while staying accessible.

### Default Flip

Suggested behavior:

```text
card rotates or swaps face in 180ms–350ms
face-down side disappears
face-up content appears
card settles with a small soft shadow
```

### Reduced Motion Flip

When Reduced Motion is enabled:

```text
no 3D flip
use instant or short fade reveal
use clear selected outline
use static card face change
```

### High Contrast Flip

When High Contrast is enabled:

```text
stronger selected outline
stronger card border
clear face/back distinction
larger focus ring
avoid glow-only state differences
```

### Avoid

Do not use:

```text
spinning slot-reel motion
fast repeated flip flicker
rapid flash
3D motion that causes discomfort
casino/poker flourish
```

---

## 13. Match Found Animation

### Purpose

Match found animation confirms successful recall.

### Default Behavior

When cards match:

```text
matches + 1
pairs_found + 1
total_correct + 1
current_memory_streak + 1
update best_memory_streak
lock matched cards
show success glow
award XP / progress credit
clear selected_card_ids
```

### Visual Treatment

Use:

```text
lime success glow
small matched pair sparkle
soft pair connection glow
matched-card lock state
pair progress update
```

Suggested copy:

```text
Match found!
Great memory!
```

### Avoid

Do not use:

```text
coins
gems
cash
jackpot effects
loot chest
casino fanfare visuals
winner podium
leaderboard jump
public ranking animation
```

Match success is learning progress, not currency or competition.

---

## 14. Matched Card Locked State

### Purpose

Matched cards should remain visibly solved.

### Default Behavior

After match success:

```text
matched cards remain revealed or enter completed state
cards become unselectable
matched cards may glow briefly then settle
matched status remains clear
```

### Visual Treatment

Use:

```text
gentle lime border
soft check glow if product style supports it
reduced opacity only if readability remains strong
small solved badge if needed
```

Avoid:

```text
removing cards instantly in a way that confuses layout
covering matched cards with reward icons
currency-style badges
```

For younger students, keeping solved cards visible can help reinforce pair discovery.

---

## 15. Not a Match / Gentle Retry Animation

### Purpose

Mismatch animation should support memory, not shame.

### Default Behavior

When cards do not match:

```text
mismatches + 1
show both cards briefly
show soft purple retry shimmer
show “Not a match yet — try to remember them.”
no XP loss
wait preview duration
flip both cards back face-down
clear selected_card_ids
optionally reset current_memory_streak softly
re-enable card selection
```

### Visual Treatment

Use:

```text
soft purple shimmer
gentle card wiggle or float
brief memory preview pause
clear flip-back cue
```

Suggested copy:

```text
Not a match yet — try to remember them.
Keep going.
```

### Avoid

Do not use:

```text
Wrong
Failed
Bad memory
You lost
Game Over
red X
harsh red UI
failure flash
buzzer-like visual
```

Key rule:

```text
Mismatch is feedback and memory practice, not failure.
```

---

## 16. Flip-Back Animation

### Purpose

Flip-back animation gives students time to encode memory.

### Default Behavior

After mismatch preview:

```text
both mismatched cards flip back together
selected state clears
card backs return
card selection re-enables
```

### Visual Treatment

Use:

```text
short paired flip-back
soft card settle
brief face-down state confirmation
```

### Reduced Motion

When Reduced Motion is enabled:

```text
cards remain visible for preview duration
then switch back to face-down with simple fade or direct state change
```

### Longer Preview

When Longer Preview is enabled:

```text
increase mismatch preview duration
delay flip-back
show calm “They’ll flip back in a moment.” cue if needed
```

Avoid:

```text
instant flip-back for K–2
rapid flicker
punishment shake
```

---

## 17. Hint / Preview Animation

### Purpose

Hint animation should provide private support.

### Default Behavior

When the student selects Hint:

```text
hints_used + 1
select hint type
highlight one or two cards
briefly preview or glow possible pair/category
show “Here’s a small clue.”
start hint timer
hint fades
continue active grid
```

### Visual Treatment

Use:

```text
peach/gold hint glow
soft preview shimmer
small lightbulb cue if shared style supports it
gentle fade out
```

Possible hint types:

```text
brief card preview
highlight one unmatched pair
highlight category group
show possible match location
reduce visual clutter
```

Suggested copy:

```text
Here’s a small clue.
Look for the matching shape.
```

### Avoid

Do not use:

```text
Easy Mode
Weak Mode
Bad Memory Help
Penalty warning
public assist label
reduced-score animation
```

Important:

```text
Hints are private support tools and should not shame the student.
```

---

## 18. Attempt / Accuracy Feedback Animation

### Purpose

Attempts and accuracy feedback should be informative, not stressful.

### Default Behavior

After second-card validation:

```text
attempts update
accuracy recalculates
match/mismatch stats update
memory streak updates if applicable
```

### Visual Treatment

Use:

```text
small stat number update
smooth meter fill if present
brief highlight on updated stat
```

Avoid:

```text
red accuracy drop animation
punishment meter
shame meter
public rank
leaderboard comparison
```

Accuracy is a practice stat, not a public score comparison.

---

## 19. Pair Progress Animation

### Purpose

Pair progress shows round completion.

### Default Behavior

When a match is found:

```text
Pairs Found increases
progress indicator updates
matched cards lock
round checks whether all pairs are found
```

### Visual Treatment

Use:

```text
soft lime progress fill
small check on pair progress
calm progress bar or count update
```

Avoid:

```text
casino meter
jackpot bar
coin counter
loot progress meter
```

---

## 20. Round Complete Animation

### Purpose

Round completion celebrates learning progress.

### Default Behavior

When all pairs are found or round goal completes:

```text
stop card input
stop timers
calculate XP earned
calculate accuracy
calculate best memory streak
calculate average match time
build Memory Match game_specific_stats
build SkillGameRoundResult
show XP / Round Summary System
attempt Supabase save
```

### Visual Treatment

Use:

```text
final match success glow
soft confetti only if non-casino and subtle
friendly round-complete transition
summary card reveal handled by XP / Round Summary System
```

Suggested copy:

```text
Round Complete!
Great work — you used your memory and focus!
```

Avoid:

```text
jackpot burst
coin shower
treasure chest
winner podium
leaderboard reveal
slot-machine visuals
casino win animation
```

Round completion is educational progress, not gambling, loot, or public competition.

---

## 21. Pause / Resume Animation

### Purpose

Pause animation should clearly freeze card state and timers.

### Default Behavior

On pause:

```text
Shared Game Shell sets isPaused = true
Memory Match freezes input
card flip timers pause
hint preview timers pause
mismatch preview timers pause
round timer pauses if used
shared pause modal appears
```

### Visual Treatment

Use:

```text
background dim
frozen card grid
modal fade in
clear “Game Paused” state
```

### Resume

On resume:

```text
modal closes
timers resume
input re-enables if not resolving pair
selected cards / grid state are preserved
```

### Avoid

Do not:

```text
reshuffle cards on pause
hide selected cards unless product policy requires it
advance mismatch flip-back timer while paused
accept card clicks while paused
reset progress unless Restart Round is selected
```

Pause should not hide or reshuffle the current grid unless Restart Round is selected.

---

## 22. Assist Settings Animation

### Purpose

Assist setting changes should apply supportively.

### Default Behavior

When assist settings change:

```text
Accessibility / Assist Controls updates local state immediately
Memory Match receives updated settings
Memory Match applies setting to current round if safe
preference save happens separately
```

### Setting Effects

```text
Larger Cards → increase card size and spacing
Fewer Cards → apply next round or prompt restart if current grid cannot safely resize
Show Hints → enable hint button
Longer Preview → increase mismatch / hint preview duration
Reduced Motion → disable animated flips
High Contrast → strengthen card borders and focus rings
Practice Without Timer → hide timer pressure
Visual Support → strengthen selected, matched, mismatch, and hint cues
Touch-Friendly Controls → increase tap target size and spacing
Sound → mute/unmute Memory Match sound hooks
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
Bad Memory
Slow Learner
Remedial Mode
Assist penalty
lower XP warning
```

If a setting cannot safely apply mid-round, apply it on the next round.

---

## 23. Reduced Motion Rules

Reduced Motion is required.

When Reduced Motion is enabled, Memory Match should disable or simplify:

```text
3D card flips
card bounce
looping card glow
particle-heavy success effects
pulsing hint loops
large confetti
rapid sparkles
dramatic grid reveal
```

Replace with:

```text
static card reveal
short fades
direct state changes
clear borders
static success state
static hint outline
static mismatch outline
simple summary transition
```

Reduced Motion should not make the game harder.

Recommended reduced-motion behavior:

```text
cards reveal with a short fade or direct state change
matched cards use static lime border
mismatches use static purple border
hints use static peach/gold border
summary appears with simple fade
```

---

## 24. High Contrast Rules

High Contrast should improve readability.

When High Contrast is enabled:

```text
increase card border contrast
increase face-down card contrast
increase selected-card outline contrast
increase matched-card outline contrast
increase mismatch outline contrast
increase hint outline contrast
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

## 25. Larger Cards Rules

When Larger Cards is enabled:

```text
increase card width and height
increase card spacing where possible
increase tap target size
reduce grid density if needed
preserve card readability
```

Recommended behavior:

```text
cardSize = baseCardSize * 1.2
cardGap = baseCardGap * 1.1
```

If the current grid cannot safely resize mid-round:

```text
apply next round
or show supportive restart option
```

Avoid:

```text
overlapping cards
cards covering instruction panels
cards extending off screen
cards becoming too small to read after layout compression
```

---

## 26. Fewer Cards Rules

When Fewer Cards is enabled:

```text
reduce pair count
reduce grid size
prioritize simpler match sets
reduce visual clutter
```

Recommended behavior:

```text
K–1: 3–4 pairs
2nd–3rd: 4–6 pairs
4th–5th: 6–8 pairs or product-defined reduced set
```

If enabled mid-round:

```text
apply on next round
or prompt restart if shared UX supports it
```

Do not shame the student or reduce XP because Fewer Cards is enabled.

---

## 27. Show Hints Rules

When Show Hints is enabled:

```text
show hint button
allow hint preview
track hints_used
show private support cue
```

Hints should be:

```text
private
supportive
brief
non-shaming
```

Avoid:

```text
public hint labels
penalty animations
Easy Mode label
Bad Memory Help label
```

---

## 28. Longer Preview Rules

When Longer Preview is enabled:

```text
increase mismatch preview duration
increase hint preview duration
give students more time to remember revealed cards
```

Recommended behavior:

```text
mismatchPreviewMs = baseMismatchPreviewMs * 1.35
hintPreviewMs = baseHintPreviewMs * 1.25
```

Longer Preview should not show penalty language.

---

## 29. Practice Without Timer Rules

When Practice Without Timer is enabled:

```text
remove or hide round timer pressure
allow completion-based round
continue tracking attempts and pairs found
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

## 30. Visual Support Rules

When Visual Support is enabled:

```text
strengthen selected-card focus halo
strengthen matched-card border
strengthen mismatch retry border
strengthen hint preview border
add simple icons to state changes where helpful
reduce decorative clutter
```

Visual Support should make card state clearer without making the game feel remedial.

---

## 31. Touch-Friendly Controls Rules

When Touch-Friendly Controls is enabled:

```text
increase card tap targets
increase grid spacing
increase button size
increase hit area for pause, assist, hint, and summary actions
```

Recommended behavior:

```text
minTapTarget = 44px or project standard
touchCardGap = baseCardGap * 1.15
```

Avoid requiring precise taps on small cards, especially for K–2.

---

## 32. Round End / Summary Transition

### Purpose

Round end should transition from card gameplay to shared summary clearly.

### Default Behavior

At end round:

```text
stop card input
stop timers
calculate XP earned
calculate accuracy
calculate best memory streak
calculate average match time
build Memory Match game_specific_stats
build SkillGameRoundResult
show XP / Round Summary System
attempt Supabase save
```

### Visual Treatment

Use:

```text
grid settles
final match remains visible briefly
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
slot-machine win screen
```

---

## 33. Supabase Save / Fail-Soft Animation

Supabase save status is shown through shared systems.

Memory Match should not create a separate raw error display.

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

When exiting Memory Match:

```text
stop timers
clear hint timer
clear mismatch preview timer
clear card flip timers
clear selected cards
clear temporary deck state
clear temporary match resolution state
preserve saved preferences
preserve saved progress
navigate to Gaming Hub
```

Use a normal route transition from the Shared Game Shell.

Do not animate:

```text
failure
deck collapse
lost cards
error screen
danger screen
```

---

## 35. Sound Relationship

Memory Match animation should not depend on sound.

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
/assets/skills/memory-match/sound-notes.md
```

---

## 36. Performance Rules

Memory Match animation should be lightweight and reliable.

Prioritize:

```text
fast card state updates
stable card selection logic
clear disabled resolving state
accurate match validation
minimal rerenders
responsive tap/click handling
accessibility settings
```

Avoid:

```text
heavy particle systems
expensive per-card animations on large grids
continuous animations on every card
large context updates every frame
blocking animations before match validation
complex 3D animation libraries only for card flips
```

Recommended implementation approaches:

```text
state-driven card visual states
CSS transitions for card flip/reveal where practical
reduced-motion class branch
high-contrast CSS classes
memoized deck/card rendering
small bounded particle effects
single resolving-pair timer
single hint timer
cleanup timers on unmount
```

---

## 37. Suggested Animation Config Types

Codex may use or adapt these types.

```ts
type MemoryMatchAnimationConfig = {
  reducedMotion: boolean;
  highContrast: boolean;
  largerCards: boolean;
  fewerCards: boolean;
  showHints: boolean;
  longerPreview: boolean;
  practiceWithoutTimer: boolean;
  visualSupport: boolean;
  touchFriendlyControls: boolean;

  enableCardFlip: boolean;
  enableCardLift: boolean;
  enableMatchSparkles: boolean;
  enableMismatchShimmer: boolean;
  enableHintPulse: boolean;
  enableGridStagger: boolean;
  enableSummaryTransition: boolean;

  cardFlipMs: number;
  gridRevealMs: number;
  matchSuccessMs: number;
  mismatchPreviewMs: number;
  flipBackMs: number;
  hintPreviewMs: number;
  pauseTransitionMs: number;
  roundEndTransitionMs: number;
};
```

Recommended default:

```ts
const memoryMatchAnimationDefaults: MemoryMatchAnimationConfig = {
  reducedMotion: false,
  highContrast: false,
  largerCards: false,
  fewerCards: false,
  showHints: true,
  longerPreview: false,
  practiceWithoutTimer: false,
  visualSupport: false,
  touchFriendlyControls: false,

  enableCardFlip: true,
  enableCardLift: true,
  enableMatchSparkles: true,
  enableMismatchShimmer: true,
  enableHintPulse: true,
  enableGridStagger: true,
  enableSummaryTransition: true,

  cardFlipMs: 260,
  gridRevealMs: 500,
  matchSuccessMs: 450,
  mismatchPreviewMs: 1100,
  flipBackMs: 260,
  hintPreviewMs: 1400,
  pauseTransitionMs: 200,
  roundEndTransitionMs: 600
};
```

Reduced-motion default:

```ts
const memoryMatchReducedMotionConfig: MemoryMatchAnimationConfig = {
  reducedMotion: true,
  highContrast: false,
  largerCards: false,
  fewerCards: false,
  showHints: true,
  longerPreview: false,
  practiceWithoutTimer: false,
  visualSupport: false,
  touchFriendlyControls: false,

  enableCardFlip: false,
  enableCardLift: false,
  enableMatchSparkles: false,
  enableMismatchShimmer: false,
  enableHintPulse: false,
  enableGridStagger: false,
  enableSummaryTransition: false,

  cardFlipMs: 80,
  gridRevealMs: 120,
  matchSuccessMs: 150,
  mismatchPreviewMs: 1100,
  flipBackMs: 80,
  hintPreviewMs: 1400,
  pauseTransitionMs: 120,
  roundEndTransitionMs: 180
};
```

---

## 38. Suggested Gameplay Animation Types

```ts
type MemoryMatchCardState =
  | "face_down"
  | "revealed"
  | "selected"
  | "matched"
  | "mismatch"
  | "hinted"
  | "disabled";

type MemoryMatchPairResult =
  | "pending"
  | "match"
  | "mismatch";

type MemoryMatchHintType =
  | "brief_card_preview"
  | "highlight_unmatched_pair"
  | "highlight_category_group"
  | "show_possible_match_location"
  | "reduce_visual_clutter";

type MemoryMatchCard = {
  id: string;
  pairId: string;
  matchKey: string;
  contentType: "image" | "shape" | "number" | "letter" | "word" | "category" | "concept";
  visualState: MemoryMatchCardState;
  isMatched: boolean;
  isSelectable: boolean;
};

type MemoryMatchGridState = {
  cards: MemoryMatchCard[];
  selectedCardIds: string[];
  lockedCardIds: string[];
  isResolvingPair: boolean;
  activeHintType?: MemoryMatchHintType;
};
```

---

## 39. Testing Checklist

### Ready / Start

* [ ] Start state appears calmly.
* [ ] Bright classroom-card aesthetic is preserved.
* [ ] Start Round button works.
* [ ] Larger Cards / Fewer Cards / Reduced Motion toggles are clear if shown.
* [ ] No casino/poker styling appears.

### Grid Setup

* [ ] Grade-based match set is selected.
* [ ] Grid size is appropriate for grade.
* [ ] Pair deck is built.
* [ ] Cards are shuffled.
* [ ] Face-down card grid renders.
* [ ] Card selection enables after grid is ready.

### Card Selection

* [ ] Selecting a card reveals it.
* [ ] First selected card is highlighted.
* [ ] Message shows “Pick one more card.”
* [ ] Already matched cards cannot be selected.
* [ ] Disabled cards cannot be selected.
* [ ] The same card cannot be selected twice.
* [ ] Card selection is disabled while resolving a pair.

### Match Found

* [ ] Second selected card triggers validation.
* [ ] Matching cards show lime success state.
* [ ] Matching cards become locked/unselectable.
* [ ] pairs_found increments.
* [ ] matches increments.
* [ ] total_correct increments.
* [ ] memory streak updates.
* [ ] XP/progress credit is awarded.
* [ ] No coins/gems/cash appear.
* [ ] No jackpot effects appear.

### Not a Match / Retry

* [ ] Non-matching cards remain visible for preview duration.
* [ ] Soft purple retry state appears.
* [ ] Message says “Not a match yet — try to remember them.”
* [ ] No XP deduction occurs.
* [ ] Cards flip back after preview duration.
* [ ] selected_card_ids clear.
* [ ] Card selection re-enables.
* [ ] No harsh red error appears.
* [ ] No Game Over appears.

### Hint / Preview

* [ ] Hint button works if enabled.
* [ ] hints_used increments.
* [ ] Hint preview appears.
* [ ] Hint fades after timer.
* [ ] Hint copy is supportive.
* [ ] No public assist label appears.
* [ ] No shame language appears.

### Pause / Resume

* [ ] Pause freezes card input.
* [ ] Pause freezes card flip timers.
* [ ] Pause freezes hint preview timers.
* [ ] Pause freezes mismatch preview timers.
* [ ] Pause freezes round timer if used.
* [ ] Resume restores the current grid state.
* [ ] Restart resets the round.
* [ ] Exit cleans up and returns to Gaming Hub.

### Assist Settings

* [ ] Larger Cards increases card size or applies next round.
* [ ] Fewer Cards reduces pair count or applies next round.
* [ ] Show Hints enables hint button.
* [ ] Longer Preview increases preview duration.
* [ ] Reduced Motion disables animated flips.
* [ ] High Contrast improves card borders and focus states.
* [ ] Practice Without Timer removes timer pressure.
* [ ] Visual Support strengthens card state cues.
* [ ] Touch-Friendly Controls increases tap targets.
* [ ] Assist usage does not shame the student.

### Reduced Motion

* [ ] 3D flips are disabled.
* [ ] Grid stagger is disabled.
* [ ] Match sparkles are disabled or simplified.
* [ ] Hint pulse is disabled or static.
* [ ] Mismatch shimmer is disabled or static.
* [ ] Game remains readable and playable.

### High Contrast

* [ ] Face-down cards are clearly visible.
* [ ] Selected cards are clearly visible.
* [ ] Matched cards are clearly visible.
* [ ] Mismatch cards are clearly visible.
* [ ] Hint cards are clearly visible.
* [ ] Feedback is not color-only.

### Round Summary / Save

* [ ] End round shows shared XP / Round Summary.
* [ ] Memory Match stats appear correctly.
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
* [ ] No casino card-table styling.
* [ ] No poker cards.
* [ ] No playing-card suits.
* [ ] No gambling imagery.
* [ ] No coins/gems/cash.
* [ ] No wallet/store/shop.
* [ ] No loot chest.
* [ ] No leaderboard/ranking.
* [ ] No chat.
* [ ] No combat UI.
* [ ] No weapons/enemies.
* [ ] No jackpot effects.
* [ ] No slot machine visuals.
* [ ] No harsh red failure UI.
* [ ] No Game Over screen.
* [ ] No XP deduction for mismatches.
* [ ] No shame-based feedback.
* [ ] No dark/scary mood.

---

## 40. Acceptance Criteria

Memory Match animation is acceptable when:

```text
card states are clear
selected card is obvious
second-card comparison is obvious
match success is supportive
mismatch retry is gentle and memory-focused
cards remain visible long enough for recall practice
hint preview is private and supportive
pause freezes gameplay correctly
assist settings apply safely
reduced motion is respected
high contrast improves readability
round summary uses shared system
save failure is fail-soft
shared systems are not duplicated
Keyboard Coach is not shown
keyboard panel is not shown
casino/poker/playing-card styling is avoided
guardrails are preserved
```

---

## 41. Final Direction

Memory Match animation should feel like:

```text
a bright classroom tabletop card-matching activity where students calmly flip educational memory cards, notice patterns, remember positions, and celebrate pair discovery.
```

It should not feel like:

```text
a casino card game, poker game, gambling table, competitive card battle, slot-machine reward system, dark fantasy challenge, or shame-based memory test.
```

Use motion to support card clarity, recall confidence, accessibility, and reusable product consistency.

