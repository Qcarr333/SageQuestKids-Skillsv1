````markdown id="f9y5w2"
# Memory Match Asset Manifest

**Game:** Memory Match  
**Module:** Sage Quest Kids – Skills  
**Asset Folder:** `/assets/skills/memory-match/`  
**Purpose:** Define the Memory Match visual/reference assets used to guide Codex planning, implementation, gameplay refinement, UI behavior, animation, sound, shared-system integration, accessibility, and guardrails.

---

## 1. Asset Strategy

Memory Match is a **K–5 educational memory and matching game**.

Students flip cards, remember positions, find matching pairs, and complete calm matching rounds that build:

- visual memory
- focus
- recall confidence
- pair recognition
- classification
- vocabulary recognition
- number/shape matching
- working memory
- careful observation
- calm persistence

The assets in this folder support:

- Memory Match environment design
- card state visuals
- card-back pattern visuals
- matching-pair content icons
- card flip / reveal effects
- match success feedback
- mismatch retry feedback
- hint / preview feedback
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
3. existing Accessibility / Assist Controls behavior
4. existing XP / Round Summary System behavior
5. existing Supabase Progress Layer behavior
6. Memory Match written specs/prompts
7. asset manifest
8. UI state sheet
9. interaction-state diagram
10. background image
11. sprite sheet
12. animation notes
13. sound notes
14. reference assets

---

## 2. Folder Structure

Expected Memory Match asset folder:

```text
/assets/skills/memory-match/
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

```text id="4m2nkt"
/assets/skills/memory-match/reference/README.md
/assets/skills/memory-match/reference/background-draft.png
/assets/skills/memory-match/reference/sprite-sheet-draft.png
/assets/skills/memory-match/reference/ui-state-sheet-draft.png
/assets/skills/memory-match/reference/interaction-state-diagram-draft.png
/assets/skills/memory-match/reference/card-state-reference.png
/assets/skills/memory-match/reference/card-back-pattern-reference.png
/assets/skills/memory-match/reference/match-success-reference.png
/assets/skills/memory-match/reference/mismatch-retry-reference.png
/assets/skills/memory-match/reference/hint-preview-reference.png
/assets/skills/memory-match/reference/assist-settings-reference.png
/assets/skills/memory-match/reference/round-summary-reference.png
```

---

## 3. Asset Inventory

| Asset                           | Status      | Purpose                                                                                                                                       |
| ------------------------------- | ----------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `background.png`                | Required    | Bright classroom tabletop / memory-play environment background                                                                                |
| `sprite-sheet.png`              | Required    | Transparent gameplay asset sheet for card states, card backs, icons, feedback effects, flip assets, progress icons, and accessibility helpers |
| `ui-state-sheet.png`            | Required    | Visual reference for Memory Match screen states                                                                                               |
| `interaction-state-diagram.png` | Required    | Gameplay lifecycle/state-machine diagram                                                                                                      |
| `asset-manifest.md`             | Required    | Explains asset purpose, usage, folder rules, and constraints                                                                                  |
| `animation-notes.md`            | Required    | Defines card flip, match, mismatch, hint, reduced-motion, and assist animation behavior                                                       |
| `sound-notes.md`                | Required    | Defines safe audio hooks, match/retry/hint sounds, and mute behavior                                                                          |
| `/reference/README.md`          | Recommended | Explains drafts, alternate designs, and supporting references                                                                                 |

---

## 4. Related Documentation

The following files should stay in `/docs/skills-games/` and should not be moved into `/assets`.

```text id="9leebe"
/docs/skills-games/initial-build-prompts/Memory-Match.md
/docs/skills-games/markdown-spec/memory-match-markdown-spec.md
/docs/skills-games/markdown-spec/memory-match-visual-markdown-spec.png
/docs/skills-games/refinement-prompts/memory-match-refinement-prompt.md
/docs/skills-games/visual-one-pagers/memory-match-one-pager.md
/docs/skills-games/visual-one-pagers/memory-match-visual-one-pager.png
```

Related shared-system documentation:

```text id="lczwc7"
/docs/skills-games/shared-systems/shared-game-shell-spec.md
/docs/skills-games/shared-systems/accessibility-assist-controls-spec.md
/docs/skills-games/shared-systems/xp-round-summary-system-spec.md
/docs/skills-games/shared-systems/supabase-progress-layer-spec.md
```

The `/assets/skills/memory-match/` folder should contain implementation-support assets, not general product documentation.

---

## 5. `background.png`

### File Path

```text id="d4ul68"
/assets/skills/memory-match/background.png
```

### Purpose

The background establishes the Memory Match environment, mood, color palette, gameplay zones, and readability expectations.

### Visual Direction

Memory Match should feel like:

```text id="xcycnj"
a bright classroom tabletop memory game
a calm card-matching learning activity
a pastel educational card table
a focused visual memory practice space
a cheerful pair-discovery game
```

### Required Background Qualities

The background should include:

```text id="bmb1zx"
warm cream tabletop
soft paper texture
bright classroom activity-table mood
gentle natural light
subtle pastel card-shape motifs
small school-supply accents near edges
paired decorative shapes
smooth open center gameplay area
soft open top area for Shared Game Shell top bar placement
calm lower zone for optional instruction or progress strip
```

### Background Should Avoid

```text id="fyzxv0"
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
casino card-table styling
poker cards
playing-card suits
gambling imagery
slot machine visuals
jackpot effects
harsh red failure visuals
scary visuals
dark fantasy mood
baked-in UI
title text
readable labels
readable words
fixed gameplay card grid
card faces with baked-in content
characters blocking the main gameplay area
```

### Gameplay Zones

Recommended layout zones:

```text id="yo5o5g"
Top 15–20%:
soft open area for Shared Game Shell top bar

Middle 60%:
main memory-card grid area, selected cards, matched pairs, hint previews, mismatch feedback

Bottom 20–25%:
calm instruction/progress zone, larger card layouts, early-grade support overlays
```

### Codex Usage

Codex should use the background as an environmental reference only.

Codex should render dynamic card grids, card faces, card states, match feedback, hint previews, pause modal, assist panel, summary UI, and save status dynamically.

---

## 6. `sprite-sheet.png`

### File Path

```text id="fqlm8u"
/assets/skills/memory-match/sprite-sheet.png
```

### Purpose

The sprite sheet provides isolated Memory Match-specific gameplay assets on a transparent background.

It should support:

* memory card states
* card-back patterns
* matching-pair content icons
* feedback effect assets
* flip / motion support assets
* progress / game-specific icons
* assist / accessibility helper assets

### Asset Groups

#### Memory Card State Assets

```text id="v6cpn8"
face-down card
selected / flipped card
matched card
not-a-match retry card
hint-highlight card
disabled / already solved card
large beginner card
small advanced card
high-contrast card
```

These should look like rounded educational memory cards with soft paper texture, pastel borders, gentle shadows, and classroom-card styling.

Do not use poker-card, playing-card, casino, or gambling styling.

#### Card Back Pattern Assets

```text id="zj9vqc"
star card back
heart card back
leaf card back
circle card back
shape card back
cloud card back
abstract pair pattern
simple classroom pattern
high-contrast card back
```

These should be decorative educational card backs only.

Avoid readable words, poker suits, playing-card suits, or casino visuals.

#### Matching Pair Content Icons

```text id="kqmqk9"
star icon
heart icon
leaf icon
flower icon
cloud icon
sun icon
moon icon
book icon
pencil icon
apple icon
shape icon
number-card icon
letter-card icon
word-card icon
picture-card icon
sound-card icon
category-card icon
```

These should support educational pair matching without baking in readable labels.

Where possible, letter/number/word-card icons should use abstract educational symbol treatment rather than readable text.

#### Feedback Effect Assets

```text id="9dd6si"
matched pair sparkle
matched pair glow ring
soft retry shimmer
gentle card wiggle effect
hint pulse
memory reveal glow
pair-complete burst
calm success check glow
soft focus halo
```

Use:

```text id="pzbfjc"
lime for success
soft purple for retry
teal or sky blue for active/focus
warm peach/gold for hints
warm orange only for sync-later/fail-soft states
```

Avoid harsh red failure effects, jackpot effects, casino bursts, explosions, or competitive reward styling.

#### Flip / Motion Support Assets

```text id="123gjo"
card flip shadow
card flip edge glint
half-flip card silhouette
revealed-card glow
card settle shadow
matched-card lock glow
reduced-motion static reveal marker
```

These should support animation planning without requiring a specific engine.

#### Progress / Game-Specific Icons

```text id="luy6uy"
pairs found icon
attempts icon
accuracy icon
memory streak icon
hint icon
timer icon
focus icon
match icon
card grid icon
level progress star
play again icon
return icon
```

These should use educational progress styling, not game-currency styling.

#### Assist / Accessibility Helper Assets

```text id="vqr2xb"
larger cards icon
fewer cards icon
reduced motion icon
high contrast icon
show hints icon
extra time icon
sound icon
visual support icon
focus outline marker
touch-friendly target marker
```

### Sprite Sheet Constraints

```text id="r5vklt"
transparent background
square 1:1
no labels
no title text
no logos
no full UI panels
no shell top bar
no keyboard panel
no assist panel
no round summary panel
no baked-in readable words
no fixed gameplay card grid
no casino card-table styling
no poker cards
no playing-card suits
no gambling imagery
no coins/gems/cash
no wallet/store/shop
no loot chest
no public leaderboard/ranking
no chat
no combat items
no weapons
no enemies
no harsh red failure visuals
no scary visuals
```

### Codex Usage

Codex may use the sprite sheet as a visual reference for:

```text id="m8vrii"
MemoryMatchCard
MemoryMatchCardBack
MemoryMatchCardFaceIcon
MemoryMatchFeedbackEffect
MemoryMatchFlipEffect
MemoryMatchProgressIcon
MemoryMatchAssistIcon
```

Codex should not slice or depend on the exact sheet unless the project implements a formal sprite atlas.

---

## 7. `ui-state-sheet.png`

### File Path

```text id="a9o0yc"
/assets/skills/memory-match/ui-state-sheet.png
```

### Purpose

The UI state sheet shows Memory Match screen states for Codex planning and implementation support.

It explains how card gameplay, shared systems, assist controls, pause, summary, and save behavior should appear together.

### Expected Panels

```text id="mx72ou"
Start / Ready State
Active Card Grid State
First Card Selected State
Match Found State
Not a Match / Gentle Retry State
Hint / Preview State
Pause State
Assist Settings State
Round Summary / Save State
```

### Core UI Rule

Memory Match should use shared systems and should not duplicate them.

Shared ownership:

```text id="r26mdu"
Shared Game Shell owns:
top bar
Back to Gaming
grade context display
XP / accuracy / memory streak placement
sound control
assist access
pause access
pause modal
summary placement

Accessibility / Assist Controls owns:
Larger Cards
Fewer Cards
Show Hints
Longer Preview
Reduced Motion
High Contrast
Sound
Practice Without Timer
Visual Support
Touch-Friendly Controls

XP / Round Summary System owns:
Round Complete summary
XP Earned
Pairs Found
Attempts
Accuracy
Best Memory Streak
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

Memory Match owns:
card grid
card flip state
selected cards
matched pairs
not-a-match retry state
hint preview
pair progress
attempt tracking
match validation
game-specific stats
```

### Important UI Constraints

```text id="wuubue"
no Keyboard Coach
no keyboard panel
no duplicate top bars
no duplicate pause modals
no duplicate assist panels
no duplicate round summaries
no casino card-table styling
no poker cards
no playing-card suits
no gambling imagery
no coins/gems/cash
no wallet/store/shop
no loot chest
no public leaderboard/ranking
no chat
no combat UI
no weapons/enemies
no jackpot effects
no slot machine visuals
no harsh red failure UI
no Game Over screen
no XP deduction for mismatches
no shame-based feedback
no dark/scary mood
```

### Codex Usage

Codex should use the UI state sheet to understand how Memory Match should look and behave across gameplay states while relying on shared components wherever possible.

---

## 8. `interaction-state-diagram.png`

### File Path

```text id="gwhgcv"
/assets/skills/memory-match/interaction-state-diagram.png
```

### Purpose

The interaction-state diagram defines the gameplay lifecycle and state machine for Memory Match.

It explains:

* route entry/setup
* ready/start round
* grade and assist deck rules
* active card grid flow
* first card selected flow
* second card selected / match validation
* match found branch
* not-a-match / gentle retry branch
* hint / preview flow
* pause/resume
* assist settings changes
* end round/save
* Supabase fail-soft behavior
* cleanup/route exit
* guardrails

### Key Flow Summary

#### Route Entry / Setup

```text id="y8q19f"
Enter Memory Match Route
→ Load Shared Game Shell
→ Load User / Student Profile
→ Load Saved Game Progress
→ Resolve Grade / Assignment Context
→ Load Assist Settings
→ Load Memory Match Dataset
→ Apply Grade-Based Defaults
→ Ready State
```

Important:

```text id="fcjgj0"
Missing saved progress is normal.
Saved assist preferences override grade defaults.
No Keyboard Coach is required for this card-matching game.
Do not use casino/poker/playing-card styling.
```

#### Ready / Start Round

```text id="4ylxwh"
Ready State
→ Student selects Start Round
→ Initialize Round Goal
→ Reset Current Round Stats
→ Choose Grade-Based Match Set
→ Determine Grid Size
→ Build Pair Deck
→ Shuffle Cards
→ Render Face-Down Card Grid
→ Enable Card Selection
→ Active Card Grid State
```

#### Grade + Assist Deck Rules

```text id="h66ovk"
Choose Grade-Based Match Set
→ Apply Grade Difficulty
→ Apply Assist Modifiers
→ Build Deck
```

Grade notes:

```text id="0dw84l"
K–1:
large cards, small grid, simple picture/shape/color pairs

2nd–3rd:
medium grid, letters, numbers, shapes, sight words, simple category pairs

4th–5th:
larger grid, vocabulary pairs, equivalent values, concept/image pairs, classification logic
```

Assist modifiers:

```text id="2d7fof"
Larger Cards → increase card size and tap target
Fewer Cards → reduce pair count
Show Hints → enable hint preview
Longer Preview → increase preview duration
Reduced Motion → use static reveal
High Contrast → strengthen card borders
Practice Without Timer → remove timer pressure
Visual Support → strengthen selected/matched/hint cues
Touch-Friendly Controls → increase tap targets
```

#### Active Card Grid

```text id="z6w2mx"
Face-Down Card Grid Rendered
→ Await Card Selection
→ Student Selects Card
→ Is Card Selectable?
```

If not selectable:

```text id="brj74c"
Ignore Input
→ Keep Current State
```

If selectable:

```text id="4sm6oz"
Reveal Card
→ Add Card to selected_card_ids
→ selected_card_ids count?
```

Branches:

```text id="me8aye"
1 selected card → First Card Selected State
2 selected cards → Second Card Selected / Match Validation
```

Not selectable examples:

```text id="y66fkd"
already matched card
disabled card
currently resolving pair
round paused
card already selected
round complete
```

#### First Card Selected

```text id="zzwq00"
First Card Revealed
→ Highlight Selected Card
→ Show “Pick one more card.”
→ Keep Remaining Cards Selectable
→ Await Second Card Selection
```

#### Second Card Selected / Match Validation

```text id="2eh2zj"
Second Card Revealed
→ Disable Additional Card Selection
→ attempts + 1
→ total_attempts + 1
→ Compare Card Pair IDs / Match Keys
→ Is Match?
```

If yes:

```text id="svtgjy"
Match Found Branch
```

If no:

```text id="4i2zww"
Not a Match / Gentle Retry Branch
```

Important:

```text id="2pm2n9"
While is_resolving_pair = true, prevent additional card clicks/taps.
```

#### Match Found Branch

```text id="t42rab"
Cards Match
→ matches + 1
→ pairs_found + 1
→ total_correct + 1
→ current_memory_streak + 1
→ update best_memory_streak
→ lock matched cards
→ show lime success glow
→ show “Match found!” / “Great memory!”
→ award XP / progress credit
→ clear selected_card_ids
→ all pairs found?
```

If all pairs found:

```text id="g8jzyc"
Round Complete
```

If not:

```text id="2i9nuh"
Re-enable Card Selection
→ Active Card Grid State
```

#### Not a Match / Gentle Retry

```text id="uu6t1j"
Cards Do Not Match
→ mismatches + 1
→ show two cards briefly
→ show soft purple retry shimmer
→ show “Not a match yet — try to remember them.”
→ no XP loss
→ wait preview duration
→ flip both cards back face-down
→ clear selected_card_ids
→ optionally reset current_memory_streak softly
→ re-enable Card Selection
→ Active Card Grid State
```

Important:

```text id="7069mv"
Mismatch is feedback and memory practice, not failure.
```

#### Hint / Preview

```text id="wyhvnk"
Student Selects Hint
→ Is Hint Available?
```

If not:

```text id="7vfhdw"
Show gentle unavailable cue
→ Continue Active Grid
```

If yes:

```text id="ti13qw"
hints_used + 1
→ Select Hint Type
→ Highlight one or two cards
→ Briefly preview or glow possible pair/category
→ Show “Here’s a small clue.”
→ Start Hint Timer
→ Hint Fades
→ Continue Active Grid
```

Hint types:

```text id="dcaxn8"
brief card preview
highlight one unmatched pair
highlight category group
show possible match location
reduce visual clutter
```

Important:

```text id="1y6eju"
Hints are private support tools and should not shame the student.
```

#### End Round / Save

```text id="dcy335"
All Pairs Found OR Round Goal Complete
→ Stop Card Input
→ Stop Timers
→ Calculate XP Earned
→ Calculate Accuracy
→ Calculate Best Memory Streak
→ Calculate Average Match Time
→ Build Memory Match game_specific_stats
→ Build SkillGameRoundResult
→ Show XP / Round Summary System
→ Attempt Supabase Save
```

#### Supabase Fail-Soft Save

```text id="y4miz7"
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

Codex should use the interaction-state diagram as the primary visual state-machine reference for Memory Match gameplay logic.

---

## 9. Memory Match Data / Stats Expectations

Memory Match should track round stats that can be passed into the shared XP / Round Summary System and Supabase Progress Layer.

Recommended round stats:

```ts id="smq1zx"
type MemoryMatchRoundStats = {
  pairs_found: number;
  matches: number;
  mismatches: number;
  attempts: number;
  accuracy: number;
  hints_used: number;
  current_memory_streak: number;
  best_memory_streak: number;
  fastest_match_time?: number;
  average_match_time?: number;
  largest_grid_completed?: string;
  grid_size?: string;
  pair_count?: number;
  card_theme?: string;
  selected_card_ids?: string[];
  locked_card_ids?: string[];
  assist_settings_used?: boolean;
  grade_level?: string;
};
```

Recommended round result shape:

```ts id="7szp5u"
type MemoryMatchRoundResult = {
  game_key: "memory_match";
  grade_level?: string;
  xp_earned: number;
  accuracy?: number;
  total_correct: number;
  total_attempts: number;
  best_streak: number;
  game_specific_stats: MemoryMatchRoundStats;
};
```

---

## 10. Shared System Integration

### Shared Game Shell

Memory Match should use Shared Game Shell for:

```text id="bdwru5"
route wrapper
top bar
Back to Gaming
grade context
XP display
accuracy display
memory streak display
sound control
assist access
pause control
summary placement
save-status placement if provided by shell
```

Do not create a separate top bar inside Memory Match if the shared shell already provides it.

### Keyboard Coach

Memory Match should **not** use Keyboard Coach.

Important:

```text id="ogg8f8"
This is a card matching game.
Do not show Keyboard Coach.
Do not show a keyboard panel.
Do not create keyboard guidance for this game.
```

### Accessibility / Assist Controls

Memory Match should consume:

```text id="aglos8"
soundEnabled
reducedMotion
highContrast
largerCards
fewerCards
showHints
longerPreview
practiceWithoutTimer
visualSupport
touchFriendlyControls
```

Setting effects:

```text id="zxv12p"
Larger Cards → increase card size and spacing
Fewer Cards → reduce pair count or grid size
Show Hints → enable hint button / hint preview
Longer Preview → increase mismatch preview and hint preview duration
Reduced Motion → disable animated flips and use static reveal
High Contrast → strengthen card borders, card faces, focus rings, selected states, matched states, and hint cues
Practice Without Timer → hide or disable timer pressure
Visual Support → strengthen selected, matched, mismatch, and hint cues
Touch-Friendly Controls → increase tap target size and spacing
Sound → mute/unmute Memory Match sound hooks
```

Assist use should never shame the student.

### XP / Round Summary System

Memory Match should use the shared XP / Round Summary System for:

```text id="ke1qnq"
Round Complete
XP Earned
Pairs Found
Attempts
Accuracy
Best Memory Streak
Correct / Attempts
Level Progress
Game-Specific Stats
Play Again
Return to Gaming
Save Status
```

Game-specific summary stats may include:

```text id="9cv0jk"
Pairs Found
Matches
Mismatches
Hints Used
Fastest Match
Average Match Time
Largest Grid Completed
Assist Used
```

### Supabase Progress Layer

Memory Match should use Supabase Progress Layer for:

```text id="t0ge7s"
loading saved game progress
saving round result
merging XP/progress
saving game_specific_stats
returning save status
sync-later fail-soft behavior
```

Student-facing save messages:

```text id="hi9kpd"
Progress saved.
Progress will sync when available.
```

Avoid:

```text id="ilrzij"
Save failed.
Database error.
Progress lost.
```

---

## 11. Accessibility Rules

Memory Match should support or safely stub:

```text id="ovg2ze"
reduced motion
high contrast
larger cards
fewer cards
show hints
longer preview
practice without timer
visual support
touch-friendly controls
sound on/off
clear focus states for menus
non-color-only states
```

Reduced motion should:

```text id="3kodyu"
disable animated card flips
use static reveal / static hide
disable particle-heavy success effects
disable pulsing hint loops
use simple fades
use direct state changes
```

High contrast should:

```text id="73k8c0"
increase card border contrast
increase selected-card outline contrast
increase matched-card outline contrast
increase mismatch outline contrast
increase hint outline contrast
increase focus outlines
reduce decorative glow where it hurts clarity
avoid relying on color alone
```

---

## 12. Feedback Language Rules

Use supportive copy:

```text id="nw1m8u"
Ready to find the matching pairs?
Flip two cards and look for a match.
Find the matching pairs.
Pick one more card.
Remember where this card is.
Match found!
Great memory!
Not a match yet — try to remember them.
Keep going.
Here’s a small clue.
Look for the matching shape.
Round Complete!
Great work — you used your memory and focus!
Progress saved.
Progress will sync when available.
```

Avoid harsh/system-error/casino language:

```text id="3w5ek6"
Wrong
Failed
Bad memory
You lost
Game Over
Bet
Wager
Pot
Jackpot
Winner
Loser
System error
Critical error
Save failed
Progress lost
Database error
```

---

## 13. Visual Consistency Rules

Memory Match UI and gameplay should use:

```text id="wag9j5"
warm cream background
soft sky blue
mint green
butter yellow
peach
gentle coral
light teal
soft lavender
white/slate rounded panels
lime success glow
soft purple retry shimmer
peach/gold hint glow
warm orange sync-later/fail-soft status only
readable text
soft shadows
bright classroom tabletop memory-play feel
```

Avoid:

```text id="8kyv5q"
dark fantasy styling
coins/gems/cash
wallet/store/shop visuals
loot chest
public leaderboard/ranking
chat/social visuals
combat UI
weapons/enemies
casino card-table styling
poker cards
playing-card suits
gambling imagery
jackpot effects
slot machine visuals
harsh red failure states
Game Over screens
duplicate shared UI
Keyboard Coach
keyboard panel
```

---

## 14. Guardrails

Do not add:

```text id="dpxf3h"
Keyboard Coach
keyboard panel
duplicate top bar
duplicate assist panel
duplicate round summary
casino card-table styling
poker cards
playing-card suits
gambling imagery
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
jackpot effects
slot machine visuals
harsh red failure UI
Game Over failure screen
XP deduction for mismatches
shame-based feedback
dark/scary mood
raw backend errors shown to students
```

---

## 15. Active Asset Summary

Current active Memory Match asset package:

```text id="wprpjx"
/assets/skills/memory-match/background.png
/assets/skills/memory-match/sprite-sheet.png
/assets/skills/memory-match/ui-state-sheet.png
/assets/skills/memory-match/interaction-state-diagram.png
/assets/skills/memory-match/asset-manifest.md
```

Recommended next Memory Match files:

```text id="p46a4d"
/assets/skills/memory-match/animation-notes.md
/assets/skills/memory-match/sound-notes.md
/assets/skills/memory-match/reference/README.md
```

---

## 16. `/reference/`

### Folder Path

```text id="bdqmk4"
/assets/skills/memory-match/reference/
```

### Purpose

Stores supporting visual references, earlier drafts, alternate designs, screenshots, and future Memory Match layout experiments.

This folder is for **reference material only**.

Assets in this folder should not automatically be treated as active implementation assets.

### Suggested Contents

```text id="7kq3v0"
background-draft.png
sprite-sheet-draft.png
ui-state-sheet-draft.png
interaction-state-diagram-draft.png
card-state-reference.png
face-down-card-reference.png
selected-card-reference.png
matched-card-reference.png
mismatch-retry-reference.png
hint-preview-reference.png
card-back-pattern-reference.png
card-flip-reference.png
match-success-reference.png
round-summary-reference.png
save-status-reference.png
reduced-motion-reference.png
high-contrast-reference.png
larger-cards-reference.png
fewer-cards-reference.png
longer-preview-reference.png
touch-friendly-controls-reference.png
```

### Important

Reference assets should support future iteration without overriding:

```text id="3lo8q8"
/assets/skills/memory-match/background.png
/assets/skills/memory-match/sprite-sheet.png
/assets/skills/memory-match/ui-state-sheet.png
/assets/skills/memory-match/interaction-state-diagram.png
/docs/skills-games/markdown-spec/memory-match-markdown-spec.md
/docs/skills-games/refinement-prompts/memory-match-refinement-prompt.md
```

---

## 17. Promotion Rule

If a reference asset becomes the chosen active asset, copy or rename it into the parent folder.

Example:

From:

```text id="zekk5s"
/assets/skills/memory-match/reference/ui-state-sheet-draft.png
```

Promote to:

```text id="ka6uau"
/assets/skills/memory-match/ui-state-sheet.png
```

Then update this manifest to reflect the active asset.

---

## 18. Final Implementation Note

The Memory Match asset package is designed to help Codex refine the existing Skills module with a clear, child-safe, accessible, reusable, bright, classroom-card memory game.

The final Memory Match implementation should:

```text id="dqjwyr"
use Shared Game Shell
use Accessibility / Assist Controls
use XP / Round Summary System
use Supabase Progress Layer
not use Keyboard Coach
not show a keyboard panel
render card grid dynamically
render card faces dynamically
render card states dynamically
render selected/matched/mismatch/hint states dynamically
validate card selection inside Memory Match
compare card pair IDs / match keys
track attempts
track matches and mismatches
track pairs found
track hints used
track best memory streak
track match timing where practical
show supportive mismatch retry
treat mismatch as memory practice, not failure
treat hints as private support
treat match completion as skill growth
avoid XP deduction for mismatches
support reduced motion
support high contrast
support larger cards
support fewer cards
support longer preview
support show hints
support practice without timer
support visual support
support touch-friendly controls
save progress fail-soft
avoid duplicate shared UI
avoid casino/poker/playing-card styling
avoid coins/gems/cash
avoid loot/store/shop language
avoid leaderboards/chat/ranking
avoid combat/weapon/enemy language
avoid shame-based feedback
```

