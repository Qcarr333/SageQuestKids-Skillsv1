````markdown
# Cipher Quest Asset Manifest

**Game:** Cipher Quest  
**Module:** Sage Quest Kids – Skills  
**Asset Folder:** `/assets/skills/cipher-quest/`  
**Purpose:** Define the Cipher Quest visual/reference assets used to guide Codex planning, implementation, gameplay refinement, UI behavior, animation, sound, shared-system integration, accessibility, and guardrails.

---

## 1. Asset Strategy

Cipher Quest is a **K–5 educational puzzle, pattern-recognition, and decoding game**.

Students practice:

- symbol matching
- simple cipher decoding
- letter-pattern reasoning
- clue solving
- sequencing
- vocabulary decoding
- classification
- logic-based problem solving
- reading focus
- pattern recognition
- calm persistence

The assets in this folder support:

- magical decoder archive environment design
- parchment-based puzzle workspace design
- cipher tile states
- abstract symbol / glyph tokens
- decode slots
- answer tokens
- clue cards
- pattern paths
- sequence connectors
- decoder-ring puzzle pieces
- correct decode feedback
- gentle retry feedback
- hint / clue reveal feedback
- UI state planning
- interaction/state-machine planning
- animation planning
- sound planning
- Codex implementation/refinement
- accessibility behavior reference
- guardrail reference

These assets should be used as:

- visual direction
- gameplay reference
- UI state reference
- interaction/state reference
- implementation planning support
- accessibility behavior reference
- guardrail reference

They should **not** be interpreted as requiring exact pixel-perfect recreation unless explicitly stated.

Codex should prioritize:

1. existing codebase structure
2. existing Shared Game Shell behavior
3. existing Accessibility / Assist Controls behavior
4. existing XP / Round Summary System behavior
5. existing Supabase Progress Layer behavior
6. Cipher Quest written specs/prompts
7. asset manifest
8. UI state sheet
9. interaction-state diagram
10. background image
11. sprite sheet
12. animation notes
13. sound notes
14. reference assets

---

## 2. Folder Structure

Expected Cipher Quest asset folder:

```text
/assets/skills/cipher-quest/
  background.png
  sprite-sheet.png
  ui-state-sheet.png
  interaction-state-diagram.png
  asset-manifest.md
  animation-notes.md
  sound-notes.md
  /reference/
````

Recommended optional future files:

```text
/assets/skills/cipher-quest/reference/README.md
/assets/skills/cipher-quest/reference/background-draft.png
/assets/skills/cipher-quest/reference/sprite-sheet-draft.png
/assets/skills/cipher-quest/reference/ui-state-sheet-draft.png
/assets/skills/cipher-quest/reference/interaction-state-diagram-draft.png
/assets/skills/cipher-quest/reference/cipher-tile-reference.png
/assets/skills/cipher-quest/reference/glyph-token-reference.png
/assets/skills/cipher-quest/reference/decode-slot-reference.png
/assets/skills/cipher-quest/reference/clue-card-reference.png
/assets/skills/cipher-quest/reference/pattern-path-reference.png
/assets/skills/cipher-quest/reference/decoder-ring-reference.png
/assets/skills/cipher-quest/reference/success-feedback-reference.png
/assets/skills/cipher-quest/reference/retry-feedback-reference.png
/assets/skills/cipher-quest/reference/hint-reveal-reference.png
/assets/skills/cipher-quest/reference/assist-settings-reference.png
/assets/skills/cipher-quest/reference/round-summary-reference.png
```

---

## 3. Asset Inventory

| Asset                           | Status      | Purpose                                                                                                                                                                               |
| ------------------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `background.png`                | Required    | Magical decoder archive / puzzle-library background with readable parchment center                                                                                                    |
| `sprite-sheet.png`              | Required    | Transparent gameplay asset sheet for cipher tiles, glyph tokens, decode slots, clue cards, pattern paths, decoder pieces, feedback effects, progress icons, and accessibility helpers |
| `ui-state-sheet.png`            | Required    | Visual reference for Cipher Quest screen states                                                                                                                                       |
| `interaction-state-diagram.png` | Required    | Gameplay lifecycle/state-machine diagram                                                                                                                                              |
| `asset-manifest.md`             | Required    | Explains asset purpose, usage, folder rules, and constraints                                                                                                                          |
| `animation-notes.md`            | Required    | Defines tile, clue, decode, sequence, success, retry, hint, reduced-motion, and assist animation behavior                                                                             |
| `sound-notes.md`                | Required    | Defines safe audio hooks, success/retry/hint sounds, and mute behavior                                                                                                                |
| `/reference/README.md`          | Recommended | Explains drafts, alternate designs, and supporting references                                                                                                                         |

---

## 4. Related Documentation

The following files should stay in `/docs/skills-games/` and should not be moved into `/assets`.

```text
/docs/skills-games/initial-build-prompts/Cipher-Quest.md
/docs/skills-games/markdown-spec/cipher-quest-markdown-spec.md
/docs/skills-games/markdown-spec/cipher-quest-visual-markdown-spec.png
/docs/skills-games/refinement-prompts/cipher-quest-refinement-prompt.md
/docs/skills-games/visual-one-pagers/cipher-quest-one-pager.md
/docs/skills-games/visual-one-pagers/cipher-quest-visual-one-pager.png
```

Related shared-system documentation:

```text
/docs/skills-games/shared-systems/shared-game-shell-spec.md
/docs/skills-games/shared-systems/accessibility-assist-controls-spec.md
/docs/skills-games/shared-systems/xp-round-summary-system-spec.md
/docs/skills-games/shared-systems/supabase-progress-layer-spec.md
```

The `/assets/skills/cipher-quest/` folder should contain implementation-support assets, not general product documentation.

---

## 5. `background.png`

### File Path

```text
/assets/skills/cipher-quest/background.png
```

### Purpose

The background establishes the Cipher Quest environment, color palette, gameplay zones, and readability expectations.

### Visual Direction

Cipher Quest should feel like:

```text
a magical decoder archive
a cozy puzzle-library quest
a warm parchment decoding workspace
a safe mystery puzzle room
a K–5 friendly logic and clue-solving environment
```

### Required Background Qualities

The background should include:

```text
warm parchment center
soft cream readable workspace
slightly darker twilight edges
teal cipher glow
warm gold clue accents
soft lavender and purple shadows
abstract symbol tiles near edges
gentle constellation-like puzzle lines
small clue journal shapes with no readable writing
simple decoder-ring silhouette with no readable letters
floating friendly glyph particles
warm desk-lamp glow
soft bookshelf or archive shapes
```

### Background Should Avoid

```text
coins
gems
cash
wallet/store/shop signs
loot chest
treasure pile
public leaderboard
ranking
chat bubbles
combat UI
weapons
enemies
surveillance cameras
hacker screens
crime board
police evidence board
scary locked dungeon
ominous cave
harsh red failure visuals
readable secret messages
readable cipher alphabet
readable code strings
fixed alphabet cipher
fixed cipher wheel with readable letters
fixed puzzle solution
baked-in UI
title text
readable labels
characters blocking the main gameplay area
```

### Gameplay Zones

Recommended layout zones:

```text
Top 15–20%:
soft open area for Shared Game Shell top bar

Middle 60%:
main puzzle workspace for dynamic cipher tiles, glyph tokens, clue cards, decode slots, pattern paths, answer tokens, and decoder-ring pieces

Bottom 20–25%:
calm instruction / hint / answer-slot zone, early-grade larger tile practice, progress strips
```

### Codex Usage

Codex should use the background as an environmental reference only.

Codex should render the dynamic puzzle workspace, symbol tiles, clue cards, decode slots, answer tokens, pattern paths, selected states, hint overlays, pause modal, summary UI, and save status dynamically.

---

## 6. `sprite-sheet.png`

### File Path

```text
/assets/skills/cipher-quest/sprite-sheet.png
```

### Purpose

The sprite sheet provides isolated Cipher Quest gameplay assets on a transparent background.

It should support:

* cipher / symbol tile states
* abstract symbol / glyph tokens
* decode slot / answer token assets
* clue card / puzzle prompt assets
* pattern path / connection pieces
* cipher wheel / decoder pieces
* feedback effect assets
* progress / game-specific icons
* assist / accessibility helper assets

### Asset Groups

#### Cipher / Symbol Tile States

```text
default cipher tile
active cipher tile
selected cipher tile
decoded / completed cipher tile
retry cipher tile
locked / upcoming cipher tile
hint-highlight cipher tile
large beginner cipher tile
small advanced cipher tile
high-contrast cipher tile
```

These should look like rounded parchment or stone puzzle tiles with clean slate outlines, soft teal active glow, lime completed glow, soft purple retry shimmer, and warm gold hint accents.

Do not bake readable letters, words, codes, or alphabet mappings into the assets.

#### Abstract Symbol / Glyph Tokens

```text
star glyph token
moon glyph token
leaf glyph token
spiral glyph token
diamond glyph token
wave glyph token
triangle glyph token
circle glyph token
spark glyph token
constellation glyph token
key-shape glyph token
pattern-mark glyph token
```

These should be friendly abstract puzzle symbols.

Avoid:

```text
scary runes
occult-heavy symbols
readable code
fixed alphabet cipher symbols
hacker symbols
surveillance symbols
crime-board symbols
```

#### Decode Slot / Answer Token Assets

```text
blank decode slot
active decode slot
filled decode slot
correct decode slot
retry decode slot
hinted decode slot
sequence answer slot
word-part answer slot
large beginner answer slot
high-contrast answer slot
```

These should be clean parchment slots or rounded answer chips for dynamically rendered answers.

Do not bake readable letters or words into the assets.

#### Clue Card / Puzzle Prompt Assets

```text
small clue card
active clue card
completed clue card
hint clue card
retry clue card
pattern clue card
symbol clue card
sequence clue card
vocabulary clue card
logic clue card
```

These should be small parchment clue containers with subtle magical edges and no readable text baked in.

Do not create full UI panels.

#### Pattern Path / Connection Pieces

```text
straight cipher path segment
curved cipher path segment
dotted clue path
branching pattern connector
sequence connector
symbol-to-slot connector
decode trail segment
active path segment
completed path segment
retry path segment
```

Use:

```text
teal active glow
lime completed glow
warm gold dotted clue paths
soft purple retry path styling
constellation-like puzzle lines
```

These should support symbol matching, sequence solving, and decoding progression.

#### Cipher Wheel / Decoder Pieces

```text
blank decoder ring
active decoder ring
completed decoder ring
partial decoder arc
rotating clue ring
inner ring piece
outer ring piece
alignment marker
safe lock marker
decode dial marker
```

These should look magical and puzzle-like.

Avoid:

```text
readable letters
readable numbers
fixed alphabet cipher mappings
spy locks
crime-safe styling
hacker imagery
surveillance imagery
```

#### Feedback Effect Assets

```text
correct decode sparkle
symbol match glow
sequence complete burst
soft retry shimmer
gentle clue pulse
hint reveal glow
pattern unlock glow
tiny success ring
calm focus pulse
decoded path sparkle
```

Use:

```text
lime for success
teal or sky blue for active/focus
warm gold for clue and hint
soft purple for retry
warm orange only for sync-later/fail-soft states
```

Avoid:

```text
harsh red failure effects
alarm effects
explosions
casino-like bursts
combat effects
scary magical smoke
```

#### Progress / Game-Specific Icons

```text
cipher icon
decode icon
symbol match icon
clue icon
pattern icon
sequence icon
logic path icon
vocabulary decode icon
accuracy icon
focus icon
hint icon
completed puzzle icon
practice star
level progress star
play again icon
return icon
```

These should use educational progress styling, not game-currency styling.

#### Assist / Accessibility Helper Assets

```text
larger tiles icon
fewer symbols icon
show hints icon
extra clue icon
slower sequence icon
reduced motion icon
high contrast icon
simplified cipher icon
visual support icon
sound icon
touch-friendly icon
```

### Sprite Sheet Constraints

```text
transparent background
square 1:1
no labels
no title text
no logos
no full UI panels
no shell top bar
no keyboard panel
no assist panel
no round summary panel
no baked-in readable words
no readable codes
no readable secret messages
no baked-in alphabet cipher
no fixed cipher wheel with readable letters
no fixed puzzle solution
no coins/gems/cash
no wallet/store/shop
no loot chest
no treasure pile
no public leaderboard/ranking
no chat
no combat items
no weapons
no enemies
no surveillance cameras
no hacker screens
no crime board
no police evidence board
no scary dungeon locks
no ominous cave visuals
no harsh red failure visuals
no scary symbols
no occult-heavy symbols
```

### Codex Usage

Codex may use the sprite sheet as a visual reference for:

```text
CipherQuestTile
CipherQuestGlyphToken
CipherQuestDecodeSlot
CipherQuestAnswerToken
CipherQuestClueCard
CipherQuestPatternConnector
CipherQuestDecoderRing
CipherQuestFeedbackEffect
CipherQuestProgressIcon
CipherQuestAssistIcon
```

Codex should not slice or depend on the exact sheet unless the project implements a formal sprite atlas.

---

## 7. `ui-state-sheet.png`

### File Path

```text
/assets/skills/cipher-quest/ui-state-sheet.png
```

### Purpose

The UI state sheet shows Cipher Quest screen states for Codex planning and implementation support.

It explains how puzzle gameplay, shared systems, assist controls, pause, summary, and save behavior should appear together.

### Expected Panels

```text
Start / Ready State
Active Cipher Puzzle State
Symbol Selected State
Correct Decode / Symbol Match State
Gentle Retry State
Hint / Clue Reveal State
Pause State
Assist Settings State
Round Summary / Save State
```

### Core UI Rule

Cipher Quest should use shared systems and should not duplicate them.

Shared ownership:

```text
Shared Game Shell owns:
top bar
Back to Gaming
grade context display
XP / accuracy / decode streak placement
sound control
assist access
pause access
pause modal
summary placement

Accessibility / Assist Controls owns:
Larger Tiles
Fewer Symbols
Show Hints
Extra Clue
Slower Sequence
Simplified Cipher
Reduced Motion
High Contrast
Sound
Practice Without Timer
Visual Support
Touch-Friendly Controls

XP / Round Summary System owns:
Round Complete summary
XP Earned
Accuracy
Puzzles Solved
Symbols Matched
Clues Used
Best Decode Streak
Correct / Attempts
Level Progress
Game-Specific Stats
Play Again
Return to Gaming
Save Status

Supabase Progress Layer owns:
progress persistence
save status
sync-later fail-soft behavior

Cipher Quest owns:
dynamic puzzle workspace
cipher tile states
symbol / glyph tokens
decode slots
answer tokens
clue cards
pattern paths
sequence connectors
decoder-ring pieces
symbol selection logic
decode validation
hint / clue reveal
game-specific stats
```

### Important UI Constraints

```text
no Keyboard Coach
no keyboard panel
no duplicate top bars
no duplicate pause modals
no duplicate assist panels
no duplicate round summaries
no readable cipher alphabet
no readable secret message
no readable code string
no fixed puzzle answer
no fixed cipher wheel with letters
no hacker screens
no spy surveillance
no crime board
no police evidence board
no scary locked dungeon
no ominous cave
no weapons/enemies/combat UI
no coins/gems/cash
no wallet/store/shop
no loot chest
no treasure pile
no public leaderboard/ranking
no chat
no harsh red failure UI
no Game Over screen
no XP deduction for retries
no shame-based feedback
no dark/scary mood
```

### Codex Usage

Codex should use the UI state sheet to understand how Cipher Quest should look and behave across gameplay states while relying on shared components wherever possible.

---

## 8. `interaction-state-diagram.png`

### File Path

```text
/assets/skills/cipher-quest/interaction-state-diagram.png
```

### Purpose

The interaction-state diagram defines the gameplay lifecycle and state machine for Cipher Quest.

It explains:

* route entry/setup
* ready/start quest flow
* grade and assist puzzle rules
* active puzzle / input flow
* symbol match branch
* symbol pair / family match branch
* decode answer branch
* sequence branch
* clue classification branch
* decoder ring branch
* correct decode / success branch
* gentle retry branch
* hint / clue reveal flow
* pause/resume
* assist settings changes
* end round/save
* Supabase fail-soft behavior
* cleanup/route exit
* guardrails

### Key Flow Summary

#### Route Entry / Setup

```text
Enter Cipher Quest Route
→ Load Shared Game Shell
→ Load User / Student Profile
→ Load Saved Game Progress
→ Resolve Grade / Assignment Context
→ Load Assist Settings
→ Load Cipher Quest Dataset
→ Apply Grade-Based Defaults
→ Ready State
```

Important:

```text
Missing saved progress is normal.
Saved assist preferences override grade defaults.
No Keyboard Coach is required for this logic and decoding game.
Do not create hacker screens, spy surveillance, crime boards, fixed cipher alphabets, or readable secret messages.
```

#### Ready / Start Quest Flow

```text
Ready State
→ Student selects Start Quest
→ Initialize Round Goal
→ Reset Current Round Stats
→ Choose Grade-Based Puzzle Set
→ Determine Puzzle Type
→ Build Cipher Puzzle
→ Generate Symbol Tiles / Glyph Tokens
→ Generate Decode Slots / Answer Tokens
→ Generate Clue Cards
→ Generate Pattern Paths / Connectors
→ Apply Assist Modifiers
→ Render Active Cipher Puzzle
→ Enable Puzzle Input
→ Active Puzzle State
```

#### Grade + Assist Puzzle Rules

```text
Choose Grade-Based Puzzle Set
→ Apply Grade Difficulty
→ Apply Assist Modifiers
→ Build Cipher Puzzle
```

Grade notes:

```text
K–1:
large tiles, few symbols, same-symbol matching, shape-family matching, picture-like clue families, no timer pressure

2nd–3rd:
moderate tile count, symbol-to-clue matching, simple substitution patterns, short decode strings, vocabulary clue pairs, simple sequences

4th–5th:
clean mature UI, multi-step clues, symbol substitution logic, sequence decoding, vocabulary decoding, classification puzzles, stronger reasoning
```

Puzzle types:

```text
same_symbol_match
symbol_family_match
symbol_to_clue_match
symbol_to_slot_match
simple_decode_word
short_substitution_puzzle
sequence_pattern
classification_cipher
vocabulary_decode
logic_path_decode
decoder_ring_alignment
multi_clue_decode
```

Assist modifiers:

```text
Larger Tiles → increase tile size and tap area
Fewer Symbols → reduce symbol count / distractors
Show Hints → enable hint button and clue reveal
Extra Clue → allow one additional clue card or stronger hint
Slower Sequence → slow timed/revealed sequence cues if used
Simplified Cipher → reduce substitution steps or symbol variety
Reduced Motion → static state changes, no animated clue paths
High Contrast → stronger tile, slot, clue, and connector outlines
Practice Without Timer → remove timer pressure
Visual Support → strengthen selected/success/retry/hint cues
Touch-Friendly Controls → increase tap targets and spacing
Sound → mute/unmute Cipher Quest sound hooks
```

#### Active Puzzle / Input Flow

```text
Active Cipher Puzzle Rendered
→ Await Student Input
→ Student Selects Symbol Tile / Glyph Token / Decode Slot / Clue
→ Validate Input Availability
→ Determine Active Puzzle Type
```

Branches:

```text
symbol_to_slot_match → Symbol Match Branch
same_symbol_match / symbol_family_match → Symbol Pair Branch
simple_decode_word / short_substitution_puzzle → Decode Answer Branch
sequence_pattern → Sequence Branch
vocabulary_decode / classification_cipher → Clue Classification Branch
decoder_ring_alignment → Decoder Ring Branch
```

If input is invalid:

```text
Ignore Puzzle Input
→ Keep Current State
```

Invalid examples:

```text
round paused
puzzle complete
currently validating decode
input disabled
summary open
selected item already solved
symbol or slot locked
```

#### Symbol Match Branch

```text
Symbol-to-Slot Puzzle Active
→ Student Selects Symbol Tile
→ Highlight Selected Tile
→ Show Available Decode Slots
→ Student Selects Decode Slot
→ Validate Symbol / Slot Match
→ Correct Match?
```

If correct:

```text
symbols_matched + 1
correct_decodes + 1
total_correct + 1
current_decode_streak + 1
best_decode_streak updates
Place Symbol / Decoded Token into Slot
Show Lime Completed Glow
Show “Pattern solved!” / “Great decoding!”
Award XP / progress credit
Check Puzzle Complete
```

If incorrect:

```text
decode_attempts + 1
retry_attempts + 1
total_attempts + 1
Show Gentle Retry Branch
No XP Loss
Keep Puzzle Active
Allow Retry
```

Important:

```text
Selection alone should not trigger failure.
```

#### Symbol Pair / Family Match Branch

```text
Symbol Pair Puzzle Active
→ Student Selects First Symbol
→ Highlight First Symbol
→ Student Selects Second Symbol
→ Validate Same Symbol / Shape Family / Pattern Family
→ Correct Pair?
```

If correct:

```text
symbols_matched + 2
correct_decodes + 1
total_correct + 1
decode streak updates
Mark Pair Complete
Show Symbol Match Glow
Advance Puzzle Progress
```

If incorrect:

```text
retry_attempts + 1
total_attempts + 1
Show Soft Purple Retry Shimmer
Keep Both Symbols Visible Briefly
Clear Selection
Allow Retry
```

#### Decode Answer Branch

```text
Decode Puzzle Active
→ Student Selects Symbol / Clue / Answer Token
→ Fills Decode Slot
→ Decode Slots Complete?
```

If not complete:

```text
Continue Answer Building
→ Keep Active Puzzle State
```

If complete:

```text
Validate Decoded Answer / Pattern
→ Correct Answer?
```

If correct:

```text
puzzles_solved + 1
correct_decodes + 1
total_correct + 1
current_decode_streak + 1
Show Decoded Path Sparkle
Show “Decoded!”
Award XP / progress credit
Advance to Next Puzzle or Round Complete Check
```

If incorrect:

```text
decode_attempts + 1
retry_attempts + 1
total_attempts + 1
Show Gentle Retry Branch
No XP Loss
Keep Slots Editable
Allow Retry
```

Important:

```text
Runtime answers should be dynamic and grade-controlled.
Do not bake in readable secret messages or fixed answers.
```

#### Sequence Branch

```text
Sequence Puzzle Active
→ Show Symbol Sequence / Pattern Path
→ Student Selects Next Symbol or Slot
→ Validate Next Step
→ Correct Next Step?
```

If correct:

```text
sequence_progress + 1
symbols_matched + 1
Update Completed Path Segment
Show Lime Sequence Progress
More Steps Remaining?
```

If steps remain:

```text
Continue Sequence
```

If sequence complete:

```text
puzzles_solved + 1
correct_decodes + 1
current_decode_streak + 1
Show Sequence Complete Burst
Award XP / progress credit
Advance
```

If incorrect:

```text
retry_attempts + 1
Show Soft Purple Retry Path
Keep Sequence Visible
No XP Loss
Allow Retry
```

#### Clue Classification Branch

```text
Clue / Classification Puzzle Active
→ Show Clue Card
→ Show Symbol or Answer Options
→ Student Selects Matching Option
→ Validate Classification / Vocabulary Relationship
→ Correct?
```

If correct:

```text
correct_decodes + 1
vocabulary_decode_accuracy updates
Mark Clue Complete
Show Warm Gold to Lime Transition
Award XP / progress credit
```

If incorrect:

```text
retry_attempts + 1
Show Gentle Clue Retry
No XP Loss
Keep Clue Visible
Allow Retry
```

#### Decoder Ring Branch

```text
Decoder Ring Puzzle Active
→ Show Blank Non-Readable Decoder Ring
→ Student Rotates / Aligns Ring Piece
→ Validate Alignment Marker
→ Correct Alignment?
```

If correct:

```text
decoder_alignment_complete = true
Show Pattern Unlock Glow
Reveal Next Dynamic Clue / Slot
Award XP / progress credit
```

If incorrect:

```text
Show Gentle Alignment Cue
No XP Loss
Allow Retry
```

Important:

```text
Decoder rings must not show readable letters, readable numbers, fixed alphabets, spy locks, crime-safe styling, or hacker imagery.
```

#### Correct Decode / Success Branch

```text
Correct Match / Decode / Sequence Step
→ Update Stats
→ Show Lime Success Glow
→ Show Symbol Match Sparkle
→ Update Puzzle Progress
→ Award XP / Progress Credit
→ Puzzle Complete?
```

If puzzle not complete:

```text
Return to Active Puzzle State
```

If puzzle complete:

```text
puzzles_solved + 1
Show Puzzle Complete Feedback
→ More Puzzles Remaining?
```

If more puzzles remain:

```text
Show “Next puzzle loading...”
→ Build Next Puzzle
→ Render Active Puzzle
```

If no puzzles remain:

```text
Round Complete
```

Important:

```text
Correct decoding is learning progress, not currency or competition.
```

#### Gentle Retry Branch

```text
Incorrect Match / Decode / Sequence Step
→ retry_attempts + 1
→ total_attempts + 1
→ Show Soft Purple Retry Shimmer
→ Keep Puzzle / Clue Visible
→ Show Supportive Message
→ No XP Deduction
→ Clear Invalid Selection if Needed
→ Return to Active Puzzle State
```

Supportive copy:

```text
Not yet — check the clue again.
Try another pattern.
Look for the shape family.
Keep going.
```

Important:

```text
Incorrect decode behavior is recoverable and fail-soft.
```

#### Hint / Clue Reveal Flow

```text
Student Selects Hint / Show Clue
→ Is Hint Available?
```

If yes:

```text
hints_used + 1
clues_used + 1
is_hint_active = true
→ Highlight Related Symbol / Slot / Pattern Path
→ Show Warm Gold Clue Card Glow
→ Show Dotted Clue Path
→ Optional Simplified Symbol Group
→ Show “Here’s a clue.”
→ Start Hint Timer
→ Hint Fades or Stays if Setting Enabled
→ Continue Active Puzzle
```

Hint types:

```text
highlight_related_symbol
highlight_decode_slot
show_shape_family
show_pattern_family
reveal_next_sequence_step
simplify_symbol_group
show_vocabulary_clue
reduce_visual_clutter
```

#### End Round / Save

```text
All Puzzles Complete OR Round Goal Complete
→ Stop Puzzle Input
→ Stop Timers
→ Calculate XP Earned
→ Calculate Overall Accuracy
→ Calculate Pattern Accuracy
→ Calculate Vocabulary Decode Accuracy
→ Calculate Best Decode Streak
→ Calculate Average Solve Time
→ Build Cipher Quest game_specific_stats
→ Build SkillGameRoundResult
→ Show XP / Round Summary System
→ Attempt Supabase Save
```

#### Supabase Fail-Soft Save

```text
SkillGameRoundResult Built
→ Supabase Progress Layer Saves Round Result
→ Save Success?

If yes:
→ status = saved
→ Shared Summary Shows “Progress saved.”

If no:
→ status = sync_later / error_soft
→ Preserve Round Summary
→ Show “Progress will sync when available.”
→ Keep Play Again Available
→ Keep Return to Gaming Available
→ Do Not Show Raw Backend Error
```

### Codex Usage

Codex should use the interaction-state diagram as the primary visual state-machine reference for Cipher Quest gameplay logic.

---

## 9. Cipher Quest Data / Stats Expectations

Cipher Quest should track round stats that can be passed into the shared XP / Round Summary System and Supabase Progress Layer.

Recommended round stats:

```ts
type CipherQuestRoundStats = {
  puzzles_solved: number;
  symbols_matched: number;
  decode_attempts: number;
  correct_decodes: number;
  retry_attempts: number;
  hints_used: number;
  clues_used: number;
  current_decode_streak: number;
  best_decode_streak: number;
  average_solve_time?: number;
  pattern_accuracy?: number;
  vocabulary_decode_accuracy?: number;
  sequence_accuracy?: number;
  classification_accuracy?: number;
  decoder_ring_successes?: number;
  puzzle_types_completed?: string[];
  mastered_puzzle_types?: string[];
  assist_settings_used?: boolean;
  grade_level?: string;
};
```

Recommended round result shape:

```ts
type CipherQuestRoundResult = {
  game_key: "cipher_quest";
  grade_level?: string;
  xp_earned: number;
  accuracy?: number;
  total_correct: number;
  total_attempts: number;
  best_streak: number;
  game_specific_stats: CipherQuestRoundStats;
};
```

---

## 10. Shared System Integration

### Shared Game Shell

Cipher Quest should use Shared Game Shell for:

```text
route wrapper
top bar
Back to Gaming
grade context
XP display
accuracy display
decode streak display
sound control
assist access
pause control
summary placement
save-status placement if provided by shell
```

Do not create a separate top bar inside Cipher Quest if the shared shell already provides it.

### Keyboard Coach

Cipher Quest should **not** use Keyboard Coach.

Important:

```text
This is a logic and decoding game.
Do not show Keyboard Coach.
Do not show a keyboard panel.
Do not create keyboard guidance for this game.
```

### Accessibility / Assist Controls

Cipher Quest should consume:

```text
soundEnabled
reducedMotion
highContrast
largerTiles
fewerSymbols
showHints
extraClue
slowerSequence
simplifiedCipher
practiceWithoutTimer
visualSupport
touchFriendlyControls
```

Setting effects:

```text
Larger Tiles → increase tile size and tap area
Fewer Symbols → reduce symbol count / distractors
Show Hints → enable hint button and clue reveal
Extra Clue → allow one additional clue card or stronger hint
Slower Sequence → slow timed/revealed sequence cues if used
Simplified Cipher → reduce substitution steps or symbol variety
Reduced Motion → static state changes, no animated clue paths or ring spins
High Contrast → stronger tile, slot, clue, and connector outlines
Practice Without Timer → remove timer pressure
Visual Support → strengthen selected/success/retry/hint cues
Touch-Friendly Controls → increase tap targets and spacing
Sound → mute/unmute Cipher Quest sound hooks
```

Assist use should never shame the student.

### XP / Round Summary System

Cipher Quest should use the shared XP / Round Summary System for:

```text
Round Complete
XP Earned
Accuracy
Puzzles Solved
Symbols Matched
Clues Used
Best Decode Streak
Correct / Attempts
Level Progress
Game-Specific Stats
Play Again
Return to Gaming
Save Status
```

Game-specific summary stats may include:

```text
Decode Attempts
Correct Decodes
Retry Attempts
Hints Used
Average Solve Time
Pattern Accuracy
Vocabulary Decode Accuracy
Sequence Accuracy
Classification Accuracy
Decoder Ring Successes
Assist Used
```

### Supabase Progress Layer

Cipher Quest should use Supabase Progress Layer for:

```text
loading saved game progress
saving round result
merging XP/progress
saving game_specific_stats
returning save status
sync-later fail-soft behavior
```

Student-facing save messages:

```text
Progress saved.
Progress will sync when available.
```

Avoid:

```text
Save failed.
Database error.
Progress lost.
```

---

## 11. Accessibility Rules

Cipher Quest should support or safely stub:

```text
reduced motion
high contrast
larger tiles
fewer symbols
show hints
extra clue
slower sequence
simplified cipher
practice without timer
visual support
touch-friendly controls
sound on/off
clear focus states for menus
non-color-only states
```

Reduced motion should:

```text
disable animated clue paths
disable decoder-ring spinning
disable looping tile pulsing
disable large sparkles
disable repeated symbol trails
use static selected states
use static success borders
use static retry borders
use simple fades
use direct state changes
```

High contrast should:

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

---

## 12. Feedback Language Rules

Use supportive copy:

```text
Ready to crack the pattern?
Match the symbols, follow the clues, and decode the answer.
Match each symbol to its clue.
Choose the matching slot.
Look for the pattern clue.
Pattern solved!
Great decoding!
Decoded!
Not yet — check the clue again.
Try another pattern.
Look for the shape family.
Keep going.
Here’s a clue.
Look for symbols with the same shape family.
Next puzzle loading...
Round Complete!
Great work — you solved patterns with focus and logic!
Progress saved.
Progress will sync when available.
```

Avoid harsh/system-error language:

```text
Wrong
Failed
Bad decoder
Bad logic
You lost
Game Over
Hack failed
System error
Critical error
Save failed
Progress lost
Database error
```

Important:

```text
Incorrect decode behavior is recoverable and fail-soft.
Retries should not deduct XP.
Hints are private support tools.
Correct decoding is skill growth, not currency or competition.
```

---

## 13. Visual Consistency Rules

Cipher Quest UI and gameplay should use:

```text
warm parchment
soft cream
sky blue
teal cipher glow
mint green
lime success glow
soft lavender
gentle purple shadows
twilight navy edge accents
warm gold clue highlights
light slate typography and borders
soft white readable zones
subtle peach/coral accents
soft purple retry shimmer
warm orange sync-later/fail-soft status only
rounded tiles/cards/slots
soft shadows
magical decoder archive / puzzle-library quest feel
```

Avoid:

```text
dark/scary mood
hacker screens
spy surveillance
crime board
police evidence board
scary locked dungeon
ominous cave
coins/gems/cash
wallet/store/shop visuals
loot chest
treasure pile
public leaderboard/ranking
chat/social visuals
combat UI
weapons/enemies
harsh red failure states
Game Over screens
duplicate shared UI
Keyboard Coach
keyboard panel
readable cipher alphabet
readable secret message
readable code string
fixed puzzle answer
fixed cipher wheel with letters
```

---

## 14. Guardrails

Do not add:

```text
Keyboard Coach
keyboard panel
duplicate top bar
duplicate assist panel
duplicate round summary
new auth/profile/progress systems
readable cipher alphabet
readable secret message
readable code string
fixed puzzle answer
fixed cipher wheel with letters
hacker screens
spy surveillance
crime board
police evidence board
scary locked dungeon
ominous cave
weapons/enemies/combat UI
coins
gems
cash
wallet
store/shop
loot chest
treasure pile
public leaderboard
ranking
chat
harsh red failure UI
Game Over failure screen
XP deduction for retries
shame-based feedback
dark/scary mood
raw backend errors shown to students
```

---

## 15. Active Asset Summary

Current active Cipher Quest asset package:

```text
/assets/skills/cipher-quest/background.png
/assets/skills/cipher-quest/sprite-sheet.png
/assets/skills/cipher-quest/ui-state-sheet.png
/assets/skills/cipher-quest/interaction-state-diagram.png
/assets/skills/cipher-quest/asset-manifest.md
```

Recommended next Cipher Quest files:

```text
/assets/skills/cipher-quest/animation-notes.md
/assets/skills/cipher-quest/sound-notes.md
/assets/skills/cipher-quest/reference/README.md
```

---

## 16. `/reference/`

### Folder Path

```text
/assets/skills/cipher-quest/reference/
```

### Purpose

Stores supporting visual references, earlier drafts, alternate designs, screenshots, and future Cipher Quest layout experiments.

This folder is for **reference material only**.

Assets in this folder should not automatically be treated as active implementation assets.

### Suggested Contents

```text
background-draft.png
sprite-sheet-draft.png
ui-state-sheet-draft.png
interaction-state-diagram-draft.png
cipher-tile-reference.png
default-cipher-tile-reference.png
active-cipher-tile-reference.png
selected-cipher-tile-reference.png
decoded-tile-reference.png
retry-cipher-tile-reference.png
hint-highlight-tile-reference.png
glyph-token-reference.png
abstract-symbol-reference.png
decode-slot-reference.png
answer-token-reference.png
clue-card-reference.png
pattern-path-reference.png
sequence-connector-reference.png
decoder-ring-reference.png
decoder-alignment-reference.png
symbol-match-reference.png
correct-decode-reference.png
gentle-retry-reference.png
hint-reveal-reference.png
clue-glow-reference.png
assist-settings-reference.png
larger-tiles-reference.png
fewer-symbols-reference.png
show-hints-reference.png
extra-clue-reference.png
slower-sequence-reference.png
simplified-cipher-reference.png
round-summary-reference.png
save-status-reference.png
sync-later-reference.png
reduced-motion-reference.png
high-contrast-reference.png
touch-friendly-controls-reference.png
```

### Important

Reference assets should support future iteration without overriding:

```text
/assets/skills/cipher-quest/background.png
/assets/skills/cipher-quest/sprite-sheet.png
/assets/skills/cipher-quest/ui-state-sheet.png
/assets/skills/cipher-quest/interaction-state-diagram.png
/docs/skills-games/markdown-spec/cipher-quest-markdown-spec.md
/docs/skills-games/refinement-prompts/cipher-quest-refinement-prompt.md
```

---

## 17. Promotion Rule

If a reference asset becomes the chosen active asset, copy or rename it into the parent folder.

Example:

From:

```text
/assets/skills/cipher-quest/reference/ui-state-sheet-draft.png
```

Promote to:

```text
/assets/skills/cipher-quest/ui-state-sheet.png
```

Then update this manifest to reflect the active asset.

---

## 18. Final Implementation Note

The Cipher Quest asset package is designed to help Codex refine the existing Skills module with a clear, child-safe, accessible, reusable, magical decoder-archive puzzle game.

The final Cipher Quest implementation should:

```text
use Shared Game Shell
use Accessibility / Assist Controls
use XP / Round Summary System
use Supabase Progress Layer
not use Keyboard Coach
not show a keyboard panel
render puzzle workspace dynamically
render cipher tiles dynamically
render abstract glyph tokens dynamically
render decode slots dynamically
render clue cards dynamically
render pattern paths dynamically
render decoder-ring pieces dynamically
validate symbol selection inside Cipher Quest
validate clue logic
validate pattern reasoning
validate decode slot filling
validate answer correctness
track decode attempts
track correct decodes
track retry attempts
track symbols matched
track puzzles solved
track hints used
track clues used
track best decode streak
track average solve time where practical
show supportive gentle retry
treat incorrect decodes as recoverable
treat hints as private support
treat correct decoding as skill growth
avoid XP deduction for retries
support reduced motion
support high contrast
support larger tiles
support fewer symbols
support show hints
support extra clue
support slower sequence
support simplified cipher
support practice without timer
support visual support
support touch-friendly controls
save progress fail-soft
avoid duplicate shared UI
avoid readable cipher alphabets
avoid readable secret messages
avoid readable code strings
avoid fixed puzzle answers
avoid fixed cipher wheels with letters
avoid hacker screens
avoid spy surveillance
avoid crime boards
avoid scary dungeon visuals
avoid coins/gems/cash
avoid loot/store/shop language
avoid leaderboards/chat/ranking
avoid combat/weapon/enemy language
avoid shame-based feedback
```

```
```
