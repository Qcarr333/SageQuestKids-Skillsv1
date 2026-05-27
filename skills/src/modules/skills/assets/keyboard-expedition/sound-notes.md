Here is the final core Keyboard Expedition file:

```text
/assets/skills/keyboard-expedition/sound-notes.md
```

This sound plan follows the same interaction model as the Keyboard Expedition diagram: route setup, active key targeting, correct/retry/checkpoint/route-complete branches, assist changes, pause, summary, fail-soft save behavior, cleanup, and guardrails. 

````markdown
# Keyboard Expedition Sound Notes

**Game:** Keyboard Expedition  
**Module:** Sage Quest Kids – Skills  
**File:** `/assets/skills/keyboard-expedition/sound-notes.md`  
**Related Assets:**

```text
/assets/skills/keyboard-expedition/background.png
/assets/skills/keyboard-expedition/sprite-sheet.png
/assets/skills/keyboard-expedition/ui-state-sheet.png
/assets/skills/keyboard-expedition/interaction-state-diagram.png
/assets/skills/keyboard-expedition/asset-manifest.md
/assets/skills/keyboard-expedition/animation-notes.md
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

This file defines sound and audio behavior for the Sage Quest Kids Skills game **Keyboard Expedition**.

Keyboard Expedition is a K–5 educational keyboard navigation and typing adventure game where students explore a magical learning trail by pressing target keys, practicing home-row movement, following key paths, and completing route sequences.

Sound should support:

```text
route start
active key focus
correct key feedback
gentle retry
checkpoint reached
route complete
pause/resume
assist changes
round completion
save status
```

Sound should never be required to understand gameplay.

All important feedback must also be visible.

---

## 2. Sound Philosophy

Keyboard Expedition audio should feel:

```text
magical
adventurous
light
warm
clear
supportive
kid-friendly
non-punitive
non-loot-based
non-combat
```

It should not feel:

```text
dangerous
combat-like
casino-like
treasure-loot based
punishing
stressful
loud
shaming
overstimulating
```

The sound identity should be:

```text
soft expedition chimes, gentle path sparkles, light map rustles, friendly key confirmations, warm checkpoint tones, and calm route-complete sounds.
```

---

## 3. Core Audio Rule

Sound should clarify feedback, not distract from keyboard practice.

Every sound should help answer one of these questions:

```text
Did the route start?
Which key is active?
Did I press the correct key?
Should I try again?
Did I reach a checkpoint?
Did I finish the route?
Did the game pause?
Did my assist setting apply?
Did my progress save?
```

If a sound does not clarify one of those moments, keep it very subtle or omit it.

---

## 4. Sound Must Be Optional

Keyboard Expedition must respect:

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

Keyboard Expedition owns game-specific sound hooks.

Shared systems own shared sound/status behavior.

### Keyboard Expedition owns

```text
route start sound
active key focus sound
correct key sound
retry key sound
checkpoint reached sound
route complete sound
next route sound
gentle expedition ambience if implemented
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
Keyboard Expedition validates input.
Keyboard Coach only renders guidance.
The map shows route targets.
The bottom keyboard is the only Keyboard Coach.
Sound is supportive, not required.
Assist settings never reduce XP.
Save failure is fail-soft.
```

---

## 6. Recommended Sound Palette

Use a light magical-adventure palette.

Recommended sound families:

```text
soft trail chime
gentle map rustle
small glassy key tick
warm checkpoint bell
quiet path sparkle
soft compass shimmer
calm route-complete chord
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
harsh buzzer
alarm
siren
explosion
combat hit
weapon sound
failure sting
crowd cheering
leaderboard fanfare
```

Keyboard Expedition should not sound like a store, casino, loot game, battle game, or failure drill.

---

## 7. Volume Guidelines

All Keyboard Expedition sounds should be soft and secondary to gameplay.

Recommended relative volume:

```text
Background ambience: 5%–10%
Route start: 15%–25%
Active key focus: 10%–20%
Correct key: 20%–35%
Retry cue: 15%–25%
Checkpoint reached: 25%–40%
Route complete: 30%–45%
Pause/resume: 15%–25%
Round complete: handled by shared XP / Round Summary System
Save status: handled by shared XP / Round Summary System or Supabase status UI
```

Avoid sudden loud sounds.

No sound should startle the student.

---

## 8. Background Ambience

### Purpose

Optional ambience can support the magical expedition-map theme.

### Suggested Sound

```text
very soft evening trail ambience
light magical shimmer
quiet campfire warmth if visually appropriate
subtle map atmosphere
```

### Rules

Background ambience should:

```text
be optional
respect soundEnabled
loop smoothly if used
stay very quiet
not compete with key feedback
not include scary cave ambience
not include combat tension
not imply danger
```

### MVP Recommendation

For MVP, ambience can be omitted.

If used, keep it extremely subtle.

### Avoid

Do not use:

```text
danger cave rumble
battle music
monster sounds
pirate/treasure fanfare
intense drums
ominous suspense
```

---

## 9. Start / Ready State Sounds

### Start Screen

Optional:

```text
soft UI hover
soft UI click
gentle compass shimmer
```

### Start Expedition

When the student selects Start Expedition:

```text
short rising path chime
soft map-open shimmer
gentle route-start tone
```

Suggested hook:

```ts
playKeyboardExpeditionSound("route_start");
```

### Avoid

Do not use:

```text
race horn
alarm
countdown buzzer
battle start sound
treasure chest reveal
```

The route should begin calmly.

---

## 10. Route Marker / Active Key Focus Sound

### Purpose

Active key focus sound indicates the current route marker or key target.

### Suggested Sound

```text
tiny focus chime
soft teal-glow shimmer
light compass tick
```

Suggested hook:

```ts
playKeyboardExpeditionSound("active_key_focus");
```

### Rules

Use sparingly.

Do not play repeatedly every frame.

Do not play for every non-active route marker.

### Accessibility Note

Audio should not be the only cue for active target selection.

The active route marker and current key target must also be visually highlighted.

---

## 11. Correct Key Sound

### Purpose

Correct key sound confirms that the student pressed the expected key.

### Suggested Sound

```text
soft key sparkle
gentle glass tick
small lime chime
quiet step-light tone
```

Suggested hook:

```ts
playKeyboardExpeditionSound("correct_key");
```

### Timing

Play immediately after validation confirms the key is correct.

### Rules

Sound should be:

```text
short
responsive
pleasant
not too loud
not cash-like
not loot-like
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
```

Correct key input is learning progress, not currency or loot.

---

## 12. Sequence Progress Sound

Sequence progress sound may be the same as correct key sound.

For MVP:

```text
Use correct_key sound only.
Do not add a second sound for each sequence-progress update.
```

This prevents audio clutter.

If added later, use a very quiet route-step lock sound.

Suggested hook:

```ts
playKeyboardExpeditionSound("route_step_lock");
```

---

## 13. Retry / Incorrect Key Sound

### Purpose

Retry sound should gently signal that the student should try the highlighted key again.

### Suggested Sound

```text
soft muted chime
gentle low sparkle
quiet purple shimmer
small friendly try-again tap
```

Suggested hook:

```ts
playKeyboardExpeditionSound("retry_key");
```

### Rules

Retry sound should be:

```text
soft
brief
non-punitive
lower energy than correct key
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
laughing sound
```

Incorrect input is a retry state, not punishment.

---

## 14. Checkpoint Reached Sound

### Purpose

Checkpoint sound marks meaningful learning progress.

### Suggested Sound

```text
warm checkpoint bell
soft flag flutter
gentle gold chime
small path-progress tone
```

Suggested hook:

```ts
playKeyboardExpeditionSound("checkpoint_reached");
```

### Rules

Checkpoint sound should be:

```text
encouraging
warm
short
non-loot-based
non-casino
```

### Friendly Copy

Visual copy should say:

```text
Checkpoint reached!
Great progress!
```

### Avoid

Do not use:

```text
treasure chest open
coin shower
gem burst
loot unlock
shop unlock
leaderboard fanfare
```

Checkpoints are learning progress, not loot.

---

## 15. Route Complete Sound

### Purpose

Route complete sound is the main positive audio moment.

### Suggested Sound

```text
warm magical chime
soft route-complete chord
gentle success shimmer
light upward path tone
```

Suggested hook:

```ts
playKeyboardExpeditionSound("route_complete");
```

### Rules

Route complete sound should feel:

```text
satisfying
encouraging
short
non-casino
non-competitive
non-loot-based
```

### Visual Copy

```text
Great job!
You finished the route.
```

### Avoid

Do not use:

```text
jackpot
cash register
coin shower
gem burst
treasure reward fanfare
leaderboard fanfare
combat victory
crowd roar
```

---

## 16. Next Route Sound

### Purpose

Next route sound transitions from a completed route to the next path.

### Suggested Sound

```text
short path shimmer
soft map rustle
light compass sweep
```

Suggested hook:

```ts
playKeyboardExpeditionSound("next_route");
```

### Rules

Keep this subtle.

If route complete already played a sound, next-route sound may be skipped to avoid clutter.

---

## 17. Pause / Resume Sounds

### Pause

Suggested sound:

```text
soft UI pause click
small trail settle
```

Suggested hook:

```ts
playKeyboardExpeditionSound("pause");
```

### Resume

Suggested sound:

```text
soft resume chime
small path restart shimmer
```

Suggested hook:

```ts
playKeyboardExpeditionSound("resume");
```

### Rules

Pause/resume sounds should be owned by Shared Game Shell if already implemented there.

Do not duplicate shared pause sounds inside Keyboard Expedition.

If Shared Game Shell already handles pause/resume audio, Keyboard Expedition should not play a second sound.

---

## 18. Assist Settings Sounds

Assist setting sounds should be owned by Accessibility / Assist Controls where possible.

If Keyboard Expedition reacts to assist changes, optional game-specific sound may be:

```text
soft toggle tick
quiet support chime
```

Suggested hooks:

```ts
playAssistSound("setting_changed");
playAssistSound("preference_saved");
```

Do not play separate Keyboard Expedition sounds if shared assist controls already handle them.

### Avoid

Do not use:

```text
mode downgrade sound
penalty sound
warning sound
Easy Mode sound
```

Assist settings are normal support controls and never reduce XP.

---

## 19. Reduced Motion and Sound

Reduced Motion primarily affects visuals, but it can also reduce audio intensity if needed.

When Reduced Motion is on:

```text
keep sounds short
avoid rapid repeated sounds
avoid audio tied to removed particles
avoid pulsing/repeating audio
```

Reduced Motion should not mute the game automatically.

Sound On/Off remains controlled by sound settings.

---

## 20. High Contrast and Sound

High Contrast does not require a sound change.

However:

```text
all high contrast feedback must remain visually clear without sound
sound may reinforce but never replace visual state
```

---

## 21. Round End / Summary Sounds

Round end and summary sounds should be handled by XP / Round Summary System.

Keyboard Expedition may trigger:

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

Keyboard Expedition should not duplicate the summary success sound.

---

## 22. Supabase Save / Sync Sounds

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
```

Save failure is fail-soft and should not sound scary.

---

## 23. Sound Event Map

Recommended Keyboard Expedition game-specific sound events:

```ts
type KeyboardExpeditionSoundEvent =
  | "route_start"
  | "active_key_focus"
  | "correct_key"
  | "retry_key"
  | "checkpoint_reached"
  | "route_complete"
  | "next_route"
  | "pause"
  | "resume";
```

Optional future events:

```ts
type KeyboardExpeditionOptionalSoundEvent =
  | "route_step_lock"
  | "path_reveal"
  | "assist_applied"
  | "reduced_motion_applied"
  | "high_contrast_applied";
```

---

## 24. Suggested Sound Config

```ts
type KeyboardExpeditionSoundConfig = {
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
const keyboardExpeditionSoundDefaults: KeyboardExpeditionSoundConfig = {
  soundEnabled: true,
  ambienceEnabled: false,
  volume: 0.45,
  ambienceVolume: 0.07,
  feedbackVolume: 0.35,
  uiVolume: 0.25
};
```

---

## 25. Suggested Sound Metadata

```ts
type KeyboardExpeditionSoundDefinition = {
  id: KeyboardExpeditionSoundEvent;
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
const keyboardExpeditionSoundDefinitions: KeyboardExpeditionSoundDefinition[] = [
  {
    id: "route_start",
    description: "Short rising path chime when a route begins.",
    category: "ui",
    volume: 0.25,
    maxDurationMs: 700,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "active_key_focus",
    description: "Tiny focus chime or compass tick for active route marker/key target.",
    category: "gameplay",
    volume: 0.18,
    maxDurationMs: 300,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "correct_key",
    description: "Short glassy tick or soft sparkle confirming a correct key.",
    category: "feedback",
    volume: 0.3,
    maxDurationMs: 250,
    canOverlap: true,
    respectsMute: true
  },
  {
    id: "retry_key",
    description: "Gentle muted shimmer for supportive retry feedback.",
    category: "feedback",
    volume: 0.22,
    maxDurationMs: 300,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "checkpoint_reached",
    description: "Warm checkpoint bell or flag flutter for reaching a route checkpoint.",
    category: "feedback",
    volume: 0.35,
    maxDurationMs: 800,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "route_complete",
    description: "Warm magical chime or soft route-complete chord.",
    category: "feedback",
    volume: 0.4,
    maxDurationMs: 900,
    canOverlap: false,
    respectsMute: true
  }
];
```

---

## 26. Overlap / Spam Prevention

Keyboard and sequence games can create too many rapid sounds.

Rules:

```text
correct_key may overlap lightly, but should be short
retry_key should not spam repeatedly
checkpoint_reached should not overlap with route_complete
route_complete should not overlap with next_route if too close
active_key_focus should have cooldown
route_start should only play once per route
```

Recommended cooldowns:

```ts
const keyboardExpeditionSoundCooldowns = {
  active_key_focus: 400,
  route_start: 500,
  retry_key: 300,
  checkpoint_reached: 800,
  route_complete: 900
};
```

---

## 27. Accessibility Rules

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
active route marker must still be visually clear
current key target must still be visually clear
correct input must still show visual feedback
retry must still show friendly copy
checkpoint must still show progress card
route complete must still show visual success feedback
save status must still show text
```

---

## 28. Grade-Level Audio Behavior

### K–2

Sounds may be:

```text
slightly warmer
slightly more playful
clearer positive confirmation
gentler retry tone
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
```

Do not force older students into overly childish audio.

---

## 29. Performance Rules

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

## 30. Implementation Notes for Codex

Codex should:

```text
use existing shared sound/mute system if available
avoid creating a separate sound system for Keyboard Expedition
route sound through shared settings
keep Keyboard Expedition sounds short and optional
avoid sound spam during key practice
coordinate with Keyboard Coach and Shared Game Shell
avoid duplicate pause/summary/save sounds
hide raw save errors and avoid error sounds
respect Accessibility / Assist Controls
```

Suggested helper shape:

```ts
function playKeyboardExpeditionSound(event: KeyboardExpeditionSoundEvent): void {
  if (!soundEnabled) return;
  // Use existing shared sound helper if available.
}
```

Do not create a new audio architecture if one already exists.

---

## 31. Testing Checklist

### Sound Toggle

* [ ] Sound toggle disables Keyboard Expedition sounds.
* [ ] Global mute disables Keyboard Expedition sounds.
* [ ] Visual feedback still works with sound off.
* [ ] No sound plays while muted.

### Gameplay Sounds

* [ ] Route start sound is soft.
* [ ] Active key focus sound does not spam.
* [ ] Correct key sound is responsive.
* [ ] Retry sound is gentle.
* [ ] Checkpoint sound is warm and non-loot-based.
* [ ] Route complete sound is satisfying but not casino-like.
* [ ] Next route sound does not clutter.

### Shared System Boundaries

* [ ] Shared Game Shell owns pause sound if already implemented.
* [ ] XP / Round Summary System owns round summary sound.
* [ ] Supabase/summary system owns save-status sound if any.
* [ ] Keyboard Coach owns keyboard guidance sounds if any.
* [ ] Keyboard Expedition does not duplicate shared sounds.

### Accessibility

* [ ] No critical feedback is audio-only.
* [ ] Retry feedback is visible and audible if sound is on.
* [ ] Checkpoint feedback is visible and audible if sound is on.
* [ ] Route complete feedback is visible and audible if sound is on.
* [ ] Sound off mode remains fully playable.
* [ ] Reduced Motion does not create sound conflicts.
* [ ] High Contrast remains visual and does not depend on sound.

### Guardrails

* [ ] No coin sounds.
* [ ] No gem sounds.
* [ ] No cash register sounds.
* [ ] No casino sounds.
* [ ] No jackpot sounds.
* [ ] No treasure chest sounds.
* [ ] No loot unlock sounds.
* [ ] No harsh buzzer.
* [ ] No failure sting.
* [ ] No alarm/siren.
* [ ] No combat sounds.
* [ ] No weapon sounds.
* [ ] No leaderboard fanfare.
* [ ] No shame-based audio.

---

## 32. Acceptance Criteria

Keyboard Expedition sound design is acceptable when:

```text
sound is optional
sound respects global mute and soundEnabled
correct feedback sounds supportive
retry feedback sounds gentle
checkpoint feedback sounds like learning progress, not loot
route complete sounds rewarding without coins/gems/cash
no casino/reward-store sounds are used
no treasure/loot sounds are used
no combat sounds are used
no harsh failure sounds are used
no critical information is audio-only
shared systems are not duplicated
audio does not spam during key practice
game remains fully playable without sound
```

---

## 33. Final Direction

Keyboard Expedition sound should feel like:

```text
soft expedition chimes, gentle route sparkles, friendly key confirmations, warm checkpoint tones, and calm route-completion encouragement.
```

It should not feel like:

```text
a treasure-loot game, casino reward loop, store currency system, combat game, failure alarm, or pressure-heavy typing test.
```

Use sound to support route clarity, keyboard learning, confidence, accessibility, and calm gameplay flow.

````

That closes the core **Keyboard Expedition implementation-support asset package**:

```text
/assets/skills/keyboard-expedition/background.png
/assets/skills/keyboard-expedition/sprite-sheet.png
/assets/skills/keyboard-expedition/ui-state-sheet.png
/assets/skills/keyboard-expedition/interaction-state-diagram.png
/assets/skills/keyboard-expedition/asset-manifest.md
/assets/skills/keyboard-expedition/animation-notes.md
/assets/skills/keyboard-expedition/sound-notes.md
````

The optional cleanup item is:

```text
/assets/skills/keyboard-expedition/reference/README.md
```
