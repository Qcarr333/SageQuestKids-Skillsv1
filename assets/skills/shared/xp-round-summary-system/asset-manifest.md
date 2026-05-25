````markdown
# XP / Round Summary System Asset Manifest

**System:** XP / Round Summary System  
**Module:** Sage Quest Kids – Skills  
**Asset Folder:** `/assets/skills/shared/xp-round-summary-system/`  
**Purpose:** Define the shared visual/reference assets used to guide Codex planning, round-completion UI, XP/level progress display, game-specific stat formatting, save-status behavior, fail-soft sync-later messaging, accessibility behavior, and shared summary reuse across all Skills Module games.

---

## 1. Asset Strategy

XP / Round Summary System is a **shared progress-feedback system**, not a standalone game.

The assets in this folder are intended to support:

- shared round-summary design
- XP / level progress display
- game-specific stats display
- save-status behavior
- sync-later / fail-soft behavior
- action-button behavior
- grade-level adaptation
- accessibility behavior
- Codex implementation/refinement
- future Figma and visual design iteration

These assets should be used as:

- visual direction
- UI state reference
- interaction/state reference
- implementation planning support
- shared component behavior reference
- guardrail reference

They should **not** be interpreted as requiring exact pixel-perfect recreation unless explicitly stated.

Codex should prioritize:

1. existing codebase structure
2. existing Shared Game Shell behavior
3. existing Supabase Progress Layer behavior
4. written XP / Round Summary System spec
5. refinement prompt
6. asset manifest
7. UI state sheet
8. interaction-state diagram
9. animation notes
10. related documentation
11. reference assets

---

## 2. Folder Structure

Expected XP / Round Summary System shared asset folder:

```text
/assets/skills/shared/xp-round-summary-system/
  ui-state-sheet.png
  interaction-state-diagram.png
  asset-manifest.md
  animation-notes.md
  /reference/
````

Recommended optional future files:

```text
/assets/skills/shared/xp-round-summary-system/save-status-reference.png
/assets/skills/shared/xp-round-summary-system/xp-level-progress-reference.png
/assets/skills/shared/xp-round-summary-system/game-specific-stats-reference.png
/assets/skills/shared/xp-round-summary-system/k2-summary-reference.png
/assets/skills/shared/xp-round-summary-system/grade-3-5-summary-reference.png
/assets/skills/shared/xp-round-summary-system/accessibility-summary-reference.png
```

---

## 3. Asset Inventory

| Asset                                 | Status      | Purpose                                                                                                                                      |
| ------------------------------------- | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `ui-state-sheet.png`                  | Required    | Visual reference for standard summary, XP progress, save status, sync-later, game stats, grade variants, mastery, actions, and accessibility |
| `interaction-state-diagram.png`       | Required    | Shared-system lifecycle and round-completion flow diagram                                                                                    |
| `asset-manifest.md`                   | Required    | Explains asset purpose, usage, folder rules, and constraints                                                                                 |
| `animation-notes.md`                  | Recommended | Defines summary-card transitions, XP progress animation, save-status transitions, sync-later behavior, and reduced-motion rules              |
| `/reference/README.md`                | Recommended | Explains how to store drafts, alternate designs, screenshots, and supporting references                                                      |
| `save-status-reference.png`           | Optional    | Future focused visual reference for saving/saved/sync-later states                                                                           |
| `xp-level-progress-reference.png`     | Optional    | Future focused visual reference for XP and level display                                                                                     |
| `game-specific-stats-reference.png`   | Optional    | Future visual reference for flexible game stats display                                                                                      |
| `k2-summary-reference.png`            | Optional    | Future visual reference for younger student summary tone                                                                                     |
| `grade-3-5-summary-reference.png`     | Optional    | Future visual reference for older student summary tone                                                                                       |
| `accessibility-summary-reference.png` | Optional    | Future visual reference for reduced-motion/high-contrast summary state                                                                       |

---

## 4. Related Documentation

The following files should stay in `/docs/skills-games/` and should not be moved into `/assets`.

```text
/docs/skills-games/shared-systems/xp-round-summary-system-spec.md
/docs/skills-games/shared-systems/refinement-prompt/xp-round-summary-system-refinement-prompt.md
/docs/skills-games/shared-systems/shared-game-shell-spec.md
/docs/skills-games/shared-systems/supabase-progress-layer-spec.md
```

If visual documentation or Figma exports are later created for XP / Round Summary System, store them in documentation folders, not this asset folder, unless they are specifically being used as implementation reference assets.

Recommended future documentation paths:

```text
/docs/skills-games/shared-systems/visual-one-pagers/xp-round-summary-system-one-pager.md
/docs/skills-games/shared-systems/visual-one-pagers/xp-round-summary-system-visual-one-pager.png
/docs/skills-games/shared-systems/markdown-spec/xp-round-summary-system-visual-markdown-spec.png
```

The `/assets/skills/shared/xp-round-summary-system/` folder should contain implementation-support assets, not general product documentation.

---

## 5. `ui-state-sheet.png`

### File Path

```text
/assets/skills/shared/xp-round-summary-system/ui-state-sheet.png
```

### Purpose

Visual reference showing XP / Round Summary System UI states and reusable summary patterns.

This asset helps Codex understand:

* Standard Round Summary State
* XP / Level Progress State
* Save Status State
* Sync Later / Fail-Soft State
* Game-Specific Stats Panel
* K–2 Friendly Summary State
* 3rd–5th Grade Summary State
* Mastery Highlights State
* Action Buttons State
* Accessibility / Reduced Motion State

### Important Design Rule

XP / Round Summary System should be **one shared summary system** used across Skills games.

Do not render or create:

```text
separate summary screens per game
coins/gems/cash reward screens
wallet/store/shop screens
public leaderboard summaries
ranking summaries
chat/social challenge summaries
harsh failure summaries
raw backend error summaries
```

The game owns round logic.

The summary system owns shared display.

The Supabase Progress Layer owns save/persistence behavior.

The Shared Game Shell owns wrapper placement and navigation context.

### Key Visual Concepts

The UI state sheet should establish:

* one reusable summary pattern
* XP as learning progress, not currency
* level progress as personal growth
* save status as calm and fail-soft
* sync-later as non-blocking
* flexible game-specific stats
* age-appropriate K–2 and 3rd–5th summary tones
* mastery highlights using growth language
* consistent Play Again / Return to Gaming actions
* accessible reduced-motion/high-contrast variants

### Expected Panels

```text
standard_round_summary_state
xp_level_progress_state
save_status_state
sync_later_fail_soft_state
game_specific_stats_panel
k2_friendly_summary_state
grade_3_5_summary_state
mastery_highlights_state
action_buttons_state
accessibility_reduced_motion_state
```

### Codex Usage

Codex should use this asset to understand:

* how the shared summary should look
* how XP and level progress should be framed
* how save status should appear
* how sync-later should remain calm and non-blocking
* how game-specific stats should render without custom screens
* how grade-level tone should adapt
* how accessibility settings affect summary presentation
* how to avoid monetized, social, competitive, or punitive patterns

---

## 6. `interaction-state-diagram.png`

### File Path

```text
/assets/skills/shared/xp-round-summary-system/interaction-state-diagram.png
```

### Purpose

Visual state-machine and shared-component flow reference for XP / Round Summary System.

This asset explains:

* round completion entry flow
* summary data build flow
* XP / level progress flow
* performance stats flow
* game-specific stats flow
* save status flow
* sync-later / fail-soft flow
* action buttons flow
* grade/accessibility adaptation flow
* guardrails/cleanup flow

### Key Flows

#### Round Completion Entry Flow

```text
Game Round Ends
→ Game freezes/finishes active play
→ Game builds SkillGameRoundResult
→ Include game_key / gameTitle
→ Include XP earned
→ Include performance stats
→ Include gameSpecificStats
→ Send result to XP / Round Summary System
```

Important:

```text
Game owns round logic. Summary owns shared display.
```

#### Build Summary Data Flow

```text
Receive SkillGameRoundResult
→ buildRoundSummaryData()
→ Normalize XP data
→ Normalize performance data
→ Format game-specific stats
→ Hide missing optional fields
→ Prepare SkillRoundSummaryData
```

Important:

```text
Missing optional stats should not break the layout.
```

#### XP / Level Progress Flow

```text
Read XP earned
→ Read total XP / level if available
→ Calculate or receive level progress
→ Display +XP
→ Display Skill Progress
→ Display Level Progress Bar
→ Show Next Level if available
```

Important:

```text
XP is progress, not currency.
No coins, gems, cash, wallet, or store.
```

#### Performance Stats Flow

```text
Read accuracy
→ Read correct / attempts
→ Read best streak
→ Read score / duration if available
→ Format friendly labels
→ Render RoundStatCards
```

Rules:

```text
Use supportive copy.
Do not shame mistakes.
Do not show failure-rate framing.
```

#### Game-Specific Stats Flow

```text
Receive gameSpecificStats
→ formatGameSpecificStats()
→ Filter null / undefined / internal values
→ Convert snake_case to friendly labels
→ Render GameSpecificStatsPanel
```

Examples:

```text
Droplets → Words Completed / Missed Droplets
Memory Match → Matches Found / Turns Used
Gravity Workshop → Objects Placed / Goal Reached
Shakerz → Targets Clicked / Scenario Completed
```

Important:

```text
Games pass stats into one reusable summary pattern.
```

#### Save Status Flow

```text
Summary Opens
→ Set saveStatus = saving
→ Supabase Progress Layer saves round result
→ Return ProgressSaveResult
→ Save status?
```

Saving:

```text
Show “Saving progress...”
```

Saved:

```text
Show “Progress saved.”
```

Sync later / error soft:

```text
Show “Progress will sync when available.”
```

Important:

```text
Do not show raw database errors.
Do not hide the summary on save failure.
```

#### Sync-Later / Fail-Soft Flow

```text
Save returns sync_later / error_soft
→ Keep round summary visible
→ Keep XP / stats visible
→ Keep Play Again available
→ Keep Return to Gaming available
→ Show warm sync-later status
→ Optional quiet retry if supported
```

Avoid:

```text
Save failed!
Error!
Progress lost!
Database error!
```

Important:

```text
Save failure is fail-soft and never hides the summary.
```

#### Action Buttons Flow

```text
Summary displayed
→ Student chooses action
```

Play Again:

```text
Clear temporary summary state
→ Reset game round
→ Start new round
```

Return to Gaming:

```text
Clear temporary summary state
→ Clear Keyboard Coach target if needed
→ Navigate to Gaming Hub
```

Continue / Review Practice if supported:

```text
Use game-provided callback
```

Important:

```text
Actions support learning continuation, not monetization or social pressure.
```

#### Grade / Accessibility Adaptation Flow

```text
Read grade level
→ K–2?
   → Use simpler warm copy
   → Emphasize completion / effort

Read grade level
→ 3rd–5th?
   → Show more detailed stats
   → Use more mature copy
```

Reduced Motion On:

```text
Disable particles / progress animation
→ Use static progress display
```

High Contrast On:

```text
Stronger outlines
→ Larger labels
→ Clear status text
```

Important:

```text
The same shared summary adapts by grade and accessibility settings.
```

#### Guardrails / Cleanup Flow

```text
Summary unmounts or route changes
→ Clear temporary summary state
→ Preserve saved progress
→ Preserve user preferences
→ Clear transient callbacks
```

Guardrails:

```text
No coins/gems/cash
No wallet/store
No leaderboard/ranking
No chat/social pressure
No XP deduction for mistakes
No shame-based feedback
No raw backend errors
No scary failure UI
```

### Codex Usage

Codex should use this diagram to understand that XP / Round Summary System is:

* shared
* reusable
* data-driven
* not game-specific
* integrated with Supabase Progress Layer
* rendered inside or alongside Shared Game Shell
* able to support flexible game-specific stats
* able to adapt by grade and accessibility settings
* fail-soft for save status
* non-monetized
* non-social
* non-punitive

---

## 7. `animation-notes.md`

### File Path

```text
/assets/skills/shared/xp-round-summary-system/animation-notes.md
```

### Purpose

Defines XP / Round Summary System motion and status-transition rules.

This file should explain:

* summary card appearance
* XP earned reveal
* level progress animation
* stat card reveal
* save-status chip transitions
* sync-later/fail-soft status
* action-button transitions
* K–2 vs 3rd–5th summary animation
* reduced-motion rules
* performance rules

### Expected Animation Concepts

XP / Round Summary System animation should be:

* calm
* short
* readable
* optional
* low-distraction
* accessibility-aware
* consistent across games
* supportive

Allowed:

```text
summary card fade in
stat card fade in
progress bar fill
save-status chip fade
soft checkmark appearance
small calm celebration sparkle
```

Avoid:

```text
coin showers
gem bursts
jackpot effects
slot-machine motion
casino reward animations
public leaderboard reveals
crowd cheering effects
screen shake
aggressive flashing
full-screen confetti overload
```

### Reduced Motion

Reduced motion should:

* disable or simplify progress bar animation
* disable particles/sparkles
* remove scaling/bouncing
* use static progress display
* use simple status chip changes
* keep all text readable

---

## 8. `/reference/`

### Folder Path

```text
/assets/skills/shared/xp-round-summary-system/reference/
```

### Purpose

Stores supporting visual references, earlier drafts, alternate designs, screenshots, and future summary-layout experiments.

This folder is for **reference material only**.

Assets in this folder should not automatically be treated as active implementation assets.

### Suggested Contents

```text
ui-state-sheet-draft.png
interaction-state-diagram-draft.png
standard-summary-reference.png
xp-level-progress-reference.png
save-status-reference.png
game-specific-stats-reference.png
k2-summary-reference.png
grade-3-5-summary-reference.png
accessibility-summary-reference.png
droplets-summary-example.png
memory-match-summary-example.png
gravity-workshop-summary-example.png
```

### Important

Reference assets should support future iteration without overriding:

```text
/assets/skills/shared/xp-round-summary-system/ui-state-sheet.png
/assets/skills/shared/xp-round-summary-system/interaction-state-diagram.png
/docs/skills-games/shared-systems/xp-round-summary-system-spec.md
/docs/skills-games/shared-systems/refinement-prompt/xp-round-summary-system-refinement-prompt.md
```

---

## 9. Active Asset Summary

Current active XP / Round Summary System asset package:

```text
/assets/skills/shared/xp-round-summary-system/ui-state-sheet.png
/assets/skills/shared/xp-round-summary-system/interaction-state-diagram.png
/assets/skills/shared/xp-round-summary-system/asset-manifest.md
```

Recommended next shared asset files:

```text
/assets/skills/shared/xp-round-summary-system/animation-notes.md
/assets/skills/shared/xp-round-summary-system/reference/README.md
```

No `background.png` is needed because XP / Round Summary System is not a game environment.

No `sprite-sheet.png` is required for MVP because XP / Round Summary System can be implemented with UI components, icons, status chips, cards, progress bars, helper functions, and shared layout definitions.

Optional future visual reference assets may be created if needed.

---

## 10. Asset Usage Rules for Codex

When using these assets, Codex should:

* preserve existing project architecture
* avoid duplicate per-game summary screens
* use XP / Round Summary System as one shared system
* render summary inside or alongside Shared Game Shell
* consume save statuses from Supabase Progress Layer
* support `SkillGameRoundResult` and `SkillRoundSummaryData`
* allow games to pass game-specific stats
* format game-specific stats safely
* hide missing optional fields gracefully
* keep Play Again available
* keep Return to Gaming available
* fail softly if save status is sync-later/error-soft
* avoid raw backend errors in student UI
* use XP as learning progress, not currency
* adapt tone for K–2 and 3rd–5th when useful
* respect reduced motion and high contrast

Codex should not:

* rebuild the app
* create new auth/profile/progress systems
* create separate summary systems per game
* create coins/gems/cash systems
* create wallet/store/currency UI
* create public leaderboards
* add chat/messaging
* add student comparison/ranking
* deduct XP for mistakes
* show harsh failure copy
* show shame-based feedback
* show scary backend errors
* show raw database errors to students

---

## 11. Visual Consistency Rules

XP / Round Summary System UI states should visually use:

* deep navy/slate framing
* white/slate summary cards
* sky blue active/progress states
* teal progress bars
* lime saved/success states
* soft purple mastery/assist states
* warm orange sync-later/fail-soft states
* rounded panels
* readable labels
* large touch-friendly buttons
* subtle shadows
* calm modern edtech styling

Avoid:

* red alert banners
* scary error screens
* raw SQL/database error displays
* coins/gems/cash visuals
* wallet/store/shop visuals
* leaderboard/ranking visuals
* chat/social visuals
* cluttered summary UI
* hard-to-read labels
* excessive sparkle/confetti
* casino reward styling

---

## 12. Shared System Ownership Rules

The game owns:

```text
game-specific scoring details
game-specific round logic
game-specific educational stats
game-specific completion triggers
game-specific gameplay state
```

The XP / Round Summary System owns:

```text
shared summary layout
summary data formatting
XP earned display
level progress display
accuracy display
streak display
correct / attempts display
game-specific stats display area
save status display
supportive copy
shared action buttons
```

The Supabase Progress Layer owns:

```text
progress persistence
XP persistence
level calculation if implemented there
accuracy persistence
round result saving
save status return
```

The Shared Game Shell owns:

```text
wrapper placement
modal/card container if applicable
navigation
shell context
overall game route layout
```

Important:

```text
Game owns round logic.
Summary owns shared display.
Progress Layer owns persistence.
Shared Game Shell owns placement/navigation.
```

---

## 13. XP / Level Rules

XP is competency/progress, not currency.

Allowed:

```text
XP
Level
Skill Progress
Progress
Mastery
Achievement
Skill growth
Practice completed
```

Avoid:

```text
coins
gems
cash
money
wallet
balance
store
shop
purchase
redeem
loot
jackpot
```

XP should reward:

```text
completion
accuracy
improvement
persistence
skill mastery
consistent effort
```

Do not deduct XP for mistakes.

Do not punish use of accessibility/assist features.

Do not make XP feel like money.

---

## 14. Save Status Rules

Supported save statuses:

```ts
type SaveStatus = "idle" | "saving" | "saved" | "sync_later" | "error_soft";
```

Student-facing messages:

```text
Saving progress...
Progress saved.
Progress will sync when available.
```

Avoid:

```text
Save failed!
Error!
Progress lost!
Database error!
```

If save status is `sync_later` or `error_soft`:

```text
keep round summary visible
keep XP/stats visible
keep Play Again available
keep Return to Gaming available
show warm sync-later message
do not block gameplay
do not expose raw errors
```

---

## 15. Game-Specific Stats Rules

Game-specific stats should be flexible, readable, and safe.

Use:

```ts
gameSpecificStats?: Record<string, unknown>;
```

Format rules:

```text
filter null / undefined values
filter internal/developer-only values
convert snake_case to friendly labels
convert boolean values to Yes / No
avoid rendering raw JSON
avoid exposing sensitive fields
```

Examples:

```text
words_completed → Words Completed
missed_droplets → Missed Droplets
matches_found → Matches Found
turns_used → Turns Used
objects_placed → Objects Placed
goal_reached → Goal Reached
targets_clicked → Targets Clicked
scenario_completed → Scenario Completed
```

---

## 16. Grade-Level Tone Rules

### K–2

Use:

```text
Great job!
You finished the round.
You earned XP for practicing.
Ready to play again?
```

Prioritize:

```text
completion
effort
simple XP
friendly progress
large buttons
simple stats
```

### 3rd–5th

Use:

```text
Round complete.
Skill progress updated.
Accuracy: 88%
Best streak: 8
```

Prioritize:

```text
clear stats
skill progress
accuracy
streak
game-specific details
slightly more mature copy
```

Avoid making older students feel like the UI is too babyish.

---

## 17. Accessibility Rules

XP / Round Summary System should support or safely stub:

* reduced motion
* high contrast
* larger text
* keyboard-navigable buttons
* screen-reader-friendly status text
* touch-friendly buttons
* non-color-only status cues

Status should be readable through:

```text
text
icon
color
border
layout
```

Do not rely only on color.

---

## 18. Action Button Rules

Primary actions:

```text
Play Again
Return to Gaming
```

Optional future actions:

```text
Continue
Review Practice
Review Mistakes
Next Challenge
Practice Again
```

Avoid:

```text
Buy Boost
Spend Coins
Unlock with Gems
Share Leaderboard
Challenge Classmate
```

Action buttons should remain available during sync-later state unless there is a technical reason to disable them.

---

## 19. Guardrails

Do not add:

* coins
* gems
* cash
* wallet
* store/shop
* loot boxes
* leaderboards
* public rankings
* chat/messaging
* student comparison
* harsh failure language
* XP deduction for mistakes
* shame-based feedback
* raw database errors
* scary failure UI
* casino-like reward effects
* jackpot animations
* public social pressure

---

## 20. Promotion Rule

If a reference asset becomes the chosen active asset, copy or rename it into the parent folder.

Example:

From:

```text
/assets/skills/shared/xp-round-summary-system/reference/ui-state-sheet-draft.png
```

Promote to:

```text
/assets/skills/shared/xp-round-summary-system/ui-state-sheet.png
```

Then update this manifest to reflect the active asset.

---

## 21. Final Implementation Note

The XP / Round Summary System asset package is designed to help Codex refine the existing Skills module with a reusable round-completion and progress-feedback system.

The final system should:

* provide one shared summary pattern
* avoid duplicate per-game summary screens
* display XP as skill progress, not currency
* display level progress as personal growth
* display accuracy and streaks kindly
* display game-specific stats safely
* display save status from the Supabase Progress Layer
* preserve summary visibility during sync-later/error-soft
* keep Play Again and Return to Gaming available
* adapt tone for K–2 and 3rd–5th where useful
* support reduced motion and high contrast
* integrate with Shared Game Shell
* avoid monetization, public social systems, leaderboards, chat, harsh punishment, shame-based feedback, and casino-like reward patterns


