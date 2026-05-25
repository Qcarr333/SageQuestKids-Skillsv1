````markdown
# Memory Match Refinement Prompt

**File:** `/docs/skills-games/refinement-prompts/memory-match-refinement-prompt.md`  
**Game:** Memory Match  
**Module:** Sage Quest Kids – Skills  
**Prompt Type:** Codex refinement prompt  
**Purpose:** Refine or complete the Memory Match game using the existing Sage Quest Kids codebase, shared systems, and prepared implementation-support assets.

---

## Codex Prompt

You are working inside the existing Sage Quest Kids application.

Goal:

Refine or complete the **Memory Match** Skills Module game.

Memory Match is a K–5 educational memory and matching game where students flip educational cards, remember positions, find matching pairs, and complete calm matching rounds.

The game helps students improve:

- memory recall
- visual recognition
- vocabulary association
- pattern recognition
- sequencing
- reading comprehension support
- mouse click precision
- focus and concentration
- calm recall
- educational association
- visual memory confidence

Memory Match should feel calm, rewarding, thoughtful, educational, polished, bright, readable, and supportive.

It should not feel casino-like, gambling-themed, overly flashy, dark, scary, competitive, pressure-heavy, monetized, or babyish.

The focus is:

```text
educational association and memory
````

Do not copy existing games, brands, card art, UI, audio, or art styles.

Do not imitate existing branded memory games.

Do not create casino, poker, slot-machine, gambling, or playing-card aesthetics.

Create a completely original, modern educational memory and matching experience.

---

## Important Architecture Rules

Do not rebuild the entire app.

Do not create a new authentication system.

Do not create a new profile system.

Do not create a new progress backend.

Do not create a Keyboard Coach or keyboard panel for this game.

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
```

If Memory Match already exists in the repo, refine it instead of replacing it wholesale.

---

## Primary Route

Create, complete, or refine:

```text
/gaming/memory-match
```

The game should be reachable from the existing Gaming Hub.

---

## Gaming Hub Integration

Add or verify the Memory Match card in the Gaming Hub.

Game card:

```text
Title: Memory Match
Description: Flip, discover, and connect educational matches through memory and pattern recognition.
Skills: Memory, focus, vocabulary, sequencing, visual recognition
Recommended grades: K–5
```

Do not create a separate hub or route system.

---

## Primary Asset References

Use these implementation-support assets:

```text
/assets/skills/memory-match/background.png
/assets/skills/memory-match/sprite-sheet.png
/assets/skills/memory-match/ui-state-sheet.png
/assets/skills/memory-match/interaction-state-diagram.png
/assets/skills/memory-match/asset-manifest.md
/assets/skills/memory-match/animation-notes.md
/assets/skills/memory-match/sound-notes.md
/assets/skills/memory-match/reference/README.md
```

These assets are planning/reference materials. Do not force exact pixel-perfect recreation unless the current project architecture supports it.

Use the written notes and manifest as the stronger source of truth when visual assets conflict with implementation constraints.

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
/docs/skills-games/initial-build-prompts/Memory-Match.md
```

If this exact file path does not exist, use the available original Memory Match prompt content in the repo or the current planning docs.

Preserve the original intent:

* K–5 educational memory card matching mini-game
* `/gaming/memory-match`
* Gaming Hub integration
* grade-scaled educational pair matching
* reusable educational matching engine
* card flip gameplay
* correct match detection
* incorrect match gentle retry
* XP/progression
* Supabase save behavior
* accessibility support
* sound toggle
* no monetization
* no coins/gems/cash
* no store/shop
* no public leaderboard
* no chat
* no casino/gambling/poker/slot-machine styling
* no harsh failure
* no shame-based feedback

---

## Core Product Concept

Students flip cards to discover educational matches.

Matches may include:

```text
picture-to-picture
word-to-picture
vocabulary-to-definition
equation-to-answer
fraction-to-decimal
synonym-to-word
antonym-to-word
claim-to-evidence
coding symbol relationships
sequencing pairs
category pairs
concept-to-example pairs
```

The game should feel:

```text
calm
rewarding
thoughtful
educational
polished
bright
readable
organized
focused
supportive
```

It should not feel:

```text
casino-like
gambling-themed
poker-like
slot-machine-like
overly flashy
overly childish
dark
scary
high-pressure
competitive
```

---

## Core Gameplay Loop

Implement or refine this loop:

```text
Student enters /gaming/memory-match
→ Shared Game Shell loads
→ user/profile/progress context loads
→ grade context is resolved
→ assist settings load
→ Memory Match dataset loads
→ Ready state appears
→ student starts round
→ grade-based match set is selected
→ grid size is determined
→ pair deck is built
→ cards are shuffled
→ face-down card grid renders
→ student selects first card
→ first card reveals
→ student selects second card
→ second card reveals
→ Memory Match validates pair IDs / match keys
→ correct matches remain revealed / locked
→ incorrect matches preview briefly, then flip back gently
→ attempts, accuracy, pairs found, and memory streak update
→ hints may be used if enabled
→ all pairs found or round goal complete
→ round summary appears
→ Supabase Progress Layer saves round result fail-soft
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
```

---

## Shared-System Ownership

### Memory Match owns

```text
card grid
card flip state
selected cards
matched pairs
not-a-match retry state
hint preview
pair progress
attempt tracking
match validation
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
memory streak display
sound control
assist access
pause access
pause modal
summary placement where applicable
```

### Accessibility / Assist Controls owns

```text
Larger Cards
Fewer Cards
Show Hints
Longer Preview
Reduced Motion
High Contrast
Sound
Practice Without Timer
Visual Support
Touch-Friendly Controls
```

### XP / Round Summary System owns

```text
Round Complete summary
XP Earned
Pairs Found
Attempts
Accuracy
Best Memory Streak
Correct / Attempts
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
Memory Match
Grade level
XP earned this round
Matches completed / pairs found
Accuracy
Memory Streak / Recall Streak
Sound
Assist
Pause
```

Do not create duplicate top bars.

### Main Card Area

Memory Match owns this area.

Include:

```text
bright classroom tabletop background
dynamic card grid
face-down cards
selected / flipped cards
matched cards
mismatch retry state
hint preview state
pair progress indicator
attempt counter
accuracy indicator
memory streak indicator
```

### Instruction Panel

Include a short instruction for the current educational category.

Examples:

```text
Match the vocabulary words to their definitions.
Match the fractions to their decimal forms.
Find the matching pairs.
Pick one more card.
Remember where this card is.
```

Use short, readable instructions.

### Optional Assist Area

Use shared Accessibility / Assist Controls if available.

Optional game-specific helper controls may include:

```text
Hint
Larger Cards
Fewer Cards
Longer Preview
Practice Without Timer
```

Do not create a separate duplicate assist system if shared assist controls already exists.

### End-of-Round Summary

Use XP / Round Summary System if available.

Include:

```text
XP earned
Pairs found
Attempts
Accuracy
Best memory streak
Matches
Mismatches
Hints used
Fastest match
Average match time
Largest grid completed
Level progress
Play Again
Return to Gaming
Progress saved.
Progress will sync when available.
```

---

## Visual Direction

Use the prepared Memory Match visual direction:

```text
warm cream background
soft sky blue
mint green
butter yellow
peach
gentle coral
light teal
soft lavender
white/slate rounded panels
lime success glow
soft purple retry shimmer
peach/gold hint glow
warm orange sync-later/fail-soft status only
readable text
soft shadows
bright classroom tabletop memory-play feel
```

Avoid:

```text
dark fantasy styling
coins/gems/cash
wallet/store/shop visuals
loot chest
public leaderboard/ranking
chat/social visuals
combat UI
weapons/enemies
casino card-table styling
poker cards
playing-card suits
gambling imagery
jackpot effects
slot machine visuals
harsh red failure states
Game Over screens
duplicate shared UI
Keyboard Coach
keyboard panel
```

---

## Educational Pair System

Create or refine a reusable educational matching engine.

Supported pair types should include or safely stub:

```ts
type MemoryMatchPairType =
  | "image_to_image"
  | "word_to_image"
  | "word_to_definition"
  | "equation_to_answer"
  | "synonym_pair"
  | "antonym_pair"
  | "fraction_decimal_pair"
  | "sentence_completion_pair"
  | "coding_symbol_pair"
  | "claim_evidence_pair"
  | "sequence_pair"
  | "category_pair"
  | "concept_example_pair";
```

Each pair object should include:

```ts
type MemoryMatchPair = {
  id: string;
  grade_level: number;
  category: string;
  pair_type: MemoryMatchPairType;
  card_a: string;
  card_b: string;
  xp_value: number;
  difficulty: "easy" | "medium" | "hard";
  explanation?: string;
};
```

Example:

```ts
const examplePair: MemoryMatchPair = {
  id: "grade-2-math-5-plus-2",
  grade_level: 2,
  category: "math",
  pair_type: "equation_to_answer",
  card_a: "5 + 2",
  card_b: "7",
  xp_value: 10,
  difficulty: "easy",
  explanation: "5 + 2 equals 7."
};
```

Advanced example:

```ts
const advancedPair: MemoryMatchPair = {
  id: "grade-5-science-hypothesis",
  grade_level: 5,
  category: "science",
  pair_type: "word_to_definition",
  card_a: "hypothesis",
  card_b: "A scientific prediction based on evidence",
  xp_value: 20,
  difficulty: "medium",
  explanation: "A hypothesis is a testable prediction."
};
```

---

## Card Data / Runtime Shape

Recommended runtime card shape:

```ts
type MemoryMatchCardState =
  | "face_down"
  | "revealed"
  | "selected"
  | "matched"
  | "mismatch"
  | "hinted"
  | "disabled";

type MemoryMatchCard = {
  id: string;
  pairId: string;
  matchKey: string;
  content: string;
  contentType: "image" | "shape" | "number" | "letter" | "word" | "category" | "concept" | "definition" | "equation";
  visualState: MemoryMatchCardState;
  isMatched: boolean;
  isSelectable: boolean;
};
```

Recommended grid state:

```ts
type MemoryMatchGridState = {
  cards: MemoryMatchCard[];
  selectedCardIds: string[];
  lockedCardIds: string[];
  isResolvingPair: boolean;
  activeHintType?: MemoryMatchHintType;
};
```

---

## Card Grid System

Grid size should scale by grade/difficulty.

Suggested:

```text
Kindergarten:
2x2
2x3

1st–2nd:
3x4

3rd–5th:
4x4
5x4
6x4 optional later
```

Cards should:

```text
remain readable
support touch
support mouse
scale responsively
avoid tiny text
avoid poker-card styling
avoid playing-card suits
```

If layout is constrained, prioritize readability over large grid size.

---

## Grade-Based Difficulty

Use grade context to select educational complexity.

### Kindergarten

Use:

```text
picture matching
shape matching
color matching
letter matching
small card counts
large cards
minimal attempts pressure
```

Examples:

```text
A ↔ A
cat picture ↔ cat picture
triangle ↔ triangle
```

### 1st Grade

Use:

```text
simple sight words
picture-to-word matching
beginning sounds
large readable cards
```

Examples:

```text
dog ↔ dog picture
sun ↔ sun picture
M ↔ moon
```

### 2nd Grade

Use:

```text
vocabulary
equation matching
simple definitions
sequencing pairs
medium grids
```

Examples:

```text
5 + 2 ↔ 7
noun ↔ person, place, or thing
first ↔ beginning
```

### 3rd Grade

Use:

```text
multiplication pairs
grammar relationships
science vocabulary
context clues
moderate grids
```

Examples:

```text
6 × 7 ↔ 42
evaporation ↔ water turning into vapor
adjective ↔ describes a noun
```

### 4th Grade

Use:

```text
fractions/decimals
paragraph concepts
evidence matching
advanced vocabulary
cleaner/more mature UI
```

Examples:

```text
1/2 ↔ 0.5
claim ↔ supporting evidence
theme ↔ lesson or message
```

### 5th Grade

Use:

```text
academic vocabulary
coding logic
inference relationships
STEM terminology
larger grid options
more sophisticated relationships
```

Examples:

```text
variable ↔ stores changing value
hypothesis ↔ scientific prediction
inference ↔ conclusion based on evidence
```

---

## Card Interaction

Support:

```text
mouse clicks
touch taps
keyboard navigation optional
```

Card behavior:

```text
face-down cards can be selected
first selected card reveals and highlights
second selected card reveals and triggers validation
matched cards remain revealed / locked
mismatched cards preview briefly and flip back
additional selection is disabled during pair resolution
```

Do not allow:

```text
same card selected twice
matched card selected again
extra card taps while resolving pair
card taps while paused
card taps after round complete
```

---

## Match Validation

Validation flow:

```text
Student selects first card
→ reveal card
→ selected_card_ids count = 1
→ student selects second card
→ reveal card
→ disable additional input
→ attempts + 1
→ total_attempts + 1
→ compare matchKey or pairId
→ if match, run Match Found Branch
→ if mismatch, run Not a Match / Gentle Retry Branch
```

Correct match behavior:

```text
cards glow softly
matched cards lock
educational explanation optional
XP awarded
pair progress updates
memory streak increases
cards remain visible
```

Incorrect match behavior:

```text
cards remain visible briefly
soft purple retry shimmer
no harsh sound
no XP deduction
no shame copy
cards flip back gently
memory practice continues
```

---

## Hint System

Hints should be optional and private.

Supported hint types may include:

```ts
type MemoryMatchHintType =
  | "brief_card_preview"
  | "highlight_unmatched_pair"
  | "highlight_category_group"
  | "show_possible_match_location"
  | "reduce_visual_clutter";
```

Hint flow:

```text
Student selects Hint
→ check if hint is available
→ hints_used + 1
→ select hint type
→ briefly preview or glow possible pair/category
→ show supportive copy
→ hint fades
→ continue active grid
```

Supportive copy:

```text
Here’s a small clue.
Look for the matching shape.
Try remembering where this card appeared.
```

Avoid:

```text
Easy Mode
Weak Mode
Bad Memory Help
Penalty warning
```

Hints should not shame the student.

---

## Combo / Streak System

Reward:

```text
consecutive correct matches
efficient recall
low mistake count
board completion
improvement over previous round
```

Suggested names:

```text
Memory Chain
Recall Streak
Pattern Master
Great Memory
```

Avoid:

```text
overhyped arcade intensity
leaderboard rivalry
public ranking
casino win streak styling
```

Memory streak is a private learning-progress signal.

---

## XP and Progression

Use competency XP, not currency.

Award XP for:

```text
correct matches
low mistake count
board completion
educational mastery
combo / memory streaks
improvement over previous rounds
new personal best
```

Do not deduct XP.

Example XP:

```text
simple match: 5 XP
advanced match: 10 XP
complete board: 20 XP
low mistake bonus: 15 XP
memory streak bonus: 10 XP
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
treasure reward
jackpot
```

XP is educational progress, not money or currency.

---

## Round Structure

Default round:

```text
complete all matches in board
```

Optional later:

```text
challenge boards
timed mastery mode
sequence memory mode
category mastery boards
```

Include:

```text
Start
Pause
Resume
Restart Round
End Round
Play Again
Return to Gaming
```

Avoid time pressure for K–2.

Do not use harsh timers or aggressive penalties.

---

## Assist Settings Integration

Memory Match should consume shared Accessibility / Assist Controls.

Relevant settings:

```text
soundEnabled
reducedMotion
highContrast
largerCards
fewerCards
showHints
longerPreview
practiceWithoutTimer
visualSupport
touchFriendlyControls
```

Setting effects:

```text
Larger Cards → increase card size and spacing
Fewer Cards → reduce pair count or grid size
Show Hints → enable hint button / hint preview
Longer Preview → increase mismatch preview and hint preview duration
Reduced Motion → disable animated flips and use static reveal
High Contrast → strengthen card borders, card faces, focus rings, selected states, matched states, and hint cues
Practice Without Timer → hide or disable timer pressure
Visual Support → strengthen selected, matched, mismatch, and hint cues
Touch-Friendly Controls → increase tap target size and spacing
Sound → mute/unmute Memory Match sound hooks
```

Assist use should never shame the student.

Do not show assist use publicly.

Do not use labels like:

```text
Easy Mode
Weak Mode
Bad Memory
Slow Learner
Remedial Mode
Disabled Mode
```

---

## Pause / Resume Behavior

Pause flow:

```text
User clicks Pause
→ Shared Game Shell sets isPaused = true
→ Memory Match freezes input
→ pause card flip timers
→ pause hint preview timers
→ pause mismatch preview timers
→ pause round timer if used
→ show shared pause modal
```

Resume flow:

```text
isPaused = false
→ resume timers
→ re-enable input if not resolving pair
→ preserve selected cards / grid state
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

Pause should not hide or reshuffle the current grid unless Restart Round is selected.

---

## End Round / Summary Flow

At round end:

```text
all pairs found OR round goal complete
→ stop card input
→ stop timers
→ calculate XP earned
→ calculate accuracy
→ calculate best memory streak
→ calculate average match time
→ build Memory Match game_specific_stats
→ build SkillGameRoundResult
→ show XP / Round Summary System
→ attempt Supabase save
```

Recommended stats:

```ts
type MemoryMatchRoundStats = {
  pairs_found: number;
  matches: number;
  mismatches: number;
  attempts: number;
  accuracy: number;
  memory_accuracy?: number;
  hints_used: number;
  hint_usage?: number;
  current_memory_streak: number;
  best_memory_streak: number;
  combo_chain_length?: number;
  fastest_match_time?: number;
  average_match_time?: number;
  average_completion_time?: number;
  average_attempts_per_match?: number;
  largest_grid_completed?: string;
  grid_size?: string;
  pair_count?: number;
  card_theme?: string;
  categories_completed?: string[];
  mastered_categories?: string[];
  mastered_pair_types?: string[];
  assist_mode_used?: boolean;
  assist_settings_used?: boolean;
  grade_level?: string;
};
```

Recommended round result:

```ts
type MemoryMatchRoundResult = {
  game_key: "memory_match";
  grade_level?: string;
  xp_earned: number;
  accuracy?: number;
  total_correct: number;
  total_attempts: number;
  best_streak: number;
  game_specific_stats: MemoryMatchRoundStats;
};
```

---

## Supabase Integration

Use existing logged-in user profile and existing helper functions where possible.

Existing or expected helpers may include:

```text
getUserGameProgress(userId, "memory_match")
saveUserGameProgress(userId, "memory_match", progressData)
awardXP(userId, "memory_match", amount, reason)
calculateLevelFromXP(xp)
```

Save after completed round:

```text
user_id
game_key: memory_match
grade_level
xp
level
best_score
total_sessions
total_matches
total_attempts
accuracy
memory_accuracy
current_difficulty
best_streak
mastered_categories
mastered_pair_types
game_specific_stats
updated_at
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
soft card flip
gentle sparkle tone
calm confirmation tone
light puzzle completion sound
soft classroom chime
gentle paper-card tap
warm hint bell
subtle ambient music
```

Avoid:

```text
casino sounds
slot-machine sounds
loud buzzer sounds
coin sounds
gem sounds
cash register sounds
poker chip sounds
gambling-table shuffle sounds
jackpot sounds
loot chest sounds
leaderboard fanfare
crowd applause pressure
combat sounds
weapon sounds
scary sounds
shame-based audio
```

Audio should feel:

```text
calm
thoughtful
rewarding
educational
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

Use the Memory Match animation notes.

Core expectations:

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
```

Avoid:

```text
casino dealing animations
poker-style card flips
slot-machine flipping
jackpot effects
coin/gem/cash effects
combat hit effects
screen shake
rapid flashing
harsh red failure UI
Game Over screens
dark/scary mood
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
touch-friendly cards
mouse-friendly cards
scalable card sizes
avoid tiny text
avoid time pressure for K–2
clear focus states
keyboard navigation optional
non-color-only feedback
```

Assist options:

```text
Larger Cards
Fewer Cards
Longer Preview
Simplified Educational Categories
Show Hints
Practice Without Timer
Reduced Motion
High Contrast
Visual Support
Touch-Friendly Controls
```

Do not shame students for using assist modes.

Do not reduce XP because assist settings were used unless existing product policy explicitly requires it.

---

## Achievements

Use existing achievement helper if available.

Suggested achievements:

```text
first_match_board_completed
memory_chain_master
vocabulary_connector
fraction_match_expert
recall_guardian
memory_master_level_1
pattern_master
great_memory_streak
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

Do not build a complex physics/game engine.

Do not build casino/card-table logic or gambling systems.

Keep code modular and easy to extend.

Recommended architecture:

```text
MemoryMatchGame
CardGrid
MatchCard
MatchPairEngine
MatchInstructionPanel
ComboTracker
MemoryStreakTracker
RoundSummary
useMemoryMatchEngine
```

Only create these components if they fit the existing repo structure.

If existing shared components already cover some responsibilities, reuse them.

Do not create Keyboard Coach or a keyboard panel.

---

## MVP Scope

MVP should include:

```text
/gaming/memory-match route
Gaming Hub card
grade-based pair dataset
reusable match-pair engine
responsive card grid
ready/start state
face-down card rendering
card click/tap reveal
first card selected state
second card validation
correct match lock state
incorrect match gentle retry / flip-back
attempt tracking
accuracy tracking
pairs found tracking
memory streak tracking
XP awarding
round summary
Supabase save attempt
fail-soft save copy
pause/resume
assist settings consumption
larger cards support
fewer cards support
longer preview support
show hints support
reduced motion support
high contrast support
sound hooks or safe stubs
```

Do not overbuild:

```text
multiplayer
public rankings
teacher dashboards
inventory systems
shops
loot systems
casino systems
gambling mechanics
poker logic
slot-machine visuals
custom auth/profile/progress systems
advanced procedural board generation
```

---

## Guardrails

Do not add:

```text
Keyboard Coach
keyboard panel
duplicate top bar
duplicate assist panel
duplicate round summary
new auth/profile/progress systems
casino card-table styling
poker cards
playing-card suits
gambling imagery
coins
gems
cash
wallet
store/shop
loot chest
public leaderboard
ranking
chat
combat UI
weapons/enemies
jackpot effects
slot machine visuals
harsh red failure UI
Game Over failure screen
XP deduction for mismatches
shame-based feedback
dark/scary mood
raw backend errors shown to students
cash register sounds
casino sounds
coin pickup sounds
poker chip sounds
slot-machine sounds
loot chest sounds
leaderboard fanfare
crowd applause pressure
loud buzzer
failure/shame sounds
combat sounds
scary sounds
```

---

## Testing Checklist

After implementation, run the project’s existing lint/type/build/test commands if available.

Verify:

### Route / Hub

* [ ] `/gaming/memory-match` loads.
* [ ] Memory Match card appears on Gaming Hub.
* [ ] Back to Gaming works.
* [ ] Shared Game Shell is used where available.

### Grade Difficulty

* [ ] Grade selector changes educational complexity.
* [ ] Kindergarten uses simple picture/shape/color/letter matching.
* [ ] 1st grade uses sight words, picture-to-word, and beginning sounds.
* [ ] 2nd grade uses vocabulary, equations, simple definitions, and sequencing pairs.
* [ ] 3rd grade uses multiplication, grammar relationships, science vocabulary, and context clues.
* [ ] 4th/5th grade uses fractions/decimals, paragraph concepts, evidence matching, academic vocabulary, STEM/coding relationships, or inference relationships.
* [ ] Difficulty remains fair for touch and mouse users.

### Gameplay

* [ ] Bright classroom-card scene appears.
* [ ] Card grid appears.
* [ ] Cards are face-down initially.
* [ ] Card flipping/reveal works smoothly.
* [ ] First card selected state works.
* [ ] Second card triggers validation.
* [ ] Match detection works correctly.
* [ ] Correct matches remain revealed/locked.
* [ ] Incorrect matches preview briefly and flip back.
* [ ] Additional clicks are disabled while resolving a pair.
* [ ] The same card cannot be selected twice.
* [ ] Attempts update.
* [ ] Accuracy updates.
* [ ] Pairs found updates.
* [ ] Memory streak updates.
* [ ] Hints work if enabled.
* [ ] XP is awarded.
* [ ] XP is not deducted.

### Shared Systems

* [ ] Shared Game Shell owns the top bar.
* [ ] Shared pause modal is used if available.
* [ ] Shared assist panel is used if available.
* [ ] Shared XP / Round Summary is used if available.
* [ ] No duplicate top bar appears.
* [ ] No duplicate assist panel appears.
* [ ] No duplicate round summary appears.
* [ ] Keyboard Coach does not appear.
* [ ] No keyboard panel appears.

### XP / Summary / Save

* [ ] XP is awarded for matches and board completion.
* [ ] Accuracy is calculated.
* [ ] Best memory streak is tracked.
* [ ] Game-specific stats are passed to summary.
* [ ] Shared round summary appears.
* [ ] Progress attempts to save to Supabase.
* [ ] Game continues if Supabase save fails.
* [ ] “Progress will sync when available.” appears if save fails.
* [ ] Raw backend errors are not shown.

### Accessibility

* [ ] Larger Cards works or is safely stubbed.
* [ ] Fewer Cards works or is safely stubbed.
* [ ] Longer Preview works or is safely stubbed.
* [ ] Show Hints works or is safely stubbed.
* [ ] Reduced Motion works or is safely stubbed.
* [ ] High Contrast works or is safely stubbed.
* [ ] Practice Without Timer works or is safely stubbed.
* [ ] Visual Support works or is safely stubbed.
* [ ] Touch-Friendly Controls works or is safely stubbed.
* [ ] Sound toggle works or is safely stubbed.
* [ ] Touch users can reasonably play.
* [ ] Mouse users can reasonably play.
* [ ] Layout works on desktop and tablet sizes.
* [ ] K–2 avoids harsh time pressure.

### Sound

* [ ] Sounds are optional.
* [ ] Sound toggle mutes Memory Match sounds.
* [ ] No coin sounds.
* [ ] No gem sounds.
* [ ] No cash register sounds.
* [ ] No casino sounds.
* [ ] No poker chip sounds.
* [ ] No gambling-table shuffle sounds.
* [ ] No slot-machine sounds.
* [ ] No jackpot sounds.
* [ ] No loot chest sounds.
* [ ] No leaderboard/crowd applause sounds.
* [ ] No loud buzzer sounds.
* [ ] No failure/shame sounds.
* [ ] Visual feedback still works with sound off.

### Guardrails

* [ ] No monetization language.
* [ ] No coins/gems/cash.
* [ ] No store/shop.
* [ ] No loot chest.
* [ ] No leaderboard/ranking.
* [ ] No chat/messaging.
* [ ] No combat UI.
* [ ] No weapons/enemies.
* [ ] No casino card-table styling.
* [ ] No poker cards.
* [ ] No playing-card suits.
* [ ] No gambling imagery.
* [ ] No jackpot effects.
* [ ] No slot-machine visuals.
* [ ] No harsh red failure UI.
* [ ] No Game Over failure screen.
* [ ] No shame-based feedback.
* [ ] No XP deduction for mismatches.
* [ ] No duplicate shared systems.
* [ ] No Keyboard Coach or keyboard panel.

If any commands fail, summarize:

1. what failed
2. why it failed
3. what was fixed
4. what still needs human review

---

## Deliverable

Deliver a working or refined Memory Match MVP that:

```text
loads at /gaming/memory-match
appears in the Gaming Hub
uses the shared game architecture
uses shared assist controls
uses shared XP / Round Summary
uses Supabase save helpers if available
does not use Keyboard Coach or a keyboard panel
supports grade-scaled educational matching
supports a reusable card pair architecture
supports a responsive card grid
supports card reveal / flip behavior
supports match and mismatch feedback
supports hints where practical
tracks pairs found, attempts, accuracy, and memory streak
handles mismatch supportively
uses XP as educational progress
supports reduced motion/high contrast/larger cards/fewer cards/longer preview/show hints where practical
saves progress fail-soft
avoids monetization/social/combat/casino/poker/gambling/harsh-failure patterns
```

Prioritize:

```text
educational association
readability
calm rewarding gameplay
memory recall
card-state clarity
accessibility
maintainability
reusable architecture
```

Over:

```text
flashy arcade behavior
gambling-style reward loops
casino card motion
excessive visual complexity
strict speed pressure
public scoring
punishment mechanics
unnecessary new systems
```

```
```
