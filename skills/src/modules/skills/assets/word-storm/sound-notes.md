````markdown
# Word Storm Sound Notes

**Game:** Word Storm  
**Module:** Sage Quest Kids – Skills  
**File:** `/assets/skills/word-storm/sound-notes.md`  
**Related Assets:**

```text
/assets/skills/word-storm/background.png
/assets/skills/word-storm/sprite-sheet.png
/assets/skills/word-storm/ui-state-sheet.png
/assets/skills/word-storm/interaction-state-diagram.png
/assets/skills/word-storm/asset-manifest.md
/assets/skills/word-storm/animation-notes.md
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

This file defines sound and audio behavior for the Sage Quest Kids Skills game **Word Storm**.

Word Storm is a K–5 educational falling-word typing game where words drift and fall through a magical word-weather sky. Students type words to clear them before they reach the bottom.

Sound should support:

```text
word focus
typing feedback
correct input
gentle retry
missed word feedback
word completion
pause/resume
assist changes
round completion
save status
```

Sound should never be required to understand gameplay.

All important feedback must also be visible.

---

## 2. Sound Philosophy

Word Storm audio should feel:

```text
magical
airy
light
windy
calm
encouraging
literacy-themed
kid-friendly
non-scary
non-punitive
```

It should not feel:

```text
dangerous
storm-disaster themed
combat-like
casino-like
punishing
stressful
loud
shaming
overstimulating
```

The sound identity should be:

```text
soft magical wind, gentle chimes, light typing confirmation, calm cloud puffs, and friendly word-completion tones.
```

---

## 3. Core Audio Rule

Sound should clarify feedback, not distract from typing.

Every sound should help answer one of these questions:

```text
Did the round start?
Which word is active?
Did I press the correct key?
Should I try again?
Did I complete the word?
Did the word reach the bottom?
Did the game pause?
Did my assist setting apply?
Did my progress save?
```

If a sound does not clarify one of those moments, keep it very subtle or omit it.

---

## 4. Sound Must Be Optional

Word Storm must respect:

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
do not play pronunciation hooks
keep all visual feedback available
```

No critical information should be audio-only.

---

## 5. System Ownership Rule

Word Storm owns game-specific sound hooks.

Shared systems own shared sound/status behavior.

### Word Storm owns

```text
word spawn sound
active word focus sound
correct key sound
retry sound
missed word sound
word complete sound
next word sound
gentle wind ambience if implemented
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
Word Storm validates input.
Keyboard Coach only renders guidance.
Sound is supportive, not required.
Assist settings never reduce XP.
Save failure is fail-soft.
```

---

## 6. Recommended Sound Palette

Use a light magical-air palette.

Recommended sound families:

```text
soft wind whoosh
gentle chime
small glassy pop
light paper flutter
soft cloud puff
warm success tone
subtle sparkle
quiet UI click
calm sync status tone
```

Avoid:

```text
cash register
coin pickup
gem burst
casino jackpot
slot machine
harsh buzzer
alarm
siren
explosion
thunder crash
scary lightning crack
combat hit
failure sting
crowd cheering
leaderboard fanfare
```

Word Storm should not sound like a store, casino, battle game, or scary storm.

---

## 7. Volume Guidelines

All Word Storm sounds should be soft and secondary to gameplay.

Recommended relative volume:

```text
Background ambience: 5%–12%
Word spawn: 15%–25%
Correct key: 20%–35%
Retry cue: 15%–25%
Missed word: 15%–25%
Word complete: 30%–45%
Pause/resume: 15%–25%
Round complete: handled by shared XP / Round Summary System
Save status: handled by shared XP / Round Summary System or Supabase status UI
```

Avoid sudden loud sounds.

No sound should startle the student.

---

## 8. Background Ambience

### Purpose

Optional ambience can support the magical sky/wind theme.

### Suggested Sound

```text
very soft magical wind bed
light airy shimmer
barely audible cloud atmosphere
```

### Rules

Background ambience should:

```text
be optional
respect soundEnabled
loop smoothly if used
stay very quiet
not compete with typing feedback
not include scary thunder
not include intense storm rumble
```

### MVP Recommendation

For MVP, ambience can be omitted.

If used, keep it extremely subtle.

### Avoid

Do not use:

```text
loud wind storm
thunderclap
tornado sound
heavy rain
danger ambience
ominous rumble
```

---

## 9. Start / Ready State Sounds

### Start Screen

Optional:

```text
soft UI hover
soft UI click
gentle wind shimmer
```

### Start Round

When the student selects Start Round:

```text
short upward wind chime
soft “ready” whoosh
```

Suggested hook:

```ts
playWordStormSound("round_start");
```

### Avoid

Do not use:

```text
race horn
alarm
countdown buzzer
combat start sound
dramatic storm crash
```

The round should begin calmly.

---

## 10. Word Spawn Sound

### Purpose

Word spawn sound indicates a new word is entering the play area.

### Suggested Sound

```text
soft paper flutter
light wind carry-in
small airy whoosh
```

Suggested hook:

```ts
playWordStormSound("word_spawn");
```

### Timing

Play when:

```text
new falling word container appears
next word begins after word completion
```

### Avoid

Do not make every spawned decorative/non-active word noisy.

For MVP, only play the sound for the primary active word.

---

## 11. Active Word Focus Sound

### Purpose

Active word focus sound indicates the current word to type.

### Suggested Sound

```text
tiny focus chime
soft teal-glow shimmer
light wind ring
```

Suggested hook:

```ts
playWordStormSound("active_word_focus");
```

### Rules

Use sparingly.

Do not play repeatedly every frame.

Do not play for every non-active word.

### Reduced Motion / Accessibility Note

Audio should not be the only cue for active word selection.

The active word must also be visually highlighted.

---

## 12. Correct Key Sound

### Purpose

Correct key sound confirms that the student typed the expected letter.

### Suggested Sound

```text
soft key sparkle
gentle glass tick
small lime chime
light tap-confirm sound
```

Suggested hook:

```ts
playWordStormSound("correct_key");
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
```

### Avoid

Do not use:

```text
coin pickup
cash sound
jackpot chime
arcade prize sound
slot-machine tone
```

Correct typing is learning progress, not currency.

---

## 13. Typed Progress Sound

Typed progress sound may be the same as correct key sound.

For MVP:

```text
Use correct_key sound only.
Do not add a second sound for each typed progress update.
```

This prevents audio clutter.

If added later, use a very quiet letter-lock sound.

Suggested hook:

```ts
playWordStormSound("letter_lock");
```

---

## 14. Retry / Incorrect Key Sound

### Purpose

Retry sound should gently signal that the student should try the highlighted key again.

### Suggested Sound

```text
soft muted chime
gentle low sparkle
small friendly “try again” tap
quiet purple shimmer
```

Suggested hook:

```ts
playWordStormSound("retry_key");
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

## 15. Missed Word Sound

### Purpose

Missed word sound indicates the word reached the bottom while keeping the experience supportive.

### Suggested Sound

```text
soft cloud puff
gentle wind swirl
quiet whoosh-down
calm “try again” poof
```

Suggested hook:

```ts
playWordStormSound("missed_word");
```

### Rules

Missed word sound should:

```text
stay soft
avoid danger tones
avoid scary storm effects
support retry
not imply failure or loss
```

### Friendly Copy

Visual copy should say:

```text
Keep going — try that word again.
```

### Avoid

Do not use:

```text
explosion
thunder crash
alarm
loss sound
failure sting
XP loss sound
```

Missed words are retry moments, not failure states.

---

## 16. Word Complete Sound

### Purpose

Word complete sound is the main positive audio moment.

### Suggested Sound

```text
warm magical chime
soft wind sparkle
gentle success chord
light upward shimmer
```

Suggested hook:

```ts
playWordStormSound("word_complete");
```

### Rules

Word complete sound should feel:

```text
satisfying
encouraging
short
non-casino
non-competitive
```

### Visual Copy

```text
Great job!
You built the word.
```

### Avoid

Do not use:

```text
jackpot
cash register
coin shower
gem burst
leaderboard fanfare
combat victory
crowd roar
```

---

## 17. Next Word Sound

### Purpose

Next word sound transitions from a completed word to the next target.

### Suggested Sound

```text
short wind whoosh
soft page flutter
small air sweep
```

Suggested hook:

```ts
playWordStormSound("next_word");
```

### Rules

Keep this subtle.

If word completion already played a sound, next-word sound may be skipped to avoid clutter.

---

## 18. Pronunciation / Listen Hook

Word Storm may optionally include pronunciation support.

### Purpose

A pronunciation hook can help students hear the completed word.

### Suggested Behavior

When word is complete:

```text
show optional listen icon
student can tap/click listen
system speaks or plays word audio if supported
sound respects mute setting
```

Suggested hook:

```ts
playWordPronunciation(completedWord);
```

### Rules

Pronunciation should be:

```text
optional
clear
not automatic unless product decision supports it
respect soundEnabled
respect global mute
age-appropriate
```

### MVP Recommendation

For MVP:

```text
show optional pronunciation hook only if audio/text-to-speech infrastructure already exists
otherwise safely stub or omit
```

---

## 19. Pause / Resume Sounds

### Pause

Suggested sound:

```text
soft UI pause click
small cloud settle
```

Suggested hook:

```ts
playWordStormSound("pause");
```

### Resume

Suggested sound:

```text
soft resume whoosh
small wind restart
```

Suggested hook:

```ts
playWordStormSound("resume");
```

### Rules

Pause/resume sounds should be owned by Shared Game Shell if already implemented there.

Do not duplicate shared pause sounds inside Word Storm.

If Shared Game Shell already handles pause/resume audio, Word Storm should not play a second sound.

---

## 20. Assist Settings Sounds

Assist setting sounds should be owned by Accessibility / Assist Controls where possible.

If Word Storm reacts to assist changes, optional game-specific sound may be:

```text
soft toggle tick
quiet comfort chime
```

Suggested hooks:

```ts
playAssistSound("setting_changed");
playAssistSound("preference_saved");
```

Do not play separate Word Storm sounds if shared assist controls already handle them.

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

## 21. Reduced Motion and Sound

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

## 22. High Contrast and Sound

High Contrast does not require a sound change.

However:

```text
all high contrast feedback must remain visually clear without sound
sound may reinforce but never replace visual state
```

---

## 23. Round End / Summary Sounds

Round end and summary sounds should be handled by XP / Round Summary System.

Word Storm may trigger:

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

Word Storm should not duplicate the summary success sound.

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
```

Save failure is fail-soft and should not sound scary.

---

## 25. Sound Event Map

Recommended Word Storm game-specific sound events:

```ts
type WordStormSoundEvent =
  | "round_start"
  | "word_spawn"
  | "active_word_focus"
  | "correct_key"
  | "retry_key"
  | "missed_word"
  | "word_complete"
  | "next_word"
  | "pause"
  | "resume";
```

Optional future events:

```ts
type WordStormOptionalSoundEvent =
  | "letter_lock"
  | "pronunciation_play"
  | "assist_applied"
  | "reduced_motion_applied"
  | "high_contrast_applied";
```

---

## 26. Suggested Sound Config

```ts
type WordStormSoundConfig = {
  soundEnabled: boolean;
  ambienceEnabled: boolean;
  pronunciationEnabled: boolean;
  volume: number;
  ambienceVolume: number;
  feedbackVolume: number;
  uiVolume: number;
};
```

Recommended default:

```ts
const wordStormSoundDefaults: WordStormSoundConfig = {
  soundEnabled: true,
  ambienceEnabled: false,
  pronunciationEnabled: false,
  volume: 0.45,
  ambienceVolume: 0.08,
  feedbackVolume: 0.35,
  uiVolume: 0.25
};
```

---

## 27. Suggested Sound Metadata

```ts
type WordStormSoundDefinition = {
  id: WordStormSoundEvent;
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
const wordStormSoundDefinitions: WordStormSoundDefinition[] = [
  {
    id: "round_start",
    description: "Soft upward wind chime when a round begins.",
    category: "ui",
    volume: 0.25,
    maxDurationMs: 700,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "word_spawn",
    description: "Light paper flutter or wind carry-in for a new active word.",
    category: "gameplay",
    volume: 0.2,
    maxDurationMs: 500,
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
    id: "missed_word",
    description: "Soft cloud puff or wind swirl for a missed word retry moment.",
    category: "feedback",
    volume: 0.24,
    maxDurationMs: 600,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "word_complete",
    description: "Warm magical chime for completing a word.",
    category: "feedback",
    volume: 0.38,
    maxDurationMs: 900,
    canOverlap: false,
    respectsMute: true
  }
];
```

---

## 28. Overlap / Spam Prevention

Typing games can create too many rapid sounds.

Rules:

```text
correct_key may overlap lightly, but should be short
retry_key should not spam repeatedly
missed_word should not overlap with itself
word_complete should not overlap with next_word if too close
active_word_focus should have cooldown
word_spawn should only play for primary active word
```

Recommended cooldowns:

```ts
const wordStormSoundCooldowns = {
  active_word_focus: 400,
  word_spawn: 250,
  retry_key: 300,
  missed_word: 500,
  word_complete: 700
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
active word must still be visually clear
correct input must still show visual feedback
retry must still show friendly copy
missed word must still show friendly copy
word complete must still show visual success feedback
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
avoid creating a separate sound system for Word Storm
route sound through shared settings
keep Word Storm sounds short and optional
avoid sound spam during typing
coordinate with Keyboard Coach and Shared Game Shell
avoid duplicate pause/summary/save sounds
hide raw save errors and avoid error sounds
respect Accessibility / Assist Controls
```

Suggested helper shape:

```ts
function playWordStormSound(event: WordStormSoundEvent): void {
  if (!soundEnabled) return;
  // Use existing shared sound helper if available.
}
```

Do not create a new audio architecture if one already exists.

---

## 33. Testing Checklist

### Sound Toggle

* [ ] Sound toggle disables Word Storm sounds.
* [ ] Global mute disables Word Storm sounds.
* [ ] Visual feedback still works with sound off.
* [ ] No sound plays while muted.

### Gameplay Sounds

* [ ] Round start sound is soft.
* [ ] Word spawn sound is subtle.
* [ ] Active word focus sound does not spam.
* [ ] Correct key sound is responsive.
* [ ] Retry sound is gentle.
* [ ] Missed word sound is non-punitive.
* [ ] Word complete sound is satisfying but not casino-like.
* [ ] Next word sound does not clutter.

### Shared System Boundaries

* [ ] Shared Game Shell owns pause sound if already implemented.
* [ ] XP / Round Summary System owns round summary sound.
* [ ] Supabase/summary system owns save-status sound if any.
* [ ] Keyboard Coach owns keyboard guidance sounds if any.
* [ ] Word Storm does not duplicate shared sounds.

### Accessibility

* [ ] No critical feedback is audio-only.
* [ ] Retry feedback is visible and audible if sound is on.
* [ ] Missed word feedback is visible and audible if sound is on.
* [ ] Sound off mode remains fully playable.
* [ ] Reduced Motion does not create sound conflicts.
* [ ] High Contrast remains visual and does not depend on sound.

### Guardrails

* [ ] No coin sounds.
* [ ] No gem sounds.
* [ ] No cash register sounds.
* [ ] No casino sounds.
* [ ] No jackpot sounds.
* [ ] No harsh buzzer.
* [ ] No failure sting.
* [ ] No alarm/siren.
* [ ] No thunder crash or scary storm sound.
* [ ] No combat sounds.
* [ ] No leaderboard fanfare.
* [ ] No shame-based audio.

---

## 34. Acceptance Criteria

Word Storm sound design is acceptable when:

```text
sound is optional
sound respects global mute and soundEnabled
correct feedback sounds supportive
retry feedback sounds gentle
missed word sounds non-punitive
word complete sounds rewarding without coins/gems/cash
no scary storm sounds are used
no casino/reward-store sounds are used
no harsh failure sounds are used
no critical information is audio-only
shared systems are not duplicated
audio does not spam during typing
game remains fully playable without sound
```

---

## 35. Final Direction

Word Storm sound should feel like:

```text
soft magical wind, light typing confirmation, friendly cloud feedback, and calm word-completion encouragement.
```

It should not feel like:

```text
a thunderstorm disaster, typing punishment tool, casino reward loop, store currency system, combat game, or failure alarm.
```

Use sound to support reading, typing, confidence, accessibility, and calm gameplay flow.

````


