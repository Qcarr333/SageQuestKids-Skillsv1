````markdown
# Code Keys Workshop Refinement Prompt

**File:** `/docs/skills-games/refinement-prompts/code-keys-workshop-refinement-prompt.md`  
**Game:** Code Keys Workshop  
**Module:** Sage Quest Kids – Skills  
**Prompt Type:** Codex refinement prompt  
**Purpose:** Refine or complete the Code Keys Workshop beginner coding-readiness keyboard game using the existing Sage Quest Kids codebase, shared systems, and prepared implementation-support assets.

---

## Codex Prompt

You are working inside the existing Sage Quest Kids application.

Goal:

Refine or complete the **Code Keys Workshop** Skills Module game.

Code Keys Workshop is a K–5 educational keyboarding and beginner coding-readiness game where students practice typing letters, number patterns, symbols, command words, simple code-like patterns, and logic sequences through a friendly magical maker-lab environment.

The game helps students improve:

- keyboard familiarity
- symbol recognition
- typing confidence
- beginner coding readiness
- logic sequencing
- number-row and symbol typing
- coding-related keyboard fluency
- pattern recognition
- command-following
- early computational thinking

Code Keys Workshop acts as a bridge between keyboarding practice and the future Coding module.

The game should feel playful, inventive, STEM-oriented, approachable, confidence-building, calm, readable, and supportive.

It should not feel like a real programming IDE, compiler, hacker terminal, combat robot game, casino reward loop, loot game, strict syntax checker, or punitive typing test.

Do not copy existing games, brands, UI, audio, or art.

---

## Important Architecture Rules

Do not rebuild the entire app.

Do not create a new authentication system.

Do not create a new profile system.

Do not create a new progress backend.

Do not create a separate Keyboard Coach or duplicate VisualKeyboard if a shared keyboard guidance system already exists.

Do not create duplicate top bars, pause modals, assist panels, round summaries, save-status systems, or keyboard guidance systems if shared versions already exist.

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

If Code Keys Workshop already exists in the repo, refine it instead of replacing it wholesale.

---

## Primary Route

Create, complete, or refine:

```text
/gaming/code-keys-workshop
```

The game should be reachable from the existing Gaming Hub.

---

## Gaming Hub Integration

Add or verify the Code Keys Workshop card in the Gaming Hub.

Game card:

```text
Title: Code Keys Workshop
Description: Repair robots, activate inventions, and learn keyboard symbols through beginner coding challenges.
Skills: Keyboarding, symbols, coding readiness, logic, typing confidence
Recommended grades: K–5
```

The original prompt described the game as repairing robots, activating inventions, powering machines, and practicing coding-related symbols and commands. Preserve that intent, but align the refined visual system to the prepared **friendly magical maker-lab / command sequence / keyboard-to-code bridge** direction.

Do not create a separate hub or route system.

---

## Primary Asset References

Use these implementation-support assets:

```text
/assets/skills/code-keys-workshop/background.png
/assets/skills/code-keys-workshop/sprite-sheet.png
/assets/skills/code-keys-workshop/ui-state-sheet.png
/assets/skills/code-keys-workshop/interaction-state-diagram.png
/assets/skills/code-keys-workshop/asset-manifest.md
/assets/skills/code-keys-workshop/animation-notes.md
/assets/skills/code-keys-workshop/sound-notes.md
/assets/skills/code-keys-workshop/reference/README.md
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
/docs/skills-games/initial-build-prompts/Code-Keys-Workshop.md
```

If this exact file path does not exist, use the available original Code Keys Workshop prompt content in the repo or the current planning docs.

Preserve the original intent:

* K–5 educational keyboarding and coding-readiness mini-game
* `/gaming/code-keys-workshop`
* Gaming Hub integration
* grade-scaled symbols, patterns, number-row practice, and command tasks
* symbol/key guidance
* shared VisualKeyboard or Keyboard Coach integration
* XP/progression
* Supabase save behavior
* accessibility support
* sound toggle
* no coins/gems/cash
* no store/shop
* no public leaderboard
* no chat
* no harsh punishment
* no hacker/dark terminal themes
* no combat/destructive gameplay

---

## Core Product Concept

Students help power, repair, and activate friendly workshop inventions by typing coding-readiness patterns.

Students may type:

```text
letters
number patterns
symbols
symbol pairs
letter-number combinations
coding-style sequences
beginner command words
pseudo-code fragments
logic patterns
robot-style commands
keyboard combinations
```

Correct typing can:

```text
light a command tile
power a robot dock
activate a friendly machine
turn on a circuit node
complete a sequence
repair an invention
restore a workshop station
fill a power meter
unlock a blueprint page visually
advance the challenge
```

The game should feel:

```text
playful
inventive
STEM-oriented
approachable
confidence-building
creative
structured
supportive
keyboard-focused
coding-readiness focused
```

It should not feel:

```text
violent
combat-heavy
hacker-themed
surveillance-themed
scary
loot-based
casino-like
overly stressful
strict-syntax punitive
compiler-like
advanced coding environment
```

---

## Core Gameplay Loop

Implement or refine this loop:

```text
Student enters /gaming/code-keys-workshop
→ Shared Game Shell loads
→ user/profile/progress context loads
→ grade context is resolved
→ assist settings load
→ Keyboard Coach settings load
→ Code Keys challenge dataset loads
→ Ready state appears
→ student starts workshop
→ grade-based challenge is selected
→ command pattern / symbol sequence is built
→ current target key/symbol/command is determined
→ current target key is sent to Keyboard Coach
→ active command tile appears
→ student presses/types key, symbol, command, or answer
→ Code Keys Workshop validates input
→ correct input advances command/sequence progress
→ incorrect input triggers gentle retry
→ repeated attempts may show a private hint
→ machine activation reinforces progress
→ sequence completion awards XP/progress credit
→ next challenge appears or round ends
→ XP / Round Summary appears
→ Supabase Progress Layer saves round result
```

Important:

```text
Code Keys Workshop validates input.
Keyboard Coach only renders guidance.
The workbench shows command targets.
The bottom keyboard is the only Keyboard Coach.
```

---

## Shared-System Ownership

### Code Keys Workshop owns

```text
command tiles
active challenge
challenge/task selection
typed input buffer
symbol/key target tokens
sequence progress
machine activation
hint behavior
correct / retry / hint / machine-activated / sequence-complete states
input validation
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
number-row guidance if supported
symbol-key guidance if supported
home-row guidance
finger/path guidance
Keyboard Coach display mode
Keyboard Coach reduced-motion behavior
Keyboard Coach high-contrast behavior
```

### Accessibility / Assist Controls owns

```text
Slower Mode
Larger Command Tiles
Larger Letters
Reduced Motion
High Contrast
Sound
Reduced Simultaneous Targets
Simplified Commands
Extra Hints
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
Code Keys Workshop
Grade
XP
Accuracy
Streak
Sound
Assist
Pause
```

Do not create duplicate top bars.

### Main Workshop Scene

Code Keys Workshop owns this area.

Include:

```text
magical coding workshop background
friendly robot/invention/machine visual
visual machine progress
active command tile
symbol/key target token
current workshop task
sequence progress
typed input buffer
instruction panel
optional logic clue
gentle feedback messages
machine activation visuals
sequence-complete visuals
```

### Coding Challenge Area

Include:

```text
current typing prompt
input field or typed progress display
symbol guidance
pattern display
optional logic clue
command sequence display
```

Typing input should be focused and keyboard-first.

### Keyboard Coach Area

Use the shared Keyboard Coach or shared VisualKeyboard if that is the app’s current component.

Expected:

```text
one integrated bottom Keyboard Coach overlay
active key highlight
symbol key highlight when relevant
number row highlight when relevant
home-row guidance
finger/path guidance if supported
Full / Compact / Minimal / Hidden modes if supported
```

Do not create a separate right-side keyboard.

Do not duplicate keyboard guidance.

Do not bake a full keyboard panel into the workbench scene.

### End-of-Round Summary

Use XP / Round Summary System if available.

Include:

```text
XP earned
Sequences completed
Commands typed
Symbols practiced
Machines activated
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

Use the prepared Code Keys Workshop visual direction:

```text
deep navy background
magical coding workshop environment
midnight blue
sky blue
teal circuit glow
soft cyan highlights
soft purple retry/assist states
lime success glow
warm orange invention accents
white/slate rounded panels
warm orange sync-later/fail-soft status only
calm coding lab and workbench details
clear readable command tiles
clear readable symbol/key target tokens
```

Avoid:

```text
coins
gems
cash
wallet
store/shop visuals
loot chest
public leaderboard
ranking
chat
combat UI
weapons
enemies
scary robots
hacker/surveillance imagery
dark terminal aesthetics
harsh red failure UI
system-error style failure screens
full baked-in keyboard panel inside the workbench
duplicate shared UI
readable code baked into the background
```

---

## Challenge / Task System

Create or refine a flexible challenge/task system.

Suggested task types:

```text
type_pattern
type_symbol
type_sequence
type_command
type_variable
type_logic_chain
type_number_symbol_combo
type_bracket_pair
type_robot_command
type_pseudocode
single_key_command
symbol_practice
command_word
short_command_sequence
code_pattern_sequence
logic_order_sequence
modifier_key_practice
debug_the_pattern
machine_activation_sequence
```

Each task object should include:

```ts
type CodeKeysWorkshopTaskType =
  | "type_pattern"
  | "type_symbol"
  | "type_sequence"
  | "type_command"
  | "type_variable"
  | "type_logic_chain"
  | "type_number_symbol_combo"
  | "type_bracket_pair"
  | "type_robot_command"
  | "type_pseudocode"
  | "single_key_command"
  | "symbol_practice"
  | "command_word"
  | "short_command_sequence"
  | "code_pattern_sequence"
  | "logic_order_sequence"
  | "modifier_key_practice"
  | "debug_the_pattern"
  | "machine_activation_sequence";

type CodeKeysWorkshopDifficulty = "easy" | "medium" | "hard";

type CodeKeysWorkshopTask = {
  grade_level: number;
  task_type: CodeKeysWorkshopTaskType;
  instruction: string;
  prompt: string;
  answer: string;
  clue?: string;
  xp_value: number;
  difficulty: CodeKeysWorkshopDifficulty;
  highlighted_keys?: string[];
  machine_goal?: string;
  symbol_focus?: string[];
};
```

Example:

```ts
const exampleTask: CodeKeysWorkshopTask = {
  grade_level: 2,
  task_type: "type_sequence",
  instruction: "Type the repair sequence to activate the robot.",
  prompt: "A1 B2",
  answer: "A1 B2",
  clue: "Follow the sequence carefully.",
  xp_value: 15,
  difficulty: "easy",
  highlighted_keys: ["A", "1", "B", "2"],
  machine_goal: "robot_dock"
};
```

Older-grade example:

```ts
const olderGradeTask: CodeKeysWorkshopTask = {
  grade_level: 5,
  task_type: "type_pseudocode",
  instruction: "Type the activation command.",
  prompt: "if score > 10",
  answer: "if score > 10",
  clue: "The command activates when score is greater than 10.",
  xp_value: 30,
  difficulty: "medium",
  highlighted_keys: ["i", "f", "s", "c", "o", "r", "e", ">", "1", "0"],
  machine_goal: "logic_station"
};
```

---

## Important Symbol Support

Students should gradually become familiar with:

```text
=
+
-
/
*
(
)
[
]
{
}
:
;
_
<
>
!
?
quotation marks
```

Do not overwhelm younger students with symbols too early.

Symbol guidance should be grade-aware.

Example guidance:

```text
Find the equals key.
Use the number row.
Type the repair pattern.
The equals sign is near the number row.
Brackets help group information.
```

Do not overload the student with technical jargon.

---

## Grade-Based Difficulty

Use grade context to select challenge difficulty and content.

### Kindergarten

Use:

```text
simple letter patterns
shape/color matching if already supported
simple symbol recognition
large text
no coding terminology
no timer by default
Keyboard Coach visible by default
```

Examples:

```text
A A B B
Press the blue key
Type: =
```

### 1st Grade

Use:

```text
simple patterns
beginner number-row familiarity
matching symbols
repeated sequences
large readable prompts
```

Examples:

```text
1 2 1 2
+ +
A B C
= =
```

### 2nd Grade

Use:

```text
simple command patterns
letter-number combinations
simple symbol use
sequencing
short repair patterns
```

Examples:

```text
A1
B2
x = 5
1 + 1
```

### 3rd Grade

Use:

```text
beginner logic patterns
symbol combinations
simple coding-style syntax
directional commands
short commands
```

Examples:

```text
if blue
x = 4
left right
( )
```

### 4th Grade

Use:

```text
short coding-style commands
variables
grouped symbols
sequencing logic
condition-style patterns
```

Examples:

```text
score = 10
if x == 5
robot.move
[1,2,3]
```

### 5th Grade

Use:

```text
beginner pseudo-code
variable logic
nested symbol familiarity
command sequencing
logic-chain typing
```

Examples:

```text
if score > 10
energy = 5
robot.activate()
for i = 1
evidence_count = 3
```

Important:

```text
This is coding readiness, not full coding instruction.
```

Avoid:

```text
strict syntax punishment
compiler behavior
advanced debugging systems
real IDE requirements
high-stakes coding tests
```

---

## Workshop Progression

Create lightweight visual progression systems.

Allowed lightweight progression:

```text
power meter fills
friendly robot activates
workshop sections restore
machines repair
circuit nodes light up
conveyor systems activate gently
gear turns softly
blueprint pages reveal visually
```

Keep progression lightweight and visual.

Do not create:

```text
full coding IDE
advanced programming system
multiplayer coding
large engineering simulation
combat robot system
inventory/loot system
store/shop
```

---

## Input Behavior

Typing should:

```text
use focused typing input
support keyboard-first interaction
support Backspace
support Enter submit for full-answer tasks
support multi-character answers
support symbols and number row
maintain typed input buffer
allow correction
not harshly clear full input after one mistake
highlight active target key when applicable
show typed progress
transition smoothly between command steps
```

Validation flow:

```text
Student presses/types key, symbol, or answer
→ normalize input
→ update typed input buffer
→ total_attempts + 1 where appropriate
→ compare input to current target key / symbol / command / answer
→ correct?
```

Correct input:

```text
mark command step complete
add to typed progress
advance current step index
update streak
update Keyboard Coach target
award progress credit
possibly activate machine
```

Incorrect input:

```text
keep same active command tile
keep same current step index
show gentle retry feedback
keep Keyboard Coach on same target key
typed progress does not advance
do not deduct XP
allow retry
do not harshly clear full answer
increment attempt count for hint logic
```

Friendly retry copy:

```text
Almost — try the highlighted key.
Try again.
Keep going — try that command again.
```

Avoid:

```text
Wrong
Failed
Bad typing
Too slow
Game Over
You Lost
System error
Critical error
```

---

## Hint Behavior

Use gentle progressive hints.

Recommended pattern:

```text
first incorrect attempt → gentle visual cue
second incorrect attempt → optional key highlight
third incorrect attempt → optional simplified explanation or hint card
```

Examples:

```text
The equals sign is near the number row.
Brackets help group information.
Look at the highlighted key.
Start with the first letter.
Try the next command tile.
```

Hints should remain:

```text
private
supportive
short
age-appropriate
non-shaming
```

Preferred behavior:

```text
Hints do not reduce XP.
Hints do not create public labels.
Hints do not interrupt the round harshly.
```

---

## Correct Input Branch

Correct input should:

```text
mark current command step complete
increment commands_typed when command-based
increment symbols_practiced when symbol-based
increment total_correct
increment current_streak
update best_streak
show lime success glow
light circuit connector / sequence step
award small XP / progress credit
advance current step index
send next target key to Keyboard Coach when applicable
```

If machine activation is ready:

```text
Machine Activated State
```

If sequence complete:

```text
Sequence Complete
```

---

## Retry / Incorrect Input Branch

Incorrect input should:

```text
show soft purple/blue retry shimmer
keep same active command tile
keep same target key / symbol / command
keep same Keyboard Coach target when applicable
typed progress does not advance
allow retry
not deduct XP
not show harsh failure
increment attempt count for hint logic
```

Streak may reset or pause depending existing product pattern, but avoid shame-based language.

---

## Machine Activated Flow

Machine activation should represent learning progress.

When machine activation is ready:

```text
machines_activated + 1
friendly machine port glows teal/lime
show “Machine activated!”
mark command tile complete
show small progress card
award machine activation XP / progress credit
prepare next command step or complete sequence
```

Allowed visuals:

```text
robot powers on
machine glows
gears move softly
workshop lights activate
circuit node lights
workbench pad glows
```

Avoid:

```text
combat machines
weapons
enemies
explosions
laser attacks
treasure chest
coins
gems
cash
loot pile
shop unlock
leaderboard reward
```

Machine activation is learning progress, not combat or loot.

---

## Sequence Complete Flow

When all sequence steps are complete:

```text
sequences_completed + 1
award sequence XP
update accuracy
update average response time
add practiced commands / symbols
sequence complete animation
load next challenge or end round
```

Friendly copy:

```text
Great job!
You built the sequence.
Next challenge loading...
```

---

## XP and Progression

Use competency XP, not currency.

Award XP for:

```text
correct typing
correct symbol
correct pattern
correct command
completed challenge
machine activation
completed sequence
completed round
typing accuracy
symbol mastery
new personal best
mastered patterns
mastered commands
improvement over previous score
```

Do not deduct XP.

Example XP values:

```text
correct symbol: 2 XP
correct pattern: 5 XP
correct command: 8 XP
machine activation: 5 XP
completed sequence: 10 XP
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
simple pattern challenges
large text and targets
Keyboard Coach visible by default
```

K–2:

```text
avoid harsh time pressure
prioritize confidence and symbol familiarity
```

Older grades:

```text
timed challenge mode may be optional
longer prompts and simple pseudo-code patterns
Keyboard Coach optional / collapsible
```

Round supports:

```text
Start
Pause
Resume
Restart Challenge
End Round
Play Again
Return to Gaming
```

---

## Assist Settings Integration

Code Keys Workshop should consume shared Accessibility / Assist Controls.

Relevant settings:

```text
soundEnabled
reducedMotion
highContrast
largerLetters
largerTargets
largerCommandTiles
slowerMode
reducedSimultaneousTargets
simplifiedCommands
extraHints
keyboardCoachEnabled
keyboardCoachMode
showHomeRow
showFingerGuidance
showPathHint
```

Setting effects:

```text
Slower Mode → longer response window or slower sequence pacing
Larger Command Tiles → larger command cards and symbol/key tokens
Larger Letters → larger command text, typed progress, and instruction text
Reduced Motion → static circuit glow, no pulsing tiles, fewer particles
High Contrast → stronger tile borders and clearer target tokens
Reduced Simultaneous Targets → one active command target at a time
Simplified Commands → shorter pattern or simpler prompt
Extra Hints → earlier/more visible hint card
Keyboard Coach Mode → shared Keyboard Coach display mode
Show Home Row → shared Keyboard Coach home-row guidance
Show Finger Guidance → shared Keyboard Coach finger guidance
Show Path Hint → shared Keyboard Coach path hint
Sound → mute/unmute Code Keys Workshop sound hooks
```

Assist use should never reduce XP.

Do not show assist use publicly.

Do not call settings Easy Mode, Weak Mode, Bad at Typing, Slow Learner, or Remedial Mode.

---

## Keyboard Coach / VisualKeyboard Integration

Use the shared Keyboard Coach overlay or shared VisualKeyboard component if that is what the app currently uses.

Requirements:

```text
standard QWERTY layout if keyboard is visible
highlight current target key
highlight number row when relevant
highlight symbol keys when relevant
highlight home row A S D F / J K L ;
show left/right hand resting positions where practical
support finger guidance where practical
support keyboard guide toggle
support Full / Compact / Minimal / Hidden modes if available
visible by default for K–3
optional/collapsible for grades 4–5
support reduced motion
support high contrast
```

Important:

```text
Code Keys Workshop validates input.
Keyboard Coach only renders guidance.
The workbench shows command targets.
The bottom keyboard is the only Keyboard Coach.
```

Do not create duplicate keyboard panels.

Do not show a separate right-side Keyboard Coach.

Do not bake a full keyboard panel into the workbench.

---

## Pause / Resume Behavior

Pause flow:

```text
User clicks Pause
→ Shared Game Shell sets isPaused = true
→ Code Keys Workshop freezes challenge progression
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
reset current challenge state
return to Ready or start new challenge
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
stop challenge progression
freeze current workshop state
calculate XP earned
calculate accuracy
calculate best streak
build Code Keys Workshop game_specific_stats
build SkillGameRoundResult
show XP / Round Summary System
attempt Supabase save
```

Recommended Code Keys Workshop stats:

```ts
type CodeKeysWorkshopRoundStats = {
  sequences_completed: number;
  commands_typed: number;
  symbols_practiced: number;
  coding_patterns_completed?: number;
  logic_sequences_completed?: number;
  machines_activated: number;
  hints_used?: number;
  mastered_symbols?: string[];
  mastered_patterns?: string[];
  mastered_commands?: string[];
  number_row_usage?: number;
  average_typing_accuracy?: number;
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
type CodeKeysWorkshopRoundResult = {
  game_key: "code_keys_workshop";
  grade_level?: string;
  xp_earned: number;
  accuracy?: number;
  total_correct: number;
  total_attempts: number;
  best_streak: number;
  game_specific_stats: CodeKeysWorkshopRoundStats;
};
```

---

## Supabase Integration

Use existing logged-in user profile and existing helper functions where possible.

Existing or expected helpers may include:

```text
getUserGameProgress(userId, "code_keys_workshop")
saveUserGameProgress(userId, "code_keys_workshop", progressData)
awardXP(userId, "code_keys_workshop", amount, reason)
calculateLevelFromXP(xp)
```

Save after completed round:

```text
user_id
game_key: code_keys_workshop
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
mastered_symbols
mastered_patterns
mastered_commands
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
soft mechanical click
gentle chime
calm synth tone
light workshop hum
soft power-up tone
calm completion tone
soft circuit chime
friendly maker-lab confirmation
warm machine activation tone
```

Avoid:

```text
coin sounds
cash register sounds
casino sounds
slot-machine sounds
loot chest sounds
hacker alarm sounds
security breach sounds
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

Use the Code Keys Workshop animation notes.

Core expectations:

```text
command tiles are readable
active target key or symbol is obvious
typed progress is clear
sequence progress is clear
correct feedback advances the command sequence
retry feedback is gentle and non-punitive
hints are supportive and private
machine activation feels like learning progress, not combat or loot
sequence completion feels rewarding without coins/gems/cash
pause freezes gameplay
assist settings apply immediately where safe
reduced motion is respected
high contrast improves readability
```

Avoid:

```text
hacker terminal alerts
security breach visuals
combat effects
screen shake
rapid flashing
chaotic movement
coin/gem/cash reward effects
casino-style animation
loot chest effects
Game Over screens
failure explosions
system-error style screens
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
avoid time pressure for K–2
touch-friendly buttons
clear focus states
provide visual feedback without relying only on sound
```

Assist options:

```text
slower typing mode
highlighted symbols
keyboard guide always visible
simplified prompts
larger text
larger command tiles
reduced motion
high contrast
extra hints
reduced simultaneous targets
```

Do not shame students for using assist modes.

Do not reduce XP because assist settings were used.

---

## Achievements

Use existing achievement helper if available.

Suggested achievements:

```text
first_robot_repaired
symbol_explorer
number_row_engineer
logic_builder
workshop_master_level_1
command_pathfinder
machine_activator
sequence_builder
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

Do not build a complex coding engine.

Do not build a real IDE, compiler, parser, or advanced debugging system.

Keep code modular and easy to extend.

Recommended architecture:

```text
CodeKeysWorkshopGame
WorkshopScene
RobotRepairPanel
CodingChallengePanel
SymbolGuide
CommandTile
SymbolTargetToken
TypedInputBuffer
WorkshopProgressPanel
useCodeKeysWorkshopEngine
```

Only create these components if they fit the existing repo structure.

If existing shared components already cover some responsibilities, reuse them.

Do not create a new `VisualKeyboard` if the shared Keyboard Coach or existing VisualKeyboard already covers keyboard guidance.

---

## MVP Scope

MVP should include:

```text
/gaming/code-keys-workshop route
Gaming Hub card
grade-based challenge/task dataset
ready/start state
workshop challenge gameplay loop
one primary active target at a time
current command tile
current key/symbol target token
typed input buffer
sequence progress display
instruction/challenge panel
Keyboard Coach or shared VisualKeyboard integration
symbol and number-row guidance where practical
correct input handling
gentle retry handling
hint behavior after repeated attempts
machine activation handling
sequence completion handling
XP/streak/accuracy tracking
round timer or challenge goal
pause/resume
assist settings consumption
reduced motion behavior
high contrast behavior
larger command tiles/letters where practical
simplified commands where practical
extra hints where practical
shared round summary
Supabase save attempt
fail-soft save copy
sound hooks or safe stubs
```

Do not overbuild advanced pseudo-code parsing, AI-generated tasks, full coding lessons, compiler behavior, teacher dashboards, complex achievements, inventory systems, shops, or custom keyboard systems unless existing systems already support them.

---

## Guardrails

Do not add:

```text
duplicate Keyboard Coach
duplicate top bar
duplicate assist panel
duplicate round summary
full baked-in keyboard panel inside the workbench
new auth/profile/progress systems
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
weapons
enemies
scary robots
hacker/surveillance imagery
dark terminal aesthetics
harsh red failure UI
system-error style failure screen
XP deduction for mistakes
shame-based feedback
raw backend errors shown to students
cash register sounds
casino sounds
coin pickup sounds
loot chest sounds
hacker alarm sounds
security breach sounds
buzzer failure sounds
```

---

## Testing Checklist

After implementation, run the project’s existing lint/type/build/test commands if available.

Verify:

### Route / Hub

* [ ] `/gaming/code-keys-workshop` loads.
* [ ] Code Keys Workshop card appears on Gaming Hub.
* [ ] Back to Gaming works.
* [ ] Shared Game Shell is used where available.

### Grade Difficulty

* [ ] Grade selector changes challenge difficulty/content.
* [ ] Kindergarten uses simple patterns/symbols.
* [ ] 1st grade uses simple patterns and number-row familiarity.
* [ ] 2nd grade uses simple commands and letter-number combinations.
* [ ] 3rd grade uses beginner logic patterns and symbol combinations.
* [ ] 4th/5th grade uses beginner coding-style patterns and pseudo-code.
* [ ] Difficulty scaling remains gradual.

### Gameplay

* [ ] Workshop scene appears.
* [ ] Robot/machine/invention progress appears.
* [ ] Command tiles render.
* [ ] Active command tile is clear.
* [ ] Current key/symbol target token is readable.
* [ ] Typed input buffer works.
* [ ] Backspace works.
* [ ] Enter submits where applicable.
* [ ] Sequence progress displays correctly.
* [ ] Instruction/challenge panel is clear.
* [ ] Correct typing progresses workshop.
* [ ] Incorrect typing allows retry gently.
* [ ] Hint behavior works after repeated attempts.
* [ ] Machine activation appears without combat/loot visuals.
* [ ] Sequence complete increments stats and XP.
* [ ] Round ends correctly.

### Keyboard Coach / VisualKeyboard

* [ ] Shared Keyboard Coach or VisualKeyboard is used.
* [ ] Active target key is highlighted.
* [ ] Number row highlights when relevant.
* [ ] Symbol keys highlight when relevant.
* [ ] Home-row guidance appears.
* [ ] Finger/path guidance appears if supported.
* [ ] Keyboard Coach updates after correct input.
* [ ] Keyboard Coach keeps same key after incorrect input.
* [ ] Keyboard Coach can be hidden/changed if supported.
* [ ] Visible by default for K–3 where relevant.
* [ ] Optional/collapsible for grades 4–5 where supported.
* [ ] No duplicate keyboard appears.
* [ ] No full baked-in keyboard panel appears inside the workbench.

### XP / Summary / Save

* [ ] XP is awarded.
* [ ] XP is not deducted.
* [ ] Accuracy is calculated.
* [ ] Best streak is tracked.
* [ ] Code Keys Workshop stats are passed to summary.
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
* [ ] Larger Command Tiles works or is safely stubbed.
* [ ] Slower Mode works or is safely stubbed.
* [ ] Reduced Simultaneous Targets works or is safely stubbed.
* [ ] Simplified Commands works or is safely stubbed.
* [ ] Extra Hints works or is safely stubbed.
* [ ] Sound toggle works or is safely stubbed.
* [ ] Layout works on desktop and tablet sizes.
* [ ] K–2 avoids harsh time pressure where practical.

### Sound

* [ ] Sounds are optional.
* [ ] Sound toggle mutes Code Keys Workshop sounds.
* [ ] No coin sounds.
* [ ] No cash register sounds.
* [ ] No casino sounds.
* [ ] No slot-machine sounds.
* [ ] No loot chest sounds.
* [ ] No hacker/security alert sounds.
* [ ] No harsh buzzer sounds.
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
* [ ] No scary robots.
* [ ] No hacker/surveillance imagery.
* [ ] No dark terminal theme.
* [ ] No harsh red failure UI.
* [ ] No system-error style failure screen.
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

Deliver a working or refined Code Keys Workshop MVP that:

```text
loads at /gaming/code-keys-workshop
appears in the Gaming Hub
uses the shared game architecture
uses shared Keyboard Coach or existing VisualKeyboard
uses shared assist controls
uses shared XP / Round Summary
uses Supabase save helpers if available
supports grade-scaled coding-readiness typing tasks
supports symbols, number-row practice, patterns, commands, and simple pseudo-code
supports typed input buffer with correction
tracks XP, accuracy, streak, and Code Keys Workshop stats
handles correct/retry/hint/machine-activation/sequence-complete states supportively
supports reduced motion/high contrast/larger letters/larger command tiles/slower mode where practical
supports simplified commands and extra hints where practical
saves progress fail-soft
avoids monetization/social/hacker/combat/harsh failure patterns
```

Prioritize:

```text
keyboard confidence
symbol familiarity
coding-readiness
beginner logic sequencing
readability
calm maker-lab flow
maintainability
accessibility
reusable architecture
```

Over:

```text
advanced coding features
strict syntax enforcement
compiler behavior
chaotic visuals
loot mechanics
punishment mechanics
unnecessary new systems
```

```
```
