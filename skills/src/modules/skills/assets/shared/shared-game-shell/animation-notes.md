````markdown
# Shared Game Shell Animation Notes

**System:** Shared Game Shell  
**Module:** Sage Quest Kids – Skills  
**File:** `/assets/skills/shared/shared-game-shell/animation-notes.md`  
**Related Assets:**

```text
/assets/skills/shared/shared-game-shell/ui-state-sheet.png
/assets/skills/shared/shared-game-shell/interaction-state-diagram.png
/assets/skills/shared/shared-game-shell/asset-manifest.md
````

**Related Documentation:**

```text
/docs/skills-games/shared-systems/shared-game-shell-spec.md
/docs/skills-games/shared-systems/refinement-prompt/shared-game-shell-refinement-prompt.md
```

---

## 1. Purpose

This file defines animation and motion behavior for the shared Shared Game Shell system.

Shared Game Shell is not a standalone game. It is the reusable wrapper/layout system that provides common UI structure across Sage Quest Kids Skills games.

The animation goal is to help students understand:

* when the game is ready
* when the game is paused
* when assist settings open
* when a round is complete
* when progress is saving
* when progress has saved
* when progress will sync later
* where shared controls live
* what is shell-owned UI versus game-owned gameplay

Animation should support clarity, comfort, and consistency across all Skills games.

---

## 2. Animation Philosophy

Shared Game Shell animation should feel:

* calm
* responsive
* consistent
* lightweight
* readable
* supportive
* accessible
* polished
* non-distracting

Shared Game Shell animation should not feel:

* arcade-like
* flashy
* urgent
* chaotic
* punitive
* noisy
* overly decorative
* casino-like
* distracting from gameplay

The system should reinforce:

```text
clarity, not clutter
support, not pressure
consistency, not game-by-game duplication
```

---

## 3. Core Motion Rule

Shared Game Shell animation should only be used to clarify shell state changes.

Every animation should help answer one of these questions:

```text
Did the game pause?
Did a panel open?
Did my setting change?
Was progress saved?
Is progress syncing later?
Did the round end?
Where should I click next?
```

If the animation does not clarify one of these items, it should be removed or kept very subtle.

---

## 4. Motion Ownership Rule

The shell owns animation for shared UI.

The game owns animation inside the gameplay area.

### Shell-owned animation examples

```text
top bar transitions
pause modal open/close
assist panel open/close
round summary appearance
save status changes
sound toggle transitions
settings toggle transitions
responsive shell layout changes
Keyboard Coach placement show/hide shell area
```

### Game-owned animation examples

```text
falling droplets
moving targets
drag/drop objects
click targets
physics objects
game characters
game-specific feedback
game-specific environments
```

Important:

```text
Shell owns shared UI. Game owns gameplay.
```

---

## 5. Motion Priority

Animation priority should be:

1. input responsiveness
2. readability
3. accessibility
4. state clarity
5. cross-game consistency
6. visual polish

Do not prioritize decorative animation over game performance or learning clarity.

---

## 6. Recommended Timing Guidelines

### Button / Toggle Transitions

```text
120ms–220ms
```

Use for:

* sound toggle
* assist toggle
* pause button hover/press
* top bar chip updates
* small shell control changes

### Panel / Modal Open-Close

```text
200ms–350ms
```

Use for:

* pause modal
* assist panel
* settings panel
* instructions panel

### Save Status Transition

```text
200ms–400ms
```

Use for:

* saving progress
* progress saved
* sync later
* quiet fail-soft status

### Round Summary Appearance

```text
350ms–700ms
```

Use for:

* summary card fade/slide in
* XP count reveal
* stat cards appearing
* level progress bar fill

### Responsive Layout Transition

```text
200ms–450ms
```

Use for:

* desktop to compact top bar
* assist panel changing layout
* stat chips stacking
* Keyboard Coach placement area resizing

Avoid long animations that delay gameplay.

---

## 7. Preferred Easing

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
jarring snap
aggressive overshoot
rapid spring effects
```

Subtle scale transitions are acceptable for modals, but they should be minimal.

---

## 8. Core Animation States

Shared Game Shell should support or safely stub these visual states:

```ts
type SharedGameShellAnimationState =
  | "idle"
  | "loading"
  | "ready"
  | "paused"
  | "assist_open"
  | "assist_closed"
  | "summary_open"
  | "saving"
  | "saved"
  | "sync_later"
  | "responsive_compact"
  | "exiting"
  | "reduced_motion";
```

---

## 9. Top Bar Animation

### Purpose

The top bar provides shared navigation and stats.

### Default Behavior

The top bar should feel stable and consistent.

Use animation only for small state changes:

* XP update
* accuracy update
* streak update
* sound toggle change
* pause button interaction
* assist button interaction
* compact layout switch

### Visual Treatment

Use:

* subtle chip fade
* small number update transition
* gentle icon state change
* soft hover/focus states
* no layout jump

### Avoid

Do not use:

* bouncing stat chips
* flashing XP
* coin-like reward effects
* dramatic top bar movement
* constant animated stats

Top bar should feel anchored and dependable.

---

## 10. Pause Modal Animation

### Purpose

Pause animation should clearly communicate that gameplay is paused.

### Default Behavior

When pause is activated:

1. Shell sets `isPaused = true`.
2. Game area dims.
3. Timers/spawning/input pause where supported.
4. Pause modal fades in.
5. Keyboard Coach dims behind modal if visible.
6. Focus moves to the pause modal if accessibility support exists.

### Visual Treatment

Use:

* soft background dim
* modal fade in
* very slight scale in
* calm button states
* no screen shake

### Suggested Timing

```text
background dim: 150ms–250ms
modal fade/scale: 200ms–300ms
button focus state: immediate or 120ms
```

### Resume

When resuming:

1. Modal fades out.
2. Background dim clears.
3. Shell sets `isPaused = false`.
4. Game resumes through callback if provided.

### Avoid

Do not:

* keep timers running during pause
* spawn targets behind pause
* animate gameplay aggressively behind modal
* hide exit options
* use alarming pause sounds or visuals

---

## 11. Assist Panel Animation

### Purpose

Assist panel animation should make support settings feel accessible and positive.

### Default Behavior

When assist panel opens:

1. Panel fades or slides in.
2. Controls are readable immediately.
3. Existing game state remains preserved.
4. Setting changes apply without resetting gameplay.

### Visual Treatment

Use:

* soft slide in from side or bottom
* fade in
* rounded panel
* clear toggle animations
* gentle state transitions

### Suggested Timing

```text
panel open: 250ms–350ms
panel close: 180ms–300ms
toggle change: 120ms–220ms
```

### Assist Copy Tone

Use supportive labels:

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

### Avoid

Do not use:

* harsh alert colors
* shame-based labels
* dramatic panel movement
* setting changes that abruptly reset gameplay
* forced difficulty language

---

## 12. Sound Toggle Animation

### Purpose

Sound toggle animation confirms sound state without being distracting.

### Default Behavior

When toggled:

* icon changes state
* optional small label updates
* game sound obeys new value
* no large animation

### Visual Treatment

Use:

* simple icon swap
* subtle color transition
* small toggle slide if using switch UI

### Avoid

Do not use:

* loud visual notification
* bouncing speaker icon
* sound-wave spam animation
* coin/casino-like audio iconography

---

## 13. Save Status Animation

### Purpose

Save status animation should clearly communicate progress state and fail-soft behavior.

### States

```text
saving
saved
sync_later
error_soft
```

### Saving

Use:

* small spinner or pulsing dot
* text: “Saving progress...”
* calm blue/teal styling

### Saved

Use:

* soft checkmark
* calm green/lime accent
* text: “Progress saved.”

### Sync Later

Use:

* soft cloud-sync icon
* warm orange accent
* text: “Progress will sync when available.”

### Error Soft

If needed, map to sync-later behavior instead of alarming error UI.

### Avoid

Do not use:

```text
Save failed!
Error!
Progress lost!
```

Do not use:

* red alert banners
* harsh error sounds
* blocking modals
* scary warnings
* data-loss language

### Suggested Timing

```text
saving indicator: active while saving
saved transition: 200ms–400ms
sync later transition: 200ms–400ms
status fade out if appropriate: 800ms–1500ms delay
```

Save failure should never interrupt gameplay or remove the round summary.

---

## 14. Round Summary Animation

### Purpose

Round summary animation should mark completion, progress, and next choices.

### Default Behavior

When a round completes:

1. Game signals round complete.
2. Shell receives summary data.
3. Gameplay area dims or stops.
4. Summary card appears.
5. XP and stats reveal.
6. Level progress fills if available.
7. Save status displays.
8. Play Again / Return to Gaming controls appear.

### Visual Treatment

Use:

* summary card fade in
* subtle upward slide
* small stat-card stagger
* progress bar fill
* soft success check
* calm celebration dots or tiny confetti only if restrained

### Suggested Timing

```text
summary card: 250ms–450ms
stat reveal: 300ms–600ms
progress bar fill: 500ms–900ms
save status: 200ms–400ms
```

### Avoid

Do not use:

* coin shower
* gem burst
* jackpot animation
* full-screen flash
* aggressive confetti
* public leaderboard reveal
* ranking pressure

Round summary should feel rewarding, not addictive.

---

## 15. Keyboard Coach Placement Animation

### Purpose

The shell may reserve space for Keyboard Coach when the game uses it.

### Default Behavior

When `usesKeyboardCoach = true`:

* shell reserves bottom placement area
* Keyboard Coach renders inside that area
* layout prevents duplicate keyboards
* game area adjusts if needed

When `usesKeyboardCoach = false`:

* no Keyboard Coach placement area appears
* game area uses available space

### Placement Transition

Use:

* gentle height transition
* opacity fade
* no abrupt layout jump
* preserve main game content

### Important

The shell provides placement.

Keyboard Coach provides behavior.

Games send target keys through `useKeyboardCoach()`.

### Avoid

Do not:

* render duplicate Keyboard Coach panels
* animate two keyboards at once
* place Keyboard Coach over critical gameplay
* hide exit/pause controls behind overlay

---

## 16. Instructions Panel Animation

### Purpose

Instruction panels provide game-specific guidance while staying inside the shell layout.

### Default Behavior

Instruction panel may:

* fade in on game start
* collapse into a smaller hint card
* reopen through a help/instructions button

### Visual Treatment

Use:

* soft fade
* gentle slide
* no sudden blocking
* clear close/collapse behavior

### Avoid

Do not:

* cover active gameplay without user action
* pop up repeatedly during play
* interrupt timed game states unnecessarily

---

## 17. Responsive / Compact Layout Animation

### Purpose

Responsive animation should keep shell controls usable on tablet and smaller screens.

### Default Behavior

When screen width changes:

* top bar condenses
* stats become chips
* assist controls move into menu
* round summary stacks
* Keyboard Coach may switch to Compact or Minimal mode
* touch targets remain large

### Visual Treatment

Use:

* smooth layout transition
* fade/show controls
* no overlapping elements
* no tiny unreadable stats

### Reduced Motion

If reduced motion is enabled:

* use instant layout changes or short fades
* avoid sliding large panels
* avoid scaling motion

### Avoid

Do not:

* hide Back to Gaming
* hide Pause
* overlap game content
* make touch controls too small
* trap assist settings offscreen

---

## 18. Loading / Ready Animation

### Purpose

Loading/ready animation should be calm and brief.

### Default Behavior

When entering a game route:

1. shell may show loading state.
2. metadata/profile/progress load.
3. game component mounts.
4. shell transitions to ready.

### Visual Treatment

Use:

* small spinner
* subtle skeleton cards
* calm loading text
* no dramatic loading screen

Suggested text:

```text
Loading game...
Getting your progress ready...
```

Avoid:

```text
Error loading!
Something broke!
```

For load errors, use calm retry messaging.

---

## 19. Exit / Cleanup Animation

### Purpose

Exit animation should feel smooth and intentional.

### Default Behavior

When exiting:

1. stop timers/animations where supported.
2. clear temporary game state.
3. clear Keyboard Coach target/sequence if used.
4. preserve saved preferences.
5. navigate to Gaming Hub.

### Visual Treatment

Use:

* quick fade
* no dramatic transition
* no progress loss warning unless required

### Avoid

Do not:

* leave Keyboard Coach target active on next game
* keep timers running after exit
* show alarming unsaved warnings unless needed
* block navigation unnecessarily

---

## 20. Reduced Motion Rules

Reduced motion is required.

When reduced motion is enabled:

### Disable or Reduce

* modal scale animation
* large panel slides
* progress bar animated fill
* looping spinners where possible
* decorative confetti
* overlay movement
* repeated pulses

### Replace With

* opacity fades
* instant state changes
* static progress indicators
* simple checkmarks
* text status updates

### Examples

Default pause:

```text
dim background + modal fade/scale in
```

Reduced motion pause:

```text
dim background + modal appears with short fade only
```

Default summary:

```text
card slides up + progress bar fills
```

Reduced motion summary:

```text
card appears + progress shown statically
```

---

## 21. High Contrast Animation Rules

High contrast mode should improve readability.

When high contrast is enabled:

* increase borders
* increase text contrast
* reduce decorative glow
* simplify background effects
* make focus states stronger
* keep status colors distinguishable

Animation should not reduce readability.

A high-contrast state should be understandable as a still image.

---

## 22. Performance Rules

Shared Game Shell should be lightweight.

Prioritize:

1. game input responsiveness
2. route stability
3. shell readability
4. accessibility
5. animation polish

Avoid:

* heavy animation dependencies unless already used
* unnecessary re-renders across all games
* animating large layout areas during active gameplay
* complex particle systems in shell UI
* constant stat chip animations

Recommended implementation approaches:

```text
CSS transitions
CSS transforms
opacity transitions
memoized shell components
shared context/provider
requestAnimationFrame only where needed
Framer Motion only if already in project
```

Do not add a heavy animation library only for Shared Game Shell.

---

## 23. Sound Relationship

Shared Game Shell animation should not depend on sound.

All state changes must be understandable visually.

If sound exists, it should be optional and routed through the shared sound system.

Animation must fully communicate:

* pause
* resume
* assist state
* save status
* round completion
* sync later
* exit/cleanup

even when sound is muted.

---

## 24. Accessibility Requirements

Shared Game Shell animation should support:

* reduced motion
* high contrast
* larger labels
* clear focus states
* keyboard-navigable menus
* touch-friendly controls
* non-color-only state cues
* non-audio-only feedback
* readable button labels

State should be understandable through:

* color
* outline
* icon
* label
* layout
* text cue

Do not rely on color alone.

---

## 25. Guardrails

Do not animate or introduce:

* duplicate top bars
* duplicate pause modals
* duplicate assist panels
* duplicate round summaries
* duplicate Keyboard Coach panels
* separate per-game shell systems
* coin effects
* gem effects
* cash effects
* casino reward effects
* public leaderboard reveals
* chat/message effects
* harsh failure flashes
* screen shake
* shame-based feedback
* aggressive failure states
* forced assist behavior with no close option

Shared Game Shell should stay calm, instructional, reusable, and trustworthy.

---

## 26. Suggested Animation Config Types

Codex may use or adapt these types if helpful.

```ts
type SharedGameShellAnimationConfig = {
  reducedMotion: boolean;
  highContrast: boolean;
  enableModalScale: boolean;
  enablePanelSlide: boolean;
  enableProgressBarAnimation: boolean;
  enableStatusTransitions: boolean;
  modalTransitionMs: number;
  panelTransitionMs: number;
  statusTransitionMs: number;
  summaryTransitionMs: number;
};
```

Recommended defaults:

```ts
const sharedGameShellAnimationDefaults: SharedGameShellAnimationConfig = {
  reducedMotion: false,
  highContrast: false,
  enableModalScale: true,
  enablePanelSlide: true,
  enableProgressBarAnimation: true,
  enableStatusTransitions: true,
  modalTransitionMs: 250,
  panelTransitionMs: 300,
  statusTransitionMs: 250,
  summaryTransitionMs: 450
};
```

Reduced motion defaults:

```ts
const sharedGameShellReducedMotionAnimation: SharedGameShellAnimationConfig = {
  reducedMotion: true,
  highContrast: false,
  enableModalScale: false,
  enablePanelSlide: false,
  enableProgressBarAnimation: false,
  enableStatusTransitions: true,
  modalTransitionMs: 100,
  panelTransitionMs: 100,
  statusTransitionMs: 100,
  summaryTransitionMs: 120
};
```

---

## 27. Suggested Visual State Types

```ts
type SharedGameShellVisualState =
  | "idle"
  | "loading"
  | "ready"
  | "paused"
  | "assist_open"
  | "summary_open"
  | "saving"
  | "saved"
  | "sync_later"
  | "compact"
  | "exiting"
  | "reduced_motion"
  | "high_contrast";
```

---

## 28. Codex Implementation Notes

When refining Shared Game Shell, Codex should:

* use existing project animation patterns if available
* avoid adding heavy animation dependencies
* keep shell animation reusable across all games
* keep gameplay animation inside the games
* keep shared UI animation inside the shell
* avoid duplicate shell components inside each game
* respect reduced motion
* respect high contrast
* respect sound/mute settings
* preserve user preferences
* fail softly if progress saving fails
* keep Keyboard Coach placement clean and non-duplicated
* prioritize clear shared UI behavior over decorative motion

If a game already has a temporary top bar, pause modal, or summary UI, refactor toward the Shared Game Shell rather than rendering both.

---

## 29. Testing Checklist

### Top Bar / Shared UI

* [ ] Top bar remains stable.
* [ ] XP/stat chip updates do not flash aggressively.
* [ ] Sound toggle state is clear.
* [ ] Pause button state is clear.
* [ ] Assist button state is clear.
* [ ] No duplicate top bars appear.

### Pause Modal

* [ ] Pause modal opens smoothly.
* [ ] Game area dims.
* [ ] Gameplay pauses where supported.
* [ ] Resume closes modal.
* [ ] Restart callback works or is safely stubbed.
* [ ] Exit to Gaming works.
* [ ] Reduced motion disables scale animation.

### Assist Panel

* [ ] Assist panel opens smoothly.
* [ ] Settings toggle clearly.
* [ ] Settings are framed positively.
* [ ] Accessibility changes do not reset gameplay.
* [ ] Panel can close.
* [ ] Reduced motion simplifies panel transition.

### Save Status

* [ ] Saving state appears.
* [ ] Progress saved state appears.
* [ ] Sync-later state appears.
* [ ] Save failure does not interrupt gameplay.
* [ ] Round summary remains visible.
* [ ] No alarming save failure language appears.

### Round Summary

* [ ] Summary card appears clearly.
* [ ] XP/stat values are readable.
* [ ] Level progress is readable.
* [ ] Game-specific stats display safely.
* [ ] Play Again works or is safely stubbed.
* [ ] Return to Gaming works.
* [ ] Reduced motion simplifies summary animation.

### Keyboard Coach Placement

* [ ] Keyboard Coach placement appears only when relevant.
* [ ] No duplicate Keyboard Coach panels appear.
* [ ] Keyboard Coach does not block gameplay.
* [ ] Keyboard Coach target/sequence clears on exit.

### Responsive Layout

* [ ] Top bar condenses cleanly.
* [ ] Stats chips remain readable.
* [ ] Assist controls remain accessible.
* [ ] Round summary stacks correctly.
* [ ] Touch targets remain usable.
* [ ] No game area overlap occurs.

### Guardrails

* [ ] No duplicate top bars.
* [ ] No duplicate pause modals.
* [ ] No duplicate assist panels.
* [ ] No duplicate round summaries.
* [ ] No duplicate Keyboard Coach panels.
* [ ] No monetization visuals.
* [ ] No coins/gems/cash effects.
* [ ] No public leaderboard behavior.
* [ ] No chat/messaging behavior.
* [ ] No harsh failure animations.

---

## 30. Acceptance Criteria

Shared Game Shell animation is acceptable when:

* shared UI state changes are clear and calm
* top bar remains stable
* pause modal clearly pauses the game
* assist panel feels supportive
* save status is understandable and fail-soft
* round summary feels rewarding but not addictive
* Keyboard Coach placement is clean
* responsive layout changes are usable
* reduced motion is respected
* high contrast remains readable
* shell animation does not degrade gameplay performance
* no duplicate shell UI appears
* no forbidden reward, social, monetization, or punishment animations appear

---

## 31. Final Direction

Shared Game Shell animation should feel like:

```text
a calm, consistent learning wrapper that helps every Skills game feel part of the same trusted product.
```

It should not feel like:

```text
a flashy arcade overlay, casino reward loop, or disconnected set of game-specific UI systems.
```

Use motion to support trust, clarity, accessibility, and reusable product consistency.

````

With that, the **Shared Game Shell shared asset package** is complete:

```text
/docs/skills-games/shared-systems/shared-game-shell-spec.md
/docs/skills-games/shared-systems/refinement-prompt/shared-game-shell-refinement-prompt.md

/assets/skills/shared/shared-game-shell/ui-state-sheet.png
/assets/skills/shared/shared-game-shell/interaction-state-diagram.png
/assets/skills/shared/shared-game-shell/asset-manifest.md
/assets/skills/shared/shared-game-shell/animation-notes.md
````
