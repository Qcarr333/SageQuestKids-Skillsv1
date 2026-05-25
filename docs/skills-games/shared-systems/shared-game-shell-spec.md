````markdown
# Shared Game Shell Spec

**System:** Shared Game Shell  
**Module:** Sage Quest Kids – Skills  
**Type:** Shared UI / Layout / Game Runtime Wrapper  
**Status:** Shared system planning and Codex refinement spec  
**Primary Purpose:** Provide a consistent reusable layout and control structure for every Skills Module game.

---

## 1. Identity

| Field | Value |
|---|---|
| System Name | Shared Game Shell |
| Category | Shared Game UI Framework |
| Primary Location | Skills / Gaming module |
| Used By | All Skills games |
| Primary Purpose | Consistent game layout, controls, pause, assist, XP, progress, and save behavior |
| Target Users | K–5 students, parents, teachers |
| Related Systems | Keyboard Coach, XP/Round Summary, Accessibility Controls, Sound System, Supabase Progress Layer, Healthy Play System |

---

## 2. Purpose

The Shared Game Shell is the reusable wrapper that every game should use.

It should prevent each game from inventing its own:

- top bar
- pause menu
- sound toggle
- grade selector
- XP display
- accuracy/streak display
- assist controls
- save status behavior
- round summary layout
- return-to-gaming behavior

The goal is to make the Skills module feel like one cohesive product instead of a collection of disconnected games.

---

## 3. Core Product Rule

Every Skills game should render inside the Shared Game Shell unless there is a specific technical reason not to.

The game itself should own:

```text
gameplay logic
game-specific visuals
game-specific input handling
game-specific educational content
game-specific state machine
````

The Shared Game Shell should own:

```text
common layout
top navigation
grade display / grade selector
pause modal
sound control
assist controls
XP/progress display
round summary wrapper
save status messaging
return-to-gaming behavior
shared accessibility controls
```

Do not duplicate shell logic inside each game.

---

## 4. Games That Should Use It

The Shared Game Shell should support:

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

## 5. Recommended Route Pattern

Each game route should remain game-specific.

Examples:

```text
/gaming/droplets
/gaming/word-storm
/gaming/keyboard-expedition
/gaming/memory-match
/gaming/gravity-workshop
```

But each route should render the game inside the shared shell:

```tsx
<SharedGameShell gameKey="droplets" title="Droplets">
  <DropletsGame />
</SharedGameShell>
```

Adapt to existing project structure.

---

## 6. Required Shared Shell Areas

### 6.1 Top Bar

The top bar should include:

```text
Back to Gaming
Game title
Grade level
XP
Accuracy
Streak
Sound toggle
Pause button
Optional assist/settings button
```

Example:

```text
← Gaming | Droplets | Grade 2 | XP 240 | Accuracy 92% | Streak 8 | Sound | Pause
```

### 6.2 Main Game Area

The main game area should be reserved for the active game.

The shell should not tightly control game internals, but it should provide safe layout boundaries.

### 6.3 Assist Area

The shell should provide access to shared assist controls:

```text
Reduced Motion
High Contrast
Larger Targets / Larger Letters
Slower Mode
Keyboard Coach settings where relevant
Sound
Reduced Simultaneous Targets where relevant
```

### 6.4 Pause Modal

The pause modal should include:

```text
Resume
Restart Round
Exit to Gaming
Sound toggle
Assist Settings
```

Optional:

```text
Restart Game
View Instructions
End Round
```

### 6.5 Round Summary Wrapper

The shell should provide a consistent summary layout.

Common fields:

```text
XP earned
Accuracy
Correct / attempts
Best streak
Level progress
Skill practiced
Save status
Play Again
Return to Gaming
```

Games may add game-specific stats.

### 6.6 Save Status Area

The shell should show save status consistently.

Use:

```text
Progress saved.
Progress will sync when available.
```

Avoid alarming messages like:

```text
Save failed!
Error!
Progress lost!
```

---

## 7. Suggested Component Structure

Suggested files:

```text
/components/skills/game-shell/SharedGameShell.tsx
/components/skills/game-shell/GameTopBar.tsx
/components/skills/game-shell/GamePauseModal.tsx
/components/skills/game-shell/GameAssistPanel.tsx
/components/skills/game-shell/GameRoundSummary.tsx
/components/skills/game-shell/GameSaveStatus.tsx
/components/skills/game-shell/GameInstructionsPanel.tsx
/components/skills/game-shell/GameLayoutFrame.tsx
/hooks/skills/useGameShell.ts
```

Adapt to existing app structure if different.

---

## 8. Suggested Props

```ts
type SharedGameShellProps = {
  gameKey: string;
  title: string;
  gradeLevel?: string;
  children: React.ReactNode;
  showKeyboardCoach?: boolean;
  showGradeSelector?: boolean;
  showXP?: boolean;
  showAccuracy?: boolean;
  showStreak?: boolean;
  onExit?: () => void;
  onRestart?: () => void;
};
```

Suggested shell state:

```ts
type GameShellState = {
  isPaused: boolean;
  soundEnabled: boolean;
  reducedMotion: boolean;
  highContrast: boolean;
  assistPanelOpen: boolean;
  saveStatus: "idle" | "saving" | "saved" | "sync_later" | "error_soft";
};
```

---

## 9. Game Registration Data

The shell should be able to read game metadata from a shared config if available.

Example:

```ts
type SkillGameConfig = {
  gameKey: string;
  title: string;
  route: string;
  category: "keyboard" | "mouse" | "logic" | "stem" | "mixed";
  recommendedGrades: string[];
  primarySkill: string;
  secondarySkills: string[];
  usesKeyboardCoach?: boolean;
  usesMouseTracking?: boolean;
  usesDragDrop?: boolean;
  supportsGradeScaling?: boolean;
};
```

Example:

```ts
{
  gameKey: "droplets",
  title: "Droplets",
  route: "/gaming/droplets",
  category: "keyboard",
  recommendedGrades: ["K", "1", "2", "3", "4", "5"],
  primarySkill: "Letter sequencing and word formation",
  secondarySkills: ["phonics", "spelling", "typing rhythm"],
  usesKeyboardCoach: true,
  supportsGradeScaling: true
}
```

---

## 10. Layout Rules

Use consistent layout rules across games.

### Desktop / Tablet

Recommended structure:

```text
Top Bar
Main Game Area
Optional Instruction / Assist Panels
Bottom Assist Overlay or Keyboard Coach
```

### Smaller Screens

For smaller screens:

```text
Top Bar condenses
Stats collapse into compact chips
Assist controls move into modal
Keyboard Coach can switch to Compact or Minimal mode
Round summary becomes stacked
```

### Avoid

Do not let shared shell elements block:

```text
active gameplay
falling targets
drag/drop targets
click targets
word progress
round summary
pause modal
```

---

## 11. Visual Design Rules

The Shared Game Shell should use the Sage Quest Kids design language:

```text
deep navy
sky blue
teal
soft purple
lime success
warm orange only for notes/fail-soft states
rounded panels
soft shadows
large readable text
clear icons
calm polished edtech styling
```

Avoid:

```text
coins
gems
cash icons
store buttons
public leaderboard
chat icons
harsh red failure UI
combat styling
scary error states
```

---

## 12. Accessibility Rules

The Shared Game Shell should support or safely stub:

```text
reduced motion
high contrast
sound toggle
larger text / larger targets
keyboard-navigable menus
touch-friendly buttons
clear focus states
readable labels
non-audio-only feedback
```

Assist features should be framed positively.

Use:

```text
Extra Guidance
Slower Mode
Larger Targets
Keyboard Coach
Reduced Motion
High Contrast
```

Avoid:

```text
Easy Mode
Weak Mode
Bad at Typing
Beginner Only
```

---

## 13. Sound Rules

The shell should control global game sound behavior.

It should provide:

```text
sound enabled / disabled state
mute behavior
safe sound toggle
shared sound setting access
```

The shell should not add:

```text
cash sounds
coin sounds
casino sounds
harsh buzzers
failure sounds
combat sounds
```

If a game has its own sound events, those should respect the shell/global sound setting.

---

## 14. Pause Behavior

When paused:

```text
gameplay should freeze
timers should pause
active animations should pause or dim
Keyboard Coach should dim behind modal
sound should pause or lower if appropriate
pause modal should appear
```

Pause should not:

```text
reset the game
lose progress
continue timers
keep spawning targets
hide exit options
```

---

## 15. Round Summary Behavior

The shell should support a common round summary interface.

Suggested common fields:

```ts
type GameRoundSummaryData = {
  gameKey: string;
  gradeLevel?: string;
  xpEarned: number;
  accuracy?: number;
  bestStreak?: number;
  totalCorrect?: number;
  totalAttempts?: number;
  levelProgress?: {
    currentLevel: number;
    currentXP: number;
    nextLevelXP: number;
  };
  saveStatus?: "idle" | "saving" | "saved" | "sync_later" | "error_soft";
  gameSpecificStats?: Record<string, unknown>;
};
```

Games can pass additional stats without changing the shell layout.

---

## 16. Supabase / Progress Alignment

The Shared Game Shell should not create a new profile system.

It should use existing:

```text
user profile helpers
student session helpers
game progress helpers
XP helpers
Supabase client utilities
```

If saving fails:

```text
continue locally
show “Progress will sync when available.”
do not crash
do not lose round summary
do not interrupt gameplay
```

---

## 17. Keyboard Coach Integration

For keyboard games, the shell should allow Keyboard Coach to render consistently.

Keyboard Coach should generally appear:

```text
bottom overlay
compact bottom overlay
minimal target-key card
hidden with restore option
```

Important:

```text
Do not render duplicate keyboards.
The bottom keyboard is the Keyboard Coach where applicable.
```

Games should call the shared Keyboard Coach API rather than building their own coach.

---

## 18. Healthy Play Integration

The Shared Game Shell should eventually support Healthy Play prompts.

For MVP, this can be safely stubbed.

Future Healthy Play support may include:

```text
session timer
gentle break reminder
parent/teacher configuration
round-end pause suggestion
“Take a stretch break” prompt
```

Avoid:

```text
punitive lockout
scary warnings
shame-based language
```

---

## 19. Guardrails

Do not build:

```text
duplicate top bars per game
duplicate pause modals per game
duplicate sound controls per game
duplicate round summaries per game
duplicate Keyboard Coach overlays
new auth/profile systems
public leaderboards
chat/messaging
stores/shops
coins/gems/cash systems
harsh failure screens
combat framing
```

---

## 20. MVP Scope

MVP should include:

```text
SharedGameShell
GameTopBar
Pause modal
Sound toggle
Assist panel access
Round summary wrapper
Save status display
Back to Gaming navigation
Basic grade display/selector support
Keyboard Coach placement support
Reduced motion / high contrast safe stubs
```

Do not overbuild Healthy Play or teacher assignment logic yet unless already implemented.

---

## 21. Future Scope

Future improvements may include:

```text
teacher assignment context
parent dashboards
adaptive difficulty indicator
healthy play reminders
session history
deep progress analytics
responsive mobile version
theme-aware shell variants
game category filters
classroom mode
```

---

## 22. Testing Checklist

### Shared Shell

* [ ] SharedGameShell renders.
* [ ] Game children render inside shell.
* [ ] Top bar appears consistently.
* [ ] Back to Gaming works.
* [ ] Pause button opens pause modal.
* [ ] Resume closes pause modal.
* [ ] Restart callback works or is safely stubbed.
* [ ] Exit callback works.

### Game State

* [ ] Grade displays correctly.
* [ ] XP displays correctly.
* [ ] Accuracy displays correctly if provided.
* [ ] Streak displays correctly if provided.
* [ ] Round summary accepts common stats.
* [ ] Game-specific stats can be shown or safely ignored.

### Accessibility

* [ ] Sound toggle works or is safely stubbed.
* [ ] Reduced motion works or is safely stubbed.
* [ ] High contrast works or is safely stubbed.
* [ ] Buttons are readable.
* [ ] Buttons are touch-friendly.
* [ ] Keyboard navigation is possible where practical.

### Save Status

* [ ] Saving state displays.
* [ ] Saved state displays.
* [ ] Sync-later state displays.
* [ ] Save failure does not crash game.
* [ ] Round summary remains visible if save fails.

### Keyboard Coach

* [ ] Keyboard Coach renders in correct location when enabled.
* [ ] Keyboard Coach can be hidden.
* [ ] No duplicate keyboards appear.
* [ ] Droplets can use shared Keyboard Coach inside shell.

### Guardrails

* [ ] No coins/gems/cash UI.
* [ ] No store/shop UI.
* [ ] No public leaderboard.
* [ ] No chat.
* [ ] No harsh failure language.
* [ ] No duplicate shell systems per game.

---

## 23. Codex Refinement Instruction

When using this spec with Codex, use this instruction:

```text
Refine or create the Shared Game Shell system using this spec. Do not rebuild the app. Do not create duplicate shell logic inside each game. Build one reusable shell that can wrap all Skills games and provide consistent top bar, pause, assist controls, sound toggle, round summary, save status, Keyboard Coach placement, and accessibility controls. Start by aligning Droplets and Keyboard Coach to the shared shell, then allow reuse by the remaining Skills games.
```

---

## 24. Acceptance Criteria

Shared Game Shell is acceptable when:

```text
it can wrap a Skills game route
it provides a consistent top bar
it supports pause/resume
it supports sound toggle
it supports assist settings access
it supports round summary display
it supports save status messaging
it supports Keyboard Coach placement
it avoids duplicate UI logic
it respects accessibility settings
it uses existing profile/progress systems
it does not introduce monetization/social/harsh feedback patterns
```

````
