````markdown
# Keyboard Coach Spec

**System:** Keyboard Coach  
**Module:** Sage Quest Kids – Skills  
**Type:** Shared System / Reusable Overlay Component  
**Status:** Shared system planning and Codex refinement spec  
**Primary Purpose:** Provide keyboard guidance, home-row instruction, target-key highlighting, finger-path support, and typing confidence across all keyboard-based games.

---

## 1. Identity

| Field | Value |
|---|---|
| System Name | Keyboard Coach |
| Category | Shared Keyboard Guidance System |
| Primary Location | Shared Skills module component |
| Recommended Usage | Keyboard-based games and coding/typing activities |
| Primary Skill | Keyboard familiarity and typing confidence |
| Secondary Skills | Home-row awareness, finger movement, key recognition, sequencing, typing rhythm |
| Default Users | K–5 students |
| Shared Across | Droplets, Word Storm, Keyboard Expedition, Code Keys Workshop, Rhythm Row Typing, Math Key Quest, Shape Shifter, Discovery Trails, Typing Meteor Defense, future keyboard tools |

---

## 2. Purpose

Keyboard Coach is a reusable instructional overlay that helps students understand where keys are located and how to reach them from the home-row resting position.

It should help students answer:

```text
Where is the key?
Which finger should I use?
How do I move from home row to that key?
What key comes next?
Can I hide this if I no longer need help?
````

Keyboard Coach should support keyboard learning without becoming distracting or duplicative.

It is not a separate game.

It is a shared support system used by multiple games.

---

## 3. Core Product Rule

Keyboard Coach should be a **single reusable component** that can be integrated into keyboard games.

For games like Droplets, the bottom keyboard should be the Keyboard Coach.

Do not create:

```text
a separate right-side keyboard coach panel
duplicate keyboard displays
game-specific keyboard coach clones
multiple independent keyboard systems
```

Instead, use:

```text
one shared KeyboardCoachOverlay component
```

The overlay should adapt to each game’s layout, grade level, and assist settings.

---

## 4. Learning Goals

Keyboard Coach helps students build:

* key recognition
* home-row familiarity
* finger placement awareness
* hand movement confidence
* letter-to-key association
* typing sequence awareness
* keyboard muscle memory
* keyboard independence over time

It supports younger students without making older students feel like the experience is babyish.

---

## 5. Design Philosophy

Keyboard Coach should feel:

* helpful
* calm
* clear
* supportive
* optional
* non-judgmental
* visually integrated
* easy to hide

It should not feel:

* intrusive
* cluttered
* mandatory forever
* babyish for older students
* distracting
* punitive
* overly animated

The system should reinforce:

```text
guidance, not correction
support, not shame
confidence, not pressure
```

---

## 6. Supported Display Modes

Keyboard Coach should support four display modes.

```ts
type KeyboardCoachMode = "full" | "compact" | "minimal" | "hidden";
```

### Full Mode

Best for:

* Kindergarten
* 1st grade
* 2nd grade
* struggling typists
* early keyboard learning
* parent/teacher-guided practice

Includes:

* full keyboard layout
* active key highlight
* home-row reference
* optional finger guidance
* optional movement/path hint
* current sequence progress
* show/hide control

### Compact Mode

Best for:

* 3rd–5th grade
* limited screen space
* games with large active play areas
* students who need some support but not full keyboard guidance

Includes:

* target key
* nearby keys or relevant row
* home-row reminder
* current sequence indicator
* expand/collapse option

### Minimal Mode

Best for:

* older students
* advanced users
* fast gameplay
* low-distraction mode

Includes:

* active target key
* small finger hint
* optional sequence progress
* no full keyboard layout

### Hidden Mode

Best for:

* confident typists
* screen-space-sensitive gameplay
* user preference

Includes:

* no visible keyboard
* optional “Show Keyboard Coach” button
* game continues normally

---

## 7. Default Mode by Grade

Recommended default behavior:

| Grade        | Default Mode       |
| ------------ | ------------------ |
| Kindergarten | Full               |
| 1st Grade    | Full               |
| 2nd Grade    | Full               |
| 3rd Grade    | Compact or Full    |
| 4th Grade    | Compact            |
| 5th Grade    | Compact or Minimal |

User settings should override defaults when available.

Assist settings may force Full mode when needed.

---

## 8. Supported Games

Keyboard Coach should support the following games first:

| Game                  | Route                           | game_key                | Keyboard Coach Use                              |
| --------------------- | ------------------------------- | ----------------------- | ----------------------------------------------- |
| Droplets              | `/gaming/droplets`              | `droplets`              | Active letter, word sequence, home-row guidance |
| Word Storm            | `/gaming/word-storm`            | `word_storm`            | Falling word typing, active word sequence       |
| Keyboard Expedition   | `/gaming/keyboard-expedition`   | `keyboard_expedition`   | Typed commands, directions, short sentences     |
| Code Keys Workshop    | `/gaming/code-keys-workshop`    | `code_keys_workshop`    | Symbol keys, coding patterns, command typing    |
| Rhythm Row Typing     | `/gaming/rhythm-row-typing`     | `rhythm_row_typing`     | Home-row rhythm patterns                        |
| Math Key Quest        | `/gaming/math-key-quest`        | `math_key_quest`        | Number row and math symbol support              |
| Shape Shifter         | `/gaming/shape-shifter`         | `shape_shifter`         | Timed key prompts, home-row mastery             |
| Discovery Trails      | `/gaming/discovery-trails`      | `discovery_trails`      | Typed decisions and short written responses     |
| Typing Meteor Defense | `/gaming/typing-meteor-defense` | `typing_meteor_defense` | Letter/word/math answer typing                  |

---

## 9. Core Features

Keyboard Coach should support:

* full keyboard display
* active target key highlight
* home-row key highlighting
* finger guidance
* optional movement/path hint
* current word or sequence tracking
* next-key preview
* mode switching
* hide/show support
* reduced motion support
* high contrast support
* sound toggle compatibility
* persistent user preference
* per-game configuration
* grade-aware defaults

---

## 10. Keyboard Layout Requirements

### Primary Layout

Use a standard QWERTY layout.

Suggested rows:

```text
Q W E R T Y U I O P
A S D F G H J K L ;
Z X C V B N M , . /
```

For early grades, the layout can be simplified if needed.

### Home Row

Home-row keys should be visually emphasized:

```text
A S D F    J K L ;
```

The system should teach the idea that hands rest on home row and move outward to reach other keys.

### Key Labels

Key labels should be:

* large
* readable
* high contrast
* rounded
* centered
* consistent

Use uppercase or lowercase depending on the game context.

For early reading games like Droplets, lowercase letter targeting may be helpful because students are building lowercase words, while the physical keyboard may visually show uppercase labels. The system should support both display styles if possible.

Example:

```ts
type KeyLabelMode = "uppercase" | "lowercase" | "match_target";
```

---

## 11. Finger Guidance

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

Exact mappings may be refined later.

### Visual Finger Guidance

Possible visual treatments:

* subtle finger icon
* colored highlight by finger zone
* dotted movement path
* small label: “left index”
* soft home-row-to-target path
* hand icon near keyboard

Avoid large hand graphics that obstruct gameplay.

---

## 12. Movement Path Guidance

Keyboard Coach may show a subtle path from home-row resting position to the target key.

Example:

```text
F → R
J → U
A → Q
K → I
```

Path guidance should be:

* subtle
* optional
* low-motion
* non-distracting
* disabled in reduced motion mode or simplified into static highlight

For Droplets example:

```text
active letter: r
home key: f
path: f → r
```

For Word Storm example:

```text
active word: rain
sequence: r → a → i → n
current path: f → r
```

---

## 13. Sequence Support

Keyboard Coach should support:

### Single Key Mode

For games with one active target key.

Example:

```ts
keyboardCoach.setTarget({
  key: "r",
  mode: "single_key",
  hint: "Press the highlighted key."
});
```

### Word Sequence Mode

For games where a word is typed letter-by-letter.

Example:

```ts
keyboardCoach.setSequence({
  sequence: ["r", "a", "i", "n"],
  currentIndex: 1,
  mode: "word"
});
```

### Pattern Mode

For rhythm and home-row drills.

Example:

```ts
keyboardCoach.setSequence({
  sequence: ["a", "s", "d", "f", "j", "k", "l", ";"],
  currentIndex: 0,
  mode: "pattern"
});
```

### Symbol Mode

For coding/math games.

Example:

```ts
keyboardCoach.setTarget({
  key: ";",
  mode: "symbol",
  hint: "Use your right pinky for semicolon."
});
```

### Number Row Mode

For math games.

Example:

```ts
keyboardCoach.setTarget({
  key: "7",
  mode: "number",
  hint: "Find 7 on the number row."
});
```

---

## 14. Suggested TypeScript Interfaces

### KeyboardCoachTarget

```ts
type KeyboardCoachTarget = {
  key: string;
  displayKey?: string;
  mode: "single_key" | "word" | "pattern" | "symbol" | "number";
  hint?: string;
  source?: string;
};
```

### KeyboardCoachSequence

```ts
type KeyboardCoachSequence = {
  sequence: string[];
  currentIndex: number;
  mode: "word" | "pattern" | "sentence" | "command";
  completedKeys?: string[];
  upcomingKeys?: string[];
};
```

### KeyboardCoachSettings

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

### KeyboardCoachContextValue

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

## 15. Suggested React Architecture

Use or create a shared provider/hook pattern.

Suggested files:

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

Adapt to the existing project structure if different.

---

## 16. Integration Pattern for Games

A keyboard-based game should not create its own keyboard from scratch.

Instead, it should call the shared Keyboard Coach system.

Example:

```ts
const keyboardCoach = useKeyboardCoach();

useEffect(() => {
  keyboardCoach.setTarget({
    key: activeLetter,
    displayKey: activeLetter,
    mode: "single_key",
    hint: "Press the highlighted key.",
    source: "droplets"
  });
}, [activeLetter]);
```

For a word sequence:

```ts
keyboardCoach.setSequence({
  sequence: currentWord.split(""),
  currentIndex,
  mode: "word",
  completedKeys: currentWord.slice(0, currentIndex).split(""),
  upcomingKeys: currentWord.slice(currentIndex + 1).split("")
});
```

On unmount or game exit:

```ts
keyboardCoach.clear();
```

---

## 17. Visual Placement Rules

### Default Placement

Keyboard Coach should usually appear at the bottom of the game screen.

```text
Main gameplay area
Instruction panel
Word/typing target
Keyboard Coach bottom overlay
```

### Placement by Game Type

| Game Type                 | Recommended Placement           |
| ------------------------- | ------------------------------- |
| Falling letter/word games | Bottom overlay                  |
| Rhythm typing games       | Bottom or lane-integrated       |
| Coding games              | Bottom or side compact          |
| Adventure typing games    | Bottom compact                  |
| Shape/rhythm runner       | Bottom compact/minimal          |
| Math typing               | Bottom with number row emphasis |

### Important

Do not place Keyboard Coach where it blocks:

* active gameplay
* falling targets
* instruction panel
* word progress
* round summary
* pause modal

---

## 18. Visual Design Rules

Keyboard Coach should visually align with Sage Quest Kids.

Use:

* rounded keys
* soft shadows
* readable text
* blue/teal primary highlights
* purple assist highlights
* lime success highlights
* subtle home-row glow
* calm focus styling
* clear active state

Avoid:

* harsh red error states
* tiny key labels
* cluttered keyboard graphics
* flashing keys
* high-speed pulsing
* dark intimidating keyboard visuals

### Color Suggestions

```text
Default key: dark navy or soft slate
Key label: white or high-contrast light blue
Active key: sky blue / teal glow
Correct key: lime glow
Retry key: soft purple glow
Home row: subtle teal outline
Path hint: dotted teal line
Disabled key: muted slate
```

---

## 19. Keyboard Coach States

Suggested states:

```ts
type KeyboardCoachVisualState =
  | "idle"
  | "target_active"
  | "key_correct"
  | "key_retry"
  | "sequence_progress"
  | "completed"
  | "compact"
  | "minimal"
  | "hidden";
```

### Idle

No current target.

Show:

* home row
* optional “Waiting for next key” state
* or hide if game is inactive

### Target Active

Show:

* active key highlighted
* target hint
* optional path/finger guidance

### Key Correct

Show:

* brief lime glow
* advance to next key

### Key Retry

Show:

* soft purple cue
* keep same key highlighted

### Sequence Progress

Show:

* completed keys
* current key
* upcoming keys

### Completed

Show:

* short success glow
* clear or dim after delay

---

## 20. Animation Rules

Keyboard Coach animation should be simple and low-distraction.

Allowed:

* key highlight fade
* small glow pulse
* dotted path draw
* mode switch fade
* subtle correct-key glow
* gentle retry cue

Avoid:

* flashing keys
* shaking keyboard
* loud visual error states
* big hand animations covering content
* constant pulsing
* animated keyboard bouncing

Reduced motion should disable or simplify:

* path drawing
* glow pulsing
* key transitions
* looping animations

---

## 21. Accessibility Requirements

Keyboard Coach should support:

* reduced motion
* high contrast
* larger key labels
* scalable UI
* keyboard-only menus
* screen-reader-friendly settings controls where possible
* hide/show ability
* clear focus states
* non-audio-only feedback

The game should not require sound to use Keyboard Coach.

### High Contrast Mode

High contrast mode should:

* increase key border contrast
* increase active key contrast
* reduce decorative glow if it harms readability
* use stronger text contrast

### Reduced Motion Mode

Reduced motion mode should:

* remove animated path drawing
* use static path or static highlight
* reduce pulsing
* remove looping animated effects

---

## 22. User Settings / Persistence

Keyboard Coach settings should persist if supported by the existing user profile/settings architecture.

Suggested saved settings:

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

Preferred persistence location:

* existing user profile settings
* existing student preferences table
* shared Skills settings object

Do not create a separate unrelated profile system.

---

## 23. Supabase Alignment

Keyboard Coach is mostly a UI/helper system, but usage may be logged as part of game-specific stats.

It should not require its own major database table for MVP.

Games may save:

```ts
game_specific_stats: {
  keyboard_coach_used: boolean;
  keyboard_coach_mode?: "full" | "compact" | "minimal" | "hidden";
}
```

If the app already has student preferences, store persistent mode settings there.

Do not invent a duplicate profile table.

---

## 24. Game-Specific Usage Examples

### Droplets

Use Keyboard Coach for:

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

Use Keyboard Coach for:

* active word
* current letter
* remaining letters

Default:

```text
K–2: Full
3–5: Compact
```

### Keyboard Expedition

Use Keyboard Coach for:

* typed commands
* direction words
* short sentence typing

Default:

```text
K–2: Full
3–5: Compact
```

### Code Keys Workshop

Use Keyboard Coach for:

* coding symbols
* semicolon
* braces
* parentheses
* number row
* command fragments

Default:

```text
3–5: Compact or Minimal
```

### Rhythm Row Typing

Use Keyboard Coach for:

* home-row sequences
* rhythm patterns
* next-key previews

Default:

```text
2–5: Full or Compact
```

### Shape Shifter

Use Keyboard Coach for:

* timed key prompts
* home-row mastery
* checkpoint practice

Default:

```text
2–5: Compact or Minimal during active play
Full during practice mode
```

---

## 25. Content and Copy Guidelines

Use supportive copy:

```text
Press the highlighted key.
Find the highlighted key.
Start from home row.
Try the same key again.
Nice work.
Keep going.
You’re getting closer.
```

Avoid:

```text
Wrong key.
Failed.
Too slow.
Bad typing.
You missed it.
Game over.
```

For older students, copy should be more concise:

```text
Next key: R
Target: A
Sequence: F → J
```

For younger students, copy can be more supportive:

```text
Find the glowing key.
Press the highlighted key.
Great effort — try again.
```

---

## 26. Sound Rules

Keyboard Coach should not require unique sound effects.

If sound is used, it should be subtle and routed through the shared game sound system.

Allowed:

* soft key highlight tone
* gentle correct-key cue
* subtle toggle click

Avoid:

* nagging sounds
* repeated alerts
* harsh incorrect tones
* buzzer sounds
* cash/coin/casino sounds

Keyboard Coach should remain primarily visual.

---

## 27. Guardrails

Do not build:

* separate Keyboard Coach per game
* duplicate keyboard panels inside one game
* game-specific keyboard systems
* a new auth/profile system
* public leaderboard logic
* chat or messaging
* monetized keyboard rewards
* coins/gems/cash/casino effects
* harsh error states
* shame-based feedback
* distracting animations
* forced coach mode with no hide option

---

## 28. MVP Scope

MVP should include:

* shared `KeyboardCoachOverlay`
* shared `useKeyboardCoach` hook
* active target key support
* word/sequence support
* home-row highlight
* Full / Compact / Minimal / Hidden modes or safe stubs
* show/hide support
* reduced motion support or safe stub
* high contrast support or safe stub
* per-game integration starting with Droplets
* no duplicate keyboards

---

## 29. Future Scope

Future improvements may include:

* animated hand/finger model
* more detailed finger coaching
* adaptive coaching based on mistakes
* teacher-selected keyboard practice settings
* typing analytics by key zone
* alternate keyboard layouts
* left-handed support if needed
* custom accessibility profiles
* audio pronunciation of key names
* touch-screen keyboard adaptation
* detailed parent/teacher progress view

Do not implement future scope during MVP unless already supported.

---

## 30. Testing Checklist

### Shared Component

* [ ] `KeyboardCoachOverlay` renders.
* [ ] `useKeyboardCoach` hook is available.
* [ ] Target key can be set.
* [ ] Sequence can be set.
* [ ] Coach can be cleared.
* [ ] Mode can be changed.
* [ ] Hidden mode hides the coach.
* [ ] Full mode shows full keyboard.
* [ ] Compact mode shows reduced layout or safe stub.
* [ ] Minimal mode shows target key or safe stub.

### Visual Behavior

* [ ] Active key highlights correctly.
* [ ] Home-row keys are visible when enabled.
* [ ] Correct key state shows gentle success.
* [ ] Retry state is gentle and non-punitive.
* [ ] Path/finger hint works or is safely stubbed.
* [ ] Reduced motion disables excessive animation.
* [ ] High contrast improves readability.

### Game Integration

* [ ] Droplets uses the shared Keyboard Coach.
* [ ] Droplets does not render a second keyboard panel.
* [ ] Active letter in Droplets updates the coach.
* [ ] Word sequence in Droplets updates the coach.
* [ ] Coach clears on game exit.
* [ ] Coach respects game/user settings.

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

---

## 31. Codex Refinement Instruction

When using this spec with Codex, use this instruction:

```text
Refine or create the shared Keyboard Coach system using this spec. Do not create separate keyboard coach implementations inside each game. Build one reusable component/hook/provider that keyboard-based games can call. Start by integrating it with Droplets, then allow reuse for Word Storm, Keyboard Expedition, Code Keys Workshop, Rhythm Row Typing, Math Key Quest, Shape Shifter, Discovery Trails, and future keyboard games. Preserve existing project architecture, user profile systems, Supabase preferences, accessibility controls, and shared game shell where available.
```

---

## 32. Acceptance Criteria

Keyboard Coach is acceptable when:

* it exists as a shared reusable system
* games can set active target keys
* games can set word/sequence progress
* active key highlighting works
* home-row reference is available
* Full / Compact / Minimal / Hidden modes are supported or safely stubbed
* Droplets uses it without rendering a duplicate keyboard
* user can hide or show it
* accessibility settings are respected
* no new profile/auth system is created
* no monetization or harsh feedback patterns are introduced

````
