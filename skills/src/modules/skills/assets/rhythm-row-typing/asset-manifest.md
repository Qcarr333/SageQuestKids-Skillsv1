````markdown
# Rhythm Row Typing Asset Manifest

**Game:** Rhythm Row Typing  
**Module:** Sage Quest Kids – Skills  
**Asset Folder:** `/assets/skills/rhythm-row-typing/`  
**Purpose:** Define the Rhythm Row Typing visual/reference assets used to guide Codex planning, implementation, gameplay refinement, UI behavior, animation, sound, shared-system integration, accessibility, and guardrails.

---

## 1. Asset Strategy

Rhythm Row Typing is a **K–5 educational keyboarding and rhythm typing game**.

Students practice typing letters, home-row patterns, key sequences, short words, and short prompts in time with gentle beat cues inside a magical rhythm studio.

The assets in this folder support:

- Rhythm Row Typing environment design
- rhythm lane and beat-target visuals
- key prompt token visuals
- timing feedback visuals
- pattern-completion visuals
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
7. Rhythm Row Typing written specs/prompts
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

Expected Rhythm Row Typing asset folder:

```text
/assets/skills/rhythm-row-typing/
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
/assets/skills/rhythm-row-typing/reference/README.md
/assets/skills/rhythm-row-typing/reference/background-draft.png
/assets/skills/rhythm-row-typing/reference/sprite-sheet-draft.png
/assets/skills/rhythm-row-typing/reference/ui-state-sheet-draft.png
/assets/skills/rhythm-row-typing/reference/interaction-state-diagram-draft.png
/assets/skills/rhythm-row-typing/reference/beat-target-reference.png
/assets/skills/rhythm-row-typing/reference/rhythm-lane-reference.png
/assets/skills/rhythm-row-typing/reference/key-prompt-token-reference.png
/assets/skills/rhythm-row-typing/reference/timing-feedback-reference.png
/assets/skills/rhythm-row-typing/reference/pattern-complete-reference.png
/assets/skills/rhythm-row-typing/reference/keyboard-coach-integration-reference.png
```

---

## 3. Asset Inventory

| Asset                           | Status      | Purpose                                                                                                                                                |
| ------------------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `background.png`                | Required    | Magical rhythm studio / rhythm typing environment background                                                                                           |
| `sprite-sheet.png`              | Required    | Transparent gameplay asset sheet for beat targets, rhythm lanes, key prompt tokens, timing effects, sequence progress, rhythm icons, and helper assets |
| `ui-state-sheet.png`            | Required    | Visual reference for Rhythm Row Typing screen states                                                                                                   |
| `interaction-state-diagram.png` | Required    | Gameplay lifecycle/state-machine diagram                                                                                                               |
| `asset-manifest.md`             | Required    | Explains asset purpose, usage, folder rules, and constraints                                                                                           |
| `animation-notes.md`            | Required    | Defines beat target motion, timing feedback, pattern completion, reduced-motion behavior, and state transitions                                        |
| `sound-notes.md`                | Required    | Defines Rhythm Row Typing sound hooks, safe audio style, and mute behavior                                                                             |
| `/reference/README.md`          | Recommended | Explains drafts, alternate designs, and supporting references                                                                                          |

---

## 4. Related Documentation

The following files should stay in `/docs/skills-games/` and should not be moved into `/assets`.

```text
/docs/skills-games/initial-build-prompts/Rhythm-Row-Typing.md
/docs/skills-games/markdown-spec/rhythm-row-typing-markdown-spec.md
/docs/skills-games/markdown-spec/rhythm-row-typing-visual-markdown-spec.png
/docs/skills-games/refinement-prompts/rhythm-row-typing-refinement-prompt.md
/docs/skills-games/visual-one-pagers/rhythm-row-typing-one-pager.md
/docs/skills-games/visual-one-pagers/rhythm-row-typing-visual-one-pager.png
```

Related shared-system documentation:

```text
/docs/skills-games/shared-systems/shared-game-shell-spec.md
/docs/skills-games/shared-systems/keyboard-coach-spec.md
/docs/skills-games/shared-systems/accessibility-assist-controls-spec.md
/docs/skills-games/shared-systems/xp-round-summary-system-spec.md
/docs/skills-games/shared-systems/supabase-progress-layer-spec.md
```

The `/assets/skills/rhythm-row-typing/` folder should contain implementation-support assets, not general product documentation.

---

## 5. `background.png`

### File Path

```text
/assets/skills/rhythm-row-typing/background.png
```

### Purpose

The background establishes the Rhythm Row Typing environment, mood, color palette, gameplay zones, and readability expectations.

### Visual Direction

Rhythm Row Typing background should feel like:

```text
a magical rhythm-and-keyboarding practice studio
a friendly music classroom
a calm beat-lane practice space
a private typing rhythm studio
a supportive timing and fluency environment
```

### Required Background Qualities

The background should include:

```text
magical rhythm studio environment
soft rhythm lanes
glowing beat pads
gentle sound-wave arcs
floating musical note particles
home-row-inspired floor lights
subtle classroom/studio details
open center gameplay field
slightly darker/smoother center area for readability
calm bottom zone for Keyboard Coach overlay
soft studio lights or musical glow near the top for Shared Game Shell top bar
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
scary stage lighting
harsh red warning visuals
baked-in UI
title text
readable labels
readable song lyrics
actual keyboard panel baked into the image
concert crowd
public performance pressure
```

### Gameplay Zones

Recommended layout zones:

```text
Top 15–20%:
soft studio lights, musical glow, and room for Shared Game Shell top bar

Middle 55–60%:
main rhythm lane area, beat targets, key prompt tokens, timing rings, pattern progress

Bottom 20–25%:
calm input zone and integrated Keyboard Coach overlay area
```

### Codex Usage

Codex should use the background as an environmental reference only.

Codex should render rhythm lanes, beat targets, key prompt tokens, timing rings, instruction panels, Keyboard Coach, pause modal, assist panel, and summary UI dynamically.

---

## 6. `sprite-sheet.png`

### File Path

```text
/assets/skills/rhythm-row-typing/sprite-sheet.png
```

### Purpose

The sprite sheet provides isolated Rhythm Row Typing-specific gameplay assets on a transparent background.

It should support:

* beat target states
* rhythm lane pieces
* key prompt / pattern token states
* timing feedback effects
* sequence / combo progress pieces
* game-specific music/rhythm icons
* optional helper marker assets

### Asset Groups

#### Beat Target States

```text
default beat target
active beat target
perfect timing target
good timing target
soft retry / missed timing target
upcoming beat target
sequence-complete beat target
```

These should be generic beat target containers for dynamic key/pattern labels.

Do not bake readable letters or words into the assets.

#### Rhythm Lane Pieces

```text
straight rhythm lane segment
curved rhythm lane segment
dotted timing guide line
beat-grid marker
measure divider
lane glow strip
home-row lane marker
soft waveform lane accent
```

These support rhythm flow, beat alignment, and key-sequence timing.

#### Key Prompt / Pattern Tokens

```text
blank key prompt token
active key prompt token
completed key prompt token
retry key prompt token
sequence key token
home-row key token
hold-key token
double-tap token
```

These support dynamic key labels, letters, or short prompt characters.

Important:

```text
Keyboard Coach renders the actual bottom keyboard.
Rhythm Row Typing may render key prompt tokens in the rhythm area.
Do not create a second full keyboard sprite.
```

#### Timing Feedback Effects

```text
perfect timing sparkle
good timing glow
early timing soft cue
late timing soft cue
missed beat gentle shimmer
keep going pulse
timing ring
beat ripple
```

These should feel supportive, musical, and non-punitive.

#### Sequence / Combo Progress Pieces

```text
sequence progress dot
completed sequence dot
upcoming sequence dot
pattern connector
measure-complete marker
rhythm phrase complete badge
streak pulse ring
soft progress trail
```

These should show learning progress and rhythm flow without casino, jackpot, currency, or public ranking styling.

#### Game-Specific Icons / Optional Helper Assets

```text
music note icon
metronome icon
sound wave icon
beat pad icon
rhythm lane icon
home-row rhythm icon
timing ring icon
sequence icon
streak icon
accuracy icon
practice star
optional tiny friendly music-note helper
optional beat firefly
optional metronome marker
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
no song lyrics
no coins/gems/cash
no wallet/store/shop
no loot chest
no public leaderboard/ranking
no chat
no combat items
no weapons
no enemies
no harsh failure visuals
no harsh red warning visuals
no concert crowd
no public performance pressure
```

### Codex Usage

Codex may use the sprite sheet as a visual reference for:

```text
RhythmBeatTarget
RhythmLaneSegment
RhythmKeyPromptToken
RhythmTimingFeedback
RhythmSequenceProgress
RhythmIcon
RhythmHelperMarker
```

Codex should not slice or depend on the exact sheet unless the project implements a formal sprite atlas.

---

## 7. `ui-state-sheet.png`

### File Path

```text
/assets/skills/rhythm-row-typing/ui-state-sheet.png
```

### Purpose

The UI state sheet shows Rhythm Row Typing screen states for Codex planning and implementation support.

It explains how rhythm gameplay, shared systems, feedback, assist controls, pause, summary, and save behavior should appear together.

### Expected Panels

```text
Start / Ready State
Active Rhythm Typing State
Perfect / Good Timing State
Early / Late Timing State
Missed Beat / Retry State
Pattern / Phrase Complete State
Pause State
Assist Settings State
Round Summary / Save State
```

### Core UI Rule

Rhythm Row Typing should use shared systems and should not duplicate them.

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
Slower Beat
Larger Beat Targets
Larger Letters
Reduced Motion
High Contrast
Sound
Reduced Simultaneous Targets
Simplified Patterns
Extra Timing Hints
Practice Without Timer
Keyboard Coach settings access

XP / Round Summary System owns:
Round Complete summary
XP Earned
Patterns Completed
Keys Practiced
Accuracy
Timing Accuracy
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

Rhythm Row Typing owns:
rhythm lanes
beat targets
active key prompt token
timing windows
timing validation
pattern progress
Perfect / Good / Early / Late / Missed feedback
game-specific stats
```

### Important UI Constraints

```text
no duplicate keyboards
no separate right-side Keyboard Coach panel
no full baked-in keyboard panel inside the rhythm studio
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
no scary stage lighting
no harsh red failure UI
no Game Over screen
no shame-based feedback
no readable song lyrics baked into the background
no concert crowd
no public performance pressure
```

### Codex Usage

Codex should use the UI state sheet to understand how Rhythm Row Typing should look and behave across gameplay states while relying on shared components wherever possible.

---

## 8. `interaction-state-diagram.png`

### File Path

```text
/assets/skills/rhythm-row-typing/interaction-state-diagram.png
```

### Purpose

The interaction-state diagram defines the gameplay lifecycle and state machine for Rhythm Row Typing.

It explains:

* route entry/setup
* start rhythm round/round setup
* pattern/beat generation
* active beat/Keyboard Coach flow
* student input/timing validation
* Perfect/Good timing branch
* Early/Late timing branch
* Missed/Retry branch
* pattern/phrase complete flow
* pause/resume
* assist settings changes
* end round/save
* Supabase fail-soft behavior
* cleanup/route exit
* guardrails

### Key Flow Summary

#### Route Entry / Setup

```text
Enter Rhythm Row Typing Route
→ Load Shared Game Shell
→ Load User / Student Profile
→ Load Saved Game Progress
→ Resolve Grade / Assignment Context
→ Load Assist Settings
→ Load Keyboard Coach Settings
→ Load Rhythm Pattern Dataset
→ Apply Grade-Based Defaults
→ Ready State
```

#### Start Rhythm Round / Round Setup

```text
Ready State
→ Student selects Start Rhythm Round
→ Initialize Round / Pattern Goal
→ Reset Current Round Stats
→ Choose Grade-Based Rhythm Pattern
→ Build Beat Sequence
→ Set Current Beat Index = 0
→ Determine Current Target Key / Pattern Token
→ Send Current Target Key to Keyboard Coach
→ Render Rhythm Lanes / Beat Targets
→ Begin Rhythm Gameplay Loop
```

#### Pattern / Beat Generation

```text
Choose Grade-Based Rhythm Pattern
→ Select Pattern Type
→ Build Key Pattern
→ Build Beat Timing Windows
→ Assign Beat Targets
→ Assign Lane Positions
→ Assign Current Key Prompt Tokens
→ Apply Assist Modifiers
→ Render Rhythm Pattern
```

Pattern types:

```text
single_key_beat
home_row_pattern
alternating_hands_pattern
short_key_sequence
letter_pattern
word_rhythm_pattern
phrase_rhythm_pattern
number_row_rhythm
timing_practice_pattern
```

#### Active Beat / Keyboard Coach Flow

```text
Pattern Rendered
→ Determine Current Beat Target
→ Highlight Active Rhythm Lane
→ Display Current Key Prompt Token
→ Display Timing Ring / Target Zone
→ Display Pattern Progress
→ Display Instruction
→ Send Current Target Key to Keyboard Coach
→ Await Student Input During Timing Window
```

Important:

```text
Rhythm Row Typing validates timing and input.
Keyboard Coach only renders guidance.
The rhythm lanes show beat targets.
The bottom keyboard is the only Keyboard Coach.
```

#### Student Input / Timing Validation

```text
Student Presses Key
→ Normalize Key Input
→ Capture Input Timestamp
→ total_attempts + 1
→ Compare Input Key to Current Target Key
→ Correct Key?
→ Compare Input Timestamp to Beat Timing Window
→ Determine Timing Result
```

Timing result types:

```text
perfect
good
early
late
missed
wrong_key
```

#### Perfect / Good Timing Branch

```text
Correct Key + Perfect/Good Timing
→ Mark Beat Target Complete
→ keys_practiced + 1
→ total_correct + 1
→ perfect_beats + 1 or good_beats + 1
→ current_streak + 1
→ best_streak = max(best_streak, current_streak)
→ Update Average Timing Offset
→ Show Lime Perfect Glow or Sky Blue Good Glow
→ Lock Key into Pattern Progress
→ Award Small XP / Progress Credit
→ Advance Current Beat Index
```

#### Early / Late Timing Branch

```text
Correct Key + Outside Ideal Window
→ Determine Early or Late
→ early_presses + 1 or late_presses + 1
→ Update Average Timing Offset
→ Show Soft Lavender / Blue Timing Cue
→ Display Timing Guidance
→ No XP Deduction
→ Apply Grade-Based Rule: Count as Partial / Retry / Continue
→ Continue Pattern
```

Important:

```text
Early/Late is timing guidance, not punishment.
```

#### Missed Beat / Retry Branch

```text
Missed Beat or Wrong Key
→ Show Gentle Retry Feedback
→ missed_beats + 1 when applicable
→ Keep or Reset Current Beat Based on Grade Rules
→ Keyboard Coach Highlights Needed Key
→ Typed Progress Does Not Harshly Reset
→ No XP Deduction
→ Allow Retry / Continue Next Beat
```

#### Pattern / Phrase Complete

```text
Pattern Complete
→ patterns_completed + 1
→ Award Pattern XP
→ Update Accuracy
→ Update Timing Accuracy
→ Update Longest Rhythm Streak
→ Add Practiced Keys / Patterns
→ Pattern Complete Animation
→ More Round Time / Pattern Goal Remaining?
```

#### End Round / Save

```text
End Round
→ Stop Beat Progression
→ Freeze Current Rhythm State
→ Calculate XP Earned
→ Calculate Accuracy
→ Calculate Timing Accuracy
→ Calculate Best Streak
→ Calculate Average Timing Offset
→ Build Rhythm Row Typing game_specific_stats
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

Codex should use the interaction-state diagram as the primary visual state-machine reference for Rhythm Row Typing gameplay logic.

---

## 9. Rhythm Row Typing Data / Stats Expectations

Rhythm Row Typing should track round stats that can be passed into the shared XP / Round Summary System and Supabase Progress Layer.

Recommended round stats:

```ts
type RhythmRowTypingRoundStats = {
  patterns_completed: number;
  keys_practiced: number;
  perfect_beats: number;
  good_beats: number;
  early_presses: number;
  late_presses: number;
  missed_beats: number;
  longest_rhythm_streak: number;
  average_timing_offset?: number;
  timing_accuracy?: number;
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
type RhythmRowTypingRoundResult = {
  game_key: "rhythm_row_typing";
  grade_level?: string;
  xp_earned: number;
  accuracy?: number;
  timing_accuracy?: number;
  total_correct: number;
  total_attempts: number;
  best_streak: number;
  game_specific_stats: RhythmRowTypingRoundStats;
};
```

---

## 10. Shared System Integration

### Shared Game Shell

Rhythm Row Typing should use Shared Game Shell for:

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

Do not create a separate top bar inside Rhythm Row Typing if the shared shell already provides it.

### Keyboard Coach

Rhythm Row Typing should use Keyboard Coach for:

```text
current target key
home-row guidance
finger/path hint
full / compact / minimal / hidden modes
reduced motion behavior
high contrast behavior
bottom overlay placement
```

Important:

```text
Rhythm Row Typing validates timing and input.
Keyboard Coach only renders guidance.
```

Do not create a second right-side keyboard panel.

Do not bake a full keyboard panel into the rhythm studio.

### Accessibility / Assist Controls

Rhythm Row Typing should consume:

```text
soundEnabled
reducedMotion
highContrast
largerLetters
largerTargets
largerBeatTargets
slowerBeat
reducedSimultaneousTargets
keyboardCoachEnabled
keyboardCoachMode
showHomeRow
showFingerGuidance
showPathHint
simplifiedPatterns
extraTimingHints
practiceWithoutTimer
```

Setting effects:

```text
Slower Beat → slower beat interval and wider timing window
Larger Beat Targets → larger timing rings and beat pads
Larger Letters → larger key labels and pattern text
Reduced Motion → static beat rings, no pulsing lanes, fewer particles
High Contrast → stronger beat target borders and clearer key tokens
Reduced Simultaneous Targets → fewer visible upcoming beats
Simplified Patterns → shorter key pattern
Extra Timing Hints → visible beat count / timing cue
Practice Without Timer → no round timer pressure
Keyboard Coach Mode → shared Keyboard Coach display mode
Show Home Row → shared Keyboard Coach home-row guidance
Show Finger Guidance → shared Keyboard Coach finger guidance
Show Path Hint → shared Keyboard Coach path hint
```

Assist use should never reduce XP.

### XP / Round Summary System

Rhythm Row Typing should use the shared XP / Round Summary System for:

```text
Round Complete
XP Earned
Patterns Completed
Keys Practiced
Accuracy
Timing Accuracy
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
Patterns Completed
Keys Practiced
Perfect Beats
Good Beats
Early Presses
Late Presses
Missed Beats
Longest Rhythm Streak
Average Timing Offset
Keyboard Coach Mode
Assist Used
```

### Supabase Progress Layer

Rhythm Row Typing should use Supabase Progress Layer for:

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

Rhythm Row Typing should support or safely stub:

```text
reduced motion
high contrast
larger letters
larger beat targets
larger key/prompt targets
slower beat
reduced simultaneous targets
simplified patterns
extra timing hints
practice without timer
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
disable or simplify pulsing beat targets
disable animated rhythm lane shimmer
disable particle bursts
disable moving waveform trails
disable rapid sparkle effects
use static active markers
use shorter fades
```

High contrast should:

```text
increase beat target borders
increase key prompt token readability
increase timing ring readability
increase Keyboard Coach readability through shared system
reduce decorative glow where it hurts clarity
avoid relying on color alone
```

---

## 12. Feedback Language Rules

Use supportive copy:

```text
Perfect!
Nice timing!
Great rhythm!
A little early — try the next beat.
A little late — keep listening.
Keep going — try the highlighted key.
Pattern complete!
Great job!
You found the rhythm.
Ready to find your typing rhythm?
Ready for another pattern?
Progress saved.
Progress will sync when available.
```

Avoid harsh/system-error copy:

```text
Wrong
Failed
Bad typing
Too slow
Bad rhythm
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

Rhythm Row Typing UI and gameplay should use:

```text
deep navy background
magical rhythm studio environment
twilight blue
sky blue
teal rhythm glow
soft cyan highlights
soft purple retry/assist states
lime perfect timing glow
sky blue good timing glow
warm gold beat accents
gentle lavender music accents
white/slate rounded panels
warm orange sync-later/fail-soft status only
calm rhythm lanes and beat-pad details
clear readable key prompt tokens
clear readable timing rings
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
scary stage lighting
concert crowd
public performance pressure
harsh red failure states
Game Over screens
duplicate shared UI
full baked-in keyboard panel inside the rhythm studio
readable song lyrics baked into the background
```

---

## 14. Guardrails

Do not add:

```text
duplicate Keyboard Coach
duplicate top bar
duplicate assist panel
duplicate round summary
full baked-in keyboard panel inside the rhythm studio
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
concert crowd
public performance pressure
scary stage lighting
harsh red failure UI
Game Over failure screen
XP deduction for mistakes
shame-based feedback
raw backend errors shown to students
readable song lyrics
```

---

## 15. Active Asset Summary

Current active Rhythm Row Typing asset package:

```text
/assets/skills/rhythm-row-typing/background.png
/assets/skills/rhythm-row-typing/sprite-sheet.png
/assets/skills/rhythm-row-typing/ui-state-sheet.png
/assets/skills/rhythm-row-typing/interaction-state-diagram.png
/assets/skills/rhythm-row-typing/asset-manifest.md
```

Recommended next Rhythm Row Typing files:

```text
/assets/skills/rhythm-row-typing/animation-notes.md
/assets/skills/rhythm-row-typing/sound-notes.md
/assets/skills/rhythm-row-typing/reference/README.md
```

---

## 16. `/reference/`

### Folder Path

```text
/assets/skills/rhythm-row-typing/reference/
```

### Purpose

Stores supporting visual references, earlier drafts, alternate designs, screenshots, and future Rhythm Row Typing layout experiments.

This folder is for **reference material only**.

Assets in this folder should not automatically be treated as active implementation assets.

### Suggested Contents

```text
background-draft.png
sprite-sheet-draft.png
ui-state-sheet-draft.png
interaction-state-diagram-draft.png
beat-target-reference.png
rhythm-lane-reference.png
key-prompt-token-reference.png
timing-ring-reference.png
perfect-good-feedback-reference.png
early-late-feedback-reference.png
missed-beat-retry-reference.png
pattern-complete-reference.png
keyboard-coach-integration-reference.png
assist-settings-reference.png
round-summary-reference.png
save-status-reference.png
```

### Important

Reference assets should support future iteration without overriding:

```text
/assets/skills/rhythm-row-typing/background.png
/assets/skills/rhythm-row-typing/sprite-sheet.png
/assets/skills/rhythm-row-typing/ui-state-sheet.png
/assets/skills/rhythm-row-typing/interaction-state-diagram.png
/docs/skills-games/markdown-spec/rhythm-row-typing-markdown-spec.md
/docs/skills-games/refinement-prompts/rhythm-row-typing-refinement-prompt.md
```

---

## 17. Promotion Rule

If a reference asset becomes the chosen active asset, copy or rename it into the parent folder.

Example:

From:

```text
/assets/skills/rhythm-row-typing/reference/ui-state-sheet-draft.png
```

Promote to:

```text
/assets/skills/rhythm-row-typing/ui-state-sheet.png
```

Then update this manifest to reflect the active asset.

---

## 18. Final Implementation Note

The Rhythm Row Typing asset package is designed to help Codex refine the existing Skills module with a clear, child-safe, accessible, and reusable rhythm-keyboarding game.

The final Rhythm Row Typing implementation should:

```text
use Shared Game Shell
use Keyboard Coach
use Accessibility / Assist Controls
use XP / Round Summary System
use Supabase Progress Layer
render rhythm lanes dynamically
render beat targets dynamically
render key prompt tokens dynamically
validate timing and input inside Rhythm Row Typing
show supportive Perfect / Good / Early / Late / Missed feedback
treat Early/Late as timing guidance, not punishment
treat pattern completion as skill growth
avoid XP deduction for mistakes
support reduced motion
support high contrast
support larger letters
support larger beat targets
support slower beat
support reduced simultaneous targets
support simplified patterns
support extra timing hints
support practice without timer
save progress fail-soft
avoid duplicate shared UI
avoid coins/gems/cash
avoid loot/store/shop language
avoid leaderboards/chat/ranking
avoid concert crowd/public performance pressure
avoid scary stage lighting/harsh failure screens
avoid shame-based feedback
```

