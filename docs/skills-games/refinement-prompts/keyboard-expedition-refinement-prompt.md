````markdown
# Keyboard Expedition Refinement Prompt

**File:** `/docs/skills-games/refinement-prompts/keyboard-expedition-refinement-prompt.md`  
**Game:** Keyboard Expedition  
**Module:** Sage Quest Kids – Skills  
**Prompt Type:** Codex refinement prompt  
**Purpose:** Refine or complete the Keyboard Expedition typing adventure game using the existing Sage Quest Kids codebase, shared systems, and prepared implementation-support assets.

---

## Codex Prompt

You are working inside the existing Sage Quest Kids application.

Goal:

Refine or complete the **Keyboard Expedition** Skills Module game.

Keyboard Expedition is a K–5 educational keyboard navigation and typing adventure game where students explore a magical learning trail by pressing target keys, practicing home-row movement, following key paths, typing clues, completing route steps, reaching checkpoints, and completing expedition routes.

The game helps students improve:

- keyboard familiarity
- home-row confidence
- typing fluency
- directional typing
- vocabulary typing
- sentence typing
- reading comprehension integration
- instruction-following
- key-path movement from home row to target keys

Keyboard Expedition should feel adventurous, exploratory, structured, calm, readable, and supportive.

It should not feel combat-based, scary, loot-based, casino-like, overly stressful, or punitive.

Do not copy existing games, brands, UI, audio, or art.

---

## Important Architecture Rules

Do not rebuild the entire app.

Do not create a new authentication system.

Do not create a new profile system.

Do not create a new progress backend.

Do not create a separate Keyboard Coach.

Do not create a duplicate top bar, pause modal, assist panel, round summary, save-status system, or keyboard guide if shared versions already exist.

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
existing shared game components
````

If Keyboard Expedition already exists in the repo, refine it instead of replacing it wholesale.

---

## Primary Route

Create, complete, or refine:

```text
/gaming/keyboard-expedition
```

The game should be reachable from the existing Gaming Hub.

---

## Gaming Hub Integration

Add or verify the Keyboard Expedition card in the Gaming Hub.

Game card:

```text
Title: Keyboard Expedition
Description: Explore magical learning trails by practicing key paths, home-row movement, typing clues, and completing expedition routes.
Skills: Keyboarding, typing fluency, vocabulary, comprehension, instruction-following
Recommended grades: K–5
```

The original prompt described the game as exploring ancient ruins, caves, forests, hidden stations, observatories, hidden libraries, crystal caverns, expedition camps, and similar adventure scenes. Keep the adventurous spirit, but align the refined visual system to the prepared **magical learning trail / keyboard-path expedition** direction.

Do not create a separate hub or route system.

---

## Primary Asset References

Use these implementation-support assets:

```text
/assets/skills/keyboard-expedition/background.png
/assets/skills/keyboard-expedition/sprite-sheet.png
/assets/skills/keyboard-expedition/ui-state-sheet.png
/assets/skills/keyboard-expedition/interaction-state-diagram.png
/assets/skills/keyboard-expedition/asset-manifest.md
/assets/skills/keyboard-expedition/animation-notes.md
/assets/skills/keyboard-expedition/sound-notes.md
/assets/skills/keyboard-expedition/reference/README.md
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
/docs/skills-games/initial-build-prompts/Mini-Game-1-Keyboard-Expedition.md
```

If this exact file path does not exist, use the available original Keyboard Expedition prompt content in the repo or the current planning docs.

Preserve the original intent:

* K–5 educational typing adventure
* `/gaming/keyboard-expedition`
* Gaming Hub integration
* grade-scaled difficulty
* letters, words, directions, clues, phrases, short sentences, and command sequences
* keyboard support / VisualKeyboard / Keyboard Coach integration
* home-row guidance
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

Students explore a magical keyboard expedition path.

Each route is made of key steps, key target tokens, clue prompts, or typing challenges.

Students advance by pressing or typing:

* single letters
* key sequences
* directional words
* short words
* clues
* phrases
* short sentences
* simple commands
* context-based answers

Correct typing can:

* light route markers
* activate bridges
* open path gates
* reveal map sections
* restore learning stations
* decode clues
* move the expedition forward
* complete checkpoints
* finish routes

The game should feel:

```text
adventurous
exploratory
structured
educational
magical
supportive
calm arcade
keyboard-focused
```

It should not feel:

```text
violent
combat-heavy
scary
loot-based
treasure-reward based
overly stressful
visually chaotic
punitive
casino-like
```

---

## Core Gameplay Loop

Implement or refine this loop:

```text
Student enters /gaming/keyboard-expedition
→ Shared Game Shell loads
→ user/profile/progress context loads
→ grade context is resolved
→ assist settings load
→ Keyboard Coach settings load
→ Keyboard Expedition route/key-path dataset loads
→ Ready state appears
→ student starts expedition
→ grade-based route is selected
→ key sequence or typing task is built
→ current target key is sent to Keyboard Coach
→ active route marker appears
→ student presses/types key or answer
→ Keyboard Expedition validates input
→ correct key advances route progress
→ incorrect key triggers gentle retry
→ checkpoint reinforces learning progress
→ route completion awards XP/progress credit
→ next route appears or round ends
→ XP / Round Summary appears
→ Supabase Progress Layer saves round result
```

Important:

```text
Keyboard Expedition validates input.
Keyboard Coach only renders guidance.
The map shows route targets.
The bottom keyboard is the only Keyboard Coach.
```

---

## Shared-System Ownership

### Keyboard Expedition owns

```text
expedition path
route marker states
current key target token
route/key sequence generation
typing task selection
typed input buffer for phrase/sentence challenges
input validation
correct / retry / checkpoint / route-complete states
route progress
game-specific stats
```

### Shared Game Shell owns

```text
route wrapper
top bar
Back to Gaming
grade context display
XP / accuracy / streak placement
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
Keyboard Coach high-contrast behavior
```

### Accessibility / Assist Controls owns

```text
Slower Mode
Larger Key Targets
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

### Top Bar

Should come from Shared Game Shell if available.

Include or support:

```text
Back to Gaming
Keyboard Expedition
Grade
XP
Accuracy
Streak
Sound
Assist
Pause
```

Do not create duplicate top bars.

### Main Expedition Area

Keyboard Expedition owns this area.

Include:

```text
magical expedition map background
route markers
active route marker
current key target token
sequence progress
instruction panel
challenge/clue panel when needed
gentle feedback messages
checkpoint and route-complete visuals
```

### Keyboard Coach Area

Use the shared Keyboard Coach.

Expected:

```text
one integrated bottom Keyboard Coach overlay
active key highlight
home-row guidance
finger/path guidance if enabled
Full / Compact / Minimal / Hidden modes if supported
```

Do not create a separate right-side keyboard.

Do not duplicate keyboard guidance.

Do not bake a full keyboard panel into the expedition map.

### End-of-Round Summary

Use XP / Round Summary System if available.

Include:

```text
XP earned
Routes completed
Keys practiced
Accuracy
Best streak
Correct / Attempts
Level Progress
Game-specific stats
Play Again
Return to Gaming
Progress saved.
Progress will sync when available.
```

---

## Visual Direction

Use the prepared Keyboard Expedition visual direction:

```text
deep navy background
magical twilight expedition map
sky blue
twilight blue
teal glowing route paths
soft purple retry/assist states
lime success glow
warm gold checkpoint accents
white/slate rounded panels
warm orange sync-later/fail-soft status only
soft trail and base-camp details
clear readable key target tokens
```

Avoid:

```text
coins
gems
cash
wallet
store/shop visuals
treasure reward pile
public leaderboard
ranking
chat
combat UI
weapons
enemies
scary cave/failure screen
harsh red failure UI
full baked-in keyboard panel inside the map
duplicate shared UI
```

---

## Route / Key Path System

Keyboard Expedition should support keyboard-skill routes.

Route types may include:

```text
home_row_practice
top_row_reach
bottom_row_reach
left_hand_path
right_hand_path
alternating_hands
short_sequence
word_pattern_path
typing_challenge_path
context_clue_path
```

Route steps should include target keys or prompts.

Possible route step examples:

```text
F → R
J → U
A → Q
; → P
HOME ROW → TOP ROW
LEFT → UP
OPEN
GO LEFT
FIND MAP
OPEN THE GATE
TYPE THE SECRET CODE
DECODE THE ANCIENT MESSAGE
```

MVP recommendation:

```text
one primary active route target at a time
clear current key target token
bottom Keyboard Coach shows the actual keyboard guidance
simple route progress instead of open-world navigation
```

Do not build a large open-world system, RPG system, inventory system, combat system, or complex NPC AI.

---

## Task / Challenge System

Create or refine a flexible challenge/task system.

Suggested task types:

```text
type_letter
type_word
type_direction
type_short_phrase
type_sentence
type_from_clue
type_from_context
type_sequence
type_coordinates
type_command
key_path_sequence
home_row_reach
```

Each task object may include:

```ts
type KeyboardExpeditionTaskType =
  | "type_letter"
  | "type_word"
  | "type_direction"
  | "type_short_phrase"
  | "type_sentence"
  | "type_from_clue"
  | "type_from_context"
  | "type_sequence"
  | "type_coordinates"
  | "type_command"
  | "key_path_sequence"
  | "home_row_reach";

type KeyboardExpeditionDifficulty = "easy" | "medium" | "hard";

type KeyboardExpeditionTask = {
  grade_level: number;
  task_type: KeyboardExpeditionTaskType;
  instruction: string;
  prompt: string;
  answer: string;
  clue?: string;
  xp_value: number;
  difficulty: KeyboardExpeditionDifficulty;
  visual_support?: string;
};
```

Example:

```ts
const exampleTask: KeyboardExpeditionTask = {
  grade_level: 2,
  task_type: "type_short_phrase",
  instruction: "Type the clue to open the stone gate.",
  prompt: "OPEN THE GATE",
  answer: "OPEN THE GATE",
  clue: "The gate responds to typed commands.",
  xp_value: 15,
  difficulty: "easy"
};
```

Older-grade example:

```ts
const olderGradeTask: KeyboardExpeditionTask = {
  grade_level: 5,
  task_type: "type_from_context",
  instruction: "Type the vocabulary word that best completes the expedition log.",
  prompt: "The explorers used the hidden map as _____ to support their theory.",
  answer: "evidence",
  clue: "Information that supports a claim.",
  xp_value: 30,
  difficulty: "medium"
};
```

---

## Route Object Structure

Use or adapt this shape:

```ts
type RouteMarkerVisualState =
  | "default"
  | "active"
  | "completed"
  | "retry"
  | "locked"
  | "checkpoint";

type KeyboardExpeditionRouteType =
  | "home_row_practice"
  | "top_row_reach"
  | "bottom_row_reach"
  | "left_hand_path"
  | "right_hand_path"
  | "alternating_hands"
  | "short_sequence"
  | "word_pattern_path"
  | "typing_challenge_path"
  | "context_clue_path";

type KeyboardExpeditionRouteStep = {
  id: string;
  targetKey?: string;
  sourceKey?: string;
  prompt?: string;
  answer?: string;
  instruction?: string;
  clue?: string;
  fingerHint?: string;
  pathHint?: string;
  visualState: RouteMarkerVisualState;
  isActive: boolean;
  isCheckpoint?: boolean;
  completedAt?: number;
  retriedAt?: number;
};

type KeyboardExpeditionRoute = {
  id: string;
  routeType: KeyboardExpeditionRouteType;
  steps: KeyboardExpeditionRouteStep[];
  currentStepIndex: number;
};
```

---

## Grade-Based Difficulty

Use grade context to select route/task difficulty.

### Kindergarten

Use:

```text
single letters
very short words
simple directional words
picture-supported prompts
large text
no timer by default
Keyboard Coach visible by default
```

Examples:

```text
A
M
UP
MAP
SUN
LEFT
```

### 1st Grade

Use:

```text
short words
basic directions
simple clues
short commands
slow route pacing
```

Examples:

```text
OPEN
GO LEFT
TREE
KEY
FIND MAP
```

### 2nd Grade

Use:

```text
short phrases
simple sentences
sight words
sequencing clues
basic key-path sequences
```

Examples:

```text
OPEN THE GATE
GO TO THE TREE
FIND THE CLUE
```

### 3rd Grade

Use:

```text
vocabulary clues
short instructions
reading comprehension integration
multi-step directions
moderate route pacing
```

Examples:

```text
TYPE THE SECRET CODE
MOVE NORTH TO THE CAVE
ACTIVATE THE BRIDGE
```

### 4th Grade

Use:

```text
longer instructions
context-based clues
grammar/vocabulary integration
short expedition journal entries
```

Examples:

```text
RESTORE POWER TO THE OBSERVATORY
TYPE THE VOCABULARY CLUE
FOLLOW THE MAP DIRECTIONS
```

### 5th Grade

Use:

```text
academic vocabulary
short paragraph fragments
inference/context clues
coding-style commands optionally
```

Examples:

```text
DECODE THE ANCIENT MESSAGE
FOLLOW THE EXPEDITION LOG
ACTIVATE THE CRYSTAL GENERATOR
TYPE THE EVIDENCE CLUE
```

Do not spike difficulty suddenly.

---

## Typing Input System

Typing should:

```text
target the active route step or challenge
support single-key tasks
support multi-letter words
support phrases and short sentences
support clue/context answers
highlight active target key when applicable
show typed progress
support correction/backspace
support Enter submit for phrase/sentence tasks
maintain typed input buffer
allow correction
not harshly clear the entire answer after one mistake
transition smoothly between route steps
```

Validation flow:

```text
Student presses/types key or answer
→ normalize input
→ total_attempts + 1 where appropriate
→ compare input to current target key or answer
→ correct?
```

Correct input:

```text
mark route step correct
add to sequence/typed progress
advance current step index
update streak
update Keyboard Coach target
award progress credit
```

Incorrect input:

```text
keep same active route marker
keep same current step index
show gentle retry feedback
keep Keyboard Coach on same target key
do not deduct XP
allow retry
do not harshly clear full answer
```

Friendly retry copy:

```text
Almost — try the highlighted key.
Try again.
Keep going — try that key again.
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

## Hint Behavior

Use gentle progressive hints.

Recommended pattern:

```text
first incorrect attempt → gentle visual cue
second incorrect attempt → optional clue
third incorrect attempt → optional highlighted key assistance
```

Examples:

```text
Find the next key near home row.
Use your left index finger for F.
Type the clue to unlock the bridge.
Look at the highlighted key.
```

Do not overload the student with too much text.

Do not shame the student for needing hints.

Do not reduce XP because a hint was used unless the existing product model already has a gentle non-punitive scoring approach. Preferred behavior: no XP deduction.

---

## Correct Key / Step Branch

Correct key or answer should:

```text
mark route step complete
increment route_steps_completed
increment keys_practiced when key-based
increment total_correct
increment current_streak
update best_streak
show lime success glow
light completed path segment
award small XP / progress credit
advance current step index
send next target key to Keyboard Coach when applicable
```

If checkpoint reached:

```text
Checkpoint State
```

If route complete:

```text
Route Complete
```

---

## Retry / Incorrect Key Branch

Incorrect key or answer should:

```text
show soft purple/blue retry shimmer
keep same active route marker
keep same target key or answer
keep same Keyboard Coach target when applicable
sequence progress does not advance
allow retry
not deduct XP
not show harsh failure
```

Streak may reset or pause depending existing product pattern, but avoid shame-based language.

---

## Checkpoint Flow

Checkpoints should represent learning progress.

When checkpoint is reached:

```text
checkpoints_reached + 1
warm gold checkpoint glow
show small progress card
award checkpoint XP / progress credit
update route stats
prepare next sequence
```

Checkpoint stats may include:

```text
Keys Practiced
Path Steps Completed
Accuracy
Best Streak
```

Avoid:

```text
treasure chest
coins
gems
cash
loot pile
shop unlock
leaderboard reward
```

Checkpoint is learning progress, not loot.

---

## Route Complete Flow

When all route steps are complete:

```text
routes_completed + 1
award route XP
update accuracy
update home-row accuracy
update average response time
add practiced keys / sequences
route complete animation
load next route or end round
```

Friendly copy:

```text
Great job!
You finished the route.
Next path loading...
```

---

## XP and Progression

Use competency XP, not currency.

Award XP for:

```text
correct letter
correct word
correct phrase
correct sentence/clue
completed route step
completed checkpoint
completed route
completing round
typing accuracy
streaks
new personal best
mastered keys
mastered words
mastered vocabulary
improvement over previous score
```

Do not deduct XP.

Example XP values:

```text
correct letter: 1 XP
correct word: 4 XP
correct phrase: 6 XP
correct sentence/clue: 10 XP
completed route step: 2 XP
checkpoint reached: 5 XP
route complete: 10 XP
complete round: 15 XP
accuracy above 80%: 15 XP bonus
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
```

---

## Round Structure

Default round:

```text
8 challenges or 60 seconds
```

Kindergarten:

```text
challenge-count rounds
no timer by default
simple route pacing
larger text and targets
Keyboard Coach visible by default
```

Older grades:

```text
timed challenge mode may be optional
longer prompts and clues
Keyboard Coach optional / collapsible
```

Round supports:

```text
Start
Pause
Resume
Restart Route
End Round
Play Again
Return to Gaming
```

---

## Assist Settings Integration

Keyboard Expedition should consume shared Accessibility / Assist Controls.

Relevant settings:

```text
soundEnabled
reducedMotion
highContrast
largerLetters
largerTargets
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
Slower Mode → longer response window or slower sequence pacing
Larger Key Targets → larger route markers and key target tokens
Larger Letters → larger key labels, prompt text, and sequence text
Reduced Motion → static path glow, no pulsing trail, fewer particles
High Contrast → stronger marker borders and clearer key labels
Reduced Simultaneous Targets → one active route target at a time
Keyboard Coach Mode → shared Keyboard Coach display mode
Show Home Row → shared Keyboard Coach home-row guidance
Show Finger Guidance → shared Keyboard Coach finger guidance
Show Path Hint → shared Keyboard Coach path hint
Sound → mute/unmute Keyboard Expedition sound hooks
```

Assist use should never reduce XP.

Do not show assist use publicly.

Do not call settings Easy Mode, Weak Mode, Bad at Typing, Slow Learner, or Remedial Mode.

---

## Keyboard Coach Integration

Use the shared Keyboard Coach overlay.

Requirements:

```text
highlight active target keys
support home-row guidance
support finger/path guidance
support Full / Compact / Minimal / Hidden modes
support hide/show
support reduced motion
support high contrast
visible by default for K–2 where relevant
optional/collapsible for grades 3–5
```

Important:

```text
Keyboard Expedition validates input.
Keyboard Coach only renders guidance.
The map shows route targets.
The bottom keyboard is the only Keyboard Coach.
```

Do not create duplicate keyboard panels.

Do not show a separate right-side Keyboard Coach.

Do not bake a full keyboard panel into the expedition map.

---

## Pause / Resume Behavior

Pause flow:

```text
User clicks Pause
→ Shared Game Shell sets isPaused = true
→ Keyboard Expedition freezes route progression
→ pause timer
→ disable gameplay input
→ show shared pause modal
```

Resume flow:

```text
isPaused = false
→ resume timer
→ re-enable input
→ keep Keyboard Coach in correct state
→ keep current target key
```

Restart:

```text
reset current route state
return to Ready or start new route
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
stop route progression
freeze current route
calculate XP earned
calculate accuracy
calculate best streak
calculate home-row accuracy
build Keyboard Expedition game_specific_stats
build SkillGameRoundResult
show XP / Round Summary System
attempt Supabase save
```

Recommended Keyboard Expedition stats:

```ts
type KeyboardExpeditionRoundStats = {
  routes_completed: number;
  route_steps_completed: number;
  keys_practiced: number;
  words_typed?: number;
  sentences_completed?: number;
  reading_clues_completed?: number;
  command_sequences_completed?: number;
  mastered_words?: string[];
  mastered_keys?: string[];
  mastered_task_types?: string[];
  home_row_accuracy?: number;
  average_typing_accuracy?: number;
  finger_path_hints_used?: number;
  checkpoints_reached: number;
  average_response_time?: number;
  total_correct: number;
  total_attempts: number;
  best_streak: number;
  current_streak: number;
  keyboard_guide_used?: boolean;
  keyboard_coach_mode?: "full" | "compact" | "minimal" | "hidden";
  assist_settings_used?: boolean;
  grade_level?: string;
};
```

Recommended round result:

```ts
type KeyboardExpeditionRoundResult = {
  game_key: "keyboard_expedition";
  grade_level?: string;
  xp_earned: number;
  accuracy?: number;
  total_correct: number;
  total_attempts: number;
  best_streak: number;
  game_specific_stats: KeyboardExpeditionRoundStats;
};
```

---

## Supabase Integration

Use existing logged-in user profile and existing helper functions where possible.

Existing or expected helpers may include:

```text
getUserGameProgress(userId, "keyboard_expedition")
saveUserGameProgress(userId, "keyboard_expedition", progressData)
awardXP(userId, "keyboard_expedition", amount, reason)
calculateLevelFromXP(xp)
```

Save after completed round:

```text
user_id
game_key: keyboard_expedition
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
mastered_words
mastered_keys
mastered_task_types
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
soft expedition chime
gentle route sparkle
friendly key confirmation
warm checkpoint tone
calm route-complete tone
soft page turn
light whoosh
ambient nature/exploration tone
```

Avoid:

```text
coin sounds
cash register sounds
casino sounds
slot-machine sounds
loot chest sounds
treasure fanfare
combat sounds
weapon sounds
loud buzzer
failure/shame sounds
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

Use the Keyboard Expedition animation notes.

Core expectations:

```text
route markers are readable
active target key is obvious
sequence progress is clear
correct feedback advances the route
retry feedback is gentle and non-punitive
checkpoints feel like learning progress, not loot
route completion feels rewarding without coins/gems/cash
pause freezes gameplay
assist settings apply immediately where safe
reduced motion is respected
high contrast improves readability
```

Avoid:

```text
treasure reward effects
combat effects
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
clear instructions
no rapid flashing
avoid tiny UI elements
avoid time pressure for K–1
touch-friendly buttons
clear focus states
provide visual feedback without relying only on sound
```

Assist options:

```text
slower route pacing
larger key targets
larger letters
highlighted keys
extra clue mode where supported
simplified prompts where supported
keyboard guide always visible
reduced simultaneous targets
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
first_expedition_completed
home_row_explorer
clue_solver
typing_pathfinder
expedition_master_level_1
map_decoder
checkpoint_champion
route_finisher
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

Do not build a complex game engine.

Keep code modular and easy to extend.

Recommended architecture:

```text
KeyboardExpeditionGame
ExpeditionScene
ExpeditionRouteMap
RouteMarker
KeyTargetToken
TypingChallengePanel
CluePanel
ExpeditionMapProgress
useKeyboardExpeditionEngine
```

Only create these components if they fit the existing repo structure.

If existing shared components already cover some responsibilities, reuse them.

Do not create a new `VisualKeyboard` if the shared Keyboard Coach or existing VisualKeyboard already covers keyboard guidance.

---

## MVP Scope

MVP should include:

```text
/gaming/keyboard-expedition route
Gaming Hub card
grade-based route/task dataset
ready/start state
route/key-path gameplay loop
one primary active target at a time
current key target token
sequence progress display
instruction/challenge panel
Keyboard Coach integration
home-row guidance through shared coach
correct key handling
gentle retry handling
checkpoint handling
route completion handling
XP/streak/accuracy tracking
round timer or challenge goal
pause/resume
assist settings consumption
reduced motion behavior
high contrast behavior
larger key targets/letters where practical
shared round summary
Supabase save attempt
fail-soft save copy
sound hooks or safe stubs
```

Do not overbuild advanced context-clue modes, AI-generated clues, open-world exploration, inventory systems, teacher dashboards, complex achievements, or custom keyboard systems unless existing systems already support them.

---

## Guardrails

Do not add:

```text
duplicate Keyboard Coach
duplicate top bar
duplicate assist panel
duplicate round summary
full baked-in keyboard panel inside the map
new auth/profile/progress systems
coins
gems
cash
wallet
store/shop
treasure reward pile
public leaderboard
ranking
chat
combat UI
weapons
enemies
scary cave/failure screen
harsh red failure UI
XP deduction for mistakes
shame-based feedback
raw backend errors shown to students
cash register sounds
casino sounds
coin pickup sounds
loot chest sounds
buzzer failure sounds
```

---

## Testing Checklist

After implementation, run the project’s existing lint/type/build/test commands if available.

Verify:

### Route / Hub

* [ ] `/gaming/keyboard-expedition` loads.
* [ ] Keyboard Expedition card appears on Gaming Hub.
* [ ] Back to Gaming works.
* [ ] Shared Game Shell is used where available.

### Grade Difficulty

* [ ] Grade selector changes route/task difficulty.
* [ ] Kindergarten uses letters/simple directions.
* [ ] 1st grade uses short words/commands.
* [ ] 2nd grade uses short phrases/simple sentences.
* [ ] 3rd grade uses short instructions and multi-step directions.
* [ ] 4th/5th grade uses context clues and longer typing.
* [ ] Difficulty scaling remains gradual.

### Gameplay

* [ ] Route markers render.
* [ ] Active route marker is clear.
* [ ] Current key target token is readable.
* [ ] Sequence progress displays correctly.
* [ ] Instruction/challenge panel is clear.
* [ ] Typing targeting works correctly.
* [ ] Correct key advances route progress.
* [ ] Incorrect key allows retry.
* [ ] Checkpoint state appears without loot visuals.
* [ ] Route complete increments stats and XP.
* [ ] Round ends correctly.

### Keyboard Coach

* [ ] Shared Keyboard Coach is used.
* [ ] Active target key is highlighted.
* [ ] Home-row guidance appears.
* [ ] Finger/path guidance appears if supported.
* [ ] Keyboard Coach updates after correct input.
* [ ] Keyboard Coach keeps same key after incorrect input.
* [ ] Keyboard Coach can be hidden/changed if supported.
* [ ] No duplicate keyboard appears.
* [ ] No full baked-in keyboard panel appears inside the map.

### XP / Summary / Save

* [ ] XP is awarded.
* [ ] XP is not deducted.
* [ ] Accuracy is calculated.
* [ ] Best streak is tracked.
* [ ] Keyboard Expedition stats are passed to summary.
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
* [ ] Larger Key Targets works or is safely stubbed.
* [ ] Slower Mode works or is safely stubbed.
* [ ] Reduced Simultaneous Targets works or is safely stubbed.
* [ ] Sound toggle works or is safely stubbed.
* [ ] Layout works on desktop and tablet sizes.
* [ ] K–1 avoids harsh time pressure where practical.

### Sound

* [ ] Sounds are optional.
* [ ] Sound toggle mutes Keyboard Expedition sounds.
* [ ] No coin sounds.
* [ ] No cash register sounds.
* [ ] No casino sounds.
* [ ] No loot chest sounds.
* [ ] No harsh buzzer sounds.
* [ ] Visual feedback still works with sound off.

### Guardrails

* [ ] No monetization language.
* [ ] No coins/gems/cash.
* [ ] No store/shop.
* [ ] No treasure reward pile.
* [ ] No leaderboard/ranking.
* [ ] No chat/messaging.
* [ ] No combat UI.
* [ ] No weapons/enemies.
* [ ] No scary cave/failure screen.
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

Deliver a working or refined Keyboard Expedition MVP that:

```text
loads at /gaming/keyboard-expedition
appears in the Gaming Hub
uses the shared game architecture
uses shared Keyboard Coach
uses shared assist controls
uses shared XP / Round Summary
uses Supabase save helpers if available
supports grade-scaled keyboard routes and typing tasks
supports key-path / home-row focused gameplay
tracks XP, accuracy, streak, and Keyboard Expedition stats
handles correct/retry/checkpoint/route-complete states supportively
supports reduced motion/high contrast/larger letters/larger key targets/slower mode where practical
saves progress fail-soft
avoids monetization/social/harsh failure patterns
```

Prioritize:

```text
keyboard learning
home-row confidence
readability
calm adventure flow
maintainability
accessibility
reusable architecture
```

Over:

```text
excessive difficulty
chaotic visuals
loot mechanics
punishment mechanics
unnecessary new systems
```

```
```
