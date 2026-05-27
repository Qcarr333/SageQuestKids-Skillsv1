
This README acts as the quick-start reference for designers, Codex, and future developers. It summarizes the asset set, initial `/skills` build scope, future-only parent/teacher controls, navigation rules, button text, and implementation boundaries.

````markdown
# Healthy Play System — Reference README

System name: Healthy Play System  
Asset root: `/assets/skills/shared/healthy-play/`  
Reference folder: `/assets/skills/shared/healthy-play/reference/`  
Initial implementation scope: `/skills` games only  
Primary reference file: `/assets/skills/shared/healthy-play/reference/README.md`

---

## 1. What Healthy Play Is

Healthy Play System is a shared wellness layer for Sage Quest Kids Skills games.

It provides child-facing guidance that helps students:

- take healthy breaks
- rest their eyes
- stretch or move briefly
- drink water
- reduce stimulation with Calm Mode
- understand XP efficiency during long sessions
- preserve progress safely
- return to learning without losing their game state

Healthy Play is designed to be:

- kind
- calm
- supportive
- private
- low-stimulation
- child-safe
- non-punitive
- easy to dismiss
- easy to resume

Healthy Play is **guidance, not punishment**.

---

## 2. Initial Build Scope

The first Healthy Play implementation is scoped to:

```text
/skills
/skills games
child-facing Healthy Play reminders
child-facing break prompts
child-facing Calm Mode
child-facing simple settings
child-facing summary states
XP efficiency logic for Skills games
save/sync-later behavior
Try Something Else route placeholder
Return to Skills Page route
````

Initial build should not create:

```text
parent dashboard
teacher dashboard
full adult settings route
production analytics dashboard
classroom roster
student ranking
public leaderboard
platform-wide Reading/Math/Coding integration
full Site Module Landing Page implementation
```

---

## 3. Future-Aligned Scope

The following items are documented and visually designed for future integration only:

```text
parent dashboard
teacher dashboard
account settings
adult Healthy Play controls
daily active learning guidance
session length controls
break interval controls
reminder style controls
Quiet Mode schedule
adult accessibility exceptions
adult override
future module-balance preferences
adult summary reports
platform-wide Reading/Math/Coding integration
Site Module Landing Page
```

Codex should not build these future routes in the initial `/skills` Healthy Play build unless they already exist.

---

## 4. Asset Inventory

All Healthy Play assets live here:

```text
/assets/skills/shared/healthy-play/
```

Current asset set:

```text
/assets/skills/shared/healthy-play/background.png
/assets/skills/shared/healthy-play/sprite-sheet-wellness-icons.png
/assets/skills/shared/healthy-play/sprite-sheet-break-activities.png
/assets/skills/shared/healthy-play/sprite-sheet-reminder-prompts.png
/assets/skills/shared/healthy-play/sprite-sheet-parent-teacher-controls.png
/assets/skills/shared/healthy-play/sprite-sheet-feedback-effects.png
/assets/skills/shared/healthy-play/ui-state-sheet.png
/assets/skills/shared/healthy-play/ui-state-sheet-parent-teacher-controls.png
/assets/skills/shared/healthy-play/ui-state-sheet-summary-settings.png
/assets/skills/shared/healthy-play/interaction-state-diagram.png
/assets/skills/shared/healthy-play/interaction-state-diagram-xp-balance.png
/assets/skills/shared/healthy-play/interaction-state-diagram-parent-settings.png
/assets/skills/shared/healthy-play/asset-manifest.md
/assets/skills/shared/healthy-play/animation-notes.md
/assets/skills/shared/healthy-play/sound-notes.md
/assets/skills/shared/healthy-play/refinement-prompt.md
/assets/skills/shared/healthy-play/reference/README.md
```

---

## 5. Core Visual Assets

### Background

```text
/assets/skills/shared/healthy-play/background.png
```

Used behind:

* reminder prompts
* break states
* Calm Mode states
* XP efficiency messages
* summary/settings states
* save/sync states

Purpose:

A calm, low-stimulation wellness background for `/skills` Healthy Play overlays.

---

### Wellness Icons

```text
/assets/skills/shared/healthy-play/sprite-sheet-wellness-icons.png
```

Used for:

* reminders
* session time
* Calm Mode
* break states
* XP efficiency
* save/sync
* accessibility
* summary states

---

### Break Activities

```text
/assets/skills/shared/healthy-play/sprite-sheet-break-activities.png
```

Used for:

* stretch break
* hydration break
* eye-rest break
* breathing break
* movement break
* hand/finger rest
* posture reset
* quiet break

---

### Reminder Prompts

```text
/assets/skills/shared/healthy-play/sprite-sheet-reminder-prompts.png
```

Used for:

* soft reminder toast
* hydration toast
* eye-rest toast
* break panel
* Calm Mode prompt
* XP efficiency prompt
* save/sync prompt
* summary prompt

---

### Parent / Teacher Controls

```text
/assets/skills/shared/healthy-play/sprite-sheet-parent-teacher-controls.png
```

Future-aligned only.

Do not build these controls into the first child-facing `/skills` implementation.

---

### Feedback Effects

```text
/assets/skills/shared/healthy-play/sprite-sheet-feedback-effects.png
```

Used for:

* soft reminder glow
* break completion glow
* Calm Mode transition
* XP efficiency visual state
* progress protected cue
* save/sync feedback
* accessibility state effects

---

## 6. UI State Sheets

### Primary Student-Facing UI

```text
/assets/skills/shared/healthy-play/ui-state-sheet.png
```

Covers:

* soft reminder toast
* hydration reminder
* eye-rest reminder
* break panel
* break in progress
* break complete
* Calm Mode suggestion
* Calm Mode active
* XP efficiency message
* save success
* sync later
* Try Something Else confirmation
* Return to Skills Page confirmation
* accessibility variants

---

### Future Parent / Teacher Controls UI

```text
/assets/skills/shared/healthy-play/ui-state-sheet-parent-teacher-controls.png
```

Future-aligned only.

Covers future adult settings such as:

* daily active learning
* session length
* break intervals
* reminder style
* Calm Mode defaults
* Quiet Mode
* XP efficiency
* accessibility exceptions
* adult override
* privacy/trust

Do not build these routes or controls in the initial `/skills` implementation unless they already exist.

---

### Summary + Settings UI

```text
/assets/skills/shared/healthy-play/ui-state-sheet-summary-settings.png
```

Covers:

* session summary
* active learning summary
* breaks taken
* Skills practiced
* XP efficiency summary
* progress protected
* save success
* sync later
* simple Healthy Play settings
* Calm Mode status
* accessibility recaps
* Try Something Else summary
* Return to Skills Page summary

---

## 7. Interaction Diagrams

### Primary Interaction State Diagram

```text
/assets/skills/shared/healthy-play/interaction-state-diagram.png
```

Covers:

* provider initialization
* activity tracking
* idle detection
* reminder threshold evaluation
* soft reminders
* break panel
* break state
* Calm Mode
* cooldown suggestion
* save/sync
* navigation
* summary flow

---

### XP Balance Interaction Diagram

```text
/assets/skills/shared/healthy-play/interaction-state-diagram-xp-balance.png
```

Covers:

* XP event source
* active time qualification
* XP efficiency tiers
* XP modifier application
* XP slowdown message
* break restoration
* anti-grinding logic
* Calm Mode relationship to XP
* accessibility relationship to XP
* save/sync XP state

---

### Parent / Teacher Settings Interaction Diagram

```text
/assets/skills/shared/healthy-play/interaction-state-diagram-parent-settings.png
```

Future-aligned only.

Covers:

* future settings route access
* role and permission checks
* preference loading
* adult settings editing
* preference validation
* save/sync
* provider consumption
* privacy/trust boundaries

---

## 8. Approved Button Text

Use these child-facing labels exactly:

```ts
export const HEALTHY_PLAY_BUTTON_TEXT = {
  keepPlaying: "Keep Playing",
  takeBreak: "Take a Break",
  remindMeLater: "Remind Me Later",
  resume: "Resume",
  trySomethingElse: "Try Something Else",
  returnToSkillsPage: "Return to Skills Page",
  makeItCalm: "Yes, Make It Calm",
  saveSettings: "Save Settings",
  done: "Done",
  goToDashboard: "Go to Dashboard", // future only, not initial child-facing build
} as const;
```

`Go to Dashboard` is future-aligned only. Do not show it as a primary child-facing action in the initial `/skills` build.

---

## 9. Navigation Rules

```ts
export const HEALTHY_PLAY_ROUTE_TARGETS = {
  trySomethingElse: "SITE_MODULE_LANDING_PAGE", // future route
  returnToSkillsPage: "/skills",
  goToDashboard: null, // future only
} as const;
```

### Try Something Else

Routes to the future Site Module Landing Page.

That page will eventually allow the student to choose:

```text
Math
Reading
Coding
Skills
```

The Site Module Landing Page will be designed and built after the Healthy Play System design is completed.

### Return to Skills Page

Routes to:

```text
/skills
```

or the existing Skills games hub.

### Resume

Returns the student to the exact prior game state.

### Keep Playing

Closes the Healthy Play prompt and continues the current game.

---

## 10. Core Runtime Behavior

Healthy Play should run quietly in the background.

General flow:

```text
Student opens /skills game
→ HealthyPlayProvider initializes
→ activity tracking begins
→ idle detector starts
→ active time is tracked
→ idle time is excluded
→ reminder thresholds are evaluated
→ Healthy Play prompt appears when needed
→ student chooses an action
→ game state is preserved
→ save/sync runs fail-soft
→ student resumes, returns to Skills, or routes to future module landing page
```

---

## 11. Active Time Rules

Healthy Play should count:

```text
typing
mouse movement
clicking
tracking
drag/drop
puzzle interaction
game navigation
prompt answer
pause/resume events
```

Healthy Play should not count:

```text
inactive tab time
minimized browser time
extended inactivity
screen left open without interaction
```

Recommended idle timeout:

```text
60–120 seconds
```

Initial default:

```text
90 seconds
```

---

## 12. Reminder Timing Defaults

Initial Skills-only default guidance:

```ts
export const HEALTHY_PLAY_DEFAULTS = {
  idleTimeoutSeconds: 90,
  softReminderMinutes: 20,
  breakSuggestionMinutes: 30,
  xpEfficiencySlowdownMinutes: 20,
  cooldownSuggestionMinutesMin: 45,
  cooldownSuggestionMinutesMax: 60,
} as const;
```

These values are tunable later.

---

## 13. XP Efficiency Rules

XP efficiency is designed to discourage long grinding without punishing the student.

Default XP tiers:

```text
0–20 active minutes:
normal / 100%

20–40 active minutes:
gentle slowdown / 85%

40–60 active minutes:
long-session slowdown / 70%

60+ active minutes:
extended session / 50–60%

After meaningful break:
restored toward normal
```

Formula:

```text
baseXP × xpEfficiencyMultiplier = finalXPAward
```

Rules:

```text
XP is learning progress, not currency.
XP efficiency modifies future awards only.
Already-earned XP is never removed.
Idle time is excluded.
Breaks restore healthy rhythm.
Accessibility support stays fair.
Calm Mode changes presentation, not XP logic.
```

Do not use:

```text
coins
gems
cash
wallet
store
shop
loot
treasure
jackpot
leaderboard
ranking
public comparison
```

---

## 14. Break Rules

Break prompts should feel optional and supportive.

Break options may include:

```text
stretch
water
eye rest
breathing
movement
hands
posture
quiet break
```

Break behavior:

```text
student chooses Take a Break
→ game state is preserved
→ overlay or break card appears
→ student may Resume, Try Something Else, or Return to Skills Page
→ Resume returns to exact prior game state
```

Do not use:

```text
hard countdown
forced timeout
red timer
lockout screen
punishment message
```

---

## 15. Calm Mode Rules

Calm Mode may:

```text
soften colors
reduce sparkles
reduce animation intensity
lower audio intensity
support sensory-friendly display
reduce stimulation during long sessions
```

Calm Mode should not:

```text
reset XP slowdown automatically
change XP fairness
remove already-earned XP
act as punishment
lock the student out
```

Approved student-facing prompt:

```text
Want a calmer screen?
Yes, Make It Calm
```

---

## 16. Save / Sync Rules

Healthy Play should use fail-soft persistence.

Save triggers:

```text
reminder response recorded
break completed
Calm Mode changed
simple settings changed
XP efficiency state changed
summary generated
navigation requested
session ended
```

Save behavior:

```text
prepare Healthy Play state payload
attempt save
if success → saveStatus = saved
if failure → saveStatus = sync_later
preserve local state
queue retry
continue requested action safely
```

Approved student-facing copy:

```text
Progress saved.
Progress will sync when available.
Your progress is safe.
```

Do not show:

```text
raw backend errors
database error strings
red scary alert
lost progress state
panic state
```

---

## 17. Accessibility Rules

Healthy Play should support:

```text
Reduced Motion
High Contrast
Sound Off
Narration / Read Aloud
Larger Text
Slower Pacing
Extra Hints
Quiet Breaks
Touch-Friendly Controls
```

Rules:

```text
Accessibility changes presentation, not progress eligibility.
Accessibility should not reduce XP unfairly.
Accessibility should not be labeled Easy Mode.
Support usage stays private.
```

---

## 18. Sound + Animation References

Related docs:

```text
/assets/skills/shared/healthy-play/animation-notes.md
/assets/skills/shared/healthy-play/sound-notes.md
```

Animation should be:

```text
calm
short
low-stimulation
non-punitive
reduced-motion aware
```

Sound should be:

```text
optional
quiet
easy to mute
non-alarming
non-reward-addictive
```

---

## 19. Recommended Initial Component Structure

Initial `/skills` build components:

```text
/components/healthy-play/HealthyPlayProvider.tsx
/components/healthy-play/SessionTracker.tsx
/components/healthy-play/WellnessPromptSystem.tsx
/components/healthy-play/BreakReminderManager.tsx
/components/healthy-play/HealthyPlayOverlay.tsx
/components/healthy-play/HealthyPlayToast.tsx
/components/healthy-play/HealthyPlayBreakPanel.tsx
/components/healthy-play/HealthyPlayBreakState.tsx
/components/healthy-play/CalmModeController.tsx
/components/healthy-play/XPBalanceController.tsx
/components/healthy-play/ActivitySummaryPanel.tsx
/components/healthy-play/SimpleHealthyPlaySettings.tsx
/components/healthy-play/SaveSyncStatus.tsx
/components/healthy-play/useHealthyPlay.ts
```

Future components:

```text
/components/healthy-play/ParentControlsPanel.tsx
/components/healthy-play/TeacherControlsPanel.tsx
/components/healthy-play/AdultOverridePanel.tsx
/components/healthy-play/HealthyPlayAdultSummary.tsx
```

Do not build future components into the initial `/skills` implementation unless the supporting routes already exist.

---

## 20. Recommended Helper Files

```text
/lib/healthy-play/sessionTracking.ts
/lib/healthy-play/idleDetection.ts
/lib/healthy-play/reminderRules.ts
/lib/healthy-play/breakRules.ts
/lib/healthy-play/xpEfficiency.ts
/lib/healthy-play/calmMode.ts
/lib/healthy-play/accessibilityRules.ts
/lib/healthy-play/healthyPlayPersistence.ts
/lib/healthy-play/navigationTargets.ts
/lib/healthy-play/defaults.ts
/lib/healthy-play/types.ts
```

Future helper files:

```text
/lib/healthy-play/adultPreferences.ts
/lib/healthy-play/parentTeacherSettings.ts
/lib/healthy-play/adultOverrides.ts
```

---

## 21. Guardrails

Hard guardrails:

```text
No harsh lockouts
No shame feedback
No red alarm styling
No coins/gems/cash
No wallet/store/shop
No loot/reward economy
No leaderboards
No rankings
No public comparison
No surveillance feel
No real student names
No classroom rosters
No raw backend errors
No medical emergency styling
No angry mascot
No crying child
No accessibility penalty
No parent dashboard in initial build
No teacher dashboard in initial build
Initial build is /skills only
Preserve current game state
Save is fail-soft
```

---

## 22. Codex Build Notes

Codex should build:

```text
Healthy Play provider for /skills
child-facing reminders
break prompts
Calm Mode
XP efficiency logic
summary/settings states
save/sync-later
Return to Skills Page route behavior
Try Something Else route placeholder
accessibility presentation variants
```

Codex should not build:

```text
parent dashboard
teacher dashboard
adult controls
classroom roster
adult reports
full site module landing page
platform-wide Reading/Math/Coding integration
leaderboard
currency/reward economy
```

---

## 23. Implementation Goal

The initial Healthy Play build should allow a student to:

```text
play a /skills game
have active time tracked
have idle time ignored
receive gentle reminders
choose Keep Playing
choose Take a Break
choose Remind Me Later
take a break without losing game state
Resume the exact game state
turn on Calm Mode
see simple healthy rhythm summaries
understand XP efficiency calmly
keep progress protected
save or sync later safely
Try Something Else via future module landing route
Return to Skills Page via /skills
```

The student should understand:

```text
I can keep playing.
I can take a break.
I can come back safely.
My progress is protected.
This is guidance, not punishment.
```

```
```
