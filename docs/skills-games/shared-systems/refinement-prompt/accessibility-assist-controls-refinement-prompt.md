````markdown
# Accessibility / Assist Controls Refinement Prompt

**File:** `/docs/skills-games/shared-systems/refinement-prompt/accessibility-assist-controls-refinement-prompt.md`  
**System:** Accessibility / Assist Controls  
**Module:** Sage Quest Kids – Skills  
**Prompt Type:** Codex refinement prompt  
**Purpose:** Refine or create the shared accessibility and assist-control system used by all Skills Module games and shared systems.

---

## Codex Prompt

You are working inside the existing Sage Quest Kids application.

Goal:

Refine or create the shared **Accessibility / Assist Controls** system using the available Accessibility / Assist Controls spec, the existing app architecture, and the earlier shared polish/accessibility/progression prompt.

Accessibility / Assist Controls is **not** a standalone game.

It is the shared assistive settings system used across Skills Module games and shared systems to support:

- sound on/off
- reduced motion
- high contrast
- larger text
- larger targets
- larger letters
- slower mode
- reduced simultaneous targets
- Keyboard Coach visibility
- Keyboard Coach mode
- home-row guidance
- finger/path guidance
- fail-soft preference saving

The goal is to make every Skills game more usable without creating separate assist panels inside each game.

---

## Important Architecture Rules

Do not rebuild the entire app.

Do not create a new authentication system.

Do not create a new profile system.

Do not create a duplicate settings system if one already exists.

Do not create separate assist panels inside each individual game unless technically unavoidable.

Do not duplicate Keyboard Coach logic.

Do not create per-game Keyboard Coach systems.

Do not introduce XP penalties for assist usage.

Do not label students publicly as using assist settings.

Do not create medical, diagnostic, remedial, or shame-based assist labels.

Use existing shared systems wherever available:

- Shared Game Shell
- Keyboard Coach
- Supabase Progress Layer
- XP / Round Summary System
- existing sound/mute settings
- existing accessibility settings
- existing Supabase preference helpers
- existing game metadata
- existing grade difficulty config
- existing UI components/styles

If similar assist/accessibility components already exist, refine them instead of creating replacements.

---

## Primary Specs / Source Files

Use these implementation references:

```text
/docs/skills-games/shared-systems/accessibility-assist-controls-spec.md
/docs/skills-games/shared-systems/shared-game-shell-spec.md
/docs/skills-games/shared-systems/keyboard-coach-spec.md
/docs/skills-games/shared-systems/supabase-progress-layer-spec.md
/docs/skills-games/shared-systems/xp-round-summary-system-spec.md
/docs/skills-games/initial-build-prompts/Shared-Polish-Accessibility-Progression-and-QA-Pass.md
````

The earlier shared polish/accessibility/progression prompt established:

* consistent Gaming module look and feel
* shared navigation and round-summary expectations
* reduced motion setting
* sound toggle
* keyboard guide visibility
* difficulty assist where relevant
* large readable text
* high contrast
* large buttons
* no harsh failure feedback
* no rapid flashing
* no tiny click targets
* no coin/gem/cash/store/casino visuals
* no public leaderboards
* no chat
* no unnecessary child personal data
* Supabase fail-soft behavior
* shared components and utilities
* grade-aware difficulty and content

Preserve these requirements and align them with the new shared Accessibility / Assist Controls system.

---

## Primary Objective

Create one reusable assist settings pattern that can be accessed through the Shared Game Shell and consumed by all Skills games.

The system should support:

* shared assist settings state
* assist settings UI panel
* supportive setting labels
* local setting updates
* optional Supabase preference persistence
* fail-soft preference save behavior
* game-consumable settings
* Keyboard Coach settings integration
* reduced motion support across shared systems
* high contrast support across shared systems
* large-target and large-letter settings
* slower-mode settings
* reduced simultaneous target settings

The system should not assume every game uses every setting.

Games should consume only the settings that apply to their mechanics.

---

## Core Product Rule

Every Skills game should use the shared Accessibility / Assist Controls system where possible.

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
setting descriptions
setting state shape
setting update behavior
positive assist language
reduced motion preference
high contrast preference
sound preference
larger target preference
larger letter preference
slower mode preference
Keyboard Coach preference access
assist setting propagation to games
```

The Shared Game Shell owns:

```text
assist panel placement
assist button
modal/panel wrapper
pause/assist access behavior
focus handling
```

The Supabase Progress Layer owns:

```text
preference persistence if supported
fail-soft preference save behavior
settings save status
```

---

## Supported Games

The shared assist system should support all Skills games:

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

---

## Assist Philosophy

Assist controls should feel supportive, not remedial.

Use labels like:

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
Make letters larger
Make targets easier to see
Slow things down
Show keyboard help
Show fewer targets at once
```

Avoid labels like:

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

## Required Assist Settings

Use or adapt this shared type:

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
```

Not every game needs every setting.

Games should safely ignore settings that do not apply.

---

## Recommended MVP Settings

Prioritize these for MVP:

```text
Sound
Reduced Motion
High Contrast
Larger Targets
Larger Letters
Slower Mode
Keyboard Coach
Keyboard Coach Mode
Reduced Simultaneous Targets
```

These cover the major shared needs across keyboard, mouse, drag/drop, click, and STEM/sandbox games.

---

## Suggested Component Structure

Recommended files may include:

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

Adapt paths to the existing project structure.

If the Shared Game Shell already contains an assist panel, refine it into a shared implementation instead of creating a duplicate panel.

---

## Suggested Context / Hook Pattern

Use or adapt:

```ts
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

## Suggested Defaults

Use or adapt:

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

Do not override a student’s saved settings when grade changes unless the user intentionally resets settings.

---

## Grade-Based Assist Behavior

### Kindergarten

Recommended behavior:

```text
very slow pacing where relevant
large targets
larger letters
fewer simultaneous targets
clear audio/visual guidance
Keyboard Coach full when relevant
no timer by default where practical
```

### 1st Grade

Recommended behavior:

```text
slow pacing
large targets
basic letter/word guidance
Keyboard Coach full or compact when relevant
reduced simultaneous targets available
```

### 2nd Grade

Recommended behavior:

```text
moderate pacing
larger letters optional
Keyboard Coach compact/full depending on game
reduced simultaneous targets available
```

### 3rd Grade

Recommended behavior:

```text
medium difficulty
Keyboard Coach compact or optional
more detailed stats available
assist panel available but not intrusive
```

### 4th–5th Grade

Recommended behavior:

```text
harder challenges
Keyboard Coach can be compact/minimal/hidden
larger targets optional
slower mode optional
older students should not be forced into babyish visuals
```

Important:

Changing grade should reset only the current round if needed, not all saved progress.

Save progress with `grade_level` included where progress saving is involved.

---

## Setting Definitions

### Sound

Controls whether game and shared-system sounds play.

```text
soundEnabled: true / false
```

Rules:

```text
sound must be optional
visual feedback must still work without sound
no critical information should be audio-only
mute state should be respected by all games and shared systems
```

Allowed sounds include:

```text
soft chime
gentle pop
page flip
soft puzzle snap
calm success tone
light whoosh
nature tone
```

Avoid:

```text
coin sounds
cash register sounds
casino sounds
slot-machine sounds
loud buzzer
shame/failure sounds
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
disable rapid flashing
disable looping animations
disable pulsing effects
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
more readable stat chips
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
larger drop zones
```

---

### Larger Letters

Increases size of letters, typing prompts, keyboard prompts, or word targets.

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
Keyboard Coach
```

Examples:

```text
larger falling letters
larger word prompts
larger active key labels
larger sequence cards
larger keyboard key labels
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
Target Tracker Adventure
Shakerz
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

## Relationship to Shared Game Shell

Shared Game Shell should provide access to assist settings.

Possible access points:

```text
top bar Assist button
pause modal Assist Settings button
settings panel inside game shell
round summary accessibility state if relevant
```

Shared Game Shell owns:

```text
assist panel placement
assist modal/panel opening
assist button display
focus handling when assist panel opens
```

Accessibility / Assist Controls owns:

```text
assist setting definitions
labels
state
toggles
descriptions
setting update behavior
```

Important:

```text
The shell opens the panel.
The assist system owns the settings.
Games consume the settings.
```

---

## Relationship to Keyboard Coach

Keyboard Coach settings are part of assist controls, but Keyboard Coach logic remains in the Keyboard Coach system.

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

## Relationship to XP / Round Summary System

Round summary may show assist usage only if useful and positive.

Possible examples:

```text
Keyboard Coach Used: Full
Extra Guidance Used: Yes
Reduced Motion: On
```

Avoid framing assist usage negatively.

Do not reduce XP because assist settings were used.

Do not shame or label the student for using assist settings.

---

## Relationship to Supabase Progress Layer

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

Do not expose raw preference-save errors to students.

---

## Persistence Flow

When a user changes a setting:

```text
User changes assist setting
→ Update local state immediately
→ Notify active game/shared systems
→ Attempt preference save if helper exists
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

Rules:

```text
do not interrupt gameplay if preference save fails
do not reset the round if preference save fails
do not show raw database errors
do not block the assist panel
```

---

## Game Consumption Examples

### Droplets

```ts
const dropletFallSpeed = settings.slowerMode ? baseFallSpeed * 0.65 : baseFallSpeed;
const maxActiveDroplets = settings.reducedSimultaneousTargets ? 1 : defaultMaxDroplets;
const letterSize = settings.largerLetters ? "large" : "default";
const showSway = !settings.reducedMotion;
const coachMode = settings.keyboardCoachEnabled ? settings.keyboardCoachMode : "hidden";
```

### Word Storm

```ts
const wordFallSpeed = settings.slowerMode ? baseFallSpeed * 0.7 : baseFallSpeed;
const maxActiveWords = settings.reducedSimultaneousTargets ? 1 : defaultMaxWords;
const wordTextSize = settings.largerLetters ? "large" : "default";
const showStormEffects = !settings.reducedMotion;
```

### Typing Meteor Defense

```ts
const meteorSpeed = settings.slowerMode ? baseMeteorSpeed * 0.65 : baseMeteorSpeed;
const maxMeteors = settings.reducedSimultaneousTargets ? 1 : defaultMaxMeteors;
const showKeyboardGuide = settings.keyboardCoachEnabled;
const targetKeySize = settings.largerLetters ? "large" : "default";
```

### Memory Match

```ts
const cardSize = settings.largerTargets ? "large" : "default";
const flipAnimationEnabled = !settings.reducedMotion;
const highContrastCards = settings.highContrast;
```

### Story Sort

```ts
const cardSize = settings.largerTargets ? "large" : "default";
const dropZoneSize = settings.largerTargets ? "large" : "default";
const dragAnimationEnabled = !settings.reducedMotion;
const clickToPlaceEnabled = true;
```

### Target Tracker Adventure

```ts
const targetSize = settings.largerTargets ? "large" : "default";
const targetSpeed = settings.slowerMode ? baseSpeed * 0.7 : baseSpeed;
const targetCount = settings.reducedSimultaneousTargets ? 1 : defaultTargetCount;
const motionEffectsEnabled = !settings.reducedMotion;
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

## UI Layout Rules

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
Target Support
Sound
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
- Finger Guidance
- Path Hint

Target Support:
- Larger Targets
- Larger Letters
- Reduced Simultaneous Targets

Sound:
- Sound On / Off
```

---

## UI Copy Requirements

Use:

```text
Extra Guidance
Make letters larger
Make targets easier to see
Slow things down
Show keyboard help
Show home row
Show finger guidance
Show fewer targets at once
Reduce motion
Use high contrast
Sound on
Sound off
Preference saved.
Preference will sync when available.
```

Avoid:

```text
Easy Mode
Weak Mode
Bad at Typing Help
Low Skill Mode
Beginner Only
Disable Hard Mode
Remedial
Save failed
Database error
```

---

## Visual Direction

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

## Accessibility Requirements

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

## Performance Requirements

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
local state update first
async save after local update
debounced preference save if needed
```

Do not add heavy dependencies just for assist controls.

---

## Start With Droplets and Keyboard Coach

Start integration with:

```text
Droplets
Keyboard Coach
Shared Game Shell
```

Droplets should consume:

```text
slowerMode
largerLetters
reducedMotion
reducedSimultaneousTargets
keyboardCoachEnabled
keyboardCoachMode
soundEnabled
highContrast
```

Keyboard Coach should consume:

```text
keyboardCoachEnabled
keyboardCoachMode
showHomeRow
showFingerGuidance
showPathHint
reducedMotion
highContrast
largerLetters
```

Shared Game Shell should provide:

```text
Assist button
Assist Settings panel/modal
Preference saved / sync-later status
Access from pause modal
```

Then expand to:

```text
Word Storm
Typing Meteor Defense
Memory Match
Story Sort
Target Tracker Adventure
Gravity Workshop
Shakerz
all other Skills games
```

---

## Guardrails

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
ranking
chat/messaging
social pressure
scary alerts
raw backend errors
```

---

## MVP Acceptance Criteria

Accessibility / Assist Controls are acceptable when:

* they provide one reusable assist settings pattern
* they integrate with Shared Game Shell
* they integrate with Keyboard Coach
* games can consume settings without duplicating panels
* settings update locally immediately
* settings persist if helpers exist
* save failure is fail-soft
* labels are supportive and non-shaming
* reduced motion affects animations
* high contrast improves readability
* larger targets/letters and slower mode can be consumed by games
* reduced simultaneous targets can be consumed by games
* no XP penalties or public assist labels are introduced
* no monetization/social/leaderboard/chat patterns are introduced

---

## Testing Checklist

After implementation, run the project’s existing lint/type/build/test commands if available.

Verify:

### Assist Panel

* [ ] Assist panel opens from Shared Game Shell.
* [ ] Assist panel opens from pause modal if supported.
* [ ] Toggles display clearly.
* [ ] Toggles update local state immediately.
* [ ] Panel can close.
* [ ] Labels are supportive and non-shaming.
* [ ] No “Easy Mode” copy appears.
* [ ] No “Weak Mode” copy appears.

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
* [ ] Settings still apply locally if save fails.

### Game Integration

* [ ] Droplets can consume assist settings.
* [ ] Keyboard Coach can consume assist settings.
* [ ] Shared Game Shell can display assist panel.
* [ ] Other games can safely ignore settings they do not use.
* [ ] No per-game duplicate assist panels appear.
* [ ] Keyboard games do not create duplicate Keyboard Coach controls.

### Accessibility

* [ ] Assist controls are keyboard navigable where practical.
* [ ] Focus states are visible.
* [ ] Touch targets are large enough.
* [ ] State is not color-only.
* [ ] High contrast improves readability.
* [ ] Reduced motion reduces animations.
* [ ] Sound is optional.
* [ ] No critical information is sound-only.

### Grade Behavior

* [ ] K–2 can receive larger targets/letters and stronger guidance.
* [ ] 3rd–5th can use compact/minimal assist without babyish visuals.
* [ ] Saved preferences override grade defaults.
* [ ] Changing grade does not wipe saved progress.
* [ ] Changing grade resets only the current round if needed.

### Guardrails

* [ ] No assist setting causes XP penalty.
* [ ] No public label exposes assist usage.
* [ ] No medical/diagnostic labels.
* [ ] No shame-based labels.
* [ ] No coins/gems/cash.
* [ ] No store/shop.
* [ ] No leaderboard/ranking.
* [ ] No chat/social additions.
* [ ] No scary/raw backend errors.

If any commands fail, summarize:

1. what failed
2. why it failed
3. what was fixed
4. what still needs human review

---

## Deliverable

Deliver a refined working Accessibility / Assist Controls system that:

* provides one shared assist settings pattern
* integrates with Shared Game Shell
* integrates with Keyboard Coach
* can be consumed by all Skills games
* supports sound, reduced motion, high contrast, larger text, larger targets, larger letters, slower mode, reduced simultaneous targets, and Keyboard Coach settings
* updates locally immediately
* persists preferences if supported
* fails softly if saving fails
* uses supportive, non-shaming language
* supports K–5 grade differences
* avoids duplicate per-game assist panels
* avoids XP penalties, public assist labels, medicalized labels, monetization, leaderboards, chat, harsh feedback, and shame-based patterns

