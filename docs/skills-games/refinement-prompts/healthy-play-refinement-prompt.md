# Healthy Play System — Refinement Prompt

Target file: `/docs/skills-games/refinement-prompts/healthy-play-refinement-prompt.md`  
Asset root: `/assets/skills/shared/healthy-play/`  
Initial implementation scope: `/skills` games only  
Future-aligned scope: parent/teacher dashboards, account settings, broader platform modules, and Site Module Landing Page


---

## 1. Purpose

You are working inside an existing K–5 educational web application.

Build the initial `/skills`-scoped version of the **Healthy Play System**.

Healthy Play is a shared wellness and session-management layer for Skills games. It is not a standalone game. It should run quietly behind `/skills` games, track active engagement, exclude idle time, gently suggest breaks, support Calm Mode, adjust XP efficiency during long sessions, preserve progress, and provide safe navigation options.

The system should feel:

- calm
- supportive
- child-safe
- low-stimulation
- private
- non-punitive
- easy to dismiss
- easy to resume
- trustworthy for parents and teachers

Healthy Play should create **healthy friction**, not hard punishment.

---

## 2. Updated Folder Convention

Use this shared Skills asset path:

```text
/assets/skills/shared/healthy-play/
```

The Healthy Play asset set is located under:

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
/assets/skills/shared/healthy-play/reference/README.md
```

This folder sits beside other shared Skills systems:

```text
/assets/skills/shared/accessibility-assist-controls
/assets/skills/shared/healthy-play
/assets/skills/shared/keyboard-coach
/assets/skills/shared/shared-game-shell
/assets/skills/shared/supabase-progress-layer
/assets/skills/shared/xp-round-summary-system
```

---

## 3. Important Scope Correction

The original Healthy Play prompt described a platform-wide system across Reading, Math, Coding, Gaming, Typing, Mouse Skills, and future modules.

For this build, implement only:

```text
/skills
/skills games
Skills games hub / Skills Page integration
child-facing Healthy Play prompts
```

Do **not** build platform-wide Reading/Math/Coding integration yet.

Do **not** build parent/teacher dashboards yet.

Do **not** build the Site Module Landing Page yet.

Design and code should remain future-ready, but the working implementation must stay scoped to `/skills`.

---

## 4. Initial Build Must Include

Build the child-facing Healthy Play layer for `/skills` games:

```text
HealthyPlayProvider
active session tracking
idle detection
activity event tracking from Skills games
soft reminder evaluator
wellness reminder toasts
hydration / eye-rest / stretch reminder variants
break suggestion panel
break started / break in progress / break complete states
Remind Me Later / snooze behavior
Calm Mode / reduced stimulation
XP efficiency balancing
anti-grinding cooldown suggestion
simple child-facing Healthy Play settings
summary/settings states
progress protected state
save success state
sync-later state
Return to Skills Page behavior
Try Something Else route placeholder
accessibility presentation variants
```

---

## 5. Initial Build Must Not Include

Do not build:

```text
parent dashboard
teacher dashboard
adult settings route
classroom roster
student ranking
public leaderboard
production analytics dashboard
full Site Module Landing Page
platform-wide Reading integration
platform-wide Math integration
platform-wide Coding integration
adult Healthy Play controls in the child game
currency/reward economy
coins/gems/cash/store/loot mechanics
```

Parent/teacher controls are documented visually and architecturally for future integration only.

---

## 6. Existing Design References

Use these assets as implementation reference:

### Primary reference docs

```text
/assets/skills/shared/healthy-play/asset-manifest.md
/assets/skills/shared/healthy-play/animation-notes.md
/assets/skills/shared/healthy-play/sound-notes.md
/assets/skills/shared/healthy-play/reference/README.md
```

### Visual reference assets

```text
/assets/skills/shared/healthy-play/background.png
/assets/skills/shared/healthy-play/ui-state-sheet.png
/assets/skills/shared/healthy-play/ui-state-sheet-summary-settings.png
/assets/skills/shared/healthy-play/interaction-state-diagram.png
/assets/skills/shared/healthy-play/interaction-state-diagram-xp-balance.png
```

### Future-only adult references

```text
/assets/skills/shared/healthy-play/sprite-sheet-parent-teacher-controls.png
/assets/skills/shared/healthy-play/ui-state-sheet-parent-teacher-controls.png
/assets/skills/shared/healthy-play/interaction-state-diagram-parent-settings.png
```

Do not treat future-only adult references as initial build requirements.

---

## 7. Approved Student-Facing Button Text

Use these labels exactly:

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

Do not show `Go to Dashboard` as a primary child-facing action in the initial build unless a production dashboard route already exists.

---

## 8. Navigation Rules

Implement these route behaviors:

```ts
export const HEALTHY_PLAY_ROUTE_TARGETS = {
  trySomethingElse: "SITE_MODULE_LANDING_PAGE", // future route placeholder
  returnToSkillsPage: "/skills",
  goToDashboard: null, // future only
} as const;
```

### Try Something Else

`Try Something Else` should:

```text
preserve current game state
attempt fail-soft save/sync
route to a future Site Module Landing Page placeholder
```

The future Site Module Landing Page will eventually let the student choose:

```text
Math
Reading
Coding
Skills
```

Do not build that landing page in this implementation unless it already exists.

### Return to Skills Page

`Return to Skills Page` should:

```text
preserve current game state
attempt fail-soft save/sync
route to /skills or the current Skills games hub
```

### Resume

`Resume` should:

```text
close the Healthy Play overlay
return to the exact prior game state
resume active session tracking
```

### Keep Playing

`Keep Playing` should:

```text
dismiss the current prompt
continue the current game
continue active session tracking
```

---

## 9. Core Runtime Flow

Implement this flow:

```text
Student opens /skills game
→ Skills route mounts
→ HealthyPlayProvider initializes
→ load local/default Healthy Play preferences
→ load current session state
→ load child-facing accessibility settings
→ attach activity listeners
→ start idle detector
→ start active-session clock
→ expose Healthy Play controls to Skills game
→ Skills game emits activity
→ Healthy Play tracks active engagement
→ idle time is excluded
→ reminder thresholds are evaluated
→ Healthy Play prompt appears when needed
→ student chooses an action
→ current game state is preserved
→ save/sync runs fail-soft
→ student resumes, returns to Skills, or routes to future Site Module Landing Page placeholder
```

Healthy Play should feel invisible most of the time.

---

## 10. Activity Tracking Requirements

Only count active engagement time.

Count:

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

Do not count:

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

Example activity call:

```ts
healthyPlay.trackActivity({
  module: "skills",
  gameKey: "discovery_trails",
  activityType: "typing",
});
```

---

## 11. Reminder Timing Defaults

Use simple Skills-only defaults:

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
} as const;
```

These values should be centralized so they can be tuned later.

---

## 12. Reminder Types

Support these reminder types:

```ts
export type HealthyPlayReminderType =
  | "stretch"
  | "hydration"
  | "eye_rest"
  | "breathing"
  | "hands"
  | "posture"
  | "calm_focus"
  | "xp_efficiency"
  | "cooldown";
```

Reminder variants share the same logic. Only prompt copy, icon, and visual treatment change.

Approved sample copy:

```text
Great work! Want a quick stretch?
Nice focus! Want some water?
Rest your eyes for a moment?
XP slows during long sessions. Breaks help your learning.
You’ve played a few games. Want to try something different?
```

Tone must remain encouraging, supportive, and non-punitive.

Avoid:

```text
You played too long.
You need to stop.
You are losing XP.
You failed to take a break.
Your score is lower because you ignored reminders.
```

---

## 13. Break Flow

Break flow:

```text
student selects Take a Break
→ breakStatus = started
→ pause or soften current Skills game
→ preserve exact game state
→ show calm break card
→ optional break activity appears
→ breakStatus = in_progress
→ student can Resume, Try Something Else, or Return to Skills Page
```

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

When student resumes:

```text
exit break state
return to exact prior game state
resume active-time tracking
```

Do not use:

```text
hard lockout
forced timer
red countdown
punishment message
lost progress
```

---

## 14. Calm Mode

Calm Mode can be suggested after longer sessions or enabled through simple child-facing settings.

Calm Mode may:

```text
soften colors
reduce sparkles
reduce animation intensity
lower audio intensity
enable quieter visuals
support sensory-friendly display
```

Calm Mode should not:

```text
reset XP slowdown automatically
change XP fairness
remove earned XP
act as punishment
lock out the student
```

Approved copy:

```text
Want a calmer screen?
```

Approved button:

```text
Yes, Make It Calm
```

---

## 15. XP Efficiency Logic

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

```ts
const finalXPAward = baseXP * xpEfficiencyMultiplier;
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

## 16. Save / Sync Behavior

Use fail-soft persistence.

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

Student-facing copy:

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

## 17. Simple Child-Facing Settings

Initial build may include simple child-facing settings only:

```text
Reminder Sound
Calm Mode
Reduced Motion
High Contrast
Larger Text
Quiet Breaks
```

Buttons:

```text
Save Settings
Done
```

Do not expose adult controls here.

Do not include:

```text
daily active learning limit
session length control
parent override
teacher override
classroom settings
student roster
dashboard analytics
```

---

## 18. Accessibility Requirements

Support:

```text
Reduced Motion
High Contrast
Sound Off
Narration / Read Aloud where available
Larger Text
Slower Pacing where available
Extra Hints where available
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

Reduced Motion:

```text
disable looping pulses
disable sweeping rings
disable animated sparkles
use static outlines and short fades
```

High Contrast:

```text
use stronger outlines
do not rely on color alone
support clear focus rings
```

Sound Off:

```text
mute all Healthy Play sounds
visual cues remain available
```

Quiet Breaks:

```text
lower visual and audio intensity
avoid loops
prefer visual-only cues
```

---

## 19. Sound Requirements

Sound is optional and should be easy to mute.

Allowed sounds:

```text
soft chime
gentle ambient cue
calming tone
soft wind-down sound
water droplet
leaf rustle
quiet confirmation tone
```

Avoid:

```text
alarms
sirens
buzzers
error beeps
harsh notification pings
casino sounds
coin sounds
cash register sounds
jackpot sounds
leaderboard fanfare
medical emergency tones
surveillance scan sounds
```

If sound assets are not ready, create sound hooks only.

Recommended sound folder:

```text
/assets/skills/shared/healthy-play/sounds/
```

---

## 20. Animation Requirements

Animations should be calm and short.

Use:

```text
soft fade
gentle slide
slow scale-in
light breathing pulse
subtle glow
small leaf drift
quiet cloud movement
gentle ring expansion
smooth dim/undim
```

Avoid:

```text
fast flashing
screen shake
jitter
aggressive pop
oversized confetti
rapid sparkles
red pulse
countdown shake
warning vibration
slot-machine spin
coin burst
trophy fanfare
```

Reduced Motion must disable loops and sweeping motion.

---

## 21. Recommended Initial Component Architecture

Create or align to:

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

Use existing project patterns and folder conventions where they differ.

Recommended helper files:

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

Future-only components:

```text
/components/healthy-play/ParentControlsPanel.tsx
/components/healthy-play/TeacherControlsPanel.tsx
/components/healthy-play/AdultOverridePanel.tsx
/components/healthy-play/HealthyPlayAdultSummary.tsx
```

Do not build future-only components into the initial `/skills` implementation unless supporting routes already exist.

---

## 22. Recommended Types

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

```ts
export type HealthyPlaySessionStatus =
  | "idle"
  | "active"
  | "paused"
  | "in_break"
  | "summary"
  | "exited";
```

```ts
export type HealthyPlayReminderStatus =
  | "idle"
  | "queued"
  | "visible"
  | "dismissed"
  | "snoozed"
  | "accepted_break";
```

```ts
export type HealthyPlayBreakStatus =
  | "none"
  | "suggested"
  | "started"
  | "in_progress"
  | "complete"
  | "resumed";
```

```ts
export type HealthyPlayCalmModeStatus =
  | "off"
  | "suggested"
  | "active";
```

```ts
export type HealthyPlaySaveStatus =
  | "idle"
  | "saving"
  | "saved"
  | "sync_later"
  | "retrying"
  | "failed_soft";
```

```ts
export type HealthyPlayXPEfficiencyStatus =
  | "normal"
  | "gentle_slowdown"
  | "long_session_slowdown"
  | "extended_session"
  | "restored_after_break";
```

---

## 23. Supabase / Persistence Guidance

Use existing logged-in user profile and existing helper functions where possible.

Possible helpers:

```text
getUserSessionPreferences(userId)
saveUserSessionPreferences(userId, settings)
getUserSessionStats(userId)
saveUserSessionStats(userId, sessionData)
```

Persist only what is needed for Healthy Play:

```text
screen time preferences
accessibility settings
reminder settings
wellness configuration
session summaries
healthy streaks if already supported
```

Suggested saved settings:

```text
session_limit_minutes
break_interval_minutes
reduced_stimulation_mode
reminder_frequency
xp_efficiency_enabled
bedtime_mode_enabled // future only unless already supported
accessibility_override
low_motion_mode
```

Suggested saved stats:

```text
total_active_minutes
average_session_length
breaks_taken
balanced_learning_days
healthy_streak_count
module_usage_distribution
```

Use safe upsert patterns.

If save fails:

```text
continue locally
retry quietly
do not interrupt learning
show sync-later state if needed
```

---

## 24. Testing Checklist

Verify:

```text
HealthyPlayProvider initializes only where intended.
Active time tracking works.
Idle time is excluded correctly.
Idle timeout defaults to 90 seconds or configured value.
Skills games can report activity events.
Soft reminders appear gently.
Reminders are dismissible.
Take a Break opens break state.
Resume returns to exact game state.
Remind Me Later snoozes reminder.
Try Something Else preserves state and routes to future placeholder.
Return to Skills Page preserves state and routes to /skills.
Calm Mode lowers stimulation without changing progress logic.
XP efficiency scaling works.
Already-earned XP is never removed.
XP slowdown applies only to future XP awards.
Breaks can restore healthy rhythm.
Save success works.
Sync-later state works without blocking learning.
Reduced Motion disables loops and sweeping animation.
High Contrast does not rely on color alone.
Sound Off mutes Healthy Play sounds.
Quiet Breaks lowers stimulation.
Simple child-facing settings save or sync later.
No parent dashboard is created.
No teacher dashboard is created.
No adult controls appear in child-facing Skills games.
No coins/gems/cash/store/leaderboard/reward economy appears.
No harsh lockouts occur.
No shame messaging appears.
No red alarm styling appears.
Tone remains positive and supportive.
```

---

## 25. Final Deliverable

Deliver an initial `/skills` Healthy Play system that:

```text
runs quietly behind Skills games
tracks active learning time
ignores idle time
provides gentle wellness reminders
offers optional breaks
preserves current game state
supports Calm Mode
supports XP efficiency balancing
supports simple child-facing settings
supports fail-soft save/sync
supports private summary states
routes Return to Skills Page to /skills
stubs Try Something Else as future Site Module Landing Page
avoids parent/teacher dashboards in the first build
```

The final experience should help a young learner feel:

```text
I can keep playing.
I can take a break.
I can come back safely.
My progress is protected.
This is guidance, not punishment.
```

---

## 26. Hard Guardrails

Do not include:

```text
harsh lockouts
guilt messaging
shame feedback
red alarm styling
medical emergency styling
surveillance-style analytics
public leaderboards
student rankings
classroom rosters
real student names
coins
gems
cash
wallets
stores
shops
loot
jackpot effects
casino sounds
coin sounds
reward-farming loops
lost earned XP
accessibility penalties
parent dashboard in initial build
teacher dashboard in initial build
platform-wide modules in initial build
```

Prioritize:

```text
healthy educational habits
calm supportive UX
child-safe design
maintainability
accessibility
reusable architecture
future-ready boundaries
```
