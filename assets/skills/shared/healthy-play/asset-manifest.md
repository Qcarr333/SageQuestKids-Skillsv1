
This manifest reflects the current decision that **Healthy Play’s initial build is scoped to `/skills` games only**, while parent/teacher controls and broader platform integrations remain **future-aligned reference items**. The most recent interaction diagrams establish the completed core system flow, XP-balance flow, and future parent/teacher settings flow.   

````markdown
# Healthy Play System — Asset Manifest

System name: Healthy Play System  
Asset root: `/assets/skills/shared/healthy-play/`  
Initial implementation scope: `/skills` games only  
Future scope: parent dashboard, teacher dashboard, account settings, platform-wide module support  
Primary purpose: child-facing healthy play guidance, break prompts, Calm Mode, XP efficiency, save/sync safety, and simple Skills navigation

---

## 1. System Summary

Healthy Play System is a shared wellness layer for Sage Quest Kids Skills games.

For the initial build, Healthy Play supports:

- active learning time tracking
- idle time exclusion
- soft wellness reminders
- hydration reminders
- eye-rest reminders
- stretch / movement / hand break prompts
- Calm Mode / reduced stimulation
- XP efficiency balancing
- anti-grinding guidance
- break restoration logic
- progress-protected summaries
- fail-soft save/sync states
- simple child-facing Healthy Play settings
- navigation back to Skills
- future module-switching route placeholder

Healthy Play should feel:

- calm
- supportive
- child-safe
- low-stimulation
- private
- optional where possible
- non-punitive
- parent/teacher trustworthy
- implementation-ready

Healthy Play should not feel like:

- punishment
- lockout
- surveillance
- shame feedback
- alarm system
- leaderboard system
- casino/reward economy
- parent dashboard inside the child game

---

## 2. Initial Build Scope

Initial build is limited to:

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

Initial build should not include:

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

The following are documented and visually designed for future integration only:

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

Codex should not build these future routes in the initial `/skills` Healthy Play build unless the routes already exist.

---

## 4. Canonical Asset Directory

```text
/assets/skills/shared/healthy-play/
```

Recommended full asset set:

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

# 5. Visual Asset Inventory

## 5.1 Background

### `background.png`

```text
/assets/skills/shared/healthy-play/background.png
```

Purpose:

Shared wellness background for child-facing Healthy Play overlays and summary/settings states inside `/skills` games.

Used behind:

* soft reminder prompts
* hydration reminders
* eye-rest reminders
* stretch reminders
* break started state
* break in progress state
* break complete state
* Calm Mode suggestion
* Calm Mode active state
* XP efficiency message
* progress protected state
* save success state
* sync-later state
* summary/settings states

Visual direction:

* calm learning wellness space
* low-stimulation
* warm modern educational environment
* cozy desk
* blank tablet/laptop
* water bottle
* small plants
* stretch mat/cushion
* daylight window
* soft sky/cloud view
* breathing / hydration / eye-rest motifs
* safe UI zones for overlay cards

Do not use:

* harsh alerts
* red warning visuals
* leaderboard imagery
* casino/reward styling
* surveillance imagery
* crying child
* angry mascot
* parent dashboard UI

---

# 6. Sprite Sheet Inventory

## 6.1 Wellness Icons

### `sprite-sheet-wellness-icons.png`

```text
/assets/skills/shared/healthy-play/sprite-sheet-wellness-icons.png
```

Purpose:

Core shared icon library for the Healthy Play System.

Covers:

* wellness icons
* active time icons
* idle time icons
* reminder icons
* Calm Mode icons
* break icons
* Skills balance icons
* XP efficiency icons
* save/sync icons
* accessibility icons
* future settings reference icons

Primary groups:

```text
core wellness
session time
Calm Mode / reduced stimulation
reminder states
Skills-module balance
XP efficiency / healthy progress
activity summary
save / sync
future settings references
accessibility
guardrail references
```

Used by:

* `ui-state-sheet.png`
* `ui-state-sheet-summary-settings.png`
* `interaction-state-diagram.png`
* `interaction-state-diagram-xp-balance.png`
* `interaction-state-diagram-parent-settings.png`

Implementation notes:

* Icons should be extracted individually as needed.
* Icons should remain label-free in the image file.
* Any visible app text should be rendered in code, not baked into the sprite.

---

## 6.2 Break Activities

### `sprite-sheet-break-activities.png`

```text
/assets/skills/shared/healthy-play/sprite-sheet-break-activities.png
```

Purpose:

Illustrations for child-friendly break options.

Covers:

* stretch break
* eye rest
* hydration
* breathing
* movement
* hand/finger rest
* posture reset
* calm mode / low stimulation
* break started
* break in progress
* break complete
* return to learning
* accessibility-friendly breaks

Primary activity groups:

```text
stretch
stand up
shoulder roll
neck stretch
seated stretch
look away
blink
eyes closed rest
drink water
refill bottle
deep breath
breathing circle
short walk
wiggle break
finger stretch
wrist roll
typing hand rest
mouse hand rest
sit tall
screen distance
quiet break
reduced motion break
sensory-friendly break
```

Used by:

* break prompt overlays
* break in progress state
* quiet break setting
* summary recap
* reminder prompt visuals

Implementation notes:

* Use activity sprites as supportive illustrations.
* Breaks should never feel like exercise pressure or punishment.
* No urgent timer visuals.

---

## 6.3 Reminder Prompts

### `sprite-sheet-reminder-prompts.png`

```text
/assets/skills/shared/healthy-play/sprite-sheet-reminder-prompts.png
```

Purpose:

Reusable UI prompt components for Healthy Play reminders.

Covers:

* soft toast prompts
* hydration toast
* eye-rest toast
* side-panel prompt
* center-card break prompt
* Calm Mode prompt
* cooldown prompt
* XP efficiency prompt
* activity summary prompt
* save/sync prompt
* accessibility prompt
* future settings reference prompts

Primary UI groups:

```text
soft reminder toast
hydration reminder
eye-rest reminder
side-panel prompt
center pause card
break choice prompt
Calm Mode prompt
soft cooldown prompt
XP efficiency prompt
activity summary prompt
save/sync prompt
accessibility prompt
future parent/teacher reference prompt
guardrail reference row
```

Approved child-facing buttons supported:

```text
Keep Playing
Take a Break
Remind Me Later
Resume
Try Something Else
Return to Skills Page
Yes, Make It Calm
Save Settings
Done
```

Implementation notes:

* Image assets should use blank button shells.
* Actual button text should be rendered in code.
* Do not expose `Go to Dashboard` as a primary child-facing button.

---

## 6.4 Parent / Teacher Controls

### `sprite-sheet-parent-teacher-controls.png`

```text
/assets/skills/shared/healthy-play/sprite-sheet-parent-teacher-controls.png
```

Purpose:

Future-aligned visual reference for adult Healthy Play controls.

This sprite sheet is **not part of the initial `/skills` child-facing build**.

Covers future components for:

* daily active learning guidance
* session length controls
* break interval controls
* reminder frequency controls
* Calm Mode defaults
* Quiet Mode schedule
* Skills balance preferences
* XP efficiency settings
* accessibility exceptions
* parent/teacher role cards
* adult override
* save/sync states
* summary/report references

Future-only use cases:

```text
parent dashboard
teacher dashboard
account settings
Healthy Play settings
adult controls
adult override
future summary reports
```

Implementation notes:

* Do not build these controls in the first `/skills` Healthy Play build.
* Keep this asset for future design and Codex integration planning.
* Do not place adult controls inside child-facing Skills game screens.

---

## 6.5 Feedback Effects

### `sprite-sheet-feedback-effects.png`

```text
/assets/skills/shared/healthy-play/sprite-sheet-feedback-effects.png
```

Purpose:

Soft visual effects for Healthy Play states.

Covers:

* reminder glow
* break prompt glow
* break complete effect
* Calm Mode transition
* reduced stimulation effect
* cooldown cue
* return-to-learning effect
* XP efficiency effect
* activity summary effect
* save/sync effect
* accessibility effect
* button state effect
* low-stimulation variants
* future settings reference effects

Primary effect groups:

```text
soft reminder effects
break prompt effects
Calm Mode effects
soft cooldown effects
return-to-learning effects
XP efficiency effects
activity summary effects
save/sync effects
accessibility effects
button/action feedback effects
low-stimulation variants
future parent/teacher reference effects
guardrail effects
```

Implementation notes:

* Use effects sparingly.
* Avoid high-energy reward bursts.
* Avoid confetti overload.
* Avoid red alarm pulses.
* Reduced Motion should replace animation with static rings or fades.

---

# 7. UI State Sheet Inventory

## 7.1 Primary Student-Facing UI States

### `ui-state-sheet.png`

```text
/assets/skills/shared/healthy-play/ui-state-sheet.png
```

Purpose:

Primary student-facing UI state reference for `/skills` Healthy Play.

Covers:

* idle / not triggered
* soft reminder toast
* hydration reminder
* eye-rest reminder
* gentle break panel
* break started
* break in progress
* break complete
* Calm Mode suggestion
* Calm Mode active
* soft cooldown / variety suggestion
* XP efficiency message
* activity summary prompt
* save success
* sync later
* Return to Skills Page confirmation
* Try Something Else confirmation
* Reduced Motion variant
* High Contrast variant
* sensory-friendly / quiet break variant
* guardrails
* button behavior

Important behavior:

```text
Keep Playing → close prompt and continue game
Take a Break → open break state
Remind Me Later → snooze reminder
Resume → return to exact game state
Try Something Else → future Site Module Landing Page
Return to Skills Page → /skills or Skills games hub
Yes, Make It Calm → enable Calm Mode
```

---

## 7.2 Future Parent / Teacher Controls UI States

### `ui-state-sheet-parent-teacher-controls.png`

```text
/assets/skills/shared/healthy-play/ui-state-sheet-parent-teacher-controls.png
```

Purpose:

Future-aligned adult settings UI reference.

This sheet is **not part of the initial child-facing `/skills` build**.

Covers:

* future settings entry point
* parent view placeholder
* teacher view placeholder
* daily active learning
* session length
* break intervals
* reminder style
* Calm Mode settings
* Quiet Mode
* Skills balance
* Try Something Else route reference
* Return to Skills Page setting
* XP efficiency settings
* accessibility exceptions
* individual exception
* adult override
* settings saved
* sync later
* Healthy Play summary
* privacy + trust
* future integration
* guardrails
* control behavior

Implementation notes:

* Do not build dashboards now.
* Use this for future component planning.
* Adult settings guide behavior later; they do not belong inside the child-facing Skills game.

---

## 7.3 Summary + Settings UI States

### `ui-state-sheet-summary-settings.png`

```text
/assets/skills/shared/healthy-play/ui-state-sheet-summary-settings.png
```

Purpose:

Child-facing summary and simple settings state reference.

Covers:

* session summary entry
* active learning summary
* breaks taken summary
* skills practiced summary
* healthy rhythm summary
* XP efficiency summary
* progress protected
* save success summary
* sync later summary
* simple Healthy Play settings
* Calm Mode status
* Reduced Motion summary
* High Contrast summary
* Quiet Break settings
* reminder preferences recap
* snooze / remind later
* Try Something Else summary
* Return to Skills Page summary
* Healthy Day Complete
* future adult summary reference
* privacy + trust
* settings behavior
* guardrails

Important distinction:

This sheet may include a small future adult summary reference, but it is **not** a parent dashboard or teacher dashboard.

---

# 8. Interaction Diagram Inventory

## 8.1 Primary Interaction State Diagram

### `interaction-state-diagram.png`

```text
/assets/skills/shared/healthy-play/interaction-state-diagram.png
```

Purpose:

Core `/skills` Healthy Play provider and session flow.

Covers:

* Skills game entry
* HealthyPlayProvider initialization
* activity tracking
* idle detection
* reminder threshold evaluation
* soft reminder flow
* hydration / eye-rest / stretch variants
* gentle break panel
* break started / break in progress
* break complete / resume ready
* Calm Mode suggestion
* soft cooldown / variety suggestion
* XP efficiency status
* simple settings
* save/sync
* navigation
* summary / recap
* accessibility / presentation branch
* state data
* button behavior
* guardrails
* footer callouts

Key behavior:

```text
Healthy Play runs quietly until needed.
Active time counts.
Idle time pauses.
Reminders are gentle and optional.
Breaks preserve game state.
Calm Mode changes presentation, not progress.
Save is fail-soft.
Try Something Else routes to future Site Module Landing Page.
Return to Skills Page routes to /skills or Skills games hub.
```

---

## 8.2 XP Balance Interaction State Diagram

### `interaction-state-diagram-xp-balance.png`

```text
/assets/skills/shared/healthy-play/interaction-state-diagram-xp-balance.png
```

Purpose:

Detailed XP efficiency and healthy rhythm logic.

Covers:

* XP event source
* Skills game activity
* active time qualification
* XP tier evaluation
* XP modifier application
* student-facing XP message
* break restoration
* anti-grinding / consistency flow
* Calm Mode relationship to XP
* accessibility relationship to XP
* XP summary / recap
* save/sync XP state
* navigation from XP message
* XP balance state data
* default XP efficiency tiers
* button behavior
* guardrails
* footer callouts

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

Important XP rules:

```text
XP is learning progress, not currency.
Already-earned XP is never removed.
XP efficiency modifies future awards only.
Idle time is excluded.
Breaks restore healthy rhythm.
Accessibility support stays fair.
Calm Mode changes presentation, not XP logic.
```

---

## 8.3 Future Parent / Teacher Settings Interaction Diagram

### `interaction-state-diagram-parent-settings.png`

```text
/assets/skills/shared/healthy-play/interaction-state-diagram-parent-settings.png
```

Purpose:

Future-aligned adult settings logic and provider consumption.

This diagram is **not part of the initial `/skills` child-facing build**.

Covers:

* future settings entry / route access
* role + permission check
* load existing preferences
* daily active learning settings
* session length settings
* break interval settings
* reminder style settings
* Calm Mode + reduced stimulation settings
* Quiet Mode / schedule
* Skills balance preferences
* XP efficiency settings
* accessibility exceptions
* individual exception
* adult override
* save/sync settings
* provider consumption
* privacy + trust
* future integration boundary
* parent/teacher settings state data
* future settings behavior
* guardrails
* footer callouts

Future routes:

```text
/parent/settings/healthy-play
/teacher/settings/healthy-play
/account/settings/healthy-play
```

Important build note:

```text
These routes are future scope. Codex should not build them in the first /skills Healthy Play build unless they already exist.
```

---

# 9. Approved Button Text

Use these button labels exactly for child-facing Healthy Play states:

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

Do not expose `Go to Dashboard` as a primary child-facing action in the initial build.

---

# 10. Approved Navigation Behavior

```ts
export const HEALTHY_PLAY_ROUTE_TARGETS = {
  trySomethingElse: "SITE_MODULE_LANDING_PAGE", // future route
  returnToSkillsPage: "/skills",
  goToDashboard: null, // future only
} as const;
```

## Try Something Else

Purpose:

Routes to the future Site Module Landing Page where the student can choose:

```text
Math
Reading
Coding
Skills
```

Current build note:

```text
The Site Module Landing Page will be designed and built after the Healthy Play System design is completed.
```

## Return to Skills Page

Purpose:

Routes back to:

```text
/skills
```

or the existing Skills games hub.

## Go to Dashboard

Purpose:

Future-aligned only.

Initial build:

```text
Do not show or wire this as a primary child-facing button unless a production dashboard route already exists.
```

---

# 11. Recommended Component Architecture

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

Initial build note:

```text
Future components may be stubbed in documentation only.
Do not build parent/teacher dashboards in the first /skills implementation.
```

---

# 12. Recommended Library / Helper Files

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

# 13. Recommended Types

## 13.1 HealthyPlaySessionState

```ts
export type HealthyPlaySessionState = {
  sessionId: string;
  currentModule: "skills";
  currentGameKey?: string;

  activeTimeSeconds: number;
  idleTimeSeconds: number;
  dailyActiveSeconds: number;
  currentGameActiveSeconds: number;
  lastActiveAt?: string;

  sessionStatus:
    | "idle"
    | "active"
    | "paused"
    | "in_break"
    | "summary"
    | "exited";

  reminderStatus:
    | "idle"
    | "queued"
    | "visible"
    | "dismissed"
    | "snoozed"
    | "accepted_break";

  reminderType?:
    | "stretch"
    | "hydration"
    | "eye_rest"
    | "breathing"
    | "hands"
    | "posture"
    | "calm_focus"
    | "xp_efficiency"
    | "cooldown";

  reminderLevel?: "soft" | "break_suggestion" | "cooldown";
  reminderSnoozedUntil?: string;

  breakStatus:
    | "none"
    | "suggested"
    | "started"
    | "in_progress"
    | "complete"
    | "resumed";

  breakCount: number;
  lastBreakAt?: string;

  calmModeStatus: "off" | "suggested" | "active";
  xpEfficiencyStatus: "normal" | "slowed" | "restored";

  saveStatus:
    | "idle"
    | "saving"
    | "saved"
    | "sync_later"
    | "retrying"
    | "failed_soft";

  syncQueueStatus: "empty" | "queued" | "retrying" | "synced";
};
```

---

## 13.2 HealthyPlayXPState

```ts
export type HealthyPlayXPState = {
  baseXP: number;
  finalXPAward: number;
  xpEfficiencyMultiplier: number;

  xpEfficiencyStatus:
    | "normal"
    | "gentle_slowdown"
    | "long_session_slowdown"
    | "extended_session"
    | "restored_after_break";

  xpTier:
    | "healthy_rhythm"
    | "gentle_slowdown"
    | "long_session_slowdown"
    | "extended_session"
    | "restored_after_break";

  activeTimeSeconds: number;
  dailyActiveSeconds: number;
  currentGameActiveSeconds: number;
  idleTimeSeconds: number;

  lastBreakAt?: string;
  breakCount: number;
  breakRestoredRhythm: boolean;

  repeatedReminderCount: number;
  cooldownSuggestionShown: boolean;

  calmModeStatus: "off" | "suggested" | "active";
  accessibilityFlags: string[];

  saveStatus:
    | "idle"
    | "saving"
    | "saved"
    | "sync_later"
    | "retrying"
    | "failed_soft";

  syncQueueStatus: "empty" | "queued" | "retrying" | "synced";
};
```

---

## 13.3 HealthyPlayPreferences Future Type

```ts
export type HealthyPlayPreferences = {
  preferenceId: string;
  scope:
    | "account"
    | "parent_child"
    | "teacher_group"
    | "learner"
    | "skills_module"
    | "specific_skill_game";

  ownerRole:
    | "parent"
    | "teacher"
    | "account_owner"
    | "system_default";

  appliesTo?: string;

  dailyActiveGuidance?: number;
  sessionLengthMinutes?: number;
  softReminderMinutes?: number;
  breakSuggestionMinutes?: number;
  cooldownMinutes?: number;

  reminderStyle?: "soft_toast" | "side_panel" | "break_card";
  reminderFrequency?: "low" | "moderate" | "frequent";
  snoozeMinutes?: number;

  breakIntervals?: {
    stretch?: number;
    hydration?: number;
    eyeRest?: number;
    movement?: number;
    hands?: number;
    posture?: number;
  };

  calmModeDefault?: "off" | "suggested" | "on";
  quietModeSchedule?: {
    enabled: boolean;
    start?: string;
    end?: string;
  };

  reducedMotionDefault?: boolean;
  soundPreference?: "on" | "off" | "quiet";
  largerTextDefault?: boolean;
  highContrastDefault?: boolean;

  xpEfficiencyEnabled?: boolean;
  xpEfficiencyTiers?: {
    normalMaxMinutes: number;
    gentleSlowdownMaxMinutes: number;
    longSessionMaxMinutes: number;
    extendedSessionMultiplier: number;
  };

  breakRestoresRhythm?: boolean;
  accessibilityExceptions?: string[];

  adultOverrideStatus?: "none" | "active" | "expired" | "revoked";

  saveStatus:
    | "idle"
    | "dirty"
    | "saving"
    | "saved"
    | "sync_later"
    | "retrying"
    | "failed_soft";

  syncQueueStatus: "empty" | "queued" | "retrying" | "synced";
  updatedAt?: string;
};
```

Future type note:

```text
HealthyPlayPreferences is documented for future integration. Initial /skills build may use defaults and child-facing simple settings only.
```

---

# 14. Default Timing Values

Initial default guidance:

```ts
export const HEALTHY_PLAY_DEFAULTS = {
  idleTimeoutSeconds: 90,

  softReminderMinutes: 20,
  breakSuggestionMinutes: 30,
  xpEfficiencySlowdownMinutes: 20,
  cooldownSuggestionMinutesMin: 45,
  cooldownSuggestionMinutesMax: 60,

  snoozeMinutesByGradeBand: {
    K_1: 5,
    GRADE_2_3: 7,
    GRADE_4_5: 10,
  },

  xpEfficiency: {
    healthyRhythm: {
      maxActiveMinutes: 20,
      multiplier: 1.0,
    },
    gentleSlowdown: {
      maxActiveMinutes: 40,
      multiplier: 0.85,
    },
    longSessionSlowdown: {
      maxActiveMinutes: 60,
      multiplier: 0.7,
    },
    extendedSession: {
      minActiveMinutes: 60,
      multiplierMin: 0.5,
      multiplierMax: 0.6,
    },
  },
} as const;
```

Default note:

```text
Defaults are tunable. Initial build should use simple Skills-only thresholds.
```

---

# 15. Activity Events

Healthy Play should track active engagement events from Skills games:

```ts
export type HealthyPlayActivityType =
  | "typing"
  | "mouse_movement"
  | "clicking"
  | "tracking"
  | "drag_drop"
  | "puzzle_interaction"
  | "game_navigation"
  | "prompt_answer"
  | "pause"
  | "resume";
```

Example tracking call:

```ts
healthyPlay.trackActivity({
  module: "skills",
  gameKey: "discovery_trails",
  activityType: "typing",
});
```

Counting rule:

```text
Active engagement counts.
Idle time pauses.
Leaving the screen open should not increase active time or increase XP pressure.
```

---

# 16. Save / Sync Behavior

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

Do not show:

```text
raw backend errors
database error strings
red scary alert
lost progress state
panic state
```

Student-facing copy:

```text
Progress saved.
Progress will sync when available.
Your progress is safe.
```

---

# 17. Accessibility Rules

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

# 18. Calm Mode Rules

Calm Mode may:

```text
soften colors
reduce sparkles
reduce animation intensity
lower audio intensity
enable quieter visuals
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

Student-facing approved text:

```text
Want a calmer screen?
Yes, Make It Calm
```

---

# 19. XP Efficiency Rules

XP efficiency exists to discourage long grinding without punishing the student.

Rules:

```text
XP is learning progress, not currency.
XP efficiency modifies future awards only.
Already-earned XP is never removed.
Idle time is excluded.
Breaks restore healthy rhythm.
Accessibility support stays fair.
Calm Mode changes presentation, not XP logic.
Soft cooldown discourages grinding without blocking learning.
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

# 20. Parent / Teacher Controls Future Rules

Parent/teacher controls are future-aligned reference only.

Future controls may configure:

```text
daily active learning guidance
session length
break intervals
reminder style
Calm Mode defaults
Quiet Mode schedule
Skills balance
XP efficiency
accessibility exceptions
adult override
save/sync behavior
privacy/trust settings
```

Initial build should not:

```text
create parent dashboard
create teacher dashboard
create adult settings route
show adult controls inside Skills games
show real student names
show classroom rosters
show rankings or scores
```

---

# 21. Guardrails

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

# 22. Recommended Initial Build Order

```text
1. Add /assets/skills/shared/healthy-play assets
2. Create Healthy Play type definitions
3. Create HealthyPlayProvider
4. Add session tracking
5. Add idle detection
6. Add activity tracking API for Skills games
7. Add soft reminder evaluator
8. Add HealthyPlayToast
9. Add break panel / break state
10. Add Remind Me Later / snooze behavior
11. Add Calm Mode controller
12. Add XP efficiency controller
13. Add SaveSyncStatus behavior
14. Add simple child-facing settings
15. Add summary/settings panel
16. Wire Return to Skills Page
17. Stub Try Something Else route target as future Site Module Landing Page
18. Add Reduced Motion / High Contrast / Quiet Break support
19. Add fail-soft persistence
20. Add guardrail checks
```

---

# 23. Codex Build Notes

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

# 24. Final Implementation Goal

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

The system should feel:

```text
kind
calm
private
supportive
educational
low-stimulation
non-punitive
safe for young learners
credible for parents and teachers
```

```
```
