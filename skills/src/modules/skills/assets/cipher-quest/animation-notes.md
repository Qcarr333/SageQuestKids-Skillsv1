````markdown
# Cipher Quest Animation Notes

**Game:** Cipher Quest  
**Module:** Sage Quest Kids – Skills  
**File:** `/assets/skills/cipher-quest/animation-notes.md`  
**Related Assets:**

```text
/assets/skills/cipher-quest/background.png
/assets/skills/cipher-quest/sprite-sheet.png
/assets/skills/cipher-quest/ui-state-sheet.png
/assets/skills/cipher-quest/interaction-state-diagram.png
/assets/skills/cipher-quest/asset-manifest.md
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

This file defines animation and motion behavior for the Sage Quest Kids Skills game **Cipher Quest**.

Cipher Quest is a K–5 logic, pattern-recognition, and decoding game where students practice:

```text
symbol matching
simple cipher decoding
letter-pattern reasoning
clue solving
sequencing
vocabulary decoding
classification
logic-based problem solving
reading focus
pattern recognition
calm persistence
```

Animation should help students understand:

```text
which symbol is selected
which decode slot is active
which clue is connected to the current puzzle
which pattern path is active
whether a match or decode is correct
how to recover after an incorrect attempt
when a hint or clue is active
when the puzzle is paused
when the round is complete
when progress saves or syncs later
```

---

## 2. Animation Philosophy

Cipher Quest animation should feel:

```text
magical
curious
clever
safe
friendly
puzzle-focused
readable
polished
structured
premium K–5 edtech
```

It should not feel:

```text
scary
hacker-like
spy-surveillance themed
crime themed
escape-room intense
overly dark
babyish
punishing
high-pressure
```

The core feel should be:

```text
a cozy magical decoder archive where students calmly solve symbols, clues, patterns, and decoding puzzles.
```

---

## 3. Core Motion Rule

Animation should clarify logic and puzzle state.

Every animation should help answer one of these questions:

```text
What symbol did I select?
Where can this symbol go?
What clue should I look at?
Did this match work?
Did I complete the pattern?
Should I try another clue?
Is a hint active?
Is the puzzle paused?
Did the round finish?
Did progress save?
```

If an animation does not support one of those questions, keep it subtle or remove it.

---

## 4. System Ownership Rule

Cipher Quest owns puzzle-specific animation.

Shared systems own shared UI animation.

### Cipher Quest owns

```text
cipher tile selection animation
glyph token focus animation
decode slot active / filled / correct / retry states
clue card reveal animation
pattern path / connector animation
sequence progress animation
decoder-ring alignment animation
correct decode feedback
gentle retry feedback
hint / clue reveal animation
puzzle-complete transition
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
Larger Tiles
Fewer Symbols
Show Hints
Extra Clue
Slower Sequence
Simplified Cipher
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
This is a logic and decoding game.
Do not show Keyboard Coach.
Do not show a keyboard panel.
Do not create hacker screens, spy surveillance, crime boards, or scary locked-dungeon visuals.
Do not bake in readable cipher alphabets, readable secret messages, readable code strings, fixed answers, or fixed cipher wheels with letters.
Incorrect decode behavior is recoverable and fail-soft.
Retries should not deduct XP.
Hints are private support tools.
```

---

## 5. Motion Priority

Animation priority should be:

```text
1. selected tile clarity
2. active decode slot clarity
3. clue relationship clarity
4. correct / retry feedback clarity
5. puzzle progress clarity
6. accessibility
7. calm puzzle confidence
8. magical decoder archive feel
9. delight
```

Decorative sparkles, clue glows, path trails, glyph pulses, and decoder-ring accents should never interfere with readability.

---

## 6. Recommended Timing Guidelines

### Ready / Start State

```text
250ms–500ms
```

Use for:

```text
start card reveal
inactive symbol tile preview
clue card preview
Start Quest button hover/press state
```

### Puzzle Setup / Puzzle Reveal

```text
350ms–700ms
```

Use for:

```text
symbol tiles appearing
decode slots appearing
clue cards appearing
pattern paths appearing
decoder ring appearing
```

### Tile Selection

```text
120ms–250ms
```

Use for:

```text
selected tile focus glow
active slot highlight
symbol-to-slot connector reveal
```

### Decode Slot Fill

```text
150ms–350ms
```

Use for:

```text
answer token settling into slot
slot filled state
slot focus transition
```

### Correct Decode / Symbol Match

```text
250ms–600ms
```

Use for:

```text
lime success glow
symbol match sparkle
decoded path sparkle
decode streak pulse
```

### Gentle Retry

```text
250ms–650ms
```

Use for:

```text
soft purple retry shimmer
clue re-emphasis
invalid selection clear
supportive message reveal
```

### Hint / Clue Reveal

```text
800ms–2200ms
```

Use for:

```text
warm gold clue card glow
related symbol highlight
decode slot hint
dotted clue path
simplified symbol group
```

### Sequence Reveal

```text
500ms–1600ms
```

Use for:

```text
sequence step highlight
path segment reveal
slower sequence assist
```

### Decoder Ring Alignment

```text
250ms–700ms
```

Use for:

```text
ring piece rotation
alignment marker glow
pattern unlock glow
```

### Pause

```text
150ms–300ms
```

Use for:

```text
freeze input
dim puzzle workspace
show shared pause modal
```

### Round Complete

```text
500ms–900ms
```

Use for:

```text
final puzzle success
workspace settle
transition to XP / Round Summary
```

---

## 7. Preferred Easing

Use calm, precise easing.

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
alarm-like pulsing
scary magical smoke
hacker terminal flicker
combat hit motion
jarring failure animation
```

---

## 8. Core Animation States

Cipher Quest should support or safely stub these animation states:

```ts
type CipherQuestAnimationState =
  | "idle"
  | "ready"
  | "puzzle_rendering"
  | "active_puzzle"
  | "symbol_selected"
  | "slot_active"
  | "slot_filled"
  | "decode_validating"
  | "correct_decode"
  | "gentle_retry"
  | "hint_clue_active"
  | "sequence_active"
  | "decoder_ring_active"
  | "puzzle_complete"
  | "next_puzzle_loading"
  | "round_complete"
  | "paused"
  | "assist_changed"
  | "summary_transition"
  | "reduced_motion"
  | "high_contrast"
  | "cleanup";
```

Tile visual states:

```ts
type CipherQuestTileVisualState =
  | "default"
  | "active"
  | "selected"
  | "decoded"
  | "completed"
  | "retry"
  | "locked"
  | "upcoming"
  | "hinted"
  | "disabled"
  | "high_contrast";
```

Clue visual states:

```ts
type CipherQuestClueVisualState =
  | "inactive"
  | "active"
  | "revealed"
  | "hinted"
  | "completed"
  | "retry"
  | "disabled"
  | "high_contrast";
```

Decode slot visual states:

```ts
type CipherQuestSlotVisualState =
  | "blank"
  | "active"
  | "filled"
  | "correct"
  | "retry"
  | "hinted"
  | "locked"
  | "high_contrast";
```

---

## 9. Ready / Start State Animation

### Purpose

The Ready state should introduce puzzle-solving without pressure.

### Default Behavior

Before the round begins:

```text
background is calm and magical
inactive symbol tile / clue preview may appear
Start Quest button is prominent
assist toggles may be visible
no fixed cipher solution is shown
no readable cipher alphabet is shown
```

### Visual Treatment

Allowed:

```text
soft symbol tile glow
gentle clue-card shimmer
subtle parchment workspace glow
small safe mystery sparkles
calm button hover/press state
```

Avoid:

```text
hacker boot-up effect
spy mission countdown
vault cracking animation
escape-room timer pressure
red alarm glow
dark dungeon lighting
```

### Reduced Motion

When Reduced Motion is enabled:

```text
static symbol preview
no looping clue shimmer
button state changes only
```

---

## 10. Active Puzzle Render Animation

### Purpose

Puzzle setup should make the active logic goal clear.

### Default Behavior

When a puzzle begins:

```text
choose grade-based puzzle set
determine puzzle type
build cipher puzzle
generate symbol tiles
generate decode slots
generate clue cards
generate pattern paths / connectors
apply assist modifiers
render active puzzle
enable puzzle input
```

### Visual Treatment

Use:

```text
symbol tiles softly appear
decode slots fade in
clue cards slide or fade in gently
pattern paths draw in lightly
decoder ring appears only if puzzle type uses it
instruction panel updates
```

Avoid:

```text
terminal scrolling code
spy satellite screen
crime evidence board reveal
fixed answer board
readable alphabet mapping
harsh dramatic reveal
```

Puzzle content should feel dynamic, grade-controlled, and safe.

---

## 11. Symbol Tile Selection Animation

### Purpose

Tile selection should clearly show the student’s current choice.

### Default Behavior

When a student selects a symbol tile:

```text
selected tile receives teal glow
tile lifts or brightens slightly
available decode slots highlight
optional symbol-to-slot connector appears
instruction copy updates
```

Suggested copy:

```text
Choose the matching slot.
Look for the pattern clue.
```

### Visual Treatment

Use:

```text
teal focus glow
soft tile lift
subtle connector line
clear focus outline
```

### Avoid

```text
red warning before action
failure shake on selection alone
hacker selection sound/visual
spy target lock
combat reticle
```

Important:

```text
Selection alone should not trigger failure.
```

---

## 12. Decode Slot Fill Animation

### Purpose

Decode slot animation should show answer-building clearly.

### Default Behavior

When a symbol or answer token is placed:

```text
token moves or fades into slot
slot changes from blank to filled
selected tile state clears if appropriate
validation waits until the match/answer is committed
```

### Visual Treatment

Use:

```text
soft parchment chip settle
teal active slot outline
light slate slot border
small token glow
```

### Avoid

```text
slot machine motion
rapid tile flipping
casino card dealing
hard error flash
```

---

## 13. Symbol Match Success Animation

### Purpose

Success animation confirms correct logic.

### Default Behavior

When a correct symbol match occurs:

```text
symbols_matched increments
correct_decodes increments
decode streak updates
tile locks into completed state
slot glows lime
XP / progress credit is awarded
puzzle progress updates
```

### Visual Treatment

Use:

```text
lime completed glow
symbol match sparkle
decoded path sparkle
small success ring
gentle streak pulse
```

Suggested copy:

```text
Pattern solved!
Great decoding!
```

### Avoid

```text
coin burst
gem reward
cash reward
jackpot
treasure pile
leaderboard jump
public ranking
```

Correct decoding is learning progress, not currency or competition.

---

## 14. Gentle Retry Animation

### Purpose

Retry animation should guide recovery without shame.

### Default Behavior

When an incorrect match, decode, or sequence step occurs:

```text
retry_attempts increments
total_attempts increments
soft purple retry shimmer appears
puzzle / clue remains visible
supportive message appears
invalid selection clears if needed
student can retry
no XP deduction
```

### Visual Treatment

Use:

```text
soft purple shimmer
gentle clue re-highlight
brief invalid selection fade
calm retry border
subtle warm clue pulse
```

Suggested copy:

```text
Not yet — check the clue again.
Try another pattern.
Look for the shape family.
Keep going.
```

### Avoid

```text
Wrong
Failed
Bad decoder
Bad logic
You lost
Game Over
red X
alarm
harsh red outline
screen shake
```

Key rule:

```text
Incorrect decode behavior is recoverable and fail-soft.
```

---

## 15. Hint / Clue Reveal Animation

### Purpose

Hints should provide private support and focus attention.

### Default Behavior

When a hint or clue is requested:

```text
hints_used increments
clues_used increments
is_hint_active = true
related symbol / slot / path highlights
clue card glows warm gold
dotted clue path appears
optional simplified symbol group appears
hint timer starts
hint fades or stays if setting enabled
```

### Visual Treatment

Use:

```text
warm gold clue card glow
dotted clue path
soft symbol halo
decode slot hint outline
gentle clue pulse
```

Suggested copy:

```text
Here’s a clue.
Look for symbols with the same shape family.
```

### Avoid

```text
Easy Mode
Weak Mode
Bad Logic Help
Penalty warning
public assist label
lower score animation
```

Hints are private support tools and should not shame the student.

---

## 16. Sequence Animation

### Purpose

Sequence animation should clarify ordered reasoning.

### Default Behavior

For sequence puzzles:

```text
show symbol sequence / pattern path
highlight current step
validate selected next step
completed path segments turn lime
incorrect step shows soft purple retry path
sequence completes when all steps are correct
```

### Visual Treatment

Use:

```text
teal active path
lime completed segment
warm gold next-step clue
soft purple retry path
subtle constellation-line style
```

### Slower Sequence

When Slower Sequence is enabled:

```text
extend reveal timing
slow moving clue path
reduce time pressure
```

### Avoid

```text
fast countdown pressure
red alarm step failure
race-track styling
combat path
```

---

## 17. Decoder Ring Animation

### Purpose

Decoder ring animation should support puzzle alignment without implying spy or hacker themes.

### Default Behavior

For decoder ring puzzles:

```text
show blank non-readable decoder ring
student rotates or aligns ring piece
alignment marker updates
correct alignment triggers pattern unlock glow
incorrect alignment triggers gentle cue
```

### Visual Treatment

Use:

```text
smooth ring rotation
warm gold alignment marker
teal active ring glow
lime unlock glow
subtle parchment dial style
```

### Avoid

```text
readable letters
readable numbers
fixed alphabets
spy lock styling
crime-safe styling
vault cracking
hacker imagery
surveillance interface
```

Important:

```text
Decoder rings must not show readable letters, readable numbers, fixed alphabets, spy locks, crime-safe styling, or hacker imagery.
```

---

## 18. Clue Classification Animation

### Purpose

Classification animation should help students connect clues and categories.

### Default Behavior

For clue or vocabulary puzzles:

```text
clue card appears
symbol or answer options appear
student selects matching option
correct option transitions from gold clue glow to lime success glow
incorrect option shows gentle clue retry
```

### Visual Treatment

Use:

```text
warm gold active clue
teal selected option
lime correct option
soft purple retry cue
clear focus border
```

Examples:

```text
match symbols from same shape family
match vocabulary clue to symbol group
classify pattern by curves / points / lines
choose the clue that explains the sequence
```

### Avoid

```text
red failure stamp
wrong-answer buzzer visual
public scoring comparison
```

---

## 19. Puzzle Complete / Next Puzzle Animation

### Purpose

Puzzle completion should confirm progress and prepare the next puzzle.

### Default Behavior

When a puzzle completes:

```text
puzzles_solved increments
puzzle-complete feedback appears
more puzzles remaining is checked
if more remain, next puzzle loads
if no puzzles remain, round completes
```

### Visual Treatment

Use:

```text
lime puzzle-complete glow
small symbol sparkle
decoded path sparkle
soft parchment workspace settle
brief “Next puzzle loading...” cue
```

Suggested copy:

```text
Next puzzle loading...
```

### Avoid

```text
treasure chest unlock
coin shower
loot reveal
jackpot burst
leaderboard jump
```

---

## 20. Round Complete Animation

### Purpose

Round completion celebrates reasoning and focus.

### Default Behavior

At round end:

```text
stop puzzle input
stop timers
calculate XP earned
calculate accuracy
calculate pattern accuracy
calculate vocabulary decode accuracy
calculate best decode streak
calculate average solve time
build game_specific_stats
build SkillGameRoundResult
show XP / Round Summary System
attempt Supabase save
```

### Visual Treatment

Use:

```text
final puzzle success glow
soft workspace settle
small non-casino sparkle
summary transition handled by XP / Round Summary System
```

Suggested copy:

```text
Round Complete!
Great work — you solved patterns with focus and logic!
```

### Avoid

```text
Game Over screen
rank reveal
leaderboard reveal
treasure reward
cash/coin reward
loot unlock
```

Round completion is educational progress, not public competition or reward economy.

---

## 21. Pause / Resume Animation

### Purpose

Pause animation should clearly freeze puzzle input and timers.

### Default Behavior

On pause:

```text
Shared Game Shell sets isPaused = true
Cipher Quest freezes input
symbol selection pauses
clue timers pause
hint timers pause
sequence timers pause
decoder ring motion pauses
shared pause modal appears
```

### Visual Treatment

Use:

```text
background dim
frozen tiles
frozen decode slots
frozen clue path
shared pause modal fade in
```

### Resume

On resume:

```text
modal closes
timers resume
puzzle input re-enables if not validating
active puzzle / selected state is preserved
```

### Avoid

Do not:

```text
reset active puzzle
clear current selection unless needed for safety
advance sequence timers while paused
accept input while paused
restart unless Restart Round is selected
```

Pause should not reset the active puzzle unless Restart Round is selected.

---

## 22. Assist Settings Animation

### Purpose

Assist setting changes should apply supportively and privately.

### Default Behavior

When assist settings change:

```text
Accessibility / Assist Controls updates local state immediately
Cipher Quest receives updated settings
game applies setting to current puzzle if safe
otherwise applies on next puzzle or next round
```

### Setting Effects

```text
Larger Tiles → increase tile size and tap area
Fewer Symbols → reduce symbol count / distractors
Show Hints → enable hint button
Extra Clue → allow one additional clue card
Slower Sequence → slow sequence reveal or timed clue cues
Simplified Cipher → reduce symbol variety or substitution steps
Reduced Motion → disable animated clue paths and ring spins
High Contrast → strengthen tile/slot/clue/path borders
Practice Without Timer → hide timer pressure
Visual Support → strengthen selected/success/retry/hint cues
Touch-Friendly Controls → increase tap targets and spacing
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
Bad Decoder
Bad Logic
Slow Learner
Remedial Mode
Assist penalty
lower XP warning
```

Assist settings update locally and never shame the student.

---

## 23. Reduced Motion Rules

Reduced Motion is required.

When Reduced Motion is enabled, Cipher Quest should disable or simplify:

```text
animated clue paths
decoder-ring spinning
looping tile pulsing
large sparkles
symbol trails
animated glyph flickers
rapid sequence sweeps
large completion bursts
```

Replace with:

```text
static selected state
static clue glow
static success border
static retry border
static dotted path
simple fades
direct state changes
clear outlines
```

Reduced Motion should not make the game harder.

Recommended reduced-motion behavior:

```text
tile selection uses a static teal border
correct decode uses a static lime border
retry uses a static purple border
hint uses a static warm gold border
sequence progress updates directly
decoder ring alignment uses direct state change
summary appears with simple fade
```

---

## 24. High Contrast Rules

High Contrast should improve readability.

When High Contrast is enabled:

```text
increase cipher tile border contrast
increase decode slot border contrast
increase clue card border contrast
increase pattern path contrast
increase selected symbol contrast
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

## 25. Larger Tiles Rules

When Larger Tiles is enabled:

```text
increase tile size
increase tap/click hit area
increase tile spacing where possible
increase active tile halo
preserve puzzle readability
```

Recommended behavior:

```text
tileSize = baseTileSize * 1.2
tileHitArea = baseTileHitArea * 1.3
```

If current puzzle cannot safely resize mid-puzzle:

```text
apply next puzzle
or apply next round
```

Avoid:

```text
overlapping tiles
tiles covering clue cards
tiles extending off workspace
```

---

## 26. Fewer Symbols Rules

When Fewer Symbols is enabled:

```text
reduce symbol count
reduce distractors
use shorter sequences
use fewer decode slots
use simpler symbol families
```

If mid-puzzle change is unsafe:

```text
apply next puzzle
```

Avoid:

```text
reshuffling current puzzle unexpectedly
invalidating current student progress
```

Fewer Symbols is a support setting, not a lower-status mode.

---

## 27. Show Hints / Extra Clue Rules

When Show Hints is enabled:

```text
display hint access through shared assist or game-specific hint button
allow private clue reveal
show warm gold clue glow
```

When Extra Clue is enabled:

```text
allow one additional clue card
or strengthen the current clue reveal
or show simplified symbol relationship
```

Avoid:

```text
public assist labels
penalty warnings
lower-score warnings
```

Hints and clues should feel normal and supportive.

---

## 28. Slower Sequence Rules

When Slower Sequence is enabled:

```text
increase sequence reveal duration
slow clue path movement
extend step preview
reduce time pressure
```

Recommended behavior:

```text
sequenceRevealMs = baseSequenceRevealMs * 1.4
```

If no sequence animation exists, this setting can safely stub or apply to clue duration.

---

## 29. Simplified Cipher Rules

When Simplified Cipher is enabled:

```text
reduce substitution steps
reduce symbol variety
reduce distractors
use simpler clue relationships
prefer shape-family and direct matching puzzles
```

If current puzzle cannot be safely simplified:

```text
apply next puzzle
```

Avoid:

```text
Easy Mode label
Weak Mode label
Bad Logic label
XP penalty cue
```

---

## 30. Visual Support Rules

When Visual Support is enabled:

```text
strengthen selected tile cues
strengthen active decode slot cues
strengthen clue card cues
strengthen success/retry/hint states
reduce decorative clutter
increase instruction clarity
```

Visual Support should make puzzle state clearer without making the experience feel remedial.

---

## 31. Touch-Friendly Controls Rules

When Touch-Friendly Controls is enabled:

```text
increase tile hit areas
increase slot hit areas
increase button sizes
increase spacing
avoid tiny glyphs
avoid cramped decode slots
```

Recommended behavior:

```text
minTapTarget = 44px or project standard
touchTargetGap = baseGap * 1.15
```

Avoid requiring precise tiny taps, especially for K–2.

---

## 32. Round End / Summary Transition

### Purpose

Round end should transition from puzzle gameplay to shared summary clearly.

### Default Behavior

At round end:

```text
stop puzzle input
stop timers
calculate stats
build SkillGameRoundResult
show XP / Round Summary System
attempt Supabase save
```

### Visual Treatment

Use:

```text
workspace settles
final puzzle remains visible briefly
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
treasure reveal
```

---

## 33. Supabase Save / Fail-Soft Animation

Supabase save status is shown through shared systems.

Cipher Quest should not create a separate raw error display.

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

When exiting Cipher Quest:

```text
stop puzzle input
stop timers
clear selected symbol
clear selected slot
clear active hint timer
clear active sequence timer
clear active puzzle state
clear temporary decode state
clear temporary validation state
preserve saved preferences
preserve saved progress
navigate to Gaming Hub
```

Use normal route transition from Shared Game Shell.

Do not animate:

```text
failure
lost progress
system error
danger screen
dark dungeon exit
```

---

## 35. Sound Relationship

Cipher Quest animation should not depend on sound.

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
/assets/skills/cipher-quest/sound-notes.md
```

---

## 36. Performance Rules

Cipher Quest animation should be lightweight and reliable.

Prioritize:

```text
clear tile state updates
stable decode slot updates
accurate validation timing
safe hint timers
safe sequence timers
safe pause/resume behavior
accessibility settings
minimal rerenders
```

Avoid:

```text
heavy particle systems
continuous full-screen magical effects
expensive per-frame layout recalculation
complex physics
blocking animations before validation
excessive animated glyph trails
large decoder-ring animations for MVP
```

Recommended implementation approaches:

```text
state-driven tile visual states
CSS transitions for glows and tile states
reduced-motion class branch
high-contrast CSS classes
memoized puzzle definitions
single active hint timer
single active sequence timer
cleanup timers on unmount
shared pause state observer
```

---

## 37. Suggested Animation Config Types

Codex may use or adapt these types.

```ts
type CipherQuestAnimationConfig = {
  reducedMotion: boolean;
  highContrast: boolean;
  largerTiles: boolean;
  fewerSymbols: boolean;
  showHints: boolean;
  extraClue: boolean;
  slowerSequence: boolean;
  simplifiedCipher: boolean;
  practiceWithoutTimer: boolean;
  visualSupport: boolean;
  touchFriendlyControls: boolean;

  enableTileLift: boolean;
  enableTileGlow: boolean;
  enableCluePulse: boolean;
  enablePathAnimation: boolean;
  enableSuccessSparkles: boolean;
  enableRetryShimmer: boolean;
  enableDecoderRingMotion: boolean;
  enableSummaryTransition: boolean;

  puzzleRevealMs: number;
  tileSelectMs: number;
  slotFillMs: number;
  successFeedbackMs: number;
  retryFeedbackMs: number;
  hintRevealMs: number;
  sequenceRevealMs: number;
  decoderRingMs: number;
  pauseTransitionMs: number;
  roundEndTransitionMs: number;
};
```

Recommended default:

```ts
const cipherQuestAnimationDefaults: CipherQuestAnimationConfig = {
  reducedMotion: false,
  highContrast: false,
  largerTiles: false,
  fewerSymbols: false,
  showHints: true,
  extraClue: false,
  slowerSequence: false,
  simplifiedCipher: false,
  practiceWithoutTimer: false,
  visualSupport: false,
  touchFriendlyControls: false,

  enableTileLift: true,
  enableTileGlow: true,
  enableCluePulse: true,
  enablePathAnimation: true,
  enableSuccessSparkles: true,
  enableRetryShimmer: true,
  enableDecoderRingMotion: true,
  enableSummaryTransition: true,

  puzzleRevealMs: 500,
  tileSelectMs: 180,
  slotFillMs: 250,
  successFeedbackMs: 500,
  retryFeedbackMs: 550,
  hintRevealMs: 1500,
  sequenceRevealMs: 1000,
  decoderRingMs: 500,
  pauseTransitionMs: 200,
  roundEndTransitionMs: 650
};
```

Reduced-motion default:

```ts
const cipherQuestReducedMotionConfig: CipherQuestAnimationConfig = {
  reducedMotion: true,
  highContrast: false,
  largerTiles: false,
  fewerSymbols: false,
  showHints: true,
  extraClue: false,
  slowerSequence: false,
  simplifiedCipher: false,
  practiceWithoutTimer: false,
  visualSupport: false,
  touchFriendlyControls: false,

  enableTileLift: false,
  enableTileGlow: true,
  enableCluePulse: false,
  enablePathAnimation: false,
  enableSuccessSparkles: false,
  enableRetryShimmer: false,
  enableDecoderRingMotion: false,
  enableSummaryTransition: false,

  puzzleRevealMs: 120,
  tileSelectMs: 100,
  slotFillMs: 100,
  successFeedbackMs: 150,
  retryFeedbackMs: 150,
  hintRevealMs: 1500,
  sequenceRevealMs: 1500,
  decoderRingMs: 120,
  pauseTransitionMs: 120,
  roundEndTransitionMs: 180
};
```

---

## 38. Suggested Gameplay Animation Types

```ts
type CipherQuestPuzzleType =
  | "same_symbol_match"
  | "symbol_family_match"
  | "symbol_to_clue_match"
  | "symbol_to_slot_match"
  | "simple_decode_word"
  | "short_substitution_puzzle"
  | "sequence_pattern"
  | "classification_cipher"
  | "vocabulary_decode"
  | "logic_path_decode"
  | "decoder_ring_alignment"
  | "multi_clue_decode";

type CipherQuestValidationState =
  | "idle"
  | "selected"
  | "validating"
  | "correct"
  | "retry"
  | "complete";

type CipherQuestPuzzleState = {
  id: string;
  type: CipherQuestPuzzleType;
  validationState: CipherQuestValidationState;
  selectedSymbolId?: string | null;
  selectedSlotId?: string | null;
  activeClueId?: string | null;
  isHintActive: boolean;
  progress: number;
  accuracy: number;
};

type CipherQuestWorkspaceState = {
  activePuzzle?: CipherQuestPuzzleState;
  isValidatingDecode: boolean;
  isPaused: boolean;
  tileVisualStates: Record<string, CipherQuestTileVisualState>;
  slotVisualStates: Record<string, CipherQuestSlotVisualState>;
  clueVisualStates: Record<string, CipherQuestClueVisualState>;
};
```

---

## 39. Testing Checklist

### Ready / Start

* [ ] Start state appears calmly.
* [ ] Magical decoder archive aesthetic is preserved.
* [ ] Start Quest button works.
* [ ] Larger Tiles / Fewer Symbols / Show Hints toggles are clear if shown.
* [ ] No fixed cipher alphabet appears.
* [ ] No readable secret message appears.
* [ ] No Keyboard Coach appears.

### Puzzle Setup

* [ ] Grade-based puzzle set is selected.
* [ ] Puzzle type is determined.
* [ ] Cipher puzzle is built.
* [ ] Symbol tiles render dynamically.
* [ ] Decode slots render dynamically.
* [ ] Clue cards render dynamically.
* [ ] Pattern paths render dynamically.
* [ ] Assist modifiers apply safely.
* [ ] Puzzle input enables only after puzzle is ready.

### Symbol / Decode Interaction

* [ ] Selecting a symbol highlights it.
* [ ] Available decode slots highlight clearly.
* [ ] Selection alone does not trigger failure.
* [ ] Slot fill animation is clear.
* [ ] Correct match shows lime success.
* [ ] Incorrect match shows gentle retry.
* [ ] No XP is deducted for retries.
* [ ] Puzzle remains recoverable after incorrect attempts.

### Sequence / Clue / Decoder

* [ ] Sequence steps highlight clearly.
* [ ] Slower Sequence applies when enabled.
* [ ] Clue cards reveal clearly.
* [ ] Hints are private and supportive.
* [ ] Decoder ring contains no readable letters or fixed alphabet.
* [ ] Decoder alignment feedback is gentle.

### Assist Settings

* [ ] Larger Tiles increases tile size or applies next puzzle.
* [ ] Fewer Symbols reduces distractors or applies next puzzle.
* [ ] Show Hints enables hints.
* [ ] Extra Clue provides additional support.
* [ ] Slower Sequence slows sequence reveal if applicable.
* [ ] Simplified Cipher reduces complexity where safe.
* [ ] Reduced Motion disables decorative motion.
* [ ] High Contrast improves outlines and state clarity.
* [ ] Practice Without Timer removes timer pressure.
* [ ] Visual Support strengthens cues.
* [ ] Touch-Friendly Controls increases targets.
* [ ] Assist settings do not shame the student.

### Reduced Motion

* [ ] Tile lift is disabled.
* [ ] Clue pulsing is disabled.
* [ ] Animated paths are disabled.
* [ ] Decoder-ring spinning is disabled.
* [ ] Large sparkles are disabled.
* [ ] Puzzle states remain clear.
* [ ] Gameplay remains playable.

### High Contrast

* [ ] Cipher tiles are clearly visible.
* [ ] Decode slots are clearly visible.
* [ ] Clue cards are clearly visible.
* [ ] Pattern paths are clearly visible.
* [ ] Selected symbol is clearly visible.
* [ ] Feedback is not color-only.

### Pause / Resume

* [ ] Pause freezes puzzle input.
* [ ] Pause freezes clue timers.
* [ ] Pause freezes hint timers.
* [ ] Pause freezes sequence timers.
* [ ] Pause freezes decoder-ring motion.
* [ ] Resume restores current puzzle state.
* [ ] Restart resets the round.
* [ ] Exit cleans up and returns to Gaming Hub.

### Round Summary / Save

* [ ] End round shows shared XP / Round Summary.
* [ ] Cipher Quest stats appear correctly.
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
* [ ] No readable cipher alphabet.
* [ ] No readable secret message.
* [ ] No readable code string.
* [ ] No fixed puzzle answer.
* [ ] No fixed cipher wheel with letters.
* [ ] No hacker screens.
* [ ] No spy surveillance.
* [ ] No crime board.
* [ ] No police evidence board.
* [ ] No scary locked dungeon.
* [ ] No ominous cave.
* [ ] No weapons/enemies/combat UI.
* [ ] No coins/gems/cash.
* [ ] No wallet/store/shop.
* [ ] No loot chest.
* [ ] No treasure pile.
* [ ] No public leaderboard/ranking.
* [ ] No chat.
* [ ] No harsh red failure UI.
* [ ] No Game Over screen.
* [ ] No XP deduction for retries.
* [ ] No shame-based feedback.
* [ ] No dark/scary mood.

---

## 40. Acceptance Criteria

Cipher Quest animation is acceptable when:

```text
selected symbol state is clear
active decode slot state is clear
clue relationship is clear
correct decode feedback is supportive
gentle retry feedback is recoverable and fail-soft
hints and clue reveals are private and supportive
sequence progress is understandable
decoder-ring alignment avoids readable alphabets
pause freezes gameplay correctly
assist settings apply safely
reduced motion is respected
high contrast improves readability
round summary uses shared system
save failure is fail-soft
shared systems are not duplicated
Keyboard Coach is not shown
keyboard panel is not shown
fixed readable ciphers are avoided
hacker/spy/crime/scary visuals are avoided
guardrails are preserved
```

---

## 41. Final Direction

Cipher Quest animation should feel like:

```text
a magical puzzle-library decoding experience where students calmly select symbols, follow clues, solve patterns, and build reasoning confidence.
```

It should not feel like:

```text
a hacker terminal, spy-surveillance mission, crime board, scary dungeon puzzle, casino reward system, public competition, or shame-based logic test.
```

Use motion to support selected-state clarity, clue reasoning, decode validation, gentle recovery, accessibility, and reusable product consistency.


