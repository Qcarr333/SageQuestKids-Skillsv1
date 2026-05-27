````markdown
# Rhythm Row Typing Sound Notes

**Game:** Rhythm Row Typing  
**Module:** Sage Quest Kids – Skills  
**File:** `/assets/skills/rhythm-row-typing/sound-notes.md`  
**Related Assets:**

```text
/assets/skills/rhythm-row-typing/background.png
/assets/skills/rhythm-row-typing/sprite-sheet.png
/assets/skills/rhythm-row-typing/ui-state-sheet.png
/assets/skills/rhythm-row-typing/interaction-state-diagram.png
/assets/skills/rhythm-row-typing/asset-manifest.md
/assets/skills/rhythm-row-typing/animation-notes.md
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

This file defines sound and audio behavior for the Sage Quest Kids Skills game **Rhythm Row Typing**.

Rhythm Row Typing is a K–5 educational keyboarding and rhythm typing game where students practice typing letters, home-row patterns, key sequences, short words, and short prompts in time with gentle beat cues.

Sound should support:

```text
round start
beat readiness
active key focus
Perfect timing feedback
Good timing feedback
Early timing guidance
Late timing guidance
missed beat / retry support
pattern completion
next pattern loading
pause / resume
assist changes
round completion
save status
```

Sound should never be required to understand gameplay.

All important feedback must also be visible.

---

## 2. Sound Philosophy

Rhythm Row Typing audio should feel:

```text
magical
musical
friendly
rhythmic
calm
clear
supportive
kid-friendly
private-practice oriented
non-punitive
non-competitive
non-casino
```

It should not feel:

```text
nightclub-like
concert-battle based
arcade-punitive
public-performance based
combat-like
casino-like
loot-based
stressful
loud
shaming
overstimulating
```

The sound identity should be:

```text
gentle beat taps, soft timing chimes, warm rhythm-pad tones, calm musical sparkles, and supportive practice-studio feedback.
```

---

## 3. Core Audio Rule

Sound should clarify beat timing, not distract from keyboard practice.

Every sound should help answer one of these questions:

```text
Did the round start?
Which beat is active?
Which key should I press?
Did I press at the right time?
Was I early or late?
Should I keep going?
Did I complete the pattern?
Did the game pause?
Did my assist setting apply?
Did my progress save?
```

If a sound does not clarify one of those moments, keep it very subtle or omit it.

---

## 4. Sound Must Be Optional

Rhythm Row Typing must respect:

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
do not play beat sounds
do not play feedback sounds
do not play background ambience
keep all visual feedback available
```

No critical information should be audio-only.

---

## 5. System Ownership Rule

Rhythm Row Typing owns game-specific sound hooks.

Shared systems own shared sound/status behavior.

### Rhythm Row Typing owns

```text
rhythm round start sound
active beat cue sound
active key focus sound
Perfect timing sound
Good timing sound
Early timing cue sound
Late timing cue sound
missed beat / retry sound
pattern complete sound
next pattern sound
optional rhythm studio ambience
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
Rhythm Row Typing validates timing and input.
Keyboard Coach only renders guidance.
The rhythm lanes show beat targets.
The bottom keyboard is the only Keyboard Coach.
Early/Late is timing guidance, not punishment.
Sound is supportive, not required.
Assist settings never reduce XP.
Save failure is fail-soft.
```

---

## 6. Recommended Sound Palette

Use a light magical-music practice-studio palette.

Recommended sound families:

```text
soft beat tap
gentle metronome tick
warm rhythm-pad tone
short musical chime
soft glassy key tick
calm timing ripple
gentle lavender cue
friendly keep-going tone
small musical sparkle
soft practice-studio hum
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
crowd roar
competition buzzer
harsh wrong-answer buzzer
alarm
siren
combat hit
weapon sound
failure sting
nightclub bass drop
public performance applause pressure
leaderboard fanfare
```

Rhythm Row Typing should not sound like a casino, store, combat game, public stage competition, failure drill, nightclub, or leaderboard event.

---

## 7. Volume Guidelines

All Rhythm Row Typing sounds should be soft and secondary to gameplay.

Recommended relative volume:

```text
Background ambience: 5%–10%
Round start: 15%–25%
Beat cue / metronome cue: 8%–18%
Active key focus: 10%–20%
Perfect timing: 25%–40%
Good timing: 20%–35%
Early / Late timing cue: 15%–25%
Missed / Retry cue: 15%–25%
Pattern complete: 30%–45%
Pause / Resume: 15%–25%
Round complete: handled by shared XP / Round Summary System
Save status: handled by shared XP / Round Summary System or Supabase status UI
```

Avoid sudden loud sounds.

No sound should startle the student.

---

## 8. Background Ambience

### Purpose

Optional ambience can support the magical rhythm studio theme.

### Suggested Sound

```text
very soft practice-studio hum
gentle room tone
light musical shimmer
quiet soft pad ambience
subtle rhythm-lane sparkle
```

### Rules

Background ambience should:

```text
be optional
respect soundEnabled
loop smoothly if used
stay very quiet
not compete with beat timing
not mask keyboard input feedback
not imply public performance pressure
not include crowd sounds
not include nightclub bass
not include tense arcade energy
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
gentle musical shimmer
quiet beat-pad preview
```

### Start Rhythm Round

When the student selects Start Rhythm Round:

```text
short rising rhythm chime
soft metronome-ready tick
gentle beat-lane start tone
```

Suggested hook:

```ts
playRhythmRowTypingSound("round_start");
```

### Avoid

Do not use:

```text
race horn
alarm
battle start sound
crowd cheer
stage-show fanfare
nightclub drop
arcade countdown pressure
```

The round should begin calmly.

---

## 10. Beat Cue / Metronome Sound

### Purpose

Beat cue sound can help students feel timing without becoming overwhelming.

### Suggested Sound

```text
soft metronome tick
quiet beat-pad tap
gentle woodblock-like tap
soft glass rhythm click
```

Suggested hook:

```ts
playRhythmRowTypingSound("beat_cue");
```

### Rules

Beat cue sound should be:

```text
optional
soft
consistent
not distracting
not required for gameplay
not used when sound is off
not too frequent at high speeds
```

### MVP Recommendation

Use beat cue sound sparingly.

For K–2, beat cue may help when sound is enabled.

For 3rd–5th, beat cue can be subtle or optional.

### Avoid

Do not use:

```text
loud metronome click
sharp beep
alarm tick
stressful countdown sound
club beat
heavy bass
```

---

## 11. Active Key Focus Sound

### Purpose

Active key focus sound indicates the current key or prompt target.

### Suggested Sound

```text
tiny key-focus chime
soft teal tick
light note tap
quiet keyboard-ready tone
```

Suggested hook:

```ts
playRhythmRowTypingSound("active_key_focus");
```

### Rules

Use sparingly.

Do not play repeatedly every frame.

Do not play for every visual pulse.

### Accessibility Note

Audio should not be the only cue for active key selection.

The key prompt token and Keyboard Coach target key must also be visually highlighted.

---

## 12. Perfect Timing Sound

### Purpose

Perfect timing sound confirms that the student pressed the correct key at the ideal beat moment.

### Suggested Sound

```text
bright but soft lime chime
short musical sparkle
clean bell-like success tone
gentle timing-ring shimmer
```

Suggested hook:

```ts
playRhythmRowTypingSound("perfect_timing");
```

### Timing

Play immediately after validation confirms Perfect timing.

### Rules

Sound should be:

```text
short
responsive
satisfying
not too loud
not cash-like
not jackpot-like
not competitive
```

### Visual Copy

```text
Perfect!
```

### Avoid

Do not use:

```text
coin pickup
cash sound
jackpot chime
slot-machine tone
loot pickup
crowd cheer
leaderboard fanfare
```

Perfect timing is learning progress, not currency, loot, or public competition.

---

## 13. Good Timing Sound

### Purpose

Good timing sound confirms that the student pressed the correct key within the acceptable beat window.

### Suggested Sound

```text
soft sky-blue chime
gentle note bloom
short success tap
warm rhythm-pad tone
```

Suggested hook:

```ts
playRhythmRowTypingSound("good_timing");
```

### Rules

Good timing should sound successful.

Do not make it sound like a lesser or disappointing outcome.

### Visual Copy

```text
Nice timing!
Great rhythm!
```

### Avoid

Do not use:

```text
disappointment cue
half-failure tone
low-score tone
comparison tone
```

Good timing is still successful progress.

---

## 14. Early Timing Sound

### Purpose

Early timing sound gently guides the student to wait for the beat.

### Suggested Sound

```text
soft lavender cue
gentle timing nudge
quiet off-beat shimmer
subtle delayed-note cue
```

Suggested hook:

```ts
playRhythmRowTypingSound("early_timing");
```

### Rules

Early timing sound should be:

```text
gentle
brief
instructional
not punitive
less energetic than Perfect/Good
```

### Visual Copy

```text
A little early — try the next beat.
```

### Avoid

Do not use:

```text
wrong-answer buzzer
failure sting
red-alert beep
sharp error sound
public correction sound
```

Early timing is guidance, not punishment.

---

## 15. Late Timing Sound

### Purpose

Late timing sound gently guides the student to listen and prepare for the next beat.

### Suggested Sound

```text
soft blue-lavender cue
gentle low note
quiet timing nudge
subtle follow-the-beat tone
```

Suggested hook:

```ts
playRhythmRowTypingSound("late_timing");
```

### Rules

Late timing sound should be:

```text
gentle
brief
supportive
not punitive
not shame-based
```

### Visual Copy

```text
A little late — keep listening.
```

### Avoid

Do not use:

```text
too-slow buzzer
sad trombone
failure sting
alarm
system-error sound
```

Late timing is guidance, not punishment.

---

## 16. Missed Beat / Retry Sound

### Purpose

Missed beat / retry sound should help the student continue.

### Suggested Sound

```text
soft purple shimmer
gentle muted tap
friendly keep-going tone
quiet retry chime
```

Suggested hook:

```ts
playRhythmRowTypingSound("missed_retry");
```

### Rules

Retry sound should be:

```text
soft
brief
non-punitive
lower energy than Perfect/Good
clearly not a failure buzzer
```

### Visual Copy

```text
Keep going — try the highlighted key.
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
Game Over tone
laughing sound
```

Missed beat is a retry/support state, not punishment or failure.

---

## 17. Pattern Complete Sound

### Purpose

Pattern complete sound is the main positive audio moment.

### Suggested Sound

```text
warm musical phrase-complete chime
soft rhythm flourish
gentle upward chord
short magical music sparkle
```

Suggested hook:

```ts
playRhythmRowTypingSound("pattern_complete");
```

### Rules

Pattern complete sound should feel:

```text
satisfying
encouraging
short
non-casino
non-competitive
non-loot-based
not public-performance based
```

### Visual Copy

```text
Great job!
You found the rhythm.
Pattern complete!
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
crowd roar
public applause pressure
concert victory blast
```

Pattern completion is skill growth, not loot or public performance.

---

## 18. Next Pattern Sound

### Purpose

Next pattern sound transitions from a completed pattern to the next rhythm challenge.

### Suggested Sound

```text
soft rhythm-lane reset
short beat-pad shimmer
light note sweep
gentle next-pattern tone
```

Suggested hook:

```ts
playRhythmRowTypingSound("next_pattern");
```

### Rules

Keep this subtle.

If pattern complete already played a sound, next-pattern sound may be skipped to avoid clutter.

---

## 19. Pause / Resume Sounds

### Pause

Suggested sound:

```text
soft UI pause click
small rhythm-lane settle
```

Suggested hook:

```ts
playRhythmRowTypingSound("pause");
```

### Resume

Suggested sound:

```text
soft resume chime
small beat-ready tick
```

Suggested hook:

```ts
playRhythmRowTypingSound("resume");
```

### Rules

Pause/resume sounds should be owned by Shared Game Shell if already implemented there.

Do not duplicate shared pause sounds inside Rhythm Row Typing.

If Shared Game Shell already handles pause/resume audio, Rhythm Row Typing should not play a second sound.

---

## 20. Assist Settings Sounds

Assist setting sounds should be owned by Accessibility / Assist Controls where possible.

If Rhythm Row Typing reacts to assist changes, optional game-specific sound may be:

```text
soft toggle tick
quiet support chime
gentle timing-adjust tone
```

Suggested hooks:

```ts
playAssistSound("setting_changed");
playAssistSound("preference_saved");
```

Do not play separate Rhythm Row Typing sounds if shared assist controls already handle them.

### Avoid

Do not use:

```text
mode downgrade sound
penalty sound
warning sound
Easy Mode sound
Bad Rhythm cue
remedial cue
```

Assist settings are normal support controls and never reduce XP.

---

## 21. Reduced Motion and Sound

Reduced Motion primarily affects visuals, but it can also reduce audio intensity if needed.

When Reduced Motion is on:

```text
keep sounds short
avoid rapid repeated sounds
avoid audio tied to removed particles
avoid pulsing/repeating audio
avoid looping shimmer sounds
keep beat cue optional and gentle
```

Reduced Motion should not mute the game automatically.

Sound On/Off remains controlled by sound settings.

---

## 22. High Contrast and Sound

High Contrast does not require a sound change.

However:

```text
all high contrast feedback must remain visually clear without sound
sound may reinforce but never replace visual state
```

---

## 23. Slower Beat Sound Behavior

When Slower Beat is enabled:

```text
beat cue may slow with the beat interval
audio cadence should match visual cadence
do not add penalty sounds
do not imply lower score
do not label as Easy Mode
```

Slower Beat supports timing practice and never reduces XP.

---

## 24. Simplified Patterns and Extra Timing Hints Sounds

Simplified Patterns and Extra Timing Hints should not receive penalty, downgrade, or remedial sounds.

Allowed:

```text
gentle support chime
soft timing hint tap
quiet helper note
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

## 25. Practice Without Timer Sound Behavior

Practice Without Timer should not sound like a penalty or downgrade.

Allowed:

```text
calm practice-mode chime
soft setting confirmation
gentle relaxed beat tone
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

## 26. Round End / Summary Sounds

Round end and summary sounds should be handled by XP / Round Summary System.

Rhythm Row Typing may trigger:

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

Rhythm Row Typing should not duplicate the summary success sound.

---

## 27. Supabase Save / Sync Sounds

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

## 28. Sound Event Map

Recommended Rhythm Row Typing game-specific sound events:

```ts
type RhythmRowTypingSoundEvent =
  | "round_start"
  | "beat_cue"
  | "active_key_focus"
  | "perfect_timing"
  | "good_timing"
  | "early_timing"
  | "late_timing"
  | "missed_retry"
  | "pattern_complete"
  | "next_pattern"
  | "pause"
  | "resume";
```

Optional future events:

```ts
type RhythmRowTypingOptionalSoundEvent =
  | "timing_ring_ready"
  | "pattern_progress_lock"
  | "assist_applied"
  | "slower_beat_applied"
  | "simplified_patterns_applied"
  | "extra_timing_hints_applied"
  | "practice_without_timer_applied"
  | "reduced_motion_applied"
  | "high_contrast_applied";
```

---

## 29. Suggested Sound Config

```ts
type RhythmRowTypingSoundConfig = {
  soundEnabled: boolean;
  beatCueEnabled: boolean;
  ambienceEnabled: boolean;
  volume: number;
  beatCueVolume: number;
  ambienceVolume: number;
  feedbackVolume: number;
  uiVolume: number;
};
```

Recommended default:

```ts
const rhythmRowTypingSoundDefaults: RhythmRowTypingSoundConfig = {
  soundEnabled: true,
  beatCueEnabled: true,
  ambienceEnabled: false,
  volume: 0.45,
  beatCueVolume: 0.14,
  ambienceVolume: 0.06,
  feedbackVolume: 0.34,
  uiVolume: 0.24
};
```

---

## 30. Suggested Sound Metadata

```ts
type RhythmRowTypingSoundDefinition = {
  id: RhythmRowTypingSoundEvent;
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
const rhythmRowTypingSoundDefinitions: RhythmRowTypingSoundDefinition[] = [
  {
    id: "round_start",
    description: "Short rising rhythm chime when a rhythm typing round begins.",
    category: "ui",
    volume: 0.25,
    maxDurationMs: 700,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "beat_cue",
    description: "Soft metronome or beat-pad tap for timing support.",
    category: "gameplay",
    volume: 0.14,
    maxDurationMs: 180,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "active_key_focus",
    description: "Tiny key-focus chime or soft note tap for active key prompt.",
    category: "gameplay",
    volume: 0.18,
    maxDurationMs: 300,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "perfect_timing",
    description: "Short bright-but-soft chime confirming Perfect timing.",
    category: "feedback",
    volume: 0.36,
    maxDurationMs: 350,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "good_timing",
    description: "Gentle note bloom or rhythm-pad tone confirming Good timing.",
    category: "feedback",
    volume: 0.3,
    maxDurationMs: 300,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "early_timing",
    description: "Soft lavender timing cue when the key is pressed a little early.",
    category: "feedback",
    volume: 0.22,
    maxDurationMs: 300,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "late_timing",
    description: "Soft blue-lavender timing cue when the key is pressed a little late.",
    category: "feedback",
    volume: 0.22,
    maxDurationMs: 300,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "missed_retry",
    description: "Gentle muted shimmer for supportive missed beat or retry feedback.",
    category: "feedback",
    volume: 0.22,
    maxDurationMs: 300,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "pattern_complete",
    description: "Warm musical phrase-complete chime for completed rhythm pattern.",
    category: "feedback",
    volume: 0.4,
    maxDurationMs: 900,
    canOverlap: false,
    respectsMute: true
  }
];
```

---

## 31. Overlap / Spam Prevention

Rhythm games can create too many rapid sounds.

Rules:

```text
beat_cue should not stack
active_key_focus should have cooldown
Perfect/Good timing sounds should not overlap excessively
Early/Late cue should not spam repeatedly
missed_retry should not spam repeatedly
pattern_complete should not overlap with next_pattern if too close
pause/resume should not duplicate shared shell sounds
```

Recommended cooldowns:

```ts
const rhythmRowTypingSoundCooldowns = {
  beat_cue: 200,
  active_key_focus: 400,
  perfect_timing: 200,
  good_timing: 200,
  early_timing: 350,
  late_timing: 350,
  missed_retry: 400,
  pattern_complete: 900,
  next_pattern: 600
};
```

---

## 32. Accessibility Rules

Sound must support accessibility.

Requirements:

```text
sound is optional
beat cue is optional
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
active beat target must still be visually clear
current key prompt must still be visually clear
timing ring must still be visually clear
Perfect/Good feedback must still show visual feedback
Early/Late guidance must still show visible support copy
Missed/Retry must still show friendly copy
pattern complete must still show visual success feedback
save status must still show text
```

---

## 33. Grade-Level Audio Behavior

### K–2

Sounds may be:

```text
slightly warmer
slightly more playful
clearer beat cue if enabled
clearer positive confirmation
gentler retry tone
more obvious timing support
```

Avoid overloading with too many sounds.

### 3rd–5th

Sounds should be:

```text
slightly cleaner
less babyish
less frequent
more polished
more focused on timing confirmation
optional beat cue
```

Do not force older students into overly childish audio.

---

## 34. Performance Rules

Audio should be lightweight and timing-safe.

Avoid:

```text
large audio files
many simultaneous loops
long background tracks
audio decoding during gameplay
uncontrolled overlapping sounds
beat sounds that drift out of sync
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
keep beat cue aligned with visual beat state
```

---

## 35. Implementation Notes for Codex

Codex should:

```text
use existing shared sound/mute system if available
avoid creating a separate sound system for Rhythm Row Typing
route sound through shared settings
keep Rhythm Row Typing sounds short and optional
avoid sound spam during beat practice
coordinate with Keyboard Coach and Shared Game Shell
avoid duplicate pause/summary/save sounds
hide raw save errors and avoid error sounds
respect Accessibility / Assist Controls
```

Suggested helper shape:

```ts
function playRhythmRowTypingSound(event: RhythmRowTypingSoundEvent): void {
  if (!soundEnabled) return;
  // Use existing shared sound helper if available.
}
```

Do not create a new audio architecture if one already exists.

---

## 36. Testing Checklist

### Sound Toggle

* [ ] Sound toggle disables Rhythm Row Typing sounds.
* [ ] Global mute disables Rhythm Row Typing sounds.
* [ ] Visual feedback still works with sound off.
* [ ] No sound plays while muted.

### Beat Cue

* [ ] Beat cue is soft.
* [ ] Beat cue does not stack.
* [ ] Beat cue matches the visual beat state.
* [ ] Beat cue can be disabled if supported.
* [ ] Beat cue does not create pressure.

### Gameplay Sounds

* [ ] Round start sound is soft.
* [ ] Active key focus sound does not spam.
* [ ] Perfect timing sound is responsive.
* [ ] Good timing sound is positive.
* [ ] Early timing sound is gentle.
* [ ] Late timing sound is gentle.
* [ ] Missed/retry sound is supportive.
* [ ] Pattern complete sound is satisfying but not casino-like.
* [ ] Next pattern sound does not clutter.

### Shared System Boundaries

* [ ] Shared Game Shell owns pause sound if already implemented.
* [ ] XP / Round Summary System owns round summary sound.
* [ ] Supabase/summary system owns save-status sound if any.
* [ ] Keyboard Coach owns keyboard guidance sounds if any.
* [ ] Rhythm Row Typing does not duplicate shared sounds.

### Accessibility

* [ ] No critical feedback is audio-only.
* [ ] Perfect/Good feedback is visible and audible if sound is on.
* [ ] Early/Late feedback is visible and audible if sound is on.
* [ ] Missed/Retry feedback is visible and audible if sound is on.
* [ ] Pattern complete feedback is visible and audible if sound is on.
* [ ] Sound off mode remains fully playable.
* [ ] Reduced Motion does not create sound conflicts.
* [ ] High Contrast remains visual and does not depend on sound.
* [ ] Slower Beat, Simplified Patterns, Extra Timing Hints, and Practice Without Timer do not trigger penalty sounds.

### Guardrails

* [ ] No coin sounds.
* [ ] No gem sounds.
* [ ] No cash register sounds.
* [ ] No casino sounds.
* [ ] No jackpot sounds.
* [ ] No loot chest sounds.
* [ ] No shop unlock sounds.
* [ ] No leaderboard fanfare.
* [ ] No public applause pressure.
* [ ] No crowd roar.
* [ ] No harsh buzzer.
* [ ] No failure sting.
* [ ] No alarm/siren.
* [ ] No combat sounds.
* [ ] No weapon sounds.
* [ ] No scary stage sounds.
* [ ] No nightclub bass drop.
* [ ] No shame-based audio.

---

## 37. Acceptance Criteria

Rhythm Row Typing sound design is acceptable when:

```text
sound is optional
sound respects global mute and soundEnabled
beat cue is gentle and optional
Perfect timing sounds positive but not casino-like
Good timing sounds successful
Early/Late cues sound like timing guidance, not punishment
Missed/Retry sounds supportive
pattern completion sounds rewarding without coins/gems/cash
no casino/reward-store sounds are used
no loot/store sounds are used
no leaderboard/crowd pressure sounds are used
no combat sounds are used
no harsh failure sounds are used
no critical information is audio-only
shared systems are not duplicated
audio does not spam during rhythm practice
game remains fully playable without sound
```

---

## 38. Final Direction

Rhythm Row Typing sound should feel like:

```text
gentle beat taps, soft timing chimes, warm rhythm-pad tones, calm musical sparkles, and supportive practice-studio feedback.
```

It should not feel like:

```text
a nightclub, concert battle, public performance contest, arcade punishment loop, casino reward system, store currency system, leaderboard challenge, or pressure-heavy typing test.
```

Use sound to support beat clarity, key recognition, rhythm fluency, accessibility, and calm gameplay flow.

````

That closes the core **Rhythm Row Typing implementation-support asset package**:

```text
/assets/skills/rhythm-row-typing/background.png
/assets/skills/rhythm-row-typing/sprite-sheet.png
/assets/skills/rhythm-row-typing/ui-state-sheet.png
/assets/skills/rhythm-row-typing/interaction-state-diagram.png
/assets/skills/rhythm-row-typing/asset-manifest.md
/assets/skills/rhythm-row-typing/animation-notes.md
/assets/skills/rhythm-row-typing/sound-notes.md
````
