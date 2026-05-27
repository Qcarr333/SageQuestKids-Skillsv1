````markdown
# Target Tracker Adventure Sound Notes

**Game:** Target Tracker Adventure  
**Module:** Sage Quest Kids – Skills  
**File:** `/assets/skills/target-tracker-adventure/sound-notes.md`

**Related Assets:**

```text
/assets/skills/target-tracker-adventure/background.png
/assets/skills/target-tracker-adventure/sprite-sheet.png
/assets/skills/target-tracker-adventure/sprite-sheet-characters.png
/assets/skills/target-tracker-adventure/ui-state-sheet.png
/assets/skills/target-tracker-adventure/interaction-state-diagram.png
/assets/skills/target-tracker-adventure/asset-manifest.md
/assets/skills/target-tracker-adventure/animation-notes.md
````

---

## 1. Purpose

This file defines sound and audio behavior for **Target Tracker Adventure**.

Target Tracker Adventure is a K–5 educational **mouse-movement, cursor tracking, click accuracy, reaction timing, target acquisition, focus, hand-eye coordination, and educational recognition game**.

Core gameplay:

```text
A friendly moving character travels across an adventure course.
The student follows the character with the mouse cursor.
The student tries to keep the cursor inside or near a tracking zone around the character.
As the character moves, it drops learning objects, trail clues, or backpack tokens.
The student clicks the correct dropped learning objects before they fade.
Difficulty gradually increases through speed, object size, object lifetime, distractors, and tracking-zone size.
```

Sound should support the loop:

```text
follow character
→ stay near tracking zone
→ object drops
→ click correct object
→ collect / retry
→ improve
→ summary
```

Sound must be optional. All important feedback must also be visible.

---

## 2. Sound Philosophy

Target Tracker Adventure audio should feel:

```text
friendly
light
adventurous
safe
nature-inspired
supportive
playful but polished
clear
premium K–5 edtech
```

It should not feel:

```text
combat-based
hunting-based
surveillance-based
dangerous
scary
punitive
chaotic
casino-like
shame-based
```

The sound identity should be:

```text
soft nature tones, gentle trail pings, friendly character movement cues, learning-object drop sparkles, warm collect pops, supportive retry shimmers, and calm round-complete chimes.
```

---

## 3. Core Audio Rule

Every sound should clarify one of these moments:

```text
the round started
the character began moving
the cursor is inside the tracking zone
the cursor drifted outside the tracking zone
the character dropped a learning object
an object is active and collectible
the student clicked or tapped
the student collected the correct object
the student clicked a distractor
an object faded or expired
a tracking milestone was reached
difficulty increased
a hint or assist setting changed
the round completed
progress saved or will sync later
```

If a sound does not support understanding, keep it subtle or omit it.

---

## 4. Sound Must Be Optional

Target Tracker Adventure must respect:

```text
soundEnabled
global mute
Shared Game Shell sound toggle
Accessibility / Assist Controls sound setting
browser/device mute behavior
```

If sound is off:

```text
do not play character movement sounds
do not play tracking-zone sounds
do not play object-drop sounds
do not play click sounds
do not play collect sounds
do not play retry sounds
do not play difficulty-ramp sounds
do not play ambience
keep all visual feedback available
```

No important information should be audio-only.

---

## 5. System Ownership Rule

### Target Tracker Adventure owns

```text
character movement cue
tracking-zone inside cue
tracking-zone outside cue
learning object drop sound
object active cue
click input sound
correct object collection sound
incorrect / distractor click sound
missed / expired object sound
tracking milestone sound
difficulty ramp sound
hint sound
game-specific round complete sound if shared version unavailable
optional nature/trail ambience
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
Do not use combat, weapon, enemy, danger, surveillance, casino, theft, or shame audio.
```

---

## 6. Recommended Sound Palette

Use a soft adventure-trail sound palette.

Recommended sound families:

```text
soft footstep tap
gentle trail chime
small leaf rustle
light character movement flutter
friendly tracking-zone pulse
warm learning-object drop sparkle
soft backpack item puff
gentle click tap
correct collect pop
lime success chime
soft retry shimmer
neutral object fade
tracking milestone sparkle
difficulty step glow
warm hint bell
round complete trail chime
quiet outdoor ambience
```

Avoid:

```text
weapon shots
bowstring sounds
gun sounds
sword sounds
trap sounds
monster sounds
predator growls
hunting horns
danger alarms
surveillance beeps
military radar lock-on
cash register
coin pickup
gem sparkle as currency
casino jackpot
slot machine
loot chest open
failure buzzer
sad trombone
angry character sounds
crying sounds
panic sounds
shame sounds
```

Target Tracker Adventure should not sound like a hunting game, combat game, monster chase, casino, theft game, military tracker, or punishment-based reflex test.

---

## 7. Volume Guidelines

All sounds should be soft and secondary to gameplay.

Recommended relative volumes:

```text
Background ambience: 3%–7%
Character movement cue: 4%–8%
Tracking-zone inside cue: 5%–10%
Tracking-zone outside cue: 5%–9%
Learning object drop: 10%–16%
Object active cue: 5%–10%
Click input: 8%–14%
Correct collection: 14%–22%
Incorrect / retry: 8%–14%
Object expired / fade: 5%–10%
Tracking milestone: 12%–20%
Difficulty ramp: 10%–16%
Hint / guide: 12%–20%
Round complete: 20%–30%
Shared summary/save sounds: handled by shared systems when available
```

Avoid sudden loud sounds.

No sound should startle the student.

---

## 8. Optional Background Ambience

### Purpose

Ambience can support the friendly adventure course setting.

### Suggested ambience

```text
very soft outdoor breeze
quiet leaf rustle
gentle creek or waterfall bed
soft trail ambience
light magical adventure shimmer
```

### Rules

Background ambience should:

```text
be optional
respect soundEnabled
loop smoothly if used
stay very quiet
not compete with feedback sounds
not imply danger, survival, predators, monsters, hunting, or combat
```

### MVP Recommendation

Ambience can be omitted for MVP.

If used, keep it extremely subtle.

---

## 9. Character Movement Sound

### Purpose

Gently reinforces that the character is moving.

### Suggested sound

```text
tiny soft footstep
gentle glide
light hop
small flutter
soft hover bob
```

Suggested hook:

```ts
playTargetTrackerSound("character_movement");
```

### Character-specific examples

```text
snail: soft glide / tiny slide
turtle: gentle step
caterpillar: soft squish-step
rabbit: light hop
fox: soft trot
bird: tiny flap
snake: smooth soft slither
dragonfly: light wing flutter
comet: soft magical whoosh
robot drone: quiet friendly hover
```

### Rules

Movement sounds should be optional and extremely subtle.

For MVP, they may be omitted or only played on character start/difficulty changes rather than continuously.

### Avoid

```text
chase music
panic running
predator sounds
aggressive footsteps
monster movement
weapon movement
```

---

## 10. Tracking-Zone Inside Sound

### Purpose

Confirms the student is successfully following the character.

### Suggested sound

```text
soft focus pulse
tiny success tick
gentle tracking chime
```

Suggested hook:

```ts
playTargetTrackerSound("tracking_zone_inside");
```

### Rules

This should not play every frame.

Use milestone-based or rate-limited feedback:

```text
first entering tracking zone
5 seconds of successful tracking
10 seconds of successful tracking
new best follow streak
high tracking accuracy milestone
```

### Avoid

```text
constant beeping
radar tracking
military lock-on
surveillance ping
weapon aim tone
```

---

## 11. Tracking-Zone Outside Sound

### Purpose

Gently tells the student the cursor has drifted too far from the character.

### Suggested sound

```text
soft guidance shimmer
quiet gentle nudge tone
subtle purple retry cue
```

Suggested hook:

```ts
playTargetTrackerSound("tracking_zone_outside");
```

### Rules

This should be supportive, not punitive.

Use sparingly to avoid frustration.

### Avoid

```text
alarm
buzzer
danger warning
failure sound
red alert
shame cue
```

---

## 12. Learning Object Drop Sound

### Purpose

Signals that the character dropped a learning object.

### Suggested sound

```text
soft backpack puff
learning token sparkle
trail clue chime
gentle object appear pop
```

Suggested hook:

```ts
playTargetTrackerSound("object_drop");
```

### Rules

This should feel like a clue or learning object appeared.

### Avoid

```text
coin drop
cash sound
loot drop
treasure sound
stealing cue
trap set sound
danger cue
```

---

## 13. Object Active Cue

### Purpose

Optional cue that a dropped object is active and ready to click.

### Suggested sound

```text
quiet object glow
soft target-ready tick
gentle trail marker ping
```

Suggested hook:

```ts
playTargetTrackerSound("object_active");
```

### Rules

Use sparingly, especially when multiple objects appear.

Avoid audio clutter.

---

## 14. Click Input Sound

### Purpose

Confirms that a click or tap registered.

### Suggested sound

```text
soft click tap
gentle touch pop
small pointer tap
```

Suggested hook:

```ts
playTargetTrackerSound("click_input");
```

### Rules

Click input should be subtle.

The correct collection sound should carry the main reward.

### Avoid

```text
weapon trigger
punch impact
cash register tap
harsh button clack
```

---

## 15. Correct Object Collection Sound

### Purpose

Confirms correct educational recognition and successful collection.

### Suggested sound

```text
warm collect pop
lime success chime
friendly sparkle
soft trail clue collected tone
```

Suggested hook:

```ts
playTargetTrackerSound("correct_collect");
```

### Visual copy may say

```text
Collected!
Nice click!
Great tracking!
Correct object!
Keep following!
```

### Rules

Correct collection should feel satisfying but not like currency, gambling, theft, loot, or combat.

### Avoid

```text
coin pickup
cash register
gem reward as currency
jackpot
slot-machine win
loot chest
enemy hit
weapon impact
```

---

## 16. Incorrect / Distractor Click Sound

### Purpose

Supports retry after clicking an incorrect object or distractor.

### Suggested sound

```text
soft purple retry shimmer
quiet “try again” tone
gentle object wobble tone
```

Suggested hook:

```ts
playTargetTrackerSound("gentle_retry");
```

### Visual copy may say

```text
Try the next object.
Almost — look for the matching one.
Keep following the character.
New object coming up!
```

### Rules

This should sound supportive, not punitive.

### Avoid

```text
wrong-answer buzzer
failure sting
sad trombone
Game Over sound
danger alarm
shame cue
```

No XP should be deducted for retries.

---

## 17. Missed / Expired Object Sound

### Purpose

Optional soft cue when an object fades or expires.

### Suggested sound

```text
soft neutral fade
quiet dissolve shimmer
gentle object fade tone
```

Suggested hook:

```ts
playTargetTrackerSound("object_expired");
```

### Visual copy may say

```text
Watch for the next object.
Keep following!
Another clue is coming.
```

### Rules

Expiration should not feel like failure.

### Avoid

```text
buzzer
alarm
timer panic
failure cue
red warning sound
```

---

## 18. Tracking Milestone Sound

### Purpose

Rewards cursor-follow skill and sustained focus.

### Suggested sound

```text
small tracking sparkle
gentle focus streak chime
warm path-follow tone
```

Suggested hook:

```ts
playTargetTrackerSound("tracking_milestone");
```

### Example milestones

```text
5 seconds inside tracking zone
10 seconds inside tracking zone
new best follow streak
high tracking accuracy
improvement over previous best
```

### Rules

Milestone sounds should feel like skill growth, not currency or public ranking.

### Avoid

```text
jackpot
coin shower
leaderboard fanfare
crowd roar
casino win
```

---

## 19. Difficulty Ramp Sound

### Purpose

Signals that the round has become slightly more challenging.

### Suggested sound

```text
soft speed-up shimmer
warm next-step chime
gentle challenge cue
```

Suggested hook:

```ts
playTargetTrackerSound("difficulty_ramp");
```

### Difficulty events may include

```text
character speed increases
object size decreases
object lifetime shortens
distractors appear
tracking zone shrinks
movement complexity increases
drop frequency increases
```

### Rules

Difficulty ramp should feel encouraging.

### Avoid

```text
danger warning
red alert
panic countdown
threatening alarm
combat escalation
```

---

## 20. Hint / Guide Sound

### Purpose

Indicates private support.

### Suggested sound

```text
warm hint bell
soft guide chime
gentle trail cue
```

Suggested hook:

```ts
playTargetTrackerSound("hint_guide");
```

### Hint examples

```text
highlight correct object
enlarge next object
slow character
enlarge tracking zone
show objective reminder
reduce distractors
extend object lifetime
reduce movement
show path cue
```

### Rules

Hint sound should be private and supportive.

### Avoid

```text
Easy Mode sound
Weak Mode cue
penalty warning
public assist fanfare
remedial cue
```

---

## 21. Assist Toggle Sound

Assist toggle sounds should be owned by Accessibility / Assist Controls if available.

### If Target Tracker Adventure needs a local fallback

Suggested sound:

```text
soft setting toggle
gentle assist chime
small supportive click
```

Suggested hook:

```ts
playTargetTrackerSound("assist_toggle");
```

### Rules

Assist should never sound like a penalty or reduced achievement.

Avoid:

```text
penalty sound
lower-score warning
bad-clicker sound
shame cue
```

---

## 22. Round Complete Sound

Round completion should be handled by XP / Round Summary System if available.

If no shared sound exists, use:

```text
warm trail-complete chime
soft learning-complete chord
friendly adventure success tone
```

Suggested hook:

```ts
playTargetTrackerSound("round_complete");
```

Avoid:

```text
jackpot
coin shower
loot chest
leaderboard fanfare
combat victory
enemy defeat
```

---

## 23. Supabase Save / Sync Sounds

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

## 24. Sound Event Map

Recommended game-specific sound events:

```ts
type TargetTrackerSoundEvent =
  | "round_start"
  | "character_movement"
  | "tracking_zone_inside"
  | "tracking_zone_outside"
  | "object_drop"
  | "object_active"
  | "click_input"
  | "correct_collect"
  | "gentle_retry"
  | "object_expired"
  | "tracking_milestone"
  | "difficulty_ramp"
  | "hint_guide"
  | "assist_toggle"
  | "round_complete";
```

Optional future events:

```ts
type TargetTrackerOptionalSoundEvent =
  | "character_direction_change"
  | "character_speed_up"
  | "character_happy"
  | "character_surprised"
  | "object_hover"
  | "object_hint_highlight"
  | "tracking_zone_resize"
  | "follow_streak_best"
  | "practice_no_timer_enabled"
  | "reduced_movement_enabled"
  | "high_contrast_enabled";
```

---

## 25. Suggested Sound Config

```ts
type TargetTrackerSoundConfig = {
  soundEnabled: boolean;
  ambienceEnabled: boolean;
  characterCueEnabled: boolean;
  trackingCueEnabled: boolean;
  objectCueEnabled: boolean;
  clickCueEnabled: boolean;
  collectCueEnabled: boolean;
  retryCueEnabled: boolean;
  milestoneCueEnabled: boolean;
  hintCueEnabled: boolean;

  volume: number;
  ambienceVolume: number;
  characterVolume: number;
  trackingVolume: number;
  objectVolume: number;
  clickVolume: number;
  collectVolume: number;
  feedbackVolume: number;
  uiVolume: number;
};
```

Recommended default:

```ts
const targetTrackerSoundDefaults: TargetTrackerSoundConfig = {
  soundEnabled: true,
  ambienceEnabled: false,
  characterCueEnabled: false,
  trackingCueEnabled: true,
  objectCueEnabled: true,
  clickCueEnabled: true,
  collectCueEnabled: true,
  retryCueEnabled: true,
  milestoneCueEnabled: true,
  hintCueEnabled: true,

  volume: 0.45,
  ambienceVolume: 0.05,
  characterVolume: 0.06,
  trackingVolume: 0.1,
  objectVolume: 0.14,
  clickVolume: 0.12,
  collectVolume: 0.22,
  feedbackVolume: 0.18,
  uiVolume: 0.14
};
```

---

## 26. Suggested Sound Definitions

```ts
type TargetTrackerSoundDefinition = {
  id: TargetTrackerSoundEvent;
  description: string;
  category:
    | "character"
    | "tracking"
    | "object"
    | "click"
    | "feedback"
    | "ui"
    | "ambient";
  volume: number;
  maxDurationMs: number;
  canOverlap: boolean;
  respectsMute: boolean;
};
```

Example:

```ts
const targetTrackerSoundDefinitions: TargetTrackerSoundDefinition[] = [
  {
    id: "object_drop",
    description: "Soft trail clue chime when the character drops a learning object.",
    category: "object",
    volume: 0.14,
    maxDurationMs: 300,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "click_input",
    description: "Small pointer tap confirming a click or tap was registered.",
    category: "click",
    volume: 0.12,
    maxDurationMs: 180,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "correct_collect",
    description: "Warm collect pop confirming the correct learning object was selected.",
    category: "feedback",
    volume: 0.22,
    maxDurationMs: 420,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "gentle_retry",
    description: "Soft retry shimmer for incorrect objects, distractors, empty clicks, or expired objects.",
    category: "feedback",
    volume: 0.13,
    maxDurationMs: 420,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "tracking_milestone",
    description: "Small focus-streak chime for sustained cursor tracking.",
    category: "tracking",
    volume: 0.18,
    maxDurationMs: 500,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "difficulty_ramp",
    description: "Gentle challenge cue when speed, object size, lifetime, distractors, or tracking-zone size changes.",
    category: "ui",
    volume: 0.14,
    maxDurationMs: 500,
    canOverlap: false,
    respectsMute: true
  }
];
```

---

## 27. Overlap / Spam Prevention

Because this game includes continuous cursor tracking and frequent object drops, audio must be rate-limited.

Rules:

```text
character_movement should usually be disabled by default or very sparse
tracking_zone_inside should not play continuously
tracking_zone_outside should be rate-limited and gentle
object_drop should play once per meaningful drop
object_active should be sparse or disabled if many objects appear
click_input should play once per click/tap
correct_collect should play once per correct object
gentle_retry should play once per incorrect click or major miss moment
object_expired should be quiet and optional
tracking_milestone should only play on meaningful milestones
difficulty_ramp should play only when the challenge changes
hint_guide should not spam if hint is tapped repeatedly
round_complete should not duplicate shared summary sounds
pause/resume should not duplicate Shared Game Shell sounds
save-status should not duplicate shared summary/save sounds
```

Recommended cooldowns:

```ts
const targetTrackerSoundCooldowns = {
  round_start: 800,
  character_movement: 1200,
  tracking_zone_inside: 1500,
  tracking_zone_outside: 1800,
  object_drop: 300,
  object_active: 700,
  click_input: 80,
  correct_collect: 250,
  gentle_retry: 700,
  object_expired: 700,
  tracking_milestone: 1200,
  difficulty_ramp: 1500,
  hint_guide: 900,
  assist_toggle: 350,
  round_complete: 1200
};
```

---

## 28. Accessibility Rules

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
no danger sounds
no combat sounds
no weapon sounds
no hunting sounds
no predator sounds
no monster sounds
no surveillance sounds
no military lock-on sounds
no casino sounds
no theft/stealing sounds
no rapid repeated audio
```

For students with sound off:

```text
character movement must still be visually clear
tracking-zone feedback must still be visually clear
object drops must still be visually clear
correct collection must still be visually clear
incorrect / distractor feedback must still be visually clear
object expiration must still be visually clear
difficulty ramp must still be visually clear
hints must still be visually clear
round completion must still show visual summary
save status must still show text
```

---

## 29. Reduced Motion and Sound

Reduced Motion primarily affects visuals, but audio should also avoid implying intense movement.

When Reduced Motion is on:

```text
avoid fast whooshes
avoid long motion sweeps
avoid repeated movement flutter sounds
avoid intense speed-up sounds
avoid audio tied to removed visual motion
keep sounds short and clean
```

Reduced Motion should not automatically mute sound.

Sound On/Off remains controlled separately.

---

## 30. High Contrast and Sound

High Contrast does not require a different sound set.

However:

```text
all high-contrast feedback must remain visible without sound
sound may reinforce but never replace visual state
```

---

## 31. Grade-Level Audio Behavior

### K–2

Sounds may be:

```text
slightly warmer
slightly clearer
more playful but still calm
more obvious collect confirmation
gentler retry cue
less frequent tracking-zone outside cue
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

## 32. Sound Behavior by Game State

### Ready / Setup

Sound is mostly:

```text
soft ambience if enabled
round start chime
small character-ready cue
```

### Character Follow State

Sound may include:

```text
sparse character movement cue
tracking-zone inside milestone
tracking-zone outside guidance
```

### Object Drop State

Sound may include:

```text
object_drop
object_active
```

### Click / Collection State

Sound may include:

```text
click_input
correct_collect
gentle_retry
object_expired
```

### Difficulty Ramp State

Sound may include:

```text
difficulty_ramp
tracking_milestone
```

### Assist State

Sound may include:

```text
assist_toggle
hint_guide
```

### Summary State

Sound should mostly be handled by:

```text
XP / Round Summary System
Supabase save-status UI
Shared Game Shell
```

---

## 33. Miss / Retry Sound Behavior

When the student clicks an incorrect object, distractor, empty space, or an object expires:

```text
play gentle_retry or object_expired
show soft purple retry shimmer or neutral fade
quietly update accuracy / attempts
offer next object opportunity
continue round
```

Do not play:

```text
buzzer
wrong-answer sound
danger sound
panic sound
failure sting
Game Over sound
sad trombone
angry character sound
shame sound
```

This is a retry moment, not punishment.

---

## 34. Implementation Notes for Codex

Codex should:

```text
reuse existing shared sound/mute helper if available
avoid creating a separate sound architecture
route sound through shared settings
keep sounds short and optional
prevent tracking/object/click sound spam
coordinate with Shared Game Shell
avoid duplicate pause/summary/save sounds
respect Accessibility / Assist Controls
respect Reduced Motion and Sound settings separately
avoid harsh error sounds
hide raw save errors
```

Suggested helper shape:

```ts
function playTargetTrackerSound(event: TargetTrackerSoundEvent): void {
  if (!soundEnabled) return;
  // Use shared sound helper if available.
}
```

Do not block character movement, cursor tracking, object drops, click validation, round progress, or save behavior on audio playback.

---

## 35. Testing Checklist

### Sound Toggle

* [ ] Sound toggle disables Target Tracker Adventure sounds.
* [ ] Global mute disables Target Tracker Adventure sounds.
* [ ] Visual feedback still works with sound off.
* [ ] No sound plays while muted.

### Character / Tracking

* [ ] Character movement sounds are subtle or disabled by default.
* [ ] Tracking-zone inside sound does not spam.
* [ ] Tracking-zone outside sound is supportive and rate-limited.
* [ ] Tracking milestone sound feels positive but not currency-like.
* [ ] No radar, military, or surveillance lock-on sounds.

### Object Drop / Collection

* [ ] Object drop sound feels like a learning clue, not loot.
* [ ] Object active cue is quiet or omitted when crowded.
* [ ] Click input sound is subtle.
* [ ] Correct collection sound is satisfying but not coin/cash/loot-like.
* [ ] Incorrect/distractor sound is supportive, not punitive.
* [ ] Expired object sound is neutral and gentle.

### Difficulty / Assist

* [ ] Difficulty ramp sound feels encouraging.
* [ ] Difficulty ramp sound does not feel like danger.
* [ ] Hint sound feels private and supportive.
* [ ] Assist toggle sound does not imply penalty.
* [ ] Reduced Motion avoids intense movement audio.

### Shared Systems

* [ ] Shared Game Shell owns pause/resume if available.
* [ ] XP / Round Summary System owns round complete if available.
* [ ] Supabase/summary UI owns save-status sounds if available.
* [ ] Target Tracker Adventure does not duplicate shared sounds.

### Guardrails

* [ ] No cash register sounds.
* [ ] No coin sounds.
* [ ] No gem/casino sounds.
* [ ] No slot-machine sounds.
* [ ] No loot chest sounds.
* [ ] No weapon sounds.
* [ ] No bow/gun/sword sounds.
* [ ] No trap sounds.
* [ ] No predator sounds.
* [ ] No monster sounds.
* [ ] No hunting horns.
* [ ] No danger alarms.
* [ ] No surveillance beeps.
* [ ] No military lock-on sounds.
* [ ] No loud buzzer.
* [ ] No failure sting.
* [ ] No sad trombone.
* [ ] No angry character sounds.
* [ ] No crying sounds.
* [ ] No panic sounds.
* [ ] No shame-based audio.

---

## 36. Acceptance Criteria

Target Tracker Adventure sound design is acceptable when:

```text
sound is optional
sound respects mute and soundEnabled
character-follow cues are subtle
tracking-zone cues are rate-limited
object drops are clear but not loot-like
correct collection feels satisfying
misses feel recoverable and non-punitive
difficulty ramp sounds encouraging
hint sounds private and supportive
shared systems are not duplicated
reduced motion avoids intense movement audio
no combat, hunting, enemy, danger, surveillance, casino, theft, or shame sounds are used
game remains fully playable without sound
```

---

## 37. Final Direction

Target Tracker Adventure sound should feel like:

```text
soft nature tones, gentle trail pings, friendly character movement cues, learning-object drop sparkles, warm collect pops, supportive retry shimmers, and calm round-complete chimes.
```

It should not feel like:

```text
a hunting game, combat targeting game, enemy tracking game, monster chase, theft game, weapon aiming game, military targeting simulator, casino reward loop, or punishment-based reflex test.
```

Use sound to support **cursor control, character following, click accuracy, reaction timing, target acquisition, educational recognition, accessibility, and confidence-building progress**.

```
```
