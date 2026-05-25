````markdown
# Supabase Progress Layer Animation Notes

**System:** Supabase Progress Layer  
**Module:** Sage Quest Kids – Skills  
**File:** `/assets/skills/shared/supabase-progress-layer/animation-notes.md`  
**Related Assets:**

```text
/assets/skills/shared/supabase-progress-layer/ui-state-sheet.png
/assets/skills/shared/supabase-progress-layer/interaction-state-diagram.png
/assets/skills/shared/supabase-progress-layer/asset-manifest.md
````

**Related Documentation:**

```text
/docs/skills-games/shared-systems/supabase-progress-layer-spec.md
/docs/skills-games/shared-systems/refinement-prompt/supabase-progress-layer-refinement-prompt.md
/docs/skills-games/initial-build-prompts/Supabase-database-schema-migrations-RLS-policies-and-backend-integration-layer.md
```

---

## 1. Purpose

This file defines animation and frontend status-transition behavior for the shared Supabase Progress Layer.

Supabase Progress Layer is not a standalone game. It is the shared backend/service system that supports progress loading, round-result saving, XP/level updates, settings persistence, RLS/privacy behavior, and fail-soft save behavior across Sage Quest Kids Skills games.

The animation goal is to help students and families understand:

* progress is loading
* this is the student’s first round
* progress is saving
* progress saved successfully
* progress will sync later if the backend is unavailable
* XP represents skill progress, not currency
* preferences were saved or will sync later
* student progress is private
* raw backend errors are not shown to students

Animation should support trust, clarity, and calm feedback.

---

## 2. Animation Philosophy

Supabase Progress Layer animation should feel:

* calm
* trustworthy
* clear
* lightweight
* reassuring
* consistent across games
* accessible
* non-punitive
* non-alarming

Supabase Progress Layer animation should not feel:

* scary
* urgent
* technical
* confusing
* punitive
* casino-like
* arcade-like
* overly celebratory
* like a database error screen

The system should reinforce:

```text
progress is safe
saving is calm
sync-later is normal
XP is learning growth
privacy is protected
```

---

## 3. Core Motion Rule

Animation should only clarify progress or save-status state changes.

Every animation should answer one of these questions:

```text
Is progress loading?
Is this the first time playing?
Is progress saving?
Was progress saved?
Will progress sync later?
Did settings save?
Is the student’s progress private?
Can the student keep playing?
```

If an animation does not clarify one of these questions, it should be removed or kept extremely subtle.

---

## 4. System Ownership Rule

The Supabase Progress Layer owns backend/service behavior.

The Shared Game Shell owns student-facing status display.

Games own gameplay.

### Progress Layer owns

```text
load progress
save round result
normalize data
calculate XP / level / accuracy
merge progress
return save status
fail softly
log developer-safe errors if available
```

### Shared Game Shell owns

```text
Saving progress...
Progress saved.
Progress will sync when available.
Preference saved.
Preference will sync when available.
```

### Games own

```text
gameplay visuals
game-specific scoring
game-specific round completion
game-specific educational feedback
```

Important:

```text
Games submit round results.
Progress Layer merges and saves.
Shared Game Shell displays save status.
```

---

## 5. Motion Priority

Animation priority should be:

1. save-status clarity
2. student reassurance
3. accessibility
4. round-summary preservation
5. cross-game consistency
6. visual polish

Do not prioritize decorative animation over progress clarity or child-safe messaging.

---

## 6. Recommended Timing Guidelines

### Loading Indicator

```text
300ms–continuous while loading
```

Use for:

* loading existing progress
* loading settings/preferences
* loading saved game data

If loading is very fast, avoid flashing a spinner unnecessarily.

### Save Status Transition

```text
200ms–400ms
```

Use for:

* saving progress
* saved confirmation
* sync-later state
* preference saved
* preference sync-later

### Saved Confirmation

```text
300ms–700ms
```

Use for:

* checkmark fade-in
* saved status chip
* calm level progress update

### Sync-Later / Fail-Soft Status

```text
300ms–700ms
```

Use for:

* cloud-sync icon appearance
* warm orange status chip
* safe message display

### XP / Level Progress

```text
500ms–900ms
```

Use for:

* level progress bar fill
* XP total update
* skill progress card update

### Settings Saved Transition

```text
200ms–400ms
```

Use for:

* setting toggle update
* preference saved chip
* preference sync-later chip

Avoid long animations that delay navigation or prevent the user from continuing.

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
aggressive shake
rapid flashing
dramatic overshoot
```

Progress-related transitions should feel calm and reliable.

---

## 8. Core Visual States

Supabase Progress Layer should support or safely stub these visual states through Shared Game Shell or related UI:

```ts
type SupabaseProgressVisualState =
  | "idle"
  | "loading_progress"
  | "no_progress_yet"
  | "saving"
  | "saved"
  | "sync_later"
  | "settings_saving"
  | "settings_saved"
  | "settings_sync_later"
  | "privacy_protected"
  | "developer_logged"
  | "reduced_motion"
  | "high_contrast";
```

---

## 9. Load Progress Animation

### Purpose

Loading animation reassures the student that the game is getting their progress ready.

### Default Behavior

When entering a game route:

1. Shared Game Shell initializes.
2. Progress Layer attempts to load existing progress.
3. UI shows calm loading state.
4. Game starts when progress or safe default is returned.

### Visual Treatment

Use:

* small spinner
* soft progress pulse
* calm loading card
* text: “Loading your progress...”
* optional internal chips for `game_key` and grade context

### Suggested Text

```text
Loading your progress...
Getting your progress ready...
```

### Avoid

Do not use:

```text
Connecting to database...
Fetching backend record...
Database lookup...
Error loading progress!
```

Do not expose technical backend language to students.

---

## 10. No Progress Yet / First Play Animation

### Purpose

Missing progress should feel normal.

### Default Behavior

When no progress exists:

1. Progress Layer returns safe default progress.
2. UI shows first-play state.
3. Student can start the round normally.

### Visual Treatment

Use:

* friendly empty state
* XP 0
* Level 1
* Start Round button
* cheerful but calm illustration or icon

### Suggested Text

```text
Ready for your first round?
Start Round
```

### Avoid

Do not use:

```text
No data found.
Progress missing.
Record not found.
Error.
```

Missing progress is not an error.

---

## 11. Saving Progress Animation

### Purpose

Saving animation confirms that the round result is being persisted.

### Default Behavior

When a round completes:

1. Game builds round result.
2. Shared Game Shell sets save status to `saving`.
3. Progress Layer attempts save/upsert.
4. UI shows “Saving progress...”

### Visual Treatment

Use:

* small spinner or pulsing dot
* blue/teal save chip
* round summary remains visible
* Play Again / Return to Gaming may stay available if safe

### Suggested Text

```text
Saving progress...
```

### Suggested Timing

```text
saving indicator: active while saving
status transition in: 200ms–300ms
```

### Avoid

Do not block the entire screen unless absolutely necessary.

Do not hide the round summary while saving.

---

## 12. Progress Saved Animation

### Purpose

Saved animation confirms success calmly.

### Default Behavior

When save succeeds:

1. Progress Layer returns `status = saved`.
2. Shared Game Shell displays “Progress saved.”
3. XP / level / accuracy display remains visible.
4. Student can continue.

### Visual Treatment

Use:

* lime/green checkmark
* soft success chip
* calm progress bar update
* subtle card highlight

### Suggested Text

```text
Progress saved.
Nice work! Keep building your skills.
```

### Suggested Timing

```text
checkmark appearance: 200ms–400ms
status chip transition: 200ms–400ms
progress bar fill: 500ms–900ms
```

### Avoid

Do not use:

* jackpot animation
* coin shower
* gem burst
* casino reward sound/visual
* full-screen flash
* public ranking reveal

Progress saved should feel trustworthy, not addictive.

---

## 13. Sync-Later / Fail-Soft Animation

### Purpose

Sync-later animation explains that progress is safe locally and will sync later.

This is one of the most important states.

### Default Behavior

When save fails:

1. Progress Layer catches the error.
2. Local round summary remains visible.
3. Raw error is hidden from the student.
4. Developer-safe error may be logged.
5. Progress Layer returns `status = sync_later` or `error_soft`.
6. Shared Game Shell displays “Progress will sync when available.”

### Visual Treatment

Use:

* warm orange cloud-sync icon
* soft status chip
* calm message
* no red alert styling
* no blocking failure modal

### Suggested Text

```text
Progress will sync when available.
You can keep playing.
```

### Suggested Timing

```text
sync-later chip transition: 250ms–450ms
cloud icon fade: 200ms–400ms
```

### Avoid

Do not use:

```text
Save failed!
Error!
Database error!
Progress lost!
Connection failed!
```

Do not use:

* red alert banners
* scary database icons
* shaking modal
* error siren visuals
* full-screen failure state

Save failure is fail-soft and never interrupts gameplay.

---

## 14. Round Summary Preservation Animation

### Purpose

The round summary should remain visible through save status changes.

### Default Behavior

When saving, saved, or sync-later:

* round summary remains visible
* XP earned remains visible
* accuracy remains visible
* streak remains visible
* game-specific stats remain visible
* Play Again remains available
* Return to Gaming remains available

### Visual Treatment

Use:

* status chip transition only
* no summary reset
* no disappearing stats
* no blocking overlay

### Avoid

Do not:

* erase the summary on save failure
* replace the whole summary with an error
* disable navigation because of sync-later
* hide Play Again unnecessarily

---

## 15. XP / Level Progress Animation

### Purpose

XP animation should reinforce skill growth.

XP is not currency.

### Default Behavior

When XP updates:

1. Show XP earned.
2. Update total XP or level progress.
3. Fill progress bar calmly.
4. Avoid money-like visuals.

### Visual Treatment

Use:

* progress bar fill
* skill progress label
* level badge
* mastery/achievement language
* subtle checkmark or star as progress only

### Suggested Text

```text
Skill Progress
+25 XP
Level 3
XP is progress, not currency.
```

### Avoid

Do not use:

```text
wallet
balance
shop
purchase
cash
coins
gems
money
```

Do not use coin pickup animations or reward-shop framing.

---

## 16. Settings / Preferences Save Animation

### Purpose

Preference save animation confirms setting changes without interrupting gameplay.

### Default Behavior

When a user changes a setting:

1. UI updates locally immediately.
2. Preference save is attempted if supported.
3. Saved or sync-later status appears calmly.

### Settings Examples

```text
sound_enabled
reduced_motion
high_contrast
keyboardCoachMode
largerTargets
largerLetters
slowerMode
reducedSimultaneousTargets
```

### Saved Text

```text
Preference saved.
```

### Sync-Later Text

```text
Preference will sync when available.
```

### Visual Treatment

Use:

* subtle toggle slide
* small status chip
* purple settings state
* orange sync-later state if needed

### Avoid

Do not reset gameplay when settings save fails.

Do not show raw preference save errors to students.

---

## 17. Privacy / RLS Visual State

### Purpose

Privacy/RLS visuals should communicate trust and protection.

### Default Behavior

Privacy state is usually not shown during normal gameplay, but may appear in documentation, settings, or parent/teacher-safe explanation screens.

### Visual Treatment

Use:

* shield icon
* lock icon
* calm deep blue styling
* privacy-safe copy

### Suggested Text

```text
Only your account can access this progress.
auth.uid() = user_id
No public leaderboard.
No chat.
```

### Avoid

Do not use:

* scary lockout visuals
* surveillance-style graphics
* public ranking visuals
* exposed student data tables

Privacy should feel protective, not frightening.

---

## 18. Developer Error / Safe Logging Animation

### Purpose

Developer/internal error handling should be visually separated from student-facing messaging.

### Default Behavior

When a backend error occurs:

Student sees:

```text
Progress will sync when available.
```

Developer/internal logging may capture:

```text
Supabase error logged for review.
Context, request ID, and timestamp stored securely.
```

### Visual Treatment

Use:

* gray developer/internal panel
* code/log icon
* no raw error dump in student UI
* no scary red UI

### Avoid

Do not show students:

```text
SQL error
RLS violation
Supabase exception
stack trace
database timeout
```

Raw errors belong in developer logs, not student UI.

---

## 19. Session Logging / Achievement Animation

### Purpose

Session logging and achievements are backend actions and should not create disruptive UI.

### Default Behavior

If session logging or achievements are used:

* save session record quietly
* unlock achievements only if safe and educational
* do not block progress save
* do not create casino-like achievement effects

### Visual Treatment

If an achievement appears:

* use calm badge reveal
* use mastery language
* no public comparison
* no ranking

### Avoid

Do not use:

* loot box effects
* jackpot animations
* public ranking reveal
* leaderboard-style celebration

Session logging and achievements should not block cumulative progress save.

---

## 20. Reduced Motion Rules

Reduced motion is required.

When reduced motion is enabled:

### Disable or Reduce

* animated spinners where possible
* pulsing save chips
* progress bar animated fill
* checkmark scale animation
* cloud-sync pulsing
* repeated status loops
* celebratory particles

### Replace With

* static loading text
* static icons
* simple fade transitions
* instant progress bar update
* stable status chips
* clear text

### Examples

Default saving:

```text
spinner + “Saving progress...”
```

Reduced motion saving:

```text
static dot icon + “Saving progress...”
```

Default level progress:

```text
progress bar fills smoothly
```

Reduced motion level progress:

```text
progress bar appears at final value
```

---

## 21. High Contrast Rules

High contrast mode should improve readability.

When high contrast is enabled:

* increase text contrast
* increase border contrast
* reduce decorative glow
* use stronger icon outlines
* ensure orange sync-later is readable
* ensure green saved state is distinguishable
* avoid relying on color alone

State should be understandable through:

```text
text
icon
border
label
position
```

Do not rely only on color.

---

## 22. Performance Rules

Supabase Progress Layer UI transitions should be lightweight.

Prioritize:

1. gameplay responsiveness
2. save-status clarity
3. round-summary preservation
4. accessibility
5. animation polish

Avoid:

* heavy animation dependencies
* blocking animations during save
* full-screen overlays for non-critical save states
* complex particle effects
* repeated polling animations in visible UI
* expensive re-renders

Recommended implementation approaches:

```text
CSS transitions
opacity fades
small inline spinners
status chips
memoized summary/status components
shared SaveStatus component
```

Do not add a heavy animation library only for Supabase Progress Layer states.

---

## 23. Sound Relationship

Supabase Progress Layer animation should not depend on sound.

All states must be understandable visually.

If sound exists, it should be optional and routed through the shared sound system.

Allowed, if already supported:

* soft saved chime
* quiet preference saved tick
* gentle sync-later cue

Avoid:

* error alarm
* buzzer
* cash register
* coin pickup
* casino reward
* scary failure sound

Sound must respect global sound/mute settings.

---

## 24. Accessibility Requirements

Supabase Progress Layer frontend states should support:

* reduced motion
* high contrast
* readable labels
* non-color-only state cues
* screen-reader-friendly status labels where practical
* keyboard-navigable buttons
* touch-friendly controls
* non-audio-only feedback

Important events should have clear text:

```text
Saving progress...
Progress saved.
Progress will sync when available.
Preference saved.
Preference will sync when available.
```

---

## 25. Guardrails

Do not animate or introduce:

* new auth system
* duplicate progress backend
* public leaderboard
* chat/messaging
* student-to-student communication
* monetization
* store/shop schema
* wallet/balance UI
* coins
* gems
* cash
* casino effects
* XP deduction visuals
* scary error messages
* raw database errors in student UI
* shame-based progress language
* unnecessary child personal information
* harsh red alert banners

Supabase Progress Layer should stay calm, private, reusable, and trustworthy.

---

## 26. Suggested Animation Config Types

Codex may use or adapt these types if helpful.

```ts
type SupabaseProgressAnimationConfig = {
  reducedMotion: boolean;
  highContrast: boolean;
  enableLoadingSpinner: boolean;
  enableProgressBarAnimation: boolean;
  enableStatusChipTransition: boolean;
  enableSavedCheckAnimation: boolean;
  loadingTransitionMs: number;
  saveStatusTransitionMs: number;
  progressBarTransitionMs: number;
  settingsStatusTransitionMs: number;
};
```

Recommended defaults:

```ts
const supabaseProgressAnimationDefaults: SupabaseProgressAnimationConfig = {
  reducedMotion: false,
  highContrast: false,
  enableLoadingSpinner: true,
  enableProgressBarAnimation: true,
  enableStatusChipTransition: true,
  enableSavedCheckAnimation: true,
  loadingTransitionMs: 300,
  saveStatusTransitionMs: 250,
  progressBarTransitionMs: 700,
  settingsStatusTransitionMs: 250
};
```

Reduced motion defaults:

```ts
const supabaseProgressReducedMotionAnimation: SupabaseProgressAnimationConfig = {
  reducedMotion: true,
  highContrast: false,
  enableLoadingSpinner: false,
  enableProgressBarAnimation: false,
  enableStatusChipTransition: true,
  enableSavedCheckAnimation: false,
  loadingTransitionMs: 80,
  saveStatusTransitionMs: 100,
  progressBarTransitionMs: 0,
  settingsStatusTransitionMs: 100
};
```

---

## 27. Suggested Status Component Types

```ts
type SaveStatus = "idle" | "saving" | "saved" | "sync_later" | "error_soft";

type ProgressStatusDisplayProps = {
  status: SaveStatus;
  reducedMotion?: boolean;
  highContrast?: boolean;
  showIcon?: boolean;
  compact?: boolean;
};
```

Suggested message map:

```ts
const progressStatusMessages: Record<SaveStatus, string> = {
  idle: "",
  saving: "Saving progress...",
  saved: "Progress saved.",
  sync_later: "Progress will sync when available.",
  error_soft: "Progress will sync when available."
};
```

---

## 28. Codex Implementation Notes

When refining Supabase Progress Layer frontend states, Codex should:

* reuse Shared Game Shell save-status UI if available
* avoid creating game-specific save status components
* return typed save status from progress helpers
* keep gameplay running when save fails
* preserve the round summary after save failure
* keep raw backend errors out of student UI
* log developer-safe errors only where appropriate
* respect reduced motion
* respect high contrast
* avoid heavy animation dependencies
* avoid monetization/currency visuals
* keep XP framed as learning progress

If a game already has temporary save UI, refactor toward the shared status pattern rather than rendering both.

---

## 29. Testing Checklist

### Loading / First Play

* [ ] Loading progress state appears calmly.
* [ ] Missing progress is treated as first play, not an error.
* [ ] No technical database language appears in student UI.
* [ ] Game can start with safe default progress.

### Saving

* [ ] “Saving progress...” appears during save.
* [ ] Round summary remains visible while saving.
* [ ] Save status transition is readable.
* [ ] Save animation does not block gameplay unnecessarily.

### Saved

* [ ] “Progress saved.” appears on success.
* [ ] XP and level progress remain visible.
* [ ] Success state is calm, not casino-like.
* [ ] No coins/gems/cash visuals appear.

### Sync Later / Fail-Soft

* [ ] “Progress will sync when available.” appears on save failure.
* [ ] Round summary remains visible.
* [ ] Play Again remains available.
* [ ] Return to Gaming remains available.
* [ ] Raw database error is not shown to student.
* [ ] No red alert banner appears.
* [ ] No scary error language appears.

### XP / Level

* [ ] XP is shown as skill progress.
* [ ] XP is not presented as money.
* [ ] No wallet/store/currency language appears.
* [ ] No XP deduction for mistakes is shown.

### Settings / Preferences

* [ ] Preference saved state appears.
* [ ] Preference sync-later state appears if save fails.
* [ ] Local setting still updates.
* [ ] Gameplay does not reset if preference save fails.

### Privacy / RLS

* [ ] Privacy copy is calm and protective.
* [ ] No public leaderboard appears.
* [ ] No chat/social feature appears.
* [ ] No public child progress is shown.
* [ ] RLS/privacy behavior is documented or represented.

### Accessibility

* [ ] Reduced motion disables spinner/progress animations where appropriate.
* [ ] High contrast improves readability.
* [ ] State is not color-only.
* [ ] Status text is readable.
* [ ] Buttons remain keyboard/touch accessible.

### Guardrails

* [ ] No duplicate progress UI per game.
* [ ] No public leaderboard.
* [ ] No chat/messaging.
* [ ] No monetization.
* [ ] No coins/gems/cash.
* [ ] No wallet/store/currency.
* [ ] No scary error UI.
* [ ] No raw database errors shown to students.
* [ ] No unnecessary child personal data is displayed.

---

## 30. Acceptance Criteria

Supabase Progress Layer animation/status behavior is acceptable when:

* loading progress is calm
* first-play state treats missing progress as normal
* saving progress is clear
* saved status is calm and positive
* sync-later status is fail-soft and reassuring
* round summary remains visible through save outcomes
* XP is framed as skill progress, not currency
* preferences save or sync later without disrupting gameplay
* privacy/RLS behavior is represented as protective
* raw backend errors are hidden from students
* reduced motion is respected
* high contrast is readable
* no duplicate per-game save UI appears
* no forbidden reward, social, monetization, or punishment patterns appear

---

## 31. Final Direction

Supabase Progress Layer frontend states should feel like:

```text
a calm, private, trustworthy progress system that protects student data and lets learning continue even when syncing needs more time.
```

They should not feel like:

```text
a scary database error screen, casino reward loop, public leaderboard, or punishment system.
```

Use motion and status messaging to support trust, continuity, accessibility, and child-safe progress tracking.

````

With that, the **Supabase Progress Layer shared asset package** is complete:

```text
/docs/skills-games/shared-systems/supabase-progress-layer-spec.md
/docs/skills-games/shared-systems/refinement-prompt/supabase-progress-layer-refinement-prompt.md
/docs/skills-games/initial-build-prompts/Supabase-database-schema-migrations-RLS-policies-and-backend-integration-layer.md

/assets/skills/shared/supabase-progress-layer/ui-state-sheet.png
/assets/skills/shared/supabase-progress-layer/interaction-state-diagram.png
/assets/skills/shared/supabase-progress-layer/asset-manifest.md
/assets/skills/shared/supabase-progress-layer/animation-notes.md
````
