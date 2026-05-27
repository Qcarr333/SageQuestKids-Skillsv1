````markdown
# Math Key Quest Reference Folder

**Game:** Math Key Quest  
**Module:** Sage Quest Kids – Skills  
**Folder:** `/assets/skills/math-key-quest/reference/`  
**Purpose:** Store supporting reference material, earlier drafts, alternate designs, screenshots, visual experiments, and implementation-support assets for Math Key Quest.

---

## 1. Purpose

This folder is for **reference material only**.

Files placed here may support:

```text
future visual iteration
Figma refinement
Codex planning
implementation comparison
animation planning
sound planning
keyboard guidance planning
quest effects planning
accessibility planning
alternate UI exploration
````

Reference files in this folder should **not automatically be treated as active implementation assets**.

The active Math Key Quest assets live one level above this folder:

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
```

---

## 2. Game Direction Reminder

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
```

Core identity:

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

Math Key Quest should feel like:

```text
a magical math-number quest
a safe math puzzle courtyard
a number-row keyboarding adventure
an equation-building quest
a polished K–5 edtech math fluency workspace
```

It should not feel like:

```text
a casino game
a store/shop game
a combat game
a dungeon danger game
a harsh timed math test
a worksheet-only interface
a punishment-based math drill
```

---

## 3. Three-System Methodology Reminder

Math Key Quest uses three connected systems.

---

### 3.1 Main Math Gameplay System

The Main Math Gameplay System handles:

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

Primary active assets:

```text
/assets/skills/math-key-quest/sprite-sheet.png
/assets/skills/math-key-quest/interaction-state-diagram.png
```

The Main Math Gameplay System owns correctness validation.

---

### 3.2 Keyboard / Numeric Input Guidance System

The Keyboard / Numeric Input Guidance System handles:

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

Primary active assets:

```text
/assets/skills/math-key-quest/sprite-sheet-keyboard.png
/assets/skills/math-key-quest/interaction-state-diagram-keyboard.png
```

The Keyboard System provides input guidance and routes input. It does **not** own final answer correctness.

---

### 3.3 Quest Effects / Progression System

The Quest Effects / Progression System handles:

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

Primary active assets:

```text
/assets/skills/math-key-quest/sprite-sheet-quest-effects.png
/assets/skills/math-key-quest/interaction-state-diagram-effects.png
```

The effects layer owns number-path lighting, gate unlocking, portal completion, mastery, accessibility variants, stats, summary integration, and fail-soft save behavior. 

---

## 4. When to Use This Folder

Use this folder for:

```text
draft background images
alternate background images
older sprite sheets
alternate sprite sheets
older keyboard sprite sheets
alternate keyboard sprite sheets
older quest-effects sprite sheets
alternate quest-effects sprite sheets
Figma exports
visual experiments
implementation screenshots
style comparisons
number tile references
operation tile references
equation slot references
answer tile references
place-value references
fraction/decimal references
pattern/sequence references
keyboard guidance references
number-row references
operation-key references
target-key references
typed-answer references
quest path references
math gate references
portal references
mastery references
reduced-motion references
high-contrast references
round-summary references
save-status references
```

Do not use this folder for:

```text
active production asset references
current source-of-truth specs
current implementation docs
shared system documentation
final Codex prompts
general product documentation
```

---

## 5. Suggested Reference Files

Recommended optional files:

```text
background-draft.png
background-alt-01.png
background-alt-02.png

sprite-sheet-draft.png
sprite-sheet-alt-01.png
sprite-sheet-alt-02.png

sprite-sheet-keyboard-draft.png
sprite-sheet-keyboard-alt-01.png
sprite-sheet-keyboard-alt-02.png

sprite-sheet-quest-effects-draft.png
sprite-sheet-quest-effects-alt-01.png
sprite-sheet-quest-effects-alt-02.png

interaction-state-diagram-draft.png
interaction-state-diagram-alt-01.png

interaction-state-diagram-keyboard-draft.png
interaction-state-diagram-keyboard-alt-01.png

interaction-state-diagram-effects-draft.png
interaction-state-diagram-effects-alt-01.png

number-tile-reference.png
operation-tile-reference.png
equation-slot-reference.png
answer-tile-reference.png
prompt-card-reference.png
place-value-reference.png
fraction-decimal-reference.png
pattern-sequence-reference.png

keyboard-guidance-reference.png
number-row-reference.png
operation-key-reference.png
target-key-reference.png
typed-answer-reference.png
digit-slot-reference.png
touch-numeric-pad-reference.png

quest-effects-reference.png
number-path-reference.png
math-gate-reference.png
equation-portal-reference.png
success-effects-reference.png
retry-recovery-reference.png
hint-strategy-reference.png
mastery-effects-reference.png

assist-controls-reference.png
reduced-motion-reference.png
high-contrast-reference.png
touch-friendly-reference.png
practice-without-timer-reference.png

round-summary-reference.png
save-status-reference.png
sync-later-reference.png
```

---

## 6. Naming Rules

Use clear, lowercase, hyphenated filenames.

Preferred:

```text
number-tile-reference.png
operation-tile-reference.png
equation-slot-reference.png
keyboard-guidance-reference.png
sprite-sheet-keyboard-alt-01.png
sprite-sheet-quest-effects-alt-01.png
interaction-state-diagram-effects-alt-01.png
reduced-motion-reference.png
high-contrast-reference.png
round-summary-reference.png
save-status-reference.png
```

Avoid:

```text
final-final.png
new-version.png
test.png
image1.png
copy-of-copy.png
mathstuff.png
keyboardthings.png
sprites2.png
effectsnew.png
random-items.png
```

If multiple versions exist, use numbered suffixes:

```text
background-alt-01.png
background-alt-02.png
sprite-sheet-alt-01.png
sprite-sheet-keyboard-alt-01.png
sprite-sheet-quest-effects-alt-01.png
interaction-state-diagram-effects-alt-01.png
```

---

## 7. Active vs Reference Asset Rule

The parent folder contains active implementation-support assets.

The `/reference/` folder contains supporting material.

Active:

```text
/assets/skills/math-key-quest/sprite-sheet-quest-effects.png
```

Reference:

```text
/assets/skills/math-key-quest/reference/sprite-sheet-quest-effects-draft.png
/assets/skills/math-key-quest/reference/sprite-sheet-quest-effects-alt-01.png
```

Codex should prioritize active parent-folder assets over reference-folder assets.

---

## 8. Promotion Rule

If a reference asset becomes the chosen active asset, copy or rename it into the parent folder.

Example:

From:

```text
/assets/skills/math-key-quest/reference/sprite-sheet-keyboard-alt-01.png
```

Promote to:

```text
/assets/skills/math-key-quest/sprite-sheet-keyboard.png
```

Then update:

```text
/assets/skills/math-key-quest/asset-manifest.md
```

Do not leave the chosen active version only inside `/reference/`.

---

## 9. Reference Priority

When Codex or a human reviewer sees multiple reference files, use this priority order:

```text
1. active parent-folder assets
2. asset-manifest.md
3. interaction-state-diagram.png
4. interaction-state-diagram-keyboard.png
5. interaction-state-diagram-effects.png
6. sprite-sheet.png
7. sprite-sheet-keyboard.png
8. sprite-sheet-quest-effects.png
9. animation-notes.md
10. sound-notes.md
11. current markdown spec
12. current refinement prompt
13. reference folder assets
14. older drafts
```

Reference assets can inspire implementation, but they should not override the active source of truth.

---

## 10. What Reference Assets Should Preserve

Reference assets should continue supporting the Math Key Quest direction:

```text
magical math-number quest
dynamic numbers and equations
dynamic math prompts and answers
dynamic fractions, decimals, and patterns
number-row keyboarding
operation-key guidance
typed-answer fields
equation slots
answer tile selection
place-value manipulatives
fraction and decimal practice
pattern and sequence practice
safe number path lighting
friendly math gate unlocking
safe equation portal completion
gentle retry / recovery behavior
hint and strategy support
mastery milestones
reduced motion support
high contrast support
touch-friendly support
shared game shell
shared XP / Round Summary System
Supabase fail-soft save behavior
```

---

## 11. What Reference Assets Should Avoid

Do not promote or rely on reference assets that introduce:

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

## 12. Main Gameplay Reference Rules

Reference files for the Main Math Gameplay System should preserve:

```text
blank number tile containers
blank operation tile containers
dynamic UI-rendered numbers
dynamic UI-rendered operation prompts
dynamic UI-rendered equations
dynamic UI-rendered answers
equation slots
answer tiles
math prompt cards
place-value manipulatives
fraction/decimal containers
pattern/sequence tiles
correct math glow
soft retry shimmer
hint-highlighted math slot
assist states
summary handoff
save-status handoff
```

Reference files should not bake in:

```text
fixed numbers
fixed equations
fixed answers
fixed operation problems
fixed pattern answers
fixed fractions or decimals
fixed UI panels that duplicate shared systems
```

---

## 13. Keyboard Reference Rules

Reference files for the Keyboard / Numeric Input Guidance System should preserve:

```text
number-row guidance
operation-key guidance
typed-answer fields
digit slots
target key highlight
home-row support
keyboard coach modes
Backspace behavior
Clear behavior
Enter / Submit behavior
touch numeric pad support
keyboard assist modes
keyboard reduced-motion states
keyboard high-contrast states
```

Reference files should avoid:

```text
full fixed keyboard layout baked as final UI
fixed number row sequence baked into art
fixed answer text
fixed equations
duplicate keyboard system that conflicts with shared components
harsh error key states
public assist labels
Easy Mode labels
shame-based guidance
```

---

## 14. Quest Effects Reference Rules

Reference files for the Quest Effects / Progression System should preserve:

```text
quest progress events
number path lighting
safe math gate progress
safe math gate unlocking
equation portal charging
equation portal completion
correct math success effects
gentle retry / recovery effects
hint and strategy effects
place-value progress effects
fraction and decimal progress effects
pattern and sequence progress effects
mastery and milestone effects
quest stats
summary integration
reduced-motion quest states
high-contrast quest states
```

Reference files should avoid:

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

## 15. Dynamic Content Rules to Preserve

The following must be rendered dynamically by code:

```text
numbers
equations
answers
operation prompts
fractions
decimals
percents
comparison values
pattern values
word problem text
instructions
feedback copy
summary stats
save status
keyboard target values
number-row target values
equation slot values
```

Static art may provide:

```text
blank number tile containers
blank operation tile containers
blank equation slots
blank answer tiles
blank prompt cards
blank place-value containers
blank fraction/decimal containers
blank pattern tiles
blank keyboard key containers
blank typed-answer containers
blank path tiles
blank math gates
blank portal rings
symbolic math props
decorative sparkles
effect glows
```

---

## 16. Input Rules to Preserve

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

Reference assets should preserve:

```text
large readable numbers
large answer targets
clear keyboard target states
trackpad-friendly controls
touch-friendly spacing
clear selected state
clear valid input state
clear retry state
clear submit state
```

Avoid references that require:

```text
right-click
double-click
tiny target precision
drag-only interaction
fast reaction-only input
high-pressure timing for K–1
```

---

## 17. Grade-Based Direction to Preserve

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

The visual style should remain polished and should not feel babyish for older students.

---

## 18. Assist Settings to Preserve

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

Assist settings should:

```text
apply locally where safe
apply next task when mid-task changes are unsafe
not restart the round unless technically necessary
not shame the student
not appear publicly
not use “Easy Mode” labels
not reduce XP unless an existing product policy explicitly requires it
```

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

## 19. Reduced Motion Rules to Preserve

Reduced Motion should reduce or disable:

```text
number tile bounce
operation tile bounce
keyboard key pulse loops
large path sparkle movement
gate burst
portal spin
moving particles
large success burst
large mastery burst
traveling path shimmer
rapid slot flashing
```

Reduced Motion should replace heavy motion with:

```text
static selected border
static target key outline
static correct key border
static retry key border
static lit path tile
static unlocked gate state
static completed portal ring
static correct answer border
simple before/after quest state
no-particle mastery state
```

Reduced Motion should not make the game harder.

Reduced Motion should not reduce reward or progress clarity.

---

## 20. High Contrast Rules to Preserve

High Contrast should improve:

```text
number tile outlines
answer tile outlines
operation tile outlines
equation slot outlines
keyboard key outlines
path/gate/portal separation
correct/retry distinction
text contrast
object-background separation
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

Do not rely on color alone.

---

## 21. Feedback Language Rules to Preserve

Use supportive language:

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

Important:

```text
Misses are retry opportunities, not failure moments.
Retries should not deduct XP.
Assist settings are private and never shame the student.
Save failure is fail-soft and never hides the summary.
```

---

## 22. Save Behavior to Preserve

Reference assets should preserve fail-soft save behavior.

Student-facing statuses:

```text
Progress saved.
Progress will sync when available.
```

If save fails:

```text
preserve the round summary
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

---

## 23. Visual Guardrails to Preserve

Do not promote references that show:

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

## 24. Sound Guardrails to Preserve

Future audio references should avoid:

```text
cash register sounds
coin sounds
gem sounds
casino sounds
slot-machine sounds
loot chest sounds
store purchase sounds
jackpot sounds
combat sounds
weapon sounds
trap sounds
monster sounds
danger alarms
loud buzzers
failure stings
sad trombone
crying sounds
angry sounds
broken gate sounds
scary portal sounds
shame-based audio
```

Preferred sound direction:

```text
soft number taps
gentle key clicks
math sparkles
warm success chimes
safe gate glows
soft portal shimmers
number-path lights
strategy hint bells
supportive retry shimmers
calm round complete chimes
quiet magical courtyard ambience
```

---

## 25. Current Active Math Key Quest Package

Current active implementation-support package:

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

Optional future active package additions:

```text
/assets/skills/math-key-quest/ui-state-sheet.png
/assets/skills/math-key-quest/ui-state-sheet-keyboard.png
/assets/skills/math-key-quest/ui-state-sheet-effects.png
```

---

## 26. Suggested Reference Notes Format

When adding a major reference file, consider adding a brief note in this README or a nearby `.md` note.

Example:

```markdown
## sprite-sheet-keyboard-alt-01.png

- Created for: alternate number-row and operation-key guidance
- Useful parts: clearer target-key states, stronger high-contrast outlines, larger touch numeric keys
- Do not use: fixed number row sequence, full fixed keyboard panel, harsh red key failure states, or Easy Mode labels
- Status: reference only
```

Another example:

```markdown
## sprite-sheet-quest-effects-alt-01.png

- Created for: alternate path lighting and gate unlock effects
- Useful parts: safer gate glow, calmer reduced-motion portal state, clearer high-contrast path tiles
- Do not use: broken gates, scary portals, currency-like sparkles, or destructive effects
- Status: reference only
```

Another example:

```markdown
## fraction-decimal-reference.png

- Created for: fraction/decimal visual refinement
- Useful parts: clearer blank fraction rings, decimal point highlight, comparison balance glow
- Do not use: fixed numerators, denominators, decimals, percents, or answer values baked into art
- Status: reference only
```

---

## 27. Final Note

This folder exists so Math Key Quest can keep evolving without confusing active implementation assets with drafts.

Keep reference files organized, clearly named, and aligned to the Math Key Quest methodology:

```text
magical math-number quest
dynamic numbers and equations
dynamic prompts and answers
number typing
number-row guidance
operation-key guidance
equation-building
place-value reasoning
fraction and decimal practice
pattern and sequence reasoning
safe number path lighting
friendly math gate unlocking
safe equation portal completion
supportive retry / recovery behavior
strategy hints
mastery milestones
accessibility support
shared-system boundaries
fail-soft save behavior
child-safe edtech design
```

```
```
