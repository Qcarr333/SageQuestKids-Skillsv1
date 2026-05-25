````markdown
# Precision Painter Studio Sound Notes

**Game:** Precision Painter Studio  
**Module:** Sage Quest Kids – Skills  
**File:** `/assets/skills/precision-painter-studio/sound-notes.md`  
**Related Assets:**

```text
/assets/skills/precision-painter-studio/background.png
/assets/skills/precision-painter-studio/sprite-sheet.png
/assets/skills/precision-painter-studio/ui-state-sheet.png
/assets/skills/precision-painter-studio/interaction-state-diagram.png
/assets/skills/precision-painter-studio/asset-manifest.md
/assets/skills/precision-painter-studio/animation-notes.md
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

This file defines sound and audio behavior for the Sage Quest Kids Skills game **Precision Painter Studio**.

Precision Painter Studio is a K–5 mouse-control and pointer-precision game where students practice:

```text
fine motor control
click accuracy
drag control
tracing
shape filling
color targeting
controlled brush movement
staying inside boundaries
hand-eye coordination
visual focus
calm persistence
```

Sound should support:

```text
round start
brush hover
brush contact
trace progress
inside-boundary success
outside-boundary gentle retry
shape fill progress
shape fill completion
precision target success
precision target retry
color match feedback
hint / guide path feedback
task completion
pause / resume
assist changes
round completion
save status
```

Sound should never be required to understand gameplay.

All important feedback must also be visible.

---

## 2. Sound Philosophy

Precision Painter Studio audio should feel:

```text
bright
creative
calm
clean
polished
supportive
focused
art-studio inspired
kid-safe
skill-building
K–5 appropriate
```

It should not feel:

```text
babyish
messy
chaotic
punishing
dark
scary
combat-like
casino-like
overstimulating
like adult design software
like a toddler finger-paint toy
```

The sound identity should be:

```text
soft brush taps, gentle paper swishes, clean paint dabs, light studio chimes, warm guide tones, and calm success feedback.
```

---

## 3. Core Audio Rule

Sound should clarify pointer-control and task state.

Every sound should help answer one of these questions:

```text
Did my brush touch the canvas?
Am I tracing the path?
Am I staying inside the boundary?
Did I complete the stroke?
Did I fill the shape?
Did I click/tap the target?
Did I leave the path and need to recover?
Is a guide or hint active?
Did the round finish?
Did my progress save?
```

If a sound does not clarify one of those moments, keep it subtle or omit it.

---

## 4. Sound Must Be Optional

Precision Painter Studio must respect:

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
do not play brush sounds
do not play trace sounds
do not play fill sounds
do not play target sounds
do not play hint sounds
do not play background ambience
keep all visual feedback available
```

No critical feedback should be audio-only.

---

## 5. System Ownership Rule

Precision Painter Studio owns game-specific sound hooks.

Shared systems own shared sound/status behavior.

### Precision Painter Studio owns

```text
round start sound
brush hover sound
brush contact sound
brush drag / tracing sound if used
trace progress milestone sound
inside-boundary success sound
outside-boundary retry sound
shape fill progress sound
shape fill complete sound
precision target success sound
precision target retry sound
color select sound
color match success sound
color mismatch gentle cue
hint / guide path sound
task complete sound
next task loading sound
optional art-studio ambience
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
This is a mouse-control and pointer-precision game.
Do not show Keyboard Coach.
Do not show a keyboard panel.
Do not create a fixed toolbar, fixed color picker, or adult software interface.
Outside-boundary behavior is recoverable and fail-soft.
Boundary exits should not deduct XP.
Targets are friendly paint-here markers, not weapon or military crosshairs.
Sound is supportive, not required.
```

---

## 6. Recommended Sound Palette

Use a light art-studio sound palette.

Recommended sound families:

```text
soft brush tap
gentle paper swish
clean paint dab
quiet canvas touch
light water-brush tone
soft studio chime
warm guide bell
gentle success sparkle
soft retry shimmer
small target tap
clean fill-complete tone
neutral sync status tone
```

Avoid:

```text
messy paint splat explosion
loud paint splatter
gross squish
harsh buzzer
alarm
siren
failure sting
sad trombone
combat hit
weapon sound
shooting target sound
military lock-on sound
cash register
coin pickup
gem burst
casino jackpot
slot machine
loot chest open
leaderboard fanfare
crowd roar
race finish horn
scary ambience
adult software system alert
```

Precision Painter Studio should not sound like a combat target game, casino, store, racing game, public competition, scary game, or adult software suite.

---

## 7. Volume Guidelines

All sounds should be soft and secondary to gameplay.

Recommended relative volume:

```text
Background ambience: 4%–8%
Round start: 15%–25%
Brush hover: 5%–10%
Brush contact: 8%–16%
Brush drag / trace loop: 3%–8%, only if used
Trace progress milestone: 12%–22%
Inside-boundary success: 18%–30%
Outside-boundary retry: 10%–18%
Shape fill progress: 6%–12%
Shape fill complete: 22%–32%
Precision target success: 18%–28%
Precision target retry: 10%–18%
Color select: 8%–14%
Color match success: 18%–28%
Hint / guide path: 16%–26%
Task complete: 20%–30%
Round complete: handled by shared XP / Round Summary System
Pause / Resume: handled by Shared Game Shell if available
Save status: handled by shared XP / Round Summary System or Supabase status UI
```

Avoid sudden loud sounds.

No sound should startle the student.

---

## 8. Background Ambience

### Purpose

Optional ambience can support the bright art-studio setting.

### Suggested Sound

```text
very soft studio room tone
gentle paper texture
quiet brush cup clink
subtle creative workspace ambience
soft daylight classroom feel
```

### Rules

Background ambience should:

```text
be optional
respect soundEnabled
loop smoothly if used
stay very quiet
not compete with pointer feedback
not imply adult software, public performance, arcade, casino, or combat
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
gentle studio chime
quiet brush preview tap
```

### Start Studio Round

When the student selects Start Studio Round:

```text
short warm art-studio chime
soft brush-ready tone
gentle canvas-ready cue
```

Suggested hook:

```ts
playPrecisionPainterSound("round_start");
```

### Avoid

Do not use:

```text
race horn
battle start sound
alarm
slot-machine start
jackpot wind-up
adult software alert
```

The round should begin calmly.

---

## 10. Brush Hover Sound

### Purpose

Brush hover sound can lightly confirm that the pointer is over an active canvas area or target.

### Suggested Sound

```text
very soft brush hover tick
quiet air-brush cue
subtle canvas proximity tone
```

Suggested hook:

```ts
playPrecisionPainterSound("brush_hover");
```

### Rules

Brush hover sound should be optional and rate-limited.

MVP can omit hover audio to avoid sound clutter.

### Avoid

Do not use:

```text
radar ping
lock-on sound
weapon target sound
loud cursor beep
continuous hover buzzing
```

---

## 11. Brush Contact Sound

### Purpose

Brush contact sound confirms that the student has started drawing, tracing, or filling.

### Suggested Sound

```text
soft brush tap
quiet paint dab
gentle canvas touch
small paper contact sound
```

Suggested hook:

```ts
playPrecisionPainterSound("brush_contact");
```

### Rules

Brush contact should be:

```text
short
quiet
consistent
non-startling
not messy
```

### Avoid

Do not use:

```text
wet splat
gross squish
hard thud
weapon click
adult software click
```

---

## 12. Brush Drag / Trace Loop Sound

### Purpose

A very soft drag sound can reinforce tracing, but it must not become annoying.

### Suggested Sound

```text
subtle brush-on-paper texture
quiet soft swish
very low paint stroke sound
```

Suggested hook:

```ts
playPrecisionPainterSound("brush_drag_loop");
```

### MVP Recommendation

Omit continuous brush drag sounds unless the shared audio system can handle smooth looping and stopping reliably.

### Rules

If used:

```text
respect soundEnabled
start only while actively tracing/filling
stop immediately when pointer tracking stops
stop on pause
stop on task complete
keep volume very low
avoid overlapping loops
```

### Avoid

Do not use:

```text
loud scraping
messy paint smear
sticky squelch
mechanical drawing tablet sound
```

---

## 13. Trace Progress Milestone Sound

### Purpose

Trace progress milestone sounds reinforce steady control.

### Suggested Sound

```text
soft progress chime
small brush sparkle
gentle guide-step tone
```

Suggested hook:

```ts
playPrecisionPainterSound("trace_progress");
```

### Suggested Milestones

```text
25%
50%
75%
100%
```

### Rules

Do not play sounds for every tiny progress update.

Use milestones only.

### Avoid

```text
coin counter
score tick spam
casino meter
rank-up tick
pressure timer tick
```

---

## 14. Inside-Boundary Success Sound

### Purpose

Inside-boundary success sound confirms controlled movement.

### Suggested Sound

```text
soft lime chime
gentle steady-hand tone
clean success sparkle
warm canvas success cue
```

Suggested hook:

```ts
playPrecisionPainterSound("inside_boundary_success");
```

### Visual Copy

```text
Nice steady brush.
Great control!
You stayed inside the guide.
```

### Rules

Inside-boundary success should feel encouraging but not overblown.

### Avoid

```text
coin pickup
cash reward
jackpot
leaderboard fanfare
crowd cheer
rank-up blast
```

Inside-boundary success is skill progress, not currency or competition.

---

## 15. Outside-Boundary Gentle Retry Sound

### Purpose

Outside-boundary sound gently signals that the student should recover.

### Suggested Sound

```text
soft lavender nudge
gentle retry shimmer
quiet guide-back tone
calm correction cue
```

Suggested hook:

```ts
playPrecisionPainterSound("outside_boundary_retry");
```

### Visual Copy

```text
Almost — guide the brush back to the path.
Keep going.
Try the glowing guide.
```

### Rules

Outside-boundary retry should be:

```text
brief
soft
non-punitive
less energetic than success
clearly not a failure buzzer
```

### Avoid

```text
wrong-answer buzzer
failure sting
red-alert beep
sad trombone
laughing sound
Game Over sound
alarm
siren
```

Outside-boundary behavior is recoverable and fail-soft.

---

## 16. Snap Assist Sound

### Purpose

Snap Assist may have a subtle support sound when it helps guide the brush.

### Suggested Sound

```text
soft magnetic guide tone
quiet path-support shimmer
gentle alignment cue
```

Suggested hook:

```ts
playPrecisionPainterSound("snap_assist");
```

### MVP Recommendation

This can be omitted.

If used, keep it very quiet and rate-limited.

### Avoid

```text
hard snap sound
control seizure cue
penalty sound
Easy Mode sound
Weak Mode sound
```

Snap Assist is private support, not a lower-status mode.

---

## 17. Shape Fill Progress Sound

### Purpose

Shape fill progress sound can reinforce controlled filling.

### Suggested Sound

```text
soft paint dab
gentle fill tone
quiet brush-on-paper cue
```

Suggested hook:

```ts
playPrecisionPainterSound("fill_progress");
```

### MVP Recommendation

Use sparingly or omit.

If implemented, play only at meaningful milestones, not continuously.

Suggested milestones:

```text
25%
50%
75%
100%
```

### Avoid

```text
messy splat
paint explosion
sticky squish
coin counter
score meter tick spam
```

---

## 18. Shape Fill Complete Sound

### Purpose

Shape fill completion sound confirms that the shape was completed cleanly.

### Suggested Sound

```text
clean fill-complete chime
soft paint sparkle
warm canvas completion tone
```

Suggested hook:

```ts
playPrecisionPainterSound("shape_fill_complete");
```

### Visual Copy

```text
Shape complete!
Clean fill!
```

### Rules

Shape fill completion should be rewarding but controlled.

### Avoid

```text
messy paint explosion
large splat blast
coin shower
cash reward
jackpot burst
loot unlock
```

---

## 19. Precision Target Success Sound

### Purpose

Precision target success sound confirms a correct click or tap.

### Suggested Sound

```text
small paint-dot chime
soft target tap
gentle success ring tone
clean click confirmation
```

Suggested hook:

```ts
playPrecisionPainterSound("target_success");
```

### Visual Copy

```text
Great control!
```

### Rules

Target sounds should feel like “paint here” feedback, not “shoot here” feedback.

### Avoid

```text
military target lock
hit marker
weapon hit
gunshot
combat flash sound
arcade shooting tone
```

---

## 20. Precision Target Retry Sound

### Purpose

Target retry sound gently indicates the click/tap missed the target area.

### Suggested Sound

```text
soft retry tap
gentle lavender cue
quiet try-again shimmer
```

Suggested hook:

```ts
playPrecisionPainterSound("target_retry");
```

### Visual Copy

```text
Almost — try the center of the target.
Keep going.
```

### Rules

No punishment.

No XP loss.

Allow retry.

### Avoid

```text
wrong buzzer
red alert
failure sting
missile/weapon miss
crowd disappointment
```

---

## 21. Color Select Sound

### Purpose

Color select sound confirms selecting a paint color token.

### Suggested Sound

```text
soft paint-chip tap
gentle color dab
small palette tone
```

Suggested hook:

```ts
playPrecisionPainterSound("color_select");
```

### Rules

This sound should not imply a fixed professional color picker.

It supports dynamic color tokens only.

### Avoid

```text
adult software palette click
system alert
cash register
shop item select
```

---

## 22. Color Match Success Sound

### Purpose

Color match success sound confirms correct color use.

### Suggested Sound

```text
warm color-match chime
soft paint sparkle
gentle matching tone
```

Suggested hook:

```ts
playPrecisionPainterSound("color_match_success");
```

### Visual Copy

```text
Clean fill!
Great color match!
```

### Avoid

```text
coin pickup
gem chime
jackpot
loot sound
shop unlock
```

---

## 23. Color Mismatch Gentle Cue

### Purpose

Color mismatch sound gently indicates the selected color does not match the current task.

### Suggested Sound

```text
soft peach guidance tone
gentle color retry cue
quiet correction shimmer
```

Suggested hook:

```ts
playPrecisionPainterSound("color_mismatch_retry");
```

### Visual Copy

```text
Try matching the color.
Look for the same paint dab.
```

### Rules

Do not shame.

Do not deduct XP.

Allow retry.

### Avoid

```text
wrong buzzer
red error beep
failure sting
bad choice sound
```

---

## 24. Hint / Guide Path Sound

### Purpose

Hint sound indicates that a private guide is active.

### Suggested Sound

```text
soft warm guide bell
gentle lightbulb chime
peach/gold clue tone
quiet guide-path shimmer
```

Suggested hook:

```ts
playPrecisionPainterSound("hint_guide");
```

### Visual Copy

```text
Follow the guide path.
Try the glowing guide.
Look for the matching paint dab.
```

### Rules

Hint sound should feel supportive and private.

### Avoid

```text
penalty sound
Easy Mode sound
Weak Mode sound
Bad Control Help sound
public hint fanfare
lower-score warning
```

Hints are private support tools and should not shame the student.

---

## 25. Task Complete Sound

### Purpose

Task complete sound confirms that the current trace, fill, target, or color task is complete.

### Suggested Sound

```text
soft studio completion tone
light clean sparkle
warm task-complete chime
```

Suggested hook:

```ts
playPrecisionPainterSound("task_complete");
```

### Rules

This can be omitted if the specific completion sound already played.

Avoid sound clutter.

### Avoid

```text
coin shower
loot chest
jackpot
race finish horn
leaderboard fanfare
```

---

## 26. Next Task Loading Sound

### Purpose

A subtle next-task sound can indicate a new path, shape, or target is loading.

### Suggested Sound

```text
soft page turn
gentle canvas refresh
quiet brush-ready tone
```

Suggested hook:

```ts
playPrecisionPainterSound("next_task_loading");
```

### Visual Copy

```text
Next shape loading...
Next path loading...
```

### MVP Recommendation

Optional.

Keep quiet and short.

---

## 27. Round Complete Sound

Round completion sound should be handled by XP / Round Summary System if available.

Precision Painter Studio may trigger:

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

Precision Painter Studio should not duplicate the summary success sound.

### If no shared round-complete sound exists

Use:

```text
warm studio completion chime
soft canvas complete tone
gentle creative success chord
```

Avoid:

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
messy paint explosion
```

---

## 28. Pause / Resume Sounds

Pause and resume sounds should be owned by Shared Game Shell if already implemented.

### Pause

Suggested sound:

```text
soft UI pause click
small brush-settle tone
```

Suggested hook if needed:

```ts
playPrecisionPainterSound("pause");
```

### Resume

Suggested sound:

```text
soft resume chime
small canvas-ready tone
```

Suggested hook if needed:

```ts
playPrecisionPainterSound("resume");
```

### Rules

If Shared Game Shell already handles pause/resume audio, Precision Painter Studio should not play a second sound.

Avoid duplicate pause/resume sounds.

---

## 29. Assist Settings Sounds

Assist setting sounds should be owned by Accessibility / Assist Controls where possible.

If Precision Painter Studio reacts to assist changes, optional game-specific sound may be:

```text
soft support chime
quiet setting-confirmation tone
gentle studio support cue
```

Suggested hooks:

```ts
playAssistSound("setting_changed");
playAssistSound("preference_saved");
```

Do not play separate Precision Painter sounds if shared assist controls already handle them.

### Avoid

```text
mode downgrade sound
penalty sound
warning sound
Easy Mode sound
Bad Control cue
remedial cue
```

Assist settings are normal support controls and should never shame the student.

---

## 30. Reduced Motion and Sound

Reduced Motion primarily affects visuals, but sound should avoid implying fast motion if visuals are static.

When Reduced Motion is on:

```text
keep sounds short
avoid rapid repeated sounds
avoid audio tied to removed particles
avoid pulsing/repeating audio
avoid continuous brush loops unless essential
use simple contact, success, retry, and guide sounds
```

Reduced Motion should not mute the game automatically.

Sound On/Off remains controlled by sound settings.

---

## 31. High Contrast and Sound

High Contrast does not require a sound change.

However:

```text
all high contrast feedback must remain visually clear without sound
sound may reinforce but never replace visual state
```

No critical feedback should become audio-only.

---

## 32. Larger Targets / Wider Paths Sound Behavior

Larger Targets and Wider Paths should not sound like penalties or easier/lower-status modes.

Allowed:

```text
soft support chime
gentle layout-adjust tone
quiet task-support cue
```

Avoid:

```text
lower-score sound
warning sound
failure cue
public assist indicator sound
penalty tone
Easy Mode cue
```

These settings are supportive and private.

---

## 33. Show Guide Path / Snap Assist Sound Behavior

Show Guide Path and Snap Assist may use subtle support tones.

Allowed:

```text
soft guide chime
gentle path-support cue
quiet brush-alignment tone
```

Avoid:

```text
warning sound
penalty sound
remedial cue
public assist indicator
lower-score sound
```

Hints and assist settings should remain supportive and private.

---

## 34. Practice Without Timer Sound Behavior

Practice Without Timer should not sound like a penalty or downgrade.

Allowed:

```text
calm practice-mode chime
soft setting confirmation
gentle relaxed-studio tone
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

## 35. Round End / Summary Sounds

Round end and summary sounds should be handled by XP / Round Summary System.

Precision Painter Studio should not duplicate:

```text
summary reveal sound
XP progress sound
level progress sound
save-status sound
Play Again button sound
Return to Gaming button sound
```

If shared summary sounds are not available, use only one short completion tone.

---

## 36. Supabase Save / Sync Sounds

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

## 37. Sound Event Map

Recommended Precision Painter Studio game-specific sound events:

```ts
type PrecisionPainterSoundEvent =
  | "round_start"
  | "brush_hover"
  | "brush_contact"
  | "brush_drag_loop"
  | "trace_progress"
  | "inside_boundary_success"
  | "outside_boundary_retry"
  | "snap_assist"
  | "fill_progress"
  | "shape_fill_complete"
  | "target_success"
  | "target_retry"
  | "color_select"
  | "color_match_success"
  | "color_mismatch_retry"
  | "hint_guide"
  | "task_complete"
  | "next_task_loading"
  | "pause"
  | "resume";
```

Optional future events:

```ts
type PrecisionPainterOptionalSoundEvent =
  | "task_rendered"
  | "guide_path_visible"
  | "guide_path_hidden"
  | "hint_unavailable"
  | "assist_applied"
  | "larger_targets_applied"
  | "wider_paths_applied"
  | "slower_guide_applied"
  | "show_guide_path_applied"
  | "snap_assist_applied"
  | "practice_without_timer_applied"
  | "reduced_motion_applied"
  | "high_contrast_applied"
  | "touch_friendly_controls_applied";
```

---

## 38. Suggested Sound Config

```ts
type PrecisionPainterSoundConfig = {
  soundEnabled: boolean;
  ambienceEnabled: boolean;
  brushCueEnabled: boolean;
  traceCueEnabled: boolean;
  fillCueEnabled: boolean;
  targetCueEnabled: boolean;
  hintCueEnabled: boolean;
  volume: number;
  ambienceVolume: number;
  brushCueVolume: number;
  traceCueVolume: number;
  feedbackVolume: number;
  uiVolume: number;
};
```

Recommended default:

```ts
const precisionPainterSoundDefaults: PrecisionPainterSoundConfig = {
  soundEnabled: true,
  ambienceEnabled: false,
  brushCueEnabled: true,
  traceCueEnabled: true,
  fillCueEnabled: true,
  targetCueEnabled: true,
  hintCueEnabled: true,
  volume: 0.45,
  ambienceVolume: 0.05,
  brushCueVolume: 0.14,
  traceCueVolume: 0.12,
  feedbackVolume: 0.28,
  uiVolume: 0.22
};
```

---

## 39. Suggested Sound Metadata

```ts
type PrecisionPainterSoundDefinition = {
  id: PrecisionPainterSoundEvent;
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
const precisionPainterSoundDefinitions: PrecisionPainterSoundDefinition[] = [
  {
    id: "round_start",
    description: "Short warm studio chime when a Precision Painter round begins.",
    category: "ui",
    volume: 0.22,
    maxDurationMs: 700,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "brush_contact",
    description: "Soft brush tap confirming contact with the canvas.",
    category: "gameplay",
    volume: 0.14,
    maxDurationMs: 220,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "trace_progress",
    description: "Gentle progress cue at major trace milestones.",
    category: "gameplay",
    volume: 0.16,
    maxDurationMs: 300,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "inside_boundary_success",
    description: "Soft lime chime confirming controlled brush movement.",
    category: "feedback",
    volume: 0.28,
    maxDurationMs: 450,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "outside_boundary_retry",
    description: "Gentle lavender nudge indicating recoverable boundary exit.",
    category: "feedback",
    volume: 0.18,
    maxDurationMs: 380,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "shape_fill_complete",
    description: "Clean fill-complete tone for finished shape fill.",
    category: "feedback",
    volume: 0.28,
    maxDurationMs: 500,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "target_success",
    description: "Small paint-dot chime for successful precision target tap.",
    category: "feedback",
    volume: 0.24,
    maxDurationMs: 350,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "hint_guide",
    description: "Soft warm guide bell for private path or boundary hint.",
    category: "feedback",
    volume: 0.22,
    maxDurationMs: 450,
    canOverlap: false,
    respectsMute: true
  }
];
```

---

## 40. Overlap / Spam Prevention

Pointer-control games can create too many repeated sounds.

Rules:

```text
brush_hover should not play repeatedly while hovering
brush_contact should play once when contact begins
brush_drag_loop should be one loop only, not stacked
trace_progress should play only at meaningful milestones
inside_boundary_success should not spam during continuous movement
outside_boundary_retry should play once per boundary-exit event, not every frame outside
fill_progress should play only at meaningful milestones
target_success should not overlap with task_complete if too close
target_retry should not spam on repeated taps
hint_guide should not spam if hint button is tapped repeatedly
pause/resume should not duplicate shared shell sounds
round complete should not duplicate shared summary sounds
```

Recommended cooldowns:

```ts
const precisionPainterSoundCooldowns = {
  round_start: 700,
  brush_hover: 500,
  brush_contact: 180,
  brush_drag_loop: 0,
  trace_progress: 600,
  inside_boundary_success: 800,
  outside_boundary_retry: 900,
  snap_assist: 900,
  fill_progress: 600,
  shape_fill_complete: 600,
  target_success: 450,
  target_retry: 650,
  color_select: 180,
  color_match_success: 500,
  color_mismatch_retry: 650,
  hint_guide: 1000,
  task_complete: 650,
  next_task_loading: 700,
  pause: 300,
  resume: 300
};
```

---

## 41. Accessibility Rules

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
no combat sounds
no casino sounds
no rapid repeated audio
```

For students with sound off:

```text
brush contact must still be visually clear
trace progress must still be visually clear
inside-boundary success must still be visually clear
outside-boundary retry must still show visible support copy
shape completion must still be visually clear
target success/retry must still be visually clear
hint/guide feedback must still be visually clear
round complete must still show visual success feedback
save status must still show text
```

---

## 42. Grade-Level Audio Behavior

### K–2

Sounds may be:

```text
slightly warmer
slightly more playful
clearer brush contact confirmation
gentler retry tone
more obvious guide cue
```

Avoid overloading with too many sounds.

### 3rd–5th

Sounds should be:

```text
slightly cleaner
less babyish
less frequent
more polished
more focused on task-state confirmation
```

Do not force older students into overly childish audio.

---

## 43. Performance Rules

Audio should be lightweight and gameplay-safe.

Avoid:

```text
large audio files
many simultaneous loops
long background tracks
audio decoding during pointer movement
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
keep pointer tracking independent from audio playback
never block geometry validation for sound playback
```

---

## 44. Implementation Notes for Codex

Codex should:

```text
use existing shared sound/mute system if available
avoid creating a separate sound system for Precision Painter Studio
route sound through shared settings
keep Precision Painter sounds short and optional
avoid sound spam during pointer movement
coordinate with Shared Game Shell
avoid duplicate pause/summary/save sounds
hide raw save errors and avoid error sounds
respect Accessibility / Assist Controls
```

Suggested helper shape:

```ts
function playPrecisionPainterSound(event: PrecisionPainterSoundEvent): void {
  if (!soundEnabled) return;
  // Use existing shared sound helper if available.
}
```

Do not create a new audio architecture if one already exists.

---

## 45. Testing Checklist

### Sound Toggle

* [ ] Sound toggle disables Precision Painter Studio sounds.
* [ ] Global mute disables Precision Painter Studio sounds.
* [ ] Visual feedback still works with sound off.
* [ ] No sound plays while muted.

### Brush / Pointer Sounds

* [ ] Round start sound is soft.
* [ ] Brush contact sound is gentle.
* [ ] Brush hover sound, if used, is rate-limited.
* [ ] Brush drag loop, if used, starts/stops correctly.
* [ ] Trace progress sounds play only at milestones.
* [ ] No sound triggers every pointer frame.

### Success / Retry Sounds

* [ ] Inside-boundary success sound is positive but not jackpot-like.
* [ ] Outside-boundary retry sound is supportive, not punitive.
* [ ] Shape fill complete sound is clean, not messy.
* [ ] Target success sound is not weapon-like.
* [ ] Target retry sound is gentle.
* [ ] Color match success sound is supportive.
* [ ] Color mismatch sound is non-punitive.
* [ ] Hint / guide sound is private and supportive.

### Shared System Boundaries

* [ ] Shared Game Shell owns pause sound if already implemented.
* [ ] XP / Round Summary System owns round summary sound.
* [ ] Supabase/summary system owns save-status sound if any.
* [ ] Precision Painter Studio does not duplicate shared sounds.

### Accessibility

* [ ] No critical feedback is audio-only.
* [ ] Brush feedback is visible and audible if sound is on.
* [ ] Trace feedback is visible and audible if sound is on.
* [ ] Success feedback is visible and audible if sound is on.
* [ ] Retry feedback is visible and audible if sound is on.
* [ ] Hint feedback is visible and audible if sound is on.
* [ ] Round completion feedback is visible and audible if sound is on.
* [ ] Sound off mode remains fully playable.
* [ ] Reduced Motion does not create sound conflicts.
* [ ] High Contrast remains visual and does not depend on sound.
* [ ] Larger Targets, Wider Paths, Slower Guide, Show Guide Path, Snap Assist, Practice Without Timer, Visual Support, and Touch-Friendly Controls do not trigger penalty sounds.

### Guardrails

* [ ] No coin sounds.
* [ ] No gem sounds.
* [ ] No cash register sounds.
* [ ] No casino sounds.
* [ ] No jackpot sounds.
* [ ] No slot-machine sounds.
* [ ] No loot chest sounds.
* [ ] No shop unlock sounds.
* [ ] No leaderboard fanfare.
* [ ] No crowd applause pressure.
* [ ] No harsh buzzer.
* [ ] No failure sting.
* [ ] No alarm/siren.
* [ ] No combat sounds.
* [ ] No weapon sounds.
* [ ] No military target sounds.
* [ ] No scary sounds.
* [ ] No shame-based audio.
* [ ] No messy paint explosion sounds.
* [ ] No adult software alert sounds.

---

## 46. Acceptance Criteria

Precision Painter Studio sound design is acceptable when:

```text
sound is optional
sound respects global mute and soundEnabled
brush contact sounds are gentle
trace progress sounds are milestone-based, not spammy
inside-boundary success sounds positive but not jackpot-like
outside-boundary retry sounds supportive, not punitive
shape fill sounds are clean, not messy
target sounds are friendly, not combat-like
hint sounds are private and supportive
round complete sounds are handled by shared systems where available
no coin/gem/cash sounds are used
no casino/gambling sounds are used
no loot/store sounds are used
no leaderboard/crowd pressure sounds are used
no combat/weapon/military target sounds are used
no harsh failure sounds are used
no messy paint explosion sounds are used
no adult software alert sounds are used
no critical information is audio-only
shared systems are not duplicated
audio does not spam during pointer tracking
game remains fully playable without sound
```

---

## 47. Final Direction

Precision Painter Studio sound should feel like:

```text
soft brush taps, gentle paper swishes, clean paint dabs, warm guide bells, calm success tones, and supportive art-studio feedback.
```

It should not feel like:

```text
a toddler splatter toy, adult design software suite, combat target game, casino reward system, public leaderboard challenge, store economy, or shame-based precision test.
```

Use sound to support brush clarity, pointer precision, boundary recovery, accessibility, and calm gameplay flow.

