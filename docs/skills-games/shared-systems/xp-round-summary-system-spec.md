````markdown
# XP / Round Summary System Spec

**System:** XP / Round Summary System  
**Module:** Sage Quest Kids – Skills  
**Type:** Shared Progress Feedback / Summary UI / XP Display System  
**Status:** Shared system planning and Codex refinement spec  
**Primary Purpose:** Provide one reusable round-completion and progress-feedback pattern for all Skills Module games.

---

## 1. Identity

| Field | Value |
|---|---|
| System Name | XP / Round Summary System |
| Category | Shared Progress Feedback System |
| Primary Location | Skills / Gaming module |
| Used By | All Skills games |
| Primary Purpose | Display round results, XP earned, accuracy, streaks, level progress, save status, and game-specific stats |
| Related Systems | Shared Game Shell, Supabase Progress Layer, Keyboard Coach, Accessibility Controls, Sound System, Healthy Play System |
| Backend Dependency | Supabase Progress Layer |
| Frontend Dependency | Shared Game Shell |

---

## 2. Purpose

The XP / Round Summary System should provide one consistent way for Skills games to show what happened after a round, session, activity, or level.

It should help students understand:

```text
What did I complete?
How much XP did I earn?
What skill did I practice?
How accurate was I?
What was my best streak?
Did my progress save?
What can I do next?
````

It should also help Codex avoid creating separate summary screens for every game.

---

## 3. Core Product Rule

Every Skills game should use a shared round-summary pattern unless there is a specific technical reason not to.

The game owns:

```text
game-specific scoring details
game-specific round logic
game-specific stats
game-specific educational outcomes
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
Play Again action placement
Return to Gaming action placement
friendly progress language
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
modal/card container
navigation
pause/shell context
overall save status display integration
```

---

## 4. Supported Games

The XP / Round Summary System should support all Skills games:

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

## 5. XP Philosophy

XP should represent educational progress and effort.

XP is **not** money.

XP should feel like:

```text
skill growth
learning progress
practice completed
confidence building
mastery movement
```

XP should not feel like:

```text
currency
cash
coins
gems
wallet balance
store credit
casino reward
loot reward
```

Do not add:

```text
coins
gems
cash
wallets
shops
stores
purchase prompts
loot boxes
casino-like reward loops
```

---

## 6. Round Summary Philosophy

Round summary should feel:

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

It should not feel:

```text
competitive against other students
shaming
punishing
high-pressure
casino-like
overstimulating
```

Avoid public rankings and leaderboard-style messaging.

Use:

```text
Great effort.
Nice work.
Keep building your skills.
You’re getting stronger.
Ready for another round?
```

Avoid:

```text
You lost.
Failed.
Bad score.
Too slow.
You ranked last.
Try harder.
```

---

## 7. Standard Round Summary Fields

Every summary may support these common fields:

```ts
type RoundSummaryCommonStats = {
  gameKey: string;
  gameTitle: string;
  gradeLevel?: string;
  skillLabel?: string;
  xpEarned: number;
  level?: number;
  currentXP?: number;
  nextLevelXP?: number;
  accuracy?: number;
  bestStreak?: number;
  currentStreak?: number;
  totalCorrect?: number;
  totalAttempts?: number;
  score?: number;
  durationSeconds?: number;
  saveStatus?: "idle" | "saving" | "saved" | "sync_later" | "error_soft";
};
```

Not every game needs every field.

The system should gracefully hide fields that are not provided.

---

## 8. Game-Specific Stats

Each game may provide additional stats.

Use:

```ts
type GameSpecificStats = Record<string, unknown>;
```

The summary should support a flexible section:

```text
Game-Specific Stats
```

Examples:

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

The summary should not require game-specific custom layouts for MVP.

---

## 9. Suggested Round Summary Data Shape

```ts
type SkillRoundSummaryData = {
  gameKey: string;
  gameTitle: string;
  gradeLevel?: string;
  skillLabel?: string;

  xp: {
    earned: number;
    total?: number;
    level?: number;
    currentLevelXP?: number;
    nextLevelXP?: number;
  };

  performance?: {
    score?: number;
    accuracy?: number;
    totalCorrect?: number;
    totalAttempts?: number;
    bestStreak?: number;
    currentStreak?: number;
    durationSeconds?: number;
  };

  mastery?: {
    masteredSkills?: string[];
    masteredCategories?: string[];
    masteredWords?: string[];
    newlyUnlocked?: string[];
  };

  gameSpecificStats?: Record<string, unknown>;

  saveStatus?: "idle" | "saving" | "saved" | "sync_later" | "error_soft";

  actions?: {
    playAgain?: boolean;
    returnToGaming?: boolean;
    continueNext?: boolean;
    reviewMistakes?: boolean;
  };
};
```

---

## 10. Suggested Component Structure

Recommended files:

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

Adapt paths to the existing project structure if different.

If the Shared Game Shell already has summary components, refine those instead of duplicating.

---

## 11. Relationship to Shared Game Shell

The XP / Round Summary System should usually render inside the Shared Game Shell.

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

Or the shell may expose a summary slot:

```tsx
<SharedGameShell
  gameKey="droplets"
  title="Droplets"
  roundSummary={summaryData}
>
  <DropletsGame />
</SharedGameShell>
```

Use the existing architecture where possible.

---

## 12. Relationship to Supabase Progress Layer

The XP / Round Summary System should display data from round results and save statuses returned by the Supabase Progress Layer.

Flow:

```text
Game completes round
→ Game builds SkillGameRoundResult
→ Supabase Progress Layer saves/merges progress
→ Progress Layer returns ProgressSaveResult
→ XP / Round Summary displays save status
```

The summary should support:

```text
Saving progress...
Progress saved.
Progress will sync when available.
```

Do not show:

```text
Save failed!
Database error!
Progress lost!
```

---

## 13. Save Status Display

Supported statuses:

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

Visual treatment:

```text
saving = sky blue / teal
saved = lime / green
sync_later = warm orange
error_soft = warm orange
```

Avoid harsh red error banners.

---

## 14. XP Display Rules

XP should be shown as skill progress.

Good examples:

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
balance
wallet
cash
buy
shop
redeem
```

XP display may include:

```text
earned XP this round
total XP
level
progress bar to next level
skill progress label
```

---

## 15. Level Progress Rules

Level progress should feel like personal growth, not public status.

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

Level progress should not compare the student to other students.

---

## 16. Accuracy Display Rules

Accuracy should be shown clearly but kindly.

Use:

```text
Accuracy
Correct / Attempts
Nice effort
Keep practicing
```

Avoid:

```text
Wrong count as shame cue
Failure rate
Bad accuracy
Too many mistakes
```

For younger students, accuracy may be less prominent than completion and effort.

---

## 17. Streak Display Rules

Streak can be shown as personal momentum.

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

## 18. Mastery Highlight Rules

The system may show mastery highlights when appropriate.

Examples:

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

Mastery should be framed as growth.

---

## 19. Action Buttons

Standard actions:

```text
Play Again
Return to Gaming
Continue
Review Practice
```

For MVP, the primary actions should be:

```text
Play Again
Return to Gaming
```

Optional future action:

```text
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

---

## 20. Visual Design Rules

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

## 21. Animation Rules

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

Reduced motion should simplify or disable progress bar animation, card motion, and particles.

---

## 22. Accessibility Requirements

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

Do not rely only on color.

---

## 23. Grade-Level Tone

### K–2

Use warmer, simpler language:

```text
Great job!
You finished the round.
You earned XP for practicing.
Ready to play again?
```

Summary should prioritize:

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

Summary can show more detailed stats.

Avoid making older students feel like the experience is babyish.

---

## 24. Healthy Play Connection

The summary screen is a good place for future Healthy Play reminders.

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

For MVP, this may be stubbed.

---

## 25. Sound Rules

Round summary sound should be optional and routed through the shared sound system.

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

## 26. Error / Sync-Later Rules

If save fails:

```text
keep round summary visible
show “Progress will sync when available.”
keep Play Again available
keep Return to Gaming available
do not expose raw errors
do not use red alert banner
do not say Progress lost
```

This summary system should reinforce fail-soft behavior.

---

## 27. Suggested TypeScript Interfaces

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

---

## 28. Suggested Helper Functions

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

## 29. MVP Scope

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

---

## 30. Future Scope

Future improvements may include:

```text
mastery highlights
achievement badges
teacher assignment summary
parent progress summary
review mistakes
adaptive recommendations
healthy play reminder
classroom-safe export
AI tutor summary
```

Do not overbuild future scope for MVP unless already supported.

---

## 31. Guardrails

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
```

---

## 32. Testing Checklist

### Summary Rendering

* [ ] Summary renders after round complete.
* [ ] XP earned displays.
* [ ] Level progress displays if provided.
* [ ] Accuracy displays if provided.
* [ ] Best streak displays if provided.
* [ ] Correct / attempts displays if provided.
* [ ] Game-specific stats display safely.
* [ ] Missing optional stats do not break layout.

### Save Status

* [ ] Saving state displays “Saving progress...”
* [ ] Saved state displays “Progress saved.”
* [ ] Sync-later state displays “Progress will sync when available.”
* [ ] Error-soft state maps to sync-later display.
* [ ] Raw errors are not shown.

### Actions

* [ ] Play Again works.
* [ ] Return to Gaming works.
* [ ] Buttons are readable and touch-friendly.
* [ ] Keyboard navigation works where practical.

### Guardrails

* [ ] No coins/gems/cash visuals.
* [ ] No store/shop language.
* [ ] No public leaderboard.
* [ ] No chat/messaging.
* [ ] No harsh failure language.
* [ ] No XP deduction for mistakes.
* [ ] No shame-based copy.

### Accessibility

* [ ] Reduced motion is respected.
* [ ] High contrast is readable.
* [ ] Status is not color-only.
* [ ] Text is readable.
* [ ] Buttons have clear focus states.

---

## 33. Codex Refinement Instruction

When using this spec with Codex, use this instruction:

```text
Refine or create the shared XP / Round Summary System using this spec. Do not create separate summary screens for every game. Build one reusable round summary component/pattern that can display XP earned, level progress, accuracy, streak, correct/attempts, game-specific stats, save status, and shared actions. Integrate with the Shared Game Shell and Supabase Progress Layer. Start with Droplets, then make the pattern reusable across all Skills games. Avoid coins/gems/cash, leaderboards, chat, harsh failure language, XP deduction, and shame-based feedback.
```

---

## 34. Acceptance Criteria

XP / Round Summary System is acceptable when:

```text
it provides one reusable summary pattern
it displays XP as skill progress, not currency
it displays save status safely
it shows sync-later fail-soft messaging
it keeps Play Again and Return to Gaming available
it supports game-specific stats
it hides missing optional fields gracefully
it integrates with Shared Game Shell
it integrates with Supabase Progress Layer
it supports accessibility settings
it avoids duplicate per-game summary screens
it avoids monetization/social/harsh feedback patterns
```