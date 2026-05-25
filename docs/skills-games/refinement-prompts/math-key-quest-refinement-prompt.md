

The attached initial build prompt defines Math Key Quest as a **K–5 math-keyboarding game** focused on typed math answers, number-row familiarity, math facts, symbol recognition, accuracy, XP/progression, Supabase save behavior, and child-safe quest progression. 

````markdown
# Math Key Quest Refinement Prompt

**File:** `/docs/skills-games/refinement-prompts/math-key-quest-refinement-prompt.md`  
**Game:** Math Key Quest  
**Module:** Sage Quest Kids – Skills  
**Prompt Type:** Codex refinement prompt  
**Purpose:** Refine or complete the Math Key Quest game using the existing Sage Quest Kids codebase, shared systems, prepared visual assets, keyboard guidance, grade-based math task logic, quest effects, accessibility controls, XP/progression, and Supabase save behavior.

---

## Codex Prompt

You are working inside the existing Sage Quest Kids application.

Goal:

Refine or complete the **Math Key Quest** Skills Module game.

Math Key Quest is a K–5 educational **math-keyboarding, number typing, arithmetic, equation-building, operation recognition, answer entry, place-value, pattern, fraction/decimal, and math fluency game**.

Students guide a safe magical math quest forward by typing numbers, using the number row, selecting math operations, solving prompts, completing equations, lighting number paths, unlocking friendly math gates, and completing puzzle challenges.

The game should combine:

```text
typed math answers
+ number-row keyboard guidance
+ dynamic grade-based math prompts
+ safe magical quest progression
````

The game should feel like:

```text
a magical math-number quest
a safe puzzle temple / math courtyard
a number-row keyboarding adventure
an equation-building quest
a polished K–5 edtech math fluency workspace
```

It should not feel like:

```text
a casino game
a store/shop game
a combat game
a dark dungeon danger game
a harsh timed math drill
a worksheet-only interface
a punishment-based math test
```

---

## Important Architecture Rules

Do not rebuild the entire app.

Do not create:

```text
new authentication system
new profile system
new progress backend
monetization
coins
gems
cash sounds
store/shop features
public leaderboards
chat/messaging
ads
external child-facing links
```

Use existing shared systems wherever available:

```text
Shared Game Shell
Gaming Hub
grade selector
existing user profile
existing Supabase helpers
existing XP/progression helpers
existing achievement helper
Accessibility / Assist Controls
XP / Round Summary System
Supabase Progress Layer
existing shared game components
existing styling/design system
shared VisualKeyboard component if available
shared Keyboard Coach / keyboard guidance components if available
```

---

## Primary Route

Create, complete, or refine:

```text
/gaming/math-key-quest
```

The game should be reachable from the existing Gaming Hub.

---

## Gaming Hub Integration

Add or verify the Math Key Quest card in the Gaming Hub.

Game card:

```text
Title: Math Key Quest
Description: Solve math challenges by typing answers and using number keys with confidence.
Skills: Keyboarding, number row, math facts, symbols, accuracy
Recommended grades: K–5
```

Do not create a separate hub or route system.

---

## Primary Asset References

Use these implementation-support assets:

```text
/assets/skills/math-key-quest/background.png
/assets/skills/math-key-quest/sprite-sheet.png
/assets/skills/math-key-quest/sprite-sheet-keyboard.png
/assets/skills/math-key-quest/sprite-sheet-quest-effects.png
/assets/skills/math-key-quest/interaction-state-diagram.png
/assets/skills/math-key-quest/interaction-state-diagram-keyboard.png
/assets/skills/math-key-quest/interaction-state-diagram-effects.png
/assets/skills/math-key-quest/asset-manifest.md
/assets/skills/math-key-quest/animation-notes.md
/assets/skills/math-key-quest/sound-notes.md
/assets/skills/math-key-quest/reference/README.md
```

These assets are planning/reference materials.

Do not force exact pixel-perfect recreation if the current project architecture does not support it.

Use written documentation as the stronger source of truth when visual assets conflict with implementation constraints.

---

## Existing Original Prompt Reference

The original build prompt established these core requirements:

```text
/docs/skills-games/initial-build-prompts/MathKeyQuest.md
```

If this exact file path does not exist, use the available original Math Key Quest prompt content in the repo or current planning docs.

Preserve the original intent:

```text
K–5 educational math-keyboarding game
/gaming/math-key-quest route
Gaming Hub integration
existing grade selector
existing XP/progression system
existing user profile
existing Supabase helper functions
accessibility settings
shared game components
shared VisualKeyboard if available
typed answer entry
number-row keyboard guidance
math symbol recognition
correct answers progress the quest
incorrect answers allow gentle retry
XP/progression
round summary
Supabase save
no monetization
no coins/gems/cash/shop/store
no public leaderboard
no chat
```

---

## Current Source-of-Truth Methodology

Math Key Quest has a **three-system structure**:

```text
1. Main Math Gameplay System
2. Keyboard / Numeric Input Guidance System
3. Quest Effects / Progression System
```

### Main Math Gameplay System

The Main Math Gameplay System owns:

```text
route entry
ready/start
grade-based math task generation
dynamic educational math content
math prompt rendering
number answer validation
operation validation
equation validation
place-value validation
fraction/decimal validation
pattern/sequence validation
word problem validation
correct/retry feedback
assist controls
round summary handoff
Supabase save handoff
```

### Keyboard / Numeric Input Guidance System

The Keyboard / Numeric Input Guidance System owns:

```text
number-row guidance
operation-key guidance
typed-answer input behavior
target-key highlighting
home-row support
digit slots
Enter / Backspace / Clear handling
touch numeric pad support
keyboard assist modes
keyboard-related reduced motion
keyboard-related high contrast
keyboard stats handoff
```

The Keyboard System provides guidance and routes input.

The Main Gameplay System owns final correctness validation.

### Quest Effects / Progression System

The Quest Effects / Progression System owns:

```text
quest progress events
number path lighting
safe math gate unlocking
equation portal completion
correct math success effects
gentle retry / recovery effects
hint and strategy effects
place-value progress effects
fraction and decimal progress effects
pattern and sequence progress effects
mastery and milestone effects
reduced-motion quest effects
high-contrast quest effects
quest stats
summary integration
save handoff
```

---

## Core Gameplay Loop

Implement or refine this loop:

```text
Student enters /gaming/math-key-quest
→ Shared Game Shell loads
→ user/profile/progress context loads
→ grade context is resolved
→ assist settings load
→ Math Key Quest task dataset loads
→ Ready state appears
→ student starts round
→ grade-based math task is selected
→ math prompt appears
→ answer input receives focus
→ visual keyboard highlights useful number/symbol keys
→ student types or selects the answer
→ answer validates by task type
→ correct answer updates XP, streak, stats, keyboard feedback, and quest progress
→ quest effect lights path / opens gate / completes portal / moves character forward
→ incorrect answer gives gentle retry and optional hint
→ round ends by challenge count or optional timer
→ shared round summary appears
→ Supabase Progress Layer saves result fail-soft
```

---

## Game Concept

Students guide a character through a math quest by solving typed-answer math prompts.

Correct answers may:

```text
light a stepping stone
open a friendly math gate
build a bridge
power a friendly robot
reveal a map path
complete an equation portal
move the character forward
unlock the next safe puzzle step
```

Avoid treasure, money, shopping, cash, coin, gems, loot, store, or casino framing.

Quest progress should represent:

```text
math confidence
problem-solving progress
keyboard fluency
number-row familiarity
operation recognition
equation-building growth
```

Not:

```text
currency collection
gambling rewards
combat victory
enemy defeat
purchased upgrades
loot discovery
```

---

## Screen Layout

Use the existing Shared Game Shell pattern where possible.

### Top Bar

Should come from Shared Game Shell if available.

Include or support:

```text
Back to Gaming
Math Key Quest
Grade level
XP earned this round
Streak
Accuracy
Sound toggle
Assist
Pause
```

Do not create duplicate top bars.

### Main Quest Scene

Math Key Quest owns this area.

Include:

```text
quest path or puzzle scene
current visual progress object
character or path progress if feasible
safe math gate / bridge / portal / map path
correct-answer visual progression
```

### Math Answer Area

Include:

```text
large readable math prompt
typed answer field
equation slots where appropriate
answer choices where appropriate
optional hint area
optional step support for younger students or assist settings
```

### Keyboard Support Area

Use shared `VisualKeyboard` if available.

Include:

```text
standard QWERTY layout
number row visible and emphasized
highlight useful target digit
highlight useful math symbol when relevant
support plus, minus, equals, decimal point, slash for fractions when used
show/hide keyboard guide
default visible for K–3
optional/collapsible for grades 4–5
home-row reminder available but less prominent than number guidance
```

---

## On-Screen Keyboard Requirements

Use the shared `VisualKeyboard` component if available.

Requirements:

```text
standard QWERTY layout
number row visible
highlight digits needed for the answer
highlight next needed digit where practical
highlight math symbol keys when relevant
support show/hide keyboard guide
default visible for K–3
optional/collapsible for 4th–5th grade
large readable key labels
high contrast support
reduced motion support
keyboard navigable controls
```

Keyboarding guidance examples:

```text
Use the number row to type your answer.
Find 7 near the top of the keyboard.
Press Enter when you are done.
Use Backspace to fix a number.
Use the decimal point for this answer.
Use the slash key for a fraction.
```

Do not overload students with too much text.

---

## Task System

Create a flexible task system so additional math challenge types can be added later.

Recommended task types:

```ts
type MathKeyQuestTaskType =
  | "type_number"
  | "count_and_type"
  | "addition"
  | "subtraction"
  | "multiplication"
  | "division"
  | "missing_number"
  | "place_value"
  | "fraction_answer"
  | "decimal_answer"
  | "variable_answer"
  | "order_of_operations"
  | "word_problem_number_answer"
  | "operation_recognition"
  | "equation_building"
  | "pattern_next_step";
```

Each task object should include:

```ts
type MathKeyQuestTask = {
  grade_level: number;
  task_type: MathKeyQuestTaskType;
  instruction: string;
  prompt: string;
  answer: string;
  hint?: string;
  allowed_inputs: string[];
  xp_value: number;
  difficulty: "easy" | "medium" | "hard";
  visual_support?: {
    type:
      | "objects"
      | "number_line"
      | "place_value"
      | "fraction_bar"
      | "fraction_circle"
      | "equation_slots"
      | "pattern_path"
      | "none";
    data?: unknown;
  };
};
```

Example 2nd grade task:

```ts
const gradeTwoTask: MathKeyQuestTask = {
  grade_level: 2,
  task_type: "addition",
  instruction: "Type the answer to open the bridge.",
  prompt: "24 + 8 = ?",
  answer: "32",
  hint: "Add 24 and 8. Try making 30 first.",
  allowed_inputs: ["0","1","2","3","4","5","6","7","8","9"],
  xp_value: 15,
  difficulty: "easy",
  visual_support: {
    type: "equation_slots"
  }
};
```

Example 5th grade task:

```ts
const gradeFiveTask: MathKeyQuestTask = {
  grade_level: 5,
  task_type: "variable_answer",
  instruction: "Solve for n to power the gate.",
  prompt: "3 × n = 21",
  answer: "7",
  hint: "Think: 21 divided by 3.",
  allowed_inputs: ["0","1","2","3","4","5","6","7","8","9"],
  xp_value: 25,
  difficulty: "medium",
  visual_support: {
    type: "equation_slots"
  }
};
```

---

## Grade-Based Difficulty

Use grade context to select math complexity, keyboard guidance, visual support, hint availability, and timer behavior.

### Kindergarten

Use:

```text
number recognition
count objects and type the number
match numerals
answers 0–10
large prompts
large number tiles
visual object counting support
no timer by default
keyboard guide always visible
strong visual support
```

Examples:

```text
Count 3 stars → type 3.
What number is shown? 5
Which comes next: 1, 2, 3, __
```

### 1st Grade

Use:

```text
addition/subtraction within 20
missing numbers
simple counting patterns
one- or two-digit answers
large prompts
keyboard guide visible by default
```

Examples:

```text
4 + 3 = __
9 - 2 = __
10 + 5 = __
```

### 2nd Grade

Use:

```text
addition/subtraction within 100
place value basics
even/odd
simple skip counting
short word problems
number-row support available
```

Examples:

```text
24 + 8 = __
45 - 10 = __
What is the tens digit in 63?
```

### 3rd Grade

Use:

```text
multiplication/division facts
addition/subtraction review
basic fractions as concepts
simple word problem answers
optional time challenge
keyboard guide available
```

Examples:

```text
7 × 4 = __
36 ÷ 6 = __
What is half of 10?
```

### 4th Grade

Use:

```text
multi-digit multiplication/division
fractions
decimals
rounding
multi-step problems
keyboard guide collapsible
```

Examples:

```text
12 × 8 = __
3/4 = __ out of 4 parts
Round 347 to the nearest ten.
```

### 5th Grade

Use:

```text
decimals
fractions
percent basics
variables
order of operations basics
multi-step word problems
keyboard guide optional/collapsible
more precise input if assist allows
```

Examples:

```text
0.5 + 0.25 = __
3 × n = 21, n = __
25% of 100 = __
8 + 2 × 3 = __
```

Older-grade UI should be polished and not babyish.

---

## Round Structure

Default round:

```text
8 math challenges or 60 seconds
```

Kindergarten should use:

```text
task-count rounds
no timer by default
```

Older grades may optionally use:

```text
timed challenge mode
```

Include:

```text
Start
Pause
Resume
End Round
Round Summary
Play Again
Return to Gaming
```

---

## Input Behavior

The student types into a focused answer area.

Support:

```text
keyboard input
numeric key capture
Backspace
Enter to submit
decimal point for decimal tasks
slash for fraction tasks only when used
operation symbols where relevant
answer tile click/tap where relevant
touch numeric pad where feasible
case-insensitive handling if text appears in future tasks
```

Input rules:

```text
Prevent irrelevant character input where practical.
Do not clear the answer harshly after one mistake.
Allow retry.
Backspace should edit typed answers.
Enter should submit full answers where appropriate.
Clear should reset the current answer without resetting the full task.
```

For multi-digit answers:

```text
highlight next useful digit where practical
support typed-answer field
support digit slot visualization
allow Backspace correction
keep answer editable after retry
```

For decimal tasks:

```text
allow decimal point
highlight decimal point key where practical
validate decimal answer according to task rules
```

For fraction tasks:

```text
allow slash only when fraction input is expected
support numerator/denominator visual slots where practical
validate equivalent answers only if the task supports equivalence
```

---

## Main Gameplay Validation

### Correct

If correct:

```text
show correct math glow
mark prompt complete
lock answer or fill slot
update XP
update streak
update accuracy
send keyboard feedback event
send quest progress event
queue next task or round complete check
```

Student-facing copy:

```text
Nice number!
Correct answer!
Great equation!
Operation matched!
Math path lit!
Gate ready to unlock!
Quest progress!
```

### Incorrect

If incorrect:

```text
show soft purple retry feedback
keep answer editable
optional key/slot hint
optional strategy hint after repeated attempts
quietly update accuracy
continue current task
```

Supportive copy:

```text
Almost — try another number.
Check the operation.
Try the next step.
Look at the place value.
Let’s try that equation again.
```

Avoid:

```text
Wrong
Failed
Bad Math
Game Over
You Lost
Mission Failed
red X
buzzer
danger alarm
broken gate
scary portal
shame-based feedback
```

Important:

```text
No XP deduction for retries.
Misses are retry opportunities, not failure moments.
Do not damage gates, paths, portals, or quest objects after a mistake.
```

---

## Hint Behavior

Hint behavior:

```text
First incorrect attempt: gentle visual cue
Second incorrect attempt: show hint
Third incorrect attempt: offer “show step” if difficulty assist is enabled
Do not auto-solve unless a future setting allows it
```

Hint types:

```text
show first step
highlight useful number key
highlight useful operation key
show number path
place-value hint
fraction hint
decimal hint
pattern hint
equation slot hint
remove distractor where applicable
slow challenge
practice without timer
```

Hints should be private, supportive, and non-shaming.

Avoid:

```text
Easy Mode
Weak Mode
Bad at Math
Penalty Help
Remedial labels
```

---

## Quest Effects System

When a task is completed correctly, send a quest progress event.

Recommended event types:

```ts
type MathKeyQuestProgressEvent =
  | "problem_solved"
  | "number_typed_correctly"
  | "operation_matched"
  | "equation_completed"
  | "place_value_completed"
  | "fraction_completed"
  | "decimal_completed"
  | "pattern_completed"
  | "math_gate_progressed"
  | "number_path_lit"
  | "hint_used_successfully"
  | "retry_recovery"
  | "mastery_milestone_reached"
  | "round_quest_completed";
```

Quest effect behavior:

```text
correct answer lights a number path
correct answer opens a friendly math gate
correct equation completes a safe portal ring
place-value answer glows relevant manipulatives
fraction/decimal answer updates safe math effects
pattern answer advances a path connector
completed round shows calm quest-complete glow
```

Avoid:

```text
broken gates
hazardous gates
scary portals
dark dungeon energy
destructive effects
damage effects
explosions
danger visuals
coin bursts
gem rewards
jackpots
loot rewards
treasure rewards
casino celebrations
money imagery
```

---

## Keyboard / Numeric Input Guidance

Use shared keyboard components when available.

Keyboard guidance should:

```text
highlight number row keys
highlight target digit
highlight symbols when relevant
support plus, minus, equals, decimal point, slash for fractions when used
support Backspace
support Enter
support Clear if provided
support show/hide keyboard guide
support home-row reminder but keep number guidance primary
```

Keyboard guide default:

```text
K–3: visible by default
4th–5th: optional/collapsible
```

Keyboard Coach modes:

```ts
type MathKeyKeyboardCoachMode =
  | "full"
  | "compact"
  | "minimal"
  | "hidden";
```

The keyboard layer should not own final correctness.

Correctness belongs to Main Math Gameplay validation.

---

## XP and Progression

Use competency XP, not currency.

Award XP for:

```text
correct number answer
correct math fact
correct operation recognition
completed equation
completed place-value task
completed fraction/decimal task
completed pattern task
completed word problem
completed round
high accuracy
new personal best
mastered math fact
mastered number key
improvement over prior score
no-hint completion
```

Example XP:

```text
Correct number recognition: 2 XP
Correct basic fact: 5 XP
Correct multi-step problem: 8 XP
Complete round: 15 XP
Accuracy above 80%: 15 XP bonus
New personal best: 20 XP bonus
No-hint completion: 10 XP bonus
Gate unlocked: 10 XP
```

Do not deduct XP.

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
casino-style win
money imagery
```

XP is educational progress, not money or currency.

---

## Game-Specific Stats

Track stats for shared XP / Round Summary System and Supabase Progress Layer.

Recommended stats:

```ts
type MathKeyQuestStats = {
  problems_completed: number;
  problems_solved: number;
  operation_types_practiced: string[];
  missed_facts: string[];
  number_keys_used: string[];
  mastered_number_keys: string[];
  mastered_math_facts: string[];
  average_response_time: number;
  hints_used: number;
  keyboard_guide_used: boolean;

  numbers_typed: number;
  operations_matched: number;
  equations_completed: number;
  place_value_tasks_completed: number;
  fractions_practiced: number;
  decimals_practiced: number;
  patterns_completed: number;
  word_problems_solved: number;

  number_paths_lit: number;
  math_gates_unlocked: number;
  portals_completed: number;
  quest_progress_percent: number;
  retry_recovery_events: number;
  mastery_milestones: string[];

  keys_pressed?: number;
  correct_key_entries?: number;
  corrected_retries?: number;
  equation_slots_completed?: number;

  total_attempts: number;
  total_correct: number;
  incorrect_attempts: number;
  accuracy: number;
  best_streak: number;

  assist_mode_used?: boolean;
  grade_level?: string;
  reduced_motion_used?: boolean;
  high_contrast_used?: boolean;
};
```

Recommended round result:

```ts
type MathKeyQuestRoundResult = {
  game_key: "math_key_quest";
  grade_level?: string;
  xp_earned: number;
  accuracy?: number;
  total_correct: number;
  total_attempts: number;
  best_streak: number;
  game_specific_stats: MathKeyQuestStats;
};
```

---

## Supabase Integration

Use existing logged-in user profile and existing helper functions where possible.

Existing or expected helpers may include:

```text
getUserGameProgress(userId, "math_key_quest")
saveUserGameProgress(userId, "math_key_quest", progressData)
awardXP(userId, "math_key_quest", amount, reason)
calculateLevelFromXP(xp)
```

Save after each completed round:

```text
user_id
game_key: math_key_quest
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
mastered_number_keys
mastered_math_facts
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

## Achievements

Use existing achievement helper if available.

Suggested achievements:

```text
first_math_quest_completed
five_facts_in_a_row
number_row_navigator
multiplication_pathfinder
decimal_discoverer
equation_gate_opener
fraction_path_lighter
```

Do not create public rankings or leaderboards.

---

## Accessibility and Assist Controls

Required:

```text
large readable math prompts
high contrast
reduced motion support
sound toggle
mute option
keyboard navigable menus
clear instructions
no rapid flashing
no tiny targets
avoid time pressure for K–1
provide hints without shame
allow keyboard guide to stay visible
provide visual feedback without relying only on sound
desktop and tablet layout support
```

Assist options:

```text
Larger Numbers
Larger Answer Tiles
Larger Input
Show Target Key
Show Number Row
Show Operation Hint
Show First Step
Highlight Equation Slot
Reduced Motion
High Contrast
Sound
Visual Support
Touch-Friendly Mode
Practice Without Timer
Keyboard Coach Mode
```

Assist should not shame the student.

Avoid labels such as:

```text
Easy Mode
Weak Mode
Bad at Math
Slow Learner
Remedial Mode
Penalty Help
```

---

## Reduced Motion

Reduced Motion should:

```text
reduce number tile bounce
reduce operation tile bounce
reduce keyboard key pulse loops
disable large path sparkle movement
disable gate burst
disable portal spin
disable moving particles
disable large success burst
disable large mastery burst
use static state changes
show static success border
preserve quest progress clarity
```

Reduced Motion should not make the game harder.

Reduced Motion should not reduce reward clarity.

---

## High Contrast

High Contrast should:

```text
increase number tile outlines
increase answer tile outlines
increase operation tile outlines
increase equation slot outlines
increase keyboard key outlines
increase path/gate/portal separation
increase correct/retry distinction
increase text contrast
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

## Animation Requirements

Use the Math Key Quest animation notes.

Core expectations:

```text
math prompts are easy to understand
typed answer input feels responsive
number row target key highlight is clear
operation-key guidance is visible where relevant
equation slots clearly fill
correct answers show satisfying but calm success
retry feedback is supportive and non-punitive
quest progress lights paths, opens safe gates, or completes portals
mastery effects reward learning without currency/casino framing
reduced motion meaningfully reduces movement
high contrast improves readability
shared systems are not duplicated
guardrails are preserved
```

Avoid:

```text
broken gate
scary portal
cash burst
coin burst
gem reward
loot animation
shop unlock
combat hit
trap trigger
danger flash
red failure flash
shame animation
destructive effects
```

---

## Sound Design

Use placeholder sound hooks only if actual audio assets are unavailable.

Allowed sounds:

```text
soft number tap
gentle key click
light operation chime
equation slot sparkle
warm correct-answer chime
soft math sparkle
aqua focus ping
warm gold path light
safe gate glow
friendly gate open shimmer
soft portal charge
calm portal completion chime
place-value block glow
fraction ring shimmer
decimal dot ping
pattern trail sparkle
hint strategy bell
supportive retry shimmer
calm mastery chord
gentle round-complete chime
```

Avoid:

```text
coin sounds
cash register sounds
casino sounds
slot-machine sounds
loot chest sounds
store purchase sounds
jackpot sounds
weapon sounds
combat sounds
monster sounds
danger alarms
loud buzzer
failure/shame sounds
broken gate sounds
scary portal sounds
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

Do not build a 3D dungeon system.

Do not build economy/resource management.

Do not build combat or enemy systems.

Keep code modular and easy to extend.

Recommended components:

```text
MathKeyQuestGame
QuestScene
MathPromptPanel
NumericAnswerInput
MathEquationSlots
MathAnswerTiles
VisualKeyboard if not already shared
NumberRowGuide
MathKeyKeyboardLayer
MathKeyKeyboardCoach
MathKeyQuestEffects
NumberPathProgress
MathGateUnlock
EquationPortalCompletion
HintPanel
RoundSummaryAdapter
```

Recommended hooks/utilities:

```text
useMathKeyTask
useMathKeyInput
useMathKeyValidation
useMathKeyKeyboard
useMathKeyQuestEffects
useMathKeyStats
useMathKeyAssist
```

Only create these components if they fit the existing repo structure.

If existing shared components already cover some responsibilities, reuse them.

---

## MVP Scope

MVP should include:

```text
/gaming/math-key-quest route
Gaming Hub card
grade-based task dataset
typed answer input field
number-row keyboard guidance
target digit highlighting
Enter to submit
Backspace support
decimal point support where needed
slash support for fraction tasks where needed
basic visual quest scene
correct answer lights path / opens gate / advances quest
incorrect answer allows gentle retry
hint after repeated attempts
XP awarding
round summary
Supabase save attempt
fail-soft save copy
reduced motion support
high contrast support
sound hooks or safe stubs
```

Recommended first task types:

```text
type_number
count_and_type
addition
subtraction
multiplication
division
missing_number
place_value
fraction_answer
decimal_answer
variable_answer
order_of_operations
word_problem_number_answer
```

Do not overbuild:

```text
complex game engine
advanced 3D scene
procedural quest map
currency systems
market/sales loops
cash/coin rewards
combat
enemy systems
public leaderboards
chat systems
custom auth/profile/progress systems
monetization systems
```

---

## Guardrails

Do not add:

```text
duplicate top bar
duplicate assist panel
duplicate keyboard system
duplicate round summary
new auth/profile/progress systems
monetization
coins
gems
cash
cash sounds
wallet
store
shop
loot chest
treasure pile
public leaderboard
ranking
chat
messaging
ads
combat UI
weapons
traps
enemies
monsters
predators
danger signs
harsh red failure UI
injury
fire
explosions
scary dungeon
dark temple threat
falling hazards
casino visuals
slot-machine visuals
money reward imagery
broken hazardous gate
scary portal
destructive effects
Game Over failure screen
Mission Failed failure screen
shame-based feedback
XP deduction for retries
fixed equations baked into art
fixed math answers baked into art
fixed number row sequence baked into art
fixed operation problems baked into art
fixed pattern answers baked into art
fixed quest puzzle solution baked into art
raw backend errors shown to students
```

---

## Testing Checklist

After implementation, run the project’s existing lint/type/build/test commands if available.

Verify:

### Route / Hub

* [ ] `/gaming/math-key-quest` loads.
* [ ] Math Key Quest card appears on Gaming Hub.
* [ ] Back to Gaming works.
* [ ] Shared Game Shell is used where available.
* [ ] No duplicate shared UI appears.

### Grade Difficulty

* [ ] Grade selector changes math difficulty.
* [ ] Kindergarten uses number recognition/counting.
* [ ] 1st grade uses addition/subtraction within 20.
* [ ] 2nd grade supports addition/subtraction within 100, place value, even/odd, and skip counting.
* [ ] 3rd grade supports multiplication/division facts and basic fractions.
* [ ] 4th grade supports multi-digit math, fractions, decimals, rounding, and multi-step problems.
* [ ] 5th grade supports decimals, fractions, percent basics, variables, order of operations, and multi-step problems.
* [ ] Older-grade UI feels polished and not babyish.
* [ ] Younger-grade UI remains friendly and accessible.

### Keyboard / Typing

* [ ] Student can type into focused answer area.
* [ ] Numeric keys are captured cleanly.
* [ ] Backspace works.
* [ ] Enter submits.
* [ ] Decimal point works for decimal tasks.
* [ ] Slash works only for fraction tasks where used.
* [ ] Irrelevant character input is prevented where practical.
* [ ] Incorrect input does not harshly clear the answer.
* [ ] Number-row keys are highlighted.
* [ ] Target digit is highlighted where practical.
* [ ] Math symbol keys are highlighted when relevant.
* [ ] Keyboard guide is visible by default for K–3.
* [ ] Keyboard guide is optional/collapsible for 4th–5th grade.
* [ ] Shared VisualKeyboard is reused if available.

### Gameplay / Quest Progression

* [ ] Correct answers progress the quest.
* [ ] Correct answer can light a path.
* [ ] Correct answer can open a gate.
* [ ] Correct answer can build a bridge or advance a quest object if implemented.
* [ ] Correct equation can complete a portal if implemented.
* [ ] Incorrect answers allow retry gently.
* [ ] Hints appear after repeated attempts.
* [ ] No XP is deducted for mistakes.
* [ ] Quest visuals are safe and non-combat.

### XP / Summary / Save

* [ ] Correct answers award XP.
* [ ] Completed tasks award XP.
* [ ] Completed round awards XP.
* [ ] Accuracy bonus can award XP if implemented.
* [ ] Personal best bonus can award XP if implemented.
* [ ] Round summary appears.
* [ ] Game-specific stats are passed to summary.
* [ ] Progress attempts to save to Supabase.
* [ ] Game continues if Supabase save fails.
* [ ] “Progress will sync when available.” appears if save fails.
* [ ] Raw backend errors are not shown.

### Accessibility

* [ ] Large readable math prompts are used.
* [ ] High Contrast works or is safely stubbed.
* [ ] Reduced Motion works or is safely stubbed.
* [ ] Sound toggle works or is safely stubbed.
* [ ] Keyboard navigable menus work.
* [ ] No rapid flashing appears.
* [ ] No tiny targets are required.
* [ ] Time pressure is avoided for K–1.
* [ ] Keyboard guide can stay visible.
* [ ] Visual feedback does not rely only on sound.
* [ ] Assist options do not shame the student.

### Sound

* [ ] Sounds are optional.
* [ ] Sound toggle mutes Math Key Quest sounds.
* [ ] No coin sounds.
* [ ] No cash register sounds.
* [ ] No casino sounds.
* [ ] No slot-machine sounds.
* [ ] No loot chest sounds.
* [ ] No jackpot sounds.
* [ ] No loud buzzer.
* [ ] No failure/shame sounds.
* [ ] No broken gate sounds.
* [ ] No scary portal sounds.
* [ ] Visual feedback still works with sound off.

### Guardrails

* [ ] No monetization language.
* [ ] No coins/gems/cash.
* [ ] No store/shop.
* [ ] No loot chest.
* [ ] No public leaderboard/ranking.
* [ ] No chat/messaging.
* [ ] No combat UI.
* [ ] No weapons.
* [ ] No traps.
* [ ] No enemies/monsters/predators.
* [ ] No danger signs.
* [ ] No harsh red failure UI.
* [ ] No scary dungeon framing.
* [ ] No dark temple threat.
* [ ] No falling hazards.
* [ ] No casino visuals.
* [ ] No slot-machine visuals.
* [ ] No money reward imagery.
* [ ] No broken hazardous gate.
* [ ] No scary portal.
* [ ] No destructive effects.
* [ ] No Game Over failure screen.
* [ ] No Mission Failed failure screen.
* [ ] No shame-based feedback.
* [ ] No XP deduction for retries.
* [ ] No fixed equations baked into art.
* [ ] No fixed math answers baked into art.
* [ ] No fixed number row sequence baked into art.
* [ ] No fixed operation problems baked into art.
* [ ] No fixed pattern answers baked into art.
* [ ] No fixed quest puzzle solution baked into art.
* [ ] No raw backend errors shown to students.

If any commands fail, summarize:

1. what failed
2. why it failed
3. what was fixed
4. what still needs human review

---

## Deliverable

Deliver a working or refined Math Key Quest MVP that:

```text
loads at /gaming/math-key-quest
appears in the Gaming Hub
uses the shared game architecture
uses shared assist controls
uses shared XP / Round Summary
uses Supabase save helpers if available
supports grade-adjusted math answer typing
supports number-row keyboard guidance
highlights target digits and relevant math symbols
supports Backspace and Enter
supports decimal and fraction input where appropriate
uses a safe magical math quest visual theme
progresses the quest after correct answers
supports gentle retry and hints
awards XP as educational progress
tracks problems completed, operations practiced, missed facts, number keys used, response time, hints used, keyboard guide use, mastered number keys, mastered math facts, accuracy, and best streak
supports reduced motion, high contrast, sound toggle, visual support, keyboard guide support, and practice without timer where practical
saves progress fail-soft
avoids monetization, coins, gems, cash, casino framing, combat, weapons, enemies, dark dungeon danger, broken gates, scary portals, destructive effects, public ranking, fixed math answers baked into art, and shame-based feedback
```

Prioritize:

```text
typing-first math interaction
number-row guidance
grade-based task quality
readable math prompts
gentle validation
safe quest progression
accessibility
maintainability
shared-system integration
```

Over:

```text
complex quest engine
advanced 3D scenes
currency systems
market/sales loops
cash/coin rewards
combat
enemy systems
chaotic animation
unnecessary new systems
```

```
```
