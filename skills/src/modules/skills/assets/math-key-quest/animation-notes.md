This should document animation across the **three Math Key Quest layers**: main gameplay, keyboard/numeric guidance, and quest effects/progression. The asset manifest defines those three systems and separates their responsibilities. 

````markdown
# Math Key Quest Animation Notes

**Game:** Math Key Quest  
**Module:** Sage Quest Kids – Skills  
**File:** `/assets/skills/math-key-quest/animation-notes.md`

**Related Assets:**

```text
/assets/skills/math-key-quest/background.png
/assets/skills/math-key-quest/sprite-sheet.png
/assets/skills/math-key-quest/sprite-sheet-keyboard.png
/assets/skills/math-key-quest/sprite-sheet-quest-effects.png
/assets/skills/math-key-quest/interaction-state-diagram.png
/assets/skills/math-key-quest/interaction-state-diagram-keyboard.png
/assets/skills/math-key-quest/interaction-state-diagram-effects.png
/assets/skills/math-key-quest/asset-manifest.md
````

---

## 1. Purpose

This file defines animation and motion behavior for **Math Key Quest**.

Math Key Quest is a K–5 educational **math-keyboarding, number typing, arithmetic, equation-building, operation recognition, answer entry, place-value, pattern, fraction/decimal, and math fluency game**.

Students type numbers, use the number row or numeric input, solve math prompts, build equations, select correct answers, light number paths, unlock safe math gates, and complete friendly math puzzle challenges.

Core loop:

```text
Solve math prompt
→ type or select number/operator
→ validate answer
→ show keyboard feedback
→ light path / unlock gate / complete portal
→ summarize progress
```

---

## 2. Animation Philosophy

Animation should feel:

```text
magical
mathematical
friendly
adventurous
safe
organized
readable
supportive
polished
premium K–5 edtech
```

Animation should not feel:

```text
punitive
chaotic
combat-based
casino-like
danger-based
scary
overstimulating
shame-based
```

The animation identity is:

```text
a safe magical math quest where correct thinking lights paths, unlocks friendly gates, and builds confidence.
```

Not:

```text
a casino reward loop, combat encounter, dark dungeon, store/shop economy, or punishment-based math drill.
```

---

## 3. Three-Layer Animation System

Math Key Quest uses three connected animation layers.

### 3.1 Main Math Gameplay Animation Layer

This layer handles:

```text
math prompt setup
number tile states
operation tile states
equation slot states
answer tile selection
place-value manipulative states
fraction/decimal task states
pattern/sequence task states
answer validation
correct/retry feedback
hint/strategy feedback
summary handoff
```

Primary assets:

```text
/assets/skills/math-key-quest/sprite-sheet.png
/assets/skills/math-key-quest/interaction-state-diagram.png
```

### 3.2 Keyboard / Numeric Input Animation Layer

This layer handles:

```text
number-row key states
operation-key states
typed-answer input states
digit slot states
target-key highlights
home-row support
keyboard coach mode states
keypress feedback
touch numeric input
keyboard reduced-motion states
keyboard high-contrast states
```

Primary assets:

```text
/assets/skills/math-key-quest/sprite-sheet-keyboard.png
/assets/skills/math-key-quest/interaction-state-diagram-keyboard.png
```

### 3.3 Quest Effects / Progression Animation Layer

This layer handles:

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
```

Primary assets:

```text
/assets/skills/math-key-quest/sprite-sheet-quest-effects.png
/assets/skills/math-key-quest/interaction-state-diagram-effects.png
```

---

## 4. Core Animation Rule

Every animation should clarify one of these questions:

```text
What math prompt is active?
Which number, operation, answer, or equation slot is active?
Which keyboard key is targeted?
Was the input correct?
Does the student need to retry?
Is a hint or strategy support active?
Did a number path light up?
Did a gate progress or unlock?
Did an equation portal complete?
Did place value, fraction, decimal, or pattern progress update?
Did mastery occur?
Is reduced motion active?
Is high contrast active?
Did the round complete?
Was progress saved or queued for sync?
```

If animation does not improve clarity, reduce it or remove it.

---

## 5. System Ownership

### Math Key Quest Main Gameplay owns

```text
prompt card reveal
number tile selection
operation tile selection
answer tile selection
equation slot activation
equation slot fill state
place-value manipulative feedback
fraction/decimal object feedback
pattern/sequence progress within task
answer validation feedback
correct/retry task state
hint/strategy UI state
math-specific stats state
keyboard feedback event dispatch
quest progress event dispatch
```

### Keyboard / Numeric Input System owns

```text
number-row key highlight
operation-key highlight
typed-answer focus state
digit slot active state
keypress accepted state
keypress retry state
Backspace / Clear / Enter feedback
keyboard guide reveal/collapse
home-row support cue
finger/path hint cue
keyboard coach mode visual state
touch numeric pad state
keyboard reduced-motion branch
keyboard high-contrast branch
```

### Quest Effects / Progression System owns

```text
number path lighting
safe math gate progress
safe math gate unlock
equation portal charging
equation portal completion
correct math success effects
retry/recovery effects
hint/strategy effects
place-value progress effects
fraction/decimal progress effects
pattern/sequence progress effects
mastery/milestone effects
quest reduced-motion branch
quest high-contrast branch
quest summary transition
```

### Shared Game Shell owns

```text
top bar
Back to Gaming
pause modal
shared timer if used
shared sound / assist / pause access
shell transitions
```

### Accessibility / Assist Controls owns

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

### XP / Round Summary System owns

```text
round summary reveal
XP earned display
level progress display
Play Again / Return to Gaming
save status display
```

### Supabase Progress Layer owns

```text
save result
sync-later state
fail-soft save behavior
```

Important:

```text
Do not duplicate the Shared Game Shell top bar.
Do not duplicate the shared assist panel.
Do not duplicate the shared round summary.
Do not create a duplicate keyboard system if shared keyboard guidance already exists.
```

---

## 6. Recommended Animation States

### Main Gameplay States

```ts
type MathKeyGameplayAnimationState =
  | "ready"
  | "objective_setup"
  | "prompt_active"
  | "number_tile_default"
  | "number_tile_hover"
  | "number_tile_selected"
  | "number_tile_placed"
  | "operation_tile_default"
  | "operation_tile_selected"
  | "equation_slot_empty"
  | "equation_slot_active"
  | "equation_slot_filled"
  | "equation_slot_correct"
  | "equation_slot_retry"
  | "answer_tile_default"
  | "answer_tile_selected"
  | "answer_tile_correct"
  | "answer_tile_retry"
  | "place_value_active"
  | "fraction_decimal_active"
  | "pattern_sequence_active"
  | "validation_correct"
  | "validation_retry"
  | "hint_strategy_active"
  | "paused"
  | "round_complete"
  | "summary_transition"
  | "cleanup";
```

### Keyboard / Numeric Input States

```ts
type MathKeyKeyboardAnimationState =
  | "keyboard_ready"
  | "keyboard_target_active"
  | "number_key_default"
  | "number_key_target"
  | "number_key_pressed"
  | "number_key_correct"
  | "number_key_retry"
  | "operation_key_target"
  | "operation_key_pressed"
  | "typed_answer_focused"
  | "typed_answer_partial"
  | "typed_answer_correct"
  | "typed_answer_retry"
  | "digit_slot_active"
  | "digit_slot_filled"
  | "digit_slot_correct"
  | "digit_slot_retry"
  | "home_row_support"
  | "finger_path_hint"
  | "keyboard_coach_full"
  | "keyboard_coach_compact"
  | "keyboard_coach_minimal"
  | "keyboard_coach_hidden"
  | "touch_numeric_active"
  | "keyboard_reduced_motion_static"
  | "keyboard_high_contrast_active";
```

### Quest Effects States

```ts
type MathKeyQuestEffectAnimationState =
  | "quest_event_received"
  | "path_unlit"
  | "path_softly_lit"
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
  | "place_value_progress"
  | "fraction_decimal_progress"
  | "pattern_sequence_progress"
  | "mastery_milestone"
  | "quest_reduced_motion_static"
  | "quest_high_contrast_active"
  | "quest_cleanup";
```

---

## 7. Timing Guidelines

### Ready / Setup

```text
250ms–500ms
```

Use for:

```text
ready state reveal
prompt card reveal
answer area reveal
keyboard guide reveal
quest path initial state reveal
```

### Tile / Slot / Key Hover

```text
80ms–160ms
```

Use for:

```text
number tile hover
operation tile hover
answer tile hover
keyboard key hover
equation slot focus
```

### Selection / Focus

```text
100ms–220ms
```

Use for:

```text
selected number tile
selected operation tile
active equation slot
focused typed-answer field
target key highlight
```

### Keypress Feedback

```text
80ms–180ms
```

Use for:

```text
number key press
operation key press
Backspace / Clear / Enter feedback
digit slot fill
typed-answer update
```

### Correct Validation

```text
180ms–350ms
```

Use for:

```text
correct answer glow
equation complete ring
answer accepted glow
success sparkle
keyboard correct feedback
```

### Gentle Retry

```text
250ms–500ms
```

Use for:

```text
soft purple retry shimmer
input remains editable cue
re-highlight target key
equation slot retry pulse
strategy hint readiness
```

### Quest Event Dispatch

```text
200ms–400ms
```

Use for:

```text
correct answer sends quest event
number path begins lighting
gate progress prepares
portal completion prepares
```

### Path Lighting

```text
250ms–650ms
```

Use for:

```text
path tile transitions from unlit to active to lit
path segment complete cue
```

### Gate Unlock

```text
500ms–1000ms
```

Use for:

```text
gate progress glow
gate partial unlock
safe open glow
```

### Portal Completion

```text
500ms–1000ms
```

Use for:

```text
portal charging
correct equation glow
portal complete ring
```

### Mastery / Milestone

```text
700ms–1200ms
```

Use for:

```text
mastery badge glow
personal best sparkle
round complete quest glow
```

### Summary Transition

```text
600ms–1000ms
```

Use for:

```text
finish effects safely
transition to shared summary
show save status
```

---

## 8. Main Gameplay Animation Details

## 8.1 Math Prompt Card Animation

Prompt card animation should make the active task clear.

Use:

```text
soft card reveal
warm gold active prompt outline
subtle focus glow
gentle math sparkle
```

Prompt card states:

```text
blank
active
challenge
beginner
advanced
hint
correct
retry
high_contrast
```

Avoid:

```text
flashing worksheet alerts
harsh warning colors
fixed equations baked into art
overly busy prompt animations
```

---

## 8.2 Number Tile Animation

Number tiles may be clicked, selected, dragged, or used as answer tiles depending on task mode.

### Default State

Use:

```text
stable blank tile
soft shadow
dynamic number rendered in code
```

### Hover State

Use:

```text
aqua teal outline
slight lift
soft focus glow
```

### Selected State

Use:

```text
warm gold outline
slight scale-up
clear selected border
```

### Correct State

Use:

```text
lime success glow
small math sparkle
correct border
```

### Retry State

Use:

```text
soft purple retry shimmer
gentle pulse
no harsh failure mark
```

Avoid:

```text
red X
failure stamp
wrong badge
buzzer icon
shame visuals
```

---

## 8.3 Operation Tile Animation

Operation tiles support addition, subtraction, multiplication, division, comparison, and equation-building tasks.

Use:

```text
operator tile focus glow
target operation highlight
correct operation glow
retry operation shimmer
```

Generic math symbols may appear where useful, but do not form fixed equations.

Correct operation:

```text
lime glow
small operation sparkle
equation slot advances
```

Retry operation:

```text
soft purple shimmer
target operation hint may appear
answer remains editable
```

---

## 8.4 Equation Slot Animation

Equation slots should clearly show where numbers and operations belong.

Slot states:

```text
empty
active
drop_ready
filled
correct
incorrect
hint
locked
high_contrast
touch_friendly
missing_number
missing_operation
answer_entry
```

Use:

```text
active slot outline
target slot glow
snap/fill state
correct completion ring
hint beam
retry pulse
```

Avoid:

```text
clearing a full equation harshly
punishing one wrong entry
shaking the entire screen
```

---

## 8.5 Answer Tile Animation

Answer tiles should support multiple-choice and click/tap workflows.

Use:

```text
hover lift
selected outline
correct glow
retry shimmer
disabled fade
hint highlight
```

Correct answer tile:

```text
lime border
warm gold math sparkle
quest event dispatch cue
```

Incorrect answer tile:

```text
soft purple shimmer
tile remains readable
task continues
```

No XP deduction.

---

## 8.6 Place-Value Manipulative Animation

Place-value visuals should clarify math thinking.

Use:

```text
ones cube glow
tens rod group glow
hundreds flat emphasis
place-value tray highlight
base-ten build sparkle
array complete glow
number line progress sparkle
```

Avoid:

```text
fixed values baked into sprites
money/currency-style blocks
confusing resource collection visuals
```

---

## 8.7 Fraction / Decimal Animation

Fractions and decimals should be readable and calm.

Use:

```text
fraction ring highlight
fraction bar fill glow
decimal point highlight
comparison balance glow
equivalent fraction connection sparkle
mixed number completion glow
```

Important:

```text
Numerators, denominators, decimals, percents, and comparisons render dynamically.
Do not bake fixed fraction or decimal answers into art.
```

---

## 8.8 Pattern / Sequence Animation

Patterns should show sequence progress without fixed answers.

Use:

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

Avoid:

```text
fixed pattern numbers
fixed sequence answers
overly fast moving trails
```

---

## 9. Keyboard / Numeric Input Animation Details

## 9.1 Target Key Animation

The keyboard layer should highlight the next useful key.

Use:

```text
warm gold target ring
aqua focus outline
soft target key glow
static border in reduced motion
strong outline in high contrast
```

Target key should update when:

```text
new prompt renders
input mode changes
equation slot changes
partial answer advances
hint is applied
Backspace changes current target
```

---

## 9.2 Number Row Animation

Number row guidance should support number typing.

Use:

```text
number row strip reveal
active target number key
pressed key feedback
correct key glow
retry key shimmer
```

For K–2:

```text
larger key target
slower feedback
more obvious target highlight
guide visible by default
```

For grades 3–5:

```text
compact guide
optional/collapsible
less babyish polish
```

---

## 9.3 Operation Key Animation

Operation keys should support math-symbol input.

Use:

```text
operator-key target outline
pressed operator feedback
correct operation glow
retry operation shimmer
```

Supported keys may include:

```text
+
-
×
÷
=
decimal point
fraction slash
parentheses
comparison symbols
```

Generic symbols may be visible on keys, but avoid full fixed equations.

---

## 9.4 Typed Answer Field Animation

Typed-answer field states:

```text
blank
active
focused
partial
correct
retry
hint
disabled
high_contrast
touch_friendly
```

Use:

```text
focused border
partial answer glow
correct answer accepted glow
retry shimmer without clearing input
hint outline
```

Important:

```text
Incorrect input should keep the answer editable.
Backspace should feel helpful, not punitive.
```

---

## 9.5 Digit Slot Animation

Digit slots are useful for early grades, multi-digit answers, decimals, fractions, and equation slot tasks.

Use:

```text
active digit slot glow
filled digit slot snap
correct digit border
retry digit shimmer
place-value digit emphasis
decimal digit emphasis
fraction numerator/denominator emphasis
```

All digits render dynamically.

---

## 9.6 Backspace / Clear / Enter Animation

Backspace:

```text
small correction cue
previous digit slot becomes active
input remains stable
```

Clear:

```text
neutral reset glow
answer field clears without resetting full task
```

Enter:

```text
submit pulse
answer-check shimmer
validation begins
```

Avoid:

```text
error alarms
danger flashes
full task reset unless requested
```

---

## 9.7 Keyboard Coach Mode Animation

Keyboard Coach modes:

```text
full
compact
minimal
hidden
```

### Full

```text
number row visible
operation keys visible
target key visible
home-row support visible
finger/path hints visible where available
```

### Compact

```text
number row or target key visible
reduced helper text
smaller footprint
```

### Minimal

```text
target key only
small hint chip
```

### Hidden

```text
keyboard coach hidden
input still works
assist can reopen guide
```

Transition between modes should be simple and not distracting.

---

## 10. Quest Effects Animation Details

## 10.1 Quest Event Received

When main gameplay sends a quest progress event:

```text
correct answer glow completes
quest event received state triggers
effect track is selected
reduced motion / high contrast are checked
quest effect renders
```

Visual treatment:

```text
warm gold handoff sparkle
small path/gate/portal cue
clean transition into quest effect
```

---

## 10.2 Number Path Lighting

Path states:

```text
unlit
softly_lit
active
correct_lit
completed
hint
retry
high_contrast
reduced_motion_static
```

Standard motion:

```text
tile softly lights
glow travels to next path tile
completed tile settles into stable glow
```

Reduced Motion:

```text
tile switches to lit state
static completion border appears
no traveling sparkle
```

Important:

```text
Path tiles should not contain fixed numbers.
Numbers and labels must render dynamically if used.
```

---

## 10.3 Math Gate Unlock

Gate states:

```text
closed_blank_gate
partial_unlock
full_unlock
safe_open_glow
equation_lock_blank
operation_lock_blank
number_lock_blank
retry_lock_shimmer
high_contrast_gate
reduced_motion_gate
```

Use:

```text
safe gate glow
soft opening light
progress percent cue if dynamic UI supports it
friendly open state
```

Avoid:

```text
broken gate
dangerous gate
enemy gate
scary lock
damage effects
explosive opening
```

---

## 10.4 Equation Portal Completion

Portal states:

```text
inactive
charging
correct_glow
completed
soft_sparkle
safe_opening_glow
reduced_motion_static
high_contrast_ring
```

Use:

```text
calm portal ring glow
safe learning portal shimmer
equation complete ring
soft sparkle
```

Avoid:

```text
scary portal
dark dungeon energy
danger vortex
destructive effects
escape-danger framing
```

---

## 10.5 Correct Math Success Effects

Use:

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

Success copy may include:

```text
Nice number!
Correct answer!
Great equation!
Operation matched!
Quest progress!
```

Avoid:

```text
coin burst
gem reward
jackpot
loot
casino celebration
treasure reward
money imagery
```

---

## 10.6 Gentle Retry / Recovery Effects

Retry is recovery, not punishment.

Use:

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
shame feedback
```

Important:

```text
No XP deduction for retries.
Do not damage gates, paths, portals, or quest objects after a mistake.
```

---

## 10.7 Hint / Strategy Effects

Hint effects should feel like strategy support.

Use:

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

Hint copy:

```text
Try the first step.
Look at the operation.
Check the place value.
Find the pattern.
Use the number path.
```

Avoid:

```text
Easy Mode labels
penalty support language
public assist indicators
shame-based hint effects
```

---

## 10.8 Mastery / Milestone Effects

Milestones should reward learning progress.

Use:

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

Avoid:

```text
public ranking
leaderboard trophy
currency reward
loot chest
treasure pile
paid cosmetic unlock
casino celebration
```

---

## 11. Assist Animation

Assist animation should be private and supportive.

### Larger Numbers

```text
number tiles and numeric text become larger
spacing increases
readability improves
```

### Larger Answer Tiles

```text
answer choices expand
tap targets increase
hover/focus states remain clear
```

### Larger Input

```text
typed-answer field expands
digit slots widen
input focus border strengthens
```

### Show Target Key

```text
target key receives clear glow or border
keyboard guide updates as task changes
```

### Show Number Row

```text
number row guide appears
current number key highlights
```

### Show Operation Hint

```text
operation key or operation slot glows
hint sparkle appears
```

### Show First Step

```text
first step glow appears near prompt or equation slot
strategy hint remains private
```

### Highlight Equation Slot

```text
current equation slot receives warm gold outline
```

### Visual Support

```text
stronger outlines
clearer state borders
slower feedback
more obvious success/retry cues
```

Avoid:

```text
Easy Mode label
Weak Mode label
Bad at Math label
Remedial label
Penalty Help label
public assist badge
```

---

## 12. Reduced Motion Rules

Reduced Motion is required.

When enabled, reduce or disable:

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

Replace with:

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

Reduced Motion should not reduce progress or reward clarity.

---

## 13. High Contrast Rules

High Contrast should improve readability.

When enabled:

```text
increase number tile outlines
increase answer tile outlines
increase equation slot outlines
increase keyboard key outlines
increase path/gate/portal separation
increase correct/retry distinction
increase text contrast
use pattern, shape, border, and icon differences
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

## 14. Pause / Resume Animation

### Pause

When paused:

```text
Shared Game Shell sets isPaused = true
pause timers
freeze active input safely
freeze keyboard target safely
freeze hint timers
freeze quest effect timers
show shared pause modal
```

Visual treatment:

```text
scene dims slightly
input remains visible
active prompt remains visible
keyboard target freezes
path/gate/portal effects freeze
shared pause modal appears
```

### Resume

When resumed:

```text
resume timers
resume input safely
restore active keyboard target
restore active equation slot
resume quest effect timers if needed
preserve active task state
```

Avoid:

```text
clearing the answer unexpectedly
resetting the prompt unexpectedly
losing current keyboard target
losing quest progress
teleporting objects
```

---

## 15. Round Complete Animation

When the round ends:

```text
stop active interactions
finalize current task state
finish or safely cancel active quest effects
calculate stats
show calm quest-complete glow
transition to shared summary
```

Visual treatment:

```text
safe gate glow
completed path shimmer
calm portal completion
math confidence aura
```

Avoid:

```text
jackpot
coin shower
loot chest
casino celebration
combat victory
overwhelming fireworks
```

---

## 16. Summary Transition Animation

Summary display should be handled by XP / Round Summary System if available.

Before summary:

```text
stop key animations
stop input timers
stop quest effect timers
clear temporary hint effects
build game-specific stats
```

Then:

```text
show shared summary
show save status
keep Play Again available
keep Return to Gaming available
```

If save fails:

```text
do not show error animation
do not show raw backend error
show fail-soft sync-later state
```

Student-facing status:

```text
Progress saved.
Progress will sync when available.
```

---

## 17. Performance Rules

Math Key Quest should remain lightweight.

Prioritize:

```text
responsive typing
clear key highlighting
readable dynamic math content
clear answer validation
simple path lighting
simple gate state changes
simple portal completion states
clean reduced-motion branch
high-contrast readability
timer cleanup
state cleanup on unmount
```

Avoid:

```text
large particle systems
continuous full-screen effects
complex physics engine
advanced 3D quest scenes
procedural dungeon effects
combat effects
currency effects
heavy per-frame layout recalculation
```

Recommended implementation:

```text
CSS transforms for small tile/key movement
state-driven visual classes
small effect sprites for success/retry/path/gate/portal
simple quest effect state machine
requestAnimationFrame only if needed for responsive input effects
setTimeout / animation events with cleanup for path/gate/portal stages
reduced-motion conditional branch
high-contrast conditional branch
```

---

## 18. Suggested Animation Config

```ts
type MathKeyAnimationConfig = {
  reducedMotion: boolean;
  highContrast: boolean;
  largerNumbers: boolean;
  largerAnswerTiles: boolean;
  largerInput: boolean;
  visualSupport: boolean;
  touchFriendlyMode: boolean;
  practiceWithoutTimer: boolean;
  keyboardCoachMode: "full" | "compact" | "minimal" | "hidden";

  enableTileLift: boolean;
  enableKeyPulse: boolean;
  enableCorrectSparkle: boolean;
  enableRetryShimmer: boolean;
  enablePathGlowTravel: boolean;
  enableGateUnlockBurst: boolean;
  enablePortalSpin: boolean;
  enableMovingParticles: boolean;
  enableMasteryBurst: boolean;

  readyRevealMs: number;
  promptRevealMs: number;
  keypressMs: number;
  correctValidationMs: number;
  retryFeedbackMs: number;
  questDispatchMs: number;
  pathLightingMs: number;
  gateUnlockMs: number;
  portalCompletionMs: number;
  masteryMs: number;
  summaryTransitionMs: number;
};
```

Recommended default:

```ts
const mathKeyAnimationDefaults: MathKeyAnimationConfig = {
  reducedMotion: false,
  highContrast: false,
  largerNumbers: false,
  largerAnswerTiles: false,
  largerInput: false,
  visualSupport: true,
  touchFriendlyMode: false,
  practiceWithoutTimer: false,
  keyboardCoachMode: "full",

  enableTileLift: true,
  enableKeyPulse: true,
  enableCorrectSparkle: true,
  enableRetryShimmer: true,
  enablePathGlowTravel: true,
  enableGateUnlockBurst: true,
  enablePortalSpin: true,
  enableMovingParticles: true,
  enableMasteryBurst: true,

  readyRevealMs: 400,
  promptRevealMs: 350,
  keypressMs: 120,
  correctValidationMs: 280,
  retryFeedbackMs: 420,
  questDispatchMs: 300,
  pathLightingMs: 500,
  gateUnlockMs: 800,
  portalCompletionMs: 800,
  masteryMs: 1000,
  summaryTransitionMs: 700
};
```

Reduced-motion default:

```ts
const mathKeyReducedMotionConfig: MathKeyAnimationConfig = {
  reducedMotion: true,
  highContrast: false,
  largerNumbers: false,
  largerAnswerTiles: false,
  largerInput: false,
  visualSupport: true,
  touchFriendlyMode: false,
  practiceWithoutTimer: false,
  keyboardCoachMode: "compact",

  enableTileLift: false,
  enableKeyPulse: false,
  enableCorrectSparkle: false,
  enableRetryShimmer: false,
  enablePathGlowTravel: false,
  enableGateUnlockBurst: false,
  enablePortalSpin: false,
  enableMovingParticles: false,
  enableMasteryBurst: false,

  readyRevealMs: 120,
  promptRevealMs: 120,
  keypressMs: 80,
  correctValidationMs: 140,
  retryFeedbackMs: 160,
  questDispatchMs: 120,
  pathLightingMs: 140,
  gateUnlockMs: 180,
  portalCompletionMs: 180,
  masteryMs: 220,
  summaryTransitionMs: 180
};
```

---

## 19. Testing Checklist

### Main Gameplay

* [ ] Prompt card reveal is clear.
* [ ] Number tiles render dynamic numbers.
* [ ] Operation tiles do not create fixed equations.
* [ ] Equation slots show active and filled states.
* [ ] Answer tiles show selected/correct/retry states.
* [ ] Place-value visuals do not bake fixed values.
* [ ] Fraction/decimal visuals do not bake fixed values.
* [ ] Pattern visuals do not bake fixed answers.
* [ ] Correct validation is visible.
* [ ] Retry feedback is gentle.

### Keyboard / Numeric Input

* [ ] Target key highlight is clear.
* [ ] Number row support is visible when enabled.
* [ ] Operation key support is visible when enabled.
* [ ] Typed-answer field focus is visible.
* [ ] Backspace feedback is helpful.
* [ ] Enter submit feedback is clear.
* [ ] Keyboard Coach modes work or are safely stubbed.
* [ ] Touch numeric input is readable where supported.

### Quest Effects

* [ ] Quest event is received after correct validation.
* [ ] Number path lights safely.
* [ ] Gate unlock is friendly and non-dangerous.
* [ ] Portal completion feels safe and educational.
* [ ] Mastery milestone is celebratory but not casino-like.
* [ ] Retry/recovery does not damage quest objects.
* [ ] Hint/strategy effects are supportive.
* [ ] Quest stats update.

### Accessibility

* [ ] Reduced Motion disables heavy movement.
* [ ] Reduced Motion preserves progress clarity.
* [ ] High Contrast improves readability.
* [ ] High Contrast does not rely only on color.
* [ ] Larger Numbers works or is safely stubbed.
* [ ] Larger Answer Tiles works or is safely stubbed.
* [ ] Larger Input works or is safely stubbed.
* [ ] Visual Support strengthens feedback.
* [ ] Touch-Friendly Mode improves target size.
* [ ] Assist settings do not shame the student.

### Pause / Resume / Summary

* [ ] Pause freezes timers.
* [ ] Pause freezes input safely.
* [ ] Pause freezes keyboard target state.
* [ ] Pause freezes quest effect timers.
* [ ] Resume restores state safely.
* [ ] Round complete finalizes stats.
* [ ] Shared summary appears.
* [ ] Save status appears.
* [ ] Save failure is fail-soft.

### Guardrails

* [ ] No duplicate top bar.
* [ ] No duplicate assist panel.
* [ ] No duplicate keyboard system.
* [ ] No duplicate round summary.
* [ ] No new auth/profile/progress systems.
* [ ] No coins/gems/cash.
* [ ] No wallet/store/shop.
* [ ] No loot chest.
* [ ] No public leaderboard/ranking.
* [ ] No chat/messaging.
* [ ] No combat UI.
* [ ] No weapons.
* [ ] No traps.
* [ ] No enemies/monsters/predators.
* [ ] No danger signs.
* [ ] No harsh red failure UI.
* [ ] No injury/fire/explosions.
* [ ] No scary dungeon.
* [ ] No dark temple threat.
* [ ] No falling hazards.
* [ ] No casino visuals.
* [ ] No slot-machine visuals.
* [ ] No money reward imagery.
* [ ] No broken hazardous gate.
* [ ] No scary portal.
* [ ] No destructive effects.
* [ ] No Game Over failure screen.
* [ ] No shame-based feedback.
* [ ] No XP deduction for retries.
* [ ] No fixed equations baked into art.
* [ ] No fixed math answers baked into art.
* [ ] No fixed number row sequence baked into art.
* [ ] No fixed operation problems baked into art.
* [ ] No fixed pattern answers baked into art.
* [ ] No fixed quest puzzle solution baked into art.
* [ ] No raw backend errors shown to students.

---

## 20. Acceptance Criteria

Math Key Quest animation is acceptable when:

```text
math prompts are easy to understand
number/operator/equation input is visually clear
keyboard guidance highlights useful keys
correct answers feel satisfying and educational
retry feedback feels supportive and non-punitive
quest progress clearly lights paths, opens safe gates, or completes portals
mastery effects reward learning without currency/casino framing
reduced motion meaningfully reduces movement
high contrast improves readability
shared systems are not duplicated
guardrails are preserved
```

---

## 21. Final Direction

Math Key Quest animation should feel like:

```text
a magical math-number quest where typing, solving, and reasoning light safe paths and unlock learning progress.
```

It should not feel like:

```text
a casino reward loop, dark dungeon threat, combat game, store/shop economy, harsh timed test, or shame-based math drill.
```

Use animation to support **math reasoning, number typing, equation-building, operation recognition, keyboard guidance, quest progression, accessibility, and confidence-building progress**.

```
```
