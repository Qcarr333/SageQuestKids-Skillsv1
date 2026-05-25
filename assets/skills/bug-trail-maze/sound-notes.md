````markdown
# Bug Trail Maze Sound Notes

**Game:** Bug Trail Maze  
**Module:** Sage Quest Kids – Skills  
**File:** `/assets/skills/bug-trail-maze/sound-notes.md`  
**Related Assets:**

```text
/assets/skills/bug-trail-maze/background.png
/assets/skills/bug-trail-maze/sprite-sheet.png
/assets/skills/bug-trail-maze/ui-state-sheet.png
/assets/skills/bug-trail-maze/interaction-state-diagram.png
/assets/skills/bug-trail-maze/asset-manifest.md
/assets/skills/bug-trail-maze/animation-notes.md
````

**Related Shared Systems:**

```text
Shared Game Shell
Accessibility / Assist Controls
XP / Round Summary System
Supabase Progress Layer
```

---

## 1. Purpose

This file defines sound and audio behavior for the Sage Quest Kids Skills game **Bug Trail Maze**.

Bug Trail Maze is a K–5 educational mouse-control and pointer-tracking game where students guide a friendly bug through gentle garden trails, hover checkpoints, click targets, and smooth maze paths.

Sound should support:

```text
trail start
active trail guidance
pointer-on-path confirmation
hover checkpoint progress
checkpoint completion
click target readiness
click success
off-path recovery
goal reached / trail complete
next trail loading
pause / resume
assist changes
round completion
save status
```

Sound should never be required to understand gameplay.

All important feedback must also be visible.

---

## 2. Sound Philosophy

Bug Trail Maze audio should feel:

```text
magical
calm
friendly
nature-based
gentle
supportive
kid-safe
precision-focused
non-punitive
non-combat
non-casino
```

It should not feel:

```text
scary
stressful
combat-like
bug-smashing based
trap-based
maze-horror based
racing-based
casino-like
loot-based
leaderboard-driven
shaming
overstimulating
```

The sound identity should be:

```text
soft garden chimes, gentle leaf taps, friendly bug movement sounds, calm hover tones, soft guide-light sparkles, and supportive trail-completion feedback.
```

---

## 3. Core Audio Rule

Sound should clarify pointer control, not distract from mouse movement.

Every sound should help answer one of these questions:

```text
Did the trail start?
Am I on the active trail?
Did I reach the checkpoint?
Should I hover here?
Did I hold steady long enough?
Should I click this target?
Did my click count?
Did I move off the path?
How do I return to the path?
Did I complete the trail?
Did my progress save?
```

If a sound does not clarify one of those moments, keep it very subtle or omit it.

---

## 4. Sound Must Be Optional

Bug Trail Maze must respect:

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
do not play pointer-feedback sounds
do not play hover sounds
do not play click sounds
do not play background ambience
keep all visual feedback available
```

No critical information should be audio-only.

---

## 5. System Ownership Rule

Bug Trail Maze owns game-specific sound hooks.

Shared systems own shared sound/status behavior.

### Bug Trail Maze owns

```text
trail start sound
active trail cue sound
pointer-on-path sound if used
near-edge soft cue if used
hover checkpoint start sound
hover progress sound if used
checkpoint complete sound
click target active sound
click success sound
click retry sound
off-path soft recovery sound
return-to-path sound
goal reached sound
next trail sound
optional bug garden ambience
```

### Shared Game Shell owns

```text
pause modal sound if any
resume sound if any
shared sound toggle behavior
navigation/back sound if any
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
Bug Trail Maze validates pointer movement, hover control, click targets, and path accuracy.
This is a mouse-control game.
Do not show Keyboard Coach.
Do not show a keyboard panel.
Off-path behavior is recoverable and fail-soft.
Sound is supportive, not required.
Assist settings never reduce XP.
Save failure is fail-soft.
Clicking is pointer accuracy practice, not bug-smashing or combat.
```

---

## 6. Recommended Sound Palette

Use a light magical garden palette.

Recommended sound families:

```text
soft leaf tap
gentle garden chime
quiet firefly sparkle
warm checkpoint tone
soft hover hum
friendly bug chirp
light dew-drop tone
calm path-glow shimmer
gentle guide-light twinkle
soft success bloom
neutral sync status tone
```

Avoid:

```text
cash register
coin pickup
gem burst
casino jackpot
slot machine
loot chest open
leaderboard fanfare
crowd roar
race finish horn
alarm
siren
harsh wrong-answer buzzer
failure sting
combat hit
weapon sound
bug squash sound
scary insect sound
trap snap
danger beep
maze-horror ambience
```

Bug Trail Maze should not sound like a casino, store, combat game, scary maze, bug-smashing game, race, or leaderboard event.

---

## 7. Volume Guidelines

All Bug Trail Maze sounds should be soft and secondary to gameplay.

Recommended relative volume:

```text
Background ambience: 5%–10%
Trail start: 15%–25%
Active trail cue: 8%–18%
Pointer-on-path cue: 5%–12%
Hover checkpoint start: 15%–25%
Hover progress tone: 5%–12%
Checkpoint complete: 25%–35%
Click target active: 10%–18%
Click success: 20%–35%
Click retry: 12%–22%
Off-path recovery: 12%–22%
Return-to-path: 15%–25%
Goal reached: 30%–45%
Pause / Resume: 15%–25%
Round complete: handled by shared XP / Round Summary System
Save status: handled by shared XP / Round Summary System or Supabase status UI
```

Avoid sudden loud sounds.

No sound should startle the student.

---

## 8. Background Ambience

### Purpose

Optional ambience can support the magical bug-garden theme.

### Suggested Sound

```text
very soft garden night ambience
quiet firefly shimmer
gentle leaf rustle
soft meadow room tone
subtle magical path hum
```

### Rules

Background ambience should:

```text
be optional
respect soundEnabled
loop smoothly if used
stay very quiet
not compete with pointer feedback
not mask hover or click feedback
not imply danger or maze horror
not include scary insects
not include chase/race energy
```

### MVP Recommendation

For MVP, ambience can be omitted.

If used, keep it extremely subtle.

---

## 9. Start / Ready State Sounds

### Start Screen

Optional:

```text
soft UI hover
soft UI click
gentle garden shimmer
quiet bug-friendly chirp
```

### Start Trail

When the student selects Start Trail:

```text
short garden chime
soft trail-glow tone
friendly guide-light twinkle
```

Suggested hook:

```ts
playBugTrailMazeSound("trail_start");
```

### Avoid

Do not use:

```text
race horn
alarm
trap activation
battle start sound
scary maze sting
bug panic sound
```

The trail should begin calmly.

---

## 10. Active Trail Cue Sound

### Purpose

Active trail sound can help reinforce that the student is following the correct route.

### Suggested Sound

```text
soft path-glow shimmer
quiet leaf glide
gentle guide-light tick
subtle garden sparkle
```

Suggested hook:

```ts
playBugTrailMazeSound("active_trail_cue");
```

### Rules

Active trail cue should be:

```text
optional
soft
not continuous unless extremely subtle
not distracting
not required for gameplay
not used when sound is off
not too frequent
```

### Avoid

Do not use:

```text
loud beeping
warning tone
racing engine
countdown tick
high-pressure timing sound
```

---

## 11. Pointer-On-Path Sound

### Purpose

Pointer-on-path sound can confirm smooth tracking, especially for younger students.

### Suggested Sound

```text
tiny leaf tick
soft teal confirmation tap
quiet path-follow shimmer
gentle bug step sound
```

Suggested hook:

```ts
playBugTrailMazeSound("pointer_on_path");
```

### Rules

Use sparingly.

Do not play every frame.

Do not play constantly while pointer is on the trail.

Recommended use:

```text
play only when returning to path
play only when entering an active segment
play only when a meaningful segment checkpoint is reached
```

### Accessibility Note

Audio should not be the only cue for on-path status.

The active trail, bug position, and path glow must remain visually clear.

---

## 12. Near-Path-Edge Cue Sound

### Purpose

A very soft cue may help students notice that they are near the trail edge.

### Suggested Sound

```text
soft lavender nudge
quiet leaf brush
gentle edge shimmer
```

Suggested hook:

```ts
playBugTrailMazeSound("near_path_edge");
```

### Rules

This cue should be:

```text
optional
very quiet
cooldown-limited
supportive
not scary
not alarm-like
```

### Avoid

Do not use:

```text
danger beep
alarm
red-alert sound
buzzing error
trap sound
```

Near-edge feedback is guidance, not punishment.

---

## 13. Hover Checkpoint Start Sound

### Purpose

Hover checkpoint start sound indicates that the student should hold steady.

### Suggested Sound

```text
soft checkpoint chime
gentle flower-ring tone
quiet hover-ready bloom
```

Suggested hook:

```ts
playBugTrailMazeSound("hover_checkpoint_start");
```

### Visual Copy

```text
Hold steady.
```

### Rules

Sound should be clear but calm.

Do not make hover feel stressful or strict.

---

## 14. Hover Progress Sound

### Purpose

Hover progress sound can reinforce steady control while the hover ring fills.

### Suggested Sound

```text
very soft sustained hover hum
gentle ring fill shimmer
quiet warm progress tone
```

Suggested hook:

```ts
playBugTrailMazeSound("hover_progress");
```

### Rules

Use sparingly.

For MVP, this can be omitted.

If included:

```text
keep it very quiet
fade it out quickly
do not loop loudly
do not make it sound like a bomb timer
do not play if sound is off
```

### Avoid

Do not use:

```text
timer tick
pressure countdown
alarm rise
danger hum
tense suspense sound
```

Hover control should feel steady and safe.

---

## 15. Checkpoint Complete Sound

### Purpose

Checkpoint complete sound confirms the student held steady or passed the checkpoint successfully.

### Suggested Sound

```text
soft lime chime
gentle flower sparkle
warm checkpoint bloom
friendly garden bell
```

Suggested hook:

```ts
playBugTrailMazeSound("checkpoint_complete");
```

### Visual Copy

```text
Nice control!
Checkpoint reached.
```

### Rules

Checkpoint complete should feel encouraging but not overblown.

### Avoid

Do not use:

```text
coin pickup
gem chime
cash reward
jackpot sound
loot sound
leaderboard fanfare
crowd cheer
```

Checkpoint completion is motor-skill progress, not loot or public competition.

---

## 16. Click Target Active Sound

### Purpose

Click target active sound tells the student a friendly pointer-accuracy target is ready.

### Suggested Sound

```text
soft leaf pop
gentle target bloom
quiet flower-ready tone
```

Suggested hook:

```ts
playBugTrailMazeSound("click_target_active");
```

### Visual Copy

```text
Click the glowing leaf.
```

### Rules

Use a gentle cue.

Do not make the target feel like combat.

### Avoid

Do not use:

```text
gun cocking
weapon aim
military lock-on
combat target sound
enemy alert
```

Clicking is pointer accuracy practice, not combat.

---

## 17. Click Success Sound

### Purpose

Click success sound confirms a successful pointer-accuracy click.

### Suggested Sound

```text
soft leaf chime
gentle sparkle pop
warm success tap
small garden bloom
```

Suggested hook:

```ts
playBugTrailMazeSound("click_success");
```

### Visual Copy

```text
Great click!
```

### Rules

Click success should feel satisfying and supportive.

### Avoid

Do not use:

```text
bug squash
hit marker
combat hit
coin pickup
cash reward
jackpot sparkle
slot-machine sound
```

A successful click is skill progress, not bug-smashing, combat, or currency.

---

## 18. Click Retry Sound

### Purpose

Click retry sound gently indicates that the click did not land inside the target.

### Suggested Sound

```text
soft purple nudge
gentle leaf wobble
quiet retry shimmer
```

Suggested hook:

```ts
playBugTrailMazeSound("click_retry");
```

### Visual Copy

```text
Try the glowing target again.
Keep going.
```

### Rules

Click retry should be:

```text
brief
soft
non-punitive
less energetic than success
clearly not a failure buzzer
```

### Avoid

Do not use:

```text
wrong-answer buzzer
failure sting
red-alert beep
sad trombone
laughing sound
Game Over sound
```

Retry is support, not failure.

---

## 19. Off-Path Recovery Sound

### Purpose

Off-path recovery sound should help the student return to the trail calmly.

### Suggested Sound

```text
soft purple shimmer
gentle guide-light twinkle
quiet leaf-rustle nudge
friendly keep-going tone
```

Suggested hook:

```ts
playBugTrailMazeSound("off_path_recovery");
```

### Visual Copy

```text
Almost — guide the bug back to the trail.
Keep going.
Try the glowing path.
```

### Rules

Off-path sound should be:

```text
gentle
brief
non-punitive
not scary
not alarm-like
not shame-based
```

### Avoid

Do not use:

```text
alarm
siren
danger beep
failure sting
wrong-answer buzzer
trap snap
bug hurt sound
Game Over tone
```

Off-path behavior is recoverable and fail-soft.

---

## 20. Return-To-Path Sound

### Purpose

Return-to-path sound confirms recovery.

### Suggested Sound

```text
soft teal chime
gentle path rejoin tone
small guide-light sparkle
```

Suggested hook:

```ts
playBugTrailMazeSound("return_to_path");
```

### Visual Copy

```text
Great — keep guiding!
```

### Rules

Return-to-path sound should feel positive, not like recovering from failure.

Avoid comparison or penalty audio.

---

## 21. Goal Reached / Trail Complete Sound

### Purpose

Trail complete sound is the main positive audio moment.

### Suggested Sound

```text
warm garden completion chime
soft magical flower bloom
gentle upward chord
friendly bug celebration tone
```

Suggested hook:

```ts
playBugTrailMazeSound("trail_complete");
```

### Visual Copy

```text
Trail complete!
Great guiding!
You helped the bug reach the garden.
```

### Rules

Trail complete should feel:

```text
satisfying
encouraging
short
non-casino
non-racing
non-combat
non-loot-based
not public-performance based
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
race finish horn
crowd roar
public applause pressure
combat victory blast
```

Trail completion is skill growth, not loot, racing, combat, or public competition.

---

## 22. Next Trail Sound

### Purpose

Next trail sound transitions from a completed trail into the next trail challenge.

### Suggested Sound

```text
soft path reset shimmer
small guide-light sweep
quiet garden transition tone
```

Suggested hook:

```ts
playBugTrailMazeSound("next_trail");
```

### Rules

Keep this subtle.

If trail complete already played a sound, next-trail sound may be skipped to avoid clutter.

---

## 23. Pause / Resume Sounds

### Pause

Suggested sound:

```text
soft UI pause click
small trail settle
```

Suggested hook:

```ts
playBugTrailMazeSound("pause");
```

### Resume

Suggested sound:

```text
soft resume chime
small path-ready tone
```

Suggested hook:

```ts
playBugTrailMazeSound("resume");
```

### Rules

Pause/resume sounds should be owned by Shared Game Shell if already implemented there.

Do not duplicate shared pause sounds inside Bug Trail Maze.

If Shared Game Shell already handles pause/resume audio, Bug Trail Maze should not play a second sound.

---

## 24. Assist Settings Sounds

Assist setting sounds should be owned by Accessibility / Assist Controls where possible.

If Bug Trail Maze reacts to assist changes, optional game-specific sound may be:

```text
soft toggle tick
quiet support chime
gentle path-adjust tone
```

Suggested hooks:

```ts
playAssistSound("setting_changed");
playAssistSound("preference_saved");
```

Do not play separate Bug Trail Maze sounds if shared assist controls already handle them.

### Avoid

Do not use:

```text
mode downgrade sound
penalty sound
warning sound
Easy Mode sound
Bad Control cue
remedial cue
```

Assist settings are normal support controls and never reduce XP.

---

## 25. Reduced Motion and Sound

Reduced Motion primarily affects visuals, but it can also reduce audio intensity if needed.

When Reduced Motion is on:

```text
keep sounds short
avoid rapid repeated sounds
avoid audio tied to removed particles
avoid pulsing/repeating audio
avoid looping shimmer sounds
keep guide-light cues optional and gentle
```

Reduced Motion should not mute the game automatically.

Sound On/Off remains controlled by sound settings.

---

## 26. High Contrast and Sound

High Contrast does not require a sound change.

However:

```text
all high contrast feedback must remain visually clear without sound
sound may reinforce but never replace visual state
```

---

## 27. Wider Trail and Larger Target Sound Behavior

Wider Trail and Larger Targets should not sound like penalties or easier/lower-status modes.

Allowed:

```text
soft support chime
gentle path-widen tone
quiet target-bloom tone
```

Avoid:

```text
lower-score sound
warning sound
failure cue
public assist indicator sound
penalty tone
```

These settings are supportive and private.

---

## 28. Slower Guide Sound Behavior

When Slower Guide is enabled:

```text
guide-related sounds should slow with guide timing if needed
audio cadence should match visual cadence
do not add penalty sounds
do not imply lower score
do not label as Easy Mode
```

Slower Guide supports pointer practice and never reduces XP.

---

## 29. Extra Path Glow / Checkpoint Hint Sounds

Extra Path Glow and Show Checkpoint Hints may use a subtle supportive sound if needed.

Allowed:

```text
soft guide-light twinkle
gentle hint chime
quiet path cue
```

Avoid:

```text
warning sound
penalty sound
remedial cue
public hint indicator
```

Hints should remain supportive and private.

---

## 30. Practice Without Timer Sound Behavior

Practice Without Timer should not sound like a penalty or downgrade.

Allowed:

```text
calm practice-mode chime
soft setting confirmation
gentle relaxed path tone
```

Avoid:

```text
score penalty sound
warning sound
reduced XP sound
public assist cue
```

Practice Without Timer is a support setting, not a lower-status mode.

---

## 31. Round End / Summary Sounds

Round end and summary sounds should be handled by XP / Round Summary System.

Bug Trail Maze may trigger:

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

Bug Trail Maze should not duplicate the summary success sound.

---

## 32. Supabase Save / Sync Sounds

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

## 33. Sound Event Map

Recommended Bug Trail Maze game-specific sound events:

```ts
type BugTrailMazeSoundEvent =
  | "trail_start"
  | "active_trail_cue"
  | "pointer_on_path"
  | "near_path_edge"
  | "hover_checkpoint_start"
  | "hover_progress"
  | "checkpoint_complete"
  | "click_target_active"
  | "click_success"
  | "click_retry"
  | "off_path_recovery"
  | "return_to_path"
  | "trail_complete"
  | "next_trail"
  | "pause"
  | "resume";
```

Optional future events:

```ts
type BugTrailMazeOptionalSoundEvent =
  | "trail_rendered"
  | "checkpoint_hint"
  | "guide_light_visible"
  | "assist_applied"
  | "wider_trail_applied"
  | "larger_targets_applied"
  | "slower_guide_applied"
  | "extra_path_glow_applied"
  | "practice_without_timer_applied"
  | "reduced_motion_applied"
  | "high_contrast_applied";
```

---

## 34. Suggested Sound Config

```ts
type BugTrailMazeSoundConfig = {
  soundEnabled: boolean;
  ambienceEnabled: boolean;
  guideCueEnabled: boolean;
  hoverToneEnabled: boolean;
  volume: number;
  ambienceVolume: number;
  guideCueVolume: number;
  feedbackVolume: number;
  uiVolume: number;
};
```

Recommended default:

```ts
const bugTrailMazeSoundDefaults: BugTrailMazeSoundConfig = {
  soundEnabled: true,
  ambienceEnabled: false,
  guideCueEnabled: true,
  hoverToneEnabled: false,
  volume: 0.45,
  ambienceVolume: 0.06,
  guideCueVolume: 0.14,
  feedbackVolume: 0.32,
  uiVolume: 0.24
};
```

---

## 35. Suggested Sound Metadata

```ts
type BugTrailMazeSoundDefinition = {
  id: BugTrailMazeSoundEvent;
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
const bugTrailMazeSoundDefinitions: BugTrailMazeSoundDefinition[] = [
  {
    id: "trail_start",
    description: "Short garden chime when a trail round begins.",
    category: "ui",
    volume: 0.24,
    maxDurationMs: 700,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "active_trail_cue",
    description: "Soft path-glow shimmer that reinforces the active trail.",
    category: "gameplay",
    volume: 0.14,
    maxDurationMs: 300,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "hover_checkpoint_start",
    description: "Gentle flower-ring tone when a hover checkpoint activates.",
    category: "gameplay",
    volume: 0.22,
    maxDurationMs: 400,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "checkpoint_complete",
    description: "Soft lime chime confirming checkpoint completion.",
    category: "feedback",
    volume: 0.32,
    maxDurationMs: 450,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "click_success",
    description: "Soft leaf chime confirming a successful click target.",
    category: "feedback",
    volume: 0.3,
    maxDurationMs: 350,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "off_path_recovery",
    description: "Gentle guide-light twinkle for off-path recovery guidance.",
    category: "feedback",
    volume: 0.2,
    maxDurationMs: 400,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "return_to_path",
    description: "Soft teal chime confirming the student returned to the path.",
    category: "feedback",
    volume: 0.22,
    maxDurationMs: 300,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "trail_complete",
    description: "Warm garden completion chime for completed trail.",
    category: "feedback",
    volume: 0.4,
    maxDurationMs: 900,
    canOverlap: false,
    respectsMute: true
  }
];
```

---

## 36. Overlap / Spam Prevention

Pointer games can create too many rapid sounds.

Rules:

```text
active_trail_cue should not stack
pointer_on_path should not play every frame
near_path_edge should have a long cooldown
hover_progress should not loop loudly
click_retry should not spam repeatedly
off_path_recovery should not spam repeatedly
trail_complete should not overlap with next_trail if too close
pause/resume should not duplicate shared shell sounds
```

Recommended cooldowns:

```ts
const bugTrailMazeSoundCooldowns = {
  active_trail_cue: 600,
  pointer_on_path: 800,
  near_path_edge: 1200,
  hover_checkpoint_start: 600,
  checkpoint_complete: 500,
  click_target_active: 600,
  click_success: 300,
  click_retry: 500,
  off_path_recovery: 1200,
  return_to_path: 600,
  trail_complete: 900,
  next_trail: 700
};
```

---

## 37. Accessibility Rules

Sound must support accessibility.

Requirements:

```text
sound is optional
guide cue is optional
hover tone is optional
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
active trail must still be visually clear
bug position must still be visually clear
checkpoint must still be visually clear
hover progress must still be visually clear
click target must still be visually clear
off-path recovery must still show visible support copy
trail complete must still show visual success feedback
save status must still show text
```

---

## 38. Grade-Level Audio Behavior

### K–2

Sounds may be:

```text
slightly warmer
slightly more playful
clearer checkpoint confirmation
gentler retry tone
more obvious guide-light support
```

Avoid overloading with too many sounds.

### 3rd–5th

Sounds should be:

```text
slightly cleaner
less babyish
less frequent
more polished
more focused on pointer control confirmation
```

Do not force older students into overly childish audio.

---

## 39. Performance Rules

Audio should be lightweight and pointer-safe.

Avoid:

```text
large audio files
many simultaneous loops
long background tracks
audio decoding during gameplay
uncontrolled overlapping sounds
sounds that trigger every pointer frame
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
keep pointer-tracking math independent from audio playback
```

---

## 40. Implementation Notes for Codex

Codex should:

```text
use existing shared sound/mute system if available
avoid creating a separate sound system for Bug Trail Maze
route sound through shared settings
keep Bug Trail Maze sounds short and optional
avoid sound spam during pointer tracking
coordinate with Shared Game Shell
avoid duplicate pause/summary/save sounds
hide raw save errors and avoid error sounds
respect Accessibility / Assist Controls
```

Suggested helper shape:

```ts
function playBugTrailMazeSound(event: BugTrailMazeSoundEvent): void {
  if (!soundEnabled) return;
  // Use existing shared sound helper if available.
}
```

Do not create a new audio architecture if one already exists.

---

## 41. Testing Checklist

### Sound Toggle

* [ ] Sound toggle disables Bug Trail Maze sounds.
* [ ] Global mute disables Bug Trail Maze sounds.
* [ ] Visual feedback still works with sound off.
* [ ] No sound plays while muted.

### Trail / Pointer Sounds

* [ ] Trail start sound is soft.
* [ ] Active trail cue is gentle if used.
* [ ] Pointer-on-path cue does not spam.
* [ ] Near-path-edge cue does not sound like an alarm.
* [ ] Off-path recovery sound is supportive.
* [ ] Return-to-path sound confirms recovery gently.

### Hover / Click Sounds

* [ ] Hover checkpoint start sound is calm.
* [ ] Hover progress sound is optional and very quiet if used.
* [ ] Checkpoint complete sound is positive.
* [ ] Click target active sound is non-combat.
* [ ] Click success sound is satisfying but not casino-like.
* [ ] Click retry sound is gentle.
* [ ] No bug-smashing sounds appear.

### Goal / Trail Complete

* [ ] Trail complete sound is positive.
* [ ] Trail complete sound is not a jackpot.
* [ ] Trail complete sound is not a race finish.
* [ ] Next trail sound does not clutter.

### Shared System Boundaries

* [ ] Shared Game Shell owns pause sound if already implemented.
* [ ] XP / Round Summary System owns round summary sound.
* [ ] Supabase/summary system owns save-status sound if any.
* [ ] Bug Trail Maze does not duplicate shared sounds.

### Accessibility

* [ ] No critical feedback is audio-only.
* [ ] On-path/off-path feedback is visible and audible if sound is on.
* [ ] Hover checkpoint feedback is visible and audible if sound is on.
* [ ] Click feedback is visible and audible if sound is on.
* [ ] Trail completion feedback is visible and audible if sound is on.
* [ ] Sound off mode remains fully playable.
* [ ] Reduced Motion does not create sound conflicts.
* [ ] High Contrast remains visual and does not depend on sound.
* [ ] Wider Trail, Larger Targets, Slower Guide, Extra Path Glow, Practice Without Timer, and Reduced Simultaneous Targets do not trigger penalty sounds.

### Guardrails

* [ ] No coin sounds.
* [ ] No gem sounds.
* [ ] No cash register sounds.
* [ ] No casino sounds.
* [ ] No jackpot sounds.
* [ ] No loot chest sounds.
* [ ] No shop unlock sounds.
* [ ] No leaderboard fanfare.
* [ ] No race finish horn.
* [ ] No public applause pressure.
* [ ] No crowd roar.
* [ ] No harsh buzzer.
* [ ] No failure sting.
* [ ] No alarm/siren.
* [ ] No combat sounds.
* [ ] No weapon sounds.
* [ ] No bug-squash sounds.
* [ ] No scary insect sounds.
* [ ] No trap sounds.
* [ ] No maze-horror ambience.
* [ ] No shame-based audio.

---

## 42. Acceptance Criteria

Bug Trail Maze sound design is acceptable when:

```text
sound is optional
sound respects global mute and soundEnabled
active trail cues are gentle and optional
hover checkpoint sounds are calm and supportive
checkpoint completion sounds positive but not casino-like
click target sounds are non-combat and non-bug-smashing
click retry sounds are gentle
off-path recovery sounds supportive, not punitive
return-to-path sounds positive
trail completion sounds rewarding without coins/gems/cash
no casino/reward-store sounds are used
no loot/store sounds are used
no leaderboard/race/crowd pressure sounds are used
no combat sounds are used
no scary maze/trap sounds are used
no bug-smashing sounds are used
no harsh failure sounds are used
no critical information is audio-only
shared systems are not duplicated
audio does not spam during pointer tracking
game remains fully playable without sound
```

---

## 43. Final Direction

Bug Trail Maze sound should feel like:

```text
soft garden chimes, gentle leaf taps, friendly bug movement cues, calm hover tones, guide-light sparkles, and supportive trail-completion feedback.
```

It should not feel like:

```text
a scary maze, trap course, bug-smashing game, combat game, racing game, casino reward system, store currency system, leaderboard challenge, or pressure-heavy pointer test.
```

Use sound to support trail clarity, pointer accuracy, hover control, click confidence, accessibility, and calm gameplay flow.

````

That closes the core **Bug Trail Maze implementation-support asset package**:

```text
/assets/skills/bug-trail-maze/background.png
/assets/skills/bug-trail-maze/sprite-sheet.png
/assets/skills/bug-trail-maze/ui-state-sheet.png
/assets/skills/bug-trail-maze/interaction-state-diagram.png
/assets/skills/bug-trail-maze/asset-manifest.md
/assets/skills/bug-trail-maze/animation-notes.md
/assets/skills/bug-trail-maze/sound-notes.md
````

