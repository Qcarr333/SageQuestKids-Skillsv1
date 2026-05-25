````markdown
# Droplets Sound Notes

**Game:** Droplets  
**Module:** Sage Quest Kids – Skills  
**File:** `/assets/skills/droplets/sound-notes.md`  
**Related Assets:**

```text
/assets/skills/droplets/background.png
/assets/skills/droplets/sprite-sheet.png
/assets/skills/droplets/ui-state-sheet.png
/assets/skills/droplets/interaction-state-diagram.png
/assets/skills/droplets/asset-manifest.md
/assets/skills/droplets/animation-notes.md
````

---

## 1. Purpose

This file defines the sound and audio behavior for the Droplets game.

The goal is to help Codex refine Droplets with sound rules that are:

* calm
* educational
* accessible
* non-punitive
* non-monetized
* not overstimulating
* consistent with the Sage Quest Kids Skills module

Droplets should sound like a gentle rain-powered word-building game.

It should not sound like an arcade, casino, shooter, or punishment-based game.

---

## 2. Audio Philosophy

Sound should support learning and feedback.

Audio should help students understand:

* when they typed correctly
* when they should try again
* when a word is complete
* when progress is saved
* when assist settings change
* when the game is paused or resumed

Sound should never create anxiety, shame, or urgency.

The student should be able to play the game successfully with sound muted.

---

## 3. Overall Sound Style

Use:

* soft rain ambience
* gentle chimes
* light water sounds
* calm sparkle tones
* soft keyboard taps
* subtle UI clicks
* quiet success cues
* warm completion tones

Avoid:

* coin sounds
* cash register sounds
* casino sounds
* slot-machine sounds
* harsh buzzers
* alarms
* sirens
* loud thunder
* intense storm sounds
* combat sounds
* failure sounds
* scary sounds
* yelling or screaming

---

## 4. Required Sound Controls

Droplets must respect:

* global sound toggle
* game-level sound toggle
* mute setting
* accessibility preferences
* reduced stimulation mode if available
* Healthy Play system sound rules if available

If sound is off, all feedback must still be visible.

Sound should be enhancement, not dependency.

---

## 5. Sound Categories

Droplets may use the following categories.

```text
ambient
ui
typing
correct
incorrect
missed
word_complete
round_complete
pause
assist
save
pronunciation
```

---

## 6. Ambient Sound

### Purpose

Ambient sound sets the calm rain garden mood.

### Allowed Ambient Sounds

Use:

* light rain loop
* soft puddle ambience
* distant gentle water movement
* subtle night garden ambience
* quiet magical shimmer
* faint soft wind

### Avoid Ambient Sounds

Do not use:

* loud thunder
* intense storm ambience
* scary wind
* horror drones
* dramatic tension music
* heavy rainfall
* disruptive loops

### Implementation Notes

Ambient sound should be optional.

For MVP, ambient sound may be stubbed or omitted.

If added, it should:

* loop smoothly
* start quietly
* remain low volume
* stop or lower during pause if needed
* respect mute settings

Recommended volume:

```text
ambient rain: 10%–25%
garden ambience: 5%–15%
```

Ambient sound should not overpower typing feedback.

---

## 7. UI Sound

### Purpose

UI sounds help students understand button and menu interactions.

### Allowed UI Sounds

Use:

* soft tap
* gentle click
* light bubble pop
* soft toggle sound
* quiet panel open/close sound

### Trigger Moments

UI sounds may trigger when:

* Start Round is clicked
* Pause is clicked
* Resume is clicked
* Sound toggle changes
* Assist setting changes
* Play Again is clicked
* Return to Gaming is clicked

### Avoid

Do not use:

* hard mechanical clicks
* cash register sounds
* reward jingles
* menu swooshes that feel too dramatic
* loud confirmation sounds

Recommended volume:

```text
ui sounds: 20%–35%
```

---

## 8. Typing Sound

### Purpose

Typing sound can reinforce keyboard input.

### Allowed Typing Sounds

Use:

* soft key tap
* light water droplet tick
* tiny bubble tap
* subtle digital click

### Trigger Moments

Typing sound may trigger when:

* student presses a key
* active key is accepted
* incorrect key is detected

### Important

Typing sound should be very subtle.

It should not sound like:

* a typewriter
* an alarm
* a buzzer
* a harsh mechanical keyboard
* a casino button

Recommended volume:

```text
typing tap: 15%–25%
```

---

## 9. Correct Letter Sound

### Purpose

Correct-letter audio reinforces success.

### Allowed Sounds

Use:

* soft chime
* small water sparkle
* gentle droplet ping
* light positive tone

### Trigger Moment

When the student types the correct active letter.

### Sound Design

Correct-letter sounds should be:

* short
* gentle
* positive
* quiet
* consistent

Suggested duration:

```text
100ms–400ms
```

Recommended volume:

```text
correct letter cue: 25%–40%
```

### Avoid

Do not use:

* loud ding
* arcade point sound
* coin pickup sound
* cash sound
* slot-machine sound
* exaggerated reward flourish

---

## 10. Incorrect Letter Sound

### Purpose

Incorrect-letter audio should gently signal retry.

### Allowed Sounds

Use:

* soft muted tap
* gentle low ripple
* quiet “try again” cue
* very soft neutral tone

### Trigger Moment

When the student presses an incorrect key.

### Important

Incorrect sound must not feel punishing.

It should communicate:

```text
That was not the target key. Try again.
```

It should not communicate:

```text
You failed.
```

### Recommended volume

```text
incorrect cue: 10%–25%
```

### Avoid

Do not use:

* buzzer
* alarm
* harsh error beep
* red-alert sound
* failure jingle
* sad trombone
* negative voice line

---

## 11. Missed Droplet Sound

### Purpose

Missed droplet sound supports the gentle splash animation.

### Allowed Sounds

Use:

* soft splash
* gentle ripple
* quiet water drop
* soft puddle plop

### Trigger Moment

When a droplet reaches the bottom before the correct key is typed.

### Important

This sound should not feel like failure.

It should feel like:

```text
The droplet landed. Keep going.
```

### Recommended volume

```text
missed droplet: 20%–35%
```

### Avoid

Do not use:

* loud splash
* crash
* fail sound
* buzzer
* dramatic loss sound
* sad character sound

---

## 12. Word Complete Sound

### Purpose

Word completion is the main reward moment.

### Allowed Sounds

Use:

* calm completion chime
* soft sparkle cascade
* gentle rising tone
* water shimmer
* warm success tone

### Trigger Moment

When all letters of the word are typed correctly and the word forms visually.

### Sound Design

Word-complete audio can be slightly more noticeable than correct-letter audio, but still calm.

Suggested duration:

```text
500ms–1200ms
```

Recommended volume:

```text
word complete: 35%–55%
```

### Avoid

Do not use:

* jackpot sound
* coin cascade
* cash register
* casino reward
* loud cheer crowd
* explosive celebration
* aggressive arcade music

---

## 13. Round Complete Sound

### Purpose

Round completion sound marks session progress.

### Allowed Sounds

Use:

* calm success flourish
* soft bell tone
* gentle sparkle sequence
* short uplifting completion tone

### Trigger Moment

When the round ends and the summary appears.

### Recommended volume

```text
round complete: 35%–50%
```

### Avoid

Do not use:

* fanfare that feels like a casino or slot machine
* cash sounds
* loud victory music
* intense celebratory loop
* crowd cheering

---

## 14. Pause and Resume Sound

### Pause Sound

Use:

* soft down-tone
* gentle UI tap
* quiet bubble close

### Resume Sound

Use:

* soft up-tone
* gentle UI tap
* light bubble open

Recommended volume:

```text
pause/resume: 20%–35%
```

Avoid:

* alarm sound
* loud stop/start
* harsh click
* jarring transition

---

## 15. Assist Settings Sound

### Purpose

Assist sounds confirm settings changes.

### Allowed Sounds

Use:

* soft toggle click
* light confirm tone
* gentle bubble tap

### Trigger Moments

When toggling:

* Slower Droplets
* Larger Letters
* Keyboard Coach Always Visible
* Keyboard Coach Mode
* Reduced Motion
* High Contrast
* Sound
* Reduced Simultaneous Targets

### Important

Assist settings should feel empowering, not remedial.

Avoid sounds that imply:

```text
easy mode
failure
correction
penalty
```

---

## 16. Save Status Sound

### Save Success

Allowed sound:

* gentle confirm chime
* soft cloud/check sound
* quiet success tone

Text:

```text
Progress saved.
```

Recommended volume:

```text
save success: 20%–35%
```

### Save Failed / Sync Later

Allowed sound:

* soft neutral tone
* quiet cloud-sync cue
* no alarming error sound

Text:

```text
Progress will sync when available.
```

Recommended volume:

```text
sync later: 10%–25%
```

Avoid text or audio that suggests progress was lost.

Do not use:

```text
Save failed!
Error!
Progress lost!
```

---

## 17. Pronunciation Sound / TTS

### Purpose

Pronunciation reinforces reading and phonics.

### MVP Status

Pronunciation should be treated as optional or stubbed for MVP unless an existing audio/TTS system is already available.

### Trigger Moment

After a word is completed, the game may trigger a pronunciation hook.

Example:

```text
cat
rain
bridge
hypothesis
```

### Implementation Guidance

For MVP:

```ts
onPronunciationRequest?.(completedWord);
```

or:

```ts
playPronunciationPlaceholder(completedWord);
```

Do not build a full TTS engine unless it already exists in the app or is explicitly requested.

### Pronunciation Button

If shown, the pronunciation button should:

* use a speaker icon
* be optional
* respect sound settings
* not block gameplay
* not auto-repeat excessively

### Avoid

Do not use:

* robotic distracting voices if avoidable
* loud automatic repetition
* mocking voice tone
* babyish voice tone for older grades

---

## 18. Grade-Based Sound Behavior

### Kindergarten–1st Grade

Use:

* slightly warmer feedback
* more supportive cues
* gentle pronunciation support
* lower speed pressure
* less frequent negative/incorrect cues

Sound should be reassuring.

### 2nd–3rd Grade

Use:

* balanced feedback
* subtle typing reinforcement
* word completion chimes
* less overt helper sound

### 4th–5th Grade

Use:

* more minimal sound profile
* less babyish audio
* cleaner UI tones
* optional pronunciation
* less mascot/helper audio

Older students should not feel the game is too childish.

---

## 19. Keyboard Coach Sound Behavior

The Keyboard Coach may use subtle audio cues, but should not be noisy.

Allowed:

* soft key highlight tone
* subtle transition tick
* gentle confirmation when moving to next key

Avoid:

* repeating tones every second
* loud key-target alerts
* nagging sounds
* robotic instructions
* intrusive voice prompts

Keyboard Coach should remain primarily visual.

---

## 20. Healthy Play / Reduced Stimulation

If the Healthy Play system or reduced stimulation mode is active:

Reduce or disable:

* ambient loop volume
* sparkle sounds
* completion flourish
* repeated typing taps
* helper character sounds

Use calmer audio.

Possible behavior:

```text
reduced stimulation enabled:
ambient volume -50%
no sparkle cascade
minimal correct-letter tone
no looping celebration
```

---

## 21. Accessibility Rules

Droplets must be playable without audio.

All important events must have visual equivalents:

| Event                  | Visual Equivalent         |
| ---------------------- | ------------------------- |
| Correct letter         | glow, tile fill           |
| Incorrect letter       | gentle cue, message       |
| Missed droplet         | splash animation, message |
| Word complete          | word glow, XP display     |
| Save success           | visible status            |
| Sync later             | visible message           |
| Pause                  | modal                     |
| Assist setting changed | toggle state              |

Sound should never be the only way a student understands the state.

---

## 22. Suggested Sound Event Names

Codex may use these event names if implementing a sound manager.

```ts
type DropletsSoundEvent =
  | "ambient_rain_start"
  | "ambient_rain_stop"
  | "ui_click"
  | "ui_toggle"
  | "typing_key_tap"
  | "letter_correct"
  | "letter_incorrect"
  | "droplet_missed"
  | "word_complete"
  | "round_complete"
  | "pause_open"
  | "pause_resume"
  | "assist_toggle"
  | "save_success"
  | "save_sync_later"
  | "pronunciation_request";
```

---

## 23. Suggested Sound Config

```ts
type DropletsSoundConfig = {
  soundEnabled: boolean;
  ambientEnabled: boolean;
  reducedStimulation: boolean;
  pronunciationEnabled: boolean;
  masterVolume: number;
  ambientVolume: number;
  uiVolume: number;
  feedbackVolume: number;
};
```

Recommended defaults:

```ts
const dropletsSoundDefaults: DropletsSoundConfig = {
  soundEnabled: true,
  ambientEnabled: false,
  reducedStimulation: false,
  pronunciationEnabled: false,
  masterVolume: 0.6,
  ambientVolume: 0.18,
  uiVolume: 0.28,
  feedbackVolume: 0.4
};
```

For MVP, real sound assets may be stubbed:

```ts
function playDropletsSound(event: DropletsSoundEvent) {
  if (!soundEnabled) return;

  // MVP-safe placeholder.
  // Wire to real audio assets later.
}
```

---

## 24. Recommended File Naming if Audio Assets Are Added

If real audio files are later added, use predictable names.

```text
/assets/audio/droplets/ambient-rain-loop.mp3
/assets/audio/droplets/ui-click.wav
/assets/audio/droplets/ui-toggle.wav
/assets/audio/droplets/key-tap.wav
/assets/audio/droplets/letter-correct.wav
/assets/audio/droplets/letter-incorrect-soft.wav
/assets/audio/droplets/droplet-missed-splash.wav
/assets/audio/droplets/word-complete-chime.wav
/assets/audio/droplets/round-complete-soft.wav
/assets/audio/droplets/pause-open.wav
/assets/audio/droplets/save-success.wav
/assets/audio/droplets/save-sync-later.wav
```

Use compressed formats appropriate for web delivery.

Avoid large audio files.

---

## 25. Audio Guardrails

Do not add:

* coin pickup sounds
* gem collection sounds
* cash register sounds
* jackpot sounds
* casino sounds
* buzzer sounds
* harsh failure sounds
* scary storm sounds
* combat sounds
* screaming
* public leaderboard sounds
* store/shop sounds

Do not use audio to create urgency or pressure.

Do not make mistakes sound embarrassing or punitive.

---

## 26. Codex Implementation Notes

When refining Droplets, Codex should:

* use existing global sound settings if available
* use existing sound hooks or audio manager if available
* avoid adding a heavy audio dependency
* stub missing sounds safely
* respect mute and accessibility settings
* avoid autoplaying audio in ways that browsers block or users dislike
* keep sound optional
* ensure all sound events have visual equivalents

If the app already has a shared sound utility, use it.

If not, keep a simple no-op placeholder until real audio assets are added.

Example:

```ts
const playSound = (event: DropletsSoundEvent) => {
  if (!soundEnabled) return;
  if (reducedStimulation && event === "word_complete") {
    // play softer variant or skip
  }

  // Wire actual audio later.
};
```

---

## 27. Acceptance Criteria

Sound behavior is acceptable when:

* the game works fully with sound off
* sound toggle controls all game audio
* ambient sound is optional
* correct input has soft positive audio or safe stub
* incorrect input has gentle non-punitive audio or safe stub
* missed droplets do not sound like failure
* word completion is rewarding but calm
* round completion is not arcade/casino-like
* save failure does not use alarming error audio
* reduced stimulation mode lowers or removes extra sounds
* no forbidden audio patterns are present

---

## 28. Final Direction

Droplets should sound like:

```text
a calm magical rain garden where students build words one letter at a time.
```

It should not sound like:

```text
an arcade, casino, combat game, or punishment system.
```

Sound should support confidence, clarity, accessibility, and learning.

```
```
