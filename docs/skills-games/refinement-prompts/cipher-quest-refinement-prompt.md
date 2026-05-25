````markdown
# Cipher Quest Refinement Prompt

**File:** `/docs/skills-games/refinement-prompts/cipher-quest-refinement-prompt.md`  
**Game:** Cipher Quest  
**Module:** Sage Quest Kids – Skills  
**Prompt Type:** Codex refinement prompt  
**Purpose:** Refine or complete the Cipher Quest game using the existing Sage Quest Kids codebase, shared systems, and prepared implementation-support assets.

---

## Codex Prompt

You are working inside the existing Sage Quest Kids application.

Goal:

Refine or complete the **Cipher Quest** Skills Module game.

Cipher Quest is a K–5 educational puzzle, pattern-recognition, typing, and decoding game where students solve friendly mystery puzzles by matching symbols, reading clues, decoding patterns, typing answers, sequencing logic, and uncovering educational knowledge.

The game helps students improve:

- pattern recognition
- logical reasoning
- reading comprehension
- vocabulary
- sequencing
- keyboard familiarity
- problem solving
- coding readiness
- clue interpretation
- symbol matching
- simple cipher decoding
- calm persistence

Cipher Quest should feel like:

```text
a modern educational mystery and decoding adventure
a magical puzzle-library quest
a friendly explorer archive
a safe clue-solving experience
a K–5 logic and vocabulary game
````

It should not feel like:

```text
a dark hacking simulator
a criminal investigation game
a spy surveillance mission
a scary locked-dungeon puzzle
an impossible cryptography challenge
a stressful escape-room countdown
a punishment-based logic test
```

Create a completely original, modern educational puzzle experience.

Do not copy existing puzzle games, cipher games, brands, art styles, copyrighted UIs, or famous puzzle mechanics.

---

## Important Architecture Rules

Do not rebuild the entire app.

Do not create a new authentication system.

Do not create a new profile system.

Do not create a new progress backend.

Do not create duplicate top bars, pause modals, assist panels, round summaries, save-status systems, or shared UI systems if existing shared versions are available.

Use existing shared systems wherever available:

```text
Shared Game Shell
Accessibility / Assist Controls
XP / Round Summary System
Supabase Progress Layer
Gaming Hub
grade selector
existing user profile
existing Supabase helpers
existing XP/progression helpers
existing achievement helper
existing styling/design system
existing shared game components
shared Keyboard Coach overlay, only for typed-answer modes
```

If Cipher Quest already exists in the repo, refine it instead of replacing it wholesale.

---

## Primary Route

Create, complete, or refine:

```text
/gaming/cipher-quest
```

The game should be reachable from the existing Gaming Hub.

---

## Gaming Hub Integration

Add or verify the Cipher Quest card in the Gaming Hub.

Game card:

```text
Title: Cipher Quest
Description: Decode hidden messages, solve educational mysteries, and uncover secret knowledge through logic and typing.
Skills: Logic, decoding, typing, vocabulary, reading comprehension
Recommended grades: K–5
```

Do not create a separate hub or route system.

---

## Primary Asset References

Use these implementation-support assets:

```text
/assets/skills/cipher-quest/background.png
/assets/skills/cipher-quest/sprite-sheet.png
/assets/skills/cipher-quest/ui-state-sheet.png
/assets/skills/cipher-quest/interaction-state-diagram.png
/assets/skills/cipher-quest/asset-manifest.md
/assets/skills/cipher-quest/animation-notes.md
/assets/skills/cipher-quest/sound-notes.md
/assets/skills/cipher-quest/reference/README.md
```

These assets are planning/reference materials. Do not force exact pixel-perfect recreation unless the current project architecture supports it.

Use the written notes and manifest as the stronger source of truth when visual assets conflict with implementation constraints.

Important asset rule:

```text
The visual assets should not bake in readable cipher alphabets, fixed puzzle answers, readable secret messages, readable code strings, fixed cipher wheels with letters, or custom keyboard panels.
```

---

## Related Shared-System References

Use these shared-system specs if they exist:

```text
/docs/skills-games/shared-systems/shared-game-shell-spec.md
/docs/skills-games/shared-systems/accessibility-assist-controls-spec.md
/docs/skills-games/shared-systems/xp-round-summary-system-spec.md
/docs/skills-games/shared-systems/supabase-progress-layer-spec.md
```

---

## Existing Original Prompt Reference

The original build prompt established these core requirements:

```text
/docs/skills-games/initial-build-prompts/Cipher-Quest.md
```

If this exact file path does not exist, use the available original Cipher Quest prompt content in the repo or current planning docs.

Preserve the original intent:

* K–5 educational mystery and decoding mini-game
* `/gaming/cipher-quest`
* Gaming Hub integration
* grade-scaled cipher, clue, pattern, vocabulary, and sequencing puzzles
* typed or selected decoded answers
* reusable cipher engine
* reusable mystery environment system
* XP/progression
* Supabase save behavior
* accessibility support
* sound toggle
* shared Keyboard Coach integration for typing modes
* no monetization
* no coins/gems/cash
* no store/shop
* no public leaderboard
* no chat/messaging
* no harsh failure
* no shame-based feedback
* no hacking/criminal/surveillance theme

---

## Core Product Concept

Students explore safe educational mystery scenes and decode:

```text
secret messages
symbol patterns
hidden clues
educational ciphers
coded instructions
logic chains
vocabulary clues
sequence patterns
map directions
simple substitution puzzles
```

Students should feel like:

```text
explorers
puzzle solvers
code breakers
knowledge seekers
careful readers
logic detectives in a safe educational sense
```

Avoid making them feel like:

```text
hackers
criminal investigators
spies
surveillance operators
escape-room prisoners
military codebreakers
```

The game should feel:

```text
mysterious
rewarding
educational
clever
exploratory
safe
readable
calm
polished
```

---

## Core Gameplay Loop

Implement or refine this loop:

```text
Student enters /gaming/cipher-quest
→ Shared Game Shell loads
→ user/profile/progress context loads
→ grade context is resolved
→ assist settings load
→ Cipher Quest dataset loads
→ Ready state appears
→ student starts quest round
→ grade-based puzzle set is selected
→ puzzle type is determined
→ dynamic puzzle is built
→ symbol tiles, clue cards, decode slots, typed-answer field, or pattern paths render
→ assist modifiers are applied
→ student selects symbols, reads clues, arranges tokens, or types decoded answers
→ game validates symbol match, answer, sequence, vocabulary relationship, or clue logic
→ progress, accuracy, completion, and streak update
→ gentle retry appears for incorrect attempts
→ hint/clue support remains available
→ puzzle completes
→ next puzzle loads or round completes
→ round summary appears
→ Supabase Progress Layer saves round result fail-soft
```

Important:

```text
Cipher Quest validates symbol selection, clue logic, pattern reasoning, decode slot filling, typed answer correctness, sequence matching, retry attempts, hints used, and game-specific stats.

Incorrect decode behavior is recoverable and fail-soft.

Retries should not deduct XP.

Hints are private support tools and should not shame the student.
```

---

## Shared-System Ownership

### Cipher Quest owns

```text
dynamic puzzle workspace
cipher tile states
abstract symbol / glyph tokens
decode slots
answer tokens
typed answer handling for typing-based puzzles
clue cards
pattern paths
sequence connectors
decoder-ring pieces
symbol selection logic
typed answer validation
decode validation
clue logic
hint / clue reveal
correct decode feedback
gentle retry feedback
game-specific stats
```

### Shared Game Shell owns

```text
route wrapper
top bar
Back to Gaming
grade context display
XP display
accuracy display
decode streak display
puzzle progress display
sound control
assist access
pause access
pause modal
summary placement
save-status placement where applicable
```

### Shared Keyboard Coach owns, only when needed

Use the existing shared Keyboard Coach overlay only for typed-answer puzzle modes.

Keyboard Coach may support:

```text
typed answer field
target-key guidance
word transitions
finger guidance
home-row support
hide/show support
reduced motion compatibility
younger typists
struggling students
accessibility support
```

Important:

```text
Do not create a custom Keyboard Coach.
Do not create a duplicate keyboard panel.
Do not bake a keyboard panel into any asset.
Do not show Keyboard Coach for purely selection-based symbol puzzles unless the shared product pattern expects it.
```

### Accessibility / Assist Controls owns

```text
Larger Tiles
Fewer Symbols
Show Hints
Extra Clue
Partial Answer Reveal
Slower Sequence
Simplified Cipher
Larger Text
Reduced Motion
High Contrast
Sound
Practice Without Timer
Keyboard Coach Always Visible for typing modes
Visual Support
Touch-Friendly Controls
```

### XP / Round Summary System owns

```text
Round Complete summary
XP Earned
Accuracy
Puzzles Solved
Symbols Matched
Clues Used
Best Decode Streak
Vocabulary Mastery
Logic Accuracy
Level Progress
Game-Specific Stats
Play Again
Return to Gaming
Save Status
```

### Supabase Progress Layer owns

```text
progress loading
progress saving
XP persistence
game_specific_stats persistence
sync-later fail-soft behavior
```

---

## Screen Layout Requirements

Use the existing Shared Game Shell pattern where possible.

### Top Bar

Should come from Shared Game Shell if available.

Include or support:

```text
Back to Gaming
Cipher Quest
Grade level
XP earned this round
Puzzle progress
Current streak / Decode streak
Accuracy
Sound toggle
Assist
Pause
```

Do not create duplicate top bars.

### Main Mystery / Puzzle Area

Cipher Quest owns this area.

Include dynamic layouts for:

```text
cipher puzzle
clue board
symbol tiles
encoded text, rendered dynamically
decode slots
answer tokens
pattern paths
decoder ring piece, if puzzle type uses it
environment scene reference
```

Do not bake fixed puzzle content into the image assets.

### Input / Decoding Panel

Include dynamic input tools based on puzzle type:

```text
typed answer field for typed-answer puzzles
selectable symbol/answer tokens
decode slots
hint area
pattern reference panel
simple clue area
submit/check answer button where needed
```

Avoid:

```text
fixed readable cipher alphabets baked into assets
fixed answer boards
hacker terminal UI
crime-board UI
surveillance UI
professional cryptography dashboards
```

### Keyboard Coach Integration Area

For typed-answer puzzle modes, integrate the existing shared Keyboard Coach overlay.

Requirements:

```text
highlight typed letters
support word transitions
finger guidance
home-row support
hide/show support
reduced motion compatibility
sound setting compatibility
```

Do not show a custom keyboard panel if the shared Keyboard Coach already handles this.

### End-of-Round Summary

Use XP / Round Summary System if available.

Include:

```text
XP earned
Puzzles solved
Logic accuracy
Vocabulary mastery
Best streak
Symbols matched
Clues used
Hint usage
Level progress
Play Again
Return to Gaming
Progress saved.
Progress will sync when available.
```

---

## Visual Direction

Use the prepared Cipher Quest visual direction:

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
military hacking
dystopian aesthetics
violent mystery themes
coins/gems/cash
wallet/store/shop visuals
loot chest
treasure pile as reward economy
public leaderboard/ranking
chat/social visuals
combat UI
weapons/enemies
harsh red failure states
Game Over screens
duplicate shared UI
readable cipher alphabet baked into assets
readable secret message baked into assets
readable code string baked into assets
fixed puzzle answer baked into assets
fixed cipher wheel with letters
```

---

## Mystery Environments

Create or refine reusable environments.

Suggested environments:

```text
ancient library
observatory
jungle ruins
underwater archive
mountain temple
hidden laboratory
explorer camp
signal station
puzzle cavern
magical decoder archive
```

Environment rules:

```text
reinforce mystery
remain educational
remain readable
avoid fear/horror themes
avoid criminal themes
avoid surveillance themes
avoid dark hacking themes
```

Environment state may be visual-only for MVP.

Do not build complex world-map systems unless already supported.

---

## Challenge / Puzzle System

Create or refine a flexible reusable cipher puzzle system.

Suggested puzzle types:

```ts
type CipherQuestPuzzleType =
  | "symbol_match"
  | "same_symbol_match"
  | "symbol_family_match"
  | "picture_substitution"
  | "letter_substitution"
  | "simple_shift_cipher"
  | "word_scramble"
  | "hidden_word"
  | "sequence_logic"
  | "vocabulary_decode"
  | "clue_chain"
  | "pattern_sequence"
  | "directional_code"
  | "map_coordinate_decode"
  | "symbol_to_clue_match"
  | "symbol_to_slot_match"
  | "short_substitution_puzzle"
  | "classification_cipher"
  | "logic_path_decode"
  | "decoder_ring_alignment"
  | "multi_clue_decode";
```

Keep puzzles:

```text
educational
age-appropriate
readable
solvable
low-pressure
grade-controlled
```

Avoid:

```text
military-grade encryption
impossible puzzle chains
highly abstract cryptography
hacking scenarios
criminal decoding
stressful failure loops
```

---

## Puzzle Data Structure

Use a reusable puzzle architecture.

Recommended shape:

```ts
type CipherQuestPuzzle = {
  id: string;
  grade_level: number;
  puzzle_type: CipherQuestPuzzleType;
  environment?: string;
  story_text?: string;
  encoded_text?: string;
  symbols?: CipherQuestSymbol[];
  clues: string[];
  valid_answers: string[];
  optional_hint?: string;
  hint_steps?: string[];
  xp_value: number;
  difficulty: "easy" | "medium" | "hard";
  input_mode: "select" | "type" | "arrange" | "mixed";
  keyboard_coach_recommended?: boolean;
  assist_recommended?: boolean;
};
```

Symbol shape:

```ts
type CipherQuestSymbol = {
  id: string;
  display_type: "abstract_glyph" | "picture" | "shape" | "dynamic_letter";
  family?: string;
  maps_to?: string;
};
```

Example grade 2 puzzle:

```ts
const gradeTwoPuzzle: CipherQuestPuzzle = {
  id: "grade-2-letter-substitution-cat",
  grade_level: 2,
  puzzle_type: "letter_substitution",
  environment: "ancient library",
  story_text: "The explorer found a hidden note.",
  encoded_text: "DPU",
  clues: ["Each letter moves back by one."],
  valid_answers: ["CAT"],
  optional_hint: "C comes before D.",
  xp_value: 15,
  difficulty: "easy",
  input_mode: "type",
  keyboard_coach_recommended: true
};
```

Example grade 5 puzzle:

```ts
const gradeFivePuzzle: CipherQuestPuzzle = {
  id: "grade-5-clue-chain-under-water",
  grade_level: 5,
  puzzle_type: "clue_chain",
  environment: "underwater archive",
  story_text: "The science station left a coded instruction.",
  encoded_text: "VJG TQEM KU WPFGT VJG YCVGT",
  clues: ["Shift each letter backward by 2."],
  valid_answers: ["THE ROCK IS UNDER THE WATER"],
  optional_hint: "Try moving letters backward in the alphabet.",
  xp_value: 35,
  difficulty: "medium",
  input_mode: "type",
  keyboard_coach_recommended: true
};
```

Important visual rule:

```text
Encoded text and answers may be dynamic runtime content.
Do not bake readable secret messages, answers, or cipher alphabets into static assets.
```

---

## Grade-Based Difficulty

Use grade context to select educational complexity.

### Kindergarten

Use:

```text
simple symbol matching
picture-to-letter clues
color pattern decoding
very simple sequences
large tiles
few symbols
no timer pressure
```

Examples:

```text
Match the same symbol.
Find the matching shape.
Choose the picture that starts with the letter sound.
Complete a two-color pattern.
```

### 1st Grade

Use:

```text
letter substitution
simple directional clues
basic matching systems
picture-to-word matching
large readable targets
```

Examples:

```text
A → D
CAT → coded word
Simple hidden-word puzzles
Match the clue to the picture.
```

### 2nd Grade

Use:

```text
word substitution
sequencing clues
beginner cipher chains
short typed answers
moderate tile count
vocabulary clue pairs
```

Examples:

```text
Replace every A with O.
Decode the hidden direction.
Unscramble clue words.
Match the clue to the symbol.
```

### 3rd Grade

Use:

```text
simple Caesar-shift style puzzles
vocabulary clues
context-based decoding
logic sequencing
short clue chains
```

Examples:

```text
Shift letters by 1.
Decode the science clue.
Follow the hidden instruction.
Complete the symbol pattern.
```

### 4th Grade

Use:

```text
multi-step cipher clues
paragraph/context decoding
evidence-based logic
STEM clue integration
map coordinate decoding
```

Examples:

```text
Decode the hidden experiment note.
Reveal the map coordinates.
Solve the coded paragraph clue.
Use the evidence to pick the correct decoded phrase.
```

### 5th Grade

Use:

```text
layered clue systems
advanced logic chains
inference-based decoding
educational mystery sequences
multi-step coded instructions
```

Examples:

```text
Decode the research journal.
Follow multi-step coded instructions.
Reveal the hidden expedition clue.
Solve the clue chain using vocabulary and context.
```

---

## Core Mechanics

The game should measure:

```text
puzzles solved
symbols matched
decode attempts
correct decodes
retry attempts
logic accuracy
vocabulary accuracy
sequence accuracy
hint usage
clue usage
best decode streak
average solve time
typed answer correctness
keyboard coach usage for typed modes
```

The game should:

```text
encourage experimentation
reward reasoning
support typing practice when answer typing is used
avoid punishing mistakes harshly
allow continuation after errors
give gradual hints
provide supportive feedback
```

If the student gives an incorrect answer:

```text
show soft purple retry shimmer
keep puzzle and clue visible
offer optional hint
allow retry
do not deduct XP
do not reset the whole puzzle unless the mode requires it
```

Supportive copy:

```text
Not yet — check the clue again.
Try another pattern.
Look for the shape family.
Keep going.
```

Avoid:

```text
Wrong
Failed
Bad decoder
Bad logic
You lost
Game Over
Hack failed
```

---

## Hint System

Hints should feel:

```text
supportive
educational
gradual
private
low-pressure
```

Suggested hint progression:

```text
1. subtle clue
2. pattern reminder
3. partial reveal
4. simplified explanation
```

Supported hint types:

```ts
type CipherQuestHintType =
  | "subtle_clue"
  | "pattern_reminder"
  | "partial_reveal"
  | "simplified_explanation"
  | "highlight_related_symbol"
  | "highlight_decode_slot"
  | "show_shape_family"
  | "show_pattern_family"
  | "reveal_next_sequence_step"
  | "show_vocabulary_clue"
  | "reduce_visual_clutter";
```

Do not immediately reveal answers unless the product explicitly supports full reveal after multiple attempts.

Do not shame incorrect attempts.

Avoid labels like:

```text
Easy Mode
Weak Mode
Bad Decoder Help
Bad Logic Help
Penalty Hint
```

---

## Keyboard Coach Integration

Use the existing shared Keyboard Coach overlay for typed-answer modes.

Typed-answer modes include:

```text
letter_substitution
simple_shift_cipher
word_scramble
hidden_word
vocabulary_decode
clue_chain
directional_code
map_coordinate_decode
multi_clue_decode
```

Keyboard Coach should support:

```text
highlight typed letters
support word transitions
finger guidance
home-row support
hide/show support
reduced motion compatibility
younger typists
accessibility support
Keyboard Coach always visible assist setting, where supported
```

Do not use Keyboard Coach for purely selection-only puzzles unless existing shared product behavior expects it.

Do not create a custom keyboard panel.

Do not bake a keyboard into visual assets.

Recommended behavior:

```text
If puzzle.input_mode === "type" or "mixed":
  render typed answer field
  optionally enable shared Keyboard Coach
  validate typed answer against valid_answers
Else:
  hide Keyboard Coach unless assist setting or shared shell requires otherwise
```

---

## XP and Progression

Use competency XP, not currency.

Award XP for:

```text
puzzle completion
logic accuracy
low hint usage
vocabulary mastery
solving clue chains
correct typed answers
improvement over previous sessions
new personal best
round completion
```

Do not deduct XP.

Example XP:

```text
simple puzzle: 10 XP
advanced puzzle: 20 XP
clue chain completion: 25 XP
low-hint bonus: 15 XP
complete round: 20 XP
new personal best: 20 XP bonus
```

Avoid:

```text
coins
gems
cash
wallet
store credit
redeem
shop
loot
treasure reward economy
jackpot
```

XP is educational progress, not money or currency.

---

## Round Structure

Default round:

```text
5–10 puzzles
or 5–8 minutes for older-grade optional modes
```

Recommended:

```text
K–2: 5 short puzzles, no time pressure by default
3rd–5th: 6–10 puzzles, optional timer only if product pattern supports it
```

Include:

```text
Start
Pause
Resume
End Quest
Restart Round
Play Again
Return to Gaming
```

Avoid harsh timers or aggressive penalties.

---

## Assist Settings Integration

Cipher Quest should consume shared Accessibility / Assist Controls.

Relevant settings:

```text
soundEnabled
reducedMotion
highContrast
largerTiles
largerText
fewerSymbols
showHints
extraClue
partialAnswerReveal
slowerSequence
simplifiedCipher
practiceWithoutTimer
keyboardCoachAlwaysVisible
visualSupport
touchFriendlyControls
```

Setting effects:

```text
Larger Tiles → increase tile size and tap area
Larger Text → increase clue, encoded text, and answer text size
Fewer Symbols → reduce distractors
Show Hints → enable hint button and clue reveal
Extra Clue → allow one additional clue card or stronger hint
Partial Answer Reveal → reveal part of answer after attempts, if product supports it
Slower Sequence → slow sequence reveal or timed clue cues
Simplified Cipher → reduce substitution steps or symbol variety
Reduced Motion → static state changes, no animated clue paths or ring spins
High Contrast → stronger tile, slot, clue, text, and connector outlines
Practice Without Timer → remove timer pressure
Keyboard Coach Always Visible → keep shared Keyboard Coach visible for typed modes
Visual Support → strengthen selected/success/retry/hint cues
Touch-Friendly Controls → increase tap targets and spacing
Sound → mute/unmute Cipher Quest sound hooks
```

Assist use should never shame the student.

Do not show assist use publicly.

Do not reduce XP because assist settings were used unless existing product policy explicitly requires it.

---

## Pause / Resume Behavior

Pause flow:

```text
User clicks Pause
→ Shared Game Shell sets isPaused = true
→ Cipher Quest freezes input
→ pause symbol selection
→ pause typed answer validation
→ pause clue timers
→ pause hint timers
→ pause sequence timers
→ pause decoder ring motion
→ show shared pause modal
```

Resume flow:

```text
isPaused = false
→ resume timers
→ re-enable puzzle input if not validating
→ preserve active puzzle / selected state / typed answer state
→ continue safely
```

Restart:

```text
reset current round state
return to Ready or start new round
```

Exit:

```text
cleanup temporary game state
navigate to Gaming Hub
```

Pause should not reset the active puzzle unless Restart Round is selected.

---

## End Round / Summary Flow

At round end:

```text
all puzzles complete OR round goal complete
→ stop puzzle input
→ stop timers
→ calculate XP earned
→ calculate overall accuracy
→ calculate logic accuracy
→ calculate vocabulary mastery
→ calculate pattern accuracy
→ calculate best decode streak
→ calculate average hint usage
→ calculate average solve time
→ build Cipher Quest game_specific_stats
→ build SkillGameRoundResult
→ show XP / Round Summary System
→ attempt Supabase save
```

Recommended stats:

```ts
type CipherQuestRoundStats = {
  puzzles_completed: number;
  puzzles_solved: number;
  symbols_matched: number;
  decode_attempts: number;
  correct_decodes: number;
  retry_attempts: number;
  total_correct: number;
  total_attempts: number;
  accuracy: number;
  logic_accuracy?: number;
  vocabulary_mastery?: number;
  vocabulary_decode_accuracy?: number;
  sequence_accuracy?: number;
  pattern_accuracy?: number;
  classification_accuracy?: number;
  average_hint_usage?: number;
  hints_used?: number;
  clues_used?: number;
  decoding_speed?: number;
  average_solve_time?: number;
  current_decode_streak?: number;
  best_decode_streak?: number;
  clue_chain_completion_rate?: number;
  environments_unlocked?: string[];
  mastered_puzzle_types?: string[];
  mastered_vocabulary?: string[];
  keyboard_coach_used?: boolean;
  assist_settings_used?: boolean;
  grade_level?: string;
};
```

Recommended round result:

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

## Supabase Integration

Use existing logged-in user profile and existing helper functions where possible.

Existing or expected helpers may include:

```text
getUserGameProgress(userId, "cipher_quest")
saveUserGameProgress(userId, "cipher_quest", progressData)
awardXP(userId, "cipher_quest", amount, reason)
calculateLevelFromXP(xp)
```

Save after completed round:

```text
user_id
game_key: cipher_quest
grade_level
xp
level
best_score
total_sessions
total_correct
total_attempts
accuracy
current_difficulty
best_streak
mastered_puzzle_types
mastered_vocabulary
game_specific_stats
updated_at
```

Game-specific stats may include:

```text
puzzles_completed
average_hint_usage
logic_accuracy
decoding_speed
environments_unlocked
clue_chain_completion_rate
keyboard_coach_used
symbols_matched
retry_attempts
hints_used
clues_used
```

Use safe Supabase upsert patterns.

If Supabase save fails:

```text
continue locally
preserve summary
keep Play Again available
keep Return to Gaming available
show “Progress will sync when available.”
do not crash
do not show raw backend error
```

---

## Sound Design

Use placeholder sound hooks only if actual audio assets are not available.

Allowed sounds:

```text
soft parchment sounds
gentle puzzle clicks
gentle rune chime
calm mystery ambience
subtle unlock sound
soft page turns
light magical tones
warm clue bell
soft decode sparkle
supportive retry shimmer
```

Avoid:

```text
dark horror sounds
alarm sounds
hacking sounds
spy radio static
surveillance scan sounds
vault cracking sounds
crime-drama stings
buzzer sounds
coin sounds
gem sounds
cash register sounds
casino sounds
slot-machine sounds
jackpot sounds
loot chest sounds
combat sounds
weapon sounds
scary sounds
shame-based sounds
```

Audio should feel:

```text
mysterious
educational
adventurous
calm
supportive
```

Sound should be optional and respect:

```text
soundEnabled
global mute
Shared Game Shell sound toggle
Accessibility / Assist Controls sound setting
```

No critical feedback should be audio-only.

---

## Animation Requirements

Use the Cipher Quest animation notes.

Core expectations:

```text
selected symbol state is clear
active decode slot state is clear
typed answer state is clear for typing modes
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
```

Avoid:

```text
hacker terminal flicker
spy surveillance overlays
crime-board visuals
scary locked-dungeon visuals
dark cave danger visuals
fixed readable ciphers
readable secret messages baked into assets
fixed puzzle answers
harsh red failure UI
Game Over screens
rapid flashing
screen shake
alarm effects
casino-like reward bursts
```

---

## Accessibility Requirements

Required:

```text
large readable text
high contrast mode
reduced motion support
sound toggle
mute option
keyboard navigable menus
scalable puzzle text
avoid tiny symbols
avoid time pressure for K–2
clear focus states
non-color-only feedback
assist modes
touch-friendly controls
Keyboard Coach support for typed-answer modes
```

Assist options:

```text
simplified puzzles
extra hints
partial answer reveal
larger text
larger tiles
fewer symbols
slower sequence
reduced motion
high contrast
Keyboard Coach always visible for typed modes
practice without timer
visual support
touch-friendly controls
```

Do not shame students for using assist modes.

---

## Achievements

Use existing achievement helper if available.

Suggested achievements:

```text
first_cipher_solved
clue_chain_master
vocabulary_decoder
observatory_explorer
mystery_solver_level_1
hidden_message_expert
pattern_path_solver
logic_quest_starter
```

Do not build a new achievement system if one already exists.

---

## Data / Privacy Guardrails

Do not add:

```text
public leaderboards
chat
messaging
ads
monetization
external child-facing links
unnecessary personal data collection
student-to-student comparison
public ranking
```

---

## Technical Requirements

Use existing project structure.

Use React/Next.js patterns if the app uses React/Next.

Use TypeScript if the app uses TypeScript.

Use Tailwind or existing styling system if used.

Reuse shared Gaming components where practical.

Avoid unnecessary dependencies.

Do not build a complex cryptography engine.

Do not build a hacking simulator.

Do not build criminal, surveillance, or spy systems.

Keep code modular and easy to extend.

Recommended architecture:

```text
CipherQuestGame
MysteryEnvironment
CipherPuzzlePanel
ClueBoard
PuzzleInputPanel
KeyboardCoachMount
HintSystem
QuestProgress
RoundSummary
useCipherQuestEngine
useCipherPuzzleGenerator
useCipherValidation
useCipherHints
```

Only create these components if they fit the existing repo structure.

If existing shared components already cover some responsibilities, reuse them.

---

## MVP Scope

MVP should include:

```text
/gaming/cipher-quest route
Gaming Hub card
grade-based puzzle dataset
reusable cipher puzzle engine
mystery environment reference system
ready/start state
symbol matching puzzle
typed answer puzzle
simple substitution or shift puzzle
sequence or vocabulary puzzle
hint progression
gentle retry feedback
XP awarding
round summary
Supabase save attempt
fail-soft save copy
pause/resume
assist settings consumption
larger tiles support
larger text support
fewer symbols support
show hints support
extra clue or partial reveal support
reduced motion support
high contrast support
sound hooks or safe stubs
Keyboard Coach integration for typed-answer modes
```

Do not overbuild:

```text
military-grade encryption
impossible puzzle chains
dark hacking UI
criminal investigation boards
surveillance systems
spy gadgets
public leaderboards
chat/messaging
store/shop systems
coins/gems/cash
loot systems
casino systems
custom auth/profile/progress systems
advanced world map
complex environment unlock system
```

---

## Guardrails

Do not add:

```text
duplicate top bar
duplicate assist panel
duplicate round summary
new auth/profile/progress systems
custom Keyboard Coach
custom keyboard panel
keyboard panel baked into image assets
readable cipher alphabet baked into image assets
readable secret message baked into image assets
readable code string baked into image assets
fixed puzzle answer baked into image assets
fixed cipher wheel with letters
hacker screens
spy surveillance
crime board
police evidence board
scary locked dungeon
ominous cave
military hacking
dystopian aesthetics
violent mystery themes
weapons
enemies
combat UI
monetization
coins
gems
cash
cash sounds
wallet
store/shop
loot chest
treasure reward economy
public leaderboard
ranking
chat
messaging
ads
harsh red failure UI
Game Over failure screen
XP deduction for retries
shame-based feedback
dark/scary mood
raw backend errors shown to students
hacking sounds
alarm sounds
coin pickup sounds
cash register sounds
casino sounds
slot-machine sounds
jackpot sounds
loot chest sounds
leaderboard fanfare
crowd applause pressure
loud buzzer
failure/shame sounds
combat sounds
weapon sounds
scary sounds
```

---

## Testing Checklist

After implementation, run the project’s existing lint/type/build/test commands if available.

Verify:

### Route / Hub

* [ ] `/gaming/cipher-quest` loads.
* [ ] Cipher Quest card appears on Gaming Hub.
* [ ] Back to Gaming works.
* [ ] Shared Game Shell is used where available.

### Grade Difficulty

* [ ] Grade selector changes puzzle complexity.
* [ ] Kindergarten uses simple symbol matching.
* [ ] 1st grade uses basic letter substitution and matching systems.
* [ ] 2nd grade uses word substitution, sequencing clues, and beginner chains.
* [ ] 3rd grade uses simple shift, vocabulary clues, and context-based decoding.
* [ ] 4th/5th grade uses multi-step logic chains, paragraph/context decoding, and STEM clues.
* [ ] Older-grade UI feels polished and not babyish.
* [ ] Younger-grade UI remains friendly and accessible.

### Gameplay

* [ ] Magical decoder archive scene appears.
* [ ] Dynamic puzzle workspace appears.
* [ ] Symbol matching puzzle works.
* [ ] Typed answer puzzle works.
* [ ] Sequence or vocabulary puzzle works.
* [ ] Hint progression works.
* [ ] Puzzle validation works.
* [ ] Correct answers award XP.
* [ ] Incorrect answers allow gentle retry.
* [ ] No XP is deducted.
* [ ] Round summary appears.

### Keyboard Coach

* [ ] Shared Keyboard Coach appears for typed-answer modes if available.
* [ ] Keyboard Coach highlights typed letters if shared component supports it.
* [ ] Keyboard Coach supports word transitions if shared component supports it.
* [ ] Keyboard Coach hide/show support works if shared component supports it.
* [ ] Keyboard Coach respects reduced motion.
* [ ] Keyboard Coach is not shown unnecessarily for selection-only puzzles.
* [ ] No custom keyboard panel is created.
* [ ] No keyboard panel is baked into visual assets.

### Shared Systems

* [ ] Shared Game Shell owns the top bar.
* [ ] Shared pause modal is used if available.
* [ ] Shared assist panel is used if available.
* [ ] Shared XP / Round Summary is used if available.
* [ ] No duplicate top bar appears.
* [ ] No duplicate assist panel appears.
* [ ] No duplicate round summary appears.
* [ ] No custom Keyboard Coach appears.

### XP / Summary / Save

* [ ] XP is awarded for puzzle completion and reasoning.
* [ ] Accuracy is calculated.
* [ ] Logic accuracy is calculated where applicable.
* [ ] Vocabulary mastery is calculated where applicable.
* [ ] Best streak is tracked.
* [ ] Game-specific stats are passed to summary.
* [ ] Shared round summary appears.
* [ ] Progress attempts to save to Supabase.
* [ ] Game continues if Supabase save fails.
* [ ] “Progress will sync when available.” appears if save fails.
* [ ] Raw backend errors are not shown.

### Accessibility

* [ ] Larger Tiles works or is safely stubbed.
* [ ] Larger Text works or is safely stubbed.
* [ ] Fewer Symbols works or is safely stubbed.
* [ ] Show Hints works or is safely stubbed.
* [ ] Extra Clue works or is safely stubbed.
* [ ] Partial Answer Reveal works or is safely stubbed.
* [ ] Slower Sequence works or is safely stubbed.
* [ ] Simplified Cipher works or is safely stubbed.
* [ ] Keyboard Coach Always Visible works for typed modes or is safely stubbed.
* [ ] Reduced Motion works or is safely stubbed.
* [ ] High Contrast works or is safely stubbed.
* [ ] Practice Without Timer works or is safely stubbed.
* [ ] Visual Support works or is safely stubbed.
* [ ] Touch-Friendly Controls works or is safely stubbed.
* [ ] Sound toggle works or is safely stubbed.
* [ ] Layout works on desktop and tablet sizes.
* [ ] K–2 avoids harsh time pressure.

### Sound

* [ ] Sounds are optional.
* [ ] Sound toggle mutes Cipher Quest sounds.
* [ ] No hacker terminal beeps.
* [ ] No spy radio static.
* [ ] No surveillance scan sounds.
* [ ] No vault cracking sounds.
* [ ] No crime-drama stings.
* [ ] No dungeon danger ambience.
* [ ] No coin sounds.
* [ ] No gem sounds.
* [ ] No cash register sounds.
* [ ] No casino sounds.
* [ ] No slot-machine sounds.
* [ ] No jackpot sounds.
* [ ] No loot chest sounds.
* [ ] No leaderboard/crowd applause sounds.
* [ ] No loud buzzer sounds.
* [ ] No failure/shame sounds.
* [ ] No combat sounds.
* [ ] No weapon sounds.
* [ ] Visual feedback still works with sound off.

### Guardrails

* [ ] No monetization language.
* [ ] No coins/gems/cash.
* [ ] No store/shop.
* [ ] No loot chest.
* [ ] No public leaderboard/ranking.
* [ ] No chat/messaging.
* [ ] No combat UI.
* [ ] No weapons/enemies.
* [ ] No hacker screens.
* [ ] No spy surveillance.
* [ ] No crime board.
* [ ] No police evidence board.
* [ ] No scary locked dungeon.
* [ ] No readable cipher alphabet baked into static assets.
* [ ] No readable secret message baked into static assets.
* [ ] No fixed puzzle answer baked into static assets.
* [ ] No fixed cipher wheel with letters.
* [ ] No harsh red failure UI.
* [ ] No Game Over failure screen.
* [ ] No shame-based feedback.
* [ ] No XP deduction for retries.
* [ ] No duplicate shared systems.

If any commands fail, summarize:

1. what failed
2. why it failed
3. what was fixed
4. what still needs human review

---

## Deliverable

Deliver a working or refined Cipher Quest MVP that:

```text
loads at /gaming/cipher-quest
appears in the Gaming Hub
uses the shared game architecture
uses shared assist controls
uses shared XP / Round Summary
uses Supabase save helpers if available
uses shared Keyboard Coach for typed-answer modes where available
does not create a custom Keyboard Coach or custom keyboard panel
supports grade-scaled cipher, clue, vocabulary, sequencing, and typed-answer puzzles
supports a reusable educational cipher engine
supports a reusable mystery environment system
supports a responsive dynamic puzzle workspace
tracks puzzles solved, accuracy, logic accuracy, vocabulary mastery, hints used, retries, and best streak
handles incorrect attempts supportively
awards XP as educational progress
supports reduced motion/high contrast/larger tiles/larger text/fewer symbols/show hints/extra clues/simplified cipher where practical
saves progress fail-soft
avoids monetization/social/combat/casino/hacking/crime/surveillance/harsh-failure patterns
```

Prioritize:

```text
educational mystery-solving
readable logic progression
calm rewarding gameplay
age-appropriate decoding
typing support for typed puzzle modes
accessibility
maintainability
reusable architecture
```

Over:

```text
impossible puzzle difficulty
dark hacking themes
punishment mechanics
complex cryptography
spy/crime drama
public scoring
unnecessary new systems
```

```
```
