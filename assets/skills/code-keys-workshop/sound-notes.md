````markdown
# Code Keys Workshop Sound Notes

**Game:** Code Keys Workshop  
**Module:** Sage Quest Kids – Skills  
**File:** `/assets/skills/code-keys-workshop/sound-notes.md`  
**Related Assets:**

```text
/assets/skills/code-keys-workshop/background.png
/assets/skills/code-keys-workshop/sprite-sheet.png
/assets/skills/code-keys-workshop/ui-state-sheet.png
/assets/skills/code-keys-workshop/interaction-state-diagram.png
/assets/skills/code-keys-workshop/asset-manifest.md
/assets/skills/code-keys-workshop/animation-notes.md
````

**Related Shared Systems:**

```text
Shared Game Shell
Keyboard Coach
Accessibility / Assist Controls
XP / Round Summary System
Supabase Progress Layer
```

---

## 1. Purpose

This file defines sound and audio behavior for the Sage Quest Kids Skills game **Code Keys Workshop**.

Code Keys Workshop is a K–5 educational keyboarding and beginner coding game where students practice typing commands, symbols, sequences, and simple code-like patterns through a friendly magical maker-lab environment.

Sound should support:

```text
workshop start
active command focus
typed input confirmation
correct key / command feedback
gentle retry
hint reveal
machine activation
sequence completion
pause / resume
assist changes
round completion
save status
```

Sound should never be required to understand gameplay.

All important feedback must also be visible.

---

## 2. Sound Philosophy

Code Keys Workshop audio should feel:

```text
magical
friendly
STEM-focused
creative
clean
soft
clear
supportive
kid-friendly
non-punitive
non-hacker
non-combat
non-loot-based
```

It should not feel:

```text
dangerous
hacker-themed
surveillance-themed
combat-like
casino-like
loot-based
punishing
stressful
loud
shaming
overstimulating
```

The sound identity should be:

```text
soft circuit chimes, gentle command clicks, friendly maker-lab tones, warm machine activation sounds, and calm sequence-complete feedback.
```

---

## 3. Core Audio Rule

Sound should clarify feedback, not distract from typing or beginner coding practice.

Every sound should help answer one of these questions:

```text
Did the workshop start?
Which command is active?
Did I type the correct key?
Should I try again?
Is a hint available?
Did the machine activate?
Did I complete the sequence?
Did the game pause?
Did my assist setting apply?
Did my progress save?
```

If a sound does not clarify one of those moments, keep it very subtle or omit it.

---

## 4. Sound Must Be Optional

Code Keys Workshop must respect:

```text
soundEnabled
global mute
Shared Game Shell sound toggle
Accessibility / Assist Controls sound setting
browser/device mute behavior
```

If sound is off:

```text
do not play game sounds
do not play feedback sounds
do not play background ambience
keep all visual feedback available
```

No critical information should be audio-only.

---

## 5. System Ownership Rule

Code Keys Workshop owns game-specific sound hooks.

Shared systems own shared sound/status behavior.

### Code Keys Workshop owns

```text
workshop start sound
active command focus sound
correct input sound
retry input sound
hint reveal sound
machine activation sound
sequence complete sound
next challenge sound
gentle maker-lab ambience if implemented
```

### Shared Game Shell owns

```text
pause modal sound if any
resume sound if any
shared sound toggle behavior
navigation/back sound if any
```

### Keyboard Coach owns

```text
keyboard guidance sound if any
active key hint sound if any
Keyboard Coach mode change sound if any
```

### Accessibility / Assist Controls owns

```text
assist toggle sound if any
preference saved sound if any
sync-later preference sound if any
sound on/off setting
```

### XP / Round Summary System owns

```text
round summary reveal sound
XP progress sound
summary saved sound
summary sync-later sound
```

### Supabase Progress Layer owns

```text
save result status
sync-later status
fail-soft save behavior
```

Important:

```text
Code Keys Workshop validates input.
Keyboard Coach only renders guidance.
The workbench shows command targets.
The bottom keyboard is the only Keyboard Coach.
Sound is supportive, not required.
Assist settings never reduce XP.
Machine activation is learning progress, not combat or loot.
Save failure is fail-soft.
```

---

## 6. Recommended Sound Palette

Use a light magical-tech maker-lab palette.

Recommended sound families:

```text
soft circuit chime
gentle command click
small glassy key tick
warm machine activation tone
quiet sequence sparkle
soft workbench hum
friendly robot chirp
calm synth pulse
subtle UI click
calm sync status tone
```

Avoid:

```text
cash register
coin pickup
gem burst
casino jackpot
slot machine
loot chest open
hacker alarm
security breach alert
harsh buzzer
alarm
siren
explosion
combat hit
weapon sound
failure sting
robot attack sound
leaderboard fanfare
```

Code Keys Workshop should not sound like a store, casino, loot game, combat robot game, hacker terminal, surveillance dashboard, or failure drill.

---

## 7. Volume Guidelines

All Code Keys Workshop sounds should be soft and secondary to gameplay.

Recommended relative volume:

```text
Background ambience: 5%–10%
Workshop start: 15%–25%
Active command focus: 10%–20%
Correct input: 20%–35%
Retry cue: 15%–25%
Hint reveal: 15%–25%
Machine activation: 25%–40%
Sequence complete: 30%–45%
Pause/resume: 15%–25%
Round complete: handled by shared XP / Round Summary System
Save status: handled by shared XP / Round Summary System or Supabase status UI
```

Avoid sudden loud sounds.

No sound should startle the student.

---

## 8. Background Ambience

### Purpose

Optional ambience can support the magical maker-lab theme.

### Suggested Sound

```text
very soft workshop hum
light magical circuit shimmer
quiet friendly machine idle tone
gentle maker-lab atmosphere
```

### Rules

Background ambience should:

```text
be optional
respect soundEnabled
loop smoothly if used
stay very quiet
not compete with key feedback
not include hacker terminal beeps
not include alarm sounds
not include combat tension
not imply danger
```

### MVP Recommendation

For MVP, ambience can be omitted.

If used, keep it extremely subtle.

### Avoid

Do not use:

```text
danger alarm ambience
security breach ambience
dark hacker room ambience
combat factory hum
ominous robot sounds
intense sci-fi drones
```

---

## 9. Start / Ready State Sounds

### Start Screen

Optional:

```text
soft UI hover
soft UI click
gentle maker-lab shimmer
friendly robot idle chirp
```

### Start Workshop

When the student selects Start Workshop:

```text
short rising circuit chime
soft workbench power-on tone
gentle command-start sound
```

Suggested hook:

```ts
playCodeKeysWorkshopSound("workshop_start");
```

### Avoid

Do not use:

```text
race horn
alarm
countdown buzzer
battle start sound
hacker boot sequence
security alert
loot reveal
```

The workshop should begin calmly.

---

## 10. Active Command Focus Sound

### Purpose

Active command focus sound indicates the current command tile, key target, or symbol target.

### Suggested Sound

```text
tiny focus chime
soft teal circuit tick
light command tile tap
quiet robot-ready chirp
```

Suggested hook:

```ts
playCodeKeysWorkshopSound("active_command_focus");
```

### Rules

Use sparingly.

Do not play repeatedly every frame.

Do not play for every non-active command tile.

### Accessibility Note

Audio should not be the only cue for active command selection.

The active command tile and current key/symbol target must also be visually highlighted.

---

## 11. Correct Input Sound

### Purpose

Correct input sound confirms that the student pressed or typed the expected key, symbol, command character, or command step.

### Suggested Sound

```text
soft key sparkle
gentle glass tick
small lime chime
quiet circuit-confirm tone
```

Suggested hook:

```ts
playCodeKeysWorkshopSound("correct_input");
```

### Timing

Play immediately after validation confirms the input is correct.

### Rules

Sound should be:

```text
short
responsive
pleasant
not too loud
not cash-like
not loot-like
not hacker-like
```

### Avoid

Do not use:

```text
coin pickup
cash sound
jackpot chime
arcade prize sound
slot-machine tone
loot pickup
terminal hack success sting
```

Correct input is learning progress, not currency, loot, or hacking.

---

## 12. Typed Buffer / Sequence Progress Sound

Sequence progress sound may be the same as correct input sound.

For MVP:

```text
Use correct_input sound only.
Do not add a second sound for every sequence-progress update.
```

This prevents audio clutter.

If added later, use a very quiet command-step lock sound.

Suggested hook:

```ts
playCodeKeysWorkshopSound("command_step_lock");
```

---

## 13. Retry / Incorrect Input Sound

### Purpose

Retry sound should gently signal that the student should try the highlighted key, symbol, or command again.

### Suggested Sound

```text
soft muted chime
gentle low sparkle
quiet purple shimmer
small friendly try-again tap
```

Suggested hook:

```ts
playCodeKeysWorkshopSound("retry_input");
```

### Rules

Retry sound should be:

```text
soft
brief
non-punitive
lower energy than correct input
clearly not a failure buzzer
```

### Friendly Copy

Visual copy should say:

```text
Almost — try the highlighted key.
```

### Avoid

Do not use:

```text
buzzer
error alarm
wrong-answer sound
sad trombone
failure sting
red alert
security breach sound
system crash sound
laughing sound
```

Incorrect input is a retry state, not punishment or system failure.

---

## 14. Hint Reveal Sound

### Purpose

Hint reveal sound should gently indicate that extra support is available.

### Suggested Sound

```text
soft helper chime
small cyan shimmer
friendly robot hint chirp
gentle card reveal tap
```

Suggested hook:

```ts
playCodeKeysWorkshopSound("hint_reveal");
```

### Rules

Hint reveal sound should be:

```text
private-feeling
supportive
short
not corrective or shame-based
not attention-grabbing to others
```

### Visual Copy Examples

```text
Look at the highlighted key.
Start with the first letter.
Try the next command tile.
```

### Avoid

Do not use:

```text
warning beep
failure reminder sound
remedial alert
penalty tone
public attention sound
```

Hints are private support and never reduce XP.

---

## 15. Machine Activated Sound

### Purpose

Machine activation sound marks meaningful STEM progress.

### Suggested Sound

```text
warm machine glow tone
friendly power-up chime
soft circuit activation sound
gentle workbench success pulse
small robot happy chirp
```

Suggested hook:

```ts
playCodeKeysWorkshopSound("machine_activated");
```

### Rules

Machine activation sound should be:

```text
encouraging
warm
short
non-combat
non-loot-based
non-alarming
```

### Friendly Copy

Visual copy should say:

```text
Machine activated!
```

### Avoid

Do not use:

```text
explosion
laser blast
weapon charge
combat robot sound
enemy damage sound
alarm
siren
treasure chest open
coin shower
gem burst
loot unlock
shop unlock
```

Machine activation is learning progress, not combat or loot.

---

## 16. Sequence Complete Sound

### Purpose

Sequence complete sound is the main positive audio moment.

### Suggested Sound

```text
warm magical-tech chime
soft completed-sequence chord
gentle circuit sparkle
light upward workbench tone
```

Suggested hook:

```ts
playCodeKeysWorkshopSound("sequence_complete");
```

### Rules

Sequence complete sound should feel:

```text
satisfying
encouraging
short
non-casino
non-competitive
non-loot-based
non-hacker
```

### Visual Copy

```text
Great job!
You built the sequence.
```

### Avoid

Do not use:

```text
jackpot
cash register
coin shower
gem burst
loot chest
treasure reward fanfare
leaderboard fanfare
combat victory
crowd roar
hacker success terminal spam
```

---

## 17. Next Challenge Sound

### Purpose

Next challenge sound transitions from a completed sequence to the next coding challenge.

### Suggested Sound

```text
short circuit shimmer
soft workbench reset
light command tile sweep
friendly robot ready chirp
```

Suggested hook:

```ts
playCodeKeysWorkshopSound("next_challenge");
```

### Rules

Keep this subtle.

If sequence complete already played a sound, next-challenge sound may be skipped to avoid clutter.

---

## 18. Pause / Resume Sounds

### Pause

Suggested sound:

```text
soft UI pause click
small workbench settle
```

Suggested hook:

```ts
playCodeKeysWorkshopSound("pause");
```

### Resume

Suggested sound:

```text
soft resume chime
small command-ready shimmer
```

Suggested hook:

```ts
playCodeKeysWorkshopSound("resume");
```

### Rules

Pause/resume sounds should be owned by Shared Game Shell if already implemented there.

Do not duplicate shared pause sounds inside Code Keys Workshop.

If Shared Game Shell already handles pause/resume audio, Code Keys Workshop should not play a second sound.

---

## 19. Assist Settings Sounds

Assist setting sounds should be owned by Accessibility / Assist Controls where possible.

If Code Keys Workshop reacts to assist changes, optional game-specific sound may be:

```text
soft toggle tick
quiet support chime
```

Suggested hooks:

```ts
playAssistSound("setting_changed");
playAssistSound("preference_saved");
```

Do not play separate Code Keys Workshop sounds if shared assist controls already handle them.

### Avoid

Do not use:

```text
mode downgrade sound
penalty sound
warning sound
Easy Mode sound
remedial cue
```

Assist settings are normal support controls and never reduce XP.

---

## 20. Reduced Motion and Sound

Reduced Motion primarily affects visuals, but it can also reduce audio intensity if needed.

When Reduced Motion is on:

```text
keep sounds short
avoid rapid repeated sounds
avoid audio tied to removed particles
avoid pulsing/repeating audio
avoid looping shimmer sounds
```

Reduced Motion should not mute the game automatically.

Sound On/Off remains controlled by sound settings.

---

## 21. High Contrast and Sound

High Contrast does not require a sound change.

However:

```text
all high contrast feedback must remain visually clear without sound
sound may reinforce but never replace visual state
```

---

## 22. Simplified Commands and Extra Hints Sounds

Simplified Commands and Extra Hints should not receive penalty, downgrade, or remedial sounds.

Allowed:

```text
gentle support chime
soft hint reveal tap
quiet friendly robot chirp
```

Avoid:

```text
lower-score sound
warning sound
failure cue
public assist indicator sound
```

These settings are supportive and private.

---

## 23. Round End / Summary Sounds

Round end and summary sounds should be handled by XP / Round Summary System.

Code Keys Workshop may trigger:

```ts
onRoundComplete(roundResult);
```

Then shared summary handles:

```text
summary reveal sound
XP progress sound
save status sound
Play Again / Return to Gaming UI sounds
```

Code Keys Workshop should not duplicate the summary success sound.

---

## 24. Supabase Save / Sync Sounds

Save status sounds should be handled by the shared XP / Round Summary System or Supabase Progress Layer UI.

Student-facing statuses:

```text
Progress saved.
Progress will sync when available.
```

If sounds are used:

### Progress Saved

```text
soft check chime
quiet confirmation tone
```

### Sync Later

```text
gentle cloud-sync tone
soft neutral notification
```

Avoid:

```text
error buzzer
alarm
failure sting
database error sound
system crash sound
critical error alert
```

Save failure is fail-soft and should not sound scary.

---

## 25. Sound Event Map

Recommended Code Keys Workshop game-specific sound events:

```ts
type CodeKeysWorkshopSoundEvent =
  | "workshop_start"
  | "active_command_focus"
  | "correct_input"
  | "retry_input"
  | "hint_reveal"
  | "machine_activated"
  | "sequence_complete"
  | "next_challenge"
  | "pause"
  | "resume";
```

Optional future events:

```ts
type CodeKeysWorkshopOptionalSoundEvent =
  | "command_step_lock"
  | "circuit_path_reveal"
  | "assist_applied"
  | "simplified_commands_applied"
  | "extra_hints_applied"
  | "reduced_motion_applied"
  | "high_contrast_applied";
```

---

## 26. Suggested Sound Config

```ts
type CodeKeysWorkshopSoundConfig = {
  soundEnabled: boolean;
  ambienceEnabled: boolean;
  volume: number;
  ambienceVolume: number;
  feedbackVolume: number;
  uiVolume: number;
};
```

Recommended default:

```ts
const codeKeysWorkshopSoundDefaults: CodeKeysWorkshopSoundConfig = {
  soundEnabled: true,
  ambienceEnabled: false,
  volume: 0.45,
  ambienceVolume: 0.06,
  feedbackVolume: 0.34,
  uiVolume: 0.24
};
```

---

## 27. Suggested Sound Metadata

```ts
type CodeKeysWorkshopSoundDefinition = {
  id: CodeKeysWorkshopSoundEvent;
  description: string;
  category: "gameplay" | "feedback" | "ui" | "ambient";
  volume: number;
  maxDurationMs: number;
  canOverlap: boolean;
  respectsMute: boolean;
};
```

Example:

```ts
const codeKeysWorkshopSoundDefinitions: CodeKeysWorkshopSoundDefinition[] = [
  {
    id: "workshop_start",
    description: "Short rising circuit chime when a workshop challenge begins.",
    category: "ui",
    volume: 0.25,
    maxDurationMs: 700,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "active_command_focus",
    description: "Tiny focus chime or command tile tap for active command/key target.",
    category: "gameplay",
    volume: 0.18,
    maxDurationMs: 300,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "correct_input",
    description: "Short glassy tick or soft circuit sparkle confirming correct input.",
    category: "feedback",
    volume: 0.3,
    maxDurationMs: 250,
    canOverlap: true,
    respectsMute: true
  },
  {
    id: "retry_input",
    description: "Gentle muted shimmer for supportive retry feedback.",
    category: "feedback",
    volume: 0.22,
    maxDurationMs: 300,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "hint_reveal",
    description: "Soft helper chime or card reveal tap when a private hint appears.",
    category: "feedback",
    volume: 0.2,
    maxDurationMs: 350,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "machine_activated",
    description: "Warm machine glow tone or friendly power-up chime for maker-lab progress.",
    category: "feedback",
    volume: 0.35,
    maxDurationMs: 800,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "sequence_complete",
    description: "Warm magical-tech chime or soft completed-sequence chord.",
    category: "feedback",
    volume: 0.4,
    maxDurationMs: 900,
    canOverlap: false,
    respectsMute: true
  }
];
```

---

## 28. Overlap / Spam Prevention

Keyboard and command-sequence games can create too many rapid sounds.

Rules:

```text
correct_input may overlap lightly, but should be short
retry_input should not spam repeatedly
hint_reveal should not replay every attempt
machine_activated should not overlap with sequence_complete if too close
sequence_complete should not overlap with next_challenge if too close
active_command_focus should have cooldown
workshop_start should only play once per challenge
```

Recommended cooldowns:

```ts
const codeKeysWorkshopSoundCooldowns = {
  active_command_focus: 400,
  workshop_start: 500,
  retry_input: 300,
  hint_reveal: 700,
  machine_activated: 800,
  sequence_complete: 900
};
```

---

## 29. Accessibility Rules

Sound must support accessibility.

Requirements:

```text
sound is optional
visual feedback mirrors sound feedback
mute state is respected
no critical state is audio-only
no harsh failure sounds
no shame-based sounds
no scary sounds
no rapid repeated audio
```

For students with sound off:

```text
active command tile must still be visually clear
current key/symbol target must still be visually clear
correct input must still show visual feedback
retry must still show friendly copy
hint must still show a visible support card
machine activation must still show visual progress
sequence complete must still show visual success feedback
save status must still show text
```

---

## 30. Grade-Level Audio Behavior

### K–2

Sounds may be:

```text
slightly warmer
slightly more playful
clearer positive confirmation
gentler retry tone
friendlier robot chirps if used
```

Avoid overloading with too many sounds.

### 3rd–5th

Sounds should be:

```text
slightly cleaner
less babyish
less frequent
more polished
less decorative
more focused on confirmation and progress
```

Do not force older students into overly childish audio.

---

## 31. Performance Rules

Audio should be lightweight.

Avoid:

```text
large audio files
many simultaneous loops
long background tracks
audio decoding during gameplay
uncontrolled overlapping sounds
heavy audio libraries only for this game
```

Recommended:

```text
short compressed sound effects
preload key effects if infrastructure exists
reuse shared sound helper if available
single optional ambient loop at low volume
cooldowns for repeated events
respect soundEnabled before playing
```

---

## 32. Implementation Notes for Codex

Codex should:

```text
use existing shared sound/mute system if available
avoid creating a separate sound system for Code Keys Workshop
route sound through shared settings
keep Code Keys Workshop sounds short and optional
avoid sound spam during key practice
coordinate with Keyboard Coach and Shared Game Shell
avoid duplicate pause/summary/save sounds
hide raw save errors and avoid error sounds
respect Accessibility / Assist Controls
```

Suggested helper shape:

```ts
function playCodeKeysWorkshopSound(event: CodeKeysWorkshopSoundEvent): void {
  if (!soundEnabled) return;
  // Use existing shared sound helper if available.
}
```

Do not create a new audio architecture if one already exists.

---

## 33. Testing Checklist

### Sound Toggle

* [ ] Sound toggle disables Code Keys Workshop sounds.
* [ ] Global mute disables Code Keys Workshop sounds.
* [ ] Visual feedback still works with sound off.
* [ ] No sound plays while muted.

### Gameplay Sounds

* [ ] Workshop start sound is soft.
* [ ] Active command focus sound does not spam.
* [ ] Correct input sound is responsive.
* [ ] Retry sound is gentle.
* [ ] Hint reveal sound is supportive and private-feeling.
* [ ] Machine activation sound is warm and non-combat.
* [ ] Sequence complete sound is satisfying but not casino-like.
* [ ] Next challenge sound does not clutter.

### Shared System Boundaries

* [ ] Shared Game Shell owns pause sound if already implemented.
* [ ] XP / Round Summary System owns round summary sound.
* [ ] Supabase/summary system owns save-status sound if any.
* [ ] Keyboard Coach owns keyboard guidance sounds if any.
* [ ] Code Keys Workshop does not duplicate shared sounds.

### Accessibility

* [ ] No critical feedback is audio-only.
* [ ] Retry feedback is visible and audible if sound is on.
* [ ] Hint feedback is visible and audible if sound is on.
* [ ] Machine activation feedback is visible and audible if sound is on.
* [ ] Sequence complete feedback is visible and audible if sound is on.
* [ ] Sound off mode remains fully playable.
* [ ] Reduced Motion does not create sound conflicts.
* [ ] High Contrast remains visual and does not depend on sound.
* [ ] Simplified Commands and Extra Hints do not trigger penalty sounds.

### Guardrails

* [ ] No coin sounds.
* [ ] No gem sounds.
* [ ] No cash register sounds.
* [ ] No casino sounds.
* [ ] No jackpot sounds.
* [ ] No loot chest sounds.
* [ ] No shop unlock sounds.
* [ ] No harsh buzzer.
* [ ] No failure sting.
* [ ] No alarm/siren.
* [ ] No security breach sounds.
* [ ] No hacker terminal error sounds.
* [ ] No combat sounds.
* [ ] No weapon sounds.
* [ ] No scary robot sounds.
* [ ] No leaderboard fanfare.
* [ ] No shame-based audio.

---

## 34. Acceptance Criteria

Code Keys Workshop sound design is acceptable when:

```text
sound is optional
sound respects global mute and soundEnabled
correct feedback sounds supportive
retry feedback sounds gentle
hint feedback feels private and helpful
machine activation sounds like STEM progress, not combat or loot
sequence complete sounds rewarding without coins/gems/cash
no casino/reward-store sounds are used
no loot/store sounds are used
no hacker/security-alert sounds are used
no combat sounds are used
no harsh failure sounds are used
no critical information is audio-only
shared systems are not duplicated
audio does not spam during command practice
game remains fully playable without sound
```

---

## 35. Final Direction

Code Keys Workshop sound should feel like:

```text
soft circuit chimes, gentle command clicks, friendly workbench confirmations, warm machine activation tones, and calm sequence-completion encouragement.
```

It should not feel like:

```text
a hacker terminal, security breach alert, combat robot game, loot reward loop, casino system, store currency system, failure alarm, or pressure-heavy typing test.
```

Use sound to support command clarity, symbol recognition, beginner coding confidence, accessibility, and calm gameplay flow.

````

That closes the core **Code Keys Workshop implementation-support asset package**:

```text
/assets/skills/code-keys-workshop/background.png
/assets/skills/code-keys-workshop/sprite-sheet.png
/assets/skills/code-keys-workshop/ui-state-sheet.png
/assets/skills/code-keys-workshop/interaction-state-diagram.png
/assets/skills/code-keys-workshop/asset-manifest.md
/assets/skills/code-keys-workshop/animation-notes.md
/assets/skills/code-keys-workshop/sound-notes.md
````

