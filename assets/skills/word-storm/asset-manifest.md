````markdown
# Word Storm Asset Manifest

**Game:** Word Storm  
**Module:** Sage Quest Kids – Skills  
**Asset Folder:** `/assets/skills/word-storm/`  
**Purpose:** Define the Word Storm visual/reference assets used to guide Codex planning, implementation, gameplay refinement, UI behavior, animation, sound, shared-system integration, and guardrails.

---

## 1. Asset Strategy

Word Storm is a **K–5 educational falling-word typing game**.

Students type words as they drift and fall through a magical word-weather sky. The goal is to complete words before they reach the bottom while receiving supportive feedback, Keyboard Coach guidance, assist controls, XP progress, and fail-soft save behavior.

The assets in this folder are intended to support:

- Word Storm environment design
- falling-word gameplay visuals
- word-container and feedback states
- UI state planning
- interaction/state-machine planning
- animation planning
- sound planning
- Codex implementation/refinement
- future Figma and visual design iteration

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
7. Word Storm written specs/prompts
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

Expected Word Storm asset folder:

```text
/assets/skills/word-storm/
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
/assets/skills/word-storm/reference/README.md
/assets/skills/word-storm/reference/background-draft.png
/assets/skills/word-storm/reference/sprite-sheet-draft.png
/assets/skills/word-storm/reference/ui-state-sheet-draft.png
/assets/skills/word-storm/reference/interaction-state-diagram-draft.png
/assets/skills/word-storm/reference/falling-word-container-reference.png
/assets/skills/word-storm/reference/keyboard-coach-integration-reference.png
/assets/skills/word-storm/reference/retry-feedback-reference.png
/assets/skills/word-storm/reference/word-complete-reference.png
```

---

## 3. Asset Inventory

| Asset                           | Status      | Purpose                                                                                         |
| ------------------------------- | ----------- | ----------------------------------------------------------------------------------------------- |
| `background.png`                | Required    | Word Storm magical word-weather environment background                                          |
| `sprite-sheet.png`              | Required    | Transparent gameplay asset sheet for word containers, wind effects, feedback effects, and icons |
| `ui-state-sheet.png`            | Required    | Visual reference for Word Storm screen states                                                   |
| `interaction-state-diagram.png` | Required    | Gameplay lifecycle/state-machine diagram                                                        |
| `asset-manifest.md`             | Required    | Explains asset purpose, usage, folder rules, and constraints                                    |
| `animation-notes.md`            | Required    | Defines Word Storm movement, feedback, reduced-motion behavior, and state transitions           |
| `sound-notes.md`                | Required    | Defines Word Storm sound hooks, safe audio style, and mute behavior                             |
| `/reference/README.md`          | Recommended | Explains drafts, alternate designs, and supporting references                                   |

---

## 4. Related Documentation

The following files should stay in `/docs/skills-games/` and should not be moved into `/assets`.

```text
/docs/skills-games/initial-build-prompts/Game-13-Word-Storm.md
/docs/skills-games/markdown-spec/word-storm-markdown-spec.md
/docs/skills-games/markdown-spec/word-storm-visual-markdown-spec.png
/docs/skills-games/refinement-prompts/word-storm-refinement-prompt.md
/docs/skills-games/visual-one-pagers/word-storm-one-pager.md
/docs/skills-games/visual-one-pagers/word-storm-visual-one-pager.png
```

Related shared-system documentation:

```text
/docs/skills-games/shared-systems/shared-game-shell-spec.md
/docs/skills-games/shared-systems/keyboard-coach-spec.md
/docs/skills-games/shared-systems/accessibility-assist-controls-spec.md
/docs/skills-games/shared-systems/xp-round-summary-system-spec.md
/docs/skills-games/shared-systems/supabase-progress-layer-spec.md
```

The `/assets/skills/word-storm/` folder should contain implementation-support assets, not general product documentation.

---

## 5. `background.png`

### File Path

```text
/assets/skills/word-storm/background.png
```

### Purpose

The background establishes the Word Storm environment, color palette, atmosphere, and gameplay readability zones.

### Visual Direction

Word Storm background should feel like:

```text
a magical word-weather sky
a playful literacy storm
soft clouds
teal wind ribbons
glowing letter particles
calm fantasy learning landscape
energetic but non-scary K–5 edtech world
```

### Required Background Qualities

The background should include:

```text
magical twilight sky
soft storm clouds
gentle wind ribbons
subtle glowing letter particles
open center gameplay field
slightly darker/smoother middle area for readable falling words
calm bottom zone for typing input and Keyboard Coach overlay
distant learning landscape or soft horizon glow
```

### Background Should Avoid

```text
scary lightning
angry clouds
tornado disaster
horror storm mood
combat visuals
coins/gems/cash
leaderboards
chat bubbles
store/shop signs
baked-in UI
title text
readable gameplay words
```

### Gameplay Zones

Recommended layout zones:

```text
Top 20%:
soft clouds, wind trails, subtle letter particles

Middle 55%:
main falling-word play area, open and readable

Bottom 25%:
calm input zone and Keyboard Coach overlay area
```

### Codex Usage

Codex should use the background as an environmental reference only.

Codex should render gameplay words, top bar, input area, Keyboard Coach, pause modal, assist panel, and summary UI dynamically.

---

## 6. `sprite-sheet.png`

### File Path

```text
/assets/skills/word-storm/sprite-sheet.png
```

### Purpose

The sprite sheet provides isolated Word Storm-specific gameplay assets on a transparent background.

It should support:

* falling word containers
* letter/typing support states
* wind/storm effects
* feedback effects
* game-specific icons
* optional helper character/decorations

### Asset Groups

#### Falling Word Container States

```text
default falling word container
active/current target word container
correct/completed word container
soft retry container
near-bottom warning container
```

These should be generic containers for dynamic word text.

Do not bake readable gameplay words into the asset.

#### Letter / Typing Support Assets

```text
default letter badge
active letter highlight badge
correct typed-letter glow
soft retry highlight
completed letter marker
```

These support dynamic text rendering and typed-letter feedback.

#### Wind / Storm Effect Assets

```text
small wind swirl
medium wind ribbon
curved gust trail
sparkle trail
magical cloud puff
soft storm glow streak
gentle floating letter-particle burst
```

These should feel playful and magical, not dangerous.

#### Feedback Effect Assets

```text
correct sparkle burst
word completion burst
soft retry shimmer
success glow ring
gentle pulse effect
mini celebratory cloud pop
```

#### Game-Specific Icons / Optional Helper Assets

```text
wind icon
storm icon
streak icon
accuracy icon
progress star
optional tiny friendly cloud or wind helper character
```

### Sprite Sheet Constraints

```text
transparent background
no labels
no title text
no logos
no full UI panels
no shell top bar
no keyboard coach panel
no assist panel
no round summary panel
no baked-in readable words
no coins/gems/cash
no wallet/store
no leaderboard/ranking
no chat
no combat items
no harsh failure visuals
no scary storm visuals
```

### Codex Usage

Codex may use the sprite sheet as a visual reference for:

* `WordStormWordContainer`
* `WordStormEffect`
* `WordStormFeedback`
* `WordStormIcon`
* `WordStormHelper`

Codex should not slice or depend on the exact sheet unless the project implements a formal sprite atlas.

---

## 7. `ui-state-sheet.png`

### File Path

```text
/assets/skills/word-storm/ui-state-sheet.png
```

### Purpose

The UI state sheet shows Word Storm screen states for Codex planning and implementation support.

It explains how gameplay, shared systems, feedback, assist controls, pause, summary, and save behavior should appear together.

### Expected Panels

```text
Start / Ready State
Active Gameplay State
Correct Letter / Word Progress State
Retry / Incorrect Key State
Missed Word State
Word Complete State
Pause State
Assist Settings State
Round Summary / Save State
```

### Core UI Rule

Word Storm should use shared systems and should not duplicate them.

Shared ownership:

```text
Shared Game Shell owns:
top bar
Back to Gaming
pause access
assist access
sound control
shell placement
summary placement

Keyboard Coach owns:
bottom keyboard overlay
active key highlight
home-row guidance
finger/path guidance
Keyboard Coach modes

Accessibility / Assist Controls owns:
assist settings panel
slower mode
larger letters
reduced motion
high contrast
reduced simultaneous targets

XP / Round Summary System owns:
round complete summary
XP earned
level progress
accuracy
best streak
game-specific stats
Play Again
Return to Gaming

Supabase Progress Layer owns:
progress persistence
save status
sync-later fail-soft behavior

Word Storm owns:
falling words
active word targeting
typed progress
word completion
missed/retry gameplay feedback
game-specific stats
```

### Important UI Constraints

```text
no duplicate keyboards
no separate right-side Keyboard Coach panel
no duplicate top bars
no duplicate pause modals
no duplicate assist panels
no duplicate round summaries
no coins/gems/cash
no wallet/store
no leaderboard/ranking
no chat
no combat UI
no scary storm failure screen
no harsh red failure UI
no shame-based feedback
```

### Codex Usage

Codex should use the UI state sheet to understand how Word Storm should look and behave across gameplay states while relying on shared components wherever possible.

---

## 8. `interaction-state-diagram.png`

### File Path

```text
/assets/skills/word-storm/interaction-state-diagram.png
```

### Purpose

The interaction-state diagram defines the gameplay lifecycle and state machine for Word Storm.

It explains:

* route entry/setup
* start round
* falling word spawning/movement
* active word targeting
* input validation
* correct key branch
* retry/incorrect key branch
* missed word branch
* word complete flow
* pause/resume
* assist settings changes
* end round/save
* Supabase fail-soft behavior
* cleanup/route exit
* guardrails

### Key Flow Summary

#### Route Entry / Setup

```text
Enter Word Storm Route
→ Load Shared Game Shell
→ Load User / Student Profile
→ Load Saved Game Progress
→ Resolve Grade / Assignment Context
→ Load Assist Settings
→ Load Keyboard Coach Settings
→ Load Word Storm Word Dataset
→ Apply Grade-Based Defaults
→ Ready State
```

#### Start Round

```text
Ready State
→ Student selects Start Round
→ Initialize Round Timer / Word Count Goal
→ Reset Current Round Stats
→ Select First Word
→ Split Word Into Letters
→ Set Current Letter Index = 0
→ Send Current Target Key to Keyboard Coach
→ Spawn First Falling Word Container
→ Begin Word Storm Gameplay Loop
```

#### Falling Word Spawn / Movement

```text
Choose Grade-Based Word
→ Create Falling Word Object
→ Assign Word Container State = default
→ Assign Fall Speed
→ Assign Wind Drift Path
→ Apply Assist Modifiers
→ Render Falling Word
→ Word Falling
```

#### Active Word Targeting

```text
Word Falling
→ Determine Active Target Word
→ Highlight Active Word
→ Display Current Word Prompt
→ Display Typed Progress
→ Send Current Letter to Keyboard Coach
→ Await Student Input
```

#### Input Validation

```text
Student Types Key
→ Normalize Key Input
→ total_attempts + 1
→ Compare Key to Current Target Letter
→ Correct?
```

Important:

```text
Word Storm validates input.
Keyboard Coach only renders guidance.
```

#### Correct Key Branch

```text
Correct Key
→ Mark Letter Correct
→ total_correct + 1
→ current_streak + 1
→ best_streak = max(best_streak, current_streak)
→ Add Letter to Typed Progress
→ Show Lime Success Glow
→ Award Small XP / Progress Credit
→ Advance Current Letter Index
→ More Letters in Word?
```

#### Retry / Incorrect Key Branch

```text
Incorrect Key
→ Show Gentle Retry Feedback
→ Keep Same Active Word
→ Keep Same Current Letter Index
→ Keyboard Coach Keeps Same Target Key
→ No XP Deduction
→ Allow Retry
```

Friendly copy:

```text
Almost — try the highlighted key.
```

#### Missed Word Branch

```text
Active Word Reaches Bottom Zone
→ Gentle Cloud Poof / Wind Swirl
→ missed_words + 1
→ No XP Deduction
→ Show “Keep going — try that word again.”
→ Retry Same Word or Select Next Word
```

#### Word Complete Flow

```text
Word Complete
→ words_completed + 1
→ words_typed + 1
→ Award Word XP
→ Update Accuracy
→ Update Average Response Time
→ Add Word to Practiced Words
→ Optional Pronunciation Hook
→ Word Completion Animation
→ More Round Time / Word Goal Remaining?
```

#### End Round / Save

```text
End Round
→ Stop Word Spawning
→ Freeze Remaining Words
→ Calculate XP Earned
→ Calculate Accuracy
→ Calculate Best Streak
→ Build Word Storm game_specific_stats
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

Codex should use the interaction-state diagram as the primary visual state-machine reference for Word Storm gameplay logic.

---

## 9. Word Storm Data / Stats Expectations

Word Storm should track round stats that can be passed into the shared XP / Round Summary System and Supabase Progress Layer.

Recommended round stats:

```ts
type WordStormRoundStats = {
  words_completed: number;
  words_typed: number;
  missed_words: number;
  longest_word?: string;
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

## 10. Shared System Integration

### Shared Game Shell

Word Storm should use Shared Game Shell for:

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

Do not create a separate top bar inside Word Storm if the shared shell already provides it.

### Keyboard Coach

Word Storm should use Keyboard Coach for:

```text
current target key
word/sequence target if supported
home-row guidance
finger/path hint
full / compact / minimal / hidden modes
reduced motion behavior
high contrast behavior
bottom overlay placement
```

Important:

```text
Word Storm validates input.
Keyboard Coach only renders guidance.
```

Do not create a second right-side keyboard panel.

### Accessibility / Assist Controls

Word Storm should consume:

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
```

Assist use should never reduce XP.

### XP / Round Summary System

Word Storm should use the shared XP / Round Summary System for:

```text
Round Complete
XP Earned
Words Completed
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
Words Typed
Words Completed
Missed Words
Longest Word
Average Response Time
Keyboard Coach Mode
Assist Used
```

### Supabase Progress Layer

Word Storm should use Supabase Progress Layer for:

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

Word Storm should support or safely stub:

```text
reduced motion
high contrast
larger letters
slower mode
reduced simultaneous targets
Keyboard Coach modes
sound on/off
touch-friendly controls
keyboard input
screen-reader-safe status labels where practical
```

Reduced motion should:

```text
disable or simplify word sway
disable particle bursts
disable pulsing word containers
disable animated wind trails where possible
use static highlights
use shorter fades
```

High contrast should:

```text
increase word container borders
increase active word readability
increase keyboard focus/readability
reduce decorative glow where it hurts clarity
avoid relying on color alone
```

---

## 12. Feedback Language Rules

Use supportive copy:

```text
Nice work!
Almost — try the highlighted key.
Keep going — try that word again.
Great job!
You built the word.
Ready to catch the words?
Ready for another round?
Progress saved.
Progress will sync when available.
```

Avoid harsh copy:

```text
Wrong
Failed
Bad typing
Too slow
Game Over
You Lost
Save failed
Progress lost
Database error
```

---

## 13. Visual Consistency Rules

Word Storm UI and gameplay should use:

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
soft shadows
calm cloud and wind details
clear readable word containers
```

Avoid:

```text
scary lightning
angry clouds
tornado disaster
combat UI
harsh red failure states
coins/gems/cash
wallet/store/shop visuals
public leaderboard/ranking
chat/social visuals
duplicate shared UI
```

---

## 14. Guardrails

Do not add:

```text
duplicate Keyboard Coach
duplicate top bar
duplicate assist panel
duplicate round summary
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
```

---

## 15. Active Asset Summary

Current active Word Storm asset package:

```text
/assets/skills/word-storm/background.png
/assets/skills/word-storm/sprite-sheet.png
/assets/skills/word-storm/ui-state-sheet.png
/assets/skills/word-storm/interaction-state-diagram.png
/assets/skills/word-storm/asset-manifest.md
```

Recommended next Word Storm files:

```text
/assets/skills/word-storm/animation-notes.md
/assets/skills/word-storm/sound-notes.md
/assets/skills/word-storm/reference/README.md
```

---

## 16. `/reference/`

### Folder Path

```text
/assets/skills/word-storm/reference/
```

### Purpose

Stores supporting visual references, earlier drafts, alternate designs, screenshots, and future Word Storm layout experiments.

This folder is for **reference material only**.

Assets in this folder should not automatically be treated as active implementation assets.

### Suggested Contents

```text
background-draft.png
sprite-sheet-draft.png
ui-state-sheet-draft.png
interaction-state-diagram-draft.png
falling-word-container-reference.png
word-complete-reference.png
retry-feedback-reference.png
missed-word-reference.png
keyboard-coach-integration-reference.png
assist-settings-reference.png
round-summary-reference.png
```

### Important

Reference assets should support future iteration without overriding:

```text
/assets/skills/word-storm/background.png
/assets/skills/word-storm/sprite-sheet.png
/assets/skills/word-storm/ui-state-sheet.png
/assets/skills/word-storm/interaction-state-diagram.png
/docs/skills-games/markdown-spec/word-storm-markdown-spec.md
/docs/skills-games/refinement-prompts/word-storm-refinement-prompt.md
```

---

## 17. Promotion Rule

If a reference asset becomes the chosen active asset, copy or rename it into the parent folder.

Example:

From:

```text
/assets/skills/word-storm/reference/ui-state-sheet-draft.png
```

Promote to:

```text
/assets/skills/word-storm/ui-state-sheet.png
```

Then update this manifest to reflect the active asset.

---

## 18. Final Implementation Note

The Word Storm asset package is designed to help Codex refine the existing Skills module with a clear, child-safe, accessible, and reusable falling-word typing game.

The final Word Storm implementation should:

```text
use Shared Game Shell
use Keyboard Coach
use Accessibility / Assist Controls
use XP / Round Summary System
use Supabase Progress Layer
render falling word containers dynamically
validate typed input inside Word Storm
show gentle retry feedback
treat missed words as retry moments
avoid XP deduction for mistakes
support reduced motion
support high contrast
support larger letters
support slower mode
support reduced simultaneous targets
save progress fail-soft
avoid duplicate shared UI
avoid coins/gems/cash
avoid leaderboards/chat/ranking
avoid scary storm failure screens
avoid shame-based feedback
```

