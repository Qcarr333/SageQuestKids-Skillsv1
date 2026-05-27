````markdown
# Shakerz Sound Notes

**Game:** Shakerz  
**Module:** Sage Quest Kids – Skills  
**File:** `/assets/skills/shakerz/sound-notes.md`

**Related Assets:**

```text
/assets/skills/shakerz/background.png
/assets/skills/shakerz/sprite-sheet.png
/assets/skills/shakerz/ui-state-sheet.png
/assets/skills/shakerz/interaction-state-diagram.png
/assets/skills/shakerz/asset-manifest.md
/assets/skills/shakerz/animation-notes.md
````

---

## 1. Purpose

This file defines sound and audio behavior for **Shakerz**.

Shakerz is a K–5 educational **mouse-click precision, reaction timing, target acquisition, visual tracking, focus, and educational recognition game** where students:

```text
read a grade-based educational objective
watch dynamic click targets appear
click correct shake-zone targets
trigger harmless tiny-world tremor reactions
watch props wobble, bounce, tilt, roll, or recover
see characters and pets react safely and humorously
build accuracy, streaks, combos, and scenario progress
receive gentle retry feedback
complete scenario objectives
```

Sound should support the core loop:

```text
Look
→ Recognize
→ Click
→ Shake
→ React
→ Progress
```

Sound must be optional. All critical feedback must also be visible.

---

## 2. Sound Philosophy

Shakerz audio should feel:

```text
playful
silly
reactive
safe
bright
miniature-world
educational
gentle
polished
K–5 appropriate
```

It should not feel:

```text
destructive
disaster-like
violent
scary
chaotic
cruel
panic-based
dark-humor based
punishment-based
casino-like
combat-like
```

The sound identity should be:

```text
soft click pops, friendly target chimes, gentle tiny-world tremor bumps, playful prop wobble sounds, cheerful pet reactions, light combo sparkles, and supportive retry shimmers.
```

---

## 3. Core Audio Rule

Every sound should clarify one of these moments:

```text
a target appeared
a target is focused or hovered
the student clicked
the click was correct
the click missed or timed out
a harmless tremor was triggered
a prop reacted
a character or pet reacted
combo or streak increased
scenario progress advanced
a hint is active
assist settings changed
the scenario completed
progress saved or will sync later
```

If a sound does not support understanding, keep it subtle or omit it.

---

## 4. Sound Must Be Optional

Shakerz must respect:

```text
soundEnabled
global mute
Shared Game Shell sound toggle
Accessibility / Assist Controls sound setting
browser/device mute behavior
```

If sound is off:

```text
do not play target sounds
do not play click sounds
do not play tremor sounds
do not play prop sounds
do not play character or pet sounds
do not play combo sounds
do not play retry sounds
do not play ambience
keep all visual feedback available
```

No important information should be audio-only.

---

## 5. System Ownership Rule

### Shakerz owns

```text
target spawn sound
target hover / focus sound
click input sound
correct click sound
missed click sound
target timeout sound
safe tremor start sound
ground ripple sound
tiny dust puff sound
prop wobble sound
prop slide / roll sound
character surprise sound
pet reaction sound
combo / streak sound
scenario progress sound
gentle retry sound
hint / guide sound
reset scenario sound
replay scenario sound
next scenario sound
optional tiny-world ambience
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
Do not use harsh failure audio.
Do not use realistic earthquake disaster audio.
Do not use panic, injury, crying, fire, explosion, combat, casino, or shame audio.
```

---

## 6. Recommended Sound Palette

Use a light playful miniature-world sound palette.

Recommended sound families:

```text
soft click pop
friendly target chime
gentle target hover ping
warm correct-click sparkle
tiny tremor bump
soft ground ripple whoosh
small cartoon dust puff
playful wobble boing
gentle signpost tilt creak
tiny cup bounce tap
soft rolling ball sound
map flutter
friendly character surprise chirp
silly shrug tone
playful dog bark
tiny bird flutter
combo sparkle
scenario progress chime
gentle retry shimmer
warm hint bell
safe mini celebration chime
soft outdoor tiny-world ambience
```

Avoid:

```text
real earthquake rumble
deep disaster rumble
danger alarms
sirens
screams
crying
panic sounds
injury sounds
destruction sounds
collapsing building sounds
crashing glass
fire sounds
explosions
impact crash sounds
combat sounds
weapon sounds
cash register
coin pickup
gem sparkle
casino jackpot
slot machine
loot chest open
failure buzzer
sad trombone
shame sounds
```

Shakerz should not sound like a disaster simulator, combat game, casino, or punishment-based clicker.

---

## 7. Volume Guidelines

All sounds should be soft and secondary to gameplay.

Recommended relative volumes:

```text
Background ambience: 3%–7%
Target spawn: 6%–12%
Target hover / focus: 4%–8%
Click input: 8%–14%
Correct click: 14%–22%
Missed click / retry: 8%–14%
Target timeout: 6%–10%
Safe tremor start: 12%–20%
Ground ripple: 8%–14%
Dust puff: 6%–10%
Prop wobble: 8%–16%
Prop slide / roll: 8%–14%
Character reaction: 8%–16%
Pet reaction: 8%–16%
Combo / streak: 16%–24%
Scenario progress: 12%–20%
Scenario complete: 20%–30%
Hint / guide: 12%–20%
Reset / replay / next scenario: 8%–16%
Round complete: handled by shared XP / Round Summary System
Save status: handled by shared summary/save UI
```

Avoid sudden loud sounds.

No sound should startle the student.

---

## 8. Optional Background Ambience

### Purpose

Ambience can support the playful tiny-world setting.

### Suggested ambience

```text
very soft outdoor park tone
gentle campsite ambience
quiet birds
soft breeze
tiny-world room tone
light playful environmental shimmer
```

### Rules

Background ambience should:

```text
be optional
respect soundEnabled
loop smoothly if used
stay very quiet
not compete with feedback sounds
not imply danger, disaster, panic, fire, explosions, or destruction
```

### MVP Recommendation

Ambience can be omitted for MVP.

If used, keep it extremely subtle.

---

## 9. Target Spawn Sound

### Purpose

Confirms that a new click opportunity appeared.

### Suggested sound

```text
soft target pop
small bubble appear
gentle focus chime
```

Suggested hook:

```ts
playShakerzSound("target_spawn");
```

### Rules

Target spawn should sound light and clear.

Use sparingly if multiple targets appear at once.

### Avoid

```text
alarm ping
danger alert
coin spawn
slot-machine sound
```

---

## 10. Target Hover / Focus Sound

### Purpose

Optionally confirms that the pointer or touch focus is over a valid target.

### Suggested sound

```text
very soft hover ping
tiny cyan focus tone
quiet target glow cue
```

Suggested hook:

```ts
playShakerzSound("target_focus");
```

### Rules

This sound should be disabled or heavily rate-limited by default to avoid spam.

### Avoid

```text
combat lock-on
warning tone
radar beep
danger ping
```

---

## 11. Click Input Sound

### Purpose

Confirms that a click or tap was registered.

### Suggested sound

```text
soft click pop
gentle tap
small target press sound
```

Suggested hook:

```ts
playShakerzSound("click_input");
```

### Rules

Click input should be subtle.

The stronger sound should be reserved for correct click confirmation.

### Avoid

```text
weapon click
punch impact
cash register tap
harsh button clack
```

---

## 12. Correct Click Sound

### Purpose

Confirms correct educational recognition and click precision.

### Suggested sound

```text
warm correct-click sparkle
friendly success chime
soft gold target ring tone
```

Suggested hook:

```ts
playShakerzSound("correct_click");
```

### Visual copy may say

```text
Nice click!
Correct target!
Great focus!
Keep the chain going!
```

### Rules

Correct click should feel satisfying but not like currency or gambling.

### Avoid

```text
coin pickup
gem sparkle
jackpot
slot-machine win
loot reward sound
leaderboard fanfare
```

---

## 13. Missed Click / Gentle Retry Sound

### Purpose

Supports retry after incorrect target, empty click, inactive target, or timeout.

### Suggested sound

```text
soft purple retry shimmer
gentle missed-target fade
quiet “try again” tone
```

Suggested hook:

```ts
playShakerzSound("gentle_retry");
```

### Visual copy may say

```text
Try the next target.
Almost — look for the correct one.
New opportunity — keep going!
Look for the target that matches the objective.
```

### Rules

This should sound supportive, not punitive.

### Avoid

```text
wrong-answer buzzer
failure sting
sad trombone
Game Over sound
alarm
danger tone
shame cue
```

No XP should be deducted for retries.

---

## 14. Target Timeout Sound

### Purpose

Optional soft cue when a target expires.

### Suggested sound

```text
soft neutral fade
quiet slate shimmer
gentle target dissolve
```

Suggested hook:

```ts
playShakerzSound("target_timeout");
```

### Rules

Timeout should not feel like failure.

### Avoid

```text
buzzer
alarm
timer panic
failure tone
red warning sound
```

---

## 15. Safe Tremor Start Sound

### Purpose

Connects correct clicks to the tiny-world reaction.

### Suggested sound

```text
tiny tremor bump
soft cartoon rumble
playful ground wobble tone
```

Suggested hook:

```ts
playShakerzSound("safe_tremor_start");
```

### Rules

This should sound like a harmless cartoon wobble, not a real earthquake.

Keep it short and light.

### Avoid

```text
deep earthquake rumble
disaster rumble
building-collapse sound
danger siren
panic rumble
violent shaking sound
```

---

## 16. Ground Ripple Sound

### Purpose

Supports the visual ripple after a correct click.

### Suggested sound

```text
soft ripple whoosh
small ground shimmer
gentle circular pulse
```

Suggested hook:

```ts
playShakerzSound("ground_ripple");
```

### Rules

Ground ripple should be subtle and friendly.

### Avoid

```text
cracking earth
rockslide
explosion wave
destruction rumble
```

---

## 17. Dust Puff Sound

### Purpose

Supports harmless cartoon dust puffs.

### Suggested sound

```text
tiny puff
soft poof
light sandy tap
```

Suggested hook:

```ts
playShakerzSound("dust_puff");
```

### Rules

Dust should sound like playful cartoon dust, not explosion smoke or debris.

### Avoid

```text
explosion cloud
fire smoke
collapse dust
danger debris
```

---

## 18. Prop Wobble Sound

### Purpose

Supports safe environmental humor.

### Suggested sounds

```text
soft wobble boing
tiny wood wiggle
gentle springy tilt
small cup bounce tap
```

Suggested hook:

```ts
playShakerzSound("prop_wobble");
```

### Prop examples

```text
tent wobbles
signpost tilts
cup bounces
table wobbles
chair tilts
plant wiggles
lantern sways
```

### Rules

Prop reactions should sound harmless and recoverable.

### Avoid

```text
breaking
shattering
burning
exploding
dangerous collapse
falling debris
```

---

## 19. Prop Slide / Roll Sound

### Purpose

Supports small safe movements like a ball rolling or map fluttering.

### Suggested sounds

```text
small rolling ball
soft slide
gentle map flutter
tiny books shift
```

Suggested hook:

```ts
playShakerzSound("prop_slide_roll");
```

### Rules

Use only for small harmless movements.

### Avoid

```text
crash
heavy impact
object breaking
destructive slide
```

---

## 20. Character Reaction Sound

### Purpose

Makes the tiny character feel alive without cruelty or harm.

### Suggested sounds

```text
friendly surprise chirp
small “huh?” tone
silly shrug tone
tiny helper “oh!” cue
soft fixing-object tap
```

Suggested hook:

```ts
playShakerzSound("character_reaction");
```

### Allowed emotional tone

```text
surprised
curious
confused
silly
improvising
recovering
continuing their day
```

### Avoid

```text
screaming
crying
panic
pain sounds
injury sounds
terror
anger at the player
distress
```

Character audio should never make the player feel like they harmed someone.

---

## 21. Pet / Helper Reaction Sound

### Purpose

Adds playful life to the miniature world.

### Suggested sounds

```text
playful dog bark
happy dog yip
tiny paws running
bird flutter
small robot helper chirp
friendly robot stabilizing beep
```

Suggested hook:

```ts
playShakerzSound("pet_helper_reaction");
```

### Rules

Pets and helpers should sound cheerful and safe.

### Avoid

```text
animal distress
pet crying
fear sounds
panic barking
pain sounds
danger sounds
```

---

## 22. Combo / Streak Sound

### Purpose

Rewards focus, accuracy, and educational mastery.

### Suggested sound

```text
light combo sparkle
gentle focus streak chime
warm tremor-chain tone
```

Suggested hook:

```ts
playShakerzSound("combo_streak");
```

### Visual copy may say

```text
Tremor Chain x3!
Great focus streak!
Scenario progress 10 / 12.
No-hint streak!
Target mastery!
```

### Rules

Combo should feel rewarding but not like currency, gambling, or public competition.

### Avoid

```text
jackpot
coin shower
slot machine
leaderboard fanfare
crowd roar
loot chest sound
```

---

## 23. Scenario Progress Sound

### Purpose

Confirms that the student is moving toward completion.

### Suggested sound

```text
soft progress tick
gentle target-count chime
small success step
```

Suggested hook:

```ts
playShakerzSound("scenario_progress");
```

### Rules

Use sparingly.

Avoid one sound for every tiny stat change if many updates happen at once.

---

## 24. Scenario Complete Sound

### Purpose

Celebrates finishing the educational scenario.

### Suggested sound

```text
safe mini celebration chime
warm tiny-world success chord
gentle sparkle completion tone
```

Suggested hook:

```ts
playShakerzSound("scenario_complete");
```

### Rules

This may be more celebratory than a correct click, but should still be calm and child-safe.

### Avoid

```text
fireworks explosion
jackpot
coin burst
gem burst
loot chest
leaderboard fanfare
crowd pressure
```

---

## 25. Hint / Guide Sound

### Purpose

Indicates private support.

### Suggested sound

```text
warm hint bell
soft guide chime
gentle glow tone
```

Suggested hook:

```ts
playShakerzSound("hint_guide");
```

### Hint examples

```text
Look for the target that matches the objective.
Try this category.
Watch for the glowing target.
```

### Rules

Hint sound should be supportive and private.

### Avoid

```text
Easy Mode sound
Weak Mode cue
penalty warning
public assist fanfare
remedial cue
```

---

## 26. Assist Toggle Sound

Assist toggle sounds should be owned by Accessibility / Assist Controls if available.

### If Shakerz needs a local fallback

Suggested sound:

```text
soft setting toggle
gentle assist chime
small supportive click
```

Suggested hook:

```ts
playShakerzSound("assist_toggle");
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

## 27. Reset Scenario Sound

### Purpose

Confirms that the current scenario was reset.

### Suggested sound

```text
soft reset tap
gentle scene refresh
quiet target clear tone
```

Suggested hook:

```ts
playShakerzSound("reset_scenario");
```

### Rules

Reset is part of practice and experimentation.

### Avoid

```text
failure reset
erasing-progress warning
alarm
destructive clear sound
```

---

## 28. Replay Scenario Sound

### Purpose

Confirms that the scenario is replaying.

### Suggested sound

```text
soft replay sweep
tiny-world rewind sparkle
gentle loopback chime
```

Suggested hook:

```ts
playShakerzSound("replay_scenario");
```

### Avoid

```text
loud rewind
glitch effect
panic reset
danger restart
```

---

## 29. Next Scenario Sound

### Purpose

Confirms transition to a new grade-appropriate scenario.

### Suggested sound

```text
soft page-turn chime
tiny-world transition sparkle
gentle new-scene cue
```

Suggested hook:

```ts
playShakerzSound("next_scenario");
```

### Rules

Should feel like moving to the next activity, not a leaderboard climb.

---

## 30. Pause / Resume Sounds

Pause and resume should be owned by Shared Game Shell if already implemented.

### If Shakerz needs local fallback

Pause sound:

```text
soft pause tap
quiet stillness tone
```

Resume sound:

```text
soft resume chime
gentle ready tone
```

Suggested hooks:

```ts
playShakerzSound("pause");
playShakerzSound("resume");
```

Avoid duplicating Shared Game Shell sounds.

---

## 31. Round Complete Sound

Round completion should be handled by XP / Round Summary System if available.

If no shared sound exists, use:

```text
warm learning-complete chime
soft tiny-world success chord
gentle scenario-complete sparkle
```

Suggested hook:

```ts
playShakerzSound("round_complete");
```

Avoid:

```text
jackpot
coin shower
loot chest
leaderboard fanfare
crowd applause pressure
```

---

## 32. Supabase Save / Sync Sounds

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

## 33. Sound Event Map

Recommended game-specific sound events:

```ts
type ShakerzSoundEvent =
  | "target_spawn"
  | "target_focus"
  | "click_input"
  | "correct_click"
  | "gentle_retry"
  | "target_timeout"
  | "safe_tremor_start"
  | "ground_ripple"
  | "dust_puff"
  | "prop_wobble"
  | "prop_slide_roll"
  | "character_reaction"
  | "pet_helper_reaction"
  | "combo_streak"
  | "scenario_progress"
  | "scenario_complete"
  | "hint_guide"
  | "assist_toggle"
  | "reset_scenario"
  | "replay_scenario"
  | "next_scenario"
  | "pause"
  | "resume"
  | "round_complete";
```

Optional future events:

```ts
type ShakerzOptionalSoundEvent =
  | "target_reveal"
  | "target_complete_ring"
  | "target_missed_fade"
  | "objective_reveal"
  | "reduced_motion_marker"
  | "touch_friendly_target"
  | "high_contrast_focus"
  | "dog_running_circles"
  | "bird_flutter"
  | "map_flutter"
  | "tent_wobble"
  | "signpost_tilt"
  | "cup_bounce"
  | "tiny_world_livens_up";
```

---

## 34. Suggested Sound Config

```ts
type ShakerzSoundConfig = {
  soundEnabled: boolean;
  ambienceEnabled: boolean;
  targetCueEnabled: boolean;
  clickCueEnabled: boolean;
  tremorCueEnabled: boolean;
  reactionCueEnabled: boolean;
  comboCueEnabled: boolean;
  retryCueEnabled: boolean;
  hintCueEnabled: boolean;

  volume: number;
  ambienceVolume: number;
  targetVolume: number;
  clickVolume: number;
  tremorVolume: number;
  reactionVolume: number;
  feedbackVolume: number;
  uiVolume: number;
};
```

Recommended default:

```ts
const shakerzSoundDefaults: ShakerzSoundConfig = {
  soundEnabled: true,
  ambienceEnabled: false,
  targetCueEnabled: true,
  clickCueEnabled: true,
  tremorCueEnabled: true,
  reactionCueEnabled: true,
  comboCueEnabled: true,
  retryCueEnabled: true,
  hintCueEnabled: true,

  volume: 0.45,
  ambienceVolume: 0.05,
  targetVolume: 0.12,
  clickVolume: 0.16,
  tremorVolume: 0.14,
  reactionVolume: 0.16,
  feedbackVolume: 0.24,
  uiVolume: 0.16
};
```

---

## 35. Suggested Sound Definitions

```ts
type ShakerzSoundDefinition = {
  id: ShakerzSoundEvent;
  description: string;
  category: "target" | "click" | "tremor" | "reaction" | "feedback" | "ui" | "ambient";
  volume: number;
  maxDurationMs: number;
  canOverlap: boolean;
  respectsMute: boolean;
};
```

Example:

```ts
const shakerzSoundDefinitions: ShakerzSoundDefinition[] = [
  {
    id: "target_spawn",
    description: "Soft target pop confirming a new click opportunity appeared.",
    category: "target",
    volume: 0.1,
    maxDurationMs: 220,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "click_input",
    description: "Small click pop confirming a click or tap was registered.",
    category: "click",
    volume: 0.12,
    maxDurationMs: 180,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "correct_click",
    description: "Warm correct-click sparkle confirming the target matched the objective.",
    category: "feedback",
    volume: 0.22,
    maxDurationMs: 420,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "safe_tremor_start",
    description: "Short playful tremor bump when a correct click triggers a harmless tiny-world reaction.",
    category: "tremor",
    volume: 0.14,
    maxDurationMs: 500,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "prop_wobble",
    description: "Soft springy wobble for harmless prop reactions.",
    category: "reaction",
    volume: 0.14,
    maxDurationMs: 600,
    canOverlap: true,
    respectsMute: true
  },
  {
    id: "character_reaction",
    description: "Friendly tiny character surprise chirp or shrug tone.",
    category: "reaction",
    volume: 0.13,
    maxDurationMs: 500,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "pet_helper_reaction",
    description: "Playful dog bark, bird flutter, or tiny helper chirp.",
    category: "reaction",
    volume: 0.13,
    maxDurationMs: 500,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "gentle_retry",
    description: "Soft retry shimmer for incorrect clicks, empty clicks, or target timeout.",
    category: "feedback",
    volume: 0.13,
    maxDurationMs: 420,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "combo_streak",
    description: "Light combo sparkle for focus streak or tremor chain progress.",
    category: "feedback",
    volume: 0.22,
    maxDurationMs: 550,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "scenario_complete",
    description: "Warm safe mini celebration chime when the scenario objective is complete.",
    category: "feedback",
    volume: 0.28,
    maxDurationMs: 750,
    canOverlap: false,
    respectsMute: true
  }
];
```

---

## 36. Overlap / Spam Prevention

Click-training games can create too many rapid sounds.

Rules:

```text
target_spawn should not play loudly for every simultaneous target
target_focus should be disabled by default or heavily rate-limited
click_input should play once per click/tap
correct_click should play once per correct target
gentle_retry should play once per incorrect click, empty click, or timeout
safe_tremor_start should play once per tremor event
ground_ripple and dust_puff should not stack loudly
prop_wobble sounds should be limited if multiple props react
character_reaction should play once per reaction event
pet_helper_reaction should not spam if dog runs in circles
combo_streak should only play on meaningful combo milestones
scenario_progress should not play on every tiny stat change
scenario_complete should not overlap with round_complete if too close
hint_guide should not spam if hint is tapped repeatedly
pause/resume should not duplicate shared shell sounds
round_complete should not duplicate shared summary sounds
```

Recommended cooldowns:

```ts
const shakerzSoundCooldowns = {
  target_spawn: 180,
  target_focus: 700,
  click_input: 80,
  correct_click: 250,
  gentle_retry: 700,
  target_timeout: 600,
  safe_tremor_start: 700,
  ground_ripple: 700,
  dust_puff: 500,
  prop_wobble: 350,
  prop_slide_roll: 500,
  character_reaction: 900,
  pet_helper_reaction: 900,
  combo_streak: 900,
  scenario_progress: 600,
  scenario_complete: 1200,
  hint_guide: 900,
  assist_toggle: 350,
  reset_scenario: 600,
  replay_scenario: 700,
  next_scenario: 700,
  pause: 300,
  resume: 300,
  round_complete: 1200
};
```

---

## 37. Accessibility Rules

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
no panic sounds
no injury sounds
no realistic disaster sounds
no destruction sounds
no fire/explosion sounds
no combat sounds
no casino sounds
no rapid repeated audio
```

For students with sound off:

```text
target spawning must still be visually clear
target hover/focus must still be visually clear
correct clicks must still be visually clear
misses must still be visually clear
safe tremor effects must still be visually clear
prop/character/pet reactions must still be visually clear
combo/streak feedback must still be visually clear
hints must still be visually clear
round completion must still show visual summary
save status must still show text
```

---

## 38. Reduced Motion and Sound

Reduced Motion primarily affects visuals, but audio should also avoid implying intense motion.

When Reduced Motion is on:

```text
avoid intense tremor sounds
avoid repeated wobble sounds
avoid long rumble loops
avoid rapid prop reaction stacks
avoid audio tied to removed visual motion
keep sounds short and clean
```

Reduced Motion should not automatically mute sound.

Sound On/Off remains controlled separately.

---

## 39. High Contrast and Sound

High Contrast does not require a different sound set.

However:

```text
all high-contrast feedback must remain visible without sound
sound may reinforce but never replace visual state
```

---

## 40. Grade-Level Audio Behavior

### K–2

Sounds may be:

```text
slightly warmer
slightly clearer
more playful but still calm
more obvious correct-click confirmation
gentler retry cue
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

## 41. Sound Behavior by Game State

### Ready / Scenario Setup

Sound is mostly:

```text
soft ambience if enabled
objective reveal sound
start scenario sound
small scene-ready chime
```

### Target Spawn State

Sound may include:

```text
target spawn
target focus
click input
correct click
gentle retry
target timeout
```

### Safe Tremor Reaction State

Sound may include:

```text
safe tremor start
ground ripple
dust puff
prop wobble
prop slide / roll
character reaction
pet/helper reaction
```

### Combo / Progress State

Sound may include:

```text
combo streak
scenario progress
scenario complete
```

### Assist State

Sound may include:

```text
assist toggle
hint guide
```

### Summary State

Sound should mostly be handled by:

```text
XP / Round Summary System
Supabase save-status UI
Shared Game Shell
```

---

## 42. Miss / Retry Sound Behavior

When the student clicks an incorrect target, empty space, inactive target, or a target times out:

```text
play gentle_retry or target_timeout
show soft purple retry shimmer
quietly update accuracy / attempts
offer next target opportunity
continue target spawning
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
```

This is a retry moment, not punishment.

---

## 43. Implementation Notes for Codex

Codex should:

```text
reuse existing shared sound/mute helper if available
avoid creating a separate sound architecture
route sound through shared settings
keep sounds short and optional
prevent target/click/reaction spam
coordinate with Shared Game Shell
avoid duplicate pause/summary/save sounds
respect Accessibility / Assist Controls
respect Reduced Motion and Sound settings separately
avoid harsh error sounds
hide raw save errors
```

Suggested helper shape:

```ts
function playShakerzSound(event: ShakerzSoundEvent): void {
  if (!soundEnabled) return;
  // Use shared sound helper if available.
}
```

Do not block click validation, target spawning, animation, or scenario progress on audio playback.

---

## 44. Testing Checklist

### Sound Toggle

* [ ] Sound toggle disables Shakerz sounds.
* [ ] Global mute disables Shakerz sounds.
* [ ] Visual feedback still works with sound off.
* [ ] No sound plays while muted.

### Target / Click

* [ ] Target spawn sound is soft.
* [ ] Target focus sound is subtle or disabled by default.
* [ ] Click input sound does not spam.
* [ ] Correct click sound is satisfying but not currency-like.
* [ ] Missed click sound is supportive, not punitive.
* [ ] Target timeout sound is neutral and gentle.

### Tremor / Reaction

* [ ] Safe tremor sound is playful, not disaster-like.
* [ ] Ground ripple sound is subtle.
* [ ] Dust puff sound is cartoon-like.
* [ ] Prop wobble sound is harmless.
* [ ] Prop slide/roll sound is not destructive.
* [ ] Character reaction sound is safe and friendly.
* [ ] Pet/helper reaction sound is cheerful and safe.
* [ ] No realistic earthquake rumble plays.
* [ ] No collapse/destruction sounds play.
* [ ] No injury/panic sounds play.

### Combo / Progress

* [ ] Combo sound is rewarding but not jackpot-like.
* [ ] Scenario progress sound is not overused.
* [ ] Scenario complete sound is positive and safe.
* [ ] Round complete does not duplicate shared summary sound.

### Assist / Accessibility

* [ ] Hint sound feels private and supportive.
* [ ] Assist toggle sound does not sound like a penalty.
* [ ] Reduced Motion avoids intense tremor audio.
* [ ] High Contrast does not depend on sound.
* [ ] Sound off mode remains fully playable.

### Shared Systems

* [ ] Shared Game Shell owns pause/resume if available.
* [ ] XP / Round Summary System owns round complete if available.
* [ ] Supabase/summary UI owns save-status sounds if available.
* [ ] Shakerz does not duplicate shared sounds.

### Guardrails

* [ ] No real earthquake rumble.
* [ ] No deep disaster rumble.
* [ ] No danger alarms.
* [ ] No sirens.
* [ ] No screams.
* [ ] No crying.
* [ ] No panic sounds.
* [ ] No injury sounds.
* [ ] No destruction sounds.
* [ ] No collapsing building sounds.
* [ ] No crashing glass.
* [ ] No fire sounds.
* [ ] No explosions.
* [ ] No combat sounds.
* [ ] No weapon sounds.
* [ ] No cash register sounds.
* [ ] No coin sounds.
* [ ] No gem sounds.
* [ ] No casino sounds.
* [ ] No jackpot sounds.
* [ ] No slot-machine sounds.
* [ ] No loot chest sounds.
* [ ] No harsh buzzer.
* [ ] No failure sting.
* [ ] No sad trombone.
* [ ] No shame-based audio.

---

## 45. Acceptance Criteria

Shakerz sound design is acceptable when:

```text
sound is optional
sound respects mute and soundEnabled
target spawning is gently supported
click input is responsive
correct clicks sound satisfying but not currency-like
misses sound recoverable and non-punitive
safe tremor sounds are playful, not disaster-like
prop reactions sound harmless
characters and pets sound safe and cheerful
combo/streak sounds reward focus without casino cues
hint sounds feel private and supportive
shared systems are not duplicated
reduced motion avoids intense motion-like audio
no disaster/destruction/harm/combat/casino/shame sounds are used
game remains fully playable without sound
```

---

## 46. Final Direction

Shakerz sound should feel like:

```text
soft click pops, friendly target chimes, gentle tiny-world tremor bumps, playful prop wobble sounds, cheerful pet reactions, light combo sparkles, supportive retry shimmers, and safe mini celebration chimes.
```

It should not feel like:

```text
a realistic earthquake disaster simulator, harm simulator, destruction game, combat game, dark humor game, casino reward loop, or punishment-based failure test.
```

Use sound to support **target recognition, click precision, reaction timing, visual tracking, safe tremor feedback, tiny-world humor, gentle retry, accessibility, and educational progress**.

```
```
