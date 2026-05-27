
This keeps the initial build scoped to **child-facing `/skills` Healthy Play only**, with future adult/parent/teacher settings documented but not built into the first implementation. The manifest establishes the initial `/skills` scope, approved buttons, navigation behavior, XP rules, save/sync behavior, accessibility expectations, and parent/teacher future-only boundary. 

````markdown
# Healthy Play System — Sound Notes

System name: Healthy Play System  
Asset root: `/assets/skills/shared/healthy-play/`  
Initial implementation scope: `/skills` games only  
Primary file: `/assets/skills/shared/healthy-play/sound-notes.md`

---

## 1. Sound Purpose

Healthy Play sounds should support calm wellness guidance inside `/skills` games.

Sound should help students notice:

- soft reminders
- break prompts
- hydration reminders
- eye-rest reminders
- stretch / movement / hand break prompts
- Calm Mode
- XP efficiency messages
- save success
- sync-later state
- progress protected state
- summary states
- simple settings changes
- navigation choices

Healthy Play sound should feel:

- gentle
- optional
- calm
- friendly
- low-stimulation
- non-punitive
- easy to ignore if needed
- safe for K–5 students

Healthy Play sound should not feel like:

- an alarm
- a warning
- a punishment
- a medical alert
- a parent-control lockout
- a casino/reward sound
- a leaderboard celebration
- a slot-machine effect
- surveillance feedback

---

## 2. Global Sound Principles

Use sounds sparingly.

Healthy Play should never become noisy or overstimulating. Most Healthy Play states can work silently with visual cues only.

Preferred sound style:

```text
soft chime
gentle bell
warm marimba tap
soft woodblock
light air/wind cue
small water droplet
soft leaf rustle
quiet success tone
gentle cloud/sync tone
low-volume ambient swell
````

Avoid:

```text
alarms
sirens
buzzers
error beeps
harsh notification pings
slot-machine sounds
coin sounds
cash register sounds
jackpot sounds
crowd cheering
trophy fanfare
ranking sounds
scary warning tones
medical emergency tones
surveillance scan sounds
```

---

## 3. Volume Guidance

Healthy Play sounds should sit quietly under game audio.

Recommended relative volume:

```ts
export const HEALTHY_PLAY_SOUND_VOLUME = {
  reminder: 0.25,
  breakPrompt: 0.28,
  breakStart: 0.25,
  breakComplete: 0.3,
  calmMode: 0.22,
  xpEfficiency: 0.24,
  saveSuccess: 0.22,
  syncLater: 0.2,
  settingsToggle: 0.18,
  navigation: 0.2,
  errorSoft: 0.18,
} as const;
```

Rules:

```text
Sounds should be quiet by default.
Sounds should never be required for understanding.
Sound Off must fully mute Healthy Play effects.
Quiet Breaks should reduce sound even further.
Calm Mode should lower or remove nonessential sounds.
```

---

## 4. Sound Duration Guidelines

Recommended sound durations:

```ts
export const HEALTHY_PLAY_SOUND_DURATION = {
  softReminderMs: 350,
  hydrationMs: 450,
  eyeRestMs: 400,
  breakPromptMs: 500,
  breakStartMs: 600,
  breakCompleteMs: 700,
  calmModeOnMs: 800,
  xpEfficiencyMs: 500,
  saveSuccessMs: 450,
  syncLaterMs: 500,
  settingsToggleMs: 120,
  navigationMs: 350,
} as const;
```

Avoid long sounds unless they are optional ambient loops.

Most Healthy Play sounds should be under:

```text
800ms
```

Ambient or breathing-loop audio should be optional and easy to mute.

---

# 5. State-Specific Sound Notes

## 5.1 Healthy Play Idle / Not Triggered

Default sound:

```text
none
```

Healthy Play should run quietly in the background.

Do not play:

```text
tracking sounds
timer ticks
background monitoring sounds
ambient surveillance-like audio
```

---

## 5.2 Soft Reminder Toast

Used for:

```text
stretch reminder
hydration reminder
eye-rest reminder
breathing reminder
hands reminder
posture reminder
calm focus reminder
```

Recommended sound:

```text
single soft chime
low-volume bell
gentle marimba tap
```

Timing:

```text
play once when toast appears
do not loop
do not repeat unless reminder reappears later
```

Avoid:

```text
notification ping
alarm bell
error beep
phone alert
school bell
countdown sound
```

---

## 5.3 Hydration Reminder

Recommended sound:

```text
soft water droplet
gentle glass tap
light ripple
```

Tone:

```text
fresh
calm
subtle
non-urgent
```

Avoid:

```text
splash effect
sports whistle
urgent medical cue
loud liquid gulp
```

---

## 5.4 Eye-Rest Reminder

Recommended sound:

```text
soft wind cue
gentle airy chime
quiet exhale tone
```

Tone:

```text
calm
restful
soft
brief
```

Avoid:

```text
eye-strain warning tone
medical beep
red-alert sound
harsh buzz
```

---

## 5.5 Stretch / Movement Reminder

Recommended sound:

```text
soft woodblock
light marimba tap
gentle leaf rustle
```

Tone:

```text
friendly
movement-oriented
not fitness-like
not competitive
```

Avoid:

```text
workout whistle
race start sound
sports buzzer
gym timer
```

---

## 5.6 Hand / Finger Rest Reminder

Recommended sound:

```text
soft tap
quiet click
small hand-bell chime
```

Tone:

```text
tiny
gentle
supportive
```

Avoid:

```text
keyboard error beep
loud click
mechanical warning sound
```

---

## 5.7 Posture Reminder

Recommended sound:

```text
soft rising chime
gentle wood tone
warm notification pad
```

Tone:

```text
supportive
not scolding
not corrective in a harsh way
```

Avoid:

```text
wrong-answer sound
failure tone
buzz
alarm
```

---

## 5.8 Gentle Break Panel

Recommended sound:

```text
soft two-note chime
warm pad swell
gentle leaf rustle
```

Timing:

```text
play when panel appears
do not loop
do not repeat while panel is open
```

Tone:

```text
supportive
optional
calm
```

Avoid:

```text
lockout sound
modal slam
warning tone
denial sound
```

---

## 5.9 Break Started

Recommended sound:

```text
soft inhale cue
calm bell
gentle cushion-like low tone
```

Tone:

```text
settling
safe
slow
```

Avoid:

```text
timeout sound
penalty sound
countdown start
whistle
```

---

## 5.10 Break In Progress

Default sound:

```text
none
```

Optional sound:

```text
very quiet breathing ambience
soft wind loop
gentle room tone
```

Rules for optional ambience:

```text
must be off by default or very low
must stop immediately when Resume is selected
must respect Sound Off
must be removed or reduced in Quiet Breaks
must not distract from the break
```

Loop guidance:

```ts
export const HEALTHY_PLAY_AMBIENCE = {
  breathingLoopVolume: 0.12,
  windLoopVolume: 0.1,
  maxLoopDurationSeconds: 60,
} as const;
```

Avoid:

```text
meditation gong repetition
heartbeat
medical breathing monitor
countdown tick
timer alarm
```

---

## 5.11 Break Complete / Resume Ready

Recommended sound:

```text
soft positive chime
warm two-note rise
gentle sunrise tone
```

Tone:

```text
encouraging
calm
not overly celebratory
```

Avoid:

```text
trophy fanfare
crowd cheer
level-up explosion
coin reward
streak sound
```

---

## 5.12 Calm Mode Suggestion

Recommended sound:

```text
soft moon chime
low airy pad
gentle leaf tone
```

Tone:

```text
calming
optional
non-clinical
```

Avoid:

```text
warning sound
dark mode alarm
sad tone
clinical beep
```

---

## 5.13 Calm Mode Enabled

Recommended sound:

```text
soft descending chime
gentle filter sweep
quiet ambient soften
```

Sound behavior:

```text
lower game audio intensity if supported
reduce sparkle sounds
reduce notification intensity
mute optional loops if Quiet Break is active
```

Rules:

```text
Calm Mode changes presentation, not progress.
Calm Mode should not sound like punishment.
Calm Mode should not sound like failure.
```

---

## 5.14 Soft Cooldown / Variety Suggestion

Recommended sound:

```text
gentle path chime
soft compass tone
small airy transition
```

Tone:

```text
curious
calm
optional
non-urgent
```

Avoid:

```text
forced navigation sound
denial tone
lockout sound
game-over sound
```

---

## 5.15 XP Efficiency Message

Recommended sound:

```text
soft sprout chime
gentle progress tone
quiet learning cue
```

Tone:

```text
educational
calm
neutral-positive
not punitive
```

Avoid:

```text
coin sound
cash sound
jackpot sound
slot-machine sound
loss sound
failure tone
negative buzzer
```

Approved message context:

```text
XP slows during long sessions. Breaks help your learning.
```

Sound should imply:

```text
learning rhythm
balance
support
```

Sound should not imply:

```text
lost points
lost reward
punishment
failure
```

---

## 5.16 XP Slowdown

Recommended sound:

```text
none
```

or:

```text
very soft neutral cue
```

Important:

```text
Do not make XP slowdown sound negative.
Do not play a failure tone.
Do not imply XP was removed.
```

---

## 5.17 Healthy Rhythm Restored

Recommended sound:

```text
soft warm chime
light sprout tone
gentle breathing resolve
```

Tone:

```text
restored
balanced
safe
```

Avoid:

```text
reward jackpot
achievement fanfare
currency sound
```

---

## 5.18 Progress Protected

Recommended sound:

```text
soft shield chime
gentle cloud/check cue
```

Tone:

```text
reassuring
safe
quiet
```

Avoid:

```text
security alarm
lock sound
error prevention sound
```

---

## 5.19 Save Success

Recommended sound:

```text
small cloud-check chime
soft confirmation tap
```

Tone:

```text
quiet
reassuring
minimal
```

Avoid:

```text
big success fanfare
confetti sound
cash register
achievement unlock
```

---

## 5.20 Sync Later

Recommended sound:

```text
soft cloud-clock tone
gentle low chime
```

Tone:

```text
calm
safe
non-error
```

Avoid:

```text
error beep
offline warning buzz
server failure sound
panic sound
```

Student-facing sound should support:

```text
Progress will sync when available.
Your progress is safe.
```

---

## 5.21 Simple Healthy Play Settings

Recommended sounds:

```text
soft toggle click
quiet save chime
gentle done tap
```

Settings actions:

```text
toggle on/off → very soft click
Save Settings → cloud-check chime
Done → soft close tap
```

Avoid:

```text
loud switch sound
error beep
adult dashboard sound
admin console sound
```

---

## 5.22 Accessibility Settings

Sound Off:

```text
all Healthy Play sound effects muted
visual cues remain available
```

Reduced Motion:

```text
sound may remain available unless Sound Off is enabled
avoid sounds that imply motion intensity
```

High Contrast:

```text
sound behavior unchanged
visual states must not rely on sound
```

Quiet Breaks:

```text
lower or mute all nonessential sound
avoid loops
prefer visual-only cues
```

Larger Text:

```text
sound behavior unchanged
```

---

# 6. Button Sound Notes

Approved child-facing buttons:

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

## Keep Playing

Recommended sound:

```text
soft tap
small play cue
```

Behavior:

```text
prompt closes
game continues
```

Avoid:

```text
dismissal buzz
negative tone
```

---

## Take a Break

Recommended sound:

```text
leaf chime
soft cushion tone
gentle inhale cue
```

Behavior:

```text
break state opens
game state preserved
```

Avoid:

```text
timeout tone
lockout sound
penalty sound
```

---

## Remind Me Later

Recommended sound:

```text
soft clock tick
cloud tap
```

Behavior:

```text
reminder snoozed
prompt fades out
```

Avoid:

```text
alarm tick
countdown start
warning beep
```

---

## Resume

Recommended sound:

```text
gentle play cue
warm return chime
```

Behavior:

```text
returns to exact game state
```

Avoid:

```text
level restart sound
game reset sound
```

---

## Try Something Else

Recommended sound:

```text
soft branching-path cue
gentle compass chime
```

Behavior:

```text
save/sync first
route to future Site Module Landing Page
```

Avoid:

```text
teleport whoosh
game-over sound
forced exit sound
```

---

## Return to Skills Page

Recommended sound:

```text
soft home/return chime
gentle page transition tap
```

Behavior:

```text
save/sync first
route to /skills or Skills games hub
```

Avoid:

```text
exit penalty sound
failure tone
```

---

## Yes, Make It Calm

Recommended sound:

```text
soft moon/cloud chime
gentle audio fade-down
```

Behavior:

```text
Calm Mode begins
visual/audio stimulation lowers
```

Avoid:

```text
dark warning tone
sad tone
clinical beep
```

---

## Save Settings

Recommended sound:

```text
soft cloud-check chime
```

Behavior:

```text
settings saved or sync later shown
```

Avoid:

```text
admin confirmation beep
loud success sound
```

---

## Done

Recommended sound:

```text
soft close tap
```

Behavior:

```text
settings panel closes
returns to prior state
```

---

# 7. Sound Accessibility Rules

Healthy Play must support users who cannot or do not want audio.

Rules:

```text
Sound is optional.
Every sound must have a visual equivalent.
No state may require sound to understand.
Sound Off must mute all Healthy Play sounds.
Quiet Breaks should reduce or mute nonessential sounds.
Captions are not required for simple sound effects, but visual state labels must be clear.
```

Sound Off should apply to:

```text
reminder chimes
break sounds
save/sync sounds
Calm Mode sounds
button sounds
ambient loops
XP efficiency sounds
```

Possible implementation flag:

```ts
export type HealthyPlaySoundPreference =
  | "on"
  | "quiet"
  | "off";
```

---

# 8. Sound Asset Naming

Recommended sound asset folder:

```text
/assets/skills/shared/healthy-play/sounds/
```

Recommended filenames:

```text
healthy-play-reminder-soft.mp3
healthy-play-reminder-hydration.mp3
healthy-play-reminder-eye-rest.mp3
healthy-play-reminder-stretch.mp3
healthy-play-break-open.mp3
healthy-play-break-start.mp3
healthy-play-break-complete.mp3
healthy-play-calm-mode-suggest.mp3
healthy-play-calm-mode-on.mp3
healthy-play-xp-efficiency.mp3
healthy-play-rhythm-restored.mp3
healthy-play-progress-protected.mp3
healthy-play-save-success.mp3
healthy-play-sync-later.mp3
healthy-play-button-soft-tap.mp3
healthy-play-button-return.mp3
healthy-play-button-try-something-else.mp3
healthy-play-settings-toggle.mp3
healthy-play-settings-save.mp3
healthy-play-quiet-ambient-loop.mp3
healthy-play-breathing-loop.mp3
```

Recommended format:

```text
mp3 for broad compatibility
ogg optional for web optimization
short duration
normalized volume
no harsh transients
```

---

# 9. Suggested Sound Map

```ts
export const HEALTHY_PLAY_SOUND_MAP = {
  reminderSoft: "/assets/skills/shared/healthy-play/sounds/healthy-play-reminder-soft.mp3",
  reminderHydration: "/assets/skills/shared/healthy-play/sounds/healthy-play-reminder-hydration.mp3",
  reminderEyeRest: "/assets/skills/shared/healthy-play/sounds/healthy-play-reminder-eye-rest.mp3",
  reminderStretch: "/assets/skills/shared/healthy-play/sounds/healthy-play-reminder-stretch.mp3",

  breakOpen: "/assets/skills/shared/healthy-play/sounds/healthy-play-break-open.mp3",
  breakStart: "/assets/skills/shared/healthy-play/sounds/healthy-play-break-start.mp3",
  breakComplete: "/assets/skills/shared/healthy-play/sounds/healthy-play-break-complete.mp3",

  calmModeSuggest: "/assets/skills/shared/healthy-play/sounds/healthy-play-calm-mode-suggest.mp3",
  calmModeOn: "/assets/skills/shared/healthy-play/sounds/healthy-play-calm-mode-on.mp3",

  xpEfficiency: "/assets/skills/shared/healthy-play/sounds/healthy-play-xp-efficiency.mp3",
  rhythmRestored: "/assets/skills/shared/healthy-play/sounds/healthy-play-rhythm-restored.mp3",

  progressProtected: "/assets/skills/shared/healthy-play/sounds/healthy-play-progress-protected.mp3",
  saveSuccess: "/assets/skills/shared/healthy-play/sounds/healthy-play-save-success.mp3",
  syncLater: "/assets/skills/shared/healthy-play/sounds/healthy-play-sync-later.mp3",

  buttonSoftTap: "/assets/skills/shared/healthy-play/sounds/healthy-play-button-soft-tap.mp3",
  buttonReturn: "/assets/skills/shared/healthy-play/sounds/healthy-play-button-return.mp3",
  buttonTrySomethingElse: "/assets/skills/shared/healthy-play/sounds/healthy-play-button-try-something-else.mp3",

  settingsToggle: "/assets/skills/shared/healthy-play/sounds/healthy-play-settings-toggle.mp3",
  settingsSave: "/assets/skills/shared/healthy-play/sounds/healthy-play-settings-save.mp3",

  quietAmbientLoop: "/assets/skills/shared/healthy-play/sounds/healthy-play-quiet-ambient-loop.mp3",
  breathingLoop: "/assets/skills/shared/healthy-play/sounds/healthy-play-breathing-loop.mp3",
} as const;
```

---

# 10. Suggested Sound Controller

```ts
export type HealthyPlaySoundKey =
  | "reminderSoft"
  | "reminderHydration"
  | "reminderEyeRest"
  | "reminderStretch"
  | "breakOpen"
  | "breakStart"
  | "breakComplete"
  | "calmModeSuggest"
  | "calmModeOn"
  | "xpEfficiency"
  | "rhythmRestored"
  | "progressProtected"
  | "saveSuccess"
  | "syncLater"
  | "buttonSoftTap"
  | "buttonReturn"
  | "buttonTrySomethingElse"
  | "settingsToggle"
  | "settingsSave"
  | "quietAmbientLoop"
  | "breathingLoop";
```

```ts
export function shouldPlayHealthyPlaySound(options: {
  soundPreference: "on" | "quiet" | "off";
  calmModeActive: boolean;
  quietBreaksActive: boolean;
  reducedMotionActive: boolean;
  key: HealthyPlaySoundKey;
}) {
  if (options.soundPreference === "off") return false;

  if (options.quietBreaksActive) {
    return [
      "saveSuccess",
      "syncLater",
      "progressProtected",
      "buttonSoftTap",
    ].includes(options.key);
  }

  return true;
}
```

---

# 11. Volume Adjustment Logic

```ts
export function getHealthyPlayVolume(options: {
  baseVolume: number;
  soundPreference: "on" | "quiet" | "off";
  calmModeActive: boolean;
  quietBreaksActive: boolean;
}) {
  if (options.soundPreference === "off") return 0;

  let volume = options.baseVolume;

  if (options.soundPreference === "quiet") {
    volume *= 0.55;
  }

  if (options.calmModeActive) {
    volume *= 0.75;
  }

  if (options.quietBreaksActive) {
    volume *= 0.45;
  }

  return Math.max(0, Math.min(volume, 1));
}
```

---

# 12. Audio Mixing Rules

Healthy Play audio should not compete with game audio.

Rules:

```text
Reminder sounds should duck under game audio or play very quietly.
Break sounds may briefly soften game audio.
Calm Mode may reduce nonessential game effects.
Sound Off mutes Healthy Play sounds completely.
Quiet Breaks reduces all nonessential audio.
Never loop reminder sounds.
Never play multiple Healthy Play sounds at once.
If two sounds trigger together, prioritize the calmer or more important state.
```

Suggested priority order:

```ts
export const HEALTHY_PLAY_SOUND_PRIORITY = [
  "progressProtected",
  "saveSuccess",
  "syncLater",
  "breakComplete",
  "breakStart",
  "calmModeOn",
  "xpEfficiency",
  "reminderSoft",
  "buttonSoftTap",
] as const;
```

---

# 13. Future Parent / Teacher Sound Notes

Future parent/teacher controls may use sound later, but sounds are **not required** for initial `/skills` implementation.

Future adult settings sounds may include:

```text
settings toggle
settings saved
sync later
override approved
privacy/trust confirmation
```

Adult settings sounds should feel:

```text
quiet
professional
trustworthy
private
administrative
```

Adult settings sounds should not feel:

```text
surveillance-like
punitive
monitoring-heavy
classroom-ranking-like
warning-heavy
```

Initial build note:

```text
Do not build parent/teacher dashboard sounds in the first /skills Healthy Play implementation.
```

---

# 14. Guardrails

Hard sound guardrails:

```text
No harsh alarms
No sirens
No buzzers
No error beeps
No failure sounds
No shame sounds
No timeout sounds
No forced-lock sounds
No red-alert sounds
No medical emergency tones
No surveillance scan sounds
No coins
No gems
No cash register
No jackpot
No slot-machine sounds
No loot sounds
No leaderboard fanfare
No trophy-race fanfare
No public comparison sounds
No angry mascot sounds
No crying child sounds
No raw backend error sounds
No parent/teacher dashboard sounds in the initial /skills build
```

---

# 15. QA Checklist

Before shipping Healthy Play sounds, confirm:

```text
All Healthy Play sounds are optional.
Sound Off fully mutes Healthy Play.
Quiet Breaks lowers or removes nonessential sound.
Calm Mode lowers audio intensity.
No sound feels like punishment.
No sound feels like an alarm.
No sound implies lost XP.
No sound implies currency, coins, gems, cash, or rewards.
No sound implies leaderboard ranking.
No sound exposes save/sync as a scary error.
No sound loops without user control.
No state relies on sound alone.
Break sounds preserve a calm feeling.
Resume returns to exact game state.
Try Something Else and Return to Skills Page have distinct but calm cues.
Parent/teacher sounds are not built in the initial /skills build.
```

---

# 16. Final Sound Goal

Healthy Play sound should make the system feel:

```text
kind
calm
safe
optional
private
supportive
low-stimulation
easy to mute
easy to trust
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
