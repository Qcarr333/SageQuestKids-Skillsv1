````markdown
# Galaxy Click Command Sound Notes

**Game:** Galaxy Click Command  
**Module:** Sage Quest Kids – Skills  
**File:** `/assets/skills/galaxy-click-command/sound-notes.md`

**Related Assets:**

```text
/assets/skills/galaxy-click-command/background.png
/assets/skills/galaxy-click-command/sprite-sheet.png
/assets/skills/galaxy-click-command/ui-state-sheet.png
/assets/skills/galaxy-click-command/interaction-state-diagram.png
/assets/skills/galaxy-click-command/asset-manifest.md
/assets/skills/galaxy-click-command/animation-notes.md
````

---

## 1. Purpose

This file defines sound and audio behavior for **Galaxy Click Command**.

Galaxy Click Command is a K–5 educational **mouse-click precision, reaction timing, target acquisition, visual scanning, focus, sequencing, and educational recognition game** where students:

```text
read a grade-based educational mission objective
watch dynamic mission targets appear
click correct mission targets
select planets, stars, symbols, or answer nodes
activate safe scan effects
follow command sequences
complete navigation routes
build accuracy, streaks, navigation chains, and mission progress
receive gentle retry feedback
complete safe space-exploration missions
```

Sound should support the core loop:

```text
Scan
→ Recognize
→ Click
→ Activate
→ Navigate
→ Progress
```

Sound must be optional. All critical feedback must also be visible.

---

## 2. Sound Philosophy

Galaxy Click Command audio should feel:

```text
exploratory
futuristic
friendly
safe
organized
readable
playful but polished
premium K–5 edtech
mission-focused
space-navigation oriented
```

It should not feel:

```text
combat-based
military
weaponized
scary
high-pressure
surveillance-themed
dark tactical
punishment-based
casino-like
```

The sound identity should be:

```text
soft command clicks, friendly target chimes, gentle scan pings, safe activation tones, planet selection shimmer, star sparkle chimes, navigation path tones, combo sparkles, supportive retry shimmers, and safe mission-complete chimes.
```

---

## 3. Core Audio Rule

Every sound should clarify one of these moments:

```text
a mission target appeared
a target is focused or hovered
the student clicked or tapped
the click was correct
the click missed or timed out
a scan or safe activation was triggered
a planet or star was selected
a navigation node activated
a command sequence advanced
a navigation chain or streak increased
mission progress advanced
a hint is active
assist settings changed
the mission completed
progress saved or will sync later
```

If a sound does not support understanding, keep it subtle or omit it.

---

## 4. Sound Must Be Optional

Galaxy Click Command must respect:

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
do not play scan sounds
do not play navigation sounds
do not play combo sounds
do not play retry sounds
do not play ambience
keep all visual feedback available
```

No important information should be audio-only.

---

## 5. System Ownership Rule

### Galaxy Click Command owns

```text
mission target spawn sound
target hover / focus sound
click input sound
correct click sound
missed click sound
target timeout sound
safe scan / activation sound
planet selected sound
star selected sound
navigation node activation sound
navigation path update sound
command sequence update sound
navigation chain / streak sound
mission progress sound
gentle retry sound
hint / guide sound
reset mission sound
replay mission sound
next mission sound
optional space-command ambience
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
Do not use combat, weapon, enemy, danger, surveillance, casino, or shame audio.
```

---

## 6. Recommended Sound Palette

Use a light futuristic space-command sound palette.

Recommended sound families:

```text
soft command click
friendly target chime
gentle target hover ping
warm correct-click sparkle
safe scan ping
soft holographic shimmer
planet selection glow tone
star sparkle chime
navigation node tone
route path chime
command sequence tick
navigation chain sparkle
mission progress chime
gentle retry shimmer
warm hint bell
safe mission-complete chime
quiet space-command ambience
```

Avoid:

```text
laser shots
missile launches
explosions
impact blasts
weapon charging
enemy alarms
danger sirens
combat hits
alien attack sounds
crashing rockets
high-pressure emergency alarms
hacker glitch sounds
surveillance scanning sounds
military radar lock-on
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

Galaxy Click Command should not sound like a combat game, casino, military dashboard, surveillance system, or punishment-based clicker.

---

## 7. Volume Guidelines

All sounds should be soft and secondary to gameplay.

Recommended relative volumes:

```text
Background ambience: 3%–7%
Mission target spawn: 6%–12%
Target hover / focus: 4%–8%
Click input: 8%–14%
Correct click: 14%–22%
Missed click / retry: 8%–14%
Target timeout: 6%–10%
Safe scan / activation: 12%–20%
Planet selected: 10%–18%
Star selected: 10%–18%
Navigation node activation: 10%–18%
Navigation path update: 8%–16%
Command sequence update: 10%–18%
Navigation chain / streak: 16%–24%
Mission progress: 12%–20%
Mission complete: 20%–30%
Hint / guide: 12%–20%
Reset / replay / next mission: 8%–16%
Round complete: handled by shared XP / Round Summary System
Save status: handled by shared summary/save UI
```

Avoid sudden loud sounds.

No sound should startle the student.

---

## 8. Optional Background Ambience

### Purpose

Ambience can support the friendly space-command setting.

### Suggested ambience

```text
very soft command deck hum
quiet space observation tone
gentle star-map shimmer
subtle soft synth pad
calm exploration ambience
```

### Rules

Background ambience should:

```text
be optional
respect soundEnabled
loop smoothly if used
stay very quiet
not compete with feedback sounds
not imply danger, emergency, battle, weapons, alien attacks, or destruction
```

### MVP Recommendation

Ambience can be omitted for MVP.

If used, keep it extremely subtle.

---

## 9. Mission Target Spawn Sound

### Purpose

Confirms that a new click opportunity appeared.

### Suggested sound

```text
soft mission ping
small target appear chime
gentle star-map pop
```

Suggested hook:

```ts
playGalaxyClickCommandSound("mission_target_spawn");
```

### Rules

Target spawn should sound light and clear.

Use sparingly if multiple targets appear at once.

### Avoid

```text
alarm ping
danger alert
weapon lock-on
enemy target acquired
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
quiet mission target glow cue
```

Suggested hook:

```ts
playGalaxyClickCommandSound("target_focus");
```

### Rules

This sound should be disabled or heavily rate-limited by default to avoid spam.

### Avoid

```text
combat lock-on
radar target lock
warning tone
danger ping
weapon aim tone
```

---

## 11. Click Input Sound

### Purpose

Confirms that a click or tap was registered.

### Suggested sound

```text
soft command click
gentle tap
small console press sound
```

Suggested hook:

```ts
playGalaxyClickCommandSound("click_input");
```

### Rules

Click input should be subtle.

The stronger sound should be reserved for correct click confirmation.

### Avoid

```text
weapon click
trigger pull
punch impact
cash register tap
harsh button clack
```

---

## 12. Correct Click Sound

### Purpose

Confirms correct educational recognition and mission target selection.

### Suggested sound

```text
warm correct-click sparkle
friendly success chime
soft gold command tone
```

Suggested hook:

```ts
playGalaxyClickCommandSound("correct_click");
```

### Visual copy may say

```text
Target confirmed!
Mission target selected!
Scan complete!
Great focus!
Keep the chain going!
```

### Rules

Correct click should feel satisfying but not like currency, gambling, combat, or public ranking.

### Avoid

```text
coin pickup
gem sparkle
jackpot
slot-machine win
loot reward sound
leaderboard fanfare
laser fire
enemy hit
explosion
```

---

## 13. Missed Click / Gentle Retry Sound

### Purpose

Supports retry after incorrect target, empty click, inactive target, wrong sequence, or timeout.

### Suggested sound

```text
soft purple retry shimmer
gentle missed-target fade
quiet “try again” tone
```

Suggested hook:

```ts
playGalaxyClickCommandSound("gentle_retry");
```

### Visual copy may say

```text
Try the next mission target.
Almost — scan for the matching target.
New signal — keep going!
Look for the target that matches the mission.
```

### Rules

This should sound supportive, not punitive.

### Avoid

```text
wrong-answer buzzer
failure sting
sad trombone
Mission Failed sound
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
playGalaxyClickCommandSound("target_timeout");
```

### Rules

Timeout should not feel like failure.

### Avoid

```text
buzzer
alarm
timer panic
mission failed tone
red warning sound
```

---

## 15. Safe Scan / Activation Sound

### Purpose

Connects correct clicks to safe mission activation.

### Suggested sound

```text
gentle scan ping
soft activation tone
friendly command ripple
```

Suggested hook:

```ts
playGalaxyClickCommandSound("safe_scan_activation");
```

### Rules

This should sound like exploration and discovery, not combat scanning or surveillance.

Keep it short and light.

### Avoid

```text
weapon charge
laser beam
missile launch
explosion
military radar lock-on
surveillance sweep
danger alert
enemy scan
```

---

## 16. Planet Selected Sound

### Purpose

Confirms that a planet marker was selected or scanned.

### Suggested sound

```text
planet selection shimmer
soft orbit chime
gentle discovery tone
```

Suggested hook:

```ts
playGalaxyClickCommandSound("planet_selected");
```

### Rules

Planet selection should feel like discovery.

### Avoid

```text
planet impact
planet damage
explosion
black hole danger tone
enemy planet lock-on
```

---

## 17. Star Selected Sound

### Purpose

Confirms that a star or constellation node was selected.

### Suggested sound

```text
small star sparkle
soft twinkle chime
friendly constellation ping
```

Suggested hook:

```ts
playGalaxyClickCommandSound("star_selected");
```

### Rules

Star selection should be crisp and positive.

### Avoid

```text
gem reward sound
coin sparkle
weapon ping
danger lock-on
```

---

## 18. Navigation Node Activation Sound

### Purpose

Confirms that a navigation node or command step activated.

### Suggested sound

```text
soft navigation node tone
friendly route ping
small path-activation chime
```

Suggested hook:

```ts
playGalaxyClickCommandSound("navigation_node_activate");
```

### Rules

Navigation nodes should sound like exploration path progress.

### Avoid

```text
missile trajectory sound
attack path tone
enemy tracking beep
military target line sound
```

---

## 19. Navigation Path Update Sound

### Purpose

Supports safe route progress and path-following.

### Suggested sound

```text
gentle route sweep
soft dotted-path chime
safe path shimmer
```

Suggested hook:

```ts
playGalaxyClickCommandSound("navigation_path_update");
```

### Rules

Path sounds should be calm and guided.

### Avoid

```text
missile whoosh
weapon trail
attack route cue
combat objective tone
```

---

## 20. Command Sequence Update Sound

### Purpose

Supports ordered command steps.

### Suggested sound

```text
sequence slot tick
soft command token snap
friendly order-confirm tone
```

Suggested hook:

```ts
playGalaxyClickCommandSound("command_sequence_update");
```

### Rules

Use once per completed command step.

Wrong order should route to gentle retry, not failure.

### Avoid

```text
error alarm
mission failed buzz
red alert tone
weapon system denial
```

---

## 21. Navigation Chain / Streak Sound

### Purpose

Rewards focus, accuracy, and sequencing.

### Suggested sound

```text
light navigation-chain sparkle
gentle focus streak chime
warm route-progress tone
```

Suggested hook:

```ts
playGalaxyClickCommandSound("navigation_chain");
```

### Visual copy may say

```text
Navigation Chain x3!
Great scan streak!
Mission progress 6 / 10.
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

## 22. Mission Progress Sound

### Purpose

Confirms that the student is moving toward completion.

### Suggested sound

```text
soft progress tick
gentle mission-step chime
small route-complete step
```

Suggested hook:

```ts
playGalaxyClickCommandSound("mission_progress");
```

### Rules

Use sparingly.

Avoid one sound for every tiny stat change if many updates happen at once.

---

## 23. Mission Complete Sound

### Purpose

Celebrates finishing the educational mission.

### Suggested sound

```text
safe mission-complete chime
warm exploration success chord
gentle star-map completion tone
```

Suggested hook:

```ts
playGalaxyClickCommandSound("mission_complete");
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
enemy defeat sound
victory over enemy sound
```

---

## 24. Hint / Guide Sound

### Purpose

Indicates private support.

### Suggested sound

```text
warm hint bell
soft guide chime
gentle route glow tone
```

Suggested hook:

```ts
playGalaxyClickCommandSound("hint_guide");
```

### Hint examples

```text
Look for the target that matches the mission.
Try this category.
Watch for the glowing target.
Follow the highlighted route.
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

## 25. Assist Toggle Sound

Assist toggle sounds should be owned by Accessibility / Assist Controls if available.

### If Galaxy Click Command needs a local fallback

Suggested sound:

```text
soft setting toggle
gentle assist chime
small supportive click
```

Suggested hook:

```ts
playGalaxyClickCommandSound("assist_toggle");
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

## 26. Reset Mission Sound

### Purpose

Confirms that the current mission was reset.

### Suggested sound

```text
soft reset tap
gentle command refresh
quiet target clear tone
```

Suggested hook:

```ts
playGalaxyClickCommandSound("reset_mission");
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

## 27. Replay Mission Sound

### Purpose

Confirms that the mission is replaying.

### Suggested sound

```text
soft replay sweep
star-map rewind shimmer
gentle loopback chime
```

Suggested hook:

```ts
playGalaxyClickCommandSound("replay_mission");
```

### Avoid

```text
loud rewind
glitch effect
panic reset
danger restart
```

---

## 28. Next Mission Sound

### Purpose

Confirms transition to a new grade-appropriate mission.

### Suggested sound

```text
soft star-map transition
new-route chime
gentle next-mission cue
```

Suggested hook:

```ts
playGalaxyClickCommandSound("next_mission");
```

### Rules

Should feel like moving to the next exploration activity, not a leaderboard climb.

---

## 29. Pause / Resume Sounds

Pause and resume should be owned by Shared Game Shell if already implemented.

### If Galaxy Click Command needs local fallback

Pause sound:

```text
soft pause tap
quiet stillness tone
```

Resume sound:

```text
soft resume chime
gentle command-ready tone
```

Suggested hooks:

```ts
playGalaxyClickCommandSound("pause");
playGalaxyClickCommandSound("resume");
```

Avoid duplicating Shared Game Shell sounds.

---

## 30. Round Complete Sound

Round completion should be handled by XP / Round Summary System if available.

If no shared sound exists, use:

```text
warm learning-complete chime
soft mission success chord
gentle star-map sparkle
```

Suggested hook:

```ts
playGalaxyClickCommandSound("round_complete");
```

Avoid:

```text
jackpot
coin shower
loot chest
leaderboard fanfare
crowd applause pressure
enemy victory sound
```

---

## 31. Supabase Save / Sync Sounds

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

## 32. Sound Event Map

Recommended game-specific sound events:

```ts
type GalaxyClickCommandSoundEvent =
  | "mission_target_spawn"
  | "target_focus"
  | "click_input"
  | "correct_click"
  | "gentle_retry"
  | "target_timeout"
  | "safe_scan_activation"
  | "planet_selected"
  | "star_selected"
  | "navigation_node_activate"
  | "navigation_path_update"
  | "command_sequence_update"
  | "navigation_chain"
  | "mission_progress"
  | "mission_complete"
  | "hint_guide"
  | "assist_toggle"
  | "reset_mission"
  | "replay_mission"
  | "next_mission"
  | "pause"
  | "resume"
  | "round_complete";
```

Optional future events:

```ts
type GalaxyClickCommandOptionalSoundEvent =
  | "objective_reveal"
  | "target_reveal"
  | "target_complete_ring"
  | "target_missed_fade"
  | "scan_ring_expand"
  | "reduced_motion_scan_marker"
  | "planet_glow"
  | "star_twinkle"
  | "route_node_complete"
  | "sequence_slot_complete"
  | "path_guidance"
  | "high_contrast_focus"
  | "touch_friendly_target"
  | "mission_complete_glow";
```

---

## 33. Suggested Sound Config

```ts
type GalaxyClickCommandSoundConfig = {
  soundEnabled: boolean;
  ambienceEnabled: boolean;
  targetCueEnabled: boolean;
  clickCueEnabled: boolean;
  scanCueEnabled: boolean;
  navigationCueEnabled: boolean;
  comboCueEnabled: boolean;
  retryCueEnabled: boolean;
  hintCueEnabled: boolean;

  volume: number;
  ambienceVolume: number;
  targetVolume: number;
  clickVolume: number;
  scanVolume: number;
  navigationVolume: number;
  feedbackVolume: number;
  uiVolume: number;
};
```

Recommended default:

```ts
const galaxyClickCommandSoundDefaults: GalaxyClickCommandSoundConfig = {
  soundEnabled: true,
  ambienceEnabled: false,
  targetCueEnabled: true,
  clickCueEnabled: true,
  scanCueEnabled: true,
  navigationCueEnabled: true,
  comboCueEnabled: true,
  retryCueEnabled: true,
  hintCueEnabled: true,

  volume: 0.45,
  ambienceVolume: 0.05,
  targetVolume: 0.12,
  clickVolume: 0.16,
  scanVolume: 0.16,
  navigationVolume: 0.16,
  feedbackVolume: 0.24,
  uiVolume: 0.16
};
```

---

## 34. Suggested Sound Definitions

```ts
type GalaxyClickCommandSoundDefinition = {
  id: GalaxyClickCommandSoundEvent;
  description: string;
  category:
    | "target"
    | "click"
    | "scan"
    | "navigation"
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
const galaxyClickCommandSoundDefinitions: GalaxyClickCommandSoundDefinition[] = [
  {
    id: "mission_target_spawn",
    description: "Soft mission ping confirming a new click opportunity appeared.",
    category: "target",
    volume: 0.1,
    maxDurationMs: 220,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "click_input",
    description: "Small command click confirming a click or tap was registered.",
    category: "click",
    volume: 0.12,
    maxDurationMs: 180,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "correct_click",
    description: "Warm correct-click sparkle confirming the target matched the mission objective.",
    category: "feedback",
    volume: 0.22,
    maxDurationMs: 420,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "safe_scan_activation",
    description: "Short friendly scan ping when a correct click activates a safe mission system.",
    category: "scan",
    volume: 0.16,
    maxDurationMs: 500,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "planet_selected",
    description: "Soft orbit chime confirming a planet was selected or scanned.",
    category: "scan",
    volume: 0.16,
    maxDurationMs: 500,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "star_selected",
    description: "Small star twinkle confirming a star or constellation node was selected.",
    category: "scan",
    volume: 0.15,
    maxDurationMs: 420,
    canOverlap: true,
    respectsMute: true
  },
  {
    id: "navigation_node_activate",
    description: "Friendly route ping confirming a navigation node was activated.",
    category: "navigation",
    volume: 0.15,
    maxDurationMs: 420,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "command_sequence_update",
    description: "Soft command token tick confirming a sequence step advanced.",
    category: "navigation",
    volume: 0.14,
    maxDurationMs: 360,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "gentle_retry",
    description: "Soft retry shimmer for incorrect clicks, empty clicks, wrong sequence order, or target timeout.",
    category: "feedback",
    volume: 0.13,
    maxDurationMs: 420,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "navigation_chain",
    description: "Light chain sparkle for focus streak or navigation chain progress.",
    category: "feedback",
    volume: 0.22,
    maxDurationMs: 550,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "mission_complete",
    description: "Warm safe mission-complete chime when the educational mission objective is complete.",
    category: "feedback",
    volume: 0.28,
    maxDurationMs: 750,
    canOverlap: false,
    respectsMute: true
  }
];
```

---

## 35. Overlap / Spam Prevention

Click-training games can create too many rapid sounds.

Rules:

```text
mission_target_spawn should not play loudly for every simultaneous target
target_focus should be disabled by default or heavily rate-limited
click_input should play once per click/tap
correct_click should play once per correct target
gentle_retry should play once per incorrect click, empty click, wrong sequence, or timeout
safe_scan_activation should play once per scan/activation event
planet_selected and star_selected should not stack loudly
navigation_node_activate should play once per node activation
navigation_path_update should be limited to meaningful path updates
command_sequence_update should play once per accepted command step
navigation_chain should only play on meaningful chain milestones
mission_progress should not play on every tiny stat change
mission_complete should not overlap with round_complete if too close
hint_guide should not spam if hint is tapped repeatedly
pause/resume should not duplicate shared shell sounds
round_complete should not duplicate shared summary sounds
```

Recommended cooldowns:

```ts
const galaxyClickCommandSoundCooldowns = {
  mission_target_spawn: 180,
  target_focus: 700,
  click_input: 80,
  correct_click: 250,
  gentle_retry: 700,
  target_timeout: 600,
  safe_scan_activation: 700,
  planet_selected: 700,
  star_selected: 450,
  navigation_node_activate: 500,
  navigation_path_update: 700,
  command_sequence_update: 450,
  navigation_chain: 900,
  mission_progress: 600,
  mission_complete: 1200,
  hint_guide: 900,
  assist_toggle: 350,
  reset_mission: 600,
  replay_mission: 700,
  next_mission: 700,
  pause: 300,
  resume: 300,
  round_complete: 1200
};
```

---

## 36. Accessibility Rules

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
no weapon sounds
no alien attack sounds
no surveillance sounds
no military lock-on sounds
no casino sounds
no rapid repeated audio
```

For students with sound off:

```text
mission target spawning must still be visually clear
target hover/focus must still be visually clear
correct clicks must still be visually clear
misses must still be visually clear
scan effects must still be visually clear
planet/star selection must still be visually clear
navigation sequence progress must still be visually clear
combo/streak feedback must still be visually clear
hints must still be visually clear
round completion must still show visual summary
save status must still show text
```

---

## 37. Reduced Motion and Sound

Reduced Motion primarily affects visuals, but audio should also avoid implying intense movement.

When Reduced Motion is on:

```text
avoid intense scan sweep sounds
avoid long looping shimmer
avoid rapid navigation sweeps
avoid audio tied to removed visual motion
avoid repeated star sparkle stacks
keep sounds short and clean
```

Reduced Motion should not automatically mute sound.

Sound On/Off remains controlled separately.

---

## 38. High Contrast and Sound

High Contrast does not require a different sound set.

However:

```text
all high-contrast feedback must remain visible without sound
sound may reinforce but never replace visual state
```

---

## 39. Grade-Level Audio Behavior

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

## 40. Sound Behavior by Game State

### Ready / Mission Setup

Sound is mostly:

```text
soft ambience if enabled
objective reveal sound
start mission sound
small mission-ready chime
```

### Target Spawn State

Sound may include:

```text
mission target spawn
target focus
click input
correct click
gentle retry
target timeout
```

### Scan / Planet Selection State

Sound may include:

```text
safe scan activation
planet selected
star selected
scan ring expand
target reveal
```

### Navigation Sequence State

Sound may include:

```text
navigation node activate
navigation path update
command sequence update
navigation chain
mission progress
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

## 41. Miss / Retry Sound Behavior

When the student clicks an incorrect target, empty space, inactive target, wrong sequence order, or a target times out:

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
Mission Failed sound
Game Over sound
sad trombone
```

This is a retry moment, not punishment.

---

## 42. Implementation Notes for Codex

Codex should:

```text
reuse existing shared sound/mute helper if available
avoid creating a separate sound architecture
route sound through shared settings
keep sounds short and optional
prevent target/click/scan/navigation spam
coordinate with Shared Game Shell
avoid duplicate pause/summary/save sounds
respect Accessibility / Assist Controls
respect Reduced Motion and Sound settings separately
avoid harsh error sounds
hide raw save errors
```

Suggested helper shape:

```ts
function playGalaxyClickCommandSound(event: GalaxyClickCommandSoundEvent): void {
  if (!soundEnabled) return;
  // Use shared sound helper if available.
}
```

Do not block click validation, target spawning, scan activation, navigation sequence progress, or mission progress on audio playback.

---

## 43. Testing Checklist

### Sound Toggle

* [ ] Sound toggle disables Galaxy Click Command sounds.
* [ ] Global mute disables Galaxy Click Command sounds.
* [ ] Visual feedback still works with sound off.
* [ ] No sound plays while muted.

### Target / Click

* [ ] Mission target spawn sound is soft.
* [ ] Target focus sound is subtle or disabled by default.
* [ ] Click input sound does not spam.
* [ ] Correct click sound is satisfying but not currency-like.
* [ ] Missed click sound is supportive, not punitive.
* [ ] Wrong sequence sound routes to gentle retry.
* [ ] Target timeout sound is neutral and gentle.

### Scan / Activation

* [ ] Safe scan sound is exploratory, not combat-like.
* [ ] Planet selected sound is soft and friendly.
* [ ] Star selected sound is light and not gem-like.
* [ ] Scan sounds do not feel like surveillance.
* [ ] No weapon charge sound plays.
* [ ] No laser or missile sound plays.
* [ ] No explosion sound plays.
* [ ] No enemy target sound plays.

### Navigation / Sequence

* [ ] Navigation node sound confirms route progress.
* [ ] Navigation path sound feels exploratory.
* [ ] Command sequence sound confirms order progression.
* [ ] Wrong sequence uses gentle retry.
* [ ] Navigation chain sound rewards focus without casino cues.

### Combo / Progress

* [ ] Navigation chain sound is rewarding but not jackpot-like.
* [ ] Mission progress sound is not overused.
* [ ] Mission complete sound is positive and safe.
* [ ] Round complete does not duplicate shared summary sound.

### Assist / Accessibility

* [ ] Hint sound feels private and supportive.
* [ ] Assist toggle sound does not sound like a penalty.
* [ ] Reduced Motion avoids intense scan sweep audio.
* [ ] High Contrast does not depend on sound.
* [ ] Sound off mode remains fully playable.

### Shared Systems

* [ ] Shared Game Shell owns pause/resume if available.
* [ ] XP / Round Summary System owns round complete if available.
* [ ] Supabase/summary UI owns save-status sounds if available.
* [ ] Galaxy Click Command does not duplicate shared sounds.

### Guardrails

* [ ] No laser shots.
* [ ] No missile launches.
* [ ] No explosions.
* [ ] No impact blasts.
* [ ] No weapon charging.
* [ ] No enemy alarms.
* [ ] No danger sirens.
* [ ] No combat hits.
* [ ] No alien attack sounds.
* [ ] No crashing rockets.
* [ ] No emergency alarms.
* [ ] No hacker glitch sounds.
* [ ] No surveillance scanning sounds.
* [ ] No military radar lock-on.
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

## 44. Acceptance Criteria

Galaxy Click Command sound design is acceptable when:

```text
sound is optional
sound respects mute and soundEnabled
mission target spawning is gently supported
click input is responsive
correct clicks sound satisfying but not currency-like
misses sound recoverable and non-punitive
safe scan sounds are exploratory, not combat-like
planet/star selection sounds feel friendly
navigation sequence sounds support ordered play
navigation-chain sounds reward focus without casino cues
hint sounds feel private and supportive
shared systems are not duplicated
reduced motion avoids intense scan/sweep audio
no combat/weapon/enemy/danger/surveillance/casino/shame sounds are used
game remains fully playable without sound
```

---

## 45. Final Direction

Galaxy Click Command sound should feel like:

```text
soft command clicks, friendly target chimes, gentle scan pings, safe activation tones, planet selection shimmer, star sparkle chimes, navigation path tones, combo sparkles, supportive retry shimmers, and safe mission-complete chimes.
```

It should not feel like:

```text
a space combat game, missile defense game, alien attack game, weapon targeting simulator, surveillance scanning tool, dark tactical war room, casino reward loop, or punishment-based failure test.
```

Use sound to support **target recognition, click precision, reaction timing, visual scanning, safe mission activation, navigation sequencing, gentle retry, accessibility, and educational progress**.

```
```
