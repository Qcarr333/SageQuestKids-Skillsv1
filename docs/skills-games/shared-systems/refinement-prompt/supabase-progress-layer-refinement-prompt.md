Absolutely. This refined prompt should go here:

```text
/docs/skills-games/shared-systems/refinement-prompt/supabase-progress-layer-refinement-prompt.md
```

This prompt builds on your original Supabase database/schema/RLS/backend integration prompt, which already established the core requirements: no new auth system, no duplicate profile structure, child-safe progress storage, no public leaderboard/chat/monetization/currency systems, reusable Supabase services, RLS policies, XP helpers, achievements, settings, and fail-soft save behavior. 

Copy/paste-ready content:

````markdown
# Supabase Progress Layer Refinement Prompt

**File:** `/docs/skills-games/shared-systems/refinement-prompt/supabase-progress-layer-refinement-prompt.md`  
**System:** Supabase Progress Layer  
**Module:** Sage Quest Kids – Skills  
**Prompt Type:** Codex refinement prompt  
**Purpose:** Refine or create the shared Supabase-backed progress, XP, session, settings, and fail-soft persistence layer used by all Skills Module games.

---

## Codex Prompt

You are working inside the existing Sage Quest Kids application.

Goal:

Refine or create the shared **Supabase Progress Layer** using the available Supabase Progress Layer spec, the existing Supabase schema/integration prompt, and the current app architecture.

The Supabase Progress Layer is **not** a game.

It is the shared backend/service layer that all Skills Module games should use for:

- loading progress
- saving round results
- updating XP
- calculating levels
- updating accuracy
- updating streaks
- storing game-specific stats
- storing session records if supported
- storing shared settings/preferences if supported
- returning save status to the Shared Game Shell
- failing softly if Supabase is unavailable

---

## Important Architecture Rules

Do not rebuild the entire app.

Do not create a new authentication system.

Do not replace Supabase Auth.

Do not create a duplicate user profile system.

Do not create a separate game-progress backend if one already exists.

Do not create public leaderboards.

Do not create student-to-student messaging.

Do not create monetization systems.

Do not create store/shop schema.

Do not create currency systems.

Do not store unnecessary child personal information.

Use existing Supabase client utilities, profile/session helpers, auth/session helpers, and game/progress helpers where available.

If similar tables, helpers, or schemas already exist, inspect and refine them instead of duplicating them.

---

## Primary Specs / Source Files

Use these implementation references:

```text
/docs/skills-games/shared-systems/supabase-progress-layer-spec.md
/docs/skills-games/initial-build-prompts/Supabase-database-schema-migrations-RLS-policies-and-backend-integration-layer.md
````

The original Supabase backend prompt established these required concepts:

* `user_game_progress`
* `user_game_sessions`
* `user_achievements`
* `user_settings`
* optional future `assignment_progress`
* optional future `learning_skill_mastery`
* RLS policies using `auth.uid()`
* reusable service layer
* XP helper utilities
* achievement helper utilities
* settings helper utilities
* fail-soft save behavior
* future Reading / Math / Coding / Gaming module compatibility

Preserve those goals, but align implementation with the existing codebase and current Skills Module structure.

---

## Primary Objective

Create one reusable progress layer that all Skills games can use.

The progress layer should support:

* cumulative progress per user/student/game
* session-level records where supported
* XP and level progression
* accuracy and attempts
* best score
* best streak
* mastered skills/categories/words/keys
* game-specific stats
* accessibility/settings usage when useful
* safe Supabase save attempts
* fail-soft fallback behavior
* save status values for the Shared Game Shell

---

## Core Product Rule

Every Skills game should use the shared Supabase Progress Layer for progress-related actions.

Games should not implement isolated Supabase persistence logic.

The game owns:

```text
game-specific scoring details
game-specific educational stats
game-specific round state
game-specific mastery signals
game-specific gameplay logic
```

The Supabase Progress Layer owns:

```text
progress loading
progress saving
XP persistence
accuracy persistence
streak persistence
session persistence if available
settings/preference coordination if available
fail-soft save behavior
shared progress normalization
consistent game_key usage
```

---

## Supported Games

Support all Skills games:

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

Use lowercase `snake_case` for `game_key`.

Do not use display names as keys.

Do not use route paths as keys.

Do not change a `game_key` after progress exists.

---

## Route / Game Key Mapping

Routes may use kebab-case while `game_key` uses snake_case.

Examples:

```text
/gaming/droplets → droplets
/gaming/word-storm → word_storm
/gaming/code-keys-workshop → code_keys_workshop
/gaming/gravity-workshop → gravity_workshop
```

Map routes and keys through shared game metadata if available.

---

## Required Backend Concepts

Create, refine, or align with existing structures for:

```text
user_game_progress
user_game_sessions
user_achievements
user_settings
```

Optional future-ready support:

```text
assignment_progress
learning_skill_mastery
```

Important:

Before creating new tables, inspect existing schema patterns and avoid duplicating concepts that already exist.

If the current app already has equivalent tables with different names, use or adapt the existing names.

---

## Data Privacy Rules

This is a K–5 educational application.

Do not store unnecessary personal information.

Do not store:

```text
freeform child chat
student-to-student messages
sensitive notes
medical/diagnostic labels
shame-based performance labels
unnecessary behavior labels
private family details
```

Allowed educational progress fields include:

```text
game_key
grade_level
xp
level
score
accuracy
attempts
correct answers
duration
streak
mastered skills
skill categories
settings used
game-specific completion stats
```

Use neutral educational language.

---

## Suggested Tables

### 1. `user_game_progress`

Purpose:

Stores persistent cumulative progress per user/student per game.

Recommended conceptual columns:

```text
id uuid primary key
user_id uuid references auth.users
student_id uuid nullable if app supports child profiles
game_key text
grade_level text
xp integer default 0
level integer default 1
best_score integer default 0
total_sessions integer default 0
total_correct integer default 0
total_attempts integer default 0
accuracy numeric default 0
current_difficulty text nullable
best_streak integer default 0
unlocked_badges jsonb default []
mastered_skills jsonb default []
mastered_categories jsonb default []
mastered_words jsonb default []
game_specific_stats jsonb default {}
created_at timestamptz default now()
updated_at timestamptz default now()
```

Recommended constraint:

```text
unique(user_id, game_key)
```

If the application supports multiple students per parent account, consider whether the uniqueness should be:

```text
unique(student_id, game_key)
```

or:

```text
unique(user_id, student_id, game_key)
```

Use the existing app’s student/profile model.

Do not guess blindly.

---

### 2. `user_game_sessions`

Purpose:

Stores individual gameplay sessions or rounds for analytics and progress history.

Recommended conceptual columns:

```text
id uuid primary key
user_id uuid references auth.users
student_id uuid nullable
game_key text
grade_level text
score integer nullable
xp_earned integer default 0
accuracy numeric default 0
duration_seconds integer nullable
total_correct integer nullable
total_attempts integer nullable
session_data jsonb default {}
created_at timestamptz default now()
```

Session data examples:

```text
streaks
typed_words
tracking_accuracy
puzzle_completion_time
mistakes
settings_used
keyboard_coach_mode
assist_mode_used
```

Do not store unnecessary personal information.

---

### 3. `user_achievements`

Purpose:

Stores unlocked milestones and badges.

Recommended conceptual columns:

```text
id uuid primary key
user_id uuid references auth.users
student_id uuid nullable
achievement_key text
achievement_name text
description text nullable
unlocked_at timestamptz default now()
metadata jsonb default {}
```

Examples:

```text
first_game_completed
typing_streak_10
dragdrop_master
tracking_accuracy_90
keyboard_home_row_practice
```

Achievement language should be mastery/progress based, not currency based.

---

### 4. `user_settings`

Purpose:

Stores accessibility and gameplay preferences.

Recommended conceptual columns:

```text
id uuid primary key
user_id uuid references auth.users
student_id uuid nullable
sound_enabled boolean default true
reduced_motion boolean default false
show_keyboard_guide boolean default true
preferred_grade text nullable
accessibility_settings jsonb default {}
created_at timestamptz default now()
updated_at timestamptz default now()
```

Settings may include:

```text
keyboardCoachMode
keyboardCoachShowHomeRow
keyboardCoachShowFingerGuidance
keyboardCoachShowPathHint
highContrast
largerTargets
largerLetters
slowerMode
reducedSimultaneousTargets
```

If settings already exist elsewhere, align to that instead of creating duplicates.

---

### Optional Future Table: `assignment_progress`

Purpose:

Supports parent/teacher assignments later.

Do not overbuild assignment logic for MVP.

Recommended conceptual columns:

```text
id uuid primary key
user_id uuid references auth.users
student_id uuid nullable
assignment_id uuid or text
module_key text
progress_percent numeric default 0
completed boolean default false
score integer nullable
submitted_at timestamptz nullable
metadata jsonb default {}
```

---

### Optional Future Table: `learning_skill_mastery`

Purpose:

Tracks educational mastery by skill category.

Recommended conceptual columns:

```text
id uuid primary key
user_id uuid references auth.users
student_id uuid nullable
skill_key text
mastery_score numeric default 0
last_practiced_at timestamptz
metadata jsonb default {}
```

Examples:

```text
keyboard_home_row
mouse_drag_control
mouse_tracking_precision
vocabulary_context_clues
multiplication_facts
coding_sequences
```

For MVP, this may be deferred or safely stubbed.

---

## RLS Policy Requirements

Implement safe Row Level Security.

Requirements:

```text
Users can only read their own rows.
Users can only insert their own rows.
Users can only update their own rows.
No public access.
No anonymous access unless the existing app intentionally supports it.
Parents/teachers are not implemented yet.
Future expansion should be possible.
```

Recommended policy pattern:

```sql
auth.uid() = user_id
```

If student/parent relationships exist, align with existing policies.

Do not create open public policies.

Do not expose child progress publicly.

Do not create leaderboard-style public read policies.

---

## Migration Requirements

Create safe migration files if required.

Migration should include:

* table creation
* indexes
* unique constraints
* RLS enablement
* RLS policies
* updated_at triggers if appropriate
* no destructive operations

Avoid destructive migrations.

Do not drop existing tables.

Do not rename existing production tables without explicit review.

Use `create table if not exists` where appropriate.

Use safe `alter table` patterns.

Add comments/TODOs for future parent/teacher/assignment expansion.

---

## Recommended Indexes

Recommended indexes where applicable:

```text
user_game_progress(user_id)
user_game_progress(game_key)
user_game_progress(user_id, game_key)

user_game_sessions(user_id)
user_game_sessions(game_key)
user_game_sessions(created_at)

user_achievements(user_id)
user_achievements(achievement_key)

user_settings(user_id)
```

If `student_id` is used:

```text
index on student_id
index on student_id, game_key
```

---

## Service Layer Requirements

Create or refine reusable services/helpers.

Suggested service modules:

```text
gameProgressService
gameSessionService
achievementService
xpService
userSettingsService
```

Suggested functions:

```ts
getUserGameProgress(userId: string, gameKey: string)
saveUserGameProgress(userId: string, gameKey: string, progressData)
saveGameRoundResult(userId: string, roundResult)
createGameSession(sessionData)
awardXP(userId: string, gameKey: string, amount: number, reason: string)
calculateLevelFromXP(xp: number)
calculateAccuracy(totalCorrect: number, totalAttempts: number)
unlockAchievement(userId: string, achievementKey: string)
getUserSettings(userId: string)
saveUserSettings(userId: string, settings)
```

Adapt names and paths to the existing project style.

---

## Suggested File Structure

Adapt to existing project structure.

Possible paths:

```text
/lib/skills/progress/getGameProgress.ts
/lib/skills/progress/saveGameProgress.ts
/lib/skills/progress/saveRoundResult.ts
/lib/skills/progress/createGameSession.ts
/lib/skills/progress/mergeProgress.ts
/lib/skills/progress/calculateXP.ts
/lib/skills/progress/calculateLevel.ts
/lib/skills/progress/calculateAccuracy.ts
/lib/skills/progress/types.ts
/hooks/skills/useGameProgress.ts
/services/skills/gameProgressService.ts
/services/skills/userSettingsService.ts
```

If similar files exist, refine them.

Do not duplicate helpers.

---

## Shared TypeScript Types

Use or adapt these types.

```ts
type SaveStatus = "idle" | "saving" | "saved" | "sync_later" | "error_soft";

type SkillGameRoundResult = {
  game_key: string;
  grade_level?: string;
  xp_earned: number;
  score?: number;
  total_correct?: number;
  total_attempts?: number;
  accuracy?: number;
  streak?: number;
  duration_seconds?: number;
  difficulty?: string;
  mastered_categories?: string[];
  mastered_words?: string[];
  mastered_skills?: string[];
  assist_mode_used?: boolean;
  keyboard_coach_used?: boolean;
  game_specific_stats?: Record<string, unknown>;
};

type SkillGameProgress = {
  user_id: string;
  student_id?: string;
  game_key: string;
  grade_level?: string;
  xp: number;
  level?: number;
  best_score?: number;
  total_sessions: number;
  total_correct: number;
  total_attempts: number;
  accuracy?: number;
  current_difficulty?: string;
  best_streak?: number;
  mastered_categories?: string[];
  mastered_words?: string[];
  mastered_skills?: string[];
  game_specific_stats?: Record<string, unknown>;
  created_at?: string;
  updated_at?: string;
};

type ProgressSaveResult = {
  success: boolean;
  status: SaveStatus;
  data?: SkillGameProgress;
  error?: unknown;
};
```

---

## Save Flow

When a game completes a round:

```text
Game completes round
→ Build SkillGameRoundResult
→ Shared Game Shell sets saveStatus = "saving"
→ Send result to Supabase Progress Layer
→ Normalize stats
→ Calculate XP / accuracy / streak updates
→ Create session record if supported
→ Merge into cumulative progress
→ Attempt Supabase save/upsert
→ Return ProgressSaveResult
→ Shared Game Shell displays save status
```

Save status values:

```ts
type SaveStatus = "idle" | "saving" | "saved" | "sync_later" | "error_soft";
```

---

## Fail-Soft Save Behavior

If Supabase save fails:

```text
do not crash the game
do not erase round summary
do not lose local display data
do not expose raw database errors to the student
continue locally
return status: "sync_later" or "error_soft"
show “Progress will sync when available.”
quietly retry if existing architecture supports it
```

Allowed message:

```text
Progress will sync when available.
```

Avoid:

```text
Save failed!
Error!
Progress lost!
Database error!
```

---

## Local Fallback Behavior

For MVP, local fallback may be simple.

Options:

```text
hold current round summary in memory
store pending result in local state
optionally use localStorage only if project standards allow
retry save when user continues or returns later
```

Do not overbuild a complex offline sync queue unless already present.

---

## XP System Rules

XP is competency/progress, not currency.

Allowed language:

```text
XP
Level
Mastery
Progress
Achievement
Skill growth
```

Avoid:

```text
Coins
Money
Gems
Store
Wallet
Purchase
Cash
Currency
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

## Level Calculation

Use existing level calculation if present.

Otherwise use the original backend prompt’s suggested thresholds:

```text
Level 1: 0 XP
Level 2: 100 XP
Level 3: 250 XP
Level 4: 500 XP
Level 5: 850 XP
Level 6: 1300 XP
Level 7: 1850 XP
Level 8: 2500 XP
Level 9: 3250 XP
Level 10: 4100 XP
```

Create or refine:

```ts
calculateLevelFromXP(xp)
```

If the codebase already uses a different XP curve, preserve consistency.

---

## Accuracy Calculation

Use:

```ts
function calculateAccuracy(totalCorrect: number, totalAttempts: number): number {
  if (totalAttempts <= 0) return 0;
  return Math.round((totalCorrect / totalAttempts) * 100);
}
```

Avoid shame-based presentation of accuracy.

The data layer calculates; the UI frames it kindly.

---

## Progress Merge Logic

When merging a round result into cumulative progress:

```text
new total_sessions = old total_sessions + 1
new total_correct = old total_correct + round total_correct
new total_attempts = old total_attempts + round total_attempts
new accuracy = total_correct / total_attempts
new xp = old xp + xp_earned
new level = calculateLevelFromXP(new xp)
new best_score = max(old best_score, round score)
new best_streak = max(old best_streak, round streak)
merge mastered categories/words/skills without duplicates
merge/update game_specific_stats carefully
updated_at = now
```

Game-specific stats should not accidentally overwrite useful cumulative stats unless intended.

Use explicit merge behavior.

---

## Game-Specific Stats Examples

### Droplets

```ts
game_specific_stats: {
  words_completed: number;
  typing_speed?: number;
  phonics_accuracy?: number;
  combo_chain_length?: number;
  average_response_time?: number;
  keyboard_coach_used?: boolean;
  keyboard_coach_mode?: string;
  pronunciation_plays?: number;
  missed_droplets?: number;
  assist_mode_used?: boolean;
}
```

### Word Storm

```ts
game_specific_stats: {
  words_typed: number;
  words_per_minute?: number;
  longest_word?: string;
  missed_words?: number;
  keyboard_coach_mode?: string;
}
```

### Memory Match

```ts
game_specific_stats: {
  matches_found: number;
  total_pairs: number;
  turns_used: number;
  time_seconds?: number;
  category?: string;
}
```

### Gravity Workshop

```ts
game_specific_stats: {
  attempts_used: number;
  goal_reached: boolean;
  objects_placed: number;
  simulation_runs: number;
  puzzle_level?: string;
}
```

### Shakerz

```ts
game_specific_stats: {
  targets_clicked: number;
  accuracy?: number;
  scenario_completed?: boolean;
  reaction_events_triggered?: number;
}
```

---

## Shared Game Shell Integration

The Shared Game Shell should receive save statuses from this layer.

Example:

```ts
setSaveStatus("saving");

const result = await saveGameRoundResult(userId, roundResult);

if (result.success) {
  setSaveStatus("saved");
} else {
  setSaveStatus("sync_later");
}
```

The shell displays:

```text
Saving progress...
Progress saved.
Progress will sync when available.
```

---

## Keyboard Coach Integration

Keyboard Coach usage may be included in game-specific stats:

```ts
game_specific_stats: {
  keyboard_coach_used: true,
  keyboard_coach_mode: "full"
}
```

Keyboard Coach preferences should use settings/preference helpers, not round-result data, unless only recording usage for analytics.

---

## Settings / Preferences Integration

Settings may include:

```text
sound_enabled
reduced_motion
show_keyboard_guide
preferred_grade
keyboardCoachMode
keyboardCoachShowHomeRow
keyboardCoachShowFingerGuidance
keyboardCoachShowPathHint
highContrast
largerTargets
largerLetters
slowerMode
reducedSimultaneousTargets
```

Recommended separation:

```text
progress helpers save performance/skill data
preference helpers save user settings
```

If current project stores them together, follow existing conventions.

---

## Achievement Integration

Achievements should be safe, educational, and optional.

Allowed examples:

```text
first_game_completed
typing_streak_10
dragdrop_master
tracking_accuracy_90
keyboard_home_row_practice
```

Avoid:

```text
cash_reward
coin_collector
rich_player
leaderboard_rank
winner_over_others
```

Achievements should not require public comparison.

---

## Session Logging

If `user_game_sessions` exists or is created, save a session record when a round completes.

Session record may include:

```text
game_key
grade_level
score
xp_earned
accuracy
duration_seconds
session_data
created_at
```

For MVP:

```text
cumulative progress is more important than detailed session analytics
```

Do not overbuild session analytics if not needed yet.

---

## Future Module Compatibility

Keep the layer useful for:

```text
Reading
Math
Coding
Gaming / Skills
AI tutor analytics later
parent dashboard later
teacher assignment integration later
```

Add TODO comments where appropriate.

Do not implement full parent/teacher dashboards yet.

Do not implement AI tutor analytics yet.

Do not block standalone practice if assignment context does not exist.

---

## Error Handling

All Supabase errors should be handled calmly.

When a Supabase call fails:

```text
log error for developer review if logging exists
return success: false
return status: "sync_later" or "error_soft"
do not throw uncaught error into UI
do not expose raw errors to students
preserve local round data
allow Shared Game Shell to show fail-soft copy
```

---

## Code Quality Requirements

Keep implementation:

```text
simple
maintainable
typed
easy to query
safe for children
compatible with future modules
compatible with existing Supabase auth/session architecture
```

Use TypeScript interfaces if the project uses TypeScript.

Avoid unnecessary dependencies.

Add comments where future systems may connect.

---

## Guardrails

Do not add:

```text
new auth system
duplicate profile table
duplicate progress backend
public leaderboard
student messaging
store/shop schema
currency system
coin/gem/cash system
wallet/balance fields
monetization logic
raw database errors in child UI
shame-based progress labels
unnecessary child personal information
```

---

## MVP Acceptance Criteria

Supabase Progress Layer is acceptable when:

* it can load progress for a user/game
* it can save a round result
* it can update cumulative XP
* it can calculate/update level
* it can calculate/update accuracy
* it can update best streak and best score
* it can store game-specific stats
* it can create a session record if supported
* it can save settings if supported
* it returns save statuses to Shared Game Shell
* it fails softly when Supabase save is unavailable
* it preserves local round summary data after save failure
* it uses existing profile/progress architecture
* it avoids duplicate auth/profile/progress systems
* it avoids monetization, public social systems, chat, harsh punishment, and shame-based progress language

---

## Testing Checklist

After implementation, run the project’s existing lint/type/build/test commands if available.

Verify:

### Schema / Migration

* [ ] Tables create safely if needed.
* [ ] Existing schema is not destructively changed.
* [ ] Required indexes exist.
* [ ] Unique constraints prevent duplicate cumulative progress rows.
* [ ] `updated_at` is maintained if supported.
* [ ] Migration can run safely on an existing project.

### RLS

* [ ] RLS is enabled on progress/session/settings/achievement tables.
* [ ] Users can select their own rows.
* [ ] Users can insert their own rows.
* [ ] Users can update their own rows.
* [ ] Users cannot read another user’s rows.
* [ ] Users cannot update another user’s rows.
* [ ] No public policies expose child progress.

### Services

* [ ] `getUserGameProgress` works.
* [ ] `saveUserGameProgress` or equivalent works.
* [ ] `saveGameRoundResult` works.
* [ ] `createGameSession` works or is safely stubbed.
* [ ] `awardXP` works or is represented inside round save.
* [ ] `calculateLevelFromXP` works.
* [ ] `calculateAccuracy` works.
* [ ] `getUserSettings` works or is safely stubbed.
* [ ] `saveUserSettings` works or is safely stubbed.

### Fail-Soft Behavior

* [ ] Supabase save failure does not crash game.
* [ ] Round summary remains visible.
* [ ] Shared Game Shell can display “Progress will sync when available.”
* [ ] Raw database error is not shown to student.
* [ ] Local progress display remains intact.

### Game Integration

* [ ] Droplets can save round result.
* [ ] Shared Game Shell receives save status.
* [ ] Keyboard Coach usage can be included in game stats.
* [ ] Other Skills games can call the same helpers.
* [ ] Game-specific stats do not break shared progress shape.

### Guardrails

* [ ] No new auth/profile system.
* [ ] No duplicate progress backend.
* [ ] No coins/gems/cash concepts.
* [ ] No public leaderboard.
* [ ] No chat/messaging.
* [ ] No harsh failure copy.
* [ ] No XP deduction for mistakes.
* [ ] No unnecessary child personal data is stored.

If any commands fail, summarize:

1. what failed
2. why it failed
3. what was fixed
4. what still needs human review

---

## Deliverable

Deliver a refined working Supabase Progress Layer that:

* aligns with the existing Supabase auth/session/profile architecture
* supports reusable game progress persistence
* supports XP and level progression
* supports game session logging if appropriate
* supports user settings/preferences if appropriate
* supports achievements if appropriate
* includes safe RLS policies if migrations are needed
* integrates with Shared Game Shell save status
* supports Droplets first
* can be reused by all Skills games
* avoids duplicate auth/profile/progress systems
* avoids monetization, public social systems, chat, harsh punishment, and shame-based patterns

```
```
