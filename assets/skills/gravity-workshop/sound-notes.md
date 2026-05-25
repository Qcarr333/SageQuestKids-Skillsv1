````markdown
# Gravity Workshop Sound Notes

**Game:** Gravity Workshop  
**Module:** Sage Quest Kids – Skills  
**File:** `/assets/skills/gravity-workshop/sound-notes.md`

**Related Assets:**

```text
/assets/skills/gravity-workshop/background.png
/assets/skills/gravity-workshop/sprite-sheet.png
/assets/skills/gravity-workshop/ui-state-sheet.png
/assets/skills/gravity-workshop/interaction-state-diagram.png
/assets/skills/gravity-workshop/asset-manifest.md
/assets/skills/gravity-workshop/animation-notes.md
````

---

## 1. Purpose

This file defines sound and audio behavior for **Gravity Workshop**.

Gravity Workshop is a K–5 educational **physics builder sandbox** game where students:

```text
receive randomized shape pieces
drag and place shapes into a 2D sandbox
stack, balance, support, redirect, or bridge objects
use Freeze mode to build safely
test structures using Low Gravity or Earth Gravity
observe falling, rolling, tipping, wobbling, collisions, support, and stability
revise their build after gentle retry feedback
complete goal-based physics challenges
```

Sound should support the core learning loop:

```text
Build in Freeze mode
→ Place shapes
→ Validate placement
→ Simulate gravity
→ Observe physics
→ Succeed or adjust
→ Try again supportively
```

Sound must be optional. All critical feedback must also be visible.

---

## 2. Sound Philosophy

Gravity Workshop audio should feel:

```text
curious
scientific
hands-on
safe
playful
inventive
gentle
polished
experimental
K–5 appropriate
```

It should not feel:

```text
destructive
dangerous
punishing
combat-like
space-battle themed
scary
alarm-based
failure-focused
adult-engineering-heavy
casino-like
```

The sound identity should be:

```text
soft workshop clicks, friendly block snaps, gentle gravity hums, light rolling sounds, calm stability chimes, and supportive retry shimmers.
```

---

## 3. Core Audio Rule

Every sound should clarify one of these moments:

```text
a shape was selected
a shape was placed
a placement was valid
a placement was blocked gently
gravity mode changed
simulation started
an object rolled, tipped, balanced, or settled
the goal was reached
the structure needs adjustment
a hint is active
the round completed
progress saved or will sync later
```

If a sound does not support understanding, keep it subtle or omit it.

---

## 4. Sound Must Be Optional

Gravity Workshop must respect:

```text
soundEnabled
global mute
Shared Game Shell sound toggle
Accessibility / Assist Controls sound setting
browser/device mute behavior
```

If sound is off:

```text
do not play gameplay sounds
do not play placement sounds
do not play gravity mode sounds
do not play simulation sounds
do not play success sounds
do not play retry sounds
do not play ambience
keep all visual feedback available
```

No important information should be audio-only.

---

## 5. System Ownership Rule

### Gravity Workshop owns

```text
shape select sound
shape drag start sound
valid placement sound
blocked placement sound
inventory count update sound
gravity Freeze mode sound
gravity Low mode sound
gravity Earth mode sound
simulate start sound
object rolling sound
object tipping / wobble sound
soft collision sound
stable structure sound
goal reached sound
gentle retry sound
hint / guide sound
reset build sound
replay simulation sound
adjust build sound
optional workshop ambience
```

### Shared Game Shell owns

```text
pause sound if any
resume sound if any
navigation/back sound if any
sound toggle behavior
```

### Accessibility / Assist Controls owns

```text
assist toggle sound if any
preference saved sound if any
sound on/off setting
```

### XP / Round Summary System owns

```text
round summary reveal sound
XP progress sound
level progress sound
Play Again / Return to Gaming button sounds
save-status sound where applicable
```

### Supabase Progress Layer owns

```text
save result status
sync-later status
fail-soft save behavior
```

Important:

```text
Do not create duplicate shared sounds.
Do not show Keyboard Coach.
Do not show a keyboard panel.
Do not use harsh failure audio.
Do not use destructive crash audio.
```

---

## 6. Recommended Sound Palette

Use a light magical STEM workshop sound palette.

Recommended sound families:

```text
soft wooden block tap
gentle plastic shape click
friendly magnetic snap
quiet inventory tick
soft gravity shimmer
calm low-gravity float tone
warm Earth-gravity hum
light rolling sound
gentle wobble cue
soft collision puff
stable structure chime
goal reached chime
supportive retry shimmer
warm hint bell
soft reset tap
quiet replay swoosh
safe workshop ambience
```

Avoid:

```text
explosions
crashes
shattering glass
destructive impacts
danger alarms
sirens
warning buzzers
harsh failure stings
sad trombone
weapon sounds
laser sounds
missiles
combat hits
rocket launch sounds
black hole rumble
scary space ambience
cash register
coin pickup
gem sparkle
casino jackpot
slot machine
loot chest open
leaderboard fanfare
crowd roar
shame-based sounds
```

Gravity Workshop should not sound like a destruction simulator, casino, combat game, scary space game, or punishment-based test.

---

## 7. Volume Guidelines

All sounds should be soft and secondary to gameplay.

Recommended relative volumes:

```text
Background ambience: 4%–8%
Shape select: 8%–14%
Drag start: 6%–12%
Valid placement: 12%–18%
Blocked placement: 10%–16%
Inventory update: 6%–12%
Gravity mode change: 14%–22%
Simulate start: 16%–24%
Rolling: 6%–12%
Wobble / tipping cue: 8%–14%
Soft collision: 8%–14%
Stable structure: 18%–28%
Goal reached: 20%–30%
Gentle retry: 12%–18%
Hint / guide: 14%–22%
Reset / replay / adjust build: 10%–18%
Round complete: handled by shared XP / Round Summary System
Save status: handled by shared summary/save UI
```

Avoid sudden loud sounds.

No sound should startle the student.

---

## 8. Optional Background Ambience

### Purpose

Ambience can support the friendly invention-lab setting.

### Suggested ambience

```text
very soft workshop room tone
gentle science-lab hum
quiet magical gravity shimmer
soft tabletop activity ambience
light air/spacey texture without danger
```

### Rules

Background ambience should:

```text
be optional
respect soundEnabled
loop smoothly if used
stay very quiet
not compete with feedback sounds
not imply danger, destruction, combat, black holes, alarms, or space survival
```

### MVP Recommendation

Ambience can be omitted for MVP.

If used, keep it extremely subtle.

---

## 9. Shape Selection Sound

### Purpose

Confirms that the student selected a tool from the randomized inventory.

### Suggested sound

```text
soft block tap
gentle plastic click
light inventory tick
```

Suggested hook:

```ts
playGravityWorkshopSound("shape_select");
```

### Rules

Shape selection should sound clear but not like success or failure.

Avoid:

```text
weapon pickup
power-up fanfare
loot pickup
coin/gem sound
```

---

## 10. Drag Start Sound

### Purpose

Confirms that a draggable shape has been picked up.

### Suggested sound

```text
soft lift tap
tiny workshop click
gentle grab sound
```

Suggested hook:

```ts
playGravityWorkshopSound("drag_start");
```

### MVP Recommendation

Optional. Visual feedback may be enough.

### Avoid

```text
mechanical claw sound
heavy machinery sound
alarm or warning tone
```

---

## 11. Valid Placement Sound

### Purpose

Confirms that a shape was placed successfully in the sandbox.

### Suggested sound

```text
friendly snap
soft magnetic click
gentle block settle
small support tap
```

Suggested hook:

```ts
playGravityWorkshopSound("placement_valid");
```

### Rules

This should be satisfying but small.

It confirms placement, not puzzle success.

### Avoid

```text
jackpot
coin pickup
major success fanfare
combat lock-on
```

---

## 12. Blocked Placement Sound

### Purpose

Gently explains that the object cannot be placed there.

This includes general placement restrictions and the **No Goal-Spoof Placement Rule**.

### Suggested sound

```text
soft lavender nudge
gentle blocked-placement shimmer
quiet “try elsewhere” tone
```

Suggested hook:

```ts
playGravityWorkshopSound("placement_blocked");
```

### Student-facing copy may say

```text
Try placing it inside the build area.
Move it away from the obstacle.
Place it farther back so your build can solve the challenge.
Start outside the goal zone. Build a way to reach it.
```

### Rules

Blocked placement should not sound punitive.

### Avoid

```text
buzzer
alarm
red alert
failure sting
wrong-answer sound
shame cue
```

Do not use audio that implies the student did something bad.

---

## 13. Inventory Count Update Sound

### Purpose

Confirms that a piece count changed after placement, removal, or reset.

### Suggested sound

```text
quiet counter tick
soft tray click
tiny inventory tap
```

Suggested hook:

```ts
playGravityWorkshopSound("inventory_update");
```

### Rules

Use sparingly.

Do not play repeatedly if several counts update at once.

### Avoid

```text
cash register
coin counter
shop inventory sound
loot bag sound
```

---

## 14. Gravity Mode Sounds

Gravity mode is central to the revised game.

### Freeze Mode

Suggested sound:

```text
soft crystalline freeze chime
quiet pause shimmer
gentle stillness tone
```

Suggested hook:

```ts
playGravityWorkshopSound("gravity_freeze");
```

Meaning:

```text
Build mode is safe.
Objects will not fall.
```

Avoid scary ice cracking or danger freeze sounds.

### Low Gravity Mode

Suggested sound:

```text
soft floating shimmer
gentle upward airy tone
slow gravity hum
```

Suggested hook:

```ts
playGravityWorkshopSound("gravity_low");
```

Meaning:

```text
Objects float or fall slowly.
This supports experimentation.
```

Avoid alien/space-danger sounds.

### Earth Gravity Mode

Suggested sound:

```text
warm gravity-on hum
gentle downward pull tone
soft experiment-start chime
```

Suggested hook:

```ts
playGravityWorkshopSound("gravity_earth");
```

Meaning:

```text
Normal simulation is active.
Objects may fall, roll, tip, collide, balance, or settle.
```

Avoid alarms, rocket launch, or danger tones.

---

## 15. Simulate Start Sound

### Purpose

Signals transition from building to testing.

### Suggested sound

```text
short science-start chime
soft gravity pulse
gentle experiment begin tone
```

Suggested hook:

```ts
playGravityWorkshopSound("simulate_start");
```

### Rules

Simulation start should feel exciting but calm.

Avoid:

```text
rocket launch countdown
battle start sound
danger alarm
explosion wind-up
```

---

## 16. Object Rolling Sound

### Purpose

Optional subtle cue when a ball or round object rolls.

### Suggested sound

```text
soft rolling wood/plastic sound
quiet marble roll
gentle tabletop roll
```

Suggested hook:

```ts
playGravityWorkshopSound("object_rolling");
```

### Rules

Use very softly and rate-limit.

Avoid continuous loud rolling loops.

---

## 17. Object Falling Sound

### Purpose

Optional subtle cue when an object begins falling or settling.

### Suggested sound

```text
soft falling whoosh
tiny air movement cue
gentle drop tone
```

Suggested hook:

```ts
playGravityWorkshopSound("object_falling");
```

### Rules

Use sparingly.

Avoid making falling sound dangerous.

### Avoid

```text
crash
scream
impact boom
danger whoosh
```

---

## 18. Wobble / Tipping Sound

### Purpose

Indicates instability in a supportive way.

### Suggested sound

```text
gentle wobble tick
soft balance creak
light tilt cue
```

Suggested hook:

```ts
playGravityWorkshopSound("object_wobble");
```

### Rules

Wobble should suggest observation, not failure.

Avoid:

```text
cracking structure sound
danger alarm
collapse warning
scary creak
```

---

## 19. Soft Collision Sound

### Purpose

Confirms objects touched or bumped during simulation.

### Suggested sound

```text
soft block bump
gentle plastic tap
small padded collision puff
```

Suggested hook:

```ts
playGravityWorkshopSound("soft_collision");
```

### Rules

Collisions should sound safe and non-destructive.

Avoid:

```text
crash
explosion
shattering
metal impact
destruction sound
```

---

## 20. Stable Structure Sound

### Purpose

Confirms that a build stayed stable for the required time or condition.

### Suggested sound

```text
calm stability chime
soft lime success tone
gentle support-lock sparkle
```

Suggested hook:

```ts
playGravityWorkshopSound("stable_structure");
```

### Visual copy

```text
Stable build!
Your design worked!
```

### Avoid

```text
jackpot
coin burst
loot reward
leaderboard fanfare
```

This is learning progress, not currency.

---

## 21. Goal Reached Sound

### Purpose

Confirms that the structure solved the puzzle goal.

### Suggested sound

```text
warm goal reached chime
soft science success chord
friendly experiment complete tone
```

Suggested hook:

```ts
playGravityWorkshopSound("goal_reached");
```

### Visual copy

```text
Goal reached!
You tested gravity like an engineer!
```

### Avoid

```text
cash register
casino win
treasure fanfare
crowd roar
```

---

## 22. Gentle Retry Sound

### Purpose

Supports revision after an unstable build or missed goal.

### Suggested sound

```text
soft retry shimmer
gentle purple nudge
quiet “try again” tone
```

Suggested hook:

```ts
playGravityWorkshopSound("gentle_retry");
```

### Visual copy

```text
Try another idea.
Almost — add support and test again.
Your shape tipped when gravity turned on.
Try a wider base.
```

### Rules

Retry should be calm, non-punitive, and encouraging.

### Avoid

```text
wrong-answer buzzer
failure sting
Game Over sound
sad trombone
alarm
destructive crash
```

Failure is experimental feedback, not punishment.

---

## 23. Hint / Guide Sound

### Purpose

Indicates private support.

### Suggested sound

```text
warm hint bell
soft guide chime
gentle gold sparkle
```

Suggested hook:

```ts
playGravityWorkshopSound("hint_guide");
```

### Hint examples

```text
Try a wider base.
A triangle can help support a beam.
Place the ball farther back and build a path to the goal.
Try Low Gravity to compare the motion.
```

### Rules

Hint sound should be supportive and private.

### Avoid

```text
Easy Mode sound
Weak Mode cue
penalty sound
lower-score warning
public assist fanfare
```

---

## 24. Reset Sound

### Purpose

Confirms that the build was reset.

### Suggested sound

```text
soft reset tap
gentle tray refresh
quiet workshop reset tone
```

Suggested hook:

```ts
playGravityWorkshopSound("reset_build");
```

### Avoid

```text
failure reset sound
erasing-progress warning
alarm
```

Reset is part of experimentation.

---

## 25. Replay Sound

### Purpose

Confirms that the previous simulation will replay.

### Suggested sound

```text
soft rewind sweep
gentle replay tap
quiet loopback chime
```

Suggested hook:

```ts
playGravityWorkshopSound("replay_simulation");
```

### Avoid

```text
loud rewind tape
glitch effect
hacker rewind
```

---

## 26. Adjust Build Sound

### Purpose

Confirms transition from simulation back to editable Freeze mode.

### Suggested sound

```text
soft return-to-build chime
gentle freeze-ready tone
quiet edit-mode tap
```

Suggested hook:

```ts
playGravityWorkshopSound("adjust_build");
```

### Meaning

```text
Physics pauses.
Gravity returns to Freeze.
Objects become editable again.
```

---

## 27. Pause / Resume Sounds

Pause and resume should be owned by Shared Game Shell if already implemented.

### If Gravity Workshop needs local fallback

Pause sound:

```text
soft pause tap
quiet stillness tone
```

Resume sound:

```text
soft resume chime
gentle motion-ready tone
```

Suggested hooks:

```ts
playGravityWorkshopSound("pause");
playGravityWorkshopSound("resume");
```

Avoid duplicating Shared Game Shell sounds.

---

## 28. Round Complete Sound

Round completion should be handled by XP / Round Summary System if available.

If no shared sound exists, use:

```text
warm STEM success chime
soft experiment-complete chord
gentle workshop celebration tone
```

Suggested hook:

```ts
playGravityWorkshopSound("round_complete");
```

Avoid:

```text
jackpot
coin shower
loot chest
leaderboard fanfare
crowd applause pressure
```

---

## 29. Supabase Save / Sync Sounds

Save-status sounds should be handled by shared summary/save UI where possible.

Student-facing statuses:

```text
Progress saved.
Progress will sync when available.
```

### Progress saved

Suggested sound:

```text
soft confirmation chime
quiet check tone
```

### Sync later

Suggested sound:

```text
neutral cloud-sync tone
gentle soft notification
```

Avoid:

```text
database error sound
failure alarm
critical error alert
progress lost cue
```

Save failure is fail-soft and should not sound scary.

---

## 30. Sound Event Map

Recommended game-specific sound events:

```ts
type GravityWorkshopSoundEvent =
  | "shape_select"
  | "drag_start"
  | "placement_valid"
  | "placement_blocked"
  | "inventory_update"
  | "gravity_freeze"
  | "gravity_low"
  | "gravity_earth"
  | "simulate_start"
  | "object_rolling"
  | "object_falling"
  | "object_wobble"
  | "soft_collision"
  | "stable_structure"
  | "goal_reached"
  | "gentle_retry"
  | "hint_guide"
  | "reset_build"
  | "replay_simulation"
  | "adjust_build"
  | "pause"
  | "resume"
  | "round_complete";
```

Optional future events:

```ts
type GravityWorkshopOptionalSoundEvent =
  | "target_highlight"
  | "valid_build_area_highlight"
  | "no_goal_buffer_highlight"
  | "stability_hint"
  | "low_gravity_comparison"
  | "support_suggestion"
  | "rotate_shape"
  | "remove_shape"
  | "piece_returned_to_inventory"
  | "stability_meter_full"
  | "switch_activated"
  | "bridge_holds"
  | "fragile_object_protected";
```

---

## 31. Suggested Sound Config

```ts
type GravityWorkshopSoundConfig = {
  soundEnabled: boolean;
  ambienceEnabled: boolean;
  placementCueEnabled: boolean;
  gravityCueEnabled: boolean;
  physicsMotionCueEnabled: boolean;
  successCueEnabled: boolean;
  retryCueEnabled: boolean;
  hintCueEnabled: boolean;

  volume: number;
  ambienceVolume: number;
  placementVolume: number;
  gravityVolume: number;
  motionVolume: number;
  feedbackVolume: number;
  uiVolume: number;
};
```

Recommended default:

```ts
const gravityWorkshopSoundDefaults: GravityWorkshopSoundConfig = {
  soundEnabled: true,
  ambienceEnabled: false,
  placementCueEnabled: true,
  gravityCueEnabled: true,
  physicsMotionCueEnabled: true,
  successCueEnabled: true,
  retryCueEnabled: true,
  hintCueEnabled: true,

  volume: 0.45,
  ambienceVolume: 0.05,
  placementVolume: 0.16,
  gravityVolume: 0.2,
  motionVolume: 0.1,
  feedbackVolume: 0.26,
  uiVolume: 0.18
};
```

---

## 32. Suggested Sound Definitions

```ts
type GravityWorkshopSoundDefinition = {
  id: GravityWorkshopSoundEvent;
  description: string;
  category: "placement" | "gravity" | "motion" | "feedback" | "ui" | "ambient";
  volume: number;
  maxDurationMs: number;
  canOverlap: boolean;
  respectsMute: boolean;
};
```

Example:

```ts
const gravityWorkshopSoundDefinitions: GravityWorkshopSoundDefinition[] = [
  {
    id: "shape_select",
    description: "Soft inventory tap confirming a shape was selected.",
    category: "placement",
    volume: 0.12,
    maxDurationMs: 220,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "placement_valid",
    description: "Friendly snap confirming a shape was placed successfully.",
    category: "placement",
    volume: 0.16,
    maxDurationMs: 280,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "placement_blocked",
    description: "Soft nudge for blocked placement, including goal-proximity restrictions.",
    category: "placement",
    volume: 0.14,
    maxDurationMs: 350,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "gravity_freeze",
    description: "Gentle stillness tone for Freeze build mode.",
    category: "gravity",
    volume: 0.18,
    maxDurationMs: 450,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "gravity_low",
    description: "Soft floating shimmer for Low Gravity mode.",
    category: "gravity",
    volume: 0.18,
    maxDurationMs: 500,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "gravity_earth",
    description: "Warm gravity-on hum for Earth Gravity mode.",
    category: "gravity",
    volume: 0.2,
    maxDurationMs: 500,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "simulate_start",
    description: "Short experiment-start chime when simulation begins.",
    category: "ui",
    volume: 0.22,
    maxDurationMs: 600,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "stable_structure",
    description: "Calm success chime when a structure remains stable.",
    category: "feedback",
    volume: 0.26,
    maxDurationMs: 650,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "goal_reached",
    description: "Warm goal-reached chime for completed puzzle goals.",
    category: "feedback",
    volume: 0.28,
    maxDurationMs: 750,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "gentle_retry",
    description: "Soft retry shimmer for unstable or incomplete builds.",
    category: "feedback",
    volume: 0.16,
    maxDurationMs: 450,
    canOverlap: false,
    respectsMute: true
  }
];
```

---

## 33. Overlap / Spam Prevention

Physics games can create too many sounds.

Rules:

```text
shape_select should not spam when tapping the same item repeatedly
drag_start should play once per drag
placement_valid should play once per committed placement
placement_blocked should be cooldown-limited
inventory_update should not play for every visual count frame
gravity mode sound should play once per mode change
simulate_start should play once per simulation start
object_rolling should be soft, optional, and loop-limited
object_wobble should be cooldown-limited
soft_collision should be heavily rate-limited
stable_structure should not overlap with goal_reached if too close
gentle_retry should play once per failed attempt
hint_guide should not spam if hint is tapped repeatedly
pause/resume should not duplicate shared shell sounds
round_complete should not duplicate shared summary sounds
```

Recommended cooldowns:

```ts
const gravityWorkshopSoundCooldowns = {
  shape_select: 160,
  drag_start: 250,
  placement_valid: 250,
  placement_blocked: 700,
  inventory_update: 300,
  gravity_freeze: 600,
  gravity_low: 600,
  gravity_earth: 600,
  simulate_start: 800,
  object_rolling: 1200,
  object_falling: 900,
  object_wobble: 900,
  soft_collision: 350,
  stable_structure: 900,
  goal_reached: 1000,
  gentle_retry: 1000,
  hint_guide: 900,
  reset_build: 600,
  replay_simulation: 700,
  adjust_build: 600,
  pause: 300,
  resume: 300,
  round_complete: 1200
};
```

---

## 34. Accessibility Rules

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
no destructive crash sounds
no combat sounds
no casino sounds
no rapid repeated audio
```

For students with sound off:

```text
shape selection must still be visually clear
placement validation must still be visually clear
gravity mode must still be visually clear
simulation start must still be visually clear
stability and retry must still be visually clear
hints must still be visually clear
round completion must still show visual summary
save status must still show text
```

---

## 35. Reduced Motion and Sound

Reduced Motion primarily affects visuals, but sound should also avoid implying intense movement.

When Reduced Motion is on:

```text
avoid rapid repeated collision sounds
avoid looping rolling sounds
avoid wobble spam
avoid long float shimmer loops
avoid audio tied to removed particles
keep sounds short and clean
```

Reduced Motion should not automatically mute sound.

Sound On/Off remains controlled separately.

---

## 36. High Contrast and Sound

High Contrast does not require a different sound set.

However:

```text
all high-contrast feedback must remain visible without sound
sound may reinforce but never replace visual state
```

---

## 37. Grade-Level Audio Behavior

### K–2

Sounds may be:

```text
slightly warmer
slightly clearer
more playful but still calm
more obvious placement confirmation
gentler retry cue
```

Avoid too many sounds.

### 3rd–5th

Sounds should be:

```text
cleaner
less babyish
less frequent
more polished
more focused on state confirmation
```

Older students should not feel like the audio is made only for very young children.

---

## 38. Sound Behavior by Gravity Mode

### Freeze

Sound is mostly:

```text
placement clicks
inventory taps
edit controls
soft stillness cue
```

Avoid motion sounds because physics is not active.

### Low Gravity

Sound may include:

```text
soft float shimmer
slower, quieter rolling/falling cues
gentle comparison tone
```

Avoid making Low Gravity sound like space danger.

### Earth Gravity

Sound may include:

```text
simulation start
rolling/falling cues
soft collision
wobble cue
stable success
gentle retry
```

Avoid destructive crash sound even when builds fail.

---

## 39. No Goal-Spoof Rule Sound Behavior

When a student attempts to place a goal-triggering object too close to the target:

```text
play placement_blocked
show visual boundary
show supportive copy
return object to valid preview or inventory
```

Do not play:

```text
alarm
buzzer
wrong sound
cheating sound
failure sting
```

This is a placement boundary, not a discipline moment.

---

## 40. Implementation Notes for Codex

Codex should:

```text
reuse existing shared sound/mute helper if available
avoid creating a separate sound architecture
route sound through shared settings
keep sounds short and optional
prevent collision/physics audio spam
coordinate with Shared Game Shell
avoid duplicate pause/summary/save sounds
respect Accessibility / Assist Controls
hide raw save errors
avoid harsh error sounds
```

Suggested helper shape:

```ts
function playGravityWorkshopSound(event: GravityWorkshopSoundEvent): void {
  if (!soundEnabled) return;
  // Use shared sound helper if available.
}
```

Do not block physics or validation on audio playback.

---

## 41. Testing Checklist

### Sound Toggle

* [ ] Sound toggle disables Gravity Workshop sounds.
* [ ] Global mute disables Gravity Workshop sounds.
* [ ] Visual feedback still works with sound off.
* [ ] No sound plays while muted.

### Build / Placement

* [ ] Shape select sound is soft.
* [ ] Drag start sound does not spam.
* [ ] Valid placement sound is friendly and small.
* [ ] Blocked placement sound is gentle.
* [ ] No Goal-Spoof placement block uses supportive sound.
* [ ] Inventory count update does not sound like currency.

### Gravity Modes

* [ ] Freeze mode has calm build-mode cue.
* [ ] Low Gravity has gentle float cue.
* [ ] Earth Gravity has warm gravity-on cue.
* [ ] Gravity mode sounds do not imply danger.
* [ ] Gravity mode sounds do not spam.

### Simulation

* [ ] Simulate start sound is calm.
* [ ] Rolling sounds are optional and soft.
* [ ] Falling sounds are non-scary.
* [ ] Wobble sounds are supportive, not alarming.
* [ ] Collision sounds are soft and rate-limited.
* [ ] No destructive crash sounds play.

### Success / Retry

* [ ] Stable structure sound is positive but not jackpot-like.
* [ ] Goal reached sound is educational, not casino-like.
* [ ] Gentle retry sound is supportive, not punitive.
* [ ] Hint sound feels private and supportive.
* [ ] Reset/replay/adjust build sounds support experimentation.

### Shared Systems

* [ ] Shared Game Shell owns pause/resume if available.
* [ ] XP / Round Summary System owns round complete if available.
* [ ] Supabase/summary UI owns save-status sounds if available.
* [ ] Gravity Workshop does not duplicate shared sounds.

### Accessibility

* [ ] No critical feedback is audio-only.
* [ ] Reduced Motion does not create sound conflicts.
* [ ] High Contrast does not depend on sound.
* [ ] Sound off mode remains fully playable.
* [ ] Assist settings do not trigger penalty sounds.

### Guardrails

* [ ] No explosions.
* [ ] No destructive crashes.
* [ ] No shattering.
* [ ] No danger alarms.
* [ ] No sirens.
* [ ] No harsh buzzers.
* [ ] No failure stings.
* [ ] No sad trombone.
* [ ] No weapon sounds.
* [ ] No laser sounds.
* [ ] No missile sounds.
* [ ] No combat sounds.
* [ ] No rocket launch sounds.
* [ ] No scary black-hole rumble.
* [ ] No scary space ambience.
* [ ] No cash register.
* [ ] No coin sounds.
* [ ] No gem sounds.
* [ ] No casino sounds.
* [ ] No jackpot sounds.
* [ ] No slot-machine sounds.
* [ ] No loot chest sounds.
* [ ] No leaderboard fanfare.
* [ ] No crowd pressure.
* [ ] No shame-based audio.

---

## 42. Acceptance Criteria

Gravity Workshop sound design is acceptable when:

```text
sound is optional
sound respects mute and soundEnabled
shape selection is gently confirmed
placement is gently confirmed
blocked placement is supportive
No Goal-Spoof placement blocks do not sound punitive
gravity modes have distinct calm cues
simulation start is clear
physics motion sounds are soft and rate-limited
collision sounds are non-destructive
success sounds positive but not casino-like
retry sounds supportive and non-punitive
hints sound private and helpful
shared systems are not duplicated
no destructive crash audio is used
no combat/scary/casino/shame sounds are used
game remains fully playable without sound
```

---

## 43. Final Direction

Gravity Workshop sound should feel like:

```text
soft workshop clicks, friendly block snaps, gentle gravity hums, light rolling sounds, calm stability chimes, and supportive retry shimmers.
```

It should not feel like:

```text
a destruction simulator, space combat game, scary black-hole scene, adult physics dashboard, casino reward loop, or punishment-based failure test.
```

Use sound to support **building, placement clarity, gravity experimentation, simulation observation, stability, gentle retry, accessibility, and the build-test-revise loop**.

````
