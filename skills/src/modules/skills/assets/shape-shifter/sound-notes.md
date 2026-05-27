````markdown
# Shape Shifter Sound Notes

**Game:** Shape Shifter  
**Module:** Sage Quest Kids – Skills  
**File:** `/assets/skills/shape-shifter/sound-notes.md`  
**Purpose:** Define sound design, audio feedback, accessibility behavior, volume balance, and implementation guardrails for the Shape Shifter keyboard-runner game.

---

## 1. Sound Summary

Shape Shifter is a K–5 educational **fixed-course keyboard mastery runner**.

A selected geometric shape moves left to right through a fixed obstacle course. Students press the correct key at the correct time to jump, land, climb stair sequences, reach checkpoints, and build typing confidence.

Sound should support:

```text
keyboard timing
active obstacle clarity
jump timing confidence
shape movement feel
correct key feedback
gentle retry feedback
checkpoint relief
typing rhythm
round completion
Healthy Play
accessibility
````

Sound should not create:

```text
rage-game intensity
combat feeling
danger feeling
punishment feeling
casino reward feeling
store/shop feeling
failure shame
```

The audio identity should be:

```text
futuristic
clean
rhythmic
supportive
kid-friendly
premium edtech
confidence-building
```

---

## 2. Source Asset References

Use these visual and planning assets as the sound-design source of truth:

```text
/assets/skills/shape-shifter/background.png

/assets/skills/shape-shifter/sprite-sheet-shapes.png
/assets/skills/shape-shifter/sprite-sheet-obstacles.png
/assets/skills/shape-shifter/sprite-sheet-key-prompts.png
/assets/skills/shape-shifter/sprite-sheet-effects.png

/assets/skills/shape-shifter/ui-state-sheet.png
/assets/skills/shape-shifter/ui-state-sheet-keyboard-timing.png
/assets/skills/shape-shifter/ui-state-sheet-progress-summary.png

/assets/skills/shape-shifter/interaction-state-diagram.png
/assets/skills/shape-shifter/interaction-state-diagram-keyboard-timing.png
/assets/skills/shape-shifter/interaction-state-diagram-progress-summary.png

/assets/skills/shape-shifter/asset-manifest.md
/assets/skills/shape-shifter/animation-notes.md
```

The asset manifest defines Shape Shifter as a fixed-course keyboard mastery runner with separate systems for the Main Runner, Keyboard Timing System, and Progress / Summary System. 

---

## 3. Audio Design Principles

### 3.1 Feedback Must Be Supportive

Sound should help students understand:

```text
which key matters
when the jump window opens
when input is accepted
when timing was early or late
when they landed safely
when progress is preserved
when a checkpoint is reached
```

Avoid sounds that imply:

```text
danger
failure
death
punishment
public embarrassment
loss of progress
```

---

### 3.2 Timing Clarity Over Noise

Because Shape Shifter is timing-based, audio should be clean and sparse.

Recommended maximum simultaneous sound layers:

```text
1 ambient loop
1 shape movement layer
1 active obstacle cue
1 keyboard input sound
1 feedback sound
```

Avoid:

```text
constant beeping
overlapping alarms
dense arcade noise
multiple cue sounds at once
loud loops
rapid repeated failure sounds
```

---

### 3.3 Sound Is Optional

No critical gameplay information should be audio-only.

Every sound cue must have a visual equivalent:

```text
active obstacle glow
timing assist outline
Keyboard Coach key highlight
jump-now cue
landing ring
retry shimmer
checkpoint glow
summary status
```

Sound should respect:

```text
global sound toggle
Shared Game Shell sound setting
Assist / Accessibility sound setting
browser autoplay rules
mute state
reduced stimulation / Healthy Play mode
```

---

## 4. Audio Palette

Shape Shifter should use a clean futuristic-edtech audio palette.

Recommended sounds:

```text
soft synth taps
gentle key clicks
aqua timing pings
lime success chimes
warm gold checkpoint tones
soft purple retry shimmers
light digital whooshes
subtle movement trails
calm summary chimes
gentle Healthy Play tones
```

Avoid:

```text
coin sounds
cash register sounds
gem sounds
slot-machine sounds
jackpot sounds
loot chest sounds
shop purchase sounds
combat hits
weapon sounds
monster sounds
danger alarms
sirens
explosions
fire sounds
death bursts
harsh buzzers
sad trombone
shame sounds
```

---

## 5. Ambient Sound

### 5.1 Main Ambient Loop

Optional loop:

```text
soft futuristic training course ambience
low-volume synth pad
gentle rhythmic pulse
subtle electric-air shimmer
quiet motion-lane hum
```

Target feel:

```text
focused
calm
futuristic
learning-friendly
not distracting
```

Recommended volume:

```text
-30 dB to -24 dB relative to main feedback sounds
```

Loop behavior:

```text
fade in on game start
duck slightly during summary or Healthy Play reminder
fade out on route exit
pause when game is paused if global audio rules require it
```

---

### 5.2 No Ambient Requirement

The game should remain complete with no ambient audio.

If ambient audio is not available, use only event-based sound hooks.

---

## 6. Shape Movement Sounds

Shape movement sounds should be subtle and profile-aware.

### 6.1 Circle

Sound identity:

```text
smooth low-friction glide
soft rolling shimmer
light airy whoosh
```

Use for:

```text
running loop
jump arc
fast landing
```

Avoid making it sound like a vehicle or weapon.

---

### 6.2 Octagon

Sound identity:

```text
quick clean clipped glide
light segmented motion tick
```

Use for:

```text
fast but controlled movement
short jump whoosh
```

---

### 6.3 Hexagon

Sound identity:

```text
balanced geometric pulse
medium-light glide tone
```

Use for:

```text
balanced movement
standard jump and landing
```

---

### 6.4 Square

Sound identity:

```text
stable soft tap
clean standard runner movement
```

Use for:

```text
default movement profile
standard jump and landing
```

---

### 6.5 Rectangle

Sound identity:

```text
slower grounded slide
soft low thump on landing
stable friction shimmer
```

Use for:

```text
practice-friendly slower movement
heavier but calm landing
```

---

### 6.6 Rhombus

Sound identity:

```text
slow high-friction glide
gentle grounded scrape-shimmer
soft heavy landing tone
```

Use for:

```text
assist-friendly timing
slowest movement profile
wide timing feel
```

Important:

```text
Slower shapes should not sound bad, weak, broken, or punished.
They should sound stable, strategic, and supportive.
```

---

## 7. Keyboard Input Sounds

### 7.1 Standard Key Press

Sound:

```text
soft digital key tap
short clean click
low-volume tactile tick
```

Use when:

```text
student presses a key
key press is received by the game
```

Volume:

```text
quiet to medium-low
```

Do not make every key press loud.

---

### 7.2 Active Key Highlight

Sound:

```text
tiny aqua focus ping
```

Use when:

```text
Keyboard Coach receives new target key
active obstacle assigns required key
```

Do not repeat too often during rapid sequences.

---

### 7.3 Correct Key Accepted

Sound:

```text
short lime confirmation chime
soft upward note
clean success tick
```

Use when:

```text
correct key is pressed during valid timing window
jump signal is accepted
```

This sound should feel responsive and immediate.

---

### 7.4 Wrong Key

Sound:

```text
soft purple nudge
gentle low tap
small muted correction tone
```

Use when:

```text
wrong key is pressed
```

Avoid:

```text
buzzer
alarm
error blast
negative chord
shame tone
```

---

## 8. Timing Assist Sounds

Timing assist audio must be subtle and optional.

### 8.1 Preview State

Sound:

```text
none by default
optional very soft blue cue
```

Usually no sound is needed.

---

### 8.2 Approaching State

Sound:

```text
soft preparation ping
quiet rhythmic cue
```

Use sparingly.

Do not beep continuously as the obstacle approaches.

---

### 8.3 Ready State

Sound:

```text
gentle ready tone
small warm-gold cue
```

Use only if helpful for onboarding or assist mode.

---

### 8.4 Jump-Now State

Sound:

```text
short lime timing cue
clean jump-window ping
```

This can be used when Timing Assist is enabled.

Rules:

```text
do not make it an alarm
do not make it harsh
do not repeat rapidly
do not make it required for success
```

---

### 8.5 Late / Expired State

Sound:

```text
soft purple fade
gentle missed-window shimmer
```

Avoid:

```text
failure buzzer
red-alert sound
crash sound
laughing sound
```

---

## 9. Jump and Landing Sounds

### 9.1 Jump Launch

Sound:

```text
small upward whoosh
soft energy lift
shape-specific launch tick
```

Use when:

```text
valid jump input is accepted
```

Timing:

```text
play immediately with jump start
```

---

### 9.2 Airborne

Optional sound:

```text
very soft short arc shimmer
```

Avoid looping airborne sounds unless they are extremely quiet.

---

### 9.3 Safe Landing

Sound:

```text
soft landing tap
gentle ring tone
small confidence chime
```

Use when:

```text
shape lands safely on lane or platform
```

Heavy shapes may use a slightly lower pitch, but still soft.

---

### 9.4 Platform Landing

Sound:

```text
soft platform tap
small stable chime
```

Do not imply danger.

---

## 10. Successful Obstacle Clear Sounds

When an obstacle is cleared:

```text
soft success shimmer
lime clear chime
momentum continuation tone
```

Use for:

```text
obstacle cleared
jump landed successfully
current obstacle completed
```

Avoid:

```text
coin pickup
gem sparkle
jackpot
loot unlock
victory fanfare
combat success
```

Success should feel like:

```text
flow
confidence
skill
momentum
```

Not:

```text
currency
gambling
loot
defeating something
```

---

## 11. Stair / Multi-Key Chain Sounds

Stair and multi-key sequences need clear but minimal audio.

### 11.1 Step Accepted

Sound:

```text
short teal tick
light sequence bead tone
```

Each accepted step can play a tiny pitch progression.

---

### 11.2 Chain Progress

Sound:

```text
subtle rising sequence
soft rhythmic taps
```

Use for:

```text
multi-key step sequence
home-row transitions
rapid stair climb
```

Do not make it too musical or distracting.

---

### 11.3 Chain Complete

Sound:

```text
warm mini-chime
short mastery shimmer
```

Avoid:

```text
jackpot
slot-machine
loot burst
```

---

## 12. Checkpoint Sounds

Checkpoint reached:

```text
warm gold checkpoint chime
soft save shimmer
gentle progress tone
```

Use when:

```text
checkpoint trigger is crossed
local checkpoint state saves
progress percent updates
```

Recommended feel:

```text
relief
confidence
progress preserved
keep going
```

Avoid:

```text
treasure discovered
loot chest opened
cash reward
ranking achievement
combat victory
```

---

## 13. Retry / Restart Sounds

Retry is supportive, not punitive.

When a collision or missed landing occurs:

```text
soft purple retry shimmer
gentle pause tone
calm reset whoosh
checkpoint anchor glow sound
```

Avoid:

```text
crash
explosion
death sound
failure buzzer
sad trombone
scary fall
You Lost sound
Game Over sting
```

Retry sound sequence:

```text
movement stops softly
retry shimmer plays
checkpoint anchor tone plays
restart cue plays
```

Do not layer these too loudly.

---

## 14. Pause / Resume Sounds

Pause:

```text
soft UI close / dim sound
```

Resume:

```text
soft UI open / return sound
```

Keep low volume.

Do not use harsh stop/start sounds.

Pause should not corrupt timing state.

---

## 15. Level Complete Sounds

On finish marker reached:

```text
calm course-complete chime
warm success chord
short futuristic flourish
```

Use:

```text
short positive phrase
no jackpot rhythm
no trophy-race fanfare
no public-ranking sound
```

Level complete should feel like:

```text
you practiced well
your progress is ready
you can review your summary
```

---

## 16. Round Summary Sounds

Summary appears:

```text
soft panel open
XP count-up tick
accuracy ring fill chime
checkpoint count tick
progress saved cloud tone
```

XP count-up should not sound like coins.

Use:

```text
soft progress ticks
small learning chimes
gentle count-up blips
```

Avoid:

```text
coin count
cash register
slot machine
jackpot
store reward
```

---

## 17. Save / Sync-Later Sounds

### 17.1 Save Success

Sound:

```text
small cloud-check chime
soft lime confirmation
```

Student-facing meaning:

```text
Progress saved.
```

---

### 17.2 Sync Later

Sound:

```text
soft cloud shimmer
gentle purple/blue hold tone
```

Student-facing meaning:

```text
Progress will sync when available.
```

Avoid:

```text
error alarm
database error tone
failure buzz
panic notification
```

The summary should remain visible, and Play Again / Return to Gaming should stay available.

---

## 18. Healthy Play Sounds

Healthy Play reminders should be calm and low-stimulation.

Use:

```text
soft heart chime
gentle leaf tone
slow focus reset bell
warm rest checkpoint tone
```

Avoid:

```text
alarm clock
warning siren
urgent alert
punishment sound
shame tone
```

Healthy Play should sound:

```text
calm
supportive
optional
non-judgmental
```

---

## 19. Assist / Accessibility Sounds

Assist settings may adjust audio behavior.

### 19.1 Timing Assist On

Can enable:

```text
jump-now cue
ready cue
soft timing helper pings
```

### 19.2 Timing Assist Off

Should disable:

```text
extra timing pings
helper cue sounds
```

Core input feedback may remain if sound is enabled.

---

### 19.3 Reduced Motion

Reduced Motion may also reduce audio intensity.

Recommended:

```text
fewer repeated cue sounds
no rapid sequence pings
lower effect density
shorter success flourishes
```

---

### 19.4 High Contrast

High Contrast should not require audio.

Audio can remain unchanged unless the student chooses sound changes.

---

### 19.5 Keyboard Coach Always Visible

May use:

```text
soft target key cue
gentle home-row reminder tone
```

Do not repeat cue constantly.

---

### 19.6 Practice Without Timer

Use calmer cue pacing:

```text
fewer urgency sounds
no fast timing countdown
no pressure tones
```

---

## 20. Suggested Sound Hook Names

Recommended implementation hooks:

```ts
type ShapeShifterSoundEvent =
  | "ss_runner_start"
  | "ss_runner_loop_soft"
  | "ss_shape_glide_circle"
  | "ss_shape_glide_octagon"
  | "ss_shape_glide_hexagon"
  | "ss_shape_glide_square"
  | "ss_shape_glide_rectangle"
  | "ss_shape_glide_rhombus"
  | "ss_active_obstacle"
  | "ss_timing_preview"
  | "ss_timing_approach"
  | "ss_timing_ready"
  | "ss_timing_jump_now"
  | "ss_timing_late"
  | "ss_key_press"
  | "ss_key_target"
  | "ss_key_correct"
  | "ss_key_wrong"
  | "ss_key_early"
  | "ss_key_late"
  | "ss_jump_launch"
  | "ss_airborne_soft"
  | "ss_land_safe"
  | "ss_land_platform"
  | "ss_obstacle_clear"
  | "ss_chain_step"
  | "ss_chain_complete"
  | "ss_checkpoint_reached"
  | "ss_retry_soft"
  | "ss_checkpoint_restart"
  | "ss_pause"
  | "ss_resume"
  | "ss_level_complete"
  | "ss_summary_open"
  | "ss_summary_count_tick"
  | "ss_progress_saved"
  | "ss_sync_later"
  | "ss_healthy_play_reminder"
  | "ss_assist_toggle"
  | "ss_ui_select"
  | "ss_ui_back";
```

---

## 21. Suggested Sound Mapping

```ts
const shapeShifterSoundMap = {
  runnerStart: "ss_runner_start",
  activeObstacle: "ss_active_obstacle",
  timingPreview: "ss_timing_preview",
  timingApproach: "ss_timing_approach",
  timingReady: "ss_timing_ready",
  timingJumpNow: "ss_timing_jump_now",
  timingLate: "ss_timing_late",

  keyPress: "ss_key_press",
  targetKey: "ss_key_target",
  correctKey: "ss_key_correct",
  wrongKey: "ss_key_wrong",
  earlyKey: "ss_key_early",
  lateKey: "ss_key_late",

  jumpLaunch: "ss_jump_launch",
  landSafe: "ss_land_safe",
  landPlatform: "ss_land_platform",
  obstacleClear: "ss_obstacle_clear",

  chainStep: "ss_chain_step",
  chainComplete: "ss_chain_complete",

  checkpointReached: "ss_checkpoint_reached",
  retrySoft: "ss_retry_soft",
  checkpointRestart: "ss_checkpoint_restart",

  pause: "ss_pause",
  resume: "ss_resume",

  levelComplete: "ss_level_complete",
  summaryOpen: "ss_summary_open",
  summaryCountTick: "ss_summary_count_tick",

  progressSaved: "ss_progress_saved",
  syncLater: "ss_sync_later",

  healthyPlayReminder: "ss_healthy_play_reminder",

  assistToggle: "ss_assist_toggle",
  uiSelect: "ss_ui_select",
  uiBack: "ss_ui_back"
};
```

---

## 22. Volume and Mix Guidance

Recommended relative levels:

```text
ambient loop: very low
shape movement: very low to low
key press: low
active obstacle cue: low to medium-low
jump-now cue: medium-low
correct key: medium
wrong/early/late cue: low
landing: low to medium-low
checkpoint: medium
level complete: medium
summary: low to medium
Healthy Play: low and calm
```

Avoid loud surprise sounds.

No sound should be startling.

---

## 23. Anti-Spam Rules

Prevent repeated sounds from overwhelming students.

Recommended cooldowns:

```text
key press: very short cooldown or pooled audio
wrong key: 250ms–500ms cooldown
timing approach cue: once per obstacle
jump-now cue: once per active obstacle window
retry cue: once per retry event
checkpoint sound: once per checkpoint trigger
summary count tick: capped and not too dense
Healthy Play reminder: once per threshold
```

Do not play a cue every frame.

---

## 24. Mute Behavior

When sound is off:

```text
do not play event sounds
do not play ambient loop
do not play summary sounds
do not play Healthy Play sounds
visual feedback remains fully functional
```

When sound turns on mid-game:

```text
resume future sounds only
do not replay old sounds
do not restart a cue spam sequence
```

---

## 25. Accessibility Rules

Sound must never be required.

Students should be able to succeed with sound off.

Critical information must remain visual:

```text
active obstacle
target key
timing window
valid jump
wrong key
early key
late key
checkpoint reached
progress saved
sync later
Healthy Play reminder
```

Avoid audio-only instructions.

Avoid rapid or high-pitched sounds that may be unpleasant.

---

## 26. Implementation Guidance

Recommended implementation pattern:

```ts
function playShapeShifterSound(
  event: ShapeShifterSoundEvent,
  options?: {
    volume?: number;
    rate?: number;
    shapeId?: ShapeShifterShapeId;
    reducedMotion?: boolean;
    soundEnabled?: boolean;
    muted?: boolean;
  }
) {
  if (!options?.soundEnabled || options?.muted) return;

  // Route event to shared sound manager if available.
  // Respect global mute, assist settings, and browser playback state.
}
```

Use shared audio manager if available.

Avoid adding a standalone sound system unless the app does not already provide one.

---

## 27. Sound Ownership

### Main Runner / Level Engine owns

```text
runner start
shape movement sounds
jump launch
airborne soft cue
landing
obstacle clear
pause/resume runner-level sounds
level complete
```

### Keyboard Timing System owns

```text
active obstacle cue
timing preview / approach / ready / jump-now / late sounds
key press interpretation
correct key
wrong key
early key
late key
multi-key chain step
chain complete
```

### Progress / Summary System owns

```text
checkpoint reached
summary open
summary count-up
progress saved
sync later
Healthy Play reminder
replay / return UI sounds
```

### Shared Game Shell owns

```text
global sound toggle
pause modal shell sound if shared
assist panel sound if shared
Back to Gaming UI sound if shared
```

---

## 28. Guardrails

Do not use or add:

```text
coin sounds
gem sounds
cash sounds
cash register
wallet sounds
store purchase sounds
shop sounds
loot chest sounds
treasure sounds
jackpot sounds
slot-machine sounds
casino sounds
combat hits
weapon sounds
enemy sounds
monster sounds
danger alarms
sirens
explosions
fire sounds
death sounds
falling scream
harsh buzzer
sad trombone
laughing at mistakes
Game Over sting
You Lost sting
Mission Failed sting
shame-based audio
raw error sound
database failure alarm
```

---

## 29. Acceptance Checklist

Sound implementation is acceptable when:

```text
sound supports timing clarity
active obstacle cue is subtle
jump-now cue is clear but not stressful
correct key feedback feels responsive
wrong/early/late feedback is supportive
jump and landing sounds are soft
checkpoint sound feels relieving
retry sound is calm and non-punitive
summary sounds feel like learning progress, not currency
save success and sync-later sounds are calm
Healthy Play sound is non-judgmental
sound respects mute / sound toggle
students can succeed with sound off
no combat, danger, casino, money, rage, or shame sounds appear
audio does not spam or overwhelm
```

---

## 30. Final Sound Direction

Shape Shifter should sound like:

```text
a futuristic educational keyboard training course
```

It should not sound like:

```text
a casino
a combat runner
a rage platformer
a store/shop game
a punishment loop
a failure simulator
```

The sound goal is to help students build:

```text
keyboard confidence
timing awareness
rhythm
focus
persistence
checkpoint mastery
```

```
```
