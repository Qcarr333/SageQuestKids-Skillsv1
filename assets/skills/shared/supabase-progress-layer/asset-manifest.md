````markdown
# Supabase Progress Layer Asset Manifest

**System:** Supabase Progress Layer  
**Module:** Sage Quest Kids – Skills  
**Asset Folder:** `/assets/skills/shared/supabase-progress-layer/`  
**Purpose:** Define the shared visual/reference assets used to guide Codex planning, backend-to-frontend progress behavior, save-status UX, RLS/privacy behavior, XP/progress display, settings persistence, and fail-soft Supabase integration across all Skills Module games.

---

## 1. Asset Strategy

Supabase Progress Layer is a **shared backend/service system**, not a standalone game.

The assets in this folder are intended to support:

- progress-loading behavior
- round-result save behavior
- XP / level progress behavior
- settings/preference save behavior
- fail-soft save behavior
- RLS/privacy behavior
- Shared Game Shell save-status integration
- Codex implementation/refinement
- future Figma and visual design iteration

These assets should be used as:

- visual direction
- backend-to-frontend state reference
- interaction/state reference
- implementation planning support
- privacy and safety behavior reference
- save-status UX reference

They should **not** be interpreted as requiring exact pixel-perfect recreation unless explicitly stated.

Codex should prioritize:

1. existing codebase structure
2. existing Supabase schema/auth/session/profile architecture
3. written Supabase Progress Layer spec
4. original Supabase database/schema/RLS/backend integration prompt
5. refinement prompt
6. asset manifest
7. UI state sheet
8. interaction-state diagram
9. animation notes
10. related documentation
11. reference assets

---

## 2. Folder Structure

Expected Supabase Progress Layer shared asset folder:

```text
/assets/skills/shared/supabase-progress-layer/
  ui-state-sheet.png
  interaction-state-diagram.png
  asset-manifest.md
  animation-notes.md
  /reference/
````

Recommended optional future files:

```text
/assets/skills/shared/supabase-progress-layer/save-status-reference.png
/assets/skills/shared/supabase-progress-layer/rls-privacy-reference.png
/assets/skills/shared/supabase-progress-layer/xp-level-reference.png
/assets/skills/shared/supabase-progress-layer/settings-save-reference.png
/assets/skills/shared/supabase-progress-layer/fail-soft-error-reference.png
```

---

## 3. Asset Inventory

| Asset                           | Status      | Purpose                                                                                                              |
| ------------------------------- | ----------- | -------------------------------------------------------------------------------------------------------------------- |
| `ui-state-sheet.png`            | Required    | Visual reference for progress loading, saving, saved, sync-later, XP/level, settings, privacy, and safe error states |
| `interaction-state-diagram.png` | Required    | Shared-system lifecycle and backend-to-frontend progress flow diagram                                                |
| `asset-manifest.md`             | Required    | Explains asset purpose, usage, folder rules, and constraints                                                         |
| `animation-notes.md`            | Recommended | Defines save-status transitions, loading indicators, summary/save feedback, and reduced-motion rules                 |
| `/reference/README.md`          | Recommended | Explains how to store drafts, alternate diagrams, screenshots, and supporting references                             |
| `save-status-reference.png`     | Optional    | Future focused visual reference for saving/saved/sync-later states                                                   |
| `rls-privacy-reference.png`     | Optional    | Future visual reference for privacy/RLS behavior                                                                     |
| `xp-level-reference.png`        | Optional    | Future visual reference for XP/level progress patterns                                                               |
| `settings-save-reference.png`   | Optional    | Future visual reference for settings/preference save behavior                                                        |
| `fail-soft-error-reference.png` | Optional    | Future visual reference for safe backend-error handling                                                              |

---

## 4. Related Documentation

The following files should stay in `/docs/skills-games/` and should not be moved into `/assets`.

```text
/docs/skills-games/shared-systems/supabase-progress-layer-spec.md
/docs/skills-games/shared-systems/refinement-prompt/supabase-progress-layer-refinement-prompt.md
/docs/skills-games/initial-build-prompts/Supabase-database-schema-migrations-RLS-policies-and-backend-integration-layer.md
```

If visual documentation or Figma exports are later created for Supabase Progress Layer, store them in documentation folders, not this asset folder, unless they are specifically being used as implementation reference assets.

Recommended future documentation paths:

```text
/docs/skills-games/shared-systems/visual-one-pagers/supabase-progress-layer-one-pager.md
/docs/skills-games/shared-systems/visual-one-pagers/supabase-progress-layer-visual-one-pager.png
/docs/skills-games/shared-systems/markdown-spec/supabase-progress-layer-visual-markdown-spec.png
```

The `/assets/skills/shared/supabase-progress-layer/` folder should contain implementation-support assets, not general product documentation.

---

## 5. `ui-state-sheet.png`

### File Path

```text
/assets/skills/shared/supabase-progress-layer/ui-state-sheet.png
```

### Purpose

Visual reference showing the user-facing states created by Supabase Progress Layer behavior.

This asset helps Codex understand:

* Load Progress State
* No Progress Yet / First Play State
* Saving Progress State
* Progress Saved State
* Sync Later / Fail-Soft State
* Round Summary Data Mapping
* XP / Level Progress State
* Settings / Preferences Saved State
* Privacy / RLS Protection State
* Developer Error / Safe Logging State

### Important Design Rule

Supabase Progress Layer should be a **shared persistence layer** used across Skills games.

Do not render or create:

```text
game-specific save logic clones
separate progress systems per game
new auth/profile systems
public progress views
public leaderboard views
chat/messaging states
currency/wallet/store states
raw database error messages for students
```

The progress layer owns persistence behavior.

The Shared Game Shell displays save status.

The game submits round results.

### Key Visual Concepts

The UI state sheet should establish:

* calm progress loading
* missing progress as a normal first-play state
* saving progress through Shared Game Shell status
* successful save using “Progress saved.”
* fail-soft save using “Progress will sync when available.”
* XP as progress, not currency
* settings/preferences saving with fail-soft behavior
* RLS/privacy as a product rule
* developer errors logged internally, not shown to students

### Expected Panels

```text
load_progress_state
no_progress_yet_first_play_state
saving_progress_state
progress_saved_state
sync_later_fail_soft_state
round_summary_data_mapping
xp_level_progress_state
settings_preferences_saved_state
privacy_rls_protection_state
developer_error_safe_logging_state
```

### Codex Usage

Codex should use this asset to understand:

* how backend progress behavior appears in the UI
* how save status should be displayed
* how failed saves should be shown safely
* how XP should be framed
* how privacy/RLS guardrails affect product behavior
* how settings/preferences follow the same fail-soft pattern
* how to avoid alarming student-facing backend errors

---

## 6. `interaction-state-diagram.png`

### File Path

```text
/assets/skills/shared/supabase-progress-layer/interaction-state-diagram.png
```

### Purpose

Visual state-machine and service-flow reference for Supabase Progress Layer.

This asset explains:

* game entry/load progress flow
* round result submission flow
* normalize/calculate flow
* merge cumulative progress flow
* session logging/achievements flow
* save/upsert flow
* fail-soft save flow
* Shared Game Shell status flow
* settings/preferences save flow
* RLS/privacy flow
* guardrails

### Key Flows

#### Game Entry / Load Progress Flow

```text
Enter Game Route
→ Shared Game Shell initializes
→ Identify user_id / student_id
→ Resolve game_key
→ Load existing game progress
→ Progress found?
```

If yes:

```text
Return saved progress
→ Game starts with existing progress
```

If no:

```text
Return safe default progress
→ Game starts as first play
```

Important:

```text
Missing progress is normal, not an error.
```

#### Round Result Submission Flow

```text
Game Completes Round
→ Build SkillGameRoundResult
→ Include game_key / grade_level
→ Include xp_earned / score
→ Include total_correct / total_attempts
→ Include streak / duration
→ Include game_specific_stats
→ Submit to Supabase Progress Layer
```

Important:

```text
Games submit round results.
The Progress Layer merges and saves.
```

#### Normalize / Calculate Flow

```text
Supabase Progress Layer Receives Result
→ Validate game_key
→ Normalize round data
→ calculateAccuracy()
→ calculateLevelFromXP()
→ Calculate XP
→ Update best streak
→ Update best score
→ Merge mastered skills / words / categories
```

Important:

```text
XP is progress, not currency.
No XP deduction for mistakes.
```

#### Merge Cumulative Progress Flow

```text
Load existing cumulative progress
→ mergeProgress()
→ total_sessions + 1
→ total_correct += round total_correct
→ total_attempts += round total_attempts
→ xp += xp_earned
→ level = calculateLevelFromXP(xp)
→ best_streak = max(old, round)
→ best_score = max(old, round)
→ update game_specific_stats
→ prepare user_game_progress upsert
```

#### Session Logging / Achievements Flow

```text
Create session record if supported
→ Save user_game_sessions
→ Check achievement rules if supported
→ Unlock user_achievements if earned
→ Continue save flow
```

Important:

```text
Session logging and achievements should not block cumulative progress save.
```

#### Save / Upsert Flow

```text
Attempt Supabase Upsert
→ Save user_game_progress
→ Save user_game_sessions if supported
→ Save user_achievements if unlocked
→ Return ProgressSaveResult
→ Save Success?
```

If yes:

```text
status = saved
→ Show “Progress saved.”
```

If no:

```text
status = sync_later / error_soft
→ Start Fail-Soft Save Flow
```

#### Fail-Soft Save Flow

```text
Supabase save fails
→ Do not crash game
→ Preserve local round summary
→ Do not expose raw database error to student
→ Log developer error if logging exists
→ Return status = sync_later
→ Shared Game Shell shows “Progress will sync when available.”
→ Quiet retry if supported
```

Avoid showing:

```text
Save failed!
Error!
Progress lost!
Database error!
```

#### Shared Game Shell Status Flow

```text
Progress Layer returns ProgressSaveResult
→ Shared Game Shell receives status
```

Saving:

```text
Show “Saving progress...”
```

Saved:

```text
Show “Progress saved.”
```

Sync later:

```text
Show “Progress will sync when available.”
```

Always:

```text
Keep Play Again available
Keep Return to Gaming available
Preserve round summary
```

#### Settings / Preferences Save Flow

```text
User changes setting
→ Shared Game Shell / Keyboard Coach updates local setting
→ Save preference if supported
→ Preference saved?
```

If yes:

```text
Show “Preference saved.”
```

If no:

```text
Continue locally
→ Show “Preference will sync when available.”
```

Settings examples:

```text
sound_enabled
reduced_motion
high_contrast
keyboardCoachMode
largerTargets
slowerMode
```

#### RLS / Privacy Flow

```text
Authenticated Request
→ Supabase RLS Policy
→ auth.uid() = user_id?
```

If yes:

```text
Allow select/insert/update own rows
```

If no:

```text
Deny access
```

Guardrails:

```text
No public leaderboard
No chat
No public child progress
No unnecessary personal info
No raw errors shown to students
```

### Codex Usage

Codex should use this diagram to understand that Supabase Progress Layer is:

* shared
* backend/service oriented
* connected to Shared Game Shell status UI
* responsible for progress loading and saving
* responsible for normalizing round results
* responsible for cumulative progress merging
* XP/level aware
* settings/preference aware where supported
* RLS/privacy aware
* fail-soft on backend failure
* not responsible for gameplay logic
* not responsible for public/social features

---

## 7. `animation-notes.md`

### File Path

```text
/assets/skills/shared/supabase-progress-layer/animation-notes.md
```

### Purpose

Defines Supabase Progress Layer frontend motion and status-transition rules.

This file should explain:

* progress-loading indicators
* save-status transitions
* saved confirmation
* sync-later/fail-soft display
* XP/level progress animation
* settings-save status animation
* developer/internal error visibility rules
* reduced-motion rules
* performance rules

### Expected Animation Concepts

Supabase Progress Layer animation should be:

* calm
* short
* readable
* optional
* low-distraction
* accessibility-aware
* consistent across games

Allowed:

```text
loading spinner
soft save-status fade
gentle checkmark appearance
sync-later cloud icon fade
progress bar fill
settings saved chip transition
quiet developer/internal log indicator
```

Avoid:

```text
screen shake
red alert banners
harsh flashing
casino reward animations
coin/gem/cash effects
scary database error visuals
blocking failure modals
full-screen failure states
```

### Reduced Motion

Reduced motion should:

* reduce or replace spinners
* reduce progress bar animation
* remove pulsing status indicators
* use static icons and text
* keep save status clear

---

## 8. `/reference/`

### Folder Path

```text
/assets/skills/shared/supabase-progress-layer/reference/
```

### Purpose

Stores supporting visual references, earlier drafts, alternate designs, screenshots, and future backend-flow experiments.

This folder is for **reference material only**.

Assets in this folder should not automatically be treated as active implementation assets.

### Suggested Contents

```text
ui-state-sheet-draft.png
interaction-state-diagram-draft.png
save-status-reference.png
rls-privacy-reference.png
xp-level-progress-reference.png
settings-save-reference.png
fail-soft-error-reference.png
supabase-schema-reference.png
shared-game-shell-save-status-example.png
```

### Important

Reference assets should support future iteration without overriding:

```text
/assets/skills/shared/supabase-progress-layer/ui-state-sheet.png
/assets/skills/shared/supabase-progress-layer/interaction-state-diagram.png
/docs/skills-games/shared-systems/supabase-progress-layer-spec.md
/docs/skills-games/shared-systems/refinement-prompt/supabase-progress-layer-refinement-prompt.md
/docs/skills-games/initial-build-prompts/Supabase-database-schema-migrations-RLS-policies-and-backend-integration-layer.md
```

---

## 9. Active Asset Summary

Current active Supabase Progress Layer asset package:

```text
/assets/skills/shared/supabase-progress-layer/ui-state-sheet.png
/assets/skills/shared/supabase-progress-layer/interaction-state-diagram.png
/assets/skills/shared/supabase-progress-layer/asset-manifest.md
```

Recommended next shared asset files:

```text
/assets/skills/shared/supabase-progress-layer/animation-notes.md
/assets/skills/shared/supabase-progress-layer/reference/README.md
```

No `background.png` is needed because Supabase Progress Layer is not a game environment.

No `sprite-sheet.png` is required for MVP because Supabase Progress Layer can be implemented with UI components, status chips, service helpers, database migrations, RLS policies, and typed progress utilities.

Optional future visual reference assets may be created if needed.

---

## 10. Asset Usage Rules for Codex

When using these assets, Codex should:

* preserve existing project architecture
* use the existing Supabase auth/session/profile architecture
* avoid duplicate auth/profile systems
* avoid duplicate progress backends
* use Supabase Progress Layer as one shared system
* use stable `game_key` values
* use lowercase snake_case for game keys
* allow games to submit round results
* keep cumulative progress merging in the shared layer
* return typed save statuses
* allow Shared Game Shell to display save status
* fail softly if saving fails
* preserve local round summary if save fails
* avoid showing raw database errors to students
* protect child progress through RLS
* avoid unnecessary child personal information
* use XP as educational progress, not currency

Codex should not:

* rebuild the app
* create a new auth system
* replace Supabase Auth
* create a duplicate profile table
* create a separate progress system per game
* expose public child progress
* create public leaderboards
* add chat/messaging
* add monetization
* add coins/gems/cash visuals
* add wallet/store/currency logic
* deduct XP for mistakes
* show scary backend errors to students
* use shame-based progress labels

---

## 11. Visual Consistency Rules

Supabase Progress Layer UI states should visually use:

* deep navy/slate system framing
* sky blue loading states
* teal active/save states
* lime success states
* warm orange sync-later/fail-soft states
* soft purple settings/preference states
* gray developer/internal logging states
* deep blue shield/privacy states
* rounded panels
* readable labels
* large touch-friendly controls where relevant
* subtle shadows
* calm modern edtech styling

Avoid:

* red alert banners
* scary database icons
* raw SQL/database error displays in student UI
* cluttered status UI
* hard-to-read labels
* tiny status text
* coin/cash/gem styling
* public leaderboard/ranking visuals
* chat/social visuals
* punitive warning styling

---

## 12. Shared System Ownership Rules

The game owns:

```text
game-specific gameplay logic
game-specific scoring details
game-specific educational outcomes
game-specific round state
game-specific completion data
game-specific input handling
```

The Supabase Progress Layer owns:

```text
progress loading
progress saving
round result normalization
XP persistence
level calculation
accuracy calculation
cumulative progress merging
best score / best streak updates
session logging if supported
achievement saving if supported
settings/preference persistence if supported
fail-soft save behavior
typed save result return
```

The Shared Game Shell owns:

```text
save status display
round summary wrapper
saving/saved/sync-later messages
Play Again / Return to Gaming actions
student-facing fail-soft copy
```

Important:

```text
Games submit round results.
Progress Layer merges and saves.
Shared Game Shell displays save status.
```

---

## 13. Game Key Rules

Every game should use a stable `game_key`.

Recommended game keys:

```text
droplets
word_storm
keyboard_expedition
code_keys_workshop
rhythm_row_typing
math_key_quest
typing_meteor_defense
word_builder_farm
shape_shifter
discovery_trails
memory_match
precision_painter_studio
target_tracker_adventure
bug_trail_maze
galaxy_click_command
shakerz
cipher_quest
circuit_builder_lab
gravity_workshop
story_sort
```

Rules:

```text
Use lowercase snake_case for game_key.
Do not use route paths as keys.
Do not use display titles as keys.
Do not change game_key after progress exists.
Map route paths to game_key through shared game metadata.
```

---

## 14. Progress Data Rules

Progress data should be educational, neutral, and privacy-safe.

Allowed fields include:

```text
user_id
student_id if existing architecture supports it
game_key
grade_level
xp
level
score
accuracy
total_correct
total_attempts
duration_seconds
best_streak
best_score
mastered_skills
mastered_categories
mastered_words
game_specific_stats
settings_used
created_at
updated_at
```

Avoid storing:

```text
freeform child chat
student-to-student messages
sensitive notes
medical/diagnostic labels
shame-based performance labels
unnecessary behavior labels
private family details
raw personally identifying details inside game stats
```

---

## 15. Save Status Rules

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

If a save fails:

```text
continue locally
preserve round summary
return sync_later or error_soft
allow Shared Game Shell to show fail-soft copy
quiet retry if supported
do not interrupt gameplay
```

---

## 16. XP / Level Rules

XP is competency/progress, not currency.

Allowed:

```text
XP
Level
Skill Progress
Mastery
Achievement
Skill growth
```

Avoid:

```text
coins
money
gems
wallet
store
purchase
cash
currency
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

## 17. Settings / Preference Rules

Settings may include:

```text
sound_enabled
reduced_motion
high_contrast
show_keyboard_guide
keyboardCoachMode
keyboardCoachShowHomeRow
keyboardCoachShowFingerGuidance
keyboardCoachShowPathHint
largerTargets
largerLetters
slowerMode
reducedSimultaneousTargets
preferred_grade
```

Recommended separation:

```text
progress helpers save performance/skill data
preference helpers save user settings
```

If current code stores progress and settings together, follow existing project conventions and avoid duplicate structures.

Settings save should also fail softly:

```text
Preference saved.
Preference will sync when available.
```

---

## 18. RLS / Privacy Rules

Supabase Progress Layer must respect RLS/privacy requirements.

Core rule:

```text
auth.uid() = user_id
```

Users should be able to:

```text
select their own rows
insert their own rows
update their own rows
```

Users should not be able to:

```text
read another user's rows
update another user's rows
access public child progress
query leaderboard-style progress
```

Guardrails:

```text
No public access
No anonymous access unless existing app intentionally supports it
No public leaderboards
No chat
No student-to-student messaging
No public child progress
No unnecessary personal information
```

If parent/teacher access is later added, follow an explicit relationship/assignment model rather than opening progress publicly.

---

## 19. Schema / Migration Rules

If migrations are needed, they should include:

```text
safe table creation
indexes
unique constraints
RLS enablement
RLS policies
updated_at triggers if appropriate
comments/TODOs for future expansion
```

Avoid:

```text
destructive migrations
dropping existing tables
renaming production tables without review
duplicating existing profile tables
creating unrelated auth structures
open public policies
```

Use existing Supabase patterns from the project.

---

## 20. Guardrails

Do not add:

* new auth system
* duplicate profile table
* duplicate progress backend
* separate per-game progress systems
* public leaderboard
* chat/messaging
* student-to-student communication
* monetization
* store/shop schema
* wallet/balance fields
* coin/gem/cash systems
* currency language
* XP deduction for mistakes
* shame-based progress labels
* scary database errors
* raw database errors shown to students
* unnecessary child personal information

---

## 21. Promotion Rule

If a reference asset becomes the chosen active asset, copy or rename it into the parent folder.

Example:

From:

```text
/assets/skills/shared/supabase-progress-layer/reference/ui-state-sheet-draft.png
```

Promote to:

```text
/assets/skills/shared/supabase-progress-layer/ui-state-sheet.png
```

Then update this manifest to reflect the active asset.

---

## 22. Final Implementation Note

The Supabase Progress Layer asset package is designed to help Codex refine the existing Skills module with a reusable progress persistence system.

The final system should:

* use existing Supabase Auth/session/profile architecture
* avoid duplicate auth/profile/progress systems
* provide one shared progress layer
* support stable game_key values
* load progress by user/student/game
* save round results
* update XP and levels
* update accuracy, best score, and best streak
* store game-specific stats
* support session logging if appropriate
* support achievements if appropriate
* support settings/preferences if appropriate
* use safe RLS policies
* return typed save statuses to Shared Game Shell
* fail softly if saving fails
* preserve round summary after save failure
* avoid raw database errors in student UI
* avoid monetization, public social systems, chat, harsh punishment, and shame-based patterns

````

