````markdown
# Keyboard Coach Animation Notes

**System:** Keyboard Coach  
**Module:** Sage Quest Kids – Skills  
**File:** `/assets/skills/shared/keyboard-coach/animation-notes.md`  
**Related Assets:**

```text
/assets/skills/shared/keyboard-coach/ui-state-sheet.png
/assets/skills/shared/keyboard-coach/interaction-state-diagram.png
/assets/skills/shared/keyboard-coach/asset-manifest.md
````

**Related Documentation:**

```text
/docs/skills-games/shared-systems/keyboard-coach-spec.md
/docs/skills-games/shared-systems/refinement-prompt/keyboard-coach-refinement-prompt.md
```

---

## 1. Purpose

This file defines animation and motion behavior for the shared Keyboard Coach system.

Keyboard Coach is not a standalone game. It is a reusable instructional overlay that supports keyboard-based games across the Sage Quest Kids Skills module.

The animation goal is to help students understand:

* where the active key is
* where their fingers should rest
* how to move from home row to the target key
* what key comes next
* how typing sequences progress
* how the coach changes between Full, Compact, Minimal, and Hidden modes

Animation should support learning, not distract from it.

---

## 2. Animation Philosophy

Keyboard Coach animation should feel:

* calm
* instructional
* readable
* smooth
* supportive
* predictable
* optional
* age-appropriate

Keyboard Coach animation should not feel:

* flashy
* noisy
* urgent
* arcade-like
* distracting
* punitive
* visually overwhelming

The system should reinforce:

```text
guidance, not pressure
support, not correction
clarity, not decoration
```

---

## 3. Core Motion Rule

Keyboard Coach should use small, purposeful animations only.

Every animation should answer at least one question:

```text
What key should I press?
Where is that key?
What finger should I use?
Where do I move from home row?
What happens after I press it?
```

If an animation does not help answer one of these questions, it should be removed or kept extremely subtle.

---

## 4. Motion Priority

Animation priority should be:

1. target key clarity
2. home-row guidance
3. finger/path guidance
4. sequence progress
5. mode transitions
6. decorative polish

Do not prioritize decorative motion over student comprehension.

---

## 5. Recommended Timing Guidelines

### Key Highlight Transition

```text
150ms–250ms
```

Use when:

* target key changes
* current sequence index changes
* active key moves to next key

### Correct Key Feedback

```text
150ms–300ms
```

Use for:

* soft lime glow
* brief confirmation state
* sequence progress update

### Retry / Incorrect Key Cue

```text
200ms–400ms
```

Use for:

* soft purple pulse
* subtle outline cue
* no harsh shake

### Finger Path Draw

```text
250ms–500ms
```

Use for:

* dotted path from home row to target key
* optional finger movement hint

### Mode Change Transition

```text
200ms–350ms
```

Use when switching between:

* Full
* Compact
* Minimal
* Hidden

### Settings Panel Transition

```text
250ms–400ms
```

Use when opening or closing the Keyboard Coach settings.

Avoid long animations that slow gameplay.

---

## 6. Preferred Easing

Use soft easing.

Recommended:

```text
ease-out
ease-in-out
cubic-bezier(0.22, 1, 0.36, 1)
cubic-bezier(0.16, 1, 0.3, 1)
```

Avoid:

```text
hard bounce
elastic bounce
rapid spring
aggressive overshoot
jarring snap
```

A very subtle overshoot is acceptable for mode panels, but not for active key changes.

---

## 7. Core Animation States

Keyboard Coach should support or safely stub these visual states:

```ts
type KeyboardCoachAnimationState =
  | "idle"
  | "target_active"
  | "key_correct"
  | "key_retry"
  | "sequence_progress"
  | "path_guidance"
  | "mode_change"
  | "settings_open"
  | "settings_closed"
  | "reduced_motion"
  | "hidden";
```

---

## 8. Target Key Highlight Animation

### Purpose

The target key highlight tells the student what key to press next.

### Default Behavior

When a game calls `setTarget()` or updates the current sequence key:

1. Previous key highlight fades out.
2. New target key highlight fades in.
3. Home-row keys remain subtly visible.
4. Optional path/finger hint appears.
5. Optional next-key preview updates.

### Visual Treatment

Use:

* sky blue or teal glow
* clear outline
* slightly brighter key fill
* readable label
* small focus pulse if motion is allowed

Avoid:

* flashing
* red highlights
* aggressive pulsing
* shaking keys
* large particle effects

### Suggested CSS Concept

```css
.keyboardCoachKeyActive {
  transition:
    background-color 180ms ease-out,
    border-color 180ms ease-out,
    box-shadow 180ms ease-out,
    transform 180ms ease-out;
}
```

Use `transform` lightly, if at all.

---

## 9. Home-Row Highlight Animation

### Purpose

Home-row highlighting teaches resting finger position.

Home-row keys:

```text
A S D F    J K L ;
```

### Default Behavior

Home-row keys should remain softly highlighted while Keyboard Coach is visible.

The highlight should be:

* steady
* subtle
* non-flashing
* always readable
* visually distinct from the active key

### Visual Treatment

Use:

* soft teal outline
* muted lime/green fill
* small home-row label
* optional hand/home icon

Avoid:

* animated flashing home-row keys
* heavy glow
* constant pulsing

Home row should feel like a stable reference point.

---

## 10. Finger / Path Guidance Animation

### Purpose

Finger/path guidance teaches movement from home row to the target key.

Example:

```text
F → R
J → U
A → Q
K → I
```

### Default Behavior

When enabled:

1. Determine home-row source key.
2. Determine target key.
3. Render dotted or curved path.
4. Optionally show finger label.
5. Fade path after key is pressed or after short delay.

### Visual Treatment

Use:

* dotted teal line
* soft curved path
* small finger label
* subtle hand/finger icon
* low-opacity trail

### Suggested Timing

```text
path appear: 250ms–450ms
path hold: until key changes or user input
path fade: 150ms–250ms
```

### Avoid

Do not use:

* large realistic hands covering keys
* creepy human-like hands
* fast animated hands
* thick path lines that obscure keys
* multiple competing paths
* flashing arrows

### Reduced Motion Version

If reduced motion is enabled:

* do not animate path drawing
* show static path or static source/target highlights
* reduce glow
* remove repeated movement effects

---

## 11. Correct Key Animation

### Purpose

Correct key animation confirms the student pressed the expected key.

### Default Behavior

When the game validates input as correct and sends the next target/sequence state:

1. Current key briefly shows lime success glow.
2. Sequence progress updates.
3. Next key highlight appears.
4. Optional path updates.

Important:

Keyboard Coach does **not** validate the answer. The game validates input and updates Keyboard Coach.

### Visual Treatment

Use:

* lime outline or soft glow
* brief check-like visual cue if appropriate
* subtle key fill shift
* smooth transition to next key

### Suggested Timing

```text
success glow: 150ms–300ms
next key transition: 150ms–250ms
```

### Avoid

Do not use:

* coin animations
* points burst
* big confetti
* casino reward effects
* loud visual celebration
* screen shake

---

## 12. Retry / Incorrect Key Animation

### Purpose

Retry animation gently indicates that the student should try the same target again.

### Default Behavior

When the game determines an incorrect key was pressed:

1. Keep the same active key highlighted.
2. Show soft purple/blue retry cue.
3. Optionally show the hint again.
4. Do not visually punish the student.

### Visual Treatment

Use:

* soft purple outline pulse
* gentle border glow
* small hint text
* no XP-loss visual

Suggested copy:

```text
Try the highlighted key.
Almost — try again.
Keep going.
```

### Avoid

Do not use:

```text
Wrong
Failed
Too slow
Bad typing
Game over
```

Avoid visual effects like:

* red flashing
* harsh shake
* angry icon
* buzzer animation
* crossed-out key
* sad face

### Suggested Timing

```text
retry cue: 200ms–400ms
```

---

## 13. Sequence Progress Animation

### Purpose

Sequence animation helps students see progress through words, patterns, commands, or sentences.

Used by games such as:

* Droplets
* Word Storm
* Keyboard Expedition
* Code Keys Workshop
* Rhythm Row Typing
* Discovery Trails
* Shape Shifter

### Default Behavior

For a sequence:

1. Completed keys are marked.
2. Current key is highlighted.
3. Upcoming keys remain visible but muted.
4. Progress indicator updates as the game advances `currentIndex`.

### Visual Treatment

Use:

* completed key chips
* current key highlight
* upcoming key chips
* progress dots
* short sequence label

Example:

```text
Sequence: c → a → t
Progress: c a _
Current Key: t
```

### Animation

Use:

* small fade-in for completed key
* current key highlight transition
* minimal movement

Avoid:

* sliding every key dramatically
* large bouncing chips
* distracting sequence animations

---

## 14. Mode Change Animation

Keyboard Coach supports:

```text
Full
Compact
Minimal
Hidden
```

### Full → Compact

Use:

* soft resize
* fade nonessential rows
* preserve target key visibility

### Compact → Minimal

Use:

* fade keyboard into key card
* preserve current target key
* show finger hint if enabled

### Minimal → Hidden

Use:

* fade out or slide down
* show restore button if appropriate

### Hidden → Visible

Use:

* fade in
* restore last selected mode
* keep current target if available

### Suggested Timing

```text
mode change: 200ms–350ms
```

### Important

Mode changes should not reset:

* active target
* sequence state
* game progress
* student input
* user preferences

---

## 15. Settings Panel Animation

Keyboard Coach settings should open gently.

### Opening

Use:

* fade in
* slight scale in
* optional slide up

### Closing

Use:

* fade out
* slight scale out
* no abrupt disappearance

### Toggle Changes

Use:

* soft toggle slide
* short color transition
* no loud motion

Settings panel should not cover key gameplay during active timed moments unless the game is paused or settings are intentionally opened.

---

## 16. Hidden Mode Animation

Hidden mode should feel intentional and reversible.

When hidden:

1. Keyboard Coach overlay fades or slides away.
2. Game remains playable.
3. Optional restore button appears.

Suggested restore button text:

```text
Show Keyboard Coach
```

Avoid:

* making the user search for the coach
* hiding without an obvious way to restore
* resetting mode preference unexpectedly

---

## 17. Game Integration Animation Rules

Keyboard Coach animation should adapt to the game context.

### Droplets

Use:

* bottom integrated keyboard
* active letter highlight
* home-row path
* gentle transition between letters
* no duplicate keyboard panel

### Word Storm

Use:

* current word sequence
* active letter highlight
* compact or full bottom keyboard
* minimal distraction from falling words

### Keyboard Expedition

Use:

* typed command guidance
* sequence progress
* compact/full mode depending on grade

### Code Keys Workshop

Use:

* coding symbol highlighting
* number row / punctuation support
* compact mode for older grades

### Rhythm Row Typing

Use:

* home-row rhythm patterns
* key sequence preview
* gentle timing pulse only if reduced motion allows

### Shape Shifter

Use:

* compact/minimal mode during active play
* full mode during practice/checkpoint mode
* no blocking of obstacle track

---

## 18. Reduced Motion Rules

Reduced motion is required.

When reduced motion is enabled:

### Disable or Reduce

* path drawing animation
* key glow pulsing
* looping effects
* mode transition scaling
* finger movement animation
* repeated sparkle effects
* bounce/overshoot

### Replace With

* static target highlight
* static home-row highlight
* instant or short fade transitions
* static path line
* clear text hint

### Example

Default:

```text
F → R path draws with dotted movement
```

Reduced motion:

```text
F and R are highlighted with a static path line
```

### Reduced Motion Acceptance

Reduced motion is acceptable when:

* no looping motion is required to understand state
* active key remains clear
* home row remains clear
* path/finger hint remains understandable without animation

---

## 19. High Contrast Animation Rules

High contrast mode should improve readability.

When high contrast is enabled:

* increase key border contrast
* increase active key contrast
* reduce decorative glow if it lowers clarity
* use stronger outlines
* use larger labels where possible
* avoid relying only on color

Animation in high contrast mode should remain simple.

A high-contrast state should be clear even in a still image.

---

## 20. Performance Rules

Keyboard Coach should be lightweight.

Prioritize:

1. typing input responsiveness
2. game performance
3. overlay readability
4. animation polish

Avoid:

* heavy animation libraries unless already used
* unnecessary re-renders
* per-key animation loops across the entire keyboard
* complex SVG morphing
* expensive canvas work for simple highlights

Recommended implementation approaches:

```text
CSS transitions
CSS transforms
opacity transitions
memoized key components
shared context/provider
requestAnimationFrame only if needed
Framer Motion only if already in project
```

Use memoization for keys where possible.

Avoid re-rendering the entire keyboard when only one active key changes if a more efficient approach is available.

---

## 21. Sound Relationship

Keyboard Coach animation should not depend on sound.

If sound exists, it should be optional and routed through the shared sound system.

Animation must fully communicate:

* active key
* correct key
* retry cue
* sequence progress
* mode changes

even when sound is muted.

---

## 22. Accessibility Requirements

Keyboard Coach animation should support:

* reduced motion
* high contrast
* larger key labels
* non-color-only state cues
* hide/show ability
* scalable UI
* touch-friendly settings
* keyboard-navigable settings
* screen-reader-friendly labels where applicable

State should be understandable through:

* color
* outline
* label
* icon
* position
* text cue

Do not rely on color alone.

---

## 23. Guardrails

Do not animate or introduce:

* duplicate keyboards
* separate per-game keyboard systems
* coin effects
* gem effects
* cash effects
* casino reward effects
* public leaderboard animations
* chat/message animations
* harsh error flashes
* screen shake
* shame-based feedback
* aggressive failure states
* large distracting hands
* forced coach behavior with no hide option

Keyboard Coach should stay calm, instructional, and reusable.

---

## 24. Suggested Animation Config Types

Codex may use or adapt these types if helpful.

```ts
type KeyboardCoachAnimationConfig = {
  reducedMotion: boolean;
  highContrast: boolean;
  enablePathAnimation: boolean;
  enableKeyGlowPulse: boolean;
  enableModeTransition: boolean;
  keyHighlightDurationMs: number;
  retryCueDurationMs: number;
  pathHintDurationMs: number;
  modeTransitionDurationMs: number;
};
```

Recommended defaults:

```ts
const keyboardCoachAnimationDefaults: KeyboardCoachAnimationConfig = {
  reducedMotion: false,
  highContrast: false,
  enablePathAnimation: true,
  enableKeyGlowPulse: true,
  enableModeTransition: true,
  keyHighlightDurationMs: 180,
  retryCueDurationMs: 300,
  pathHintDurationMs: 400,
  modeTransitionDurationMs: 250
};
```

Reduced motion defaults:

```ts
const keyboardCoachReducedMotionAnimation: KeyboardCoachAnimationConfig = {
  reducedMotion: true,
  highContrast: false,
  enablePathAnimation: false,
  enableKeyGlowPulse: false,
  enableModeTransition: false,
  keyHighlightDurationMs: 80,
  retryCueDurationMs: 120,
  pathHintDurationMs: 0,
  modeTransitionDurationMs: 80
};
```

---

## 25. Suggested Visual State Types

```ts
type KeyboardCoachVisualState =
  | "idle"
  | "target_active"
  | "key_correct"
  | "key_retry"
  | "sequence_progress"
  | "path_guidance"
  | "mode_full"
  | "mode_compact"
  | "mode_minimal"
  | "mode_hidden"
  | "settings_open"
  | "reduced_motion"
  | "high_contrast";
```

---

## 26. Codex Implementation Notes

When refining Keyboard Coach, Codex should:

* use existing project animation patterns if available
* avoid adding a heavy animation dependency
* keep the component reusable
* keep game validation outside Keyboard Coach
* keep only one Keyboard Coach overlay visible per game
* clear target/sequence on game exit
* respect reduced motion
* respect high contrast
* preserve user preferences
* fail softly if preference saving fails
* prioritize clear target-key guidance over decorative animation

If a game already has a temporary keyboard display, replace or refactor it to use the shared Keyboard Coach rather than rendering both.

---

## 27. Testing Checklist

### Target Key Animation

* [ ] Active key highlight appears.
* [ ] Previous key highlight clears.
* [ ] New target key is readable.
* [ ] Home-row keys remain visible.
* [ ] Highlight does not flash aggressively.

### Path Guidance

* [ ] Home-row source key is identified.
* [ ] Target key is identified.
* [ ] Finger/path hint appears when enabled.
* [ ] Path hint is subtle.
* [ ] Path does not obscure key labels.
* [ ] Path is static or disabled in reduced motion.

### Correct / Retry States

* [ ] Correct state uses soft success cue.
* [ ] Retry state uses gentle non-punitive cue.
* [ ] Retry state keeps same active key highlighted.
* [ ] No harsh red flashes.
* [ ] No shake-based punishment.

### Mode Changes

* [ ] Full mode displays properly.
* [ ] Compact mode displays properly or is safely stubbed.
* [ ] Minimal mode displays properly or is safely stubbed.
* [ ] Hidden mode hides overlay.
* [ ] Restore button appears if appropriate.
* [ ] Mode change does not reset game progress.

### Accessibility

* [ ] Reduced motion disables path animation.
* [ ] Reduced motion disables pulsing.
* [ ] High contrast improves readability.
* [ ] State is not color-only.
* [ ] Key labels remain readable.
* [ ] Hide/show controls are accessible.

### Game Integration

* [ ] Droplets uses shared Keyboard Coach.
* [ ] Droplets does not show a duplicate right-side keyboard.
* [ ] Other keyboard games can call the same API.
* [ ] Target/sequence clears on exit.
* [ ] The coach does not validate game answers.

### Guardrails

* [ ] No duplicate keyboards.
* [ ] No per-game Keyboard Coach clones.
* [ ] No monetization visuals.
* [ ] No coins/gems/cash effects.
* [ ] No public leaderboard behavior.
* [ ] No chat/messaging behavior.
* [ ] No harsh feedback animations.

---

## 28. Acceptance Criteria

Keyboard Coach animation is acceptable when:

* active key changes are clear and calm
* home-row guidance is stable and readable
* finger/path hints help without distracting
* mode transitions are smooth and optional
* reduced motion is respected
* high contrast is readable
* correct and retry states are non-punitive
* the system remains lightweight
* games can reuse the overlay without duplicating keyboard UI
* the coach never becomes a separate game engine
* no forbidden reward, social, monetization, or punishment animations appear

---

## 29. Final Direction

Keyboard Coach animation should feel like:

```text
a calm visual typing tutor that quietly guides students from home row to the next key.
```

It should not feel like:

```text
a flashy arcade keyboard, punishment system, or distracting game layer.
```

Use motion to support confidence, accuracy, and keyboard independence.

````

With that, the **Keyboard Coach shared asset package** is complete:

```text
/docs/skills-games/shared-systems/keyboard-coach-spec.md
/docs/skills-games/shared-systems/refinement-prompt/keyboard-coach-refinement-prompt.md

/assets/skills/shared/keyboard-coach/ui-state-sheet.png
/assets/skills/shared/keyboard-coach/interaction-state-diagram.png
/assets/skills/shared/keyboard-coach/asset-manifest.md
/assets/skills/shared/keyboard-coach/animation-notes.md
````
