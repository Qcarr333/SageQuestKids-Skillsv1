````markdown
# Code Keys Workshop Asset Manifest

**Game:** Code Keys Workshop  
**Module:** Sage Quest Kids – Skills  
**Asset Folder:** `/assets/skills/code-keys-workshop/`  
**Purpose:** Define the Code Keys Workshop visual/reference assets used to guide Codex planning, implementation, gameplay refinement, UI behavior, animation, sound, shared-system integration, accessibility, and guardrails.

---

## 1. Asset Strategy

Code Keys Workshop is a **K–5 educational keyboarding and beginner coding game**.

Students practice typing commands, symbols, command words, simple code-like sequences, and logic patterns through a friendly magical maker-lab environment.

The assets in this folder support:

- Code Keys Workshop environment design
- command tile and code-sequence visuals
- symbol/key target token visuals
- maker-lab machine activation feedback
- UI state planning
- interaction/state-machine planning
- animation planning
- sound planning
- Codex implementation/refinement
- accessibility behavior reference
- guardrail reference

These assets should be used as:

- visual direction
- gameplay reference
- UI state reference
- interaction/state reference
- implementation planning support
- accessibility behavior reference
- guardrail reference

They should **not** be interpreted as requiring exact pixel-perfect recreation unless explicitly stated.

Codex should prioritize:

1. existing codebase structure
2. existing Shared Game Shell behavior
3. existing Keyboard Coach behavior
4. existing Accessibility / Assist Controls behavior
5. existing XP / Round Summary System behavior
6. existing Supabase Progress Layer behavior
7. Code Keys Workshop written specs/prompts
8. asset manifest
9. UI state sheet
10. interaction-state diagram
11. background image
12. sprite sheet
13. animation notes
14. sound notes
15. reference assets

---

## 2. Folder Structure

Expected Code Keys Workshop asset folder:

```text
/assets/skills/code-keys-workshop/
  background.png
  sprite-sheet.png
  ui-state-sheet.png
  interaction-state-diagram.png
  asset-manifest.md
  animation-notes.md
  sound-notes.md
  /reference/
````

Recommended optional future files:

```text
/assets/skills/code-keys-workshop/reference/README.md
/assets/skills/code-keys-workshop/reference/background-draft.png
/assets/skills/code-keys-workshop/reference/sprite-sheet-draft.png
/assets/skills/code-keys-workshop/reference/ui-state-sheet-draft.png
/assets/skills/code-keys-workshop/reference/interaction-state-diagram-draft.png
/assets/skills/code-keys-workshop/reference/command-tile-reference.png
/assets/skills/code-keys-workshop/reference/symbol-token-reference.png
/assets/skills/code-keys-workshop/reference/sequence-flow-reference.png
/assets/skills/code-keys-workshop/reference/machine-activation-reference.png
/assets/skills/code-keys-workshop/reference/keyboard-coach-integration-reference.png
```

---

## 3. Asset Inventory

| Asset                           | Status      | Purpose                                                                                                                                   |
| ------------------------------- | ----------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `background.png`                | Required    | Magical coding workshop / maker-lab environment background                                                                                |
| `sprite-sheet.png`              | Required    | Transparent gameplay asset sheet for command tiles, symbol tokens, sequence connectors, machine parts, feedback effects, and coding icons |
| `ui-state-sheet.png`            | Required    | Visual reference for Code Keys Workshop screen states                                                                                     |
| `interaction-state-diagram.png` | Required    | Gameplay lifecycle/state-machine diagram                                                                                                  |
| `asset-manifest.md`             | Required    | Explains asset purpose, usage, folder rules, and constraints                                                                              |
| `animation-notes.md`            | Required    | Defines command tile motion, sequence feedback, machine activation, reduced-motion behavior, and state transitions                        |
| `sound-notes.md`                | Required    | Defines Code Keys Workshop sound hooks, safe audio style, and mute behavior                                                               |
| `/reference/README.md`          | Recommended | Explains drafts, alternate designs, and supporting references                                                                             |

---

## 4. Related Documentation

The following files should stay in `/docs/skills-games/` and should not be moved into `/assets`.

```text
/docs/skills-games/initial-build-prompts/Code-Keys-Workshop.md
/docs/skills-games/markdown-spec/code-keys-workshop-markdown-spec.md
/docs/skills-games/markdown-spec/code-keys-workshop-visual-markdown-spec.png
/docs/skills-games/refinement-prompts/code-keys-workshop-refinement-prompt.md
/docs/skills-games/visual-one-pagers/code-keys-workshop-one-pager.md
/docs/skills-games/visual-one-pagers/code-keys-workshop-visual-one-pager.png
```

Related shared-system documentation:

```text
/docs/skills-games/shared-systems/shared-game-shell-spec.md
/docs/skills-games/shared-systems/keyboard-coach-spec.md
/docs/skills-games/shared-systems/accessibility-assist-controls-spec.md
/docs/skills-games/shared-systems/xp-round-summary-system-spec.md
/docs/skills-games/shared-systems/supabase-progress-layer-spec.md
```

The `/assets/skills/code-keys-workshop/` folder should contain implementation-support assets, not general product documentation.

---

## 5. `background.png`

### File Path

```text
/assets/skills/code-keys-workshop/background.png
```

### Purpose

The background establishes the Code Keys Workshop environment, mood, color palette, gameplay zones, and readability expectations.

### Visual Direction

Code Keys Workshop background should feel like:

```text
a cozy magical coding workshop
a friendly beginner maker lab
a keyboard-to-code bridge
a safe command practice space
a playful STEM workbench
```

### Required Background Qualities

The background should include:

```text
magical coding workshop environment
central glowing workbench
soft monitor shapes
friendly circuit-board patterns
simple code-block silhouettes
gentle cable trails
small invention tools
subtle friendly robot-helper dock or silhouette
open center gameplay field
slightly darker/smoother center area for readability
calm bottom zone for Keyboard Coach overlay
soft lab shelves or monitor glow near the top for Shared Game Shell top bar
```

### Background Should Avoid

```text
coins
gems
cash
wallet/store/shop signs
loot chest
public leaderboard
ranking
chat bubbles
combat UI
weapons
enemies
scary robots
surveillance/hacker imagery
harsh red warning visuals
baked-in UI
title text
readable labels
readable code
actual keyboard panel baked into the image
```

### Gameplay Zones

Recommended layout zones:

```text
Top 15–20%:
soft lab shelves, monitor glow, and room for Shared Game Shell top bar

Middle 55–60%:
main coding workbench, command tiles, symbol targets, sequence progress, machine feedback

Bottom 20–25%:
calm input zone and integrated Keyboard Coach overlay area
```

### Codex Usage

Codex should use the background as an environmental reference only.

Codex should render command tiles, symbol tokens, sequence connectors, instruction panels, Keyboard Coach, pause modal, assist panel, and summary UI dynamically.

---

## 6. `sprite-sheet.png`

### File Path

```text
/assets/skills/code-keys-workshop/sprite-sheet.png
```

### Purpose

The sprite sheet provides isolated Code Keys Workshop-specific gameplay assets on a transparent background.

It should support:

* command/code tile states
* symbol/key target token states
* logic/sequence connector pieces
* workshop/machine assets
* feedback effects
* game-specific coding/maker icons
* optional helper/robot marker assets

### Asset Groups

#### Command / Code Tile States

```text
default command tile
active command tile
completed command tile
soft retry command tile
locked/upcoming command tile
sequence-complete tile
```

These should be generic containers for dynamic command text.

Do not bake readable words or code into the assets.

#### Symbol / Key Target Tokens

```text
blank symbol token
active symbol token
completed symbol token
retry symbol token
sequence symbol token
modifier-key token
```

These support dynamic key labels, symbols, or command characters.

Important:

```text
Keyboard Coach renders the actual bottom keyboard.
Code Keys Workshop may render symbol/key target tokens on the workbench.
Do not create a second full keyboard sprite.
```

#### Logic / Sequence Pieces

```text
straight sequence connector
curved sequence connector
branch connector
loop arrow cue
step-progress dot
flow path segment
soft circuit trace
```

These support command order, logic flow, and step-by-step coding sequences.

#### Workshop / Machine Assets

```text
small glowing workbench pad
friendly machine port
robot-helper dock marker
power node
circuit node
tiny gear
small cable connector
energy orb
```

These reinforce the maker-lab theme without implying combat, hacking, or loot.

#### Feedback Effects

```text
correct command sparkle
sequence complete burst
soft retry shimmer
machine activation glow
circuit unlock glow
tiny success ring
calm focus pulse
gentle code-tile snap effect
```

#### Game-Specific Icons / Optional Helper Assets

```text
code block icon
brackets icon
terminal-card icon with no readable text
logic path icon
gear icon
robot helper icon
circuit icon
command tile icon
sequence icon
optional tiny friendly robot helper marker
```

### Sprite Sheet Constraints

```text
transparent background
no labels
no title text
no logos
no full UI panels
no shell top bar
no Keyboard Coach keyboard panel
no assist panel
no round summary panel
no baked-in readable letters
no baked-in readable words
no readable code
no exact command text
no coins/gems/cash
no wallet/store/shop
no loot chest
no public leaderboard/ranking
no chat
no combat items
no weapons
no enemies
no scary robots
no surveillance or hacker imagery
no harsh failure visuals
no harsh red warning visuals
```

### Codex Usage

Codex may use the sprite sheet as a visual reference for:

```text
CodeKeysCommandTile
CodeKeysSymbolToken
CodeKeysSequenceConnector
CodeKeysMachineNode
CodeKeysFeedbackEffect
CodeKeysIcon
CodeKeysRobotHelper
```

Codex should not slice or depend on the exact sheet unless the project implements a formal sprite atlas.

---

## 7. `ui-state-sheet.png`

### File Path

```text
/assets/skills/code-keys-workshop/ui-state-sheet.png
```

### Purpose

The UI state sheet shows Code Keys Workshop screen states for Codex planning and implementation support.

It explains how command gameplay, shared systems, feedback, assist controls, pause, summary, and save behavior should appear together.

### Expected Panels

```text
Start / Ready State
Active Challenge State
Correct Command / Key State
Retry / Incorrect Key State
Machine Activated State
Sequence Complete State
Pause State
Assist Settings State
Round Summary / Save State
```

### Core UI Rule

Code Keys Workshop should use shared systems and should not duplicate them.

Shared ownership:

```text
Shared Game Shell owns:
top bar
Back to Gaming
grade context display
XP / accuracy / streak placement
sound control
assist access
pause access
pause modal
summary placement

Keyboard Coach owns:
bottom keyboard overlay
active key highlight
home-row guidance
finger/path guidance
Keyboard Coach modes
Keyboard Coach reduced-motion behavior

Accessibility / Assist Controls owns:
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

XP / Round Summary System owns:
Round Complete summary
XP Earned
Sequences Completed
Commands Typed
Accuracy
Best Streak
Correct / Attempts
Level Progress
Game-Specific Stats
Play Again
Return to Gaming
Save Status

Supabase Progress Layer owns:
progress persistence
save status
sync-later fail-soft behavior

Code Keys Workshop owns:
command tiles
active challenge
typed input
symbol/key target tokens
sequence progress
machine activation
challenge-specific feedback
game-specific stats
```

### Important UI Constraints

```text
no duplicate keyboards
no separate right-side Keyboard Coach panel
no full baked-in keyboard panel inside the workbench
no duplicate top bars
no duplicate pause modals
no duplicate assist panels
no duplicate round summaries
no coins/gems/cash
no wallet/store/shop
no loot chest
no public leaderboard/ranking
no chat
no combat UI
no weapons/enemies
no scary robots
no hacker/surveillance imagery
no harsh red failure UI
no system-error style failure screen
no shame-based feedback
no readable code baked into the background
```

### Codex Usage

Codex should use the UI state sheet to understand how Code Keys Workshop should look and behave across gameplay states while relying on shared components wherever possible.

---

## 8. `interaction-state-diagram.png`

### File Path

```text
/assets/skills/code-keys-workshop/interaction-state-diagram.png
```

### Purpose

The interaction-state diagram defines the gameplay lifecycle and state machine for Code Keys Workshop.

It explains:

* route entry/setup
* start workshop/round setup
* challenge/command generation
* active challenge/Keyboard Coach flow
* student input validation
* correct command/key branch
* retry/incorrect key branch
* hint/extra help flow
* machine activated flow
* sequence complete flow
* pause/resume
* assist settings changes
* end round/save
* Supabase fail-soft behavior
* cleanup/route exit
* guardrails

### Key Flow Summary

#### Route Entry / Setup

```text
Enter Code Keys Workshop Route
→ Load Shared Game Shell
→ Load User / Student Profile
→ Load Saved Game Progress
→ Resolve Grade / Assignment Context
→ Load Assist Settings
→ Load Keyboard Coach Settings
→ Load Code Keys Challenge Dataset
→ Apply Grade-Based Defaults
→ Ready State
```

#### Start Workshop / Round Setup

```text
Ready State
→ Student selects Start Workshop
→ Initialize Round / Challenge Goal
→ Reset Current Round Stats
→ Choose Grade-Based Challenge
→ Build Command Pattern / Sequence
→ Set Current Step Index = 0
→ Determine Current Target Key / Symbol / Command
→ Send Current Target Key to Keyboard Coach
→ Render Active Command Tile
→ Begin Workshop Gameplay Loop
```

#### Challenge / Command Generation

```text
Choose Grade-Based Challenge
→ Select Challenge Type
→ Build Command Tiles
→ Assign Target Keys / Symbols
→ Assign Machine Goal
→ Assign Optional Hint / Simplified Command
→ Apply Assist Modifiers
→ Render Workshop Challenge
```

Challenge types:

```text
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

#### Active Challenge / Keyboard Coach Flow

```text
Challenge Rendered
→ Determine Current Command Step
→ Highlight Active Command Tile
→ Display Current Key / Symbol Target Token
→ Display Typed Progress
→ Display Sequence Progress
→ Display Instruction
→ Send Current Target Key to Keyboard Coach
→ Await Student Input
```

Important:

```text
Code Keys Workshop validates input.
Keyboard Coach only renders guidance.
The workbench shows command targets.
The bottom keyboard is the only Keyboard Coach.
```

#### Student Input / Validation

```text
Student Presses Key or Types Command
→ Normalize Input
→ Update Typed Input Buffer
→ total_attempts + 1 where appropriate
→ Compare Input to Current Target Key / Symbol / Command
→ Correct?
```

#### Correct Command / Key Branch

```text
Correct Input
→ Mark Current Command Step Complete
→ commands_typed + 1 when command-based
→ symbols_practiced + 1 when symbol-based
→ total_correct + 1
→ current_streak + 1
→ best_streak = max(best_streak, current_streak)
→ Show Lime Success Glow
→ Light Circuit Connector / Sequence Step
→ Award Small XP / Progress Credit
→ Advance Current Step Index
→ Machine Activation Ready?
```

#### Retry / Incorrect Key Branch

```text
Incorrect Input
→ Show Gentle Retry Feedback
→ Keep Same Active Command Tile
→ Keep Same Current Step Index
→ Keyboard Coach Keeps Same Target Key
→ Typed Progress Does Not Advance
→ No XP Deduction
→ Increment Attempt Count for Hint Logic
→ Allow Retry
```

Friendly message:

```text
Almost — try the highlighted key.
```

#### Hint / Extra Help Flow

```text
Repeated Retry Attempt
→ Hint Available?
→ Show Gentle Hint Card
→ Extra Hints Enabled?
→ Show Simplified Cue / Highlight Target
→ Keep Same Target
→ Allow Retry
```

Important:

```text
Hints are private support.
Hints do not reduce XP.
Do not label hint use publicly.
```

#### Machine Activated Flow

```text
Machine Activation Ready
→ machines_activated + 1
→ Friendly Machine Port Glows Teal/Lime
→ Show “Machine activated!”
→ Mark Command Tile Complete
→ Show Small Progress Card
→ Award Machine Activation XP / Progress Credit
→ More Sequence Remaining?
```

Important:

```text
Machine activation is learning progress, not combat or loot.
No combat machines, weapons, enemies, treasure, coins, gems, or shop rewards.
```

#### Sequence Complete Flow

```text
Sequence Complete
→ sequences_completed + 1
→ Award Sequence XP
→ Update Accuracy
→ Update Average Response Time
→ Add Practiced Commands / Symbols
→ Sequence Complete Animation
→ More Round Time / Challenge Goal Remaining?
```

#### End Round / Save

```text
End Round
→ Stop Challenge Progression
→ Freeze Current Workshop State
→ Calculate XP Earned
→ Calculate Accuracy
→ Calculate Best Streak
→ Build Code Keys Workshop game_specific_stats
→ Build SkillGameRoundResult
→ Show XP / Round Summary System
→ Attempt Supabase Save
```

#### Supabase Fail-Soft Save

```text
SkillGameRoundResult Built
→ Supabase Progress Layer Saves Round Result
→ Save Success?

If yes:
→ status = saved
→ Shared Summary Shows “Progress saved.”

If no:
→ status = sync_later / error_soft
→ Preserve Round Summary
→ Show “Progress will sync when available.”
→ Keep Play Again Available
→ Keep Return to Gaming Available
→ Do Not Show Raw Backend Error
```

### Codex Usage

Codex should use the interaction-state diagram as the primary visual state-machine reference for Code Keys Workshop gameplay logic.

---

## 9. Code Keys Workshop Data / Stats Expectations

Code Keys Workshop should track round stats that can be passed into the shared XP / Round Summary System and Supabase Progress Layer.

Recommended round stats:

```ts
type CodeKeysWorkshopRoundStats = {
  sequences_completed: number;
  commands_typed: number;
  symbols_practiced: number;
  machines_activated: number;
  hints_used?: number;
  average_response_time?: number;
  total_correct: number;
  total_attempts: number;
  best_streak: number;
  current_streak: number;
  keyboard_coach_mode?: "full" | "compact" | "minimal" | "hidden";
  assist_settings_used?: boolean;
  grade_level?: string;
};
```

Recommended round result shape:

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

## 10. Shared System Integration

### Shared Game Shell

Code Keys Workshop should use Shared Game Shell for:

```text
route wrapper
top bar
Back to Gaming
grade context
XP display
accuracy display
streak display
sound control
assist access
pause control
summary placement
save-status placement if provided by shell
```

Do not create a separate top bar inside Code Keys Workshop if the shared shell already provides it.

### Keyboard Coach

Code Keys Workshop should use Keyboard Coach for:

```text
current target key
current symbol target if supported
home-row guidance
finger/path hint
full / compact / minimal / hidden modes
reduced motion behavior
high contrast behavior
bottom overlay placement
```

Important:

```text
Code Keys Workshop validates input.
Keyboard Coach only renders guidance.
```

Do not create a second right-side keyboard panel.

Do not bake a full keyboard panel into the coding workbench.

### Accessibility / Assist Controls

Code Keys Workshop should consume:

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
simplifiedCommands
extraHints
```

Setting effects:

```text
Slower Mode → longer response window or slower sequence pacing
Larger Command Tiles → larger command cards and symbol/key tokens
Larger Letters → larger command text and typed progress
Reduced Motion → static circuit glow, no pulsing tiles, fewer particles
High Contrast → stronger tile borders and clearer target tokens
Reduced Simultaneous Targets → one active command target at a time
Simplified Commands → shorter pattern or simpler prompt
Extra Hints → earlier/more visible hint card
Keyboard Coach Mode → shared Keyboard Coach display mode
Show Home Row → shared Keyboard Coach home-row guidance
Show Finger Guidance → shared Keyboard Coach finger guidance
Show Path Hint → shared Keyboard Coach path hint
```

Assist use should never reduce XP.

### XP / Round Summary System

Code Keys Workshop should use the shared XP / Round Summary System for:

```text
Round Complete
XP Earned
Sequences Completed
Commands Typed
Accuracy
Best Streak
Correct / Attempts
Level Progress
Game-Specific Stats
Play Again
Return to Gaming
Save Status
```

Game-specific summary stats may include:

```text
Sequences Completed
Commands Typed
Symbols Practiced
Machines Activated
Hints Used
Average Response Time
Keyboard Coach Mode
Assist Used
```

### Supabase Progress Layer

Code Keys Workshop should use Supabase Progress Layer for:

```text
loading saved game progress
saving round result
merging XP/progress
saving game_specific_stats
returning save status
sync-later fail-soft behavior
```

Student-facing save messages:

```text
Progress saved.
Progress will sync when available.
```

Avoid:

```text
Save failed.
Database error.
Progress lost.
```

---

## 11. Accessibility Rules

Code Keys Workshop should support or safely stub:

```text
reduced motion
high contrast
larger letters
larger command tiles
larger key/symbol targets
slower mode
reduced simultaneous targets
simplified commands
extra hints
Keyboard Coach modes
show home row
show finger guidance
show path hint
sound on/off
touch-friendly controls
keyboard input
screen-reader-safe status labels where practical
```

Reduced motion should:

```text
disable or simplify pulsing command tiles
disable animated circuit shimmer
disable particle bursts
disable machine activation bursts
disable rapid sparkle effects
use static active markers
use shorter fades
```

High contrast should:

```text
increase command tile borders
increase key/symbol token readability
increase typed progress readability
increase Keyboard Coach readability through shared system
reduce decorative glow where it hurts clarity
avoid relying on color alone
```

---

## 12. Feedback Language Rules

Use supportive copy:

```text
Nice work!
Almost — try the highlighted key.
Keep going — try that command again.
Machine activated!
Sequence complete!
Great job!
You built the sequence.
Ready to build with code?
Ready for another challenge?
Progress saved.
Progress will sync when available.
```

Avoid harsh/system-error copy:

```text
Wrong
Failed
Bad typing
Too slow
Game Over
You Lost
System error
Critical error
Save failed
Progress lost
Database error
```

---

## 13. Visual Consistency Rules

Code Keys Workshop UI and gameplay should use:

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
coins/gems/cash
wallet/store/shop visuals
loot chest
public leaderboard/ranking
chat/social visuals
combat UI
weapons/enemies
scary robots
surveillance/hacker imagery
harsh red failure states
system-error style screens
duplicate shared UI
full baked-in keyboard panel inside the workbench
readable code baked into the background
```

---

## 14. Guardrails

Do not add:

```text
duplicate Keyboard Coach
duplicate top bar
duplicate assist panel
duplicate round summary
full baked-in keyboard panel inside the workbench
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
scary robots
hacker/surveillance imagery
harsh red failure UI
system-error style failure screen
XP deduction for mistakes
shame-based feedback
raw backend errors shown to students
```

---

## 15. Active Asset Summary

Current active Code Keys Workshop asset package:

```text
/assets/skills/code-keys-workshop/background.png
/assets/skills/code-keys-workshop/sprite-sheet.png
/assets/skills/code-keys-workshop/ui-state-sheet.png
/assets/skills/code-keys-workshop/interaction-state-diagram.png
/assets/skills/code-keys-workshop/asset-manifest.md
```

Recommended next Code Keys Workshop files:

```text
/assets/skills/code-keys-workshop/animation-notes.md
/assets/skills/code-keys-workshop/sound-notes.md
/assets/skills/code-keys-workshop/reference/README.md
```

---

## 16. `/reference/`

### Folder Path

```text
/assets/skills/code-keys-workshop/reference/
```

### Purpose

Stores supporting visual references, earlier drafts, alternate designs, screenshots, and future Code Keys Workshop layout experiments.

This folder is for **reference material only**.

Assets in this folder should not automatically be treated as active implementation assets.

### Suggested Contents

```text
background-draft.png
sprite-sheet-draft.png
ui-state-sheet-draft.png
interaction-state-diagram-draft.png
command-tile-reference.png
symbol-token-reference.png
sequence-connector-reference.png
machine-activation-reference.png
sequence-complete-reference.png
retry-feedback-reference.png
keyboard-coach-integration-reference.png
assist-settings-reference.png
round-summary-reference.png
```

### Important

Reference assets should support future iteration without overriding:

```text
/assets/skills/code-keys-workshop/background.png
/assets/skills/code-keys-workshop/sprite-sheet.png
/assets/skills/code-keys-workshop/ui-state-sheet.png
/assets/skills/code-keys-workshop/interaction-state-diagram.png
/docs/skills-games/markdown-spec/code-keys-workshop-markdown-spec.md
/docs/skills-games/refinement-prompts/code-keys-workshop-refinement-prompt.md
```

---

## 17. Promotion Rule

If a reference asset becomes the chosen active asset, copy or rename it into the parent folder.

Example:

From:

```text
/assets/skills/code-keys-workshop/reference/ui-state-sheet-draft.png
```

Promote to:

```text
/assets/skills/code-keys-workshop/ui-state-sheet.png
```

Then update this manifest to reflect the active asset.

---

## 18. Final Implementation Note

The Code Keys Workshop asset package is designed to help Codex refine the existing Skills module with a clear, child-safe, accessible, and reusable beginner-coding keyboard game.

The final Code Keys Workshop implementation should:

```text
use Shared Game Shell
use Keyboard Coach
use Accessibility / Assist Controls
use XP / Round Summary System
use Supabase Progress Layer
render command tiles dynamically
render symbol/key target tokens dynamically
validate typed input inside Code Keys Workshop
show gentle retry feedback
treat machine activation as learning progress, not combat or loot
treat sequence completion as skill growth
avoid XP deduction for mistakes
support reduced motion
support high contrast
support larger letters
support larger command tiles
support slower mode
support reduced simultaneous targets
support simplified commands
support extra hints
save progress fail-soft
avoid duplicate shared UI
avoid coins/gems/cash
avoid loot/store/shop language
avoid leaderboards/chat/ranking
avoid combat/scary/hacker failure screens
avoid shame-based feedback
```


