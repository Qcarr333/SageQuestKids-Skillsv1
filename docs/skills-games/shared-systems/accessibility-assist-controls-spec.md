````markdown
# Accessibility / Assist Controls Spec

**System:** Accessibility / Assist Controls  
**Module:** Sage Quest Kids – Skills  
**Type:** Shared Accessibility / Assistive Gameplay Settings System  
**Status:** Shared system planning and Codex refinement spec  
**Primary Purpose:** Provide one reusable accessibility and assist-control system for all Skills Module games and shared systems.

---

## 1. Identity

| Field | Value |
|---|---|
| System Name | Accessibility / Assist Controls |
| Category | Shared Accessibility / Assistive Settings System |
| Primary Location | Skills / Gaming module |
| Used By | All Skills games and shared systems |
| Primary Purpose | Provide consistent reduced motion, high contrast, larger targets, sound, Keyboard Coach, slower mode, and assistive gameplay controls |
| Related Systems | Shared Game Shell, Keyboard Coach, Supabase Progress Layer, XP / Round Summary System, Sound System, Healthy Play System |
| Backend Dependency | Supabase Progress Layer / user settings if available |
| Frontend Dependency | Shared Game Shell |

---

## 2. Purpose

Accessibility / Assist Controls should give all Skills games one consistent way to support students who need extra clarity, slower pacing, larger controls, reduced motion, or visual guidance.

The system should help students:

```text
see targets clearly
reduce distracting motion
use larger text or buttons
slow down game pacing
receive keyboard guidance
reduce simultaneous targets
control sound
use high-contrast visuals
continue playing without feeling singled out
````

The goal is to make every Skills game more usable without creating separate assist settings inside each game.

---

## 3. Core Product Rule

Every Skills game should use the shared Accessibility / Assist Controls system where possible.

Games should not create isolated assist settings unless technically necessary.

The game owns:

```text
game-specific difficulty behavior
game-specific target sizes
game-specific speed values
game-specific interaction rules
game-specific visual adjustments inside the game area
```

The Accessibility / Assist Controls system owns:

```text
shared assist settings
shared assist panel layout
setting labels
setting persistence coordination
setting state shape
positive assist language
reduced motion preference
high contrast preference
sound preference
larger target preference
Keyboard Coach preference access
assist setting propagation to games
```

The Shared Game Shell owns:

```text
assist panel placement
assist button
modal/panel wrapper
pause/assist access behavior
```

The Supabase Progress Layer owns:

```text
preference persistence if supported
fail-soft preference save behavior
```

---

## 4. Supported Games

Accessibility / Assist Controls should support all Skills games:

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

## 5. Assist Philosophy

Assist controls should feel supportive, not remedial.

Use language like:

```text
Extra Guidance
Slower Mode
Larger Targets
Larger Letters
Keyboard Coach
Reduced Motion
High Contrast
Sound
Reduced Simultaneous Targets
Practice Support
```

Avoid language like:

```text
Easy Mode
Weak Mode
Bad at Typing
Beginner Only
Disabled Mode
Low Skill
Slow Learner
Needs Help
Remedial Mode
```

The student should feel:

```text
supported
in control
safe
respected
capable
```

They should not feel:

```text
shamed
behind
punished
labeled
excluded
```

---

## 6. Core Assist Settings

The shared system should support or safely stub:

```ts
type AccessibilityAssistSettings = {
  soundEnabled: boolean;
  reducedMotion: boolean;
  highContrast: boolean;
  largerText: boolean;
  largerTargets: boolean;
  largerLetters: boolean;
  slowerMode: boolean;
  reducedSimultaneousTargets: boolean;
  keyboardCoachEnabled: boolean;
  keyboardCoachMode?: "full" | "compact" | "minimal" | "hidden";
  showHomeRow?: boolean;
  showFingerGuidance?: boolean;
  showPathHint?: boolean;
};
```

Not every game needs every setting.

Games should consume only the settings that apply to them.

---

## 7. Recommended MVP Settings

For MVP, prioritize:

```text
Sound
Reduced Motion
High Contrast
Larger Targets / Larger Letters
Slower Mode
Keyboard Coach
Reduced Simultaneous Targets
```

These settings cover most of the shared needs across keyboard, mouse, drag/drop, and STEM games.

---

## 8. Setting Definitions

### Sound

Controls whether game and shared-system sounds are played.

```text
soundEnabled: true / false
```

Used by:

```text
all games
Shared Game Shell
XP / Round Summary System
Sound System
```

Rules:

```text
sound must be optional
visual feedback must still work without sound
no critical information should be audio-only
```

---

### Reduced Motion

Reduces or disables animations that may distract, overwhelm, or affect motion sensitivity.

```text
reducedMotion: true / false
```

Effects may include:

```text
disable particles
disable screen shake
disable pulsing effects
disable looping animations
disable path animations
reduce progress bar motion
use static highlights
use short fades
```

Used by:

```text
all games
Keyboard Coach
Shared Game Shell
XP / Round Summary System
Supabase Progress Layer status UI
```

---

### High Contrast

Improves visual clarity.

```text
highContrast: true / false
```

Effects may include:

```text
stronger borders
higher contrast active targets
larger labels
reduced decorative glow
clearer button outlines
stronger focus states
```

Used by:

```text
all games
Keyboard Coach
Shared Game Shell
XP / Round Summary System
```

---

### Larger Text

Increases readability of labels, instructions, and status text.

```text
largerText: true / false
```

Effects may include:

```text
larger button labels
larger game instructions
larger stat values
larger key labels
larger prompt text
```

---

### Larger Targets

Increases size of clickable or draggable targets.

```text
largerTargets: true / false
```

Used by:

```text
mouse games
drag/drop games
click games
STEM/sandbox games
some keyboard games
```

Examples:

```text
bigger matching cards
larger click targets
larger drag handles
larger object placement controls
larger tool palette buttons
```

---

### Larger Letters

Increases size of letters, typing prompts, or word targets.

```text
largerLetters: true / false
```

Used by:

```text
Droplets
Word Storm
Keyboard Expedition
Code Keys Workshop
Rhythm Row Typing
Typing Meteor Defense
Shape Shifter
```

Examples:

```text
larger falling letters
larger word prompts
larger active key labels
larger sequence cards
```

---

### Slower Mode

Reduces gameplay speed where relevant.

```text
slowerMode: true / false
```

Used by:

```text
falling word games
typing games
tracking games
timed click games
Shape Shifter
Typing Meteor Defense
Droplets
Word Storm
```

Effects may include:

```text
slower falling speed
longer response window
slower target movement
longer round timer
fewer timed pressure moments
```

Important:

```text
Do not call this Easy Mode.
Do not penalize the student for using it.
```

---

### Reduced Simultaneous Targets

Reduces how many active targets appear at once.

```text
reducedSimultaneousTargets: true / false
```

Used by:

```text
Droplets
Word Storm
Typing Meteor Defense
Target Tracker Adventure
Galaxy Click Command
Shakerz
Bug Trail Maze if relevant
```

Effects may include:

```text
fewer falling objects
fewer click targets
fewer simultaneous decisions
fewer distractions
more spacing between targets
```

---

### Keyboard Coach

Controls shared keyboard guidance.

```text
keyboardCoachEnabled: true / false
keyboardCoachMode: full / compact / minimal / hidden
```

Used by:

```text
Droplets
Word Storm
Keyboard Expedition
Code Keys Workshop
Rhythm Row Typing
Math Key Quest
Shape Shifter
Discovery Trails
Typing Meteor Defense
Word Builder Farm
```

Keyboard Coach behavior should use the existing Keyboard Coach shared system.

Do not create duplicate keyboard coach controls inside each game.

---

## 9. Suggested Component Structure

Recommended files:

```text
/components/skills/accessibility/AssistControlsPanel.tsx
/components/skills/accessibility/AssistControlToggle.tsx
/components/skills/accessibility/AssistControlGroup.tsx
/components/skills/accessibility/AssistControlDescription.tsx
/components/skills/accessibility/AccessibilityAssistProvider.tsx
/hooks/skills/useAccessibilityAssist.ts
/lib/skills/accessibility/defaultAssistSettings.ts
/lib/skills/accessibility/mergeAssistSettings.ts
/lib/skills/accessibility/types.ts
```

Adapt paths to existing project structure.

If Shared Game Shell already contains an assist panel, refine it instead of creating a duplicate.

---

## 10. Suggested Context / Hook Pattern

Use or adapt:

```ts
type AccessibilityAssistContextValue = {
  settings: AccessibilityAssistSettings;
  updateSetting: <K extends keyof AccessibilityAssistSettings>(
    key: K,
    value: AccessibilityAssistSettings[K]
  ) => void;
  resetAssistSettings: () => void;
  saveStatus?: "idle" | "saving" | "saved" | "sync_later" | "error_soft";
};
```

Suggested hook:

```ts
function useAccessibilityAssist(): AccessibilityAssistContextValue;
```

Games can consume settings:

```ts
const { settings } = useAccessibilityAssist();

const targetSize = settings.largerTargets ? "large" : "default";
const speedMultiplier = settings.slowerMode ? 0.65 : 1;
const showParticles = !settings.reducedMotion;
```

---

## 11. Grade-Based Defaults

Defaults may vary by grade.

### K–2 Defaults

Recommended:

```text
Keyboard Coach visible when relevant
larger targets enabled or easy to access
larger letters enabled or easy to access
reduced simultaneous targets available
sound enabled by default
reduced motion off by default but easy to enable
```

### 3rd–5th Defaults

Recommended:

```text
Keyboard Coach compact or optional when relevant
larger targets optional
slower mode optional
more detailed stats available
assist panel available but less intrusive
```

Important:

Defaults should not override saved student preferences.

---

## 12. Persistence Rules

Accessibility settings should persist if the existing architecture supports preferences.

Suggested flow:

```text
User changes assist setting
→ Update local state immediately
→ Attempt preference save through Supabase Progress Layer / user settings helper
→ Save success?
```

If yes:

```text
Show “Preference saved.”
```

If no:

```text
Continue locally
Show “Preference will sync when available.”
```

Do not interrupt gameplay if preference saving fails.

Do not show raw database errors to students.

---

## 13. Relationship to Shared Game Shell

Shared Game Shell should provide access to assist settings.

Possible access points:

```text
top bar Assist button
pause modal Assist Settings button
settings panel inside game shell
round summary accessibility state if relevant
```

The Shared Game Shell should own:

```text
assist panel placement
assist modal/panel opening
assist button display
focus handling when assist panel opens
```

The Accessibility / Assist Controls system should own:

```text
assist setting definitions
labels
state
toggles
descriptions
setting update behavior
```

---

## 14. Relationship to Keyboard Coach

Keyboard Coach settings are part of assist controls but should use the Keyboard Coach shared system.

Assist panel may expose:

```text
Keyboard Coach
Keyboard Coach Mode: Full / Compact / Minimal / Hidden
Show Home Row
Show Finger Guidance
Show Path Hint
```

Important:

```text
Do not duplicate Keyboard Coach logic.
Do not create per-game keyboard coach settings.
Do not show duplicate keyboards.
```

---

## 15. Relationship to XP / Round Summary System

Round summary should reflect accessibility settings only if useful.

Possible examples:

```text
Keyboard Coach Used: Full
Extra Guidance Used: Yes
Reduced Motion: On
```

But avoid framing assist usage negatively.

Do not reduce XP or shame the student for using assist settings.

---

## 16. Relationship to Supabase Progress Layer

Supabase Progress Layer may persist preferences and optionally record assist usage in game-specific stats.

Recommended separation:

```text
preferences save current settings
round results may record whether assist was used
```

Examples:

```ts
game_specific_stats: {
  assist_mode_used: true,
  keyboard_coach_used: true,
  keyboard_coach_mode: "full"
}
```

Do not store unnecessary sensitive information.

---

## 17. UI Layout Rules

Assist panel should be:

```text
clear
grouped
readable
not overwhelming
touch-friendly
keyboard-navigable where practical
easy to close
available from pause/top bar
```

Recommended groups:

```text
Visual Support
Motion & Pace
Keyboard Support
Sound
Target Support
```

Possible panel sections:

```text
Visual Support:
- High Contrast
- Larger Text

Motion & Pace:
- Reduced Motion
- Slower Mode

Keyboard Support:
- Keyboard Coach
- Keyboard Coach Mode
- Home Row Guidance

Target Support:
- Larger Targets
- Larger Letters
- Reduced Simultaneous Targets

Sound:
- Sound On / Off
```

---

## 18. Positive Copy Examples

Use:

```text
Extra Guidance
Make letters larger
Make targets easier to see
Slow things down
Show keyboard help
Reduce motion
Use high contrast
Show fewer targets at once
Sound on
Sound off
```

Avoid:

```text
Make it easy
I am struggling
Low skill mode
Bad at typing help
Disable hard mode
```

---

## 19. Visual Design Rules

Use Sage Quest Kids visual language:

```text
deep navy background
rounded panels
sky blue active states
teal toggles
lime saved states
soft purple assist states
warm orange sync-later/fail-soft states
large readable labels
soft shadows
calm icons
```

Avoid:

```text
medicalized UI
warning-heavy UI
red failure styling
shame labels
scary alerts
casino-style reward visuals
coins/gems/cash
leaderboard/ranking visuals
chat/social visuals
```

---

## 20. Accessibility Requirements

The assist controls themselves must be accessible.

Support or safely stub:

```text
keyboard navigation
visible focus states
touch-friendly controls
screen-reader-friendly labels
clear on/off states
non-color-only indicators
reduced motion
high contrast
large text
```

Control state should be understandable through:

```text
label
description
toggle position
icon
text status
border
color
```

Do not rely only on color.

---

## 21. Performance Rules

Assist settings should update without making games lag.

Avoid:

```text
expensive rerenders across all games
rebuilding entire game state unnecessarily
heavy animation dependencies
large context updates on every frame
```

Recommended:

```text
memoized settings context
game-specific selectors where useful
CSS variable changes for visual settings
props/context only for settings that affect gameplay
local state update first, async save after
```

---

## 22. Guardrails

Do not add:

```text
shame-based assist labels
easy/weak/remedial mode language
XP penalties for assist usage
public labels showing a child used assist
medical/diagnostic labels
coins/gems/cash
store/shop
leaderboards
chat/messaging
scary alerts
raw backend errors
```

---

## 23. Suggested TypeScript Types

```ts
type KeyboardCoachMode = "full" | "compact" | "minimal" | "hidden";

type AssistSaveStatus = "idle" | "saving" | "saved" | "sync_later" | "error_soft";

type AccessibilityAssistSettings = {
  soundEnabled: boolean;
  reducedMotion: boolean;
  highContrast: boolean;
  largerText: boolean;
  largerTargets: boolean;
  largerLetters: boolean;
  slowerMode: boolean;
  reducedSimultaneousTargets: boolean;
  keyboardCoachEnabled: boolean;
  keyboardCoachMode: KeyboardCoachMode;
  showHomeRow: boolean;
  showFingerGuidance: boolean;
  showPathHint: boolean;
};

type AccessibilityAssistContextValue = {
  settings: AccessibilityAssistSettings;
  updateSetting: <K extends keyof AccessibilityAssistSettings>(
    key: K,
    value: AccessibilityAssistSettings[K]
  ) => void;
  resetAssistSettings: () => void;
  saveStatus: AssistSaveStatus;
};
```

---

## 24. Suggested Defaults

```ts
const defaultAccessibilityAssistSettings: AccessibilityAssistSettings = {
  soundEnabled: true,
  reducedMotion: false,
  highContrast: false,
  largerText: false,
  largerTargets: false,
  largerLetters: false,
  slowerMode: false,
  reducedSimultaneousTargets: false,
  keyboardCoachEnabled: true,
  keyboardCoachMode: "compact",
  showHomeRow: true,
  showFingerGuidance: true,
  showPathHint: true
};
```

K–2 override example:

```ts
const k2AccessibilityAssistDefaults: Partial<AccessibilityAssistSettings> = {
  largerLetters: true,
  largerTargets: true,
  keyboardCoachEnabled: true,
  keyboardCoachMode: "full",
  showHomeRow: true,
  showFingerGuidance: true
};
```

3rd–5th override example:

```ts
const grade35AccessibilityAssistDefaults: Partial<AccessibilityAssistSettings> = {
  keyboardCoachEnabled: true,
  keyboardCoachMode: "compact",
  largerLetters: false,
  largerTargets: false
};
```

Saved preferences should override grade defaults.

---

## 25. Game Consumption Examples

### Droplets

```ts
const dropletFallSpeed = settings.slowerMode ? baseFallSpeed * 0.65 : baseFallSpeed;
const maxActiveDroplets = settings.reducedSimultaneousTargets ? 1 : defaultMaxDroplets;
const letterSize = settings.largerLetters ? "large" : "default";
const showSway = !settings.reducedMotion;
```

### Memory Match

```ts
const cardSize = settings.largerTargets ? "large" : "default";
const flipAnimationEnabled = !settings.reducedMotion;
const highContrastCards = settings.highContrast;
```

### Gravity Workshop

```ts
const toolButtonSize = settings.largerTargets ? "large" : "default";
const simulationMotion = settings.reducedMotion ? "minimal" : "full";
const highContrastGoalLine = settings.highContrast;
```

### Shakerz

```ts
const clickTargetSize = settings.largerTargets ? "large" : "default";
const shakeIntensity = settings.reducedMotion ? 0 : defaultShakeIntensity;
const targetSpawnCount = settings.reducedSimultaneousTargets ? 1 : defaultSpawnCount;
```

---

## 26. MVP Scope

MVP should include:

```text
shared assist settings type
shared default settings
assist panel UI
sound toggle
reduced motion toggle
high contrast toggle
larger targets / letters toggle
slower mode toggle
Keyboard Coach settings access
reduced simultaneous targets toggle
local state update
preference save if supported
fail-soft preference save copy
Shared Game Shell integration
```

---

## 27. Future Scope

Future improvements may include:

```text
per-student saved assist profiles
teacher-configurable supports
parent accessibility settings
game-specific assist recommendations
screen-reader tuning
colorblind palette presets
motor-control assist presets
attention-support presets
AI-personalized assist suggestions
```

Do not overbuild future scope for MVP unless already supported.

---

## 28. Testing Checklist

### Assist Panel

* [ ] Assist panel opens from Shared Game Shell.
* [ ] Assist panel opens from pause modal if supported.
* [ ] Toggles display clearly.
* [ ] Toggles update local state immediately.
* [ ] Panel can close.
* [ ] Labels are supportive and non-shaming.

### Settings

* [ ] Sound toggle works or is safely stubbed.
* [ ] Reduced Motion works or is safely stubbed.
* [ ] High Contrast works or is safely stubbed.
* [ ] Larger Targets works or is safely stubbed.
* [ ] Larger Letters works or is safely stubbed.
* [ ] Slower Mode works or is safely stubbed.
* [ ] Reduced Simultaneous Targets works or is safely stubbed.
* [ ] Keyboard Coach settings connect to Keyboard Coach system.

### Persistence

* [ ] Settings save if preference helpers exist.
* [ ] Save failure does not interrupt gameplay.
* [ ] “Preference saved.” appears when appropriate.
* [ ] “Preference will sync when available.” appears when appropriate.
* [ ] Raw backend errors are not shown.

### Game Integration

* [ ] Droplets can consume assist settings.
* [ ] Keyboard Coach can consume assist settings.
* [ ] Shared Game Shell can display assist panel.
* [ ] Other games can safely ignore settings they do not use.
* [ ] No per-game duplicate assist panels appear.

### Accessibility

* [ ] Assist controls are keyboard navigable where practical.
* [ ] Focus states are visible.
* [ ] Touch targets are large enough.
* [ ] State is not color-only.
* [ ] High contrast improves readability.
* [ ] Reduced motion reduces animations.

### Guardrails

* [ ] No “Easy Mode” copy.
* [ ] No “Weak Mode” copy.
* [ ] No XP penalty for assist usage.
* [ ] No public labeling of assist use.
* [ ] No medical/diagnostic labels.
* [ ] No coins/gems/cash.
* [ ] No leaderboard/chat/social additions.

---

## 29. Codex Refinement Instruction

When using this spec with Codex, use this instruction:

```text
Refine or create the shared Accessibility / Assist Controls system using this spec. Do not create separate assist panels inside each game. Build one reusable assist settings pattern that can be accessed from Shared Game Shell and consumed by all Skills games. Use supportive language, not easy/weak/remedial language. Integrate Keyboard Coach settings without duplicating Keyboard Coach logic. Persist preferences through existing settings/progress helpers if available, fail softly if saving fails, and respect reduced motion/high contrast across shared systems and games.
```

---

## 30. Acceptance Criteria

Accessibility / Assist Controls are acceptable when:

```text
they provide one reusable assist settings pattern
they integrate with Shared Game Shell
they integrate with Keyboard Coach
games can consume settings without duplicating panels
settings update locally immediately
settings persist if supported
save failure is fail-soft
labels are supportive and non-shaming
reduced motion affects animations
high contrast improves readability
larger targets/letters and slower mode can be consumed by games
no XP penalties or public assist labels are introduced
no monetization/social/leaderboard/chat patterns are introduced
```


