This should document both animation layers:

```text
1. Main Gameplay Animation
   Letter tiles, word slots, phonics matching, sorting, validation, hints, assist, summary handoff.

2. Growth System Animation
   Planted words, sprout progression, bloom rewards, word-family growth, vocabulary garden progress, retry/replant, reduced motion, high contrast.
```

````markdown
# Word Builder Farm Animation Notes

**Game:** Word Builder Farm  
**Module:** Sage Quest Kids – Skills  
**File:** `/assets/skills/word-builder-farm/animation-notes.md`

**Related Assets:**

```text
/assets/skills/word-builder-farm/background.png
/assets/skills/word-builder-farm/sprite-sheet.png
/assets/skills/word-builder-farm/sprite-sheet-growth.png
/assets/skills/word-builder-farm/ui-state-sheet.png
/assets/skills/word-builder-farm/ui-state-sheet-growth.png
/assets/skills/word-builder-farm/interaction-state-diagram.png
/assets/skills/word-builder-farm/interaction-state-diagram-growth.png
/assets/skills/word-builder-farm/asset-manifest.md
````

---

## 1. Purpose

This file defines animation and motion behavior for **Word Builder Farm**.

Word Builder Farm is a K–5 educational **word-building, spelling, phonics, vocabulary, sight-word, word-family, and literacy recognition game**.

Students build words from letters, arrange letter tiles, match beginning/middle/ending sounds, sort word families, spell vocabulary words, and grow literacy skills through a cozy farm-literacy garden system.

Core loop:

```text
Build word
→ plant letters
→ validate answer
→ grow word
→ bloom literacy skill
→ summarize progress
```

---

## 2. Animation Philosophy

Animation should feel:

```text
warm
cozy
educational
playful
safe
supportive
readable
calm
polished
premium K–5 edtech
```

Animation should not feel:

```text
punitive
chaotic
combat-based
survival-based
economy-based
casino-like
shame-based
scary
overstimulating
```

The animation identity is:

```text
a cozy literacy garden where students plant letters, build words, and watch skills grow.
```

Not:

```text
a farm economy game, harvest-selling game, combat game, pest-fighting game, or punishment-based spelling test.
```

---

## 3. Two-Layer Animation System

Word Builder Farm uses two connected animation layers.

### 3.1 Main Gameplay Animation Layer

This layer handles:

```text
letter tile states
word slot states
phonics matching
word-family sorting
drag-and-drop interaction
click-to-place interaction
placement validation
correct / retry feedback
hint and assist states
summary handoff
```

Primary assets:

```text
/assets/skills/word-builder-farm/sprite-sheet.png
/assets/skills/word-builder-farm/ui-state-sheet.png
/assets/skills/word-builder-farm/interaction-state-diagram.png
```

### 3.2 Growth System Animation Layer

This layer handles:

```text
growth events
planted word states
seed-to-sprout progression
word bloom
word-family garden growth
vocabulary garden progress
phonics growth markers
retry / replant recovery
mastery milestones
reduced-motion growth
high-contrast growth
```

Primary assets:

```text
/assets/skills/word-builder-farm/sprite-sheet-growth.png
/assets/skills/word-builder-farm/ui-state-sheet-growth.png
/assets/skills/word-builder-farm/interaction-state-diagram-growth.png
```

---

## 4. Core Animation Rule

Every animation should clarify one of these questions:

```text
Which letter tile is selected?
Where can the tile be placed?
Which word slot is active?
Was the placement correct?
Does the student need to retry?
Is a hint active?
Is the word ready to grow?
Did a growth event trigger?
What growth stage is active?
Did the word bloom?
Did the word-family garden progress?
Did vocabulary or phonics progress update?
Is reduced motion active?
Is high contrast active?
Did the round complete?
Was progress saved or queued for sync?
```

If animation does not improve clarity, reduce or remove it.

---

## 5. System Ownership

### Word Builder Farm Main Gameplay owns

```text
letter tile motion
tile selection states
tile drag state
click-to-place state
slot highlight state
drop target glow
snap-to-slot animation
phonics tile feedback
word-card sorting feedback
correct placement feedback
retry placement feedback
hint highlight
game-specific stat feedback
growth event dispatch animation
```

### Word Builder Farm Growth System owns

```text
planted word state
seed glow
sprout progression
bloom progression
word complete bloom
word-family garden growth
vocabulary garden progress
phonics growth markers
replant / retry recovery visuals
mastery bloom
reduced-motion growth variant
high-contrast growth variant
growth summary transition
```

### Shared Game Shell owns

```text
top bar
Back to Gaming
pause modal
shared timer if used
shared sound / assist / pause access
shell transitions
```

### Accessibility / Assist Controls owns

```text
Larger Tiles
Larger Word Slots
Slower Challenge
Fewer Letters
Phonics Hint
Word Hint
Show First Letter
Highlight Correct Slot
Reduced Motion
High Contrast
Sound
Visual Support
Touch-Friendly Mode
Practice Without Timer
```

### XP / Round Summary System owns

```text
round summary reveal
XP earned display
level progress display
Play Again / Return to Gaming
save status display
```

### Supabase Progress Layer owns

```text
save result
sync-later state
fail-soft save behavior
```

Important:

```text
Do not show Keyboard Coach.
Do not show a keyboard panel.
Do not duplicate shared top bar, assist panel, pause modal, round summary, or save-status system.
```

---

## 6. Recommended Animation States

### Main Gameplay States

```ts
type WordBuilderGameplayAnimationState =
  | "ready"
  | "objective_setup"
  | "tile_default"
  | "tile_hover"
  | "tile_selected"
  | "tile_dragging"
  | "tile_click_to_place"
  | "tile_placed"
  | "tile_correct"
  | "tile_incorrect"
  | "slot_empty"
  | "slot_active"
  | "slot_drop_ready"
  | "slot_filled"
  | "slot_correct"
  | "slot_retry"
  | "phonics_prompt_active"
  | "phonics_match_correct"
  | "phonics_match_retry"
  | "sorting_card_selected"
  | "sorting_basket_hover"
  | "sorting_correct"
  | "sorting_retry"
  | "hint_active"
  | "assist_active"
  | "word_ready_to_grow"
  | "growth_event_dispatched"
  | "paused"
  | "round_complete"
  | "summary_transition"
  | "cleanup";
```

### Growth System States

```ts
type WordBuilderGrowthAnimationState =
  | "growth_event_received"
  | "planted_word"
  | "seed"
  | "tiny_sprout"
  | "two_leaf_sprout"
  | "small_stem"
  | "leafy_stem"
  | "flower_bud"
  | "small_bloom"
  | "full_bloom"
  | "sparkle_bloom"
  | "mastery_bloom"
  | "word_family_progress"
  | "vocabulary_progress"
  | "phonics_growth"
  | "replant_retry"
  | "reduced_motion_static"
  | "high_contrast_active"
  | "growth_summary_transition"
  | "growth_cleanup";
```

---

## 7. Timing Guidelines

### Ready / Setup

```text
250ms–500ms
```

Use for:

```text
ready panel reveal
objective card reveal
letter tray reveal
word bed reveal
Start Building button hover / press
```

### Tile Hover / Selection

```text
80ms–160ms
```

Use for:

```text
hover glow
selected lift
click-to-place outline
touch-ready highlight
```

### Drag Motion

```text
continuous while dragging
```

Recommended:

```text
use CSS transforms where possible
avoid layout-heavy drag calculations
show drag shadow
keep tile readable while dragging
```

### Drop Target / Slot Highlight

```text
100ms–220ms
```

Use for:

```text
active slot glow
drop-ready pulse
valid drop glow
invalid drop soft shimmer
```

### Snap-to-Slot

```text
120ms–250ms
```

Use for:

```text
tile snapping into slot
small planting sparkle
slot fill state
correct letter glow if validated immediately
```

### Correct Placement

```text
180ms–350ms
```

Use for:

```text
correct letter glow
success sparkle
word complete ring
ready-to-grow glow
```

### Incorrect / Retry

```text
250ms–500ms
```

Use for:

```text
soft purple retry shimmer
tile gently returns to tray
slot soft pulse
hint-ready cue
```

### Growth Event Dispatch

```text
200ms–400ms
```

Use for:

```text
word row ready-to-grow glow
seed glow
transition from gameplay layer to growth layer
```

### Growth Stage Progression

```text
100ms–500ms per stage
```

Recommended:

```text
young grades: slightly slower and clearer
older grades: faster but still readable
reduced motion: state changes only
```

### Word Bloom

```text
500ms–1000ms
```

Use for:

```text
full bloom
safe celebration petals
warm gold success glow
mastery cue if applicable
```

### Round Complete

```text
600ms–1000ms
```

Use for:

```text
final garden glow
summary transition
growth stats finalization
```

---

## 8. Main Gameplay Animation Details

## 8.1 Letter Tile Animation

### Default State

Use:

```text
stable blank tile
soft shadow
readable dynamic letter text
```

### Hover State

Use:

```text
aqua teal outline
slight lift
soft glow
cursor/touch focus ring
```

### Selected State

Use:

```text
warm gold outline
slight scale-up
clear selected border
```

### Dragging State

Use:

```text
drag shadow
slight lift above tray
semi-soft motion trail if reduced motion is off
```

### Placed State

Use:

```text
tile snaps into word slot
small planting sparkle
slot receives tile cleanly
```

### Correct State

Use:

```text
lime success glow
small sparkle
clear correct border
```

### Incorrect State

Use:

```text
soft purple retry shimmer
gentle pulse
return-to-tray cue if needed
```

Avoid:

```text
red X
failure stamp
harsh shake
angry bounce
buzzer icon
shame visuals
```

---

## 8.2 Word Slot Animation

Slot states:

```text
empty
active
drop_ready
filled
correct
incorrect
hint
locked
high_contrast
touch_friendly
```

### Empty Slot

Use:

```text
subtle dashed or soft outlined container
blank planting space
clear target shape
```

### Active Slot

Use:

```text
aqua teal glow
slight highlight
gentle focus cue
```

### Drop-Ready Slot

Use:

```text
warm gold glow
slightly brighter border
valid drop indicator
```

### Filled Slot

Use:

```text
tile locked into place
soft shadow alignment
```

### Correct Slot

Use:

```text
lime glow
small success sparkle
```

### Hint Slot

Use:

```text
warm gold hint glow
soft reveal cue
```

### Retry Slot

Use:

```text
soft purple shimmer
no harsh failure
```

---

## 8.3 Word Row / Garden Bed Animation

Word row animation should connect word-building to the growth metaphor.

Use:

```text
soil bed glow
letter planting cue
word row ready-to-grow glow
small seed sparkle
gentle garden-bed pulse
```

When word is complete:

```text
completed word row glows
word complete ring appears
growth event dispatch cue appears
Growth System receives event
```

Avoid:

```text
cash harvest visuals
selling crops
coin payout
withered beds
dead plants
sad plants
```

---

## 8.4 Phonics Match Animation

Phonics tasks should be visually clear without relying on sound.

Use:

```text
beginning sound marker glow
middle sound marker glow
ending sound marker glow
vowel/consonant marker highlight
blend/digraph connection line
rhyme pair sparkle
syllable stepping cue
```

Correct phonics match:

```text
lime match glow
phonics marker sparkle
growth event dispatch if task complete
```

Retry phonics match:

```text
soft purple retry shimmer
sound marker hint
optional correct slot glow
```

Avoid:

```text
red warning
wrong buzzer icon
shame mark
```

---

## 8.5 Word-Family / Sorting Animation

Sorting should feel like organizing literacy garden beds.

Use:

```text
word card selected lift
basket hover glow
valid basket highlight
card settles into basket
word-family row progress glow
```

Correct sort:

```text
basket lime glow
card snaps into group
word-family progress marker updates
```

Incorrect sort:

```text
card gently returns
soft purple retry shimmer
hint glow after repeated attempts
```

Avoid:

```text
trash-bin feedback
dead crop feedback
angry basket reaction
cash crop sorting
```

---

## 8.6 Click-to-Place Animation

Click-to-place should be fully supported for trackpad accessibility.

Flow:

```text
student clicks tile
tile becomes selected
valid slots glow
student clicks slot
tile moves or jumps smoothly into slot
validation runs
```

Use:

```text
selected outline
valid target glow
snap-to-slot motion
clear cancellation if another tile is selected
```

Do not require:

```text
right-click
double-click
drag-only movement
high precision movement
```

---

## 8.7 Drag-and-Drop Animation

Flow:

```text
pointer down
tile lifts
drag shadow appears
hover target highlights
pointer up
tile snaps into target or returns to tray
validation runs
```

Use:

```text
light tile lift
soft shadow
valid drop glow
gentle return motion
```

Avoid:

```text
fast fling
chaotic bounce
jittery drag
tiny targets
```

---

## 9. Growth System Animation Details

## 9.1 Growth Event Received

When the main gameplay system sends a growth event:

```text
word row enters ready-to-grow state
seed glow appears
Growth System receives event
growth track is selected
```

Visual treatment:

```text
warm gold glow
soft garden sparkle
small seed cue
```

Do not over-celebrate before validation completes.

---

## 9.2 Planted Word Animation

Show:

```text
completed word row
letter tiles planted in soil
soft seed/soil glow
ready-to-grow cue
```

Suggested copy:

```text
Great word! Your garden is growing.
Your word is planted.
```

Animation:

```text
letters settle slightly into soil
soil glows softly
small seed sparkle appears
```

Reduced Motion:

```text
letters appear planted
static success border
no settling motion
```

---

## 9.3 Sprout Progression Animation

Growth stages:

```text
seed
tiny_sprout
two_leaf_sprout
small_stem
leafy_stem
flower_bud
small_bloom
full_bloom
sparkle_bloom
mastery_bloom
```

Standard motion:

```text
smooth stage changes
small scale transitions
gentle leaf unfurl
soft sparkle
calm bloom reveal
```

Reduced Motion:

```text
state changes only
no burst
no moving particles
no leaf unfurl motion
clear before/after plant state
```

Important:

```text
Growth should be short, calm, and optional.
Growth should never block gameplay too long.
```

---

## 9.4 Bloom / Word Complete Animation

When a word blooms:

```text
render full bloom
show correct word bloom glow
show safe celebration petals
update words grown
notify summary stats
```

Suggested copy:

```text
Beautiful work — your word has bloomed!
Word complete!
Great word growth!
```

Visual treatment:

```text
warm gold success glow
lime bloom ring
soft petals
small sparkle
```

Avoid:

```text
coin burst
gem reward
jackpot
loot
cash harvest
farm money
casino celebration
```

---

## 9.5 Word-Family Growth Animation

For word-family progress:

```text
add completed word to family row
update family progress
render partial word-family garden
if set complete, trigger family bloom
```

Visual treatment:

```text
vine extends gently
flower pair appears
grouped garden bed fills in
family bloom badge appears if complete
```

Suggested copy:

```text
Your word family garden is growing.
Keep growing more matching words.
Word family complete!
```

Important:

```text
Word-family endings are dynamic text.
Do not bake endings such as -at, -ain, or -ing into art.
```

---

## 9.6 Vocabulary Garden Progress Animation

For vocabulary progress:

```text
update vocabulary garden map
mark word bed complete or partial
update garden progress percent
render mastery callout if needed
```

Visual treatment:

```text
garden bed fills gently
progress marker grows
vocabulary bloom appears
small mastery icon appears if earned
```

Suggested copy:

```text
You’re growing your vocabulary garden.
New sight word practiced.
Spelling set growing.
Phonics pattern practiced.
```

Avoid:

```text
harvest sale
crop pricing
shop unlock
cash reward
```

---

## 9.7 Phonics Growth Animation

For phonics growth:

```text
determine phonics type
update phonics growth marker
render matching growth variant
update phonics matched stats
trigger phonics bloom badge if pattern complete
```

Visual variants:

```text
beginning sound sprout
middle sound sprout
ending sound sprout
vowel bloom
consonant leaf
blend vine
digraph double-leaf sprout
silent-letter soft sparkle
rhyme flower pair
syllable stepping sprouts
```

Animation should be symbolic, not text-heavy.

No fixed phonics labels should be baked into art.

---

## 9.8 Gentle Retry / Replant Animation

Retry is recovery, not punishment.

Flow:

```text
incorrect or incomplete action
→ soft purple retry shimmer
→ tile/card returns or pauses
→ optional hint appears
→ student tries again
```

Suggested copy:

```text
Almost — let’s replant that word.
Try again and help it grow.
Look for the sound that matches.
```

Visual treatment:

```text
soft purple shimmer
soil wiggle
gentle reset glow
hint highlight
letter returns to tray cue
```

Avoid:

```text
dead plant
withered crop
sad flower
red X
failure stamp
bad spelling label
Game Over
shame animation
```

No XP deduction.

---

## 10. Mastery / Milestone Animation

Milestones should feel like literacy growth.

Examples:

```text
first word grown
five words grown
word family completed
sight word set completed
phonics pattern practiced
spelling set progress improved
vocabulary growth milestone
personal best streak
high spelling accuracy
assist-supported completion
```

Visual treatment:

```text
mastery bloom
leaf badge
soft garden glow
personal best sparkle
word-family vine badge
phonics bloom badge
```

Avoid:

```text
leaderboard trophy
public ranking
coin reward
paid cosmetic unlock
loot chest
treasure pile
```

---

## 11. Assist Animation

Assist animation should be private and supportive.

### Larger Tiles

```text
tiles become larger
spacing increases
text remains readable
```

### Larger Word Slots

```text
slots widen
drop target expands
slot outlines become clearer
```

### Slower Challenge

```text
timers slow or become less prominent
animations may use gentler pacing
```

### Fewer Letters

```text
distractor tiles reduce at next safe point
remaining tiles spread out
```

### Phonics Hint

```text
phonics marker glows
matching sound area highlights
optional sound replay cue if sound is enabled
```

### Word Hint

```text
target word shape appears
hint glow highlights useful tile or slot
```

### Show First Letter

```text
first slot shows dynamic hint text
slot receives warm gold hint glow
```

### Highlight Correct Slot

```text
correct slot receives warm gold outline
```

### Visual Support

```text
stronger outlines
clearer state borders
slower feedback
more obvious success/retry cues
```

Avoid:

```text
Easy Mode label
Weak Mode label
Bad Speller label
Penalty Help label
public assist badge
```

---

## 12. Reduced Motion Rules

Reduced Motion is required.

When enabled, reduce or disable:

```text
tile bounce
large drag trails
continuous pulsing
growth burst
moving particles
large bloom animation
petal bursts
sparkle loops
vine extension animation
rapid slot flashing
```

Replace with:

```text
static selected border
static drop-ready outline
simple snap state
static success border
static retry shimmer
state-change-only growth
static sprout
static bloom
simple before/after plant state
```

Reduced Motion should not make the game harder.

Reduced Motion should not reduce reward clarity.

---

## 13. High Contrast Rules

High Contrast should improve readability.

When enabled:

```text
increase letter tile outlines
increase word slot outlines
increase tile/slot separation
increase text contrast
increase soil/slot separation
increase growth stage outlines
increase correct/retry distinction
use pattern or border differences
avoid relying only on color
```

State should be readable through:

```text
shape
outline
icon
border
position
copy
pattern
contrast
```

---

## 14. Pause / Resume Animation

### Pause

When paused:

```text
Shared Game Shell sets isPaused = true
pause timers
freeze active drag state safely
freeze hint timers
pause growth timers
freeze bloom effects
show shared pause modal
```

Visual treatment:

```text
scene dims slightly
tiles freeze
growth animation freezes
active prompts remain visible
shared pause modal appears
```

### Resume

When resumed:

```text
resume timers
resume interactions safely
resume growth timers if needed
preserve active task state
preserve active growth state
```

Avoid:

```text
clearing placements unexpectedly
resetting the word unexpectedly
losing selected tile
losing growth progress
teleporting objects
```

---

## 15. Round Complete Animation

When the round ends:

```text
stop active interactions
finalize current task state
finish or safely cancel growth animation
calculate stats
show safe garden completion glow
transition to shared summary
```

Visual treatment:

```text
soft full-garden glow
calm bloom sparkle
friendly round-complete garden cue
```

Avoid:

```text
jackpot
coin shower
loot chest
harvest money
farm sale
combat victory
overwhelming fireworks
```

---

## 16. Summary Transition Animation

Summary display should be handled by XP / Round Summary System if available.

Before summary:

```text
stop tile animations
stop drag state
stop growth timers
clear temporary bloom effects
build game-specific stats
```

Then:

```text
show shared summary
show save status
keep Play Again available
keep Return to Gaming available
```

If save fails:

```text
do not show error animation
do not show raw backend error
show fail-soft sync-later state
```

Student-facing status:

```text
Progress saved.
Progress will sync when available.
```

---

## 17. Performance Rules

Word Builder Farm should remain lightweight.

Prioritize:

```text
responsive tile selection
smooth but simple drag movement
clear drop targets
readable dynamic letters
clear validation feedback
simple growth stage changes
clean reduced-motion branch
high-contrast readability
timer cleanup
state cleanup on unmount
```

Avoid:

```text
large particle systems
continuous full-screen effects
complex physics engine
advanced farming simulation
economy/resource simulation
procedural garden generation
heavy per-frame layout recalculation
```

Recommended implementation:

```text
CSS transforms for tile movement
state-driven visual classes
small effect sprites for snap/plant/bloom
simple growth stage state machine
requestAnimationFrame only if needed for drag or animation timing
setTimeout / animation events with cleanup for growth stages
reduced-motion conditional branch
high-contrast conditional branch
```

---

## 18. Suggested Animation Config

```ts
type WordBuilderAnimationConfig = {
  reducedMotion: boolean;
  highContrast: boolean;
  largerTiles: boolean;
  largerWordSlots: boolean;
  slowerChallenge: boolean;
  fewerLetters: boolean;
  visualSupport: boolean;
  touchFriendlyMode: boolean;
  practiceWithoutTimer: boolean;

  enableTileLift: boolean;
  enableDragShadow: boolean;
  enableDropGlow: boolean;
  enableSnapSparkle: boolean;
  enableCorrectSparkle: boolean;
  enableRetryShimmer: boolean;
  enableGrowthParticles: boolean;
  enableBloomBurst: boolean;
  enablePetalBurst: boolean;
  enableVineGrowth: boolean;
  enableMasteryBloom: boolean;

  readyRevealMs: number;
  tileHoverMs: number;
  tileSelectMs: number;
  snapToSlotMs: number;
  correctPlacementMs: number;
  retryFeedbackMs: number;
  growthDispatchMs: number;
  growthStageMs: number;
  bloomMs: number;
  roundCompleteMs: number;
  summaryTransitionMs: number;
};
```

Recommended default:

```ts
const wordBuilderAnimationDefaults: WordBuilderAnimationConfig = {
  reducedMotion: false,
  highContrast: false,
  largerTiles: false,
  largerWordSlots: false,
  slowerChallenge: false,
  fewerLetters: false,
  visualSupport: true,
  touchFriendlyMode: false,
  practiceWithoutTimer: false,

  enableTileLift: true,
  enableDragShadow: true,
  enableDropGlow: true,
  enableSnapSparkle: true,
  enableCorrectSparkle: true,
  enableRetryShimmer: true,
  enableGrowthParticles: true,
  enableBloomBurst: true,
  enablePetalBurst: true,
  enableVineGrowth: true,
  enableMasteryBloom: true,

  readyRevealMs: 400,
  tileHoverMs: 120,
  tileSelectMs: 140,
  snapToSlotMs: 200,
  correctPlacementMs: 280,
  retryFeedbackMs: 420,
  growthDispatchMs: 300,
  growthStageMs: 220,
  bloomMs: 750,
  roundCompleteMs: 850,
  summaryTransitionMs: 700
};
```

Reduced-motion default:

```ts
const wordBuilderReducedMotionConfig: WordBuilderAnimationConfig = {
  reducedMotion: true,
  highContrast: false,
  largerTiles: false,
  largerWordSlots: false,
  slowerChallenge: false,
  fewerLetters: false,
  visualSupport: true,
  touchFriendlyMode: false,
  practiceWithoutTimer: false,

  enableTileLift: false,
  enableDragShadow: true,
  enableDropGlow: true,
  enableSnapSparkle: false,
  enableCorrectSparkle: false,
  enableRetryShimmer: false,
  enableGrowthParticles: false,
  enableBloomBurst: false,
  enablePetalBurst: false,
  enableVineGrowth: false,
  enableMasteryBloom: false,

  readyRevealMs: 120,
  tileHoverMs: 80,
  tileSelectMs: 80,
  snapToSlotMs: 100,
  correctPlacementMs: 140,
  retryFeedbackMs: 160,
  growthDispatchMs: 120,
  growthStageMs: 120,
  bloomMs: 180,
  roundCompleteMs: 250,
  summaryTransitionMs: 180
};
```

---

## 19. Testing Checklist

### Letter Tiles

* [ ] Letter tiles render dynamically.
* [ ] Tile hover is visible.
* [ ] Tile selected state is clear.
* [ ] Drag state is smooth.
* [ ] Click-to-place works.
* [ ] Touch tap-to-place works where supported.
* [ ] Correct tile state is visible.
* [ ] Retry tile state is gentle.

### Word Slots

* [ ] Empty slots are visible.
* [ ] Active slot is clear.
* [ ] Drop-ready slot is clear.
* [ ] Filled slot aligns tile correctly.
* [ ] Correct slot state is visible.
* [ ] Hint slot is visible.
* [ ] High-contrast slot is readable.
* [ ] Touch-friendly slot is large enough.

### Word Building

* [ ] Partial word state updates.
* [ ] Completed word state triggers ready-to-grow.
* [ ] Correct word dispatches growth event.
* [ ] Incorrect placement gives retry, not failure.
* [ ] Dynamic letters and words are not baked into art.

### Phonics

* [ ] Beginning/middle/ending sound markers are clear.
* [ ] Vowel/consonant marker states are clear.
* [ ] Blend/digraph feedback is clear.
* [ ] Phonics match can trigger growth event.
* [ ] Phonics visuals do not require sound.

### Sorting

* [ ] Word cards can be selected.
* [ ] Sorting basket hover is visible.
* [ ] Correct sorting feedback is clear.
* [ ] Incorrect sorting feedback is gentle.
* [ ] Word-family progress can update.

### Growth

* [ ] Growth event is received.
* [ ] Planted word state appears.
* [ ] Sprout progression works.
* [ ] Bloom state appears.
* [ ] Word-family growth works.
* [ ] Vocabulary garden progress works.
* [ ] Phonics growth works.
* [ ] Mastery milestone appears when earned.
* [ ] Retry/replant is supportive.

### Accessibility

* [ ] Reduced Motion disables heavy movement.
* [ ] Reduced Motion preserves reward clarity.
* [ ] High Contrast increases readability.
* [ ] High Contrast does not rely only on color.
* [ ] Larger Tiles works or is safely stubbed.
* [ ] Larger Word Slots works or is safely stubbed.
* [ ] Visual Support strengthens feedback.
* [ ] Touch-Friendly Mode improves target size.
* [ ] Assist settings do not shame the student.

### Pause / Resume / Summary

* [ ] Pause freezes timers.
* [ ] Pause freezes active drag safely.
* [ ] Pause freezes growth timers.
* [ ] Resume restores state safely.
* [ ] Round complete finalizes stats.
* [ ] Shared summary appears.
* [ ] Save status appears.
* [ ] Save failure is fail-soft.

### Guardrails

* [ ] No Keyboard Coach.
* [ ] No keyboard panel.
* [ ] No duplicate shared UI.
* [ ] No coins/gems/cash.
* [ ] No wallet/store/shop.
* [ ] No loot chest.
* [ ] No public leaderboard/ranking.
* [ ] No chat/messaging.
* [ ] No combat UI.
* [ ] No weapons.
* [ ] No traps.
* [ ] No enemies/monsters/predators.
* [ ] No scary farm animals.
* [ ] No danger signs.
* [ ] No harsh red failure UI.
* [ ] No injury/fire/explosions.
* [ ] No storm disaster.
* [ ] No withered crops.
* [ ] No dead plants.
* [ ] No sad plant faces.
* [ ] No harvest money system.
* [ ] No selling crops.
* [ ] No farming economy loop.
* [ ] No Game Over failure screen.
* [ ] No shame-based feedback.
* [ ] No XP deduction for retries.
* [ ] No fixed educational answers baked into art.
* [ ] No fixed letters baked into art.
* [ ] No fixed spelling answers baked into background.
* [ ] No fixed word-family endings baked into art.
* [ ] No raw backend errors shown to students.

---

## 20. Acceptance Criteria

Word Builder Farm animation is acceptable when:

```text
letter tiles are easy to select, drag, click, and place
word slots clearly show active, filled, correct, and retry states
phonics and sorting feedback is readable
correct words clearly become ready to grow
growth events are visually clear
sprout and bloom states feel rewarding but calm
word-family and vocabulary progress are understandable
retry/replant feels supportive and non-punitive
reduced motion meaningfully reduces movement
high contrast improves readability
shared systems are not duplicated
guardrails are preserved
```

---

## 21. Final Direction

Word Builder Farm animation should feel like:

```text
a cozy literacy garden where students plant letters, build words, and watch reading skills grow.
```

It should not feel like:

```text
a farm economy game, harvest-selling loop, combat game, pest-fighting game, complex farming simulator, casino reward loop, or punishment-based spelling test.
```

Use animation to support **letter placement, word-building, phonics recognition, word-family sorting, literacy growth, accessibility, and confidence-building progress**.

```
```
