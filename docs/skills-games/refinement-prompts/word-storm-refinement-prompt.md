````markdown
# Word Storm Refinement Prompt

**File:** `/docs/skills-games/refinement-prompts/word-storm-refinement-prompt.md`  
**Game:** Word Storm  
**Module:** Sage Quest Kids – Skills  
**Prompt Type:** Codex refinement prompt  
**Purpose:** Refine or complete the Word Storm falling-word typing game using the existing Sage Quest Kids codebase, shared systems, and prepared implementation-support assets.

---

## Codex Prompt

You are working inside the existing Sage Quest Kids application.

Goal:

Refine or complete the **Word Storm** Skills Module game.

Word Storm is a K–5 educational falling-word typing game where words drift and fall through a magical word-weather sky. Students type words to clear, stabilize, or complete them before they reach the bottom.

The game helps students improve:

- typing fluency
- keyboard familiarity
- spelling
- vocabulary recognition
- reaction timing
- typing accuracy
- reading speed
- word decoding

Word Storm should feel like a modern educational arcade typing experience, but it must stay calm, readable, accessible, child-safe, and original.

Do not copy existing typing games, brands, UI, audio, or art.

---

## Important Architecture Rules

Do not rebuild the entire app.

Do not create a new authentication system.

Do not create a new profile system.

Do not create a new progress backend.

Do not create a separate Keyboard Coach.

Do not create a duplicate top bar, pause modal, assist panel, round summary, or save-status system if shared versions already exist.

Use existing shared systems wherever available:

```text
Shared Game Shell
Keyboard Coach
Accessibility / Assist Controls
XP / Round Summary System
Supabase Progress Layer
Gaming Hub
grade selector
existing user profile
existing Supabase helpers
existing XP/progression helpers
existing styling/design system
````

If Word Storm already exists in the repo, refine it instead of replacing it wholesale.

---

## Primary Route

Create, complete, or refine:

```text
/gaming/word-storm
```

The game should be reachable from the existing Gaming Hub.

---

## Gaming Hub Integration

Add or verify the Word Storm card in the Gaming Hub.

Game card:

```text
Title: Word Storm
Description: Type words before they drift through the storm and stabilize the learning environment.
Skills: Typing fluency, spelling, vocabulary, reaction timing
Recommended grades: K–5
```

The card should use the existing Gaming Hub card pattern.

Do not create a separate hub or route system.

---

## Primary Asset References

Use these implementation-support assets:

```text
/assets/skills/word-storm/background.png
/assets/skills/word-storm/sprite-sheet.png
/assets/skills/word-storm/ui-state-sheet.png
/assets/skills/word-storm/interaction-state-diagram.png
/assets/skills/word-storm/asset-manifest.md
/assets/skills/word-storm/animation-notes.md
/assets/skills/word-storm/sound-notes.md
/assets/skills/word-storm/reference/README.md
```

These assets are planning/reference materials. Do not force exact pixel-perfect recreation unless the current project architecture supports it.

Use the written notes and manifest as the stronger source of truth when visual assets conflict with implementation constraints.

---

## Related Shared-System References

Use these shared-system specs if they exist:

```text
/docs/skills-games/shared-systems/shared-game-shell-spec.md
/docs/skills-games/shared-systems/keyboard-coach-spec.md
/docs/skills-games/shared-systems/accessibility-assist-controls-spec.md
/docs/skills-games/shared-systems/xp-round-summary-system-spec.md
/docs/skills-games/shared-systems/supabase-progress-layer-spec.md
```

---

## Existing Original Prompt Reference

The original build prompt established these core requirements:

```text
/docs/skills-games/initial-build-prompts/Game-13-Word-Storm.md
```

If this exact file path does not exist, use the available original Word Storm prompt content in the repo or the current planning docs.

Preserve the original intent:

* K–5 falling-word typing game
* grade-scaled word difficulty
* Keyboard Coach integration
* XP/progression
* Supabase save behavior
* accessibility support
* sound toggle
* no coins/gems/cash
* no store/shop
* no public leaderboard
* no chat
* no harsh punishment

---

## Core Product Concept

Words appear in a magical word-weather environment and slowly drift or fall downward.

Students type the active word to:

* stabilize the word
* clear the word
* calm the storm
* build typing fluency
* practice spelling and vocabulary
* earn XP as learning progress

The game should feel:

```text
exciting
smooth
readable
educational
magical
supportive
calm arcade
```

It should not feel:

```text
violent
combat-heavy
scary
overly stressful
visually chaotic
punitive
casino-like
```

---

## Core Gameplay Loop

Implement or refine this loop:

```text
Student enters /gaming/word-storm
→ Shared Game Shell loads
→ user/profile/progress context loads
→ grade context is resolved
→ assist settings load
→ Keyboard Coach settings load
→ Word Storm dataset loads
→ Ready state appears
→ student starts round
→ first word is selected
→ word splits into letters
→ current target key is sent to Keyboard Coach
→ falling word appears
→ student types key
→ Word Storm validates input
→ correct key advances typed progress
→ incorrect key triggers gentle retry
→ missed word triggers supportive retry/miss state
→ completed word awards XP/progress credit
→ next word appears or round ends
→ XP / Round Summary appears
→ Supabase Progress Layer saves round result
```

Important:

```text
Word Storm validates input.
Keyboard Coach only renders guidance.
```

---

## Shared-System Ownership

### Word Storm owns

```text
falling-word gameplay
word selection
word movement
active target word
typed progress
input validation
correct/retry/missed word states
word completion
Word Storm game-specific stats
```

### Shared Game Shell owns

```text
route wrapper
top bar
Back to Gaming
grade context display
XP/accuracy/streak placement
sound control
assist access
pause access
pause modal
summary placement where applicable
```

### Keyboard Coach owns

```text
bottom keyboard overlay
target key highlight
home-row guidance
finger/path guidance
Keyboard Coach display mode
Keyboard Coach reduced-motion behavior
```

### Accessibility / Assist Controls owns

```text
Slower Mode
Larger Letters
Reduced Motion
High Contrast
Sound
Reduced Simultaneous Targets
Keyboard Coach settings access
preference saving if supported
```

### XP / Round Summary System owns

```text
Round Complete summary
XP Earned
Level Progress
Accuracy
Best Streak
Correct / Attempts
game-specific stats display
Play Again
Return to Gaming
save status display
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

Expected layout:

### Top Bar

Should come from Shared Game Shell if available.

Include or support:

```text
Back to Gaming
Word Storm
Grade
XP
Accuracy
Streak
Sound
Assist
Pause
```

Optional if existing system supports it:

```text
Storm meter
Combo meter
```

Do not create duplicate top bars.

### Main Game Area

Word Storm owns this area.

Include:

```text
magical word-weather background
falling/drifting word containers
active target word highlight
typed progress panel
current word prompt
gentle feedback messages
```

### Keyboard Coach Area

Use the shared Keyboard Coach.

Expected:

```text
one integrated bottom Keyboard Coach overlay
active key highlight
home-row guidance
finger/path guidance if enabled
```

Do not create a separate right-side keyboard.

Do not duplicate keyboard guidance.

### End-of-Round Summary

Use XP / Round Summary System if available.

Include:

```text
XP earned
Words completed
Accuracy
Best streak
Correct / Attempts
Level Progress
Word Storm stats
Play Again
Return to Gaming
Progress saved.
Progress will sync when available.
```

---

## Visual Direction

Use the prepared Word Storm visual direction:

```text
deep navy background
magical twilight sky
storm blue
sky blue
teal wind ribbons
soft purple retry/assist states
lime success glow
white/slate rounded panels
warm orange sync-later/fail-soft status only
soft cloud/wind details
readable falling word containers
```

Avoid:

```text
scary lightning
angry clouds
tornado destruction
horror storm mood
combat UI
weapons
explosions
coins
gems
cash
wallet
store/shop
public leaderboard
ranking
chat
harsh red failure UI
```

---

## Word Movement System

Words may:

```text
drift downward
float diagonally
sway slightly
pulse softly
fade softly when complete
```

Movement must be:

```text
smooth
readable
predictable
grade-appropriate
accessible
```

Avoid:

```text
erratic bouncing
teleporting
impossible movement
spinning word containers
fast zigzags
overlapping too many words
```

For MVP:

```text
one primary active target word at a time
optional non-active decorative or upcoming words if readable
```

---

## Grade-Based Difficulty

Use grade context to select words and difficulty.

### Kindergarten

Use:

```text
single letters
very short words
large readable text
slow fall speed
few simultaneous words
no timer pressure where practical
```

Examples:

```text
A
B
cat
sun
map
```

### 1st Grade

Use:

```text
short sight words
simple vocabulary
very slow movement
```

Examples:

```text
jump
tree
fish
play
```

### 2nd Grade

Use:

```text
medium words
simple academic vocabulary
slightly more simultaneous words
```

Examples:

```text
planet
bridge
number
winter
```

### 3rd Grade

Use:

```text
larger vocabulary
sentence fragments if supported
grammar categories if supported
moderate speed
```

Examples:

```text
adjective
fraction
science
follow map
```

### 4th Grade

Use:

```text
advanced vocabulary
context-based words
faster flow
multiple targets only if readable
```

Examples:

```text
evidence
multiply
ecosystem
coordinate
```

### 5th Grade

Use:

```text
academic vocabulary
coding/science terms
complex typing sequences
higher fluency expectations
```

Examples:

```text
hypothesis
equivalent
variable
inference
algorithm
```

Do not spike difficulty suddenly.

---

## Educational Modes

Support or safely stub reusable educational modes:

```text
sight_words
vocabulary
spelling
math_terms
science_terms
coding_terms
grammar_words
sentence_fragments
category_filtering
```

Future examples:

```text
Type only the nouns.
Type all multiplication words.
Type the science vocabulary.
```

For MVP, basic vocabulary/grade-scaled word mode is acceptable if mode architecture is ready for extension.

---

## Word Object Structure

Use or adapt this shape:

```ts
type WordStormCategory =
  | "sight_words"
  | "vocabulary"
  | "spelling"
  | "math_terms"
  | "science_terms"
  | "coding_terms"
  | "grammar_words"
  | "sentence_fragments"
  | "category_filtering";

type WordStormDifficulty = "easy" | "medium" | "hard";

type WordStormMovementPattern =
  | "gentle_fall"
  | "diagonal_drift"
  | "soft_sway"
  | "straight_fall";

type WordStormWord = {
  grade_level: number;
  category: WordStormCategory;
  word: string;
  speed: number;
  movement_pattern: WordStormMovementPattern;
  xp_value: number;
  difficulty: WordStormDifficulty;
};
```

Example:

```ts
const exampleWord: WordStormWord = {
  grade_level: 2,
  category: "vocabulary",
  word: "bridge",
  speed: 1.1,
  movement_pattern: "gentle_fall",
  xp_value: 10,
  difficulty: "easy"
};
```

---

## Falling Word Object

Use or adapt:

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

## Typing Input System

Typing should:

```text
target the active word
support partial matching
highlight active target word
show typed progress
support correction/backspace if current app pattern allows
transition smoothly between words
```

Validation:

```text
Student types key
→ normalize key
→ total_attempts + 1
→ compare key to current target letter
→ correct?
```

Correct input:

```text
mark letter correct
add to typed progress
advance current letter index
update streak
update Keyboard Coach target
award progress credit
```

Incorrect input:

```text
keep same active word
keep same current letter index
show gentle retry feedback
keep Keyboard Coach on same key
do not deduct XP
allow retry
```

Friendly retry copy:

```text
Almost — try the highlighted key.
```

Avoid:

```text
Wrong
Failed
Bad typing
Too slow
Game Over
You Lost
```

---

## Correct Key Branch

Correct key should:

```text
mark letter correct
increment total_correct
increment current_streak
update best_streak
add letter to typed progress
show lime success glow
award small XP/progress credit
advance current letter index
send next target key to Keyboard Coach
```

If no more letters remain:

```text
Word Complete
```

---

## Retry / Incorrect Key Branch

Incorrect key should:

```text
show soft purple/blue retry shimmer
keep same active word
keep same target letter
keep same Keyboard Coach target
allow retry
not deduct XP
not show harsh failure
```

Streak may reset or pause depending existing product pattern, but avoid shame-based language.

---

## Missed Word Branch

When a word reaches the bottom:

```text
show gentle cloud poof / wind swirl
increment missed_words
no XP deduction
show “Keep going — try that word again.”
retry same word or select next word
```

Recommended MVP:

```text
retry same word once if student has not completed it
if repeated misses, offer easier pacing or continue to next word without shame
```

Missed words are retry moments, not failure states.

---

## Word Complete Flow

When all letters are complete:

```text
words_completed + 1
words_typed + 1
award word XP
update accuracy
update average response time
add word to practiced words
optional pronunciation hook
play word-complete animation
load next word or end round
```

Friendly copy:

```text
Great job!
You built the word.
```

---

## Combo / Streak System

Reward:

```text
consistency
fluency
rhythm
improvement
```

Do not reward perfectionism in a punitive way.

Suggested names:

```text
Storm Stabilizer
Signal Chain
Word Flow Combo
```

Combo visuals should be gentle:

```text
soft glow increase
environment calming
wind sparkle
constellation effects
```

Avoid:

```text
aggressive flashing
casino effects
overwhelming VFX
leaderboard framing
```

---

## XP and Progression

Use competency XP, not currency.

Award XP for:

```text
correctly typed words
combo streaks
typing accuracy
completing rounds
category mastery
improvement over previous sessions
```

Do not deduct XP.

Example XP values:

```text
short word: 3 XP
medium word: 5 XP
advanced vocabulary: 10 XP
combo bonus: 10 XP
complete round: 15 XP
high accuracy bonus: 15 XP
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
```

---

## Round Structure

Default round:

```text
60–90 seconds
```

Younger grades:

```text
slower rounds
fewer simultaneous words
less timer pressure
```

Round supports:

```text
Start
Pause
Resume
Restart Round
End Round
Play Again
Return to Gaming
```

---

## Assist Settings Integration

Word Storm should consume shared Accessibility / Assist Controls.

Relevant settings:

```text
soundEnabled
reducedMotion
highContrast
largerLetters
slowerMode
reducedSimultaneousTargets
keyboardCoachEnabled
keyboardCoachMode
showHomeRow
showFingerGuidance
showPathHint
```

Setting effects:

```text
Slower Mode → slower falling words
Larger Letters → larger word text and typed progress
Reduced Motion → simplified drift, no sway, fewer particles
High Contrast → stronger word borders and clearer text
Reduced Simultaneous Targets → fewer active falling words
Keyboard Coach Mode → shared Keyboard Coach display mode
Sound → mute/unmute Word Storm sound hooks
```

Assist use should never reduce XP.

Do not show assist use publicly.

Do not call settings Easy Mode, Weak Mode, Bad at Typing, or Remedial Mode.

---

## Keyboard Coach Integration

Use the shared Keyboard Coach overlay.

Requirements:

```text
highlight active target letters
support home-row guidance
support finger/path guidance
support Full / Compact / Minimal / Hidden modes
support hide/show
support reduced motion
support high contrast
```

Important:

```text
Word Storm validates input.
Keyboard Coach only renders guidance.
```

Do not create duplicate keyboard panels.

Do not show a separate right-side Keyboard Coach.

---

## Pause / Resume Behavior

Pause flow:

```text
User clicks Pause
→ Shared Game Shell sets isPaused = true
→ Word Storm freezes falling words
→ pause timer
→ disable gameplay input
→ show shared pause modal
```

Resume flow:

```text
isPaused = false
→ resume timer
→ resume falling words
→ re-enable input
→ keep Keyboard Coach in correct state
```

Restart:

```text
reset current round state
return to Ready or start new round
```

Exit:

```text
cleanup temporary game state
clear Keyboard Coach target
navigate to Gaming Hub
```

---

## End Round / Summary Flow

At round end:

```text
stop word spawning
freeze/fade remaining words
calculate XP earned
calculate accuracy
calculate best streak
build Word Storm game_specific_stats
build SkillGameRoundResult
show XP / Round Summary System
attempt Supabase save
```

Recommended Word Storm stats:

```ts
type WordStormRoundStats = {
  words_completed: number;
  words_typed: number;
  missed_words: number;
  longest_word?: string;
  average_response_time?: number;
  average_typing_speed?: number;
  total_correct: number;
  total_attempts: number;
  best_streak: number;
  current_streak: number;
  combo_chain_length?: number;
  vocabulary_accuracy?: number;
  category_completion_rate?: number;
  keyboard_coach_used?: boolean;
  keyboard_coach_mode?: "full" | "compact" | "minimal" | "hidden";
  assist_settings_used?: boolean;
  grade_level?: string;
};
```

Recommended round result:

```ts
type WordStormRoundResult = {
  game_key: "word_storm";
  grade_level?: string;
  xp_earned: number;
  accuracy?: number;
  total_correct: number;
  total_attempts: number;
  best_streak: number;
  game_specific_stats: WordStormRoundStats;
};
```

---

## Supabase Integration

Use existing logged-in user profile and existing helper functions where possible.

Existing or expected helpers may include:

```text
getUserGameProgress(userId, "word_storm")
saveUserGameProgress(userId, "word_storm", progressData)
awardXP(userId, "word_storm", amount, reason)
calculateLevelFromXP(xp)
```

Save after completed round:

```text
user_id
game_key: word_storm
grade_level
xp
level
best_score
total_sessions
total_correct
total_attempts
accuracy
current_difficulty
best_combo
mastered_categories
mastered_words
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

Allowed:

```text
soft wind ambience
gentle signal tone
calm synth pulse
light sparkle
soft typing confirmation
calm completion tone
cloud puff
soft page flutter
```

Avoid:

```text
combat sounds
explosions
buzzer sounds
coin sounds
cash register sounds
casino sounds
jackpot sounds
scary thunder
failure sting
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

Use the Word Storm animation notes.

Core expectations:

```text
falling words are readable
active target word is obvious
typed progress is clear
correct feedback is positive and subtle
retry feedback is gentle
missed words feel like retry moments
word completion feels rewarding without coins/gems/cash
pause freezes gameplay
assist settings apply immediately where safe
reduced motion is respected
high contrast improves readability
```

Avoid:

```text
scary storm flashes
screen shake
rapid flashing
chaotic movement
coin/gem/cash reward effects
casino-style animation
Game Over screens
failure explosions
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
avoid rapid flashing
avoid overwhelming screen clutter
avoid time pressure for K–1 where practical
touch-friendly buttons
clear focus states
```

Assist options:

```text
slower word speed
larger words
simplified vocabulary if supported
reduced simultaneous words
Keyboard Coach always visible
reduced motion
high contrast
```

Do not shame students for using assist modes.

Do not reduce XP because assist settings were used.

---

## Achievements

Use existing achievement helper if available.

Suggested achievements:

```text
first_storm_completed
word_flow_master
signal_stabilizer
vocabulary_guardian
typing_tempest_level_1
combo_streak_25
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

Keep code modular and easy to extend.

Recommended architecture:

```text
WordStormGame
StormEnvironment
FallingWord
TypingInputPanel
ComboMeter
StormProgress
useWordStormEngine
```

Only create these components if they fit the existing repo structure.

If existing shared components already cover some of these responsibilities, reuse them.

---

## MVP Scope

MVP should include:

```text
/gaming/word-storm route
Gaming Hub card
grade-based word dataset
ready/start state
falling word gameplay loop
one primary active word at a time
typed progress display
Keyboard Coach integration
correct key handling
gentle retry handling
missed word handling
word completion handling
XP/streak/accuracy tracking
round timer or word goal
pause/resume
assist settings consumption
reduced motion behavior
high contrast behavior
shared round summary
Supabase save attempt
fail-soft save copy
sound hooks or safe stubs
```

Do not overbuild advanced category modes, complex storm meters, AI vocabulary, teacher dashboards, or custom achievements unless existing systems already support them.

---

## Guardrails

Do not add:

```text
duplicate Keyboard Coach
duplicate top bar
duplicate assist panel
duplicate round summary
new auth/profile/progress systems
coins
gems
cash
wallet
store/shop
public leaderboard
ranking
chat
combat UI
scary storm failure screen
harsh red failure UI
XP deduction for mistakes
shame-based feedback
raw backend errors shown to students
cash register sounds
casino sounds
coin pickup sounds
buzzer failure sounds
```

---

## Testing Checklist

After implementation, run the project’s existing lint/type/build/test commands if available.

Verify:

### Route / Hub

* [ ] `/gaming/word-storm` loads.
* [ ] Word Storm card appears on Gaming Hub.
* [ ] Back to Gaming works.
* [ ] Shared Game Shell is used where available.

### Grade Difficulty

* [ ] Grade selector changes vocabulary difficulty.
* [ ] Kindergarten uses simple slow words.
* [ ] 1st grade uses short sight words.
* [ ] 2nd grade uses medium simple words.
* [ ] 3rd grade uses larger vocabulary.
* [ ] 4th/5th grade uses advanced vocabulary.
* [ ] Difficulty scaling remains gradual.

### Gameplay

* [ ] Word movement remains readable.
* [ ] Only one active target word is primary for MVP.
* [ ] Typing targeting works correctly.
* [ ] Correct key advances typed progress.
* [ ] Incorrect key allows retry.
* [ ] Missed word does not create harsh failure.
* [ ] Word complete increments stats and XP.
* [ ] Round ends correctly.

### Keyboard Coach

* [ ] Shared Keyboard Coach is used.
* [ ] Active target key is highlighted.
* [ ] Keyboard Coach updates after correct input.
* [ ] Keyboard Coach keeps same key after incorrect input.
* [ ] Keyboard Coach can be hidden/changed if supported.
* [ ] No duplicate keyboard appears.

### XP / Summary / Save

* [ ] XP is awarded.
* [ ] XP is not deducted.
* [ ] Accuracy is calculated.
* [ ] Best streak is tracked.
* [ ] Word Storm stats are passed to summary.
* [ ] Shared round summary appears.
* [ ] Progress attempts to save to Supabase.
* [ ] Game continues if Supabase save fails.
* [ ] “Progress will sync when available.” appears if save fails.
* [ ] Raw backend errors are not shown.

### Accessibility

* [ ] Assist options work or are safely stubbed.
* [ ] Reduced Motion works or is safely stubbed.
* [ ] High Contrast works or is safely stubbed.
* [ ] Larger Letters works or is safely stubbed.
* [ ] Slower Mode works or is safely stubbed.
* [ ] Reduced Simultaneous Targets works or is safely stubbed.
* [ ] Sound toggle works or is safely stubbed.
* [ ] Layout works on desktop and tablet sizes.
* [ ] K–1 avoids harsh time pressure where practical.

### Sound

* [ ] Sounds are optional.
* [ ] Sound toggle mutes Word Storm sounds.
* [ ] No coin sounds.
* [ ] No cash register sounds.
* [ ] No casino sounds.
* [ ] No harsh buzzer sounds.
* [ ] No scary thunder crash.
* [ ] Visual feedback still works with sound off.

### Guardrails

* [ ] No monetization language.
* [ ] No coins/gems/cash.
* [ ] No store/shop.
* [ ] No leaderboard/ranking.
* [ ] No chat/messaging.
* [ ] No combat UI.
* [ ] No scary storm failure screen.
* [ ] No harsh red failure UI.
* [ ] No shame-based feedback.
* [ ] No XP deduction for mistakes.
* [ ] No duplicate shared systems.

If any commands fail, summarize:

1. what failed
2. why it failed
3. what was fixed
4. what still needs human review

---

## Deliverable

Deliver a working or refined Word Storm MVP that:

```text
loads at /gaming/word-storm
appears in the Gaming Hub
uses the shared game architecture
uses shared Keyboard Coach
uses shared assist controls
uses shared XP / Round Summary
uses Supabase save helpers if available
supports grade-scaled vocabulary
supports falling-word typing gameplay
tracks XP, accuracy, streak, and Word Storm stats
handles correct/retry/missed word states supportively
supports reduced motion/high contrast/larger letters/slower mode where practical
saves progress fail-soft
avoids monetization/social/harsh failure patterns
```

Prioritize:

```text
educational fluency
readability
calm arcade flow
maintainability
accessibility
reusable architecture
```

Over:

```text
excessive difficulty
chaotic visuals
punishment mechanics
unnecessary new systems
```

```
```
