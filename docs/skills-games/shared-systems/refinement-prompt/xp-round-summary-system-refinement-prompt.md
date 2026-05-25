````markdown
# XP / Round Summary System Refinement Prompt

**File:** `/docs/skills-games/shared-systems/refinement-prompt/xp-round-summary-system-refinement-prompt.md`  
**System:** XP / Round Summary System  
**Module:** Sage Quest Kids – Skills  
**Prompt Type:** Codex refinement prompt  
**Purpose:** Refine or create the shared XP and round-completion summary system used by all Skills Module games.

---

## Codex Prompt

You are working inside the existing Sage Quest Kids application.

Goal:

Refine or create the shared **XP / Round Summary System** using the available XP / Round Summary System spec and the existing app architecture.

The XP / Round Summary System is **not** a standalone game.

It is a shared progress-feedback and round-completion system used by all Skills Module games to display:

- XP earned
- level progress
- accuracy
- best streak
- correct / attempts
- score when relevant
- duration when relevant
- mastery highlights when relevant
- game-specific stats
- save status
- Play Again action
- Return to Gaming action

This system should prevent every game from creating its own separate summary screen.

---

## Important Architecture Rules

Do not rebuild the entire app.

Do not create a new authentication system.

Do not create a new profile system.

Do not create a duplicate progress backend.

Do not create separate round summary components for every game unless the existing architecture truly requires it.

Do not create coins, gems, cash, wallets, stores, purchases, or casino-style rewards.

Do not create public leaderboards.

Do not create chat or student-to-student messaging.

Do not add XP deduction for mistakes.

Do not add harsh failure language.

Use existing shared systems wherever available:

- Shared Game Shell
- Supabase Progress Layer
- existing game routing
- existing game metadata
- existing XP helpers
- existing progress helpers
- existing accessibility settings
- existing sound/mute settings
- existing styling/design system

If a shared summary component already exists, refine it instead of creating a replacement.

---

## Primary Spec

Use the implementation spec located at:

```text
/docs/skills-games/shared-systems/xp-round-summary-system-spec.md
````

The XP / Round Summary System should integrate with:

```text
/docs/skills-games/shared-systems/shared-game-shell-spec.md
/docs/skills-games/shared-systems/supabase-progress-layer-spec.md
```

The summary system should display values produced by the game and/or returned by the Supabase Progress Layer, while rendering inside or alongside the Shared Game Shell.

---

## Primary Objective

Create one reusable summary pattern that can be used by all Skills games.

The summary should support:

* common round stats
* optional game-specific stats
* XP as educational progress
* level progress
* save status
* fail-soft sync-later messaging
* supportive copy
* age-appropriate layout
* accessibility settings
* Play Again
* Return to Gaming

The summary should not assume every game provides the same stats.

Missing optional fields should be hidden gracefully.

---

## Core Product Rule

Every Skills game should use a shared XP / Round Summary pattern unless there is a specific technical reason not to.

The game owns:

```text
game-specific scoring details
game-specific round logic
game-specific educational stats
game-specific completion triggers
```

The XP / Round Summary System owns:

```text
shared round summary layout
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

---

## Supported Games

The summary system should support all Skills games:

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

Use lowercase `snake_case` for `gameKey` / `game_key` where data is persisted.

Use display titles only for UI labels.

---

## XP Philosophy

XP represents educational progress and skill growth.

XP is **not** currency.

Allowed language:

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
Coins
Gems
Cash
Money
Wallet
Balance
Store
Shop
Purchase
Redeem
Loot
Jackpot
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

Do not punish use of accessibility or assist settings.

Do not make XP feel like money.

---

## Round Summary Tone

The summary should feel:

```text
encouraging
clear
calm
confidence-building
non-punitive
educational
consistent
age-appropriate
```

Use copy such as:

```text
Round complete.
Great effort.
Nice work.
Keep building your skills.
You’re getting stronger.
Ready for another round?
Progress saved.
Progress will sync when available.
```

Avoid copy such as:

```text
You lost.
Failed.
Bad score.
Too slow.
Try harder.
Game over.
Save failed.
Progress lost.
Database error.
```

---

## Standard Summary Data

Use or adapt this shared data structure:

```ts
type SaveStatus = "idle" | "saving" | "saved" | "sync_later" | "error_soft";

type XPSummaryData = {
  earned: number;
  total?: number;
  level?: number;
  currentLevelXP?: number;
  nextLevelXP?: number;
};

type PerformanceSummaryData = {
  score?: number;
  accuracy?: number;
  totalCorrect?: number;
  totalAttempts?: number;
  bestStreak?: number;
  currentStreak?: number;
  durationSeconds?: number;
};

type MasterySummaryData = {
  masteredSkills?: string[];
  masteredCategories?: string[];
  masteredWords?: string[];
  newlyUnlocked?: string[];
};

type SkillRoundSummaryData = {
  gameKey: string;
  gameTitle: string;
  gradeLevel?: string;
  skillLabel?: string;
  xp: XPSummaryData;
  performance?: PerformanceSummaryData;
  mastery?: MasterySummaryData;
  gameSpecificStats?: Record<string, unknown>;
  saveStatus?: SaveStatus;
};
```

If the project already has similar types, refine and align with those instead of duplicating.

---

## Suggested Component Structure

Recommended files may include:

```text
/components/skills/round-summary/XPRoundSummary.tsx
/components/skills/round-summary/XPProgressBar.tsx
/components/skills/round-summary/RoundStatCard.tsx
/components/skills/round-summary/GameSpecificStatsPanel.tsx
/components/skills/round-summary/SaveStatusChip.tsx
/components/skills/round-summary/SummaryActionButtons.tsx
/components/skills/round-summary/MasteryHighlights.tsx
/components/skills/round-summary/RoundSummaryHeader.tsx
/hooks/skills/useRoundSummary.ts
/lib/skills/roundSummary/formatSummaryStats.ts
/lib/skills/roundSummary/buildRoundSummaryData.ts
```

Adapt paths to the existing project structure.

If the Shared Game Shell already contains summary UI, refactor toward one shared implementation instead of creating a second summary system.

---

## Relationship to Shared Game Shell

The summary should usually render inside the Shared Game Shell.

Conceptual example:

```tsx
<SharedGameShell gameKey="droplets" title="Droplets">
  {roundComplete ? (
    <XPRoundSummary
      data={summaryData}
      onPlayAgain={startNewRound}
      onReturnToGaming={returnToGaming}
    />
  ) : (
    <DropletsGame />
  )}
</SharedGameShell>
```

Or, if the shell supports slots:

```tsx
<SharedGameShell
  gameKey="droplets"
  title="Droplets"
  roundSummary={summaryData}
>
  <DropletsGame />
</SharedGameShell>
```

Use the existing project pattern where possible.

---

## Relationship to Supabase Progress Layer

The XP / Round Summary System should display save statuses returned by the Supabase Progress Layer.

Flow:

```text
Game completes round
→ Game builds SkillGameRoundResult
→ Supabase Progress Layer saves/merges progress
→ Progress Layer returns ProgressSaveResult
→ XP / Round Summary displays save status
```

Supported save statuses:

```ts
type SaveStatus = "idle" | "saving" | "saved" | "sync_later" | "error_soft";
```

Display text:

```text
saving: Saving progress...
saved: Progress saved.
sync_later: Progress will sync when available.
error_soft: Progress will sync when available.
```

Do not show raw backend errors to students.

---

## Save Status Requirements

The summary must handle all save states.

### Saving

Show:

```text
Saving progress...
```

Visual tone:

```text
sky blue / teal
calm spinner or static icon
```

### Saved

Show:

```text
Progress saved.
```

Visual tone:

```text
lime / green
soft checkmark
```

### Sync Later / Error Soft

Show:

```text
Progress will sync when available.
```

Visual tone:

```text
warm orange
cloud-sync or gentle status icon
```

Avoid:

```text
Save failed!
Error!
Progress lost!
Database error!
```

The round summary should stay visible even if saving fails.

Play Again and Return to Gaming should remain available.

---

## XP Display Requirements

The summary should show XP as educational progress.

Allowed examples:

```text
+25 XP
Skill Progress
Level 3
420 / 600 XP
Keep building your skills.
```

Avoid:

```text
+25 coins
cash
wallet balance
shop credit
redeem
buy
```

XP display may include:

* XP earned this round
* total XP
* level
* progress bar to next level
* skill progress label

---

## Level Progress Requirements

Level progress should represent personal learning growth.

Use:

```text
Level Progress
Level 3
420 / 600 XP
Next level
```

Avoid:

```text
Rank
Leaderboard
Top player
Beat other students
Public score
```

Do not compare students to other students.

---

## Accuracy Requirements

Accuracy should be shown clearly and kindly.

Use:

```text
Accuracy
Correct / Attempts
Nice effort
Keep practicing
```

Avoid:

```text
Bad accuracy
Failure rate
Too many mistakes
Wrong count as shame cue
```

For younger grades, completion and effort may be more prominent than accuracy.

For older grades, accuracy and streak may be more visible.

---

## Streak Requirements

Streak should represent personal momentum.

Use:

```text
Best Streak
Current Streak
Nice streak!
```

Avoid:

```text
Streak broken!
You lost your streak!
Fail!
```

If a streak resets, the summary should still feel encouraging.

---

## Game-Specific Stats Requirements

The shared summary should support flexible game-specific stats.

Use:

```ts
gameSpecificStats?: Record<string, unknown>;
```

Transform stats into readable labels.

Example helper:

```ts
function formatGameSpecificStats(stats?: Record<string, unknown>): Array<{
  label: string;
  value: string | number;
}> {
  if (!stats) return [];
  return Object.entries(stats)
    .filter(([, value]) => value !== undefined && value !== null)
    .map(([key, value]) => ({
      label: key.replace(/_/g, " ").replace(/\b\w/g, (char) => char.toUpperCase()),
      value: typeof value === "boolean" ? (value ? "Yes" : "No") : String(value)
    }));
}
```

Do not render raw JSON directly in the child-facing UI.

Do not expose internal developer-only fields to students.

---

## Game-Specific Stat Examples

### Droplets

```text
Words completed
Missed droplets
Average response time
Keyboard Coach mode
Pronunciation plays
```

### Word Storm

```text
Words typed
Words per minute
Longest word
Missed words
```

### Memory Match

```text
Matches found
Turns used
Pairs completed
Time spent
```

### Gravity Workshop

```text
Goal reached
Objects placed
Simulation runs
Attempts used
```

### Shakerz

```text
Targets clicked
Scenario completed
Reaction events triggered
Accuracy
```

The shared panel should handle these without custom screens per game.

---

## Mastery Highlights

Mastery highlights are optional for MVP.

If included, use growth language:

```text
New skill practiced: Home Row
Mastery progress: Letter sequencing
New word practiced: rain
Skill growth: Mouse tracking
```

Avoid:

```text
Bad at typing
Weak skill
Needs remediation
Below average
```

Mastery should be framed as progress.

---

## Standard Actions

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

Buttons should remain available even when save status is sync_later.

---

## Grade-Level Tone

### K–2

Use warmer, simpler language:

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
```

### 3–5

Use slightly more mature language:

```text
Round complete.
Skill progress updated.
Accuracy: 88%
Best streak: 8
```

Show more detailed stats when useful.

Avoid making older students feel like the experience is babyish.

---

## Visual Direction

Use Sage Quest Kids visual language:

```text
deep navy background
rounded panels
sky blue active states
teal progress states
lime saved/success states
soft purple mastery/assist states
warm orange sync-later/fail-soft states
large readable text
soft shadows
calm celebration accents
```

Avoid:

```text
coins
gems
cash icons
wallet UI
store UI
public leaderboard
chat UI
harsh red failure states
casino reward styling
scary failure screens
```

---

## Animation Requirements

Animations should be calm and optional.

Allowed:

```text
summary card fade in
stat card fade in
progress bar fill
save-status chip fade
soft checkmark appearance
small celebration particles
```

Avoid:

```text
coin showers
gem bursts
jackpot effects
slot-machine motion
full-screen confetti overload
aggressive flashing
screen shake
```

Reduced motion should simplify or disable:

```text
progress bar animation
card motion
particles
checkmark scaling
```

---

## Accessibility Requirements

Support or safely stub:

```text
reduced motion
high contrast
larger text
keyboard-navigable buttons
screen-reader-friendly status text
touch-friendly buttons
non-color-only status cues
```

Status should be readable through:

```text
text
icon
color
border
layout
```

Do not rely on color alone.

---

## Sound Requirements

Summary sound should be optional and routed through the shared sound system.

Allowed:

```text
soft success chime
quiet saved confirmation
gentle summary reveal sound
```

Avoid:

```text
cash register
coin pickup
jackpot sound
casino reward
harsh buzzer
failure sound
crowd cheering
```

Sound must respect global mute settings.

---

## Healthy Play Connection

The summary screen is an appropriate future location for Healthy Play reminders.

Optional future messages:

```text
Nice work. Take a quick stretch before the next round?
You finished a round. Want to pause or keep practicing?
```

Avoid:

```text
You played too much.
Stop now.
Locked out.
```

Healthy Play should feel supportive, not punitive.

For MVP, this can be safely stubbed or omitted.

---

## Suggested Helper Functions

Use or adapt:

```ts
function buildRoundSummaryData(roundResult, progressResult): SkillRoundSummaryData;

function formatAccuracy(accuracy?: number): string;

function formatDuration(seconds?: number): string;

function formatGameSpecificStats(stats?: Record<string, unknown>): Array<{
  label: string;
  value: string | number;
}>;

function getSaveStatusMessage(status: SaveStatus): string;

function getSaveStatusTone(status: SaveStatus): "neutral" | "saving" | "success" | "sync_later";
```

---

## MVP Scope

MVP should include:

```text
shared XPRoundSummary component
XP earned display
level progress display
accuracy display
best streak display
correct / attempts display
game-specific stats panel
save status chip
Play Again button
Return to Gaming button
sync-later fail-soft copy
reduced motion safe behavior
high contrast safe behavior
```

Do not overbuild advanced mastery, teacher dashboards, AI tutor analytics, or Healthy Play inside this system unless already supported.

---

## Start With Droplets

Start integration with Droplets.

Droplets summary should show:

```text
Words completed
XP earned
Accuracy
Best streak
Missed droplets if available
Keyboard Coach mode if available
Save status
Play Again
Return to Gaming
```

Then ensure the same component can support:

```text
Word Storm
Keyboard Expedition
Memory Match
Gravity Workshop
Shakerz
Cipher Quest
Circuit Builder Lab
all other Skills games
```

Do not hardcode Droplets-only logic into the shared summary.

---

## Guardrails

Do not add:

```text
coins
gems
cash
wallet
store/shop
loot boxes
leaderboards
public rankings
chat/messaging
student comparison
harsh failure language
XP deduction for mistakes
shame-based feedback
raw database errors
casino-like reward effects
```

---

## MVP Acceptance Criteria

XP / Round Summary System is acceptable when:

* it provides one reusable summary pattern
* it displays XP as skill progress, not currency
* it displays save status safely
* it shows sync-later fail-soft messaging
* it keeps Play Again and Return to Gaming available
* it supports game-specific stats
* it hides missing optional fields gracefully
* it integrates with Shared Game Shell
* it integrates with Supabase Progress Layer
* it supports accessibility settings or safe stubs
* it avoids duplicate per-game summary screens
* it avoids monetization/social/harsh feedback patterns

---

## Testing Checklist

After implementation, run the project’s existing lint/type/build/test commands if available.

Verify:

### Summary Rendering

* [ ] Shared summary component renders.
* [ ] Summary renders after round complete.
* [ ] XP earned displays.
* [ ] Level progress displays if provided.
* [ ] Accuracy displays if provided.
* [ ] Best streak displays if provided.
* [ ] Correct / attempts displays if provided.
* [ ] Game-specific stats display safely.
* [ ] Missing optional stats do not break layout.
* [ ] Raw JSON does not appear in student UI.

### Save Status

* [ ] Saving state displays “Saving progress...”
* [ ] Saved state displays “Progress saved.”
* [ ] Sync-later state displays “Progress will sync when available.”
* [ ] Error-soft state maps to sync-later display.
* [ ] Raw errors are not shown.
* [ ] Round summary remains visible during sync-later.

### Actions

* [ ] Play Again works.
* [ ] Return to Gaming works.
* [ ] Buttons remain available during sync-later.
* [ ] Buttons are readable and touch-friendly.
* [ ] Keyboard navigation works where practical.

### Game Integration

* [ ] Droplets can use the shared summary.
* [ ] Summary does not hardcode Droplets-only logic.
* [ ] Other games can pass game-specific stats.
* [ ] Shared Game Shell can host the summary.
* [ ] Supabase Progress Layer save status can update the summary.

### Accessibility

* [ ] Reduced motion is respected or safely stubbed.
* [ ] High contrast is readable or safely stubbed.
* [ ] Status is not color-only.
* [ ] Text is readable.
* [ ] Buttons have clear focus states.
* [ ] Sound is not required.

### Guardrails

* [ ] No coins/gems/cash visuals.
* [ ] No store/shop language.
* [ ] No wallet/currency concepts.
* [ ] No public leaderboard.
* [ ] No chat/messaging.
* [ ] No harsh failure language.
* [ ] No XP deduction for mistakes.
* [ ] No shame-based copy.
* [ ] No casino-style reward animation.

If any commands fail, summarize:

1. what failed
2. why it failed
3. what was fixed
4. what still needs human review

---

## Deliverable

Deliver a refined working XP / Round Summary System that:

* provides one reusable summary component/pattern
* displays XP earned and level progress
* displays accuracy, streaks, correct/attempts when provided
* displays game-specific stats safely
* displays save status from the Supabase Progress Layer
* supports fail-soft sync-later messaging
* keeps Play Again and Return to Gaming available
* integrates with the Shared Game Shell
* starts with Droplets
* can be reused by all Skills games
* avoids coins/gems/cash, stores, public leaderboards, chat, harsh punishment, shame-based feedback, and casino-like reward loops

