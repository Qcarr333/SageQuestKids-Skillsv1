````markdown
# Keyboard Coach Refinement Prompt

**File:** `/docs/skills-games/shared-systems/refinement-prompt/keyboard-coach-refinement-prompt.md`  
**System:** Keyboard Coach  
**Module:** Sage Quest Kids – Skills  
**Prompt Type:** Codex refinement prompt  
**Purpose:** Refine or create the shared Keyboard Coach system as a reusable instructional overlay for all keyboard-based games.

---

## Codex Prompt

You are working inside the existing Sage Quest Kids application.

Goal:

Refine or create the shared **Keyboard Coach** system using the available Keyboard Coach spec and existing app architecture.

Keyboard Coach is **not** a standalone game.

Keyboard Coach is a reusable instructional overlay system used across keyboard-based games and future learning modules.

Primary purpose:

Teach K–5 students:

- keyboard familiarity
- proper finger placement
- home-row awareness
- key location
- finger transitions
- typing confidence
- typing rhythm
- keyboard muscle memory

Keyboard Coach should support the Skills/Gaming module without duplicating keyboard logic inside each individual game.

---

## Important Architecture Rules

Do not rebuild the entire app.

Do not create a new authentication system.

Do not create a new profile system.

Do not create a separate game framework.

Do not create separate Keyboard Coach implementations inside each game.

Do not create duplicate keyboard panels inside one game.

Build or refine **one shared reusable Keyboard Coach system** that keyboard-based games can call.

Use existing shared systems wherever available:

- existing user profile/session helpers
- existing Supabase settings/preferences structure
- existing Skills/Gaming layout patterns
- existing accessibility settings
- existing sound/mute settings
- existing game shell components if available

If a shared component already exists, refine it instead of creating a replacement.

---

## Primary Spec

Use the implementation spec located at:

```text
/docs/skills-games/shared-systems/keyboard-coach-spec.md
````

Keyboard Coach should be available to games through a shared API/hook/provider pattern.

Recommended files may include:

```text
/components/skills/keyboard-coach/KeyboardCoachProvider.tsx
/components/skills/keyboard-coach/KeyboardCoachOverlay.tsx
/components/skills/keyboard-coach/KeyboardCoachKey.tsx
/components/skills/keyboard-coach/KeyboardCoachPathHint.tsx
/components/skills/keyboard-coach/KeyboardCoachModeToggle.tsx
/components/skills/keyboard-coach/KeyboardCoachSettingsPanel.tsx
/hooks/skills/useKeyboardCoach.ts
/lib/skills/keyboardCoach/fingerMap.ts
/lib/skills/keyboardCoach/keyboardLayout.ts
/lib/skills/keyboardCoach/keyHelpers.ts
```

Adapt paths to the existing project structure if different.

---

## Primary Objective

Create a shared Keyboard Coach system that allows keyboard-based games to set:

* active target key
* current word sequence
* current pattern sequence
* current command sequence
* current symbol/number target
* mode preference
* visibility preference
* home-row guidance preference
* finger/path guidance preference

The system should visually show students how to find and press the correct key from the home-row resting position.

---

## Core Product Rule

Keyboard Coach is the keyboard guidance layer.

For games like Droplets:

```text
The bottom keyboard is the Keyboard Coach.
```

Do not render:

```text
a separate right-side Keyboard Coach keyboard panel
a duplicate keyboard display
two simultaneous keyboard systems
a game-specific Keyboard Coach clone
```

The system should be reusable and configurable.

---

## Supported Display Modes

Implement or safely stub these modes:

```ts
type KeyboardCoachMode = "full" | "compact" | "minimal" | "hidden";
```

### Full Mode

Use for:

* Kindergarten
* 1st grade
* 2nd grade
* early keyboard practice
* students needing extra guidance

Should show:

* full keyboard
* home-row keys
* active target key
* optional finger guidance
* optional movement/path hint
* show/hide control

### Compact Mode

Use for:

* 3rd–5th grade
* games needing more screen space
* intermediate typists

Should show:

* target key
* nearby key area or relevant keyboard row
* current sequence support
* option to expand

### Minimal Mode

Use for:

* older students
* fast gameplay
* advanced mode

Should show:

* active target key
* small finger hint or text hint
* little screen footprint

### Hidden Mode

Use for:

* confident typists
* user preference
* screen-space-sensitive gameplay

Should show:

* no keyboard
* optional “Show Keyboard Coach” button if appropriate

---

## Grade-Based Defaults

Use these defaults unless existing user settings override them:

| Grade        | Default Mode       |
| ------------ | ------------------ |
| Kindergarten | Full               |
| 1st Grade    | Full               |
| 2nd Grade    | Full               |
| 3rd Grade    | Compact or Full    |
| 4th Grade    | Compact            |
| 5th Grade    | Compact or Minimal |

Assist settings may force Full mode if needed.

User preferences should persist where supported.

---

## Keyboard Layout

Support standard QWERTY.

Recommended visible rows:

```text
Q W E R T Y U I O P
A S D F G H J K L ;
Z X C V B N M , . /
```

Support number row and symbols where needed for:

* Math Key Quest
* Code Keys Workshop
* Shape Shifter
* future Coding module

Home-row keys should be emphasized:

```text
A S D F    J K L ;
```

The home-row keys should remain subtly highlighted when the coach is visible.

---

## Finger Guidance

Keyboard Coach should optionally show which finger should press the target key.

Suggested finger mapping:

```text
Left pinky: Q A Z
Left ring: W S X
Left middle: E D C
Left index: R F V T G B
Right index: Y H N U J M
Right middle: I K ,
Right ring: O L .
Right pinky: P ; /
Thumbs: Space
```

Visual guidance may include:

* subtle finger icon
* colored finger-zone highlight
* dotted movement path
* small label such as “left index”
* home-row-to-target path

Avoid large distracting hands or anything that obstructs gameplay.

---

## Movement Path Guidance

Keyboard Coach should optionally show the movement from home row to the target key.

Examples:

```text
F → R
J → U
A → Q
K → I
```

For Droplets:

```text
active letter: r
home key: f
path: f → r
```

For Word Storm:

```text
active word: rain
sequence: r → a → i → n
current path: f → r
```

Path guidance should be subtle, optional, and disabled or simplified in reduced-motion mode.

---

## Supported API Behavior

Create or refine a shared hook/API.

Games should be able to call:

```ts
keyboardCoach.setTarget({
  key: activeKey,
  displayKey: activeKey,
  mode: "single_key",
  hint: "Press the highlighted key.",
  source: "game_key"
});
```

For words:

```ts
keyboardCoach.setSequence({
  sequence: currentWord.split(""),
  currentIndex,
  mode: "word",
  completedKeys: currentWord.slice(0, currentIndex).split(""),
  upcomingKeys: currentWord.slice(currentIndex + 1).split("")
});
```

For home-row or rhythm patterns:

```ts
keyboardCoach.setSequence({
  sequence: ["a", "s", "d", "f", "j", "k", "l", ";"],
  currentIndex,
  mode: "pattern"
});
```

For math/coding symbols:

```ts
keyboardCoach.setTarget({
  key: ";",
  mode: "symbol",
  hint: "Use your right pinky for semicolon.",
  source: "code_keys_workshop"
});
```

On game exit/unmount:

```ts
keyboardCoach.clear();
```

---

## Suggested TypeScript Interfaces

Use these as guidance, adapting to the project’s existing style.

```ts
type KeyboardCoachTarget = {
  key: string;
  displayKey?: string;
  mode: "single_key" | "word" | "pattern" | "symbol" | "number";
  hint?: string;
  source?: string;
};
```

```ts
type KeyboardCoachSequence = {
  sequence: string[];
  currentIndex: number;
  mode: "word" | "pattern" | "sentence" | "command";
  completedKeys?: string[];
  upcomingKeys?: string[];
};
```

```ts
type KeyboardCoachSettings = {
  enabled: boolean;
  mode: "full" | "compact" | "minimal" | "hidden";
  showHomeRow: boolean;
  showFingerGuidance: boolean;
  showPathHint: boolean;
  showNextKeyPreview: boolean;
  keyLabelMode: "uppercase" | "lowercase" | "match_target";
  reducedMotion: boolean;
  highContrast: boolean;
  position: "bottom" | "floating" | "inline";
};
```

```ts
type KeyboardCoachContextValue = {
  target: KeyboardCoachTarget | null;
  sequence: KeyboardCoachSequence | null;
  settings: KeyboardCoachSettings;
  setTarget: (target: KeyboardCoachTarget | null) => void;
  setSequence: (sequence: KeyboardCoachSequence | null) => void;
  updateSettings: (settings: Partial<KeyboardCoachSettings>) => void;
  clear: () => void;
};
```

---

## Visual Direction

Keyboard Coach should visually align with Sage Quest Kids.

Use:

* rounded keys
* readable key labels
* deep navy / slate base keys
* sky blue / teal active key highlight
* subtle home-row glow
* lime success highlight
* soft purple retry highlight
* dotted teal path hint
* calm transitions
* clear focus states

Avoid:

* harsh red error states
* flashing keys
* tiny unreadable labels
* dark intimidating keyboard visuals
* distracting particle overload
* aggressive bouncing
* constant pulsing

---

## Animation Rules

Animations should be simple and low-distraction.

Allowed:

* key highlight fade
* small glow pulse
* dotted path draw
* mode switch fade
* gentle correct-key glow
* subtle retry cue

Reduced motion should simplify or disable:

* path drawing
* glow pulsing
* looping animations
* unnecessary transitions

Avoid:

* flashing keys
* shaking keyboard
* screen shake
* big hand animations covering content
* constantly bouncing keyboard
* harsh error animations

---

## Accessibility Requirements

Keyboard Coach should support or safely stub:

* reduced motion
* high contrast
* larger key labels
* scalable UI
* hide/show ability
* keyboard-only settings navigation
* clear focus states
* non-audio-only feedback
* touch-friendly settings controls

Keyboard Coach should not rely only on color.

Use shape, glow, outline, label, or icon reinforcement where appropriate.

---

## Settings and Persistence

Keyboard Coach settings should persist if existing user/student preferences support it.

Suggested settings:

```ts
type SavedKeyboardCoachPreferences = {
  keyboardCoachEnabled: boolean;
  keyboardCoachMode: "full" | "compact" | "minimal" | "hidden";
  keyboardCoachShowHomeRow: boolean;
  keyboardCoachShowFingerGuidance: boolean;
  keyboardCoachShowPathHint: boolean;
  keyboardCoachShowNextKeyPreview: boolean;
  keyboardCoachKeyLabelMode: "uppercase" | "lowercase" | "match_target";
};
```

Use existing student preferences/profile settings where available.

Do not create a new unrelated profile system.

If preference save fails:

* continue locally
* do not interrupt gameplay
* retry quietly if existing architecture supports it

---

## Supabase Alignment

Keyboard Coach is mostly a UI/helper system.

It does not need its own major database table for MVP unless the current app architecture already supports such a table.

Games may save usage in game-specific stats:

```ts
game_specific_stats: {
  keyboard_coach_used: boolean;
  keyboard_coach_mode?: "full" | "compact" | "minimal" | "hidden";
}
```

Persist long-term preferences through existing profile/student preferences systems where available.

Do not create duplicate profile/auth infrastructure.

---

## Game Integration Priority

Start with Droplets integration.

Droplets should:

* use shared `KeyboardCoachOverlay`
* update active key as letters change
* update word sequence progress
* show one integrated bottom keyboard only
* avoid right-side duplicate keyboard panel
* clear Keyboard Coach on exit

Then support reuse for:

* Word Storm
* Keyboard Expedition
* Code Keys Workshop
* Rhythm Row Typing
* Math Key Quest
* Shape Shifter
* Discovery Trails
* Typing Meteor Defense
* Word Builder Farm

---

## Game-Specific Integration Notes

### Droplets

Use for:

* active letter
* word sequence
* home-row guidance
* finger/path hint

Default:

```text
K–2: Full
3–5: Compact or Full
```

### Word Storm

Use for:

* active word
* current letter
* remaining letters

### Keyboard Expedition

Use for:

* direction words
* commands
* clues
* short sentence typing

### Code Keys Workshop

Use for:

* coding symbols
* semicolon
* braces
* parentheses
* number row
* command fragments

### Rhythm Row Typing

Use for:

* home-row sequences
* rhythm patterns
* next-key preview

### Math Key Quest

Use for:

* number row
* math symbols
* typed answers

### Shape Shifter

Use for:

* timed key prompts
* home-row mastery
* checkpoint practice

---

## Sound Rules

Keyboard Coach should remain primarily visual.

If sound is used, route it through the shared sound system.

Allowed:

* soft key highlight tone
* gentle correct-key cue
* subtle toggle click

Avoid:

* repeated nagging sounds
* harsh incorrect tones
* buzzers
* mechanical keyboard spam
* coin sounds
* cash register sounds
* casino sounds

Sound must respect mute/global sound settings.

---

## Guardrails

Do not build:

* separate Keyboard Coach per game
* duplicate keyboard panels
* game-specific keyboard systems
* a new auth/profile system
* public leaderboard logic
* chat or messaging
* monetized keyboard rewards
* coins
* gems
* cash/casino sounds
* harsh error states
* shame-based feedback
* distracting animations
* forced coach mode with no hide option

---

## MVP Acceptance Criteria

Keyboard Coach is acceptable when:

* it exists as a shared reusable system
* it has a provider/hook or equivalent shared API
* games can set active target keys
* games can set word/sequence progress
* active key highlighting works
* home-row reference is available
* Full / Compact / Minimal / Hidden modes are supported or safely stubbed
* Droplets uses it without rendering a duplicate keyboard
* the coach can be hidden and restored
* reduced motion is respected or safely stubbed
* high contrast is respected or safely stubbed
* settings persist if existing preference infrastructure supports it
* no new profile/auth system is created
* no monetization or harsh feedback patterns are introduced

---

## Testing Checklist

After implementation, run the project’s existing lint/type/build/test commands if available.

Verify:

### Shared Component

* [ ] `KeyboardCoachOverlay` renders.
* [ ] `useKeyboardCoach` hook or equivalent API is available.
* [ ] Target key can be set.
* [ ] Sequence can be set.
* [ ] Coach can be cleared.
* [ ] Mode can be changed.
* [ ] Hidden mode hides the coach.
* [ ] Full mode shows full keyboard.
* [ ] Compact mode works or is safely stubbed.
* [ ] Minimal mode works or is safely stubbed.

### Visual Behavior

* [ ] Active key highlights correctly.
* [ ] Home-row keys are visible when enabled.
* [ ] Correct key state shows gentle success.
* [ ] Retry state is gentle and non-punitive.
* [ ] Path/finger hint works or is safely stubbed.
* [ ] Reduced motion disables excessive animation.
* [ ] High contrast improves readability.

### Droplets Integration

* [ ] Droplets uses shared Keyboard Coach.
* [ ] Droplets does not render a second keyboard panel.
* [ ] Active letter updates the coach.
* [ ] Word sequence updates the coach.
* [ ] Coach clears on game exit.
* [ ] Coach respects game/user settings.

### Cross-Game Readiness

* [ ] API is reusable by other keyboard games.
* [ ] The implementation does not hardcode Droplets-only logic.
* [ ] Source/game key can be passed or inferred.
* [ ] Number/symbol support can be extended.

### Accessibility

* [ ] Coach can be hidden.
* [ ] Coach can be restored.
* [ ] Key labels remain readable.
* [ ] UI works on desktop.
* [ ] UI works on tablet.
* [ ] Sound is not required.
* [ ] Reduced motion works or is safely stubbed.

### Guardrails

* [ ] No duplicate keyboards.
* [ ] No monetization visuals.
* [ ] No coins/gems/cash language.
* [ ] No harsh incorrect-key language.
* [ ] No public leaderboard.
* [ ] No chat/messaging.
* [ ] No new profile/auth system.

If any commands fail, summarize:

1. what failed
2. why it failed
3. what was fixed
4. what still needs human review

---

## Deliverable

Deliver a refined working shared Keyboard Coach system that:

* supports reusable target-key guidance
* supports sequence/word guidance
* highlights the active key
* shows home-row reference
* supports Full / Compact / Minimal / Hidden modes
* can be integrated by multiple games
* begins with Droplets integration
* avoids duplicate keyboards
* respects existing app architecture
* respects accessibility settings
* safely aligns with Supabase/user preferences where available

```
```
