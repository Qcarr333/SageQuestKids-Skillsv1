````markdown
# Word Builder Farm Sound Notes

**Game:** Word Builder Farm  
**Module:** Sage Quest Kids – Skills  
**File:** `/assets/skills/word-builder-farm/sound-notes.md`

**Related Assets:**

```text
/assets/skills/word-builder-farm/background.png
/assets/skills/word-builder-farm/sprite-sheet.png
/assets/skills/word-builder-farm/sprite-sheet-growth.png
/assets/skills/word-builder-farm/ui-state-sheet.png
/assets/skills/word-builder-farm/ui-state-sheet-growth.png
/assets/skills/word-builder-farm/interaction-state-diagram.png
/assets/skills/word-builder-farm/interaction-state-diagram-growth.png
/assets/skills/word-builder-farm/asset-manifest.md
/assets/skills/word-builder-farm/animation-notes.md
````

---

## 1. Purpose

This file defines sound and audio behavior for **Word Builder Farm**.

Word Builder Farm is a K–5 educational **word-building, spelling, phonics, vocabulary, sight-word, word-family, and literacy recognition game**.

Students build words from letters, arrange letter tiles, match beginning/middle/ending sounds, sort word families, spell vocabulary words, and grow literacy skills through a cozy farm-literacy garden system.

Sound should support the loop:

```text
choose letter
→ place letter
→ validate word or sound
→ plant word
→ sprout
→ bloom
→ summarize progress
```

Sound must be optional. All important feedback must also be visible.

---

## 2. Sound Philosophy

Word Builder Farm audio should feel:

```text
warm
cozy
gentle
garden-like
literacy-focused
supportive
calm
playful but polished
premium K–5 edtech
```

It should not feel:

```text
punitive
chaotic
combat-based
survival-based
economy-based
casino-like
shame-based
scary
overstimulating
```

The sound identity should be:

```text
soft garden chimes, gentle letter clicks, planting pops, water droplet sparkles, sprout tones, bloom chimes, and supportive retry shimmers.
```

---

## 3. Core Audio Rule

Every sound should clarify one of these moments:

```text
the round started
a tile was selected
a tile was placed
a tile snapped into a slot
a placement was correct
a placement needs retry
a hint became available
a phonics match was made
a word-family sort was made
a word is ready to grow
a growth event triggered
a word was planted
a sprout appeared
a word bloomed
a mastery milestone was reached
the round completed
progress saved or will sync later
```

If a sound does not support understanding, keep it subtle or omit it.

---

## 4. Sound Must Be Optional

Word Builder Farm must respect:

```text
soundEnabled
global mute
Shared Game Shell sound toggle
Accessibility / Assist Controls sound setting
browser/device mute behavior
```

If sound is off:

```text
do not play tile sounds
do not play placement sounds
do not play phonics sounds
do not play sorting sounds
do not play planting sounds
do not play growth sounds
do not play bloom sounds
do not play retry sounds
do not play ambience
keep all visual feedback available
```

No important information should be audio-only.

---

## 5. System Ownership Rule

### Word Builder Farm Main Gameplay owns

```text
tile select sound
tile hover sound if used
tile drag sound if used
tile snap-to-slot sound
correct placement sound
gentle retry sound
phonics match sound
word-family sort sound
hint sound
ready-to-grow sound
```

### Word Builder Farm Growth System owns

```text
growth event sound
plant word sound
seed glow sound
sprout sound
bloom sound
word-family garden progress sound
vocabulary progress sound
phonics growth sound
mastery milestone sound
replant recovery sound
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
Do not use combat, economy, casino, harvest-money, danger, or shame audio.
```

---

## 6. Recommended Sound Palette

Use a soft literacy garden sound palette.

Recommended sound families:

```text
soft tile tap
gentle wood click
letter snap sparkle
soft planting pop
seed glow chime
water droplet sparkle
tiny sprout chime
warm bloom chime
leaf rustle
soft garden shimmer
gentle phonics ping
word-family vine chime
vocabulary garden tone
supportive retry shimmer
warm round complete chord
quiet outdoor ambience
```

Avoid:

```text
cash register
coin pickup
gem reward
casino jackpot
slot machine
loot chest
harvest sale sound
store purchase sound
combat hit
weapon sound
trap sound
monster sound
danger alarm
loud buzzer
failure sting
sad trombone
crying sound
angry sound
shame cue
```

Word Builder Farm should not sound like a farm economy game, casino reward loop, combat game, survival game, or punishment-based spelling test.

---

## 7. Volume Guidelines

All sounds should be soft and secondary to gameplay.

Recommended relative volumes:

```text
Background ambience: 3%–7%
Tile hover/select: 5%–10%
Tile snap/place: 10%–16%
Correct placement: 14%–22%
Retry feedback: 8%–14%
Phonics match: 12%–20%
Sorting match: 12%–20%
Hint: 10%–18%
Ready-to-grow: 12%–18%
Plant word: 12%–18%
Sprout: 12%–18%
Bloom: 18%–28%
Mastery milestone: 18%–30%
Round complete: 20%–30%
Shared summary/save sounds: handled by shared systems when available
```

Avoid sudden loud sounds.

No sound should startle the student.

---

## 8. Optional Background Ambience

### Purpose

Ambience can support the cozy farm-literacy setting.

Suggested ambience:

```text
very soft breeze
quiet leaf rustle
gentle garden ambience
soft distant birds
very light magical literacy shimmer
```

Rules:

```text
ambience is optional
ambience respects soundEnabled
ambience loops smoothly if used
ambience stays very quiet
ambience never competes with feedback sounds
ambience does not imply danger, storm, pests, survival, or farm labor pressure
```

MVP recommendation:

```text
Ambience can be omitted for MVP.
If used, keep it extremely subtle.
```

---

## 9. Main Gameplay Sound Events

### Tile Hover

Suggested sound:

```text
very soft wood tap
quiet focus tick
```

Suggested hook:

```ts
playWordBuilderSound("tile_hover");
```

Rules:

```text
optional
very quiet
rate-limited
disabled by default if it becomes noisy
```

---

### Tile Select

Suggested sound:

```text
soft tile click
gentle letter tap
```

Suggested hook:

```ts
playWordBuilderSound("tile_select");
```

Use when:

```text
student selects a letter tile
student selects a word card
student selects a sound tile
```

Avoid:

```text
hard mechanical click
cash register tap
weapon trigger
```

---

### Tile Drag Start

Suggested sound:

```text
soft lift sound
tiny paper/wood slide
```

Suggested hook:

```ts
playWordBuilderSound("tile_drag_start");
```

Rules:

```text
optional
should not play continuously during drag
```

---

### Tile Snap / Place

Suggested sound:

```text
soft snap
small planting pop
letter-slot sparkle
```

Suggested hook:

```ts
playWordBuilderSound("tile_snap");
```

Use when:

```text
tile snaps into slot
word card settles into basket
sound tile lands in target
```

Avoid:

```text
loud clack
impact hit
trap trigger
```

---

### Correct Placement

Suggested sound:

```text
warm success chime
soft lime sparkle
gentle correct tone
```

Suggested hook:

```ts
playWordBuilderSound("correct_placement");
```

Use when:

```text
letter placement is correct
phonics match is correct
word sort is correct
word part sequence is correct
```

Student-facing copy may say:

```text
Nice letter!
Great word!
Correct match!
Ready to grow!
```

Avoid:

```text
coin pickup
gem sparkle as currency
jackpot
loot reward
combat hit
```

---

### Gentle Retry

Suggested sound:

```text
soft purple shimmer
quiet retry tone
gentle replant cue
```

Suggested hook:

```ts
playWordBuilderSound("gentle_retry");
```

Use when:

```text
incorrect letter is placed
word card is sorted incorrectly
phonics tile does not match
student needs to try another word part
```

Student-facing copy may say:

```text
Almost — try a different letter.
Look for the sound that matches.
Try the next word part.
Let’s replant that one.
```

Avoid:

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

### Hint / Assist Cue

Suggested sound:

```text
warm hint bell
soft guide chime
gentle sparkle cue
```

Suggested hook:

```ts
playWordBuilderSound("hint");
```

Use when:

```text
show first letter appears
correct slot highlights
phonics hint appears
word hint appears
distractor is removed
target reveal glow appears
```

Rules:

```text
hint sounds should be private and supportive
assist sounds should not imply penalty
```

Avoid:

```text
Easy Mode sound
Weak Mode cue
remedial cue
penalty warning
public assist fanfare
```

---

## 10. Phonics and Sorting Sounds

### Phonics Match

Suggested sound:

```text
gentle sound-wave ping
soft phonics chime
tiny sparkle tone
```

Suggested hook:

```ts
playWordBuilderSound("phonics_match");
```

Use when:

```text
beginning sound match is correct
middle sound match is correct
ending sound match is correct
vowel/consonant match is correct
blend/digraph match is correct
rhyme match is correct
```

Sound should reinforce the match, but visual feedback must still carry the meaning.

---

### Sound Replay

Suggested hook:

```ts
playWordBuilderSound("sound_replay");
```

Rules:

```text
only if the app supports sound pronunciation or sound cue playback
must respect soundEnabled
must have visual alternative
do not make task completion depend only on audio
```

---

### Word-Family Sort

Suggested sound:

```text
soft basket settle
gentle vine chime
group match tone
```

Suggested hook:

```ts
playWordBuilderSound("word_family_sort");
```

Use when:

```text
word card is correctly sorted
rhyming group is updated
same beginning sound group is updated
same ending sound group is updated
word-family progress increases
```

Avoid:

```text
cash crop sorting
market sale sound
inventory sound
```

---

## 11. Growth System Sound Events

### Growth Event Trigger

Suggested sound:

```text
warm ready-to-grow chime
soft seed sparkle
gentle garden cue
```

Suggested hook:

```ts
playWordBuilderSound("growth_event");
```

Use when:

```text
correct word completes
correct phonics set completes
correct word-family set completes
growth system receives event
```

---

### Plant Word

Suggested sound:

```text
soft planting pop
gentle soil puff
seed placed chime
```

Suggested hook:

```ts
playWordBuilderSound("plant_word");
```

Use when:

```text
completed word becomes planted
letter tiles settle into soil
word row enters planted state
```

Avoid:

```text
digging impact
heavy shovel sound
dangerous tool sound
```

---

### Sprout

Suggested sound:

```text
tiny sprout chime
small leaf sparkle
gentle growth tone
```

Suggested hook:

```ts
playWordBuilderSound("sprout");
```

Use when:

```text
seed stage advances to sprout
sprout progression reaches visible growth stage
phonics sprout appears
```

Rules:

```text
rate-limit if multiple sprouts occur quickly
keep short and soft
```

---

### Bloom

Suggested sound:

```text
warm bloom chime
soft flower sparkle
gentle success chord
```

Suggested hook:

```ts
playWordBuilderSound("bloom");
```

Use when:

```text
word reaches full bloom
word-family row completes
vocabulary bed completes
phonics pattern completes
```

Student-facing copy may say:

```text
Beautiful work — your word has bloomed!
Word complete!
Great word growth!
```

Avoid:

```text
jackpot
coin shower
casino win
loot chest
harvest sale
farm money
```

---

### Word-Family Growth

Suggested sound:

```text
soft vine chime
gentle group progress tone
small flower-pair sparkle
```

Suggested hook:

```ts
playWordBuilderSound("word_family_growth");
```

Use when:

```text
word-family row progresses
rhyming pair completes
same-sound group grows
word-family set completes
```

---

### Vocabulary Garden Progress

Suggested sound:

```text
warm progress chime
soft garden map tone
gentle vocabulary bloom
```

Suggested hook:

```ts
playWordBuilderSound("vocabulary_growth");
```

Use when:

```text
vocabulary bed completes
sight word is practiced
spelling set grows
garden progress percentage increases
```

---

### Mastery Milestone

Suggested sound:

```text
soft mastery chord
warm garden badge chime
calm celebratory bloom
```

Suggested hook:

```ts
playWordBuilderSound("mastery_milestone");
```

Use when:

```text
first word grown
five words grown
word family completed
sight word set completed
phonics pattern practiced
spelling set progress improved
vocabulary growth milestone reached
personal best streak achieved
```

Avoid:

```text
leaderboard fanfare
crowd roar
jackpot
public ranking sound
paid unlock sound
```

---

## 12. Retry / Replant Sounds

Retry/replant must feel recoverable.

Suggested sound:

```text
soft replant shimmer
gentle soil reset
quiet clue tone
```

Suggested hook:

```ts
playWordBuilderSound("replant_retry");
```

Use when:

```text
incorrect action is gently reset
letter returns to tray
word part needs another attempt
hint appears after retry
growth pauses and allows new attempt
```

Avoid:

```text
dead plant sound
withered crop sound
sad flower sound
failure buzz
wrong-answer sting
shame sound
```

Important:

```text
No XP deduction.
Retry is recovery, not punishment.
```

---

## 13. Round Complete / Summary Sounds

Round completion should be handled by XP / Round Summary System if available.

If no shared sound exists, use:

```text
warm garden-complete chime
soft literacy growth chord
calm success tone
```

Suggested hook:

```ts
playWordBuilderSound("round_complete");
```

Avoid:

```text
jackpot
coin shower
loot chest
market sale
combat victory
overwhelming fireworks
```

---

## 14. Save / Sync Sounds

Save-status sounds should be handled by shared summary/save UI where possible.

Student-facing statuses:

```text
Progress saved.
Progress will sync when available.
```

### Progress Saved

Suggested sound:

```text
soft confirmation chime
quiet check tone
```

### Sync Later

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

## 15. Sound Event Map

Recommended game-specific sound events:

```ts
type WordBuilderSoundEvent =
  | "round_start"
  | "tile_hover"
  | "tile_select"
  | "tile_drag_start"
  | "tile_snap"
  | "correct_placement"
  | "gentle_retry"
  | "hint"
  | "phonics_match"
  | "sound_replay"
  | "word_family_sort"
  | "growth_event"
  | "plant_word"
  | "sprout"
  | "bloom"
  | "word_family_growth"
  | "vocabulary_growth"
  | "mastery_milestone"
  | "replant_retry"
  | "round_complete";
```

Optional future events:

```ts
type WordBuilderOptionalSoundEvent =
  | "slot_hover"
  | "slot_drop_ready"
  | "word_ready_to_grow"
  | "seed_glow"
  | "watering_sparkle"
  | "phonics_growth"
  | "garden_progress"
  | "assist_toggle"
  | "high_contrast_enabled"
  | "reduced_motion_enabled"
  | "practice_no_timer_enabled";
```

---

## 16. Suggested Sound Config

```ts
type WordBuilderSoundConfig = {
  soundEnabled: boolean;
  ambienceEnabled: boolean;
  tileCueEnabled: boolean;
  placementCueEnabled: boolean;
  phonicsCueEnabled: boolean;
  sortingCueEnabled: boolean;
  growthCueEnabled: boolean;
  bloomCueEnabled: boolean;
  retryCueEnabled: boolean;
  milestoneCueEnabled: boolean;
  hintCueEnabled: boolean;

  volume: number;
  ambienceVolume: number;
  tileVolume: number;
  placementVolume: number;
  phonicsVolume: number;
  sortingVolume: number;
  growthVolume: number;
  bloomVolume: number;
  feedbackVolume: number;
  uiVolume: number;
};
```

Recommended default:

```ts
const wordBuilderSoundDefaults: WordBuilderSoundConfig = {
  soundEnabled: true,
  ambienceEnabled: false,
  tileCueEnabled: true,
  placementCueEnabled: true,
  phonicsCueEnabled: true,
  sortingCueEnabled: true,
  growthCueEnabled: true,
  bloomCueEnabled: true,
  retryCueEnabled: true,
  milestoneCueEnabled: true,
  hintCueEnabled: true,

  volume: 0.45,
  ambienceVolume: 0.05,
  tileVolume: 0.1,
  placementVolume: 0.14,
  phonicsVolume: 0.16,
  sortingVolume: 0.16,
  growthVolume: 0.16,
  bloomVolume: 0.24,
  feedbackVolume: 0.16,
  uiVolume: 0.14
};
```

---

## 17. Suggested Sound Definitions

```ts
type WordBuilderSoundDefinition = {
  id: WordBuilderSoundEvent;
  description: string;
  category:
    | "tile"
    | "placement"
    | "phonics"
    | "sorting"
    | "growth"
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
const wordBuilderSoundDefinitions: WordBuilderSoundDefinition[] = [
  {
    id: "tile_select",
    description: "Soft tile click when a letter tile, word card, or sound tile is selected.",
    category: "tile",
    volume: 0.1,
    maxDurationMs: 180,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "tile_snap",
    description: "Small planting pop when a tile snaps into a word slot or basket.",
    category: "placement",
    volume: 0.14,
    maxDurationMs: 250,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "correct_placement",
    description: "Warm success chime confirming a correct letter, phonics, or sorting action.",
    category: "feedback",
    volume: 0.2,
    maxDurationMs: 420,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "gentle_retry",
    description: "Soft retry shimmer for incorrect placements or recoverable attempts.",
    category: "feedback",
    volume: 0.13,
    maxDurationMs: 420,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "plant_word",
    description: "Soft planting pop when a completed word enters planted state.",
    category: "growth",
    volume: 0.16,
    maxDurationMs: 350,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "bloom",
    description: "Warm bloom chime when a completed word or literacy set reaches bloom state.",
    category: "growth",
    volume: 0.24,
    maxDurationMs: 700,
    canOverlap: false,
    respectsMute: true
  }
];
```

---

## 18. Overlap / Spam Prevention

Because Word Builder Farm may include many tile interactions, sound must be rate-limited.

Rules:

```text
tile_hover should usually be disabled or heavily rate-limited
tile_select plays once per selected item
tile_drag_start plays once when drag begins, not continuously
tile_snap plays once per placement
correct_placement plays once per validation success
gentle_retry plays once per incorrect attempt
phonics_match plays once per correct phonics action
word_family_sort plays once per successful sort
growth_event plays once per completed task event
plant_word plays once per planted word
sprout should be rate-limited during grouped growth
bloom plays once per bloom event
mastery_milestone plays only for meaningful milestones
round_complete should not duplicate shared summary sound
save-status should not duplicate shared summary/save sound
```

Recommended cooldowns:

```ts
const wordBuilderSoundCooldowns = {
  round_start: 800,
  tile_hover: 600,
  tile_select: 100,
  tile_drag_start: 250,
  tile_snap: 150,
  correct_placement: 250,
  gentle_retry: 650,
  hint: 800,
  phonics_match: 300,
  sound_replay: 900,
  word_family_sort: 300,
  growth_event: 500,
  plant_word: 450,
  sprout: 650,
  bloom: 900,
  word_family_growth: 700,
  vocabulary_growth: 700,
  mastery_milestone: 1200,
  replant_retry: 700,
  round_complete: 1200
};
```

---

## 19. Accessibility Rules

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
no economy/cash sounds
no casino sounds
no harvest-sale sounds
no rapid repeated audio
```

For students with sound off:

```text
tile selection must still be visually clear
placement must still be visually clear
correct feedback must still be visually clear
retry feedback must still be visually clear
phonics match must still be visually clear
growth event must still be visually clear
sprout/bloom must still be visually clear
mastery milestone must still be visually clear
round completion must still show visual summary
save status must still show text
```

---

## 20. Reduced Motion and Sound

Reduced Motion primarily affects visuals, but audio should also avoid implying intense motion.

When Reduced Motion is on:

```text
avoid fast whooshes
avoid large bloom burst sounds
avoid repeated sparkle cascades
avoid long sweeping growth sounds
avoid intense movement audio
keep growth sounds short and clean
```

Reduced Motion should not automatically mute sound.

Sound On/Off remains controlled separately.

---

## 21. High Contrast and Sound

High Contrast does not require a different sound set.

However:

```text
all high-contrast feedback must remain visible without sound
sound may reinforce but never replace visual state
```

---

## 22. Grade-Level Audio Behavior

### K–1

Sounds may be:

```text
slightly warmer
slightly clearer
more playful but still calm
more obvious placement confirmation
gentler retry cue
```

Avoid too many repeated sounds.

### 2nd–3rd

Sounds should be:

```text
balanced
clear
supportive
not overly babyish
```

### 4th–5th

Sounds should be:

```text
cleaner
less frequent
more polished
less cartoonish
focused on state confirmation
```

Older students should not feel like the audio is only for very young children.

---

## 23. Sound Behavior by Game State

### Ready / Setup

Sound may include:

```text
soft ambience if enabled
round_start
small ready cue
```

### Letter Tray / Word Building

Sound may include:

```text
tile_select
tile_drag_start
tile_snap
correct_placement
gentle_retry
hint
```

### Phonics / Sound Match

Sound may include:

```text
phonics_match
sound_replay if supported
correct_placement
gentle_retry
hint
```

### Word-Family Sorting

Sound may include:

```text
tile_select
word_family_sort
correct_placement
gentle_retry
word_family_growth
```

### Growth System

Sound may include:

```text
growth_event
plant_word
sprout
bloom
vocabulary_growth
mastery_milestone
replant_retry
```

### Summary State

Sound should mostly be handled by:

```text
XP / Round Summary System
Supabase save-status UI
Shared Game Shell
```

---

## 24. Implementation Notes for Codex

Codex should:

```text
reuse existing shared sound/mute helper if available
avoid creating a separate sound architecture
route sound through shared settings
keep sounds short and optional
prevent tile/growth sound spam
coordinate with Shared Game Shell
avoid duplicate pause/summary/save sounds
respect Accessibility / Assist Controls
respect Reduced Motion and Sound settings separately
avoid harsh error sounds
hide raw save errors
```

Suggested helper shape:

```ts
function playWordBuilderSound(event: WordBuilderSoundEvent): void {
  if (!soundEnabled) return;
  // Use shared sound helper if available.
}
```

Do not block tile movement, validation, growth animation, round progress, or save behavior on audio playback.

---

## 25. Testing Checklist

### Sound Toggle

* [ ] Sound toggle disables Word Builder Farm sounds.
* [ ] Global mute disables Word Builder Farm sounds.
* [ ] Visual feedback still works with sound off.
* [ ] No sound plays while muted.

### Letter / Placement

* [ ] Tile selection sound is subtle.
* [ ] Tile snap sound is clear but gentle.
* [ ] Correct placement sound is satisfying but not currency-like.
* [ ] Retry sound is supportive, not punitive.
* [ ] Drag sounds do not repeat continuously.

### Phonics / Sorting

* [ ] Phonics match sound is clear.
* [ ] Sound replay respects mute.
* [ ] Word-family sorting sound feels like grouping, not selling.
* [ ] No audio-only phonics requirement exists.

### Growth

* [ ] Growth event sound feels like literacy progress.
* [ ] Plant word sound is soft.
* [ ] Sprout sound is gentle.
* [ ] Bloom sound is warm and calm.
* [ ] Mastery milestone sound is not a leaderboard or jackpot sound.
* [ ] Retry/replant sound does not feel like failure.

### Shared Systems

* [ ] Shared Game Shell owns pause/resume if available.
* [ ] XP / Round Summary System owns round complete if available.
* [ ] Supabase/summary UI owns save-status sounds if available.
* [ ] Word Builder Farm does not duplicate shared sounds.

### Guardrails

* [ ] No cash register sounds.
* [ ] No coin sounds.
* [ ] No gem/casino sounds.
* [ ] No slot-machine sounds.
* [ ] No loot chest sounds.
* [ ] No harvest-sale sounds.
* [ ] No store purchase sounds.
* [ ] No weapon sounds.
* [ ] No trap sounds.
* [ ] No monster sounds.
* [ ] No danger alarms.
* [ ] No loud buzzer.
* [ ] No failure sting.
* [ ] No sad trombone.
* [ ] No crying sounds.
* [ ] No angry sounds.
* [ ] No shame-based audio.

---

## 26. Acceptance Criteria

Word Builder Farm sound design is acceptable when:

```text
sound is optional
sound respects mute and soundEnabled
tile sounds are subtle
placement sounds are clear
correct feedback sounds satisfying but not currency-like
retry sounds supportive and non-punitive
phonics and sorting sounds reinforce learning
growth sounds feel like literacy progress
bloom sounds feel warm and calm
mastery sounds avoid public-ranking or jackpot framing
shared systems are not duplicated
game remains fully playable without sound
```

---

## 27. Final Direction

Word Builder Farm sound should feel like:

```text
soft garden chimes, gentle letter clicks, planting pops, water droplet sparkles, sprout tones, bloom chimes, and supportive retry shimmers.
```

It should not feel like:

```text
a farming economy game, harvest-selling loop, combat game, pest-fighting game, complex farming simulator, casino reward loop, or punishment-based spelling test.
```

Use sound to support **letter placement, word-building, phonics recognition, word-family sorting, literacy growth, accessibility, and confidence-building progress**.

```
```
