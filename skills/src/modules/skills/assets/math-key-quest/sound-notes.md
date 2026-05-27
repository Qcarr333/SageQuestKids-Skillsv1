

This should define sound across all three Math Key Quest layers: **main math gameplay**, **keyboard/numeric input guidance**, and **quest effects/progression**, matching the three-system architecture established in the asset manifest. 

````markdown
# Math Key Quest Sound Notes

**Game:** Math Key Quest  
**Module:** Sage Quest Kids – Skills  
**File:** `/assets/skills/math-key-quest/sound-notes.md`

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
/assets/skills/math-key-quest/animation-notes.md
````

---

## 1. Purpose

This file defines sound and audio behavior for **Math Key Quest**.

Math Key Quest is a K–5 educational **math-keyboarding, number typing, arithmetic, equation-building, operation recognition, answer entry, place-value, pattern, fraction/decimal, and math fluency game**.

Students type numbers, use the number row or numeric input, solve math prompts, build equations, select correct answers, light number paths, unlock safe math gates, and complete friendly math puzzle challenges.

Sound should support the loop:

```text
solve math prompt
→ type number or operation
→ validate answer
→ show keyboard feedback
→ light number path
→ unlock gate or complete portal
→ summarize progress
```

Sound must be optional. All important feedback must also be visible.

---

## 2. Sound Philosophy

Math Key Quest audio should feel:

```text
magical
mathematical
friendly
safe
focused
supportive
adventurous
polished
premium K–5 edtech
```

It should not feel:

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

The sound identity should be:

```text
soft number taps, gentle key clicks, math sparkles, warm success chimes, safe gate glows, soft portal shimmers, number-path lights, hint sparkles, and supportive retry shimmers.
```

---

## 3. Core Audio Rule

Every sound should clarify one of these moments:

```text
the round started
a math prompt appeared
a number tile was selected
an operation tile was selected
a keyboard key was targeted
a key was pressed
a typed answer changed
a digit slot filled
an answer was submitted
an answer was correct
an answer needs retry
a hint became available
a number path lit
a gate progressed
a gate opened
an equation portal charged
an equation portal completed
a mastery milestone was reached
the round completed
progress saved or will sync later
```

If a sound does not support understanding, keep it subtle or omit it.

---

## 4. Sound Must Be Optional

Math Key Quest must respect:

```text
soundEnabled
global mute
Shared Game Shell sound toggle
Accessibility / Assist Controls sound setting
browser/device mute behavior
```

If sound is off:

```text
do not play key sounds
do not play number tile sounds
do not play answer sounds
do not play prompt sounds
do not play path sounds
do not play gate sounds
do not play portal sounds
do not play success sounds
do not play retry sounds
do not play hint sounds
do not play mastery sounds
do not play ambience
keep all visual feedback available
```

No important information should be audio-only.

---

## 5. Three-Layer Sound System

Math Key Quest uses three connected sound layers.

### 5.1 Main Math Gameplay Sound Layer

This layer supports:

```text
math prompt reveal
number tile select
operation tile select
answer tile select
equation slot fill
answer submit
correct validation
gentle retry
hint / strategy support
math-specific stat progress
round handoff
```

Primary related assets:

```text
/assets/skills/math-key-quest/sprite-sheet.png
/assets/skills/math-key-quest/interaction-state-diagram.png
```

---

### 5.2 Keyboard / Numeric Input Sound Layer

This layer supports:

```text
target key cue
number key press
operation key press
typed-answer input
digit slot fill
Backspace
Clear
Enter / Submit
keyboard coach mode changes
home-row cue
touch numeric pad tap
keyboard assist states
```

Primary related assets:

```text
/assets/skills/math-key-quest/sprite-sheet-keyboard.png
/assets/skills/math-key-quest/interaction-state-diagram-keyboard.png
```

---

### 5.3 Quest Effects / Progression Sound Layer

This layer supports:

```text
quest progress event
number path lighting
safe math gate progress
safe math gate unlock
equation portal charging
equation portal completion
correct math success effects
retry / recovery effects
hint / strategy effects
place-value progress effects
fraction / decimal progress effects
pattern / sequence progress effects
mastery milestone effects
round complete quest effect
```

Primary related assets:

```text
/assets/skills/math-key-quest/sprite-sheet-quest-effects.png
/assets/skills/math-key-quest/interaction-state-diagram-effects.png
```

---

## 6. System Ownership Rule

### Math Key Quest Main Gameplay owns

```text
prompt reveal sound
number tile select sound
operation tile select sound
answer tile select sound
equation slot fill sound
answer submit sound
correct validation sound
gentle retry sound
hint strategy sound
main math task completion sound
```

### Keyboard / Numeric Input System owns

```text
target key cue sound
number key press sound
operation key press sound
typed answer update sound
digit slot fill sound
Backspace sound
Clear answer sound
Enter / Submit sound
keyboard coach show/hide sound
keyboard coach mode change sound
touch numeric pad tap sound
```

### Quest Effects / Progression System owns

```text
quest event received sound
number path light sound
path segment complete sound
gate progress sound
safe gate unlock sound
portal charge sound
portal complete sound
place-value progress sound
fraction / decimal progress sound
pattern / sequence progress sound
mastery milestone sound
round quest complete sound
```

### Shared Game Shell owns

```text
pause sound if any
resume sound if any
navigation/back sound if any
sound toggle behavior
```

### Accessibility / Assist Controls owns

```text
assist toggle sound if any
preference saved sound if any
sound on/off setting
```

### XP / Round Summary System owns

```text
round summary reveal sound
XP progress sound
level progress sound
Play Again / Return to Gaming button sounds
save-status sound where applicable
```

### Supabase Progress Layer owns

```text
save result status
sync-later status
fail-soft save behavior
```

Important:

```text
Do not create duplicate shared sounds.
Do not create duplicate keyboard sound architecture if a shared keyboard helper exists.
Do not use combat, casino, currency, danger, or shame audio.
```

---

## 7. Recommended Sound Palette

Use a soft magical math quest sound palette.

Recommended sound families:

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
quiet magical courtyard ambience
```

Avoid:

```text
cash register
coin pickup
gem reward
casino jackpot
slot machine
loot chest
store purchase
combat hit
weapon sound
trap sound
monster sound
danger alarm
loud buzzer
failure sting
sad trombone
crying sound
angry sound
shame cue
```

Math Key Quest should not sound like a casino reward loop, combat game, scary dungeon, shop/store economy, or punishment-based math drill.

---

## 8. Volume Guidelines

All sounds should be soft and secondary to gameplay.

Recommended relative volumes:

```text
Background ambience: 3%–7%
Prompt reveal: 8%–14%
Number tile select: 7%–12%
Operation tile select: 8%–13%
Keyboard key press: 5%–10%
Digit slot fill: 8%–14%
Answer submit: 10%–16%
Correct validation: 16%–24%
Retry feedback: 8%–14%
Hint / strategy: 10%–18%
Number path light: 12%–20%
Gate progress: 12%–20%
Gate unlock: 18%–28%
Portal charge: 12%–18%
Portal complete: 18%–28%
Mastery milestone: 20%–30%
Round complete: 20%–30%
Shared summary/save sounds: handled by shared systems when available
```

Avoid sudden loud sounds.

No sound should startle the student.

---

## 9. Optional Background Ambience

### Purpose

Ambience may support the magical math quest setting.

Suggested ambience:

```text
very soft magical courtyard shimmer
quiet breeze
soft distant sparkle
gentle glowing-stone hum
calm learning-space ambience
```

Rules:

```text
ambience is optional
ambience respects soundEnabled
ambience loops smoothly if used
ambience stays very quiet
ambience never competes with feedback sounds
ambience does not imply danger, dungeon threat, monsters, combat, alarms, or casino activity
```

MVP recommendation:

```text
Ambience can be omitted for MVP.
If used, keep it extremely subtle.
```

---

## 10. Main Math Gameplay Sound Events

### Round Start

Suggested sound:

```text
soft quest-ready chime
gentle magical math cue
```

Suggested hook:

```ts
playMathKeySound("round_start");
```

Use when:

```text
student starts Math Key Quest
round begins
ready state transitions into first prompt
```

---

### Prompt Reveal

Suggested sound:

```text
soft page shimmer
light math sparkle
gentle prompt chime
```

Suggested hook:

```ts
playMathKeySound("prompt_reveal");
```

Use when:

```text
new math prompt appears
new equation task appears
new place-value/fraction/pattern task appears
```

Avoid:

```text
dramatic danger cue
quiz show buzzer
harsh timer sound
```

---

### Number Tile Select

Suggested sound:

```text
soft number tap
light tile click
aqua focus ping
```

Suggested hook:

```ts
playMathKeySound("number_tile_select");
```

Use when:

```text
student selects a number tile
student clicks an answer number
student taps a number choice
```

---

### Operation Tile Select

Suggested sound:

```text
light operation chime
soft symbol tap
small equation sparkle
```

Suggested hook:

```ts
playMathKeySound("operation_tile_select");
```

Use when:

```text
student selects plus, minus, multiply, divide, equals, comparison, decimal, or fraction input
```

Generic operation sounds should not imply a fixed answer.

---

### Equation Slot Fill

Suggested sound:

```text
small slot snap
soft equation click
gentle placement sparkle
```

Suggested hook:

```ts
playMathKeySound("equation_slot_fill");
```

Use when:

```text
number or operation fills an equation slot
digit fills a digit slot
fraction numerator or denominator slot fills
decimal entry slot updates
```

---

### Answer Submit

Suggested sound:

```text
soft answer-check shimmer
gentle submit pulse
```

Suggested hook:

```ts
playMathKeySound("answer_submit");
```

Use when:

```text
student presses Enter
student taps Submit
student completes an answer tile selection
student completes a full equation
```

Avoid:

```text
buzzer anticipation
danger alarm
high-pressure timer sting
```

---

### Correct Validation

Suggested sound:

```text
warm correct-answer chime
soft math sparkle
lime success tone
```

Suggested hook:

```ts
playMathKeySound("correct_validation");
```

Use when:

```text
answer is correct
operation matches
equation is complete
place-value task completes
fraction/decimal answer is correct
pattern answer is correct
```

Student-facing copy may say:

```text
Nice number!
Correct answer!
Great equation!
Operation matched!
Quest progress!
```

Avoid:

```text
coin pickup
gem sparkle as currency
jackpot
loot reward
combat hit
```

---

### Gentle Retry

Suggested sound:

```text
soft purple retry shimmer
quiet try-again tone
gentle correction cue
```

Suggested hook:

```ts
playMathKeySound("gentle_retry");
```

Use when:

```text
answer is incorrect
key is invalid for current task
operation does not match
equation needs another step
student should adjust their answer
```

Student-facing copy may say:

```text
Almost — try another number.
Check the operation.
Try the next step.
Look at the place value.
Let’s try that equation again.
```

Avoid:

```text
wrong-answer buzzer
failure sting
sad trombone
Game Over sound
danger alarm
shame cue
```

No XP should be deducted for retries.

---

### Hint / Strategy Cue

Suggested sound:

```text
warm hint bell
soft strategy sparkle
gentle guide chime
```

Suggested hook:

```ts
playMathKeySound("hint_strategy");
```

Use when:

```text
show first step appears
operation hint appears
place-value hint appears
fraction hint appears
decimal hint appears
pattern hint appears
equation slot hint appears
target key highlight appears
```

Rules:

```text
hint sounds should be private and supportive
assist sounds should not imply penalty
```

Avoid:

```text
Easy Mode sound
Weak Mode cue
bad-at-math cue
remedial cue
penalty warning
public assist fanfare
```

---

## 11. Keyboard / Numeric Input Sound Events

### Target Key Cue

Suggested sound:

```text
soft target ping
aqua key focus tone
```

Suggested hook:

```ts
playMathKeySound("target_key_cue");
```

Use when:

```text
target key changes
new number-row key is highlighted
new operation key is highlighted
keyboard coach updates current target
```

Rules:

```text
very subtle
rate-limited
do not play rapidly for every frame or small UI update
```

---

### Number Key Press

Suggested sound:

```text
gentle key click
soft number tap
```

Suggested hook:

```ts
playMathKeySound("number_key_press");
```

Use when:

```text
student presses a numeric key
student taps an on-screen numeric key
student enters a digit in typed answer field
```

Avoid:

```text
loud mechanical clack
typewriter slap
cash register tick
```

---

### Operation Key Press

Suggested sound:

```text
soft operator click
light math symbol ping
```

Suggested hook:

```ts
playMathKeySound("operation_key_press");
```

Use when:

```text
student enters plus, minus, multiply, divide, equals, decimal, fraction slash, parentheses, or comparison
```

---

### Digit Slot Fill

Suggested sound:

```text
small digit pop
soft slot fill click
```

Suggested hook:

```ts
playMathKeySound("digit_slot_fill");
```

Use when:

```text
digit enters active slot
multi-digit answer advances
place-value digit slot fills
fraction numerator/denominator slot fills
decimal digit slot fills
```

---

### Backspace

Suggested sound:

```text
soft correction tap
gentle reverse click
```

Suggested hook:

```ts
playMathKeySound("backspace");
```

Use when:

```text
student removes one digit or symbol
previous digit slot becomes active
typed answer remains editable
```

Avoid:

```text
error buzz
negative correction sound
punishment tone
```

---

### Clear Answer

Suggested sound:

```text
neutral reset shimmer
soft clear tone
```

Suggested hook:

```ts
playMathKeySound("clear_answer");
```

Use when:

```text
student clears current answer
system clears invalid partial input without clearing full task
```

Rules:

```text
do not imply failure
do not sound like progress was lost
```

---

### Enter / Confirm

Suggested sound:

```text
soft submit pulse
answer-check chime
```

Suggested hook:

```ts
playMathKeySound("enter_confirm");
```

Use when:

```text
student presses Enter
student taps submit
answer is sent to validation
```

---

### Keyboard Coach Toggle

Suggested sound:

```text
soft guide open chime
quiet guide close tap
```

Suggested hook:

```ts
playMathKeySound("keyboard_coach_toggle");
```

Use when:

```text
keyboard guide expands
keyboard guide collapses
coach mode changes between full, compact, minimal, hidden
```

Avoid:

```text
public assist fanfare
penalty sound
```

---

### Home Row / Finger Guidance Cue

Suggested sound:

```text
soft focus ping
gentle return cue
```

Suggested hook:

```ts
playMathKeySound("home_row_cue");
```

Use when:

```text
home row support appears
finger/path hint appears
student is guided back to a keyboard habit
```

Rules:

```text
very subtle
optional
visual guidance must carry the main meaning
```

---

### Touch Numeric Pad Tap

Suggested sound:

```text
soft touch tap
gentle pad click
```

Suggested hook:

```ts
playMathKeySound("touch_numeric_tap");
```

Use when:

```text
student taps large touch number key
student taps large operation key
student taps touch-friendly submit/backspace/clear
```

---

## 12. Quest Effects / Progression Sound Events

### Quest Progress Event

Suggested sound:

```text
warm quest progress chime
soft path-ready sparkle
```

Suggested hook:

```ts
playMathKeySound("quest_progress_event");
```

Use when:

```text
main gameplay sends quest progress event
correct validation is complete
quest system begins path/gate/portal feedback
```

---

### Number Path Light

Suggested sound:

```text
warm gold path light
soft glowing tile ping
gentle sparkle trail
```

Suggested hook:

```ts
playMathKeySound("number_path_light");
```

Use when:

```text
path tile lights
path step completes
number path progress updates
```

Avoid:

```text
coin pickup
slot-machine tick
treasure sparkle
```

---

### Path Segment Complete

Suggested sound:

```text
soft path-complete chord
gentle trail finish shimmer
```

Suggested hook:

```ts
playMathKeySound("path_segment_complete");
```

Use when:

```text
path segment completes
next gate or portal is ready
```

---

### Gate Progress

Suggested sound:

```text
safe gate glow
soft unlocking preparation tone
```

Suggested hook:

```ts
playMathKeySound("gate_progress");
```

Use when:

```text
math gate progress percent increases
gate partial unlock state appears
```

Avoid:

```text
lock damage
dangerous chain sounds
enemy gate sounds
```

---

### Safe Gate Unlock

Suggested sound:

```text
friendly gate open shimmer
warm success chord
safe magical unlock
```

Suggested hook:

```ts
playMathKeySound("gate_unlock");
```

Use when:

```text
math gate fully unlocks
safe open gate glow appears
```

Avoid:

```text
explosion
metal crash
monster roar
danger alarm
broken gate sound
```

---

### Portal Charge

Suggested sound:

```text
soft portal charge
calm energy shimmer
gentle equation ring hum
```

Suggested hook:

```ts
playMathKeySound("portal_charge");
```

Use when:

```text
equation portal begins charging
equation completion effect starts
```

Avoid:

```text
scary vortex
dark magic rumble
danger portal
destructive energy
```

---

### Portal Complete

Suggested sound:

```text
calm portal completion chime
soft learning-portal shimmer
warm equation complete chord
```

Suggested hook:

```ts
playMathKeySound("portal_complete");
```

Use when:

```text
equation portal completes
portal ring shows safe completion
```

---

### Place-Value Progress

Suggested sound:

```text
soft block glow
gentle base-ten snap
warm manipulative chime
```

Suggested hook:

```ts
playMathKeySound("place_value_progress");
```

Use when:

```text
ones cube/tens rod/hundreds flat task completes
place-value tray progress updates
array or number line progress updates
```

---

### Fraction / Decimal Progress

Suggested sound:

```text
fraction ring shimmer
decimal dot ping
soft comparison balance tone
```

Suggested hook:

```ts
playMathKeySound("fraction_decimal_progress");
```

Use when:

```text
fraction answer completes
decimal entry completes
equivalent fraction task completes
comparison task completes
mixed number task completes
```

---

### Pattern / Sequence Progress

Suggested sound:

```text
soft sequence trail sparkle
next-step chime
gentle pattern loop tone
```

Suggested hook:

```ts
playMathKeySound("pattern_sequence_progress");
```

Use when:

```text
next pattern step is correct
sequence connector updates
skip-counting trail progresses
pattern is completed
```

---

### Mastery Milestone

Suggested sound:

```text
calm mastery chord
safe badge glow chime
warm confidence tone
```

Suggested hook:

```ts
playMathKeySound("mastery_milestone");
```

Use when:

```text
first problem solved
five problems solved
operation mastery reached
equation mastery reached
place-value mastery reached
fraction practice milestone reached
pattern completion reached
personal best streak achieved
high accuracy round achieved
```

Avoid:

```text
leaderboard fanfare
crowd roar
jackpot
public ranking sound
paid unlock sound
```

---

### Round Quest Complete

Suggested sound:

```text
calm quest-complete chime
warm path-and-gate completion chord
soft math confidence flourish
```

Suggested hook:

```ts
playMathKeySound("round_quest_complete");
```

Use when:

```text
round ends
quest sequence completes
summary handoff begins
```

Avoid:

```text
jackpot
coin shower
loot chest
casino win
combat victory
overwhelming fireworks
```

---

## 13. Retry / Recovery Sounds

Retry and recovery must feel supportive.

Suggested sound:

```text
soft purple retry shimmer
gentle correction cue
quiet clue tone
```

Suggested hook:

```ts
playMathKeySound("retry_recovery");
```

Use when:

```text
incorrect answer is recoverable
invalid key is pressed
answer remains editable
current quest state pauses without damage
hint-ready effect appears
```

Avoid:

```text
broken gate sound
portal collapse
damage sound
failure buzz
wrong-answer sting
sad trombone
shame cue
```

Important:

```text
No XP deduction.
Retry is recovery, not punishment.
Do not use sounds that imply damaged paths, damaged gates, or broken portals.
```

---

## 14. Save / Sync Sounds

Save-status sounds should be handled by shared summary/save UI where possible.

Student-facing statuses:

```text
Progress saved.
Progress will sync when available.
```

### Progress Saved

Suggested sound:

```text
soft confirmation chime
quiet check tone
```

### Sync Later

Suggested sound:

```text
neutral cloud-sync tone
gentle soft notification
```

Avoid:

```text
database error sound
failure alarm
critical error alert
progress lost cue
```

Save failure is fail-soft and should not sound scary.

---

## 15. Sound Event Map

Recommended game-specific sound events:

```ts
type MathKeySoundEvent =
  | "round_start"
  | "prompt_reveal"
  | "number_tile_select"
  | "operation_tile_select"
  | "equation_slot_fill"
  | "answer_submit"
  | "correct_validation"
  | "gentle_retry"
  | "hint_strategy"
  | "target_key_cue"
  | "number_key_press"
  | "operation_key_press"
  | "digit_slot_fill"
  | "backspace"
  | "clear_answer"
  | "enter_confirm"
  | "keyboard_coach_toggle"
  | "home_row_cue"
  | "touch_numeric_tap"
  | "quest_progress_event"
  | "number_path_light"
  | "path_segment_complete"
  | "gate_progress"
  | "gate_unlock"
  | "portal_charge"
  | "portal_complete"
  | "place_value_progress"
  | "fraction_decimal_progress"
  | "pattern_sequence_progress"
  | "mastery_milestone"
  | "round_quest_complete"
  | "retry_recovery";
```

Optional future events:

```ts
type MathKeyOptionalSoundEvent =
  | "answer_tile_hover"
  | "answer_tile_select"
  | "equation_slot_hover"
  | "operation_hint"
  | "show_first_step"
  | "number_row_reveal"
  | "keyboard_mode_full"
  | "keyboard_mode_compact"
  | "keyboard_mode_minimal"
  | "keyboard_mode_hidden"
  | "high_contrast_enabled"
  | "reduced_motion_enabled"
  | "practice_without_timer_enabled";
```

---

## 16. Suggested Sound Config

```ts
type MathKeySoundConfig = {
  soundEnabled: boolean;
  ambienceEnabled: boolean;

  gameplayCueEnabled: boolean;
  keyboardCueEnabled: boolean;
  questCueEnabled: boolean;
  retryCueEnabled: boolean;
  hintCueEnabled: boolean;
  milestoneCueEnabled: boolean;

  volume: number;
  ambienceVolume: number;
  gameplayVolume: number;
  keyboardVolume: number;
  validationVolume: number;
  questVolume: number;
  gateVolume: number;
  portalVolume: number;
  feedbackVolume: number;
  uiVolume: number;
};
```

Recommended default:

```ts
const mathKeySoundDefaults: MathKeySoundConfig = {
  soundEnabled: true,
  ambienceEnabled: false,

  gameplayCueEnabled: true,
  keyboardCueEnabled: true,
  questCueEnabled: true,
  retryCueEnabled: true,
  hintCueEnabled: true,
  milestoneCueEnabled: true,

  volume: 0.45,
  ambienceVolume: 0.05,
  gameplayVolume: 0.14,
  keyboardVolume: 0.09,
  validationVolume: 0.2,
  questVolume: 0.18,
  gateVolume: 0.24,
  portalVolume: 0.24,
  feedbackVolume: 0.16,
  uiVolume: 0.14
};
```

---

## 17. Suggested Sound Definitions

```ts
type MathKeySoundDefinition = {
  id: MathKeySoundEvent;
  description: string;
  category:
    | "gameplay"
    | "keyboard"
    | "validation"
    | "quest"
    | "gate"
    | "portal"
    | "feedback"
    | "ui"
    | "ambient";
  volume: number;
  maxDurationMs: number;
  canOverlap: boolean;
  respectsMute: boolean;
};
```

Example:

```ts
const mathKeySoundDefinitions: MathKeySoundDefinition[] = [
  {
    id: "number_key_press",
    description: "Gentle key click when a number key is pressed.",
    category: "keyboard",
    volume: 0.09,
    maxDurationMs: 160,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "correct_validation",
    description: "Warm math success chime when an answer is correct.",
    category: "validation",
    volume: 0.2,
    maxDurationMs: 450,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "gentle_retry",
    description: "Soft retry shimmer for recoverable incorrect input.",
    category: "feedback",
    volume: 0.13,
    maxDurationMs: 420,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "number_path_light",
    description: "Warm gold path-light sound when a number path tile lights.",
    category: "quest",
    volume: 0.17,
    maxDurationMs: 450,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "gate_unlock",
    description: "Friendly gate open shimmer when a safe math gate unlocks.",
    category: "gate",
    volume: 0.24,
    maxDurationMs: 800,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "portal_complete",
    description: "Calm portal completion chime when an equation portal completes.",
    category: "portal",
    volume: 0.24,
    maxDurationMs: 800,
    canOverlap: false,
    respectsMute: true
  }
];
```

---

## 18. Overlap / Spam Prevention

Because Math Key Quest may include frequent typing, sound must be rate-limited.

Rules:

```text
target_key_cue should be subtle and rate-limited
number_key_press can play quietly but should not become noisy
operation_key_press plays once per operation entry
digit_slot_fill plays once per slot fill
answer_submit plays once per submitted answer
correct_validation plays once per validation success
gentle_retry plays once per incorrect attempt
hint_strategy plays once per hint reveal
quest_progress_event plays once per task completion
number_path_light plays once per path tile or grouped path event
gate_progress should be limited for progress updates
gate_unlock plays once per gate unlock
portal_charge plays once per portal charging sequence
portal_complete plays once per portal completion
mastery_milestone plays only for meaningful milestones
round_quest_complete should not duplicate shared summary sound
save-status should not duplicate shared summary/save sound
```

Recommended cooldowns:

```ts
const mathKeySoundCooldowns = {
  round_start: 800,
  prompt_reveal: 500,
  number_tile_select: 120,
  operation_tile_select: 150,
  equation_slot_fill: 120,
  answer_submit: 350,
  correct_validation: 300,
  gentle_retry: 650,
  hint_strategy: 800,
  target_key_cue: 700,
  number_key_press: 60,
  operation_key_press: 100,
  digit_slot_fill: 100,
  backspace: 80,
  clear_answer: 300,
  enter_confirm: 250,
  keyboard_coach_toggle: 500,
  home_row_cue: 1000,
  touch_numeric_tap: 80,
  quest_progress_event: 500,
  number_path_light: 450,
  path_segment_complete: 700,
  gate_progress: 700,
  gate_unlock: 1200,
  portal_charge: 800,
  portal_complete: 1200,
  place_value_progress: 600,
  fraction_decimal_progress: 600,
  pattern_sequence_progress: 600,
  mastery_milestone: 1400,
  round_quest_complete: 1400,
  retry_recovery: 700
};
```

---

## 19. Accessibility Rules

Sound must support accessibility.

Requirements:

```text
sound is optional
visual feedback mirrors sound feedback
mute state is respected
no critical state is audio-only
no harsh failure sounds
no shame-based sounds
no scary sounds
no danger sounds
no combat sounds
no casino sounds
no currency sounds
no rapid repeated audio
```

For students with sound off:

```text
prompt reveal must still be visible
target key must still be visible
number typing must still be visible
operation entry must still be visible
answer submit must still be visible
correct feedback must still be visible
retry feedback must still be visible
hint feedback must still be visible
number path lighting must still be visible
gate unlock must still be visible
portal completion must still be visible
mastery milestone must still be visible
round completion must still show visual summary
save status must still show text
```

---

## 20. Reduced Motion and Sound

Reduced Motion primarily affects visuals, but audio should also avoid implying intense movement.

When Reduced Motion is on:

```text
avoid fast whooshes
avoid sweeping portal spins
avoid large gate burst sounds
avoid repeated sparkle cascades
avoid fast traveling-path sounds
avoid intense movement audio
keep quest sounds short and clean
```

Reduced Motion should not automatically mute sound.

Sound On/Off remains controlled separately.

---

## 21. High Contrast and Sound

High Contrast does not require a different sound set.

However:

```text
all high-contrast feedback must remain visible without sound
sound may reinforce but never replace visual state
```

---

## 22. Grade-Level Audio Behavior

### K–1

Sounds may be:

```text
slightly warmer
slightly clearer
more playful but still calm
more obvious number-entry confirmation
gentler retry cue
```

Avoid too many repeated sounds.

### 2nd–3rd

Sounds should be:

```text
balanced
clear
supportive
math-focused
not overly babyish
```

### 4th–5th

Sounds should be:

```text
cleaner
less frequent
more polished
less cartoonish
focused on state confirmation
```

Older students should not feel like the audio is only for very young children.

---

## 23. Sound Behavior by Game State

### Ready / Setup

Sound may include:

```text
soft ambience if enabled
round_start
prompt_reveal
```

### Prompt / Answer Entry

Sound may include:

```text
number_tile_select
operation_tile_select
number_key_press
operation_key_press
digit_slot_fill
answer_submit
correct_validation
gentle_retry
hint_strategy
```

### Keyboard Guidance

Sound may include:

```text
target_key_cue
keyboard_coach_toggle
home_row_cue
touch_numeric_tap
backspace
clear_answer
enter_confirm
```

### Quest Effects

Sound may include:

```text
quest_progress_event
number_path_light
path_segment_complete
gate_progress
gate_unlock
portal_charge
portal_complete
place_value_progress
fraction_decimal_progress
pattern_sequence_progress
mastery_milestone
retry_recovery
```

### Summary State

Sound should mostly be handled by:

```text
XP / Round Summary System
Supabase save-status UI
Shared Game Shell
```

---

## 24. Implementation Notes for Codex

Codex should:

```text
reuse existing shared sound/mute helper if available
avoid creating a separate global sound architecture
route sound through shared settings
keep sounds short and optional
prevent keypress and quest-effect sound spam
coordinate with Shared Game Shell
coordinate with Keyboard Coach / shared keyboard guidance if available
avoid duplicate pause/summary/save sounds
respect Accessibility / Assist Controls
respect Reduced Motion and Sound settings separately
avoid harsh error sounds
hide raw save errors
```

Suggested helper shape:

```ts
function playMathKeySound(event: MathKeySoundEvent): void {
  if (!soundEnabled) return;
  // Use shared sound helper if available.
}
```

Do not block typing, validation, quest effects, round progress, or save behavior on audio playback.

---

## 25. Testing Checklist

### Sound Toggle

* [ ] Sound toggle disables Math Key Quest sounds.
* [ ] Global mute disables Math Key Quest sounds.
* [ ] Visual feedback still works with sound off.
* [ ] No sound plays while muted.

### Main Math Gameplay

* [ ] Prompt reveal sound is subtle.
* [ ] Number tile select sound is gentle.
* [ ] Operation tile select sound is clear.
* [ ] Equation slot fill sound is helpful.
* [ ] Answer submit sound is not high-pressure.
* [ ] Correct validation sound is satisfying but not currency-like.
* [ ] Retry sound is supportive, not punitive.
* [ ] Hint sound is private and supportive.

### Keyboard / Numeric Input

* [ ] Number key press sound is subtle.
* [ ] Operation key press sound is clear.
* [ ] Target key cue is rate-limited.
* [ ] Digit slot fill sound is soft.
* [ ] Backspace sound is helpful, not negative.
* [ ] Clear sound does not imply progress loss.
* [ ] Enter / Confirm sound is clear.
* [ ] Keyboard Coach toggle sound is not a penalty cue.
* [ ] Touch numeric pad sound is gentle.

### Quest Effects

* [ ] Quest progress event sound feels like learning progress.
* [ ] Number path light sound is not coin-like.
* [ ] Gate progress sound is safe and non-threatening.
* [ ] Gate unlock sound is friendly, not explosive.
* [ ] Portal charge sound is calm, not scary.
* [ ] Portal complete sound feels educational.
* [ ] Place-value progress sound is clear.
* [ ] Fraction/decimal progress sound is clear.
* [ ] Pattern/sequence progress sound is clear.
* [ ] Mastery milestone sound is not leaderboard/casino-like.
* [ ] Retry/recovery sound does not imply broken gates or damaged portals.

### Shared Systems

* [ ] Shared Game Shell owns pause/resume if available.
* [ ] XP / Round Summary System owns round complete if available.
* [ ] Supabase/summary UI owns save-status sounds if available.
* [ ] Math Key Quest does not duplicate shared sounds.

### Guardrails

* [ ] No cash register sounds.
* [ ] No coin sounds.
* [ ] No gem/casino sounds.
* [ ] No slot-machine sounds.
* [ ] No loot chest sounds.
* [ ] No store purchase sounds.
* [ ] No jackpot sounds.
* [ ] No weapon sounds.
* [ ] No trap sounds.
* [ ] No monster sounds.
* [ ] No danger alarms.
* [ ] No loud buzzer.
* [ ] No failure sting.
* [ ] No sad trombone.
* [ ] No crying sounds.
* [ ] No angry sounds.
* [ ] No broken gate sounds.
* [ ] No scary portal sounds.
* [ ] No shame-based audio.

---

## 26. Acceptance Criteria

Math Key Quest sound design is acceptable when:

```text
sound is optional
sound respects mute and soundEnabled
math prompt sounds are subtle
keyboard sounds are quiet and not spammy
correct feedback sounds satisfying but not currency-like
retry sounds supportive and non-punitive
hint sounds are private and helpful
number path sounds feel like learning progress
gate unlock sounds are safe and friendly
portal sounds are calm and educational
mastery sounds avoid public-ranking or jackpot framing
shared systems are not duplicated
game remains fully playable without sound
```

---

## 27. Final Direction

Math Key Quest sound should feel like:

```text
soft number taps, gentle key clicks, math sparkles, warm success chimes, safe gate glows, soft portal shimmers, number-path lights, strategy hint bells, and supportive retry shimmers.
```

It should not feel like:

```text
a casino reward loop, dark dungeon threat, combat game, store/shop economy, harsh timed test, or shame-based math drill.
```

Use sound to support **math reasoning, number typing, equation-building, operation recognition, keyboard guidance, quest progression, accessibility, and confidence-building progress**.

```
```
