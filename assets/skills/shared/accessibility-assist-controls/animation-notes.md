````markdown
# Accessibility / Assist Controls Animation Notes

**System:** Accessibility / Assist Controls  
**Module:** Sage Quest Kids – Skills  
**File:** `/assets/skills/shared/accessibility-assist-controls/animation-notes.md`  
**Related Assets:**

```text
/assets/skills/shared/accessibility-assist-controls/ui-state-sheet.png
/assets/skills/shared/accessibility-assist-controls/interaction-state-diagram.png
/assets/skills/shared/accessibility-assist-controls/asset-manifest.md
````

**Related Documentation:**

```text
/docs/skills-games/shared-systems/accessibility-assist-controls-spec.md
/docs/skills-games/shared-systems/refinement-prompt/accessibility-assist-controls-refinement-prompt.md
/docs/skills-games/shared-systems/shared-game-shell-spec.md
/docs/skills-games/shared-systems/keyboard-coach-spec.md
/docs/skills-games/shared-systems/supabase-progress-layer-spec.md
/docs/skills-games/shared-systems/xp-round-summary-system-spec.md
/docs/skills-games/initial-build-prompts/Shared-Polish-Accessibility-Progression-and-QA-Pass.md
```

---

## 1. Purpose

This file defines animation and motion behavior for the shared Accessibility / Assist Controls system.

Accessibility / Assist Controls is not a standalone game. It is the reusable assist settings system used across Sage Quest Kids Skills games and shared systems.

The animation goal is to help students, parents, and teachers understand:

* the Assist Settings panel is available
* a setting changed successfully
* local settings update immediately
* preferences saved successfully
* preferences will sync later if needed
* reduced motion is respected
* high contrast improves readability
* Keyboard Coach options update cleanly
* games consume settings without duplicating assist panels

Animation should support comfort, clarity, accessibility, and trust.

---

## 2. Animation Philosophy

Accessibility / Assist Controls animation should feel:

* calm
* supportive
* clear
* lightweight
* optional
* predictable
* respectful
* accessible
* consistent across games
* non-shaming

Accessibility / Assist Controls animation should not feel:

* medicalized
* alarming
* punitive
* flashy
* distracting
* casino-like
* urgent
* embarrassing
* like a “low skill” setting

The system should reinforce:

```text
assist settings are normal
support is private
students stay in control
settings help comfort and clarity
assist usage never reduces XP
```

---

## 3. Core Motion Rule

Animation should only clarify setting changes, panel state, preference status, or accessibility behavior.

Every animation should help answer one of these questions:

```text
Did the Assist panel open?
Did the setting change?
Did the setting apply immediately?
Did the preference save?
Will the preference sync later?
Did Reduced Motion turn on?
Did High Contrast turn on?
Did Keyboard Coach mode change?
Can I keep playing?
```

If an animation does not clarify one of these questions, remove it or keep it extremely subtle.

---

## 4. System Ownership Rule

Accessibility / Assist Controls owns animation for assist settings UI.

Shared Game Shell owns panel placement and shell-level modal behavior.

Keyboard Coach owns keyboard guidance animation.

Games own gameplay-specific animation changes.

Supabase Progress Layer owns preference save result behavior.

### Assist Controls owns

```text
assist setting toggle transitions
assist panel internal state transitions
setting group expand/collapse behavior if used
preference saved / sync-later status chips
grade-default/reset feedback
supportive setting previews
```

### Shared Game Shell owns

```text
opening the Assist panel
closing the Assist panel
focus handling
panel/modal container placement
top-bar Assist button behavior
pause-modal Assist Settings access
```

### Keyboard Coach owns

```text
keyboard overlay display mode changes
home-row guidance
finger/path guidance
keyboard-specific reduced motion behavior
keyboard-specific high contrast behavior
```

### Games own

```text
larger targets
larger letters
slower game speed
fewer simultaneous targets
reduced particles
reduced screen shake
game-specific high contrast treatment
```

Important:

```text
The shell opens the panel.
Assist Controls own settings.
Games consume settings.
Keyboard Coach renders keyboard guidance.
Progress Layer persists preferences if supported.
```

---

## 5. Motion Priority

Animation priority should be:

1. accessibility
2. setting clarity
3. student comfort
4. input responsiveness
5. save-status clarity
6. cross-game consistency
7. visual polish

Do not prioritize decorative motion over accessibility.

---

## 6. Recommended Timing Guidelines

### Assist Panel Open / Close

```text
200ms–350ms
```

Use for:

* Assist Settings panel opening
* Assist Settings panel closing
* modal/panel fade
* panel slide if reduced motion is off

### Toggle State Change

```text
100ms–200ms
```

Use for:

* sound toggle
* reduced motion toggle
* high contrast toggle
* larger text toggle
* larger targets toggle
* larger letters toggle
* slower mode toggle
* reduced simultaneous targets toggle
* Keyboard Coach toggle

### Segmented Control Change

```text
100ms–220ms
```

Use for:

* Keyboard Coach Mode: Full / Compact / Minimal / Hidden
* grade-default selection states
* visual support preview tabs if used

### Preference Save Status

```text
200ms–400ms
```

Use for:

* Preference saved.
* Preference will sync when available.
* saving / sync-later chip transitions

### Setting Preview Update

```text
150ms–300ms
```

Use for:

* larger text preview
* high contrast preview
* reduced motion preview
* larger target preview
* Keyboard Coach mode preview

### Reset Assist Settings

```text
200ms–450ms
```

Use for:

* reset confirmation state
* restoring grade defaults
* preference save status after reset

Avoid long animations that slow down setting changes or gameplay.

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
rapid pulsing
screen shake
```

Assist controls should feel stable and predictable.

---

## 8. Core Visual States

Accessibility / Assist Controls should support or safely stub these visual states:

```ts
type AccessibilityAssistVisualState =
  | "idle"
  | "panel_opening"
  | "panel_open"
  | "panel_closing"
  | "setting_changed"
  | "preference_saving"
  | "preference_saved"
  | "preference_sync_later"
  | "reduced_motion_on"
  | "high_contrast_on"
  | "keyboard_coach_mode_changed"
  | "grade_defaults_applied"
  | "reset_applied"
  | "reduced_motion"
  | "high_contrast";
```

---

## 9. Assist Panel Open / Close Animation

### Purpose

The panel animation should clearly show that Assist Settings are available without interrupting gameplay harshly.

### Default Behavior

When the student opens Assist:

1. Shared Game Shell receives the Assist action.
2. Assist panel fades or slides in.
3. Focus moves to the panel if supported.
4. Settings are grouped and readable.
5. Gameplay state remains preserved.
6. Student can close with Done / Close.

### Visual Treatment

Use:

* soft fade
* gentle slide from side or bottom
* rounded panel
* clear grouped sections
* stable background
* visible close/done control

### Suggested Timing

```text
panel open: 250ms–350ms
panel close: 180ms–300ms
background dim if used: 150ms–250ms
```

### Reduced Motion

When reduced motion is enabled:

* remove slide motion
* use short fade or instant panel open
* avoid scale/bounce animation

### Avoid

Do not:

* shake the panel
* bounce the panel dramatically
* use warning colors
* block settings behind long animation
* reset gameplay when opening Assist

---

## 10. Setting Toggle Animation

### Purpose

Toggle animation confirms that a setting changed.

### Default Behavior

When a setting changes:

1. Toggle changes state immediately.
2. Local assist state updates immediately.
3. Active game/shared systems are notified.
4. Preference save is attempted if supported.
5. Status chip updates when save completes or syncs later.

### Visual Treatment

Use:

* simple toggle slide
* color/state change
* optional check mark
* clear label remains visible

### Suggested Timing

```text
toggle state change: 100ms–200ms
```

### Avoid

Do not:

* delay toggle state until Supabase save completes
* use alarming red for off states
* use pulsing toggles
* make toggles tiny or hard to tap
* rely on color alone

Important:

```text
Local setting updates should not wait for Supabase.
```

---

## 11. Preference Save Status Animation

### Purpose

Preference save animation confirms whether settings saved or will sync later.

### Save Statuses

```ts
type AssistSaveStatus = "idle" | "saving" | "saved" | "sync_later" | "error_soft";
```

### Saved

Use:

```text
Preference saved.
```

Visual treatment:

* lime / green saved chip
* soft checkmark
* calm fade
* optional brief status display

### Sync Later / Error Soft

Use:

```text
Preference will sync when available.
```

Visual treatment:

* warm orange sync-later chip
* cloud-sync icon
* calm message
* no blocking modal

### Avoid

Do not use:

```text
Save failed!
Database error!
Settings lost!
```

Do not show raw backend errors to students.

### Important

If preference save fails:

```text
keep local setting active
continue gameplay
show sync-later message
quiet retry if supported
do not block the assist panel
```

---

## 12. Reduced Motion Toggle Behavior

### Purpose

Reduced Motion is both a setting and a global behavior switch.

When Reduced Motion is turned on, it should quickly simplify animation across the app.

### Default Behavior

When Reduced Motion changes:

1. Update local setting.
2. Shared Game Shell reduces modal/panel motion.
3. Keyboard Coach disables path animation/pulsing.
4. XP Summary disables count-up/particles.
5. Supabase status UI uses static indicators.
6. Games reduce particles, screen shake, and movement effects.

### Visual Treatment

Use:

* immediate setting state change
* static preview update
* no animated before/after if reduced motion is on

### Reduced Motion On Should Disable or Reduce

```text
panel slides
toggle pulses
progress count-up
particles/sparkles
screen shake
looping background motion
Keyboard Coach path animation
rapid flashing
animated target previews
```

### Replace With

```text
static states
short fades
instant changes
stable icons
clear text
```

### Important

Reduced Motion is a global comfort setting.

---

## 13. High Contrast Animation Behavior

### Purpose

High Contrast should make interface elements easier to see.

### Default Behavior

When High Contrast changes:

1. Update local setting.
2. Increase contrast, borders, outlines, and focus states.
3. Reduce decorative glow where it hurts readability.
4. Preserve layout usability.

### Visual Treatment

Use:

* border strengthening
* focus ring transition
* text contrast improvement
* icon outline strengthening

### Suggested Timing

```text
high contrast transition: 150ms–250ms
```

### Avoid

Do not:

* use decorative flash
* rely only on color
* make the screen visually harsh
* reduce readability with excessive glow

State should be understandable through:

```text
label
icon
border
toggle position
text status
```

---

## 14. Larger Text / Larger Letters Animation

### Purpose

Larger text and larger letters improve readability.

### Default Behavior

When enabled:

* labels grow where relevant
* typing prompts grow where relevant
* keyboard key labels grow where relevant
* letter targets grow where relevant
* layout remains usable

### Visual Treatment

Use:

* quick size transition if safe
* no bouncing
* no layout jump if avoidable
* preserve spacing

### Reduced Motion

When reduced motion is enabled:

* apply size change instantly or with short fade
* do not animate scale dramatically

### Avoid

Do not:

* overlap text
* cut off labels
* hide controls
* shrink nearby controls below tap size
* force babyish styling on older students

---

## 15. Larger Targets Animation

### Purpose

Larger targets improve click, tap, drag, and placement usability.

### Default Behavior

When enabled:

* buttons/targets enlarge where relevant
* drop zones may enlarge
* draggable handles may enlarge
* tool palette controls may enlarge
* layout remains usable

### Visual Treatment

Use:

* gentle size transition
* reposition content cleanly
* no sudden overlap
* preserve game controls

### Game Examples

```text
Memory Match → larger cards
Target Tracker → larger click targets
Story Sort → larger cards/drop zones
Gravity Workshop → larger tool buttons
Shakerz → larger click circles
```

### Avoid

Do not:

* cover critical gameplay
* make targets overlap
* hide instructions
* create tiny alternate controls
* cause game layout breakage

---

## 16. Slower Mode Animation Behavior

### Purpose

Slower Mode reduces pacing pressure without shame.

### Default Behavior

When enabled:

* falling objects slow down
* target movement slows down
* response windows may increase
* timed pressure is reduced where relevant
* current round may continue if technically safe

### Visual Treatment

Use:

* no dramatic “speed down” animation
* optional small status chip
* settings panel toggle confirmation

### Copy

Use:

```text
Slow things down
Slower Mode
```

Avoid:

```text
Easy Mode
Weak Mode
Too slow
Bad at this
```

### Important

Slower Mode should not reduce XP.

---

## 17. Reduced Simultaneous Targets Animation

### Purpose

Reduced Simultaneous Targets lowers visual/cognitive load.

### Default Behavior

When enabled:

* fewer active objects appear
* target spawn count may decrease
* spacing may increase
* simultaneous decisions may reduce

### Visual Treatment

Use:

* clean before/after preview
* fewer active icons
* no dramatic removal effect
* preserve current round when safe

### Game Examples

```text
Droplets → fewer active droplets
Word Storm → fewer active falling words
Typing Meteor Defense → fewer meteors
Target Tracker → fewer targets
Shakerz → fewer click circles
```

### Avoid

Do not call this:

```text
Easy Mode
Beginner Mode
Low Skill Mode
```

Use supportive copy:

```text
Show fewer targets
Reduce distractions
Extra Guidance
```

---

## 18. Keyboard Coach Settings Animation

### Purpose

Keyboard Coach settings inside Assist Controls should configure the shared Keyboard Coach system without duplicating keyboard logic.

### Default Behavior

When Keyboard Coach settings change:

1. Assist Controls update local settings.
2. Keyboard Coach Provider receives updated settings.
3. Keyboard Coach overlay updates display mode.
4. Active game continues if safe.

### Settings

```text
Keyboard Coach
Keyboard Coach Mode: Full / Compact / Minimal / Hidden
Show Home Row
Show Finger Guidance
Show Path Hint
```

### Visual Treatment

Use:

* segmented control transition
* active mode highlight
* minimal preview change
* no duplicate keyboard previews unless explicitly used as a settings preview

### Reduced Motion

When reduced motion is enabled:

* disable path animation
* disable key pulsing
* use static highlights

### Important

```text
Do not duplicate Keyboard Coach logic.
Do not create per-game Keyboard Coach systems.
Do not show duplicate keyboards.
```

---

## 19. Grade Defaults / Reset Animation

### Purpose

Grade defaults help first-use configuration while preserving saved preferences.

### Default Behavior

When grade defaults apply:

* K–2 may receive stronger visible guidance
* 3rd–5th may receive compact/optional guidance
* saved preferences override defaults

When user resets settings:

1. User selects Reset Assist Settings.
2. System restores grade-appropriate defaults.
3. Preference save is attempted if supported.
4. Status shows saved or sync-later.

### Visual Treatment

Use:

* simple reset confirmation or status chip
* no scary warning
* no “lost settings” language

### Suggested Text

```text
Assist settings reset to recommended defaults.
Preference saved.
Preference will sync when available.
```

### Avoid

Do not use:

```text
Settings erased!
Defaults forced.
Error resetting settings.
```

---

## 20. Assist Panel Preview Animation

### Purpose

Preview animations help explain settings without overwhelming students.

### Examples

Visual Support preview:

```text
standard text → larger text / stronger outlines
```

Motion & Pace preview:

```text
many moving targets → fewer static targets
```

Target Support preview:

```text
small card → larger card
small click target → larger click target
```

Keyboard Support preview:

```text
mode chip changes from Compact to Full
```

### Rules

* Previews should be static when Reduced Motion is on.
* Previews should be simple and clear.
* Previews should not introduce rapid flashing.
* Previews should not look like a separate game.

---

## 21. Sound Relationship

Assist Controls animation should not depend on sound.

All assist setting changes must be understandable visually.

If sound exists, it should be optional and routed through the shared sound system.

Allowed:

```text
soft toggle tick
quiet preference saved chime
gentle panel open sound
```

Avoid:

```text
cash register
coin pickup
casino sound
harsh buzzer
failure sound
alarm
```

Sound must respect global sound/mute settings.

---

## 22. Focus / Keyboard Navigation Animation

### Purpose

Assist Controls should be navigable without a mouse.

### Required Behavior

Assist panel should support or safely stub:

* visible focus states
* keyboard navigation
* tab order
* escape/close behavior where appropriate
* return focus after closing
* clear on/off labels
* screen-reader-friendly labels where practical

### Visual Treatment

Use:

* strong focus rings
* high contrast focus state
* no focus-only color cue
* clear toggle label and state

### Avoid

Do not:

* remove outlines without replacement
* rely only on hover
* trap focus permanently
* animate focus so much that it distracts

---

## 23. High Contrast + Reduced Motion Combined State

When both are enabled:

* use static transitions
* show strong borders
* reduce glow
* show clear labels
* use stable icons
* avoid pulsing
* avoid low-contrast decorative effects
* preserve touch target size

This combined state should be highly readable as a still image.

---

## 24. Performance Rules

Assist Controls should be lightweight.

Prioritize:

1. immediate setting response
2. accessibility state clarity
3. gameplay responsiveness
4. layout stability
5. preference save feedback
6. visual polish

Avoid:

* heavy animation dependencies
* large context re-renders on every frame
* rebuilding game state unnecessarily
* blocking gameplay during preference save
* expensive previews
* continuous animated setting previews

Recommended implementation approaches:

```text
CSS transitions
opacity fades
toggle state classes
CSS variables for high contrast / larger text
memoized context/provider values
game-specific selectors where useful
debounced preference save if needed
```

Do not add a heavy animation library only for Assist Controls.

---

## 25. Accessibility Requirements

Assist Controls themselves must be accessible.

Support or safely stub:

* keyboard navigation
* visible focus states
* touch-friendly controls
* screen-reader-friendly labels
* clear on/off states
* non-color-only indicators
* reduced motion
* high contrast
* large text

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

Color alone is not enough.

---

## 26. Privacy / Dignity Requirements

Assist usage should remain private and respectful.

Do not animate or display:

* public assist labels
* “student needs help” markers
* medical/diagnostic labels
* remedial labels
* leaderboard flags
* class-visible assist state
* XP penalty indicators

Allowed:

```text
Extra Guidance
Visual Support
Motion & Pace
Keyboard Support
Target Support
```

Assist settings should feel like normal comfort controls.

---

## 27. Guardrails

Do not animate or introduce:

* Easy Mode labels
* Weak Mode labels
* remedial labels
* medical/diagnostic labels
* XP penalties for assist usage
* public assist labels
* duplicate assist panels
* duplicate Keyboard Coach logic
* coins
* gems
* cash
* wallet/store/shop
* leaderboards
* ranking
* chat/messaging
* social pressure
* scary alerts
* raw backend errors
* shame-based feedback
* rapid flashing
* screen shake from assist UI
* warning-heavy medicalized UI

Accessibility / Assist Controls should stay calm, private, supportive, and reusable.

---

## 28. Suggested Animation Config Types

Codex may use or adapt these types if helpful.

```ts
type AssistAnimationConfig = {
  reducedMotion: boolean;
  highContrast: boolean;
  enablePanelSlide: boolean;
  enableToggleTransition: boolean;
  enablePreviewAnimation: boolean;
  enableStatusChipTransition: boolean;
  panelTransitionMs: number;
  toggleTransitionMs: number;
  previewTransitionMs: number;
  statusTransitionMs: number;
};
```

Recommended defaults:

```ts
const assistAnimationDefaults: AssistAnimationConfig = {
  reducedMotion: false,
  highContrast: false,
  enablePanelSlide: true,
  enableToggleTransition: true,
  enablePreviewAnimation: true,
  enableStatusChipTransition: true,
  panelTransitionMs: 300,
  toggleTransitionMs: 150,
  previewTransitionMs: 250,
  statusTransitionMs: 250
};
```

Reduced motion defaults:

```ts
const assistReducedMotionAnimationDefaults: AssistAnimationConfig = {
  reducedMotion: true,
  highContrast: false,
  enablePanelSlide: false,
  enableToggleTransition: true,
  enablePreviewAnimation: false,
  enableStatusChipTransition: true,
  panelTransitionMs: 100,
  toggleTransitionMs: 100,
  previewTransitionMs: 0,
  statusTransitionMs: 100
};
```

---

## 29. Suggested Status Message Types

```ts
type AssistSaveStatus = "idle" | "saving" | "saved" | "sync_later" | "error_soft";

type AssistStatusTone =
  | "neutral"
  | "saving"
  | "success"
  | "sync_later";

type AssistStatusMessage = {
  status: AssistSaveStatus;
  label: string;
  tone: AssistStatusTone;
  icon?: "spinner" | "check" | "cloud_sync" | "none";
};
```

Suggested message map:

```ts
const assistStatusMessages: Record<AssistSaveStatus, AssistStatusMessage> = {
  idle: {
    status: "idle",
    label: "",
    tone: "neutral",
    icon: "none"
  },
  saving: {
    status: "saving",
    label: "Saving preference...",
    tone: "saving",
    icon: "spinner"
  },
  saved: {
    status: "saved",
    label: "Preference saved.",
    tone: "success",
    icon: "check"
  },
  sync_later: {
    status: "sync_later",
    label: "Preference will sync when available.",
    tone: "sync_later",
    icon: "cloud_sync"
  },
  error_soft: {
    status: "error_soft",
    label: "Preference will sync when available.",
    tone: "sync_later",
    icon: "cloud_sync"
  }
};
```

---

## 30. Suggested Visual State Types

```ts
type AssistPanelState =
  | "closed"
  | "opening"
  | "open"
  | "saving"
  | "saved"
  | "sync_later"
  | "closing";

type AssistSettingChangeSource =
  | "panel"
  | "grade_default"
  | "saved_preference"
  | "reset"
  | "game_override";
```

---

## 31. Codex Implementation Notes

When refining Accessibility / Assist Controls, Codex should:

* use existing project animation patterns if available
* avoid adding heavy animation dependencies
* keep assist animation reusable across games
* integrate with Shared Game Shell panel placement
* integrate with Keyboard Coach settings
* avoid duplicating Keyboard Coach logic
* avoid duplicate per-game assist panels
* update local state immediately
* save preferences asynchronously if helpers exist
* fail softly if preference save fails
* respect reduced motion
* respect high contrast
* respect sound/mute settings
* preserve saved preferences over grade defaults
* keep assist labels supportive and non-shaming
* avoid XP penalties or public assist labels
* keep all controls touch-friendly and keyboard-accessible where practical

If a game already has temporary assist controls, refactor toward the shared Accessibility / Assist Controls system rather than rendering both.

---

## 32. Testing Checklist

### Panel Behavior

* [ ] Assist panel opens from Shared Game Shell.
* [ ] Assist panel opens from pause modal if supported.
* [ ] Assist panel closes cleanly.
* [ ] Focus moves to panel when opened if supported.
* [ ] Focus returns after closing if supported.
* [ ] Panel animation is calm.
* [ ] Reduced motion disables slide/scale animation.

### Toggle Behavior

* [ ] Toggles update immediately.
* [ ] Toggle labels remain visible.
* [ ] Toggle state is not color-only.
* [ ] Sound toggle works or is safely stubbed.
* [ ] Reduced Motion toggle works or is safely stubbed.
* [ ] High Contrast toggle works or is safely stubbed.
* [ ] Larger Text toggle works or is safely stubbed.
* [ ] Larger Targets toggle works or is safely stubbed.
* [ ] Larger Letters toggle works or is safely stubbed.
* [ ] Slower Mode toggle works or is safely stubbed.
* [ ] Reduced Simultaneous Targets toggle works or is safely stubbed.

### Preference Save

* [ ] Preference saved state appears.
* [ ] Preference sync-later state appears if save fails.
* [ ] Local setting remains active if save fails.
* [ ] Raw backend error is not shown.
* [ ] Gameplay is not interrupted.
* [ ] Assist panel is not blocked.

### Keyboard Coach Integration

* [ ] Keyboard Coach toggle updates shared Keyboard Coach behavior.
* [ ] Keyboard Coach Mode changes Full / Compact / Minimal / Hidden.
* [ ] Show Home Row updates Keyboard Coach.
* [ ] Show Finger Guidance updates Keyboard Coach.
* [ ] Show Path Hint updates Keyboard Coach.
* [ ] Reduced Motion disables Keyboard Coach path animation/pulsing.
* [ ] No duplicate keyboards appear.
* [ ] No per-game Keyboard Coach logic is created.

### Game Consumption

* [ ] Droplets consumes relevant settings.
* [ ] Memory Match consumes relevant settings.
* [ ] Gravity Workshop consumes relevant settings.
* [ ] Shakerz consumes relevant settings.
* [ ] Games ignore non-relevant settings safely.
* [ ] Games do not duplicate assist panels.

### Reduced Motion

* [ ] Panel slide is reduced or disabled.
* [ ] Preview animations are reduced or disabled.
* [ ] Keyboard Coach path/pulse is reduced or disabled.
* [ ] XP Summary particles/count-up are reduced or disabled.
* [ ] Game screen shake is reduced or disabled where relevant.
* [ ] Rapid flashing is avoided.

### High Contrast / Larger UI

* [ ] High contrast increases readability.
* [ ] Focus states are visible.
* [ ] Larger text does not break layout.
* [ ] Larger targets do not overlap.
* [ ] Larger letters remain readable.
* [ ] Controls remain usable.

### Grade Defaults / Reset

* [ ] K–2 defaults can provide stronger guidance.
* [ ] 3rd–5th defaults can provide compact/optional guidance.
* [ ] Saved preferences override grade defaults.
* [ ] Reset restores grade-appropriate defaults.
* [ ] Changing grade does not wipe saved preferences.

### Guardrails

* [ ] No Easy Mode label.
* [ ] No Weak Mode label.
* [ ] No remedial label.
* [ ] No medical/diagnostic label.
* [ ] No XP penalty.
* [ ] No public assist label.
* [ ] No duplicate assist panels.
* [ ] No duplicate Keyboard Coach logic.
* [ ] No coins/gems/cash.
* [ ] No wallet/store/shop.
* [ ] No leaderboard/ranking.
* [ ] No chat/messaging.
* [ ] No scary alerts.
* [ ] No raw backend errors.

---

## 33. Acceptance Criteria

Accessibility / Assist Controls animation/status behavior is acceptable when:

* Assist panel opens and closes clearly
* setting changes apply immediately
* preference save status is clear and fail-soft
* reduced motion is respected globally
* high contrast improves readability
* larger text/targets/letters preserve layout usability
* Keyboard Coach settings update the shared Keyboard Coach system
* games consume settings without duplicating panels
* saved preferences override grade defaults
* assist labels remain supportive and non-shaming
* no XP penalty or public assist label appears
* no duplicate assist panels appear
* no duplicate Keyboard Coach logic appears
* no forbidden reward, social, medicalized, or shame-based patterns appear

---

## 34. Final Direction

Accessibility / Assist Controls animation should feel like:

```text
a calm, private, student-controlled comfort and support system that helps every learner access the same Skills games with confidence.
```

It should not feel like:

```text
a remedial label, warning system, punishment toggle, medicalized profile, or separate easier version of the game.
```

Use motion and status messaging to support comfort, clarity, dignity, accessibility, and reusable product consistency.

````

With that, the **Accessibility / Assist Controls shared asset package** is complete:

```text
/docs/skills-games/shared-systems/accessibility-assist-controls-spec.md
/docs/skills-games/shared-systems/refinement-prompt/accessibility-assist-controls-refinement-prompt.md
/docs/skills-games/initial-build-prompts/Shared-Polish-Accessibility-Progression-and-QA-Pass.md

/assets/skills/shared/accessibility-assist-controls/ui-state-sheet.png
/assets/skills/shared/accessibility-assist-controls/interaction-state-diagram.png
/assets/skills/shared/accessibility-assist-controls/asset-manifest.md
/assets/skills/shared/accessibility-assist-controls/animation-notes.md
````
