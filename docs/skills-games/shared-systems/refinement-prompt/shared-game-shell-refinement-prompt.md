````markdown
# Shared Game Shell Refinement Prompt

**File:** `/docs/skills-games/shared-systems/refinement-prompt/shared-game-shell-refinement-prompt.md`  
**System:** Shared Game Shell  
**Module:** Sage Quest Kids – Skills  
**Prompt Type:** Codex refinement prompt  
**Purpose:** Refine or create the shared wrapper/layout system used by all Skills Module games.

---

## Codex Prompt

You are working inside the existing Sage Quest Kids application.

Goal:

Refine or create the shared **Shared Game Shell** system using the available Shared Game Shell spec and existing app architecture.

The Shared Game Shell is **not** a standalone game.

It is a reusable wrapper/layout system that should provide consistent structure, controls, accessibility, pause behavior, assist settings, save-status behavior, and round-summary behavior across all Skills Module games.

---

## Important Architecture Rules

Do not rebuild the entire app.

Do not create a new authentication system.

Do not create a new profile system.

Do not create a separate game framework.

Do not create duplicate game shell logic inside each individual game.

Do not create separate top bars, pause menus, sound controls, assist panels, or summary systems for each game unless the existing architecture already requires it.

Build or refine **one reusable Shared Game Shell** that every Skills game can use.

Use existing shared systems wherever available:

- existing routing structure
- existing Gaming Hub
- existing user profile/session helpers
- existing Supabase progress helpers
- existing XP helpers
- existing accessibility settings
- existing sound/mute settings
- existing Keyboard Coach system
- existing layout/components where available

If a shared component already exists, refine it instead of creating a replacement.

---

## Primary Spec

Use the implementation spec located at:

```text
/docs/skills-games/shared-systems/shared-game-shell-spec.md
````

The Shared Game Shell should provide a consistent reusable wrapper for Skills games.

Recommended files may include:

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

Adapt paths to the existing project structure if different.

---

## Primary Objective

Create a reusable Shared Game Shell that can wrap all Skills games and provide:

* consistent top bar
* Back to Gaming navigation
* game title display
* grade display or grade selector
* XP display
* accuracy display
* streak display
* sound toggle
* pause button
* pause modal
* assist/settings access
* round summary wrapper
* save status messaging
* Keyboard Coach placement support
* accessibility settings support
* fail-soft progress/save messaging

Games should pass their gameplay component into the shell.

The shell should handle shared structure.

The game should handle game-specific logic.

---

## Core Product Rule

Every Skills game should render inside the Shared Game Shell unless there is a specific technical reason not to.

The game itself should own:

```text
gameplay logic
game-specific visuals
game-specific input handling
game-specific educational content
game-specific state machine
game-specific scoring details
```

The Shared Game Shell should own:

```text
common layout
top navigation
grade display / selector
pause modal
sound control
assist controls
XP / progress display
round summary wrapper
save status messaging
return-to-gaming behavior
shared accessibility controls
Keyboard Coach placement support
```

Do not duplicate shell behavior inside each game.

---

## Supported Games

The Shared Game Shell should support these Skills games:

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

## Recommended Usage Pattern

Each route should remain game-specific.

Examples:

```text
/gaming/droplets
/gaming/word-storm
/gaming/keyboard-expedition
/gaming/memory-match
/gaming/gravity-workshop
```

But each route should render inside the shell.

Conceptual example:

```tsx
<SharedGameShell gameKey="droplets" title="Droplets">
  <DropletsGame />
</SharedGameShell>
```

Or, if the existing architecture prefers a config-driven approach:

```tsx
<SharedGameShell config={gameConfig}>
  <GameComponent />
</SharedGameShell>
```

Use the existing project pattern where possible.

---

## Required Shell Areas

### 1. Top Bar

The top bar should provide a consistent layout.

Include where available:

```text
Back to Gaming
Game title
Grade level or grade selector
XP
Accuracy
Streak
Sound toggle
Pause button
Assist/settings button if needed
```

Example:

```text
← Gaming | Droplets | Grade 2 | XP 240 | Accuracy 92% | Streak 8 | Sound | Pause
```

Top bar should be responsive.

For smaller widths, collapse stats into chips or a compact menu if needed.

---

### 2. Main Game Area

The main game area should hold the active game.

The shell should not tightly control game internals.

It should provide safe layout boundaries so shared UI does not block gameplay.

The main game area should support:

```text
keyboard games
mouse games
drag/drop games
logic games
STEM games
mixed games
```

---

### 3. Assist Area

The shell should provide access to shared assist controls.

Possible controls include:

```text
Reduced Motion
High Contrast
Larger Targets / Larger Letters
Slower Mode
Sound
Keyboard Coach settings when relevant
Reduced Simultaneous Targets when relevant
```

Assist features should be framed positively.

Use copy such as:

```text
Extra Guidance
Slower Mode
Larger Targets
Keyboard Coach
Reduced Motion
High Contrast
```

Avoid copy such as:

```text
Easy Mode
Weak Mode
Bad at Typing
Beginner Only
```

---

### 4. Pause Modal

Pause modal should include:

```text
Resume
Restart Round
Exit to Gaming
Sound toggle
Assist Settings
```

Optional if useful:

```text
Restart Game
View Instructions
End Round
```

When paused:

```text
gameplay freezes
timers pause
target spawning pauses
active animations pause or dim
Keyboard Coach dims behind modal
sound pauses or lowers if appropriate
```

Pause should not:

```text
reset the game unexpectedly
lose progress
continue timers
continue spawning targets
hide exit options
```

---

### 5. Round Summary Wrapper

The shell should provide a consistent round-summary wrapper.

Common fields may include:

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

Games may pass game-specific stats.

The shell should not assume all games have the same stats.

---

### 6. Save Status Area

The shell should show save status consistently.

Allowed save status copy:

```text
Progress saved.
Progress will sync when available.
Saving progress...
```

Avoid alarming copy:

```text
Save failed!
Error!
Progress lost!
```

If saving fails:

```text
continue locally
do not crash
do not lose round summary
show quiet sync-later message
```

---

## Suggested Props

Use or adapt this structure:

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

Round summary structure:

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

---

## Game Registration / Metadata

If a shared game config exists, use it.

If not, safely create one only if it aligns with the existing architecture.

Suggested structure:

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

## Layout Rules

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
Top bar condenses
Stats collapse into chips
Assist controls move into modal
Keyboard Coach can switch to Compact or Minimal mode
Round summary becomes stacked
```

### Avoid Blocking

Do not allow shell components to block:

```text
active gameplay
falling targets
drag/drop targets
click targets
word progress
round summary
pause modal
Keyboard Coach controls
```

---

## Visual Direction

Use the Sage Quest Kids visual language:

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
public leaderboard UI
chat icons
harsh red failure UI
combat styling
scary error states
```

---

## Accessibility Requirements

Shared Game Shell should support or safely stub:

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

Important:

Accessibility changes should not reset game progress.

Assist settings should not be framed as “easy mode.”

---

## Sound Rules

The shell should control common sound state.

It should provide:

```text
sound enabled / disabled state
mute behavior
shared sound setting access
```

Game-specific sounds should respect shell/global sound settings.

Do not add:

```text
cash sounds
coin sounds
casino sounds
harsh buzzers
failure sounds
combat sounds
```

---

## Keyboard Coach Integration

For keyboard games, the shell should provide clean placement support for Keyboard Coach.

Keyboard Coach should generally appear as:

```text
bottom overlay
compact bottom overlay
minimal target-key card
hidden with restore option
```

Important rule:

```text
Do not render duplicate keyboards.
The bottom keyboard is the Keyboard Coach where applicable.
```

Games should call the shared Keyboard Coach API rather than building their own coach.

---

## Supabase / Progress Alignment

Shared Game Shell should not create a new profile system.

Use existing app helpers for:

```text
user profile
student session
game progress
XP
settings/preferences
Supabase client utilities
```

If a save operation fails:

```text
continue locally
show “Progress will sync when available.”
do not crash
do not lose round summary
do not interrupt gameplay
```

---

## Healthy Play Integration

Healthy Play support may be stubbed for MVP.

Future support may include:

```text
session timer
gentle break reminder
round-end break suggestion
parent/teacher configuration
“Take a stretch break” prompt
```

Avoid:

```text
punitive lockout
scary warnings
shame-based language
```

---

## Start With Droplets

Begin by aligning Droplets to the Shared Game Shell.

Droplets should:

* load inside SharedGameShell
* use shared GameTopBar
* use shared pause modal
* use shared save status copy
* use shared round summary wrapper where possible
* use shared assist controls where possible
* use shared Keyboard Coach placement
* avoid duplicate keyboards
* preserve existing Droplets game logic

After Droplets is aligned, the shell should be reusable for the remaining games.

---

## Game Integration Priority

After Droplets, prioritize:

```text
Word Storm
Keyboard Expedition
Code Keys Workshop
Memory Match
Precision Painter Studio
Cipher Quest
```

Then expand to:

```text
Gravity Workshop
Circuit Builder Lab
Shakerz
Galaxy Click Command
Target Tracker Adventure
Bug Trail Maze
Word Builder Farm
Math Key Quest
Rhythm Row Typing
Shape Shifter
Discovery Trails
Typing Meteor Defense
Story Sort
```

This order may change if the existing codebase already has certain games more complete.

---

## Guardrails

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
shame-based assist settings
```

---

## MVP Acceptance Criteria

Shared Game Shell is acceptable when:

* it can wrap a Skills game route
* it provides a consistent top bar
* it supports pause/resume
* it supports Back to Gaming
* it supports sound toggle or safe stub
* it supports assist/settings access or safe stub
* it supports round summary display or shell-compatible wrapper
* it supports save status messaging
* it supports Keyboard Coach placement
* it avoids duplicate UI logic
* it respects accessibility settings or safe stubs
* it uses existing profile/progress systems
* it does not introduce monetization/social/harsh feedback patterns

---

## Testing Checklist

After implementation, run the project’s existing lint/type/build/test commands if available.

Verify:

### Shell Rendering

* [ ] `SharedGameShell` renders.
* [ ] Game children render inside the shell.
* [ ] Top bar appears.
* [ ] Game title displays.
* [ ] Back to Gaming works.
* [ ] Grade displays or selector works.
* [ ] XP displays if provided.
* [ ] Accuracy displays if provided.
* [ ] Streak displays if provided.

### Pause Behavior

* [ ] Pause button opens modal.
* [ ] Resume closes modal.
* [ ] Restart callback works or is safely stubbed.
* [ ] Exit to Gaming works.
* [ ] Gameplay/timers pause when paused if game supports pause callback.
* [ ] Keyboard Coach dims behind pause modal if visible.

### Assist / Accessibility

* [ ] Assist panel opens.
* [ ] Sound toggle works or is safely stubbed.
* [ ] Reduced motion works or is safely stubbed.
* [ ] High contrast works or is safely stubbed.
* [ ] Buttons are readable.
* [ ] Buttons are touch-friendly.
* [ ] Settings are framed positively.

### Round Summary

* [ ] Round summary can display common stats.
* [ ] Game-specific stats can be passed safely.
* [ ] Play Again works or is safely stubbed.
* [ ] Return to Gaming works.
* [ ] Level progress can display if provided.

### Save Status

* [ ] Saving state displays.
* [ ] Saved state displays.
* [ ] Sync-later state displays.
* [ ] Save failure does not crash the game.
* [ ] Round summary remains visible if save fails.
* [ ] Copy uses “Progress will sync when available.”

### Keyboard Coach

* [ ] Keyboard Coach can render in the shell.
* [ ] Keyboard Coach can be hidden.
* [ ] No duplicate keyboards appear.
* [ ] Droplets can use shared Keyboard Coach inside shell.

### Cross-Game Readiness

* [ ] Shell does not hardcode Droplets-only logic.
* [ ] Shell accepts different `gameKey` values.
* [ ] Shell supports keyboard, mouse, drag/drop, logic, and STEM games.
* [ ] Shell supports games with and without Keyboard Coach.

### Guardrails

* [ ] No coins/gems/cash UI.
* [ ] No store/shop UI.
* [ ] No public leaderboard.
* [ ] No chat/messaging.
* [ ] No harsh failure language.
* [ ] No duplicate shell systems per game.
* [ ] No new auth/profile system.

If any commands fail, summarize:

1. what failed
2. why it failed
3. what was fixed
4. what still needs human review

---

## Deliverable

Deliver a refined working Shared Game Shell system that:

* can wrap Skills games
* provides consistent shared UI controls
* supports pause/resume
* supports sound and assist controls
* supports round summary and save-status display
* supports Keyboard Coach placement
* supports accessibility settings
* starts by aligning Droplets
* avoids duplicate shell UI
* preserves existing app architecture
* avoids new auth/profile systems
* avoids monetization, public social systems, chat, harsh punishment, and shame-based patterns

```
```
