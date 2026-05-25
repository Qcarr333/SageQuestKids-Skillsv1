````markdown
# Supabase Progress Layer Spec

**System:** Supabase Progress Layer  
**Module:** Sage Quest Kids – Skills  
**Type:** Shared Backend / Progress / XP / Persistence System  
**Status:** Shared system planning and Codex refinement spec  
**Primary Purpose:** Provide one reusable progress-saving and retrieval pattern for all Skills Module games.

---

## 1. Identity

| Field | Value |
|---|---|
| System Name | Supabase Progress Layer |
| Category | Shared Progress / Persistence System |
| Primary Location | Skills / Gaming module backend helpers |
| Used By | All Skills games and shared systems |
| Primary Purpose | Load, save, update, and summarize student game progress |
| Related Systems | Shared Game Shell, Keyboard Coach, XP/Round Summary System, Accessibility Controls, Healthy Play System |
| Backend | Supabase |

---

## 2. Purpose

The Supabase Progress Layer should give all Skills games one consistent way to:

- load student game progress
- save round results
- award XP
- update accuracy
- update streaks
- update mastered skills/categories
- save game-specific stats
- store assist/accessibility usage when needed
- fail softly if Supabase is unavailable
- avoid creating duplicate profile/progress systems

The goal is to make progress tracking consistent across all games while respecting the existing Supabase profile/student data structure.

---

## 3. Core Product Rule

Every Skills game should use the shared Supabase Progress Layer for progress-related actions.

Games should not create their own independent Supabase save logic unless there is a specific technical reason.

The game owns:

```text
game-specific scoring details
game-specific stats
game-specific round state
game-specific educational outcomes
````

The Supabase Progress Layer owns:

```text
progress loading
progress saving
XP persistence
accuracy persistence
streak persistence
round/session persistence
fail-soft save behavior
shared progress normalization
consistent game_key usage
```

---

## 4. Existing Backend Alignment

The app already has Supabase-backed profile/progress-related structures.

Do not create a separate unrelated backend system.

Prefer aligning to existing tables/helpers for:

```text
profiles
student preferences
student sessions
student rewards
student milestones
XP logs
privacy/compliance-related tables
```

If exact table names differ in the current codebase, use the existing project names.

Important:

```text
Do not create duplicate student profile tables.
Do not create duplicate auth logic.
Do not create a separate game-progress backend if one already exists.
```

---

## 5. Supported Games

The Supabase Progress Layer should support all Skills games:

```text
Droplets
Word Storm
Keyboard Expedition
Code Keys Workshop
Rhythm Row Typing
Math Key Quest
Typing Meteor Defense
Word Builder Farm
Shape Shifter
Discovery Trails
Memory Match
Precision Painter Studio
Target Tracker Adventure
Bug Trail Maze
Galaxy Click Command
Shakerz
Cipher Quest
Circuit Builder Lab
Gravity Workshop
Story Sort
```

---

## 6. Game Key Standard

Every game should use a stable `game_key`.

Recommended examples:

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
Do not change game_key after progress exists.
Do not use display titles as keys.
Do not use route paths as keys.
```

---

## 7. Route / Key Relationship

Routes may use kebab-case.

Example:

```text
Route: /gaming/droplets
game_key: droplets

Route: /gaming/word-storm
game_key: word_storm

Route: /gaming/code-keys-workshop
game_key: code_keys_workshop
```

The route and `game_key` should be mapped through shared game metadata.

---

## 8. Shared Progress Data Shape

Recommended shared progress shape:

```ts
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
  game_specific_stats?: Record<string, unknown>;
  created_at?: string;
  updated_at?: string;
};
```

Use the existing project schema where available. This type is conceptual guidance, not a demand to create a new table if one already exists.

---

## 9. Round Result Data Shape

Each game should be able to submit a round result.

```ts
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
  assist_mode_used?: boolean;
  keyboard_coach_used?: boolean;
  game_specific_stats?: Record<string, unknown>;
};
```

The shared layer should normalize this into the saved progress structure.

---

## 10. Game-Specific Stats

Each game may provide its own stats inside:

```ts
game_specific_stats: Record<string, unknown>
```

Examples:

### Droplets

```ts
game_specific_stats: {
  words_completed: number;
  typing_speed?: number;
  phonics_accuracy?: number;
  combo_chain_length?: number;
  average_response_time?: number;
  keyboard_coach_used?: boolean;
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

## 11. Recommended Helper Functions

Create or refine shared helpers similar to:

```ts
async function getUserGameProgress(userId: string, gameKey: string): Promise<SkillGameProgress | null>;

async function saveUserGameProgress(
  userId: string,
  gameKey: string,
  progressData: Partial<SkillGameProgress>
): Promise<{ success: boolean; data?: SkillGameProgress; error?: unknown }>;

async function saveGameRoundResult(
  userId: string,
  roundResult: SkillGameRoundResult
): Promise<{ success: boolean; data?: SkillGameProgress; error?: unknown }>;

async function awardGameXP(
  userId: string,
  gameKey: string,
  xpAmount: number,
  reason: string
): Promise<{ success: boolean; error?: unknown }>;

function calculateAccuracy(totalCorrect: number, totalAttempts: number): number;

function calculateLevelFromXP(xp: number): number;
```

Adapt names to existing helper patterns if present.

---

## 12. Save Flow

When a game completes a round:

```text
Game completes round
→ Build SkillGameRoundResult
→ Send result to Supabase Progress Layer
→ Normalize stats
→ Calculate XP / accuracy / streak updates
→ Attempt Supabase save
→ Return save status to Shared Game Shell
```

Save status values:

```ts
type SaveStatus = "idle" | "saving" | "saved" | "sync_later" | "error_soft";
```

The Shared Game Shell should display the returned save status.

---

## 13. Fail-Soft Save Behavior

If Supabase save fails:

```text
do not crash the game
do not erase the round summary
do not lose local display data
do not show alarming error messages
continue locally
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

## 14. Local Fallback Behavior

For MVP, local fallback may be simple.

Options:

```text
hold current round summary in memory
store pending result in local state
optionally use localStorage only if project standards allow
retry save when user continues or returns later
```

Do not overbuild a complex offline sync queue unless already present or explicitly requested.

---

## 15. XP Rules

XP should be educational progress, not currency.

Allowed:

```text
XP earned
level progress
skill progress
mastery progress
streak progress
```

Avoid:

```text
coins
gems
cash
store balance
purchasing
loot boxes
casino-style reward loops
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

Do not make XP feel like money.

---

## 16. XP Calculation Guidance

Use simple, transparent XP calculations.

Example:

```ts
type XPBreakdown = {
  baseXP: number;
  accuracyBonus?: number;
  streakBonus?: number;
  completionBonus?: number;
  assistAdjusted?: boolean;
  totalXP: number;
};
```

Guidelines:

```text
Award small XP for round participation.
Award more XP for completion.
Award modest bonus for accuracy/streak.
Do not deduct XP for mistakes.
Do not punish assist-mode usage.
```

Assist mode should not feel like a penalty.

If XP differs by assist settings, keep it subtle and avoid shame-based framing.

---

## 17. Accuracy Calculation

Use:

```ts
function calculateAccuracy(totalCorrect: number, totalAttempts: number): number {
  if (totalAttempts <= 0) return 0;
  return Math.round((totalCorrect / totalAttempts) * 100);
}
```

Accuracy should be displayed as a percentage.

Avoid showing accuracy in a way that shames younger students.

Use friendly context:

```text
Accuracy
Great effort
Keep practicing
```

---

## 18. Level Calculation

Suggested simple level system:

```ts
function calculateLevelFromXP(totalXP: number): number {
  return Math.floor(totalXP / 200) + 1;
}
```

This can be adjusted later.

Level should represent skill progress, not status over other students.

Avoid public ranking.

---

## 19. Streak Behavior

Streaks can be motivating but should not be punitive.

Track:

```text
current streak
best streak
```

If a student makes a mistake:

```text
current streak may reset
best streak remains
no XP deduction
no harsh failure language
```

Avoid:

```text
streak broken!
you lost!
failure animation
```

Use:

```text
Keep going.
Try the next one.
Nice effort.
```

---

## 20. Mastery Tracking

The progress layer may track mastery signals.

Examples:

```text
mastered_categories
mastered_words
mastered_keys
mastered_mouse_skills
mastered_math_facts
mastered_logic_patterns
```

Mastery should be based on repeated success, not one attempt.

For MVP, mastery tracking may be simple or safely stubbed.

---

## 21. Student / User Context

The progress layer should use the existing app’s user/student profile context.

Possible IDs:

```text
user_id
student_id
profile_id
classroom_id
assignment_id
```

Use whatever the existing application already supports.

Do not invent extra identity tables.

If the app supports parent/teacher assignment context, allow optional fields.

---

## 22. Assignment / Teacher Context

Future parent/teacher assignments may connect to game results.

Optional round result fields:

```ts
assignment_id?: string;
teacher_id?: string;
classroom_id?: string;
assigned_skill?: string;
```

For MVP:

```text
do not overbuild assignment logic
allow optional assignment context if already present
do not block standalone practice if no assignment exists
```

---

## 23. Privacy / Safety Rules

Do not store unnecessary personal information inside game stats.

Avoid storing:

```text
freeform chat
sensitive notes
unnecessary behavior labels
medical/diagnostic labels
shame-based skill labels
```

Use neutral educational stats.

Allowed:

```text
accuracy
attempts
duration
skill category
round result
settings used
game-specific completion stats
```

---

## 24. Supabase Upsert Guidance

Use safe upsert/update patterns.

Conceptual flow:

```ts
const existing = await getUserGameProgress(userId, gameKey);

const updatedProgress = mergeProgress(existing, roundResult);

const saved = await saveUserGameProgress(userId, gameKey, updatedProgress);
```

If project already has an upsert helper, use it.

Avoid duplicate rows for the same user/game unless the schema intentionally stores session-level records separately.

---

## 25. Session Logging

If the existing backend supports session logging, record round/session events separately from cumulative progress.

Possible session record:

```ts
type SkillGameSession = {
  user_id: string;
  student_id?: string;
  game_key: string;
  grade_level?: string;
  started_at?: string;
  ended_at?: string;
  duration_seconds?: number;
  xp_earned?: number;
  total_correct?: number;
  total_attempts?: number;
  accuracy?: number;
  game_specific_stats?: Record<string, unknown>;
};
```

For MVP, cumulative progress is more important than detailed session logs.

Do not overbuild if session tables do not exist.

---

## 26. Preference Integration

Some shared systems may save preferences:

```text
Keyboard Coach mode
sound enabled
reduced motion
high contrast
larger targets
slower mode
reduced simultaneous targets
```

The Supabase Progress Layer may coordinate with existing preference helpers, but it should not blur progress and preference concerns unnecessarily.

Recommended separation:

```text
progress helpers save performance/skill data
preference helpers save user settings
```

If current code stores them together, follow existing project conventions.

---

## 27. Shared Game Shell Integration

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

## 28. Keyboard Coach Integration

Keyboard Coach usage may be included in game-specific stats.

Example:

```ts
game_specific_stats: {
  keyboard_coach_used: true,
  keyboard_coach_mode: "full"
}
```

Keyboard Coach preferences should use preference/settings helpers, not the round-result data, unless only recording usage for analytics.

---

## 29. Healthy Play Integration

Future Healthy Play system may use progress/session data to support break reminders.

Possible fields:

```text
session_duration_seconds
rounds_played
last_break_prompt_at
```

For MVP:

```text
do not block gameplay
do not implement punitive limits
do not create scary warnings
```

---

## 30. Error Handling

All errors should be handled calmly.

When a Supabase call fails:

```text
log error for developer review if logging exists
return success: false
do not throw uncaught error into the UI
show fail-soft message through Shared Game Shell
preserve local round data
```

Avoid exposing raw database errors to children.

---

## 31. Suggested Merge Logic

When merging round result into cumulative progress:

```text
new total_sessions = old total_sessions + 1
new total_correct = old total_correct + round total_correct
new total_attempts = old total_attempts + round total_attempts
new accuracy = total_correct / total_attempts
new xp = old xp + xp_earned
new level = calculateLevelFromXP(new xp)
new best_score = max(old best_score, round score)
new best_streak = max(old best_streak, round streak)
merge mastered categories/words without duplicates
merge or update game_specific_stats carefully
updated_at = now
```

Game-specific stats should avoid destroying useful cumulative stats unless intended.

---

## 32. Suggested TypeScript Interfaces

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
  game_specific_stats?: Record<string, unknown>;
  created_at?: string;
  updated_at?: string;
};
```

---

## 33. Suggested File Structure

Adapt to the existing project.

Possible helper locations:

```text
/lib/skills/progress/getGameProgress.ts
/lib/skills/progress/saveGameProgress.ts
/lib/skills/progress/saveRoundResult.ts
/lib/skills/progress/calculateXP.ts
/lib/skills/progress/calculateLevel.ts
/lib/skills/progress/mergeProgress.ts
/hooks/skills/useGameProgress.ts
```

If similar files already exist, refine those instead.

---

## 34. Testing Checklist

### Loading

* [ ] Can load progress by user/game key.
* [ ] Missing progress returns safe default/null.
* [ ] Loading failure does not crash game.

### Saving

* [ ] Can save round result.
* [ ] Can update cumulative XP.
* [ ] Can update cumulative accuracy.
* [ ] Can update best streak.
* [ ] Can update best score.
* [ ] Can merge mastered categories/words.
* [ ] Can store game_specific_stats.
* [ ] Save returns clear status.

### Fail-Soft Behavior

* [ ] Supabase save failure does not crash game.
* [ ] Round summary remains visible.
* [ ] Shell can display “Progress will sync when available.”
* [ ] Raw database error is not shown to student.
* [ ] Local progress display remains intact.

### Game Integration

* [ ] Droplets can save round result.
* [ ] Keyboard Coach usage can be included in game stats.
* [ ] Shared Game Shell receives save status.
* [ ] Other games can use same helpers.

### Guardrails

* [ ] No new auth/profile system.
* [ ] No duplicate progress backend.
* [ ] No coins/gems/cash concepts.
* [ ] No public leaderboard.
* [ ] No chat/messaging.
* [ ] No harsh failure copy.
* [ ] No XP deduction for mistakes.

---

## 35. Codex Refinement Instruction

When using this spec with Codex, use this instruction:

```text
Refine or create the shared Supabase Progress Layer using this spec. Do not rebuild the app. Do not create a new auth system, new profile system, or duplicate progress backend. Use existing Supabase helpers, profile/student structures, XP helpers, and preferences where available. Create one reusable progress-saving pattern that all Skills games can use. Start by aligning Droplets, Shared Game Shell, and Keyboard Coach usage with this layer, then allow reuse by the remaining Skills games.
```

---

## 36. Acceptance Criteria

Supabase Progress Layer is acceptable when:

```text
it can load progress for a user/game
it can save round results
it can update XP
it can calculate/update accuracy
it can update best streak and best score
it can store game-specific stats
it returns save statuses for Shared Game Shell
it fails softly when Supabase save is unavailable
it preserves local round summary data after save failure
it uses existing profile/progress architecture
it avoids duplicate auth/profile/progress systems
it avoids monetization, public social systems, chat, harsh punishment, and shame-based progress language
```
