This manifest should reflect the **three-layer structure** we established for Math Key Quest:

```text
1. Main Math Gameplay System
2. Keyboard / Numeric Input Guidance System
3. Quest Effects / Progression System
```

The third interaction diagram confirms that the effects layer owns number-path lighting, math gate unlocking, equation portal completion, success/retry effects, hint/strategy effects, mastery, reduced motion, high contrast, quest stats, summary integration, and fail-soft save behavior. 

````markdown
# Math Key Quest Asset Manifest

**Game:** Math Key Quest  
**Module:** Sage Quest Kids – Skills  
**Asset Folder:** `/assets/skills/math-key-quest/`  
**Purpose:** Define the Math Key Quest visual/reference assets used to guide Codex planning, implementation, gameplay refinement, UI behavior, keyboard guidance, quest effects, animation, sound, accessibility, and guardrails.

---

## 1. Game Direction

Math Key Quest is a **K–5 educational math-keyboarding, number typing, arithmetic, equation-building, operation recognition, answer entry, place-value, pattern, fraction/decimal, and math fluency game**.

Students practice:

```text
typing numbers
using the number row
using numeric input
selecting operations
building equations
solving arithmetic prompts
completing missing-number tasks
recognizing place value
working with fractions and decimals
following number patterns
answering word problems
lighting number paths
unlocking safe math gates
completing friendly math puzzle challenges
````

The game should feel like:

```text
a magical math-number quest
a safe math puzzle courtyard
a number-row keyboarding adventure
an equation-building quest
a polished K–5 edtech math fluency workspace
```

It should **not** feel like:

```text
a casino game
a store/shop game
a combat game
a dungeon danger game
a harsh timed math test
a worksheet-only interface
a punishment-based math drill
```

Core gameplay identity:

```text
solve
→ type
→ build
→ validate
→ light path
→ unlock gate
→ grow confidence
```

Not:

```text
gamble
→ collect money
→ buy upgrades
→ fight enemies
→ punish mistakes
```

---

## 2. Active Folder Structure

Expected Math Key Quest asset folder:

```text
/assets/skills/math-key-quest/
  background.png
  sprite-sheet.png
  sprite-sheet-keyboard.png
  sprite-sheet-quest-effects.png
  interaction-state-diagram.png
  interaction-state-diagram-keyboard.png
  interaction-state-diagram-effects.png
  asset-manifest.md
  animation-notes.md
  sound-notes.md
  /reference/
```

Recommended optional future files:

```text
/assets/skills/math-key-quest/ui-state-sheet.png
/assets/skills/math-key-quest/ui-state-sheet-keyboard.png
/assets/skills/math-key-quest/ui-state-sheet-effects.png
/assets/skills/math-key-quest/reference/README.md
/assets/skills/math-key-quest/reference/background-draft.png
/assets/skills/math-key-quest/reference/sprite-sheet-draft.png
/assets/skills/math-key-quest/reference/sprite-sheet-keyboard-draft.png
/assets/skills/math-key-quest/reference/sprite-sheet-quest-effects-draft.png
/assets/skills/math-key-quest/reference/interaction-state-diagram-draft.png
/assets/skills/math-key-quest/reference/interaction-state-diagram-keyboard-draft.png
/assets/skills/math-key-quest/reference/interaction-state-diagram-effects-draft.png
/assets/skills/math-key-quest/reference/number-tile-reference.png
/assets/skills/math-key-quest/reference/equation-slot-reference.png
/assets/skills/math-key-quest/reference/keyboard-guidance-reference.png
/assets/skills/math-key-quest/reference/quest-effects-reference.png
/assets/skills/math-key-quest/reference/reduced-motion-reference.png
/assets/skills/math-key-quest/reference/high-contrast-reference.png
```

---

## 3. Active Asset Inventory

| Asset                                    | Status      | Purpose                                                                                                                                 |
| ---------------------------------------- | ----------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `background.png`                         | Required    | Magical math quest courtyard background with open readable center                                                                       |
| `sprite-sheet.png`                       | Required    | Core math gameplay sprites: number tiles, operation tiles, equation slots, answer tiles, manipulatives, prompt cards, validation states |
| `sprite-sheet-keyboard.png`              | Required    | Keyboard/numeric-input sprites: number-row keys, operation keys, typed-answer fields, digit slots, target key states, touch input       |
| `sprite-sheet-quest-effects.png`         | Required    | Quest effects sprites: path lighting, gate unlocking, portal completion, mastery, retry/recovery, reduced-motion, high-contrast         |
| `interaction-state-diagram.png`          | Required    | Main math gameplay state machine for task generation, prompts, validation, assist, summary, save                                        |
| `interaction-state-diagram-keyboard.png` | Required    | Keyboard guidance state machine for target keys, input routing, key feedback, assist, cleanup                                           |
| `interaction-state-diagram-effects.png`  | Required    | Quest effects state machine for path/gate/portal effects, mastery, accessibility variants, stats, save                                  |
| `asset-manifest.md`                      | Required    | Source-of-truth asset usage, system boundaries, rules, and constraints                                                                  |
| `animation-notes.md`                     | Required    | Defines math prompt, keyboard, path, gate, portal, retry, assist, reduced-motion, and high-contrast animation behavior                  |
| `sound-notes.md`                         | Required    | Defines safe math quest audio hooks and mute behavior                                                                                   |
| `/reference/README.md`                   | Recommended | Explains drafts, alternate designs, and supporting references                                                                           |

---

## 4. Source-of-Truth Priority

Codex should prioritize:

```text
1. existing codebase structure
2. existing Shared Game Shell behavior
3. existing Accessibility / Assist Controls behavior
4. existing XP / Round Summary System behavior
5. existing Supabase Progress Layer behavior
6. initial build prompt / markdown spec
7. Math Key Quest asset manifest
8. interaction-state-diagram.png
9. interaction-state-diagram-keyboard.png
10. interaction-state-diagram-effects.png
11. sprite-sheet.png
12. sprite-sheet-keyboard.png
13. sprite-sheet-quest-effects.png
14. background.png
15. animation-notes.md
16. sound-notes.md
17. reference folder
```

If there is conflict between older visual assets and the current methodology, prioritize:

```text
dynamic math content
dynamic numbers, equations, prompts, answers, fractions, decimals, and patterns
keyboard and numeric input support
number-row and operation-key guidance
correct/retry validation
safe quest progression
number path lighting
friendly math gate unlocking
safe equation portal completion
reduced motion and high contrast support
shared summary and Supabase fail-soft save behavior
```

---

## 5. Three-System Architecture

Math Key Quest should be interpreted as three connected systems.

---

### 5.1 Main Math Gameplay System

Defined primarily by:

```text
/assets/skills/math-key-quest/interaction-state-diagram.png
/assets/skills/math-key-quest/sprite-sheet.png
```

Owns:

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
correct/retry feedback
assist controls
round summary handoff
Supabase save handoff
```

---

### 5.2 Keyboard / Numeric Input Guidance System

Defined primarily by:

```text
/assets/skills/math-key-quest/interaction-state-diagram-keyboard.png
/assets/skills/math-key-quest/sprite-sheet-keyboard.png
```

Owns:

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

The Keyboard System provides guidance and routes input. The Main Gameplay System owns correctness validation.

---

### 5.3 Quest Effects / Progression System

Defined primarily by:

```text
/assets/skills/math-key-quest/interaction-state-diagram-effects.png
/assets/skills/math-key-quest/sprite-sheet-quest-effects.png
```

Owns:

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

The Main Gameplay System sends quest progress events to the Quest Effects System only after successful validation or supportive recovery events.

---

## 6. `background.png`

### File Path

```text
/assets/skills/math-key-quest/background.png
```

### Purpose

The background establishes the magical math quest world and provides a readable playfield.

### Visual Direction

The background should feel like:

```text
a friendly magical math quest courtyard
a safe number-path puzzle space
a math gate and equation portal environment
a bright-to-mid K–5 edtech math workspace
```

### Required Background Qualities

The background should support:

```text
dynamic math prompts
number typing overlays
answer tiles
equation slots
operation symbols
keyboard guidance
number-path effects
correct-answer sparkles
retry hints
assist prompts
progress overlays
round summary transitions
```

### Background May Include

```text
open central stone puzzle floor
blank glowing number-path tiles with no fixed numbers
blank equation pedestals
rounded math gate frames with no readable equations
soft operation-symbol motifs used decoratively
friendly puzzle columns
ancient-but-cute math ruins
glowing stepping stones
blank scrolls or tablets
soft magical chalk dust
constellation-like number sparkles
gentle lanterns
open sky
distant friendly library or temple arches
```

### Background Should Avoid

```text
baked-in UI
title text
readable labels
readable words
fixed equations
fixed math answers
fixed number keys
fixed keyboard panel
fixed gameplay panel
characters blocking the main gameplay area
coins
gems
cash
wallet/store/shop imagery
loot chest
treasure pile
public leaderboard
ranking
chat
combat UI
weapons
traps
enemies
monsters
predators
danger signs
harsh red warning visuals
injury
fire
explosions
scary dungeon
dark temple threat
falling hazards
casino visuals
slot-machine visuals
money reward imagery
```

### Gameplay Zones

Recommended layout zones:

```text
Top 15–20%:
Shared Game Shell top bar placement

Middle 55–60%:
main math prompt, equation-building, answer tiles, number-path, gate, portal, and quest feedback area

Bottom 20–25%:
typed answer field, numeric input, keyboard guide, objective panel, assist prompts, progress strip, or instructions
```

---

## 7. `sprite-sheet.png`

### File Path

```text
/assets/skills/math-key-quest/sprite-sheet.png
```

### Purpose

The main sprite sheet provides core math gameplay assets on a transparent background.

It should support:

```text
number tile interaction
operation tile interaction
equation slot placement
answer tile selection
math prompt cards
place-value manipulatives
fraction and decimal containers
pattern and sequence tiles
validation feedback
assist icons
progress / mastery icons
magical math quest props
```

It should **not** include the full keyboard guidance system. Keyboard assets belong in `sprite-sheet-keyboard.png`.

It should **not** include the full quest progression effects lifecycle. Path, gate, portal, and mastery effects belong in `sprite-sheet-quest-effects.png`.

### Main Sprite Sheet Asset Groups

#### 7.1 Number Tile Assets

Include:

```text
blank number tile
active number tile
hover number tile
selected number tile
dragging number tile
placed number tile
correct number tile
incorrect number tile
hint-highlighted number tile
disabled number tile
large beginner number tile
small advanced number tile
high-contrast number tile
```

Rules:

```text
Number tiles are blank containers only.
Actual numbers render dynamically in code.
Do not bake readable numbers or answer values into sprite assets.
```

#### 7.2 Operation Tile Assets

Include:

```text
blank addition tile
blank subtraction tile
blank multiplication tile
blank division tile
blank equals tile
blank comparison tile
blank parentheses tile
missing operation tile
unknown operation tile
correct operation tile
retry operation tile
hint operation tile
```

Generic operator symbols may be used where helpful, but do not create fixed equations or answer sequences.

#### 7.3 Equation Slot Assets

Include:

```text
empty equation slot
active equation slot
drop-ready equation slot
filled equation slot
correct equation slot
incorrect equation slot
hint equation slot
locked equation slot
high-contrast equation slot
touch-friendly equation slot
missing number slot
missing operation slot
answer entry slot
```

#### 7.4 Answer Tile Assets

Include:

```text
blank answer tile
active answer tile
hover answer tile
selected answer tile
correct answer tile
retry answer tile
hint answer tile
disabled answer tile
multiple-choice answer tile
typed-answer container
```

No fixed answer numbers.

#### 7.5 Math Prompt Card Assets

Include:

```text
blank math prompt card
active prompt card
challenge prompt card
beginner prompt card
advanced prompt card
hint prompt card
correct prompt card
retry prompt card
high-contrast prompt card
```

These should hold dynamic UI text such as equations, word problems, or instructions.

#### 7.6 Place-Value / Manipulative Assets

Include:

```text
ones cube
tens rod
hundreds flat
place-value tray
base-ten stack
bundle marker
decimal grid tile
fraction circle container
fraction bar container
number line segment
pattern block
array tile
```

Avoid fixed values or readable labels.

#### 7.7 Fraction / Decimal Assets

Include:

```text
blank fraction tile
blank fraction bar
blank fraction circle
blank decimal tile
blank percent tile
blank comparison tile
equivalent fraction pair container
mixed number container
```

All numerators, denominators, decimals, percents, and comparison values render dynamically.

#### 7.8 Pattern / Sequence Assets

Include:

```text
blank pattern tile
next-number slot
sequence path tile
skip-counting tile
pattern rule card
missing-step marker
increasing pattern marker
decreasing pattern marker
repeating pattern marker
```

No baked-in pattern numbers or answers.

#### 7.9 Validation Feedback Assets

Include:

```text
correct math sparkle
correct answer glow
equation complete ring
safe success burst
gentle retry shimmer
incorrect answer soft pulse
try-again glow
hint glow
target reveal glow
answer check marker
```

Avoid:

```text
red X
failure stamp
wrong badge
Game Over badge
buzzer icon
harsh red warning
```

#### 7.10 Quest Math Props

Include:

```text
blank scroll
blank stone tablet
blank equation pedestal
blank number pedestal
blank math gate mini-frame
blank puzzle plaque
soft magical chalk dust
small lantern glow
constellation sparkle
blank stepping stone
math rune border with no readable equation
```

#### 7.11 Assist / Accessibility Assets

Include:

```text
larger numbers icon
larger answer tiles icon
slower challenge icon
show number path icon
show operation hint icon
show first step icon
highlight target key icon
reduced motion icon
high contrast icon
sound icon
visual support icon
touch-friendly mode icon
practice without timer icon
```

Assist should feel like friendly quest guidance, not “Easy Mode.”

#### 7.12 Progress / Mastery Icons

Include:

```text
problems solved icon
numbers typed icon
operations matched icon
equations completed icon
place value mastered icon
fractions practiced icon
patterns completed icon
best streak icon
personal best sparkle
round complete badge
math confidence glow
```

Reward math growth, not currency.

---

## 8. `sprite-sheet-keyboard.png`

### File Path

```text
/assets/skills/math-key-quest/sprite-sheet-keyboard.png
```

### Purpose

The keyboard sprite sheet provides assets for number-row and numeric-input guidance.

It should support:

```text
number-row key states
operation-key states
utility key states
keyboard guide rows
target key highlighting
typed-answer fields
digit slots
keypress feedback
keyboard assist icons
touch/tablet numeric input
reduced-motion keyboard states
high-contrast keyboard states
```

### Keyboard Sprite Sheet Asset Groups

#### 8.1 Number Row Key Assets

Include:

```text
blank number-row key
default number-row key
active target number key
hover number key
pressed number key
correct number key
retry number key
hint-highlighted number key
disabled number key
large beginner number key
compact advanced number key
high-contrast number key
```

Actual numbers render dynamically by code.

#### 8.2 Operation Key Assets

Include:

```text
plus key
minus key
multiply key
divide key
equals key
decimal point key
comma key if needed
fraction slash key
parentheses key
comparison key
target operation key
correct operation key
retry operation key
hint operation key
high-contrast operation key
```

Generic symbols may be shown, but do not form fixed equations.

#### 8.3 Utility Key Assets

Include:

```text
Enter key
Backspace key
Delete key
Space key
Tab key if needed
Clear key
Submit key
Reset answer key
Next problem key
```

Use icon-first or blank-key versions where possible.

#### 8.4 Keyboard Guide Row Assets

Include:

```text
number row guide strip
home row guide strip
left-hand number reach guide
right-hand number reach guide
target finger cue
return-to-home-row cue
keyboard guide collapsed tab
keyboard guide expanded frame
keyboard guide hidden state
```

#### 8.5 Target Key Highlight Assets

Include:

```text
soft target key glow
warm gold target ring
aqua focus outline
lime correct key glow
soft purple retry key shimmer
high-contrast target outline
reduced-motion static key border
next-key pulse marker
```

#### 8.6 Typed Answer Input Assets

Include:

```text
blank typed-answer field
active typed-answer field
focused typed-answer field
partial answer field
correct answer field
retry answer field
hint answer field
disabled answer field
high-contrast answer field
touch-friendly answer field
```

#### 8.7 Digit Slot Assets

Include:

```text
empty digit slot
active digit slot
filled digit slot
correct digit slot
retry digit slot
hint digit slot
locked digit slot
place-value digit slot
decimal digit slot
fraction numerator slot
fraction denominator slot
high-contrast digit slot
```

All digits render dynamically.

#### 8.8 Keypress Feedback Assets

Include:

```text
correct key sparkle
number typed pop
answer accepted glow
gentle retry key pulse
incorrect key soft nudge
input remains editable cue
backspace correction cue
enter-submit cue
answer-check shimmer
```

#### 8.9 Keyboard Assist Icons

Include:

```text
show target key icon
show number row icon
show home row icon
show finger guidance icon
larger keys icon
larger input icon
slower challenge icon
practice without timer icon
reduced motion icon
high contrast icon
sound icon
visual support icon
touch-friendly input icon
hide keyboard guide icon
```

#### 8.10 Touch / Tablet Numeric Input Assets

Include:

```text
large touch number key
large touch operation key
tablet numeric pad container
touch target ring
tap feedback glow
touch-friendly answer field
large submit button
large backspace button
large clear button
```

Do not include a full fixed keyboard panel. Use components and containers that can be arranged dynamically.

#### 8.11 Reduced Motion Keyboard States

Include:

```text
static target key outline
static correct key border
static retry key border
static input focus border
simple key state swap
no-pulse key state
no-bounce key state
```

#### 8.12 High Contrast Keyboard States

Include:

```text
high-contrast number key
high-contrast operation key
high-contrast target key
high-contrast correct key
high-contrast retry key
high-contrast typed-answer field
high-contrast digit slot
high-contrast keyboard guide strip
```

Use outline, shape, border, pattern, icon clarity, and contrast.

---

## 9. `sprite-sheet-quest-effects.png`

### File Path

```text
/assets/skills/math-key-quest/sprite-sheet-quest-effects.png
```

### Purpose

The quest effects sprite sheet provides the visual progression and reward-effect layer.

It should support:

```text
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
```

### Quest Effects Asset Groups

#### 9.1 Number Path Lighting Assets

Include:

```text
unlit path tile
softly lit path tile
active path tile
correct-lit path tile
completed path tile
hint path tile
retry path tile
high-contrast path tile
reduced-motion static path tile
path sparkle connector
```

No fixed numbers on path tiles.

#### 9.2 Math Gate Unlock Assets

Include:

```text
closed blank math gate
partially unlocked math gate
fully unlocked math gate
safe open gate glow
gate keyhole glow
blank equation lock
blank operation lock
blank number lock
correct unlock shimmer
gentle retry lock shimmer
```

Do not bake fixed equations or answers into gate art.

#### 9.3 Portal / Equation Completion Effects

Include:

```text
inactive equation portal ring
charging equation portal
correct equation portal glow
completed portal ring
soft portal sparkle
safe portal opening glow
reduced-motion static portal
high-contrast portal ring
```

Avoid scary portals, danger portals, dark dungeon energy, or destructive effects.

#### 9.4 Correct Math Success Effects

Include:

```text
correct answer sparkle
math confidence glow
equation complete burst
warm gold success shimmer
aqua number pulse
lime correct ring
soft star sprinkle
safe celebration flare
```

No currency-like reward bursts.

#### 9.5 Gentle Retry / Recovery Effects

Include:

```text
soft purple retry shimmer
answer reset glow
path pause cue
gate still-learning cue
equation retry pulse
hint-ready sparkle
target reveal glow
neutral fade
```

Retry should be recovery, not punishment.

#### 9.6 Hint / Strategy Effects

Include:

```text
show first step glow
operation hint sparkle
number path hint trail
place-value hint glow
fraction hint ring
decimal hint dot glow
pattern hint marker
equation slot hint beam
target reveal glow
```

#### 9.7 Place-Value Progress Effects

Include:

```text
ones cube glow
tens rod glow
hundreds flat glow
place-value tray success glow
base-ten build sparkle
decimal grid fill glow
array complete glow
number line progress sparkle
```

#### 9.8 Fraction / Decimal Progress Effects

Include:

```text
fraction circle fill glow
fraction bar completion glow
equivalent fraction connection sparkle
decimal point highlight
percent conversion glow
comparison balance glow
mixed number completion glow
```

Values render dynamically.

#### 9.9 Pattern / Sequence Progress Effects

Include:

```text
sequence path connector
next-step glow
skip-counting trail
pattern rule sparkle
missing-step reveal glow
increasing pattern rise cue
decreasing pattern settle cue
repeating pattern loop cue
```

No fixed pattern answers.

#### 9.10 Mastery / Milestone Effects

Include:

```text
problem solved badge glow
operation mastery glow
equation mastery ring
place-value mastery badge
fraction practice badge
pattern completion badge
personal best sparkle
round complete glow
math confidence aura
safe mastery burst
```

#### 9.11 Reduced Motion Quest Effects

Include:

```text
static lit path tile
static unlocked gate state
static completed portal ring
static correct answer border
static hint marker
simple before/after quest state
no-burst success state
no-particle mastery state
```

#### 9.12 High Contrast Quest Effects

Include:

```text
high-contrast path tile
high-contrast gate unlock state
high-contrast portal completion ring
high-contrast correct answer border
high-contrast retry cue
high-contrast hint marker
high-contrast mastery badge
```

Use outline, shape, border, pattern, and contrast.

---

## 10. `interaction-state-diagram.png`

### File Path

```text
/assets/skills/math-key-quest/interaction-state-diagram.png
```

### Purpose

The main interaction-state diagram defines the primary math gameplay state machine.

### Required Flow Sections

```text
Route Entry / Setup Flow
Ready / Start Quest Flow
Grade-Based Math Task Generation Flow
Math Domain / Task Type Selection Flow
Math Prompt Render Flow
Answer Input Routing Flow
Number / Operation / Equation Validation Flow
Correct Answer Branch
Incorrect Answer / Gentle Retry Branch
Hint / Strategy Support Flow
Difficulty / Grade Adjustment Flow
Pause / Resume / Reset Flow
Round Complete / Summary Flow
Supabase Save / Fail-Soft Flow
Cleanup / Route Exit Flow
Guardrails Panel
```

### Required Event Outputs

Correct completions should send events to:

```text
Keyboard / Numeric Input Guidance System
Quest Effects / Progression System
XP / Round Summary System
Supabase Progress Layer
```

Recommended quest progress events:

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

---

## 11. `interaction-state-diagram-keyboard.png`

### File Path

```text
/assets/skills/math-key-quest/interaction-state-diagram-keyboard.png
```

### Purpose

The keyboard interaction-state diagram defines the number-row, operator-entry, and typed-input guidance state machine.

### Required Flow Sections

```text
Route Entry / Keyboard Setup Flow
Ready / Start Keyboard Flow
Math Prompt → Keyboard Target Generation Flow
Input Mode Selection Flow
Keyboard Coach / Math Guidance Flow
Student Input Routing Flow
Input Validation Handoff Flow
Correct Input Branch
Incorrect / Gentle Retry Branch
Assist / Accessibility Support Flow
Pause / Resume / Reset Flow
Difficulty / Grade Adjustment Flow
Round Complete / Summary Handoff Flow
Supabase Save / Fail-Soft Flow
Cleanup / Route Exit Flow
Guardrails Panel
```

### Keyboard Input Modes

```ts
type MathKeyKeyboardInputMode =
  | "number_entry"
  | "operator_entry"
  | "equation_slot"
  | "fraction_decimal"
  | "mixed_input";
```

### Keyboard Coach Modes

```ts
type MathKeyKeyboardCoachMode =
  | "full"
  | "compact"
  | "minimal"
  | "hidden";
```

---

## 12. `interaction-state-diagram-effects.png`

### File Path

```text
/assets/skills/math-key-quest/interaction-state-diagram-effects.png
```

### Purpose

The effects interaction-state diagram defines the quest progression and reward-effect state machine.

### Required Flow Sections

```text
Quest Effects Entry Flow
Quest Progress Event Resolver Flow
Number Path Lighting Flow
Math Gate Unlock Flow
Equation Portal Completion Flow
Correct Math Success Effects Flow
Gentle Retry / Recovery Effects Flow
Hint / Strategy Effects Flow
Place-Value Progress Effects Flow
Fraction / Decimal Progress Effects Flow
Pattern / Sequence Progress Effects Flow
Mastery / Milestone Effects Flow
Reduced Motion Effects Flow
High Contrast Effects Flow
Quest Stats / Summary Integration Flow
Supabase Save / Fail-Soft Flow
Cleanup / Route Exit Flow
Guardrails Panel
```

### Quest Effect Tracks

```ts
type MathKeyQuestEffectTrack =
  | "number_path_progress"
  | "math_gate_unlock"
  | "equation_portal_completion"
  | "math_success_effect"
  | "retry_recovery_effect"
  | "hint_strategy_effect"
  | "place_value_progress"
  | "fraction_decimal_progress"
  | "pattern_sequence_progress"
  | "mastery_milestone_effect"
  | "round_complete_effect";
```

### Quest Effect States

```ts
type MathKeyQuestEffectState =
  | "idle"
  | "event_received"
  | "path_unlit"
  | "path_active"
  | "path_correct_lit"
  | "path_completed"
  | "gate_closed"
  | "gate_partial_unlock"
  | "gate_full_unlock"
  | "gate_safe_open_glow"
  | "portal_inactive"
  | "portal_charging"
  | "portal_correct_glow"
  | "portal_completed"
  | "success_sparkle"
  | "retry_recovery"
  | "hint_strategy"
  | "mastery_milestone"
  | "reduced_motion_static"
  | "high_contrast_active"
  | "cleanup";
```

---

## 13. Task System

### Recommended Math Domains

```ts
type MathKeyQuestDomain =
  | "number_recognition"
  | "number_typing"
  | "addition"
  | "subtraction"
  | "multiplication"
  | "division"
  | "operation_recognition"
  | "equation_building"
  | "missing_number"
  | "place_value"
  | "fractions"
  | "decimals"
  | "patterns"
  | "word_problem"
  | "comparison"
  | "number_line";
```

### Recommended Task Types

```ts
type MathKeyQuestTaskType =
  | "type_number_answer"
  | "select_answer_tile"
  | "build_equation"
  | "complete_missing_number"
  | "choose_operation"
  | "match_equation_to_answer"
  | "place_value_build"
  | "fraction_match"
  | "decimal_entry"
  | "pattern_next_step"
  | "number_line_position"
  | "word_problem_answer";
```

### Recommended Task Object

```ts
type MathKeyQuestTask = {
  grade_level: number;
  domain: MathKeyQuestDomain;
  task_type: MathKeyQuestTaskType;
  instruction: string;
  prompt: string;
  correct_answer: string | number | string[] | number[];
  distractors?: Array<string | number>;
  equation_parts?: Array<string | number>;
  answer_format:
    | "single_digit"
    | "multi_digit"
    | "operation"
    | "equation"
    | "fraction"
    | "decimal"
    | "comparison"
    | "pattern";
  input_mode:
    | "keyboard"
    | "visual_keyboard"
    | "answer_tile"
    | "touch_numeric_pad"
    | "drag_or_select_math_tile";
  keyboard_target_sequence?: string[];
  hint_available: boolean;
  timer_enabled: boolean;
  xp_value: number;
};
```

---

## 14. Grade-Based Difficulty

### Kindergarten – 1st Grade

Use:

```text
large number tiles
large answer choices
simple counting
number recognition
single-digit addition
single-digit subtraction
visual manipulatives
few distractors
strong visual support
no timer by default
keyboard guide visible by default
practice without timer available
```

Examples:

```text
Type 3.
Choose the number 5.
What is 2 + 1?
What number comes next?
```

### 2nd – 3rd Grade

Use:

```text
addition/subtraction fluency
early multiplication/division
place value
skip counting
simple word problems
moderate distractors
number-row support available
equation slots
simple number patterns
```

Examples:

```text
Type the answer to 8 + 6.
Choose the operation.
Build the equation.
Complete the missing number.
```

### 4th – 5th Grade

Use:

```text
multi-digit arithmetic
fractions
decimals
patterns
comparison
number lines
academic math vocabulary
equation-building
order of operations introduction where appropriate
more precise input if assist allows
keyboard guide optional/collapsible
```

Examples:

```text
Enter 3.75.
Choose the equivalent fraction.
Complete the equation.
Find the next number in the pattern.
Solve the word problem.
```

---

## 15. Input Model

Math Key Quest should support:

```text
physical keyboard
visual keyboard
number row
operation keys
typed answer field
answer tile click
touch numeric pad
drag or select math tile
```

### Input Rules

```text
No right-click required.
No double-click required.
Trackpad-friendly controls are required.
Keyboard entry should be supported for number answers.
Touch-friendly numeric input should be available where feasible.
Enter may submit full answers where appropriate.
Backspace should edit typed answers.
Clear should reset current answer without resetting the full task.
```

### Recommended Input State

```ts
type MathKeyInputState = {
  activeTaskId?: string;
  activeInputMode: MathKeyKeyboardInputMode;
  currentValue: string;
  selectedAnswerTileId?: string;
  activeEquationSlotId?: string;
  currentKeyboardTarget?: string;
  keyboardTargetSequence?: string[];
  isComplete: boolean;
  isCorrect?: boolean;
  inputSource:
    | "physical_keyboard"
    | "visual_keyboard"
    | "number_row"
    | "operation_key"
    | "typed_answer_field"
    | "answer_tile_click"
    | "touch_numeric_pad"
    | "drag_or_select_math_tile";
};
```

---

## 16. Validation Rules

### Correct Answer

If correct:

```text
show correct math glow
mark prompt complete
lock answer or fill slot
update XP
update streak
update math stats
send keyboard feedback event
send quest progress event
queue next task or round complete check
```

Success copy:

```text
Nice number!
Correct answer!
Great equation!
Operation matched!
Math path lit!
Gate ready to unlock!
Quest progress!
```

### Incorrect Answer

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

## 17. Quest Effects System

### Quest Event Payload

```ts
type MathKeyQuestProgressEventPayload = {
  event_type: MathKeyQuestProgressEvent;
  student_id?: string;
  grade_level?: number;
  domain: MathKeyQuestDomain;
  task_type: MathKeyQuestTaskType;
  problem_id?: string;
  answer_value?: string | number;
  keyboard_input_used?: boolean;
  visual_keyboard_used?: boolean;
  touch_input_used?: boolean;
  assist_used?: boolean;
  reduced_motion?: boolean;
  high_contrast?: boolean;
  timestamp_ms: number;
};
```

### Quest Effect State

```ts
type MathKeyQuestEffectRuntimeState = {
  active_effect_track: MathKeyQuestEffectTrack;
  current_effect_state: MathKeyQuestEffectState;
  number_paths_lit: number;
  math_gates_unlocked: number;
  portals_completed: number;
  quest_progress_percent: number;
  success_effects_played: number;
  retry_recovery_events: number;
  hints_used: number;
  place_value_effects_completed: number;
  fraction_decimal_effects_completed: number;
  pattern_sequence_effects_completed: number;
  mastery_milestones: string[];
  reduced_motion_used?: boolean;
  high_contrast_used?: boolean;
  assist_mode_used?: boolean;
};
```

---

## 18. Assist / Accessibility

Math Key Quest should support or safely stub:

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

### Assist Rules

```text
Assist settings are private.
Assist should not shame the student.
Assist should not use “Easy Mode” labels.
Assist may cap or reduce difficulty.
Assist should preserve positive reward feedback.
Assist should not reduce XP unless an existing product policy explicitly requires it.
```

### Reduced Motion

Reduced Motion should:

```text
disable large path sparkle movement
disable gate burst
disable portal spin
disable moving particles
reduce key pulse animations
reduce reward bursts
use static state changes
show static success border
preserve quest progress clarity
```

Reduced Motion should not reduce reward clarity.

### High Contrast

High Contrast should:

```text
increase number tile outlines
increase equation slot outlines
increase keyboard key outlines
increase path/gate/portal separation
increase correct/retry distinction
increase text contrast
use pattern, shape, border, and icon differences
avoid relying only on color
```

---

## 19. XP and Progression

Use competency XP, not currency.

Award XP for:

```text
correct number answers
correct operation recognition
equation completion
place-value completion
fraction practice
decimal practice
pattern completion
word problem completion
number path progress
gate unlock progress
round completion
accuracy improvement
personal best streak
mastery milestone
```

Example XP:

```text
Correct number answer: 2 XP
Correct operation match: 3 XP
Completed equation: 5 XP
Place-value task completed: 5 XP
Fraction/decimal task completed: 8 XP
Pattern task completed: 6 XP
Word problem solved: 10 XP
Gate unlocked: 10 XP
Round completion: 15 XP
Personal best: 20 XP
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
casino-style win
money imagery
```

XP is educational progress, not money or currency.

---

## 20. Game-Specific Stats

Recommended stats:

```ts
type MathKeyQuestStats = {
  problems_solved: number;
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
  success_effects_played: number;
  retry_recovery_events: number;
  hints_used: number;
  mastery_milestones: string[];

  keys_pressed?: number;
  correct_key_entries?: number;
  corrected_retries?: number;
  equation_slots_completed?: number;
  keyboard_guide_used?: boolean;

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

## 21. Shared-System Integration

### Shared Game Shell Owns

```text
route wrapper
top bar
Back to Gaming
game title placement
grade context
XP display
accuracy
current streak
time remaining if used
sound control
assist access
pause control
pause modal
summary placement
save status placement where applicable
```

Do not create duplicate top bars.

### Math Key Quest Main Gameplay Owns

```text
math prompt area
grade-based task generation
number answer validation
operation validation
equation validation
place-value validation
fraction/decimal validation
pattern validation
answer tile behavior
typed-answer validation
game-specific stats
quest event dispatch
keyboard event dispatch
```

### Keyboard / Numeric Input System Owns

```text
number-row target guidance
operation key guidance
typed-answer input state
digit slot state
keyboard guide mode
target key highlighting
home-row support
Enter / Backspace / Clear behavior
touch numeric pad
keyboard-related assist states
keyboard stats
```

### Quest Effects / Progression System Owns

```text
number path lighting
safe math gate unlocking
equation portal completion
success effects
retry/recovery effects
hint/strategy effects
place-value progress effects
fraction/decimal progress effects
pattern/sequence progress effects
mastery effects
reduced-motion effects
high-contrast effects
quest stats
```

### Accessibility / Assist Controls Owns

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

### XP / Round Summary System Owns

```text
Round Complete
XP Earned
Problems Solved
Numbers Typed
Operations Matched
Equations Completed
Place Value Tasks
Fractions Practiced
Decimals Practiced
Patterns Completed
Number Paths Lit
Math Gates Unlocked
Portals Completed
Quest Progress
Accuracy
Best Streak
Mastery Milestones
Assist Used
Play Again
Return to Gaming
Save Status
```

### Supabase Progress Layer Owns

```text
progress loading
round result saving
game_specific_stats persistence
sync-later fail-soft behavior
```

---

## 22. Feedback Language Rules

Use supportive copy:

```text
Ready to start your Math Key Quest?
Type the answer.
Choose the operation.
Complete the equation.
Find the missing number.
Build the number with place-value blocks.
Enter the decimal.
Choose the equivalent fraction.
What comes next in the pattern?
Nice number!
Correct answer!
Great equation!
Operation matched!
Math path lit!
Gate ready to unlock!
Math gate opened!
Quest progress!
Almost — try another number.
Check the operation.
Try the next step.
Look at the place value.
Let’s try that equation again.
Try the first step.
Look at the operation.
Find the pattern.
Progress saved.
Progress will sync when available.
```

Avoid:

```text
Wrong
Failed
Bad Math
Game Over
You Lost
Mission Failed
Broken gate
Scary portal
Danger
Cash
Store
Shop
Buy
Jackpot
Database error
Progress lost
```

---

## 23. Sound Direction

Sound should feel like:

```text
soft number tap
gentle key click
math sparkle
warm success chime
safe gate glow
soft portal shimmer
number path light
gentle retry shimmer
hint sparkle
calm round complete chime
```

Avoid:

```text
cash register sounds
coin sounds
casino sounds
slot-machine sounds
loot chest sounds
combat sounds
weapon sounds
trap sounds
monster sounds
danger alarms
loud buzzers
failure stings
sad trombone
shame sounds
```

Sound must be optional and never required to understand gameplay.

---

## 24. Animation Direction

Animation should clarify:

```text
which number/operator is active
which key is targeted
which equation slot is active
whether input is correct
whether retry is needed
whether hint is active
whether a path tile lit
whether a gate progressed
whether a portal completed
whether mastery occurred
whether reduced motion or high contrast is active
whether the round is complete
whether progress saved or queued for sync
```

Recommended animation states:

```text
ready
objective_setup
prompt_active
number_tile_default
number_tile_selected
operation_tile_selected
equation_slot_active
answer_input_active
keyboard_target_active
keyboard_correct
keyboard_retry
validation_correct
validation_retry
quest_event_received
path_unlit
path_active
path_correct_lit
path_completed
gate_closed
gate_partial_unlock
gate_full_unlock
gate_safe_open_glow
portal_inactive
portal_charging
portal_correct_glow
portal_completed
success_sparkle
retry_recovery
hint_strategy
place_value_progress
fraction_decimal_progress
pattern_sequence_progress
mastery_milestone
reduced_motion_static
high_contrast_active
round_complete
summary_transition
cleanup
```

Avoid:

```text
broken gate
scary portal
cash burst
coin burst
loot animation
combat hit
trap trigger
danger flash
red failure flash
shame animation
```

---

## 25. Performance / Technical Notes

Math Key Quest should remain MVP-friendly.

Recommended MVP support:

```text
2D magical math quest scene layer
dynamic math task generator
dynamic prompt rendering
typed answer support
number-row support
operation entry support
answer tile selection
equation slot support
basic place-value task mode
basic fraction/decimal task mode for older grades
basic pattern task mode
validation engine
keyboard guidance handoff
quest effects handoff
simple path lighting
simple gate unlock state
simple portal completion state
summary stats
assist settings
reduced-motion branch
high-contrast branch
fail-soft save behavior
```

Avoid for MVP:

```text
complex physics engine
real-time multiplayer
public leaderboards
advanced 3D quest scene
combat encounters
enemy systems
shop/store systems
currency systems
procedural dungeon generation
custom auth/profile/progress systems
```

Recommended architecture:

```text
MathKeyQuestGame
MathKeyTaskEngine
MathKeyPromptPanel
MathKeyAnswerInput
MathKeyEquationSlots
MathKeyNumberTiles
MathKeyKeyboardLayer
MathKeyKeyboardCoach
MathKeyQuestEffects
MathKeyPathProgress
MathKeyGateUnlock
MathKeyPortalCompletion
MathKeyValidation
MathKeyAssistAdapter
MathKeyRoundSummaryAdapter
GradeMathKeyTasks
useMathKeyTask
useMathKeyInput
useMathKeyValidation
useMathKeyKeyboard
useMathKeyQuestEffects
useMathKeyStats
```

Use existing project patterns and shared systems wherever possible.

---

## 26. Guardrails

Do not add:

```text
duplicate top bar
duplicate assist panel
duplicate keyboard system
duplicate round summary
new auth/profile/progress systems
coins
gems
cash
wallet
store
shop
loot chest
treasure pile
public leaderboard
ranking
chat
messaging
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

## 27. Active Asset Summary

Current active Math Key Quest asset package:

```text
/assets/skills/math-key-quest/background.png
/assets/skills/math-key-quest/sprite-sheet.png
/assets/skills/math-key-quest/sprite-sheet-keyboard.png
/assets/skills/math-key-quest/sprite-sheet-quest-effects.png
/assets/skills/math-key-quest/interaction-state-diagram.png
/assets/skills/math-key-quest/interaction-state-diagram-keyboard.png
/assets/skills/math-key-quest/interaction-state-diagram-effects.png
/assets/skills/math-key-quest/asset-manifest.md
```

Recommended next files:

```text
/assets/skills/math-key-quest/animation-notes.md
/assets/skills/math-key-quest/sound-notes.md
/assets/skills/math-key-quest/reference/README.md
```

Optional future files:

```text
/assets/skills/math-key-quest/ui-state-sheet.png
/assets/skills/math-key-quest/ui-state-sheet-keyboard.png
/assets/skills/math-key-quest/ui-state-sheet-effects.png
```

---

## 28. Final Implementation Note

The Math Key Quest asset package is designed to guide Codex toward a clear, child-safe, accessible, reusable **Magical Math-Number Quest and Keyboard Guidance System**.

The final implementation should:

```text
use Shared Game Shell
use Accessibility / Assist Controls
use XP / Round Summary System
use Supabase Progress Layer
use existing Gaming Hub integration
render numbers, equations, prompts, answers, fractions, decimals, and patterns dynamically
generate grade-based math tasks
support physical keyboard, visual keyboard, answer tiles, and touch numeric input where feasible
highlight target number and operation keys
support typed-answer fields and equation slots
validate math answers fairly
send keyboard feedback events
send quest progress events
show number path lighting, safe gate unlocking, and equation portal completion
support reduced motion
support high contrast
treat misses as retry opportunities
avoid XP deduction for retries
support hints and assist controls privately
save progress fail-soft
avoid duplicate shared UI
avoid monetization, casino framing, combat, enemies, weapons, dark dungeon danger, broken gates, scary portals, destructive effects, fixed math answers baked into art, and shame-based feedback
```

```
```
