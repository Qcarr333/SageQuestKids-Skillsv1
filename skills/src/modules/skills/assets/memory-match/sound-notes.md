````markdown
# Memory Match Sound Notes

**Game:** Memory Match  
**Module:** Sage Quest Kids – Skills  
**File:** `/assets/skills/memory-match/sound-notes.md`  
**Related Assets:**

```text
/assets/skills/memory-match/background.png
/assets/skills/memory-match/sprite-sheet.png
/assets/skills/memory-match/ui-state-sheet.png
/assets/skills/memory-match/interaction-state-diagram.png
/assets/skills/memory-match/asset-manifest.md
/assets/skills/memory-match/animation-notes.md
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

This file defines sound and audio behavior for the Sage Quest Kids Skills game **Memory Match**.

Memory Match is a K–5 educational memory and matching game where students flip cards, remember positions, find matching pairs, and complete calm matching rounds.

Sound should support:

```text
round start
card selection
first card reveal
second card reveal
match validation
match success
not-a-match retry
card flip-back
hint preview
pair progress
round completion
pause / resume
assist changes
save status
```

Sound should never be required to understand gameplay.

All important feedback must also be visible.

---

## 2. Sound Philosophy

Memory Match audio should feel:

```text
bright
calm
friendly
classroom-card based
light
supportive
focused
organized
kid-safe
non-punitive
non-casino
non-competitive
```

It should not feel:

```text
casino-like
poker-like
gambling-based
slot-machine based
competitive
combat-like
dark
scary
punishing
leaderboard-driven
shaming
overstimulating
```

The sound identity should be:

```text
soft classroom chimes, gentle card taps, paper-card flips, light success sparkles, warm hint tones, and supportive memory-progress feedback.
```

---

## 3. Core Audio Rule

Sound should clarify card state and memory flow, not distract from recall.

Every sound should help answer one of these questions:

```text
Did I select a card?
Did the card reveal?
Are these cards being compared?
Did I find a match?
Was that not a match yet?
Will the cards flip back?
Is a hint active?
Did the round finish?
Did my progress save?
```

If a sound does not clarify one of those moments, keep it subtle or omit it.

---

## 4. Sound Must Be Optional

Memory Match must respect:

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
do not play card sounds
do not play match sounds
do not play hint sounds
do not play background ambience
keep all visual feedback available
```

No critical information should be audio-only.

---

## 5. System Ownership Rule

Memory Match owns game-specific sound hooks.

Shared systems own shared sound/status behavior.

### Memory Match owns

```text
round start sound
card select sound
card reveal sound
second-card reveal sound
match success sound
mismatch retry sound
card flip-back sound
hint preview sound
pair progress sound
round-card-complete cue if needed
optional classroom ambience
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
Memory Match validates card selection, pair matching, attempts, hints, and memory stats.
This is a card matching game.
Do not show Keyboard Coach.
Do not show a keyboard panel.
Use educational memory cards, not casino/poker/playing-card styling.
Mismatch is feedback and memory practice, not failure.
Hints are private support tools and should not shame the student.
Sound is supportive, not required.
Save failure is fail-soft.
```

---

## 6. Recommended Sound Palette

Use a light classroom-card palette.

Recommended sound families:

```text
soft paper tap
gentle card flip
light classroom chime
warm match sparkle
soft pair-complete tone
gentle retry shimmer
small hint bell
soft focus tone
quiet page-turn sound
subtle tabletop click
neutral sync status tone
```

Avoid:

```text
cash register
coin pickup
gem burst
casino jackpot
slot machine
poker chip sounds
card-shuffling casino sounds
loot chest open
leaderboard fanfare
crowd roar
race finish horn
alarm
siren
harsh wrong-answer buzzer
failure sting
sad trombone
combat hit
weapon sound
dark suspense tone
scary ambience
```

Memory Match should not sound like a casino, poker table, store, combat game, race, leaderboard event, or failure test.

---

## 7. Volume Guidelines

All Memory Match sounds should be soft and secondary to gameplay.

Recommended relative volume:

```text
Background ambience: 4%–8%
Round start: 15%–25%
Card select: 8%–16%
Card reveal: 10%–18%
Second card reveal: 10%–18%
Match success: 25%–35%
Mismatch retry: 12%–22%
Card flip-back: 8%–16%
Hint preview: 18%–28%
Pair progress: 15%–25%
Round complete: handled by shared XP / Round Summary System
Pause / Resume: handled by Shared Game Shell if available
Save status: handled by shared XP / Round Summary System or Supabase status UI
```

Avoid sudden loud sounds.

No sound should startle the student.

---

## 8. Background Ambience

### Purpose

Optional ambience can support the bright classroom tabletop theme.

### Suggested Sound

```text
very soft classroom room tone
gentle paper rustle
quiet pencil-on-table texture
subtle warm learning-space ambience
```

### Rules

Background ambience should:

```text
be optional
respect soundEnabled
loop smoothly if used
stay very quiet
not compete with card feedback
not imply casino/card-table ambience
not include crowd noise
not include arcade/casino energy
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
gentle classroom chime
quiet card-preview tap
```

### Start Round

When the student selects Start Round:

```text
short warm chime
soft card-settle sound
gentle learning-table cue
```

Suggested hook:

```ts
playMemoryMatchSound("round_start");
```

### Avoid

Do not use:

```text
casino shuffle
race horn
slot-machine start
jackpot wind-up
battle start sound
alarm
```

The round should begin calmly.

---

## 10. Card Select Sound

### Purpose

Card select sound confirms the student selected a card.

### Suggested Sound

```text
soft paper tap
small card touch
gentle tabletop click
```

Suggested hook:

```ts
playMemoryMatchSound("card_select");
```

### Rules

Card select sound should be:

```text
short
quiet
consistent
non-startling
not casino-like
```

### Avoid

Do not use:

```text
poker chip click
casino card snap
sharp click
weapon click
error beep
```

---

## 11. Card Reveal Sound

### Purpose

Card reveal sound confirms that a face-down card has flipped or revealed.

### Suggested Sound

```text
soft page turn
gentle card flip
light paper whoosh
small reveal chime
```

Suggested hook:

```ts
playMemoryMatchSound("card_reveal");
```

### Rules

Use the same or similar reveal sound for the first and second card.

Do not make the card reveal dramatic or gambling-like.

### Reduced Motion Note

Even when Reduced Motion disables flip animation, a soft reveal sound may still play if sound is enabled.

Sound should not imply rapid flipping if the visual is static.

---

## 12. Second Card Reveal / Compare Sound

### Purpose

Second-card reveal sound can signal that the pair is being compared.

### Suggested Sound

```text
soft second-card tap
small compare chime
gentle paired-note cue
```

Suggested hook:

```ts
playMemoryMatchSound("second_card_reveal");
```

### Rules

This sound should be subtle.

The match or mismatch sound should carry the main feedback.

---

## 13. Match Success Sound

### Purpose

Match success sound confirms successful recall and pair discovery.

### Suggested Sound

```text
soft lime chime
gentle pair sparkle
warm classroom success tone
small paired-note harmony
```

Suggested hook:

```ts
playMemoryMatchSound("match_success");
```

### Visual Copy

```text
Match found!
Great memory!
```

### Rules

Match success should feel encouraging but not overblown.

### Avoid

Do not use:

```text
coin pickup
gem chime
cash reward
jackpot sound
slot-machine sound
loot sound
leaderboard fanfare
crowd cheer
casino win
```

Match success is learning progress, not currency or competition.

---

## 14. Matched Card Lock Sound

### Purpose

Matched-card lock sound can confirm the cards are solved and no longer selectable.

### Suggested Sound

```text
soft settle tap
light success lock tone
gentle card-complete cue
```

Suggested hook:

```ts
playMemoryMatchSound("matched_lock");
```

### Rules

This can be omitted if match_success already plays.

Avoid sound clutter.

---

## 15. Mismatch Retry Sound

### Purpose

Mismatch retry sound gently indicates that the two cards are not a match yet.

### Suggested Sound

```text
soft lavender nudge
gentle retry shimmer
quiet paper wobble
calm memory cue
```

Suggested hook:

```ts
playMemoryMatchSound("mismatch_retry");
```

### Visual Copy

```text
Not a match yet — try to remember them.
Keep going.
```

### Rules

Mismatch retry should be:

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
alarm
siren
```

Mismatch is feedback and memory practice, not failure.

---

## 16. Card Flip-Back Sound

### Purpose

Flip-back sound indicates that mismatched cards are returning face-down.

### Suggested Sound

```text
soft paper flip-back
quiet card settle
gentle page turn
```

Suggested hook:

```ts
playMemoryMatchSound("card_flip_back");
```

### Rules

Flip-back should be subtle.

Do not make it sound like punishment.

### Longer Preview Note

If Longer Preview is enabled, flip-back sound should occur after the extended preview duration.

---

## 17. Hint Preview Sound

### Purpose

Hint preview sound indicates that a private support clue is active.

### Suggested Sound

```text
soft warm hint bell
gentle lightbulb chime
peach/gold clue tone
quiet reveal shimmer
```

Suggested hook:

```ts
playMemoryMatchSound("hint_preview");
```

### Visual Copy

```text
Here’s a small clue.
Look for the matching shape.
```

### Rules

Hint sound should feel supportive and private.

### Avoid

Do not use:

```text
penalty sound
Easy Mode sound
Weak Mode sound
Bad Memory Help sound
public hint fanfare
lower-score warning
```

Hints are private support tools and should not shame the student.

---

## 18. Hint Fade Sound

### Purpose

Hint fade sound can indicate the clue is ending.

### Suggested Sound

```text
soft sparkle fade
gentle clue fade-out
small paper settle
```

Suggested hook:

```ts
playMemoryMatchSound("hint_fade");
```

### MVP Recommendation

This can be omitted.

If used, keep it very quiet.

---

## 19. Pair Progress Sound

### Purpose

Pair progress sound can reinforce that one more pair was found.

### Suggested Sound

```text
soft progress tick
gentle memory-step chime
small card-grid progress tone
```

Suggested hook:

```ts
playMemoryMatchSound("pair_progress");
```

### Rules

This may be redundant if match_success plays.

If included, keep it short and quiet.

Avoid coin-counter or reward-counter sounds.

---

## 20. Accuracy / Attempt Update Sound

### Purpose

Attempts and accuracy are informational, not high-pressure.

### MVP Recommendation

Do not play a separate sound for every attempt or accuracy update.

If needed, use only existing match_success or mismatch_retry sounds.

Avoid:

```text
score drop sounds
penalty sounds
rank sounds
leaderboard update sounds
red warning sounds
```

---

## 21. Round Complete Sound

Round completion sound should be handled by XP / Round Summary System if available.

Memory Match may trigger:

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

Memory Match should not duplicate the summary success sound.

### If no shared round-complete sound exists

Use:

```text
warm classroom completion chime
soft paired-card success chord
gentle memory celebration tone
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
casino win music
```

---

## 22. Pause / Resume Sounds

Pause and resume sounds should be owned by Shared Game Shell if already implemented.

### Pause

Suggested sound:

```text
soft UI pause click
small card-grid settle
```

Suggested hook if needed:

```ts
playMemoryMatchSound("pause");
```

### Resume

Suggested sound:

```text
soft resume chime
small card-ready tone
```

Suggested hook if needed:

```ts
playMemoryMatchSound("resume");
```

### Rules

If Shared Game Shell already handles pause/resume audio, Memory Match should not play a second sound.

Avoid duplicate pause/resume sounds.

---

## 23. Assist Settings Sounds

Assist setting sounds should be owned by Accessibility / Assist Controls where possible.

If Memory Match reacts to assist changes, optional game-specific sound may be:

```text
soft toggle tick
quiet support chime
gentle card-adjust tone
```

Suggested hooks:

```ts
playAssistSound("setting_changed");
playAssistSound("preference_saved");
```

Do not play separate Memory Match sounds if shared assist controls already handle them.

### Avoid

Do not use:

```text
mode downgrade sound
penalty sound
warning sound
Easy Mode sound
Bad Memory cue
remedial cue
```

Assist settings are normal support controls and should never shame the student.

---

## 24. Reduced Motion and Sound

Reduced Motion primarily affects visuals, but sound should avoid implying fast motion if visuals are static.

When Reduced Motion is on:

```text
keep sounds short
avoid rapid repeated sounds
avoid audio tied to removed particles
avoid pulsing/repeating audio
avoid slot-machine-like flip sounds
use simple reveal and state-change sounds
```

Reduced Motion should not mute the game automatically.

Sound On/Off remains controlled by sound settings.

---

## 25. High Contrast and Sound

High Contrast does not require a sound change.

However:

```text
all high contrast feedback must remain visually clear without sound
sound may reinforce but never replace visual state
```

No critical feedback should become audio-only.

---

## 26. Larger Cards / Fewer Cards Sound Behavior

Larger Cards and Fewer Cards should not sound like penalties or easier/lower-status modes.

Allowed:

```text
soft support chime
gentle card-layout tone
quiet card-resize cue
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

## 27. Show Hints / Longer Preview Sound Behavior

Show Hints and Longer Preview may use subtle supportive sounds.

Allowed:

```text
soft hint chime
gentle preview tone
quiet support cue
```

Avoid:

```text
warning sound
penalty sound
remedial cue
public hint indicator
lower-score sound
```

Hints and longer previews should remain supportive and private.

---

## 28. Practice Without Timer Sound Behavior

Practice Without Timer should not sound like a penalty or downgrade.

Allowed:

```text
calm practice-mode chime
soft setting confirmation
gentle relaxed-card tone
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

## 29. Round End / Summary Sounds

Round end and summary sounds should be handled by XP / Round Summary System.

Memory Match should not duplicate:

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

## 30. Supabase Save / Sync Sounds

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

## 31. Sound Event Map

Recommended Memory Match game-specific sound events:

```ts
type MemoryMatchSoundEvent =
  | "round_start"
  | "card_select"
  | "card_reveal"
  | "second_card_reveal"
  | "match_success"
  | "matched_lock"
  | "mismatch_retry"
  | "card_flip_back"
  | "hint_preview"
  | "hint_fade"
  | "pair_progress"
  | "pause"
  | "resume";
```

Optional future events:

```ts
type MemoryMatchOptionalSoundEvent =
  | "grid_rendered"
  | "card_focus"
  | "hint_unavailable"
  | "assist_applied"
  | "larger_cards_applied"
  | "fewer_cards_applied"
  | "longer_preview_applied"
  | "practice_without_timer_applied"
  | "reduced_motion_applied"
  | "high_contrast_applied"
  | "touch_friendly_controls_applied";
```

---

## 32. Suggested Sound Config

```ts
type MemoryMatchSoundConfig = {
  soundEnabled: boolean;
  ambienceEnabled: boolean;
  cardCueEnabled: boolean;
  hintCueEnabled: boolean;
  volume: number;
  ambienceVolume: number;
  cardCueVolume: number;
  feedbackVolume: number;
  uiVolume: number;
};
```

Recommended default:

```ts
const memoryMatchSoundDefaults: MemoryMatchSoundConfig = {
  soundEnabled: true,
  ambienceEnabled: false,
  cardCueEnabled: true,
  hintCueEnabled: true,
  volume: 0.45,
  ambienceVolume: 0.05,
  cardCueVolume: 0.14,
  feedbackVolume: 0.3,
  uiVolume: 0.22
};
```

---

## 33. Suggested Sound Metadata

```ts
type MemoryMatchSoundDefinition = {
  id: MemoryMatchSoundEvent;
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
const memoryMatchSoundDefinitions: MemoryMatchSoundDefinition[] = [
  {
    id: "round_start",
    description: "Short warm chime when a Memory Match round begins.",
    category: "ui",
    volume: 0.22,
    maxDurationMs: 700,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "card_select",
    description: "Soft paper tap confirming a card was selected.",
    category: "gameplay",
    volume: 0.14,
    maxDurationMs: 220,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "card_reveal",
    description: "Gentle paper-card flip or page-turn reveal cue.",
    category: "gameplay",
    volume: 0.16,
    maxDurationMs: 320,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "match_success",
    description: "Soft lime chime confirming a matching pair.",
    category: "feedback",
    volume: 0.32,
    maxDurationMs: 500,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "mismatch_retry",
    description: "Gentle lavender nudge indicating a non-match without punishment.",
    category: "feedback",
    volume: 0.2,
    maxDurationMs: 400,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "hint_preview",
    description: "Soft warm hint bell for a private support clue.",
    category: "feedback",
    volume: 0.24,
    maxDurationMs: 450,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "card_flip_back",
    description: "Quiet card-settle cue when non-matching cards return face-down.",
    category: "gameplay",
    volume: 0.12,
    maxDurationMs: 300,
    canOverlap: false,
    respectsMute: true
  }
];
```

---

## 34. Overlap / Spam Prevention

Card games can create too many repeated sounds.

Rules:

```text
card_select should not stack rapidly
card_reveal should not overlap heavily
match_success should not overlap with pair_progress if too close
mismatch_retry should play once per mismatch pair
card_flip_back should play once per pair flip-back, not once per card if that creates clutter
hint_preview should not spam if hint button is tapped repeatedly
pause/resume should not duplicate shared shell sounds
round complete should not duplicate shared summary sounds
```

Recommended cooldowns:

```ts
const memoryMatchSoundCooldowns = {
  round_start: 700,
  card_select: 120,
  card_reveal: 120,
  second_card_reveal: 120,
  match_success: 500,
  matched_lock: 400,
  mismatch_retry: 700,
  card_flip_back: 400,
  hint_preview: 1000,
  hint_fade: 700,
  pair_progress: 500,
  pause: 300,
  resume: 300
};
```

---

## 35. Accessibility Rules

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
no casino sounds
no rapid repeated audio
```

For students with sound off:

```text
selected card must still be visually clear
matched pair must still be visually clear
mismatch retry must still show visible support copy
hint preview must still be visually clear
round complete must still show visual success feedback
save status must still show text
```

---

## 36. Grade-Level Audio Behavior

### K–2

Sounds may be:

```text
slightly warmer
slightly more playful
clearer card selection confirmation
gentler retry tone
more obvious hint cue
```

Avoid overloading with too many sounds.

### 3rd–5th

Sounds should be:

```text
slightly cleaner
less babyish
less frequent
more polished
more focused on card state confirmation
```

Do not force older students into overly childish audio.

---

## 37. Performance Rules

Audio should be lightweight and gameplay-safe.

Avoid:

```text
large audio files
many simultaneous loops
long background tracks
audio decoding during card selection
uncontrolled overlapping sounds
sounds that trigger repeatedly during card hover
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
keep card-selection logic independent from audio playback
```

---

## 38. Implementation Notes for Codex

Codex should:

```text
use existing shared sound/mute system if available
avoid creating a separate sound system for Memory Match
route sound through shared settings
keep Memory Match sounds short and optional
avoid sound spam during repeated card taps
coordinate with Shared Game Shell
avoid duplicate pause/summary/save sounds
hide raw save errors and avoid error sounds
respect Accessibility / Assist Controls
```

Suggested helper shape:

```ts
function playMemoryMatchSound(event: MemoryMatchSoundEvent): void {
  if (!soundEnabled) return;
  // Use existing shared sound helper if available.
}
```

Do not create a new audio architecture if one already exists.

---

## 39. Testing Checklist

### Sound Toggle

* [ ] Sound toggle disables Memory Match sounds.
* [ ] Global mute disables Memory Match sounds.
* [ ] Visual feedback still works with sound off.
* [ ] No sound plays while muted.

### Card Sounds

* [ ] Round start sound is soft.
* [ ] Card select sound is gentle.
* [ ] Card reveal sound is not casino-like.
* [ ] Second-card reveal sound is subtle.
* [ ] Match success sound is positive but not jackpot-like.
* [ ] Matched-card lock sound is not cluttered.
* [ ] Mismatch retry sound is supportive, not punitive.
* [ ] Card flip-back sound is gentle.
* [ ] Hint preview sound is private/supportive.

### Shared System Boundaries

* [ ] Shared Game Shell owns pause sound if already implemented.
* [ ] XP / Round Summary System owns round summary sound.
* [ ] Supabase/summary system owns save-status sound if any.
* [ ] Memory Match does not duplicate shared sounds.

### Accessibility

* [ ] No critical feedback is audio-only.
* [ ] Card selection feedback is visible and audible if sound is on.
* [ ] Match success feedback is visible and audible if sound is on.
* [ ] Mismatch retry feedback is visible and audible if sound is on.
* [ ] Hint feedback is visible and audible if sound is on.
* [ ] Round completion feedback is visible and audible if sound is on.
* [ ] Sound off mode remains fully playable.
* [ ] Reduced Motion does not create sound conflicts.
* [ ] High Contrast remains visual and does not depend on sound.
* [ ] Larger Cards, Fewer Cards, Show Hints, Longer Preview, Practice Without Timer, Visual Support, and Touch-Friendly Controls do not trigger penalty sounds.

### Guardrails

* [ ] No coin sounds.
* [ ] No gem sounds.
* [ ] No cash register sounds.
* [ ] No casino sounds.
* [ ] No poker chip sounds.
* [ ] No gambling-table shuffle sounds.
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

## 40. Acceptance Criteria

Memory Match sound design is acceptable when:

```text
sound is optional
sound respects global mute and soundEnabled
card selection sounds are gentle
card reveal sounds are not casino-like
match success sounds positive but not jackpot-like
mismatch retry sounds supportive, not punitive
hint sounds are private and supportive
round complete sounds are handled by shared systems where available
no casino/poker/gambling sounds are used
no coin/gem/cash sounds are used
no loot/store sounds are used
no leaderboard/crowd pressure sounds are used
no combat sounds are used
no harsh failure sounds are used
no critical information is audio-only
shared systems are not duplicated
audio does not spam during repeated card taps
game remains fully playable without sound
```

---

## 41. Final Direction

Memory Match sound should feel like:

```text
soft classroom chimes, gentle paper-card taps, light reveal sounds, warm hint bells, calm success tones, and supportive memory-progress feedback.
```

It should not feel like:

```text
a casino card game, poker game, gambling table, slot machine, loot system, store currency system, leaderboard challenge, combat game, or shame-based memory test.
```

Use sound to support card clarity, recall confidence, accessibility, and calm gameplay flow.

````

That closes the core **Memory Match implementation-support asset package**:

```text
/assets/skills/memory-match/background.png
/assets/skills/memory-match/sprite-sheet.png
/assets/skills/memory-match/ui-state-sheet.png
/assets/skills/memory-match/interaction-state-diagram.png
/assets/skills/memory-match/asset-manifest.md
/assets/skills/memory-match/animation-notes.md
/assets/skills/memory-match/sound-notes.md
````

