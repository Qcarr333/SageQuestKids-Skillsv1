````markdown
# Cipher Quest Sound Notes

**Game:** Cipher Quest  
**Module:** Sage Quest Kids – Skills  
**File:** `/assets/skills/cipher-quest/sound-notes.md`  
**Related Assets:**

```text
/assets/skills/cipher-quest/background.png
/assets/skills/cipher-quest/sprite-sheet.png
/assets/skills/cipher-quest/ui-state-sheet.png
/assets/skills/cipher-quest/interaction-state-diagram.png
/assets/skills/cipher-quest/asset-manifest.md
/assets/skills/cipher-quest/animation-notes.md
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

This file defines sound and audio behavior for the Sage Quest Kids Skills game **Cipher Quest**.

Cipher Quest is a K–5 logic, pattern-recognition, and decoding game where students practice:

```text
symbol matching
simple cipher decoding
letter-pattern reasoning
clue solving
sequencing
vocabulary decoding
classification
logic-based problem solving
reading focus
pattern recognition
calm persistence
```

Sound should support:

```text
round start
symbol tile selection
decode slot focus
answer token placement
symbol match success
correct decode success
sequence progress
decoder-ring alignment
gentle retry
hint / clue reveal
puzzle completion
pause / resume
assist changes
round completion
save status
```

Sound should never be required to understand gameplay.

All important feedback must also be visible.

---

## 2. Sound Philosophy

Cipher Quest audio should feel:

```text
magical
curious
clever
safe
friendly
calm
polished
puzzle-focused
supportive
premium K–5 edtech
```

It should not feel:

```text
scary
hacker-like
spy-surveillance themed
crime themed
escape-room intense
dark
punishing
casino-like
combat-like
overstimulating
```

The sound identity should be:

```text
soft parchment taps, gentle puzzle clicks, warm clue chimes, magical decode sparkles, calm success tones, and supportive retry shimmers.
```

---

## 3. Core Audio Rule

Sound should clarify puzzle state.

Every sound should help answer one of these questions:

```text
Did I select a symbol?
Did I place the token into a slot?
Did the match work?
Did I complete the pattern?
Should I check the clue again?
Is a hint active?
Did I solve the puzzle?
Did the round finish?
Did my progress save?
```

If a sound does not clarify one of those moments, keep it subtle or omit it.

---

## 4. Sound Must Be Optional

Cipher Quest must respect:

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
do not play tile sounds
do not play clue sounds
do not play decode sounds
do not play retry sounds
do not play hint sounds
do not play ambience
keep all visual feedback available
```

No critical feedback should be audio-only.

---

## 5. System Ownership Rule

Cipher Quest owns game-specific sound hooks.

Shared systems own shared sound/status behavior.

### Cipher Quest owns

```text
round start sound
symbol tile select sound
decode slot focus sound
answer token placed sound
symbol match success sound
correct decode sound
sequence progress sound
sequence complete sound
decoder-ring align sound
decoder-ring unlock sound
gentle retry sound
hint / clue reveal sound
clue card focus sound
puzzle complete sound
next puzzle loading sound
optional decoder archive ambience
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
This is a logic and decoding game.
Do not show Keyboard Coach.
Do not show a keyboard panel.
Do not use hacker screens, spy surveillance, crime boards, scary locked-dungeon visuals, readable cipher alphabets, readable secret messages, fixed puzzle answers, or fixed cipher wheels with letters.
Incorrect decode behavior is recoverable and fail-soft.
Retries should not deduct XP.
Hints are private support tools.
Sound is supportive, not required.
```

---

## 6. Recommended Sound Palette

Use a light magical puzzle-library sound palette.

Recommended sound families:

```text
soft parchment tap
gentle wooden puzzle click
small tile chime
warm clue bell
quiet magical sparkle
soft decode shimmer
calm success tone
soft lavender retry cue
subtle constellation path tone
gentle page turn
quiet decoder-ring tick
warm archive ambience
```

Avoid:

```text
hacker terminal beeps
computer error alarms
spy radio static
surveillance scan sounds
vault cracking sounds
crime-drama stings
dark dungeon ambience
ominous cave rumble
wrong-answer buzzer
alarm
siren
failure sting
sad trombone
combat hit
weapon sound
cash register
coin pickup
gem burst
casino jackpot
slot machine
loot chest open
leaderboard fanfare
crowd roar
scary magical smoke
```

Cipher Quest should not sound like a hacker game, spy mission, crime investigation, casino, combat game, scary dungeon, store, or public competition.

---

## 7. Volume Guidelines

All sounds should be soft and secondary to puzzle solving.

Recommended relative volume:

```text
Background ambience: 4%–8%
Round start: 15%–25%
Symbol tile select: 8%–16%
Decode slot focus: 6%–12%
Answer token placed: 8%–16%
Symbol match success: 18%–28%
Correct decode: 20%–30%
Sequence progress: 12%–22%
Sequence complete: 20%–30%
Decoder-ring align: 8%–16%
Decoder-ring unlock: 18%–28%
Gentle retry: 10%–18%
Hint / clue reveal: 16%–26%
Clue card focus: 6%–12%
Puzzle complete: 20%–30%
Next puzzle loading: 8%–16%
Round complete: handled by shared XP / Round Summary System
Pause / Resume: handled by Shared Game Shell if available
Save status: handled by shared XP / Round Summary System or Supabase status UI
```

Avoid sudden loud sounds.

No sound should startle the student.

---

## 8. Background Ambience

### Purpose

Optional ambience can support the magical decoder archive setting.

### Suggested Sound

```text
very soft parchment room tone
gentle page rustle
quiet warm study ambience
subtle magical library shimmer
soft puzzle archive atmosphere
```

### Rules

Background ambience should:

```text
be optional
respect soundEnabled
loop smoothly if used
stay very quiet
not compete with puzzle feedback
not imply hacking, spy surveillance, crime investigation, dungeon danger, casino, combat, or public competition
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
soft parchment tap
gentle clue-card shimmer
quiet decoder archive chime
```

### Start Quest

When the student selects Start Quest:

```text
short warm puzzle chime
soft parchment-ready tone
gentle magical decode cue
```

Suggested hook:

```ts
playCipherQuestSound("round_start");
```

### Avoid

Do not use:

```text
hacker boot-up
spy mission alarm
vault break-in sound
escape-room countdown
battle start sound
slot-machine start
jackpot wind-up
```

The quest should begin calmly.

---

## 10. Symbol Tile Select Sound

### Purpose

Symbol tile select sound confirms the selected puzzle piece.

### Suggested Sound

```text
soft tile tap
gentle parchment click
small magical glyph chime
quiet wooden puzzle tick
```

Suggested hook:

```ts
playCipherQuestSound("symbol_select");
```

### Rules

Symbol select should be:

```text
short
quiet
clear
non-startling
rate-limited
```

### Avoid

Do not use:

```text
hacker key beep
military lock-on sound
weapon target click
spy scanner ping
casino chip click
```

Selection alone should not sound like success or failure.

---

## 11. Decode Slot Focus Sound

### Purpose

Decode slot focus sound can lightly confirm that a slot is available.

### Suggested Sound

```text
soft slot focus tick
quiet parchment focus tone
subtle teal cue
```

Suggested hook:

```ts
playCipherQuestSound("slot_focus");
```

### MVP Recommendation

Optional.

This can be omitted if visual focus is strong enough.

### Avoid

Do not use:

```text
alarm beep
terminal cursor beep
lock-on sound
buzzing hover tone
```

---

## 12. Answer Token Placed Sound

### Purpose

Answer token placed sound confirms that a symbol or answer token entered a decode slot.

### Suggested Sound

```text
gentle puzzle piece click
soft parchment chip settle
small decode token tap
```

Suggested hook:

```ts
playCipherQuestSound("token_place");
```

### Rules

This should not validate correctness by itself unless validation happens at placement.

It simply confirms placement.

### Avoid

```text
slot-machine drop
cash register tap
coin clink
harsh mechanical lock
```

---

## 13. Symbol Match Success Sound

### Purpose

Symbol match success confirms a correct symbol-to-slot or symbol-pair match.

### Suggested Sound

```text
soft lime chime
gentle puzzle-match sparkle
small magical confirmation tone
warm success tick
```

Suggested hook:

```ts
playCipherQuestSound("symbol_match_success");
```

### Visual Copy

```text
Pattern solved!
Great decoding!
```

### Rules

Symbol match success should be encouraging but not overblown.

### Avoid

```text
coin pickup
gem reward
cash reward
jackpot
treasure fanfare
leaderboard jump
crowd cheer
```

Correct decoding is learning progress, not currency or public competition.

---

## 14. Correct Decode Sound

### Purpose

Correct decode sound confirms completing a decode answer, pattern, or puzzle step.

### Suggested Sound

```text
warm decode chime
soft magical sparkle
gentle archive success tone
clean puzzle solved chord
```

Suggested hook:

```ts
playCipherQuestSound("correct_decode");
```

### Visual Copy

```text
Decoded!
Great decoding!
```

### Rules

Use for larger decode moments, not every small tile selection.

### Avoid

```text
jackpot
cash register
treasure chest
casino win
public ranking fanfare
```

---

## 15. Sequence Progress Sound

### Purpose

Sequence progress sound reinforces ordered reasoning.

### Suggested Sound

```text
small step chime
soft constellation path tone
gentle pattern tick
```

Suggested hook:

```ts
playCipherQuestSound("sequence_progress");
```

### Rules

Use for meaningful sequence steps only.

Do not play on every hover or tiny pointer movement.

### Avoid

```text
countdown tick
pressure timer
race checkpoint sound
combat path sound
```

---

## 16. Sequence Complete Sound

### Purpose

Sequence complete sound confirms finishing a sequence pattern.

### Suggested Sound

```text
gentle sequence-complete chime
soft path sparkle
warm pattern-complete tone
```

Suggested hook:

```ts
playCipherQuestSound("sequence_complete");
```

### Avoid

```text
jackpot burst
loot reveal
rank-up blast
leaderboard fanfare
```

---

## 17. Decoder-Ring Align Sound

### Purpose

Decoder-ring align sound supports alignment interactions without making the game feel like a vault or spy tool.

### Suggested Sound

```text
quiet parchment dial tick
soft ring alignment tap
gentle puzzle dial cue
```

Suggested hook:

```ts
playCipherQuestSound("decoder_ring_align");
```

### Rules

Use softly and rate-limit if the ring can rotate continuously.

### Avoid

```text
vault cracking
safe dial clicking
spy gadget sound
hacker lock bypass
crime-safe tone
```

Decoder ring pieces should feel like magical puzzle objects, not locks, vaults, or surveillance tools.

---

## 18. Decoder-Ring Unlock Sound

### Purpose

Decoder-ring unlock sound confirms correct alignment.

### Suggested Sound

```text
warm pattern unlock chime
soft gold clue reveal tone
gentle magical dial success
```

Suggested hook:

```ts
playCipherQuestSound("decoder_ring_unlock");
```

### Avoid

```text
vault door open
heist sound
spy safe unlock
loot chest open
treasure reward
```

---

## 19. Gentle Retry Sound

### Purpose

Gentle retry sound supports recovery after an incorrect match, decode, or sequence step.

### Suggested Sound

```text
soft lavender nudge
gentle retry shimmer
quiet clue-back tone
calm correction cue
```

Suggested hook:

```ts
playCipherQuestSound("gentle_retry");
```

### Visual Copy

```text
Not yet — check the clue again.
Try another pattern.
Look for the shape family.
Keep going.
```

### Rules

Gentle retry should be:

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

Incorrect decode behavior is recoverable and fail-soft.

---

## 20. Hint / Clue Reveal Sound

### Purpose

Hint sound indicates that a private clue is active.

### Suggested Sound

```text
soft warm clue bell
gentle lightbulb chime
gold parchment shimmer
quiet guide-path tone
```

Suggested hook:

```ts
playCipherQuestSound("hint_clue_reveal");
```

### Visual Copy

```text
Here’s a clue.
Look for symbols with the same shape family.
```

### Rules

Hint sound should feel supportive and private.

### Avoid

```text
penalty sound
Easy Mode sound
Weak Mode sound
Bad Logic Help sound
public hint fanfare
lower-score warning
```

Hints are private support tools and should not shame the student.

---

## 21. Clue Card Focus Sound

### Purpose

Clue card focus sound can confirm that a clue card is active or highlighted.

### Suggested Sound

```text
gentle page tap
soft card shimmer
quiet clue-focus tone
```

Suggested hook:

```ts
playCipherQuestSound("clue_focus");
```

### MVP Recommendation

Optional.

Use only when it improves clarity and does not create sound clutter.

---

## 22. Puzzle Complete Sound

### Purpose

Puzzle complete sound confirms the completion of the current puzzle.

### Suggested Sound

```text
soft puzzle-complete chime
warm archive success tone
gentle decoded-path sparkle
```

Suggested hook:

```ts
playCipherQuestSound("puzzle_complete");
```

### Visual Copy

```text
Next puzzle loading...
```

### Rules

This can be omitted if correct decode or sequence complete sound already played.

Avoid sound clutter.

### Avoid

```text
treasure chest
coin shower
loot unlock
jackpot
leaderboard fanfare
```

---

## 23. Next Puzzle Loading Sound

### Purpose

A subtle next-puzzle sound can indicate a new puzzle is loading.

### Suggested Sound

```text
soft page turn
quiet parchment refresh
gentle puzzle reset tone
```

Suggested hook:

```ts
playCipherQuestSound("next_puzzle_loading");
```

### MVP Recommendation

Optional.

Keep quiet and short.

---

## 24. Round Complete Sound

Round completion sound should be handled by XP / Round Summary System if available.

Cipher Quest may trigger:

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

Cipher Quest should not duplicate the summary success sound.

### If no shared round-complete sound exists

Use:

```text
warm puzzle-library completion chime
soft archive success chord
gentle reasoning-success tone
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
```

---

## 25. Pause / Resume Sounds

Pause and resume sounds should be owned by Shared Game Shell if already implemented.

### Pause

Suggested sound:

```text
soft UI pause click
small parchment settle tone
```

Suggested hook if needed:

```ts
playCipherQuestSound("pause");
```

### Resume

Suggested sound:

```text
soft resume chime
small puzzle-ready tone
```

Suggested hook if needed:

```ts
playCipherQuestSound("resume");
```

### Rules

If Shared Game Shell already handles pause/resume audio, Cipher Quest should not play a second sound.

Avoid duplicate pause/resume sounds.

---

## 26. Assist Settings Sounds

Assist setting sounds should be owned by Accessibility / Assist Controls where possible.

If Cipher Quest reacts to assist changes, optional game-specific sound may be:

```text
soft support chime
quiet setting-confirmation tone
gentle clue-support cue
```

Suggested hooks:

```ts
playAssistSound("setting_changed");
playAssistSound("preference_saved");
```

Do not play separate Cipher Quest sounds if shared assist controls already handle them.

### Avoid

```text
mode downgrade sound
penalty sound
warning sound
Easy Mode sound
Bad Logic cue
remedial cue
```

Assist settings are normal support controls and should never shame the student.

---

## 27. Reduced Motion and Sound

Reduced Motion primarily affects visuals, but sound should avoid implying fast motion if visuals are static.

When Reduced Motion is on:

```text
keep sounds short
avoid rapid repeated sounds
avoid audio tied to removed particles
avoid pulsing/repeating audio
avoid continuous clue path loops
avoid repeated decoder-ring ticks unless necessary
use simple select, success, retry, and clue sounds
```

Reduced Motion should not mute the game automatically.

Sound On/Off remains controlled by sound settings.

---

## 28. High Contrast and Sound

High Contrast does not require a sound change.

However:

```text
all high contrast feedback must remain visually clear without sound
sound may reinforce but never replace visual state
```

No critical feedback should become audio-only.

---

## 29. Larger Tiles / Fewer Symbols Sound Behavior

Larger Tiles and Fewer Symbols should not sound like penalties or easier/lower-status modes.

Allowed:

```text
soft support chime
gentle layout-adjust tone
quiet puzzle-support cue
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

## 30. Show Hints / Extra Clue Sound Behavior

Show Hints and Extra Clue may use subtle support tones.

Allowed:

```text
soft clue chime
gentle guide tone
quiet clue-card shimmer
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

## 31. Slower Sequence Sound Behavior

Slower Sequence should not sound like a penalty or downgrade.

Allowed:

```text
calm support chime
soft setting confirmation
gentle sequence-ready tone
```

Avoid:

```text
score penalty sound
warning sound
reduced XP sound
public assist cue
```

Slower Sequence is a support setting, not a lower-status mode.

---

## 32. Simplified Cipher Sound Behavior

Simplified Cipher should not sound like a penalty or downgrade.

Allowed:

```text
soft puzzle support tone
gentle clue-ready tone
quiet setup chime
```

Avoid:

```text
Easy Mode cue
Weak Mode cue
Bad Decoder cue
Bad Logic cue
lower-score warning
```

Simplified Cipher is a support setting, not a label of ability.

---

## 33. Practice Without Timer Sound Behavior

Practice Without Timer should not sound like a penalty or downgrade.

Allowed:

```text
calm practice-mode chime
soft setting confirmation
gentle relaxed-puzzle tone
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

## 34. Round End / Summary Sounds

Round end and summary sounds should be handled by XP / Round Summary System.

Cipher Quest should not duplicate:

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

## 35. Supabase Save / Sync Sounds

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

## 36. Sound Event Map

Recommended Cipher Quest game-specific sound events:

```ts
type CipherQuestSoundEvent =
  | "round_start"
  | "symbol_select"
  | "slot_focus"
  | "token_place"
  | "symbol_match_success"
  | "correct_decode"
  | "sequence_progress"
  | "sequence_complete"
  | "decoder_ring_align"
  | "decoder_ring_unlock"
  | "gentle_retry"
  | "hint_clue_reveal"
  | "clue_focus"
  | "puzzle_complete"
  | "next_puzzle_loading"
  | "pause"
  | "resume";
```

Optional future events:

```ts
type CipherQuestOptionalSoundEvent =
  | "puzzle_rendered"
  | "clue_path_visible"
  | "clue_path_hidden"
  | "hint_unavailable"
  | "assist_applied"
  | "larger_tiles_applied"
  | "fewer_symbols_applied"
  | "show_hints_applied"
  | "extra_clue_applied"
  | "slower_sequence_applied"
  | "simplified_cipher_applied"
  | "practice_without_timer_applied"
  | "reduced_motion_applied"
  | "high_contrast_applied"
  | "touch_friendly_controls_applied";
```

---

## 37. Suggested Sound Config

```ts
type CipherQuestSoundConfig = {
  soundEnabled: boolean;
  ambienceEnabled: boolean;
  tileCueEnabled: boolean;
  clueCueEnabled: boolean;
  decodeCueEnabled: boolean;
  sequenceCueEnabled: boolean;
  hintCueEnabled: boolean;
  volume: number;
  ambienceVolume: number;
  tileCueVolume: number;
  clueCueVolume: number;
  decodeCueVolume: number;
  feedbackVolume: number;
  uiVolume: number;
};
```

Recommended default:

```ts
const cipherQuestSoundDefaults: CipherQuestSoundConfig = {
  soundEnabled: true,
  ambienceEnabled: false,
  tileCueEnabled: true,
  clueCueEnabled: true,
  decodeCueEnabled: true,
  sequenceCueEnabled: true,
  hintCueEnabled: true,
  volume: 0.45,
  ambienceVolume: 0.05,
  tileCueVolume: 0.14,
  clueCueVolume: 0.16,
  decodeCueVolume: 0.2,
  feedbackVolume: 0.28,
  uiVolume: 0.22
};
```

---

## 38. Suggested Sound Metadata

```ts
type CipherQuestSoundDefinition = {
  id: CipherQuestSoundEvent;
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
const cipherQuestSoundDefinitions: CipherQuestSoundDefinition[] = [
  {
    id: "round_start",
    description: "Short warm puzzle chime when a Cipher Quest round begins.",
    category: "ui",
    volume: 0.22,
    maxDurationMs: 700,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "symbol_select",
    description: "Soft tile tap confirming symbol selection.",
    category: "gameplay",
    volume: 0.14,
    maxDurationMs: 220,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "token_place",
    description: "Gentle puzzle-piece click when a token enters a decode slot.",
    category: "gameplay",
    volume: 0.14,
    maxDurationMs: 250,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "symbol_match_success",
    description: "Soft lime chime for successful symbol match.",
    category: "feedback",
    volume: 0.24,
    maxDurationMs: 400,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "correct_decode",
    description: "Warm decode chime for a correct answer or completed decode.",
    category: "feedback",
    volume: 0.28,
    maxDurationMs: 550,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "gentle_retry",
    description: "Soft lavender nudge for recoverable incorrect decode attempt.",
    category: "feedback",
    volume: 0.18,
    maxDurationMs: 380,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "hint_clue_reveal",
    description: "Soft warm clue bell for private hint or clue reveal.",
    category: "feedback",
    volume: 0.22,
    maxDurationMs: 450,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "puzzle_complete",
    description: "Soft puzzle-complete chime for finished Cipher Quest puzzle.",
    category: "feedback",
    volume: 0.26,
    maxDurationMs: 550,
    canOverlap: false,
    respectsMute: true
  }
];
```

---

## 39. Overlap / Spam Prevention

Puzzle games can create too many repeated sounds.

Rules:

```text
symbol_select should not spam when tapping the same tile repeatedly
slot_focus should be optional and rate-limited
token_place should play once per committed placement
symbol_match_success should not overlap with correct_decode if too close
correct_decode should play for completed decode moments only
sequence_progress should play only for meaningful sequence steps
decoder_ring_align should be rate-limited during rotation
gentle_retry should play once per incorrect attempt, not every frame
hint_clue_reveal should not spam if hint button is tapped repeatedly
puzzle_complete should not duplicate correct_decode if already played
pause/resume should not duplicate shared shell sounds
round complete should not duplicate shared summary sounds
```

Recommended cooldowns:

```ts
const cipherQuestSoundCooldowns = {
  round_start: 700,
  symbol_select: 160,
  slot_focus: 450,
  token_place: 180,
  symbol_match_success: 500,
  correct_decode: 650,
  sequence_progress: 500,
  sequence_complete: 650,
  decoder_ring_align: 300,
  decoder_ring_unlock: 700,
  gentle_retry: 850,
  hint_clue_reveal: 1000,
  clue_focus: 500,
  puzzle_complete: 750,
  next_puzzle_loading: 700,
  pause: 300,
  resume: 300
};
```

---

## 40. Accessibility Rules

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
no hacker/spy/crime sounds
no combat sounds
no casino sounds
no rapid repeated audio
```

For students with sound off:

```text
symbol selection must still be visually clear
decode slot state must still be visually clear
correct decode must still be visually clear
gentle retry must still show visible support copy
hint/clue feedback must still be visually clear
sequence progress must still be visually clear
round complete must still show visual success feedback
save status must still show text
```

---

## 41. Grade-Level Audio Behavior

### K–2

Sounds may be:

```text
slightly warmer
slightly more playful
clearer symbol selection confirmation
gentler retry tone
more obvious clue reveal cue
```

Avoid overloading with too many sounds.

### 3rd–5th

Sounds should be:

```text
slightly cleaner
less babyish
less frequent
more polished
more focused on state confirmation
```

Do not force older students into overly childish audio.

---

## 42. Performance Rules

Audio should be lightweight and gameplay-safe.

Avoid:

```text
large audio files
many simultaneous loops
long background tracks
audio decoding during puzzle interaction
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
keep puzzle validation independent from audio playback
never block answer validation for sound playback
```

---

## 43. Implementation Notes for Codex

Codex should:

```text
use existing shared sound/mute system if available
avoid creating a separate sound system for Cipher Quest
route sound through shared settings
keep Cipher Quest sounds short and optional
avoid sound spam during tile selection and validation
coordinate with Shared Game Shell
avoid duplicate pause/summary/save sounds
hide raw save errors and avoid error sounds
respect Accessibility / Assist Controls
```

Suggested helper shape:

```ts
function playCipherQuestSound(event: CipherQuestSoundEvent): void {
  if (!soundEnabled) return;
  // Use existing shared sound helper if available.
}
```

Do not create a new audio architecture if one already exists.

---

## 44. Testing Checklist

### Sound Toggle

* [ ] Sound toggle disables Cipher Quest sounds.
* [ ] Global mute disables Cipher Quest sounds.
* [ ] Visual feedback still works with sound off.
* [ ] No sound plays while muted.

### Tile / Clue / Decode Sounds

* [ ] Round start sound is soft.
* [ ] Symbol tile select sound is gentle.
* [ ] Decode slot focus sound, if used, is rate-limited.
* [ ] Token placement sound is clear and quiet.
* [ ] Sequence progress sounds play only at meaningful steps.
* [ ] Decoder-ring align sound is rate-limited.
* [ ] No sound triggers every frame or on every hover.

### Success / Retry Sounds

* [ ] Symbol match success sound is positive but not jackpot-like.
* [ ] Correct decode sound is supportive and calm.
* [ ] Gentle retry sound is supportive, not punitive.
* [ ] Hint / clue reveal sound is private and supportive.
* [ ] Puzzle complete sound is not loot-like.
* [ ] Decoder-ring unlock sound is not vault/crime-like.
* [ ] Retry does not sound like failure.

### Shared System Boundaries

* [ ] Shared Game Shell owns pause sound if already implemented.
* [ ] XP / Round Summary System owns round summary sound.
* [ ] Supabase/summary system owns save-status sound if any.
* [ ] Cipher Quest does not duplicate shared sounds.

### Accessibility

* [ ] No critical feedback is audio-only.
* [ ] Symbol selection feedback is visible and audible if sound is on.
* [ ] Decode feedback is visible and audible if sound is on.
* [ ] Success feedback is visible and audible if sound is on.
* [ ] Retry feedback is visible and audible if sound is on.
* [ ] Hint feedback is visible and audible if sound is on.
* [ ] Round completion feedback is visible and audible if sound is on.
* [ ] Sound off mode remains fully playable.
* [ ] Reduced Motion does not create sound conflicts.
* [ ] High Contrast remains visual and does not depend on sound.
* [ ] Larger Tiles, Fewer Symbols, Show Hints, Extra Clue, Slower Sequence, Simplified Cipher, Practice Without Timer, Visual Support, and Touch-Friendly Controls do not trigger penalty sounds.

### Guardrails

* [ ] No hacker terminal beeps.
* [ ] No spy radio static.
* [ ] No surveillance scan sounds.
* [ ] No vault cracking sounds.
* [ ] No crime-drama stings.
* [ ] No dungeon danger ambience.
* [ ] No ominous cave rumble.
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
* [ ] No scary sounds.
* [ ] No shame-based audio.

---

## 45. Acceptance Criteria

Cipher Quest sound design is acceptable when:

```text
sound is optional
sound respects global mute and soundEnabled
symbol selection sounds are gentle
token placement sounds are clear but not validation-heavy
correct decode sounds positive but not jackpot-like
gentle retry sounds supportive, not punitive
hint/clue reveal sounds private and supportive
decoder-ring sounds are puzzle-like, not spy/vault/crime-like
round complete sounds are handled by shared systems where available
no hacker/spy/crime sounds are used
no scary dungeon/cave sounds are used
no coin/gem/cash sounds are used
no casino/gambling sounds are used
no loot/store sounds are used
no leaderboard/crowd pressure sounds are used
no combat/weapon sounds are used
no harsh failure sounds are used
no critical information is audio-only
shared systems are not duplicated
audio does not spam during puzzle interaction
game remains fully playable without sound
```

---

## 46. Final Direction

Cipher Quest sound should feel like:

```text
soft parchment taps, gentle puzzle clicks, warm clue bells, magical decode sparkles, calm success tones, and supportive retry shimmers.
```

It should not feel like:

```text
a hacker terminal, spy surveillance mission, crime investigation board, scary dungeon puzzle, casino reward system, store economy, public leaderboard challenge, or shame-based logic test.
```

Use sound to support selected-state clarity, clue reasoning, decode validation, gentle recovery, accessibility, and calm gameplay flow.

