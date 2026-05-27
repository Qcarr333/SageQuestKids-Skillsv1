````markdown id="1cm55g"
# Galaxy Click Command Asset Manifest

**Game:** Galaxy Click Command  
**Module:** Sage Quest Kids – Skills  
**Asset Folder:** `/assets/skills/galaxy-click-command/`  
**Purpose:** Define the Galaxy Click Command visual/reference assets used to guide Codex planning, implementation, gameplay refinement, UI behavior, interaction logic, animation, sound, accessibility, and guardrails.

---

## 1. Game Direction

Galaxy Click Command is a **K–5 educational mouse-click precision, reaction timing, target acquisition, visual scanning, focus, sequencing, and educational recognition game**.

Students interact with a friendly galaxy command deck by:

- reading a grade-based educational mission objective
- watching dynamic educational mission targets appear
- clicking correct mission targets
- selecting planets, stars, symbols, or answer nodes
- activating safe scan effects
- following command sequences
- completing navigation routes
- building click accuracy, reaction speed, streaks, navigation chains, and mission progress
- receiving gentle retry feedback when they miss
- completing safe space-exploration missions
- earning XP through educational progress

Galaxy Click Command should feel like:

```text
a friendly galaxy navigation click-training game
a safe space-exploration command deck
a mission-based target recognition activity
a visual-scanning and command-sequencing game
a bright K–5 edtech space-navigation experience
````

Galaxy Click Command should **not** feel like:

```text id="2yblgn"
a space combat game
a missile defense game
an alien attack game
a laser shooting game
a military targeting simulator
a surveillance scanning tool
a dark tactical war room
a high-pressure emergency system
a punishment-based failure test
```

Core methodology:

```text id="sfqcvv"
Load mission
→ Show grade-based educational mission objective
→ Spawn dynamic mission targets
→ Student clicks target
→ Validate click and sequence order if needed
→ Trigger safe scan / activation effect if correct
→ Update navigation chain / accuracy / mission progress
→ Gentle retry if missed
→ Complete mission
→ Show shared summary
→ Save progress fail-soft
```

Gameplay identity:

```text id="lyd6sm"
scan
→ recognize
→ click
→ activate
→ navigate
→ progress
```

Not:

```text id="6b6c9h"
target enemy
→ fire
→ attack
→ destroy
→ win
```

---

## 2. Active Folder Structure

Expected Galaxy Click Command asset folder:

```text id="8e9dqk"
/assets/skills/galaxy-click-command/
  background.png
  sprite-sheet.png
  ui-state-sheet.png
  interaction-state-diagram.png
  asset-manifest.md
  animation-notes.md
  sound-notes.md
  /reference/
```

Recommended optional future files:

```text id="2gghga"
/assets/skills/galaxy-click-command/reference/README.md
/assets/skills/galaxy-click-command/reference/background-draft.png
/assets/skills/galaxy-click-command/reference/sprite-sheet-draft.png
/assets/skills/galaxy-click-command/reference/ui-state-sheet-draft.png
/assets/skills/galaxy-click-command/reference/interaction-state-diagram-draft.png
/assets/skills/galaxy-click-command/reference/mission-target-reference.png
/assets/skills/galaxy-click-command/reference/planet-star-reference.png
/assets/skills/galaxy-click-command/reference/navigation-node-reference.png
/assets/skills/galaxy-click-command/reference/scan-effect-reference.png
/assets/skills/galaxy-click-command/reference/command-sequence-reference.png
/assets/skills/galaxy-click-command/reference/assist-controls-reference.png
/assets/skills/galaxy-click-command/reference/reduced-motion-reference.png
```

---

## 3. Active Asset Inventory

| Asset                           | Status      | Purpose                                                                                                                                                                                               |
| ------------------------------- | ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `background.png`                | Required    | Friendly space command deck / observation bridge background                                                                                                                                           |
| `sprite-sheet.png`              | Required    | Transparent gameplay assets for mission targets, planet/star markers, navigation nodes, scan effects, command sequence assets, educational category icons, feedback/progress assets, and assist icons |
| `ui-state-sheet.png`            | Required    | Visual reference for Galaxy Click Command screen states                                                                                                                                               |
| `interaction-state-diagram.png` | Required    | State-machine / implementation flow for mission setup, target spawning, click validation, scan activation, navigation sequencing, retry, assist, summary, and save behavior                           |
| `asset-manifest.md`             | Required    | Source-of-truth asset usage, rules, and constraints                                                                                                                                                   |
| `animation-notes.md`            | Required    | Defines mission target spawn, click feedback, scan effects, navigation path, reduced-motion, and assist animation behavior                                                                            |
| `sound-notes.md`                | Required    | Defines safe galaxy command audio hooks and mute behavior                                                                                                                                             |
| `/reference/README.md`          | Recommended | Explains drafts, alternate designs, and supporting references                                                                                                                                         |

---

## 4. Source-of-Truth Priority

Codex should prioritize:

```text id="7c30j2"
1. existing codebase structure
2. existing Shared Game Shell behavior
3. existing Accessibility / Assist Controls behavior
4. existing XP / Round Summary System behavior
5. existing Supabase Progress Layer behavior
6. initial build prompt / markdown spec
7. Galaxy Click Command asset manifest
8. interaction-state diagram
9. UI state sheet
10. sprite sheet
11. background image
12. animation notes
13. sound notes
14. reference folder
```

If there is conflict between assets and written specs, prioritize the written specs, especially:

```text id="j5m1f5"
friendly galaxy navigation click training
dynamic educational mission targets
safe scan and activation effects
planet/star selection
navigation sequence validation
exploration paths, not attack paths
gentle retry
reduced motion support
no combat / weapon / military / surveillance framing
```

---

## 5. `background.png`

### File Path

```text id="r22p2g"
/assets/skills/galaxy-click-command/background.png
```

### Purpose

The background establishes the Galaxy Click Command world, mood, color palette, and readability zones.

### Visual Direction

Galaxy Click Command should feel like:

```text id="s55hpk"
a bright friendly space command deck
a safe galaxy observation bridge
a readable click-training playfield
a mission-control style learning environment
a premium K–5 edtech space-navigation game
```

### Required Background Qualities

The background should support:

```text id="gm75p1"
dynamic educational mission targets
dynamic planet/star markers
dynamic navigation nodes
target labels rendered by code
scan rings and safe activation effects
navigation path overlays
mission objective panels
command sequence overlays
combo / navigation chain indicators
assist prompts
progress overlays
```

The background may include:

```text id="9zg06r"
rounded observation window
soft galaxy view
friendly distant planets
constellation dots
navigation arcs
rounded command consoles
safe control pads
holographic star-map accents
soft glowing target-ring accents
calm dashboard shapes with no readable labels
open central command area
```

### Background Should Avoid

```text id="klfrfl"
baked-in UI
title text
readable labels
readable words
fixed click targets
fixed educational answers
full gameplay panel
characters blocking the main gameplay area
combat UI
weapons
enemies
laser weapons
missiles
explosions
space battle
enemy ships
alien attacks
crashing rockets
danger signs
harsh red warning visuals
scary black holes
destructive planets
military targeting reticles
surveillance visuals
hacker screens
dark tactical war room
coins
gems
cash
store/shop imagery
leaderboards
chat
```

### Gameplay Zones

Recommended layout zones:

```text id="c1t2x3"
Top 15–20%:
Shared Game Shell top bar placement

Middle 60%:
main galaxy command play area for mission targets, planet/star markers, navigation nodes, scan rings, educational labels, command sequences, combo feedback, and mission progress

Bottom 20–25%:
objective panel, command queue, assist prompts, progress strip, mission status, or gentle retry copy
```

---

## 6. `sprite-sheet.png`

### File Path

```text id="72dq73"
/assets/skills/galaxy-click-command/sprite-sheet.png
```

### Purpose

The sprite sheet provides isolated reusable Galaxy Click Command gameplay assets on a transparent background.

It should support:

```text id="6d2v4l"
mission click targets
planet / star selection markers
navigation nodes and paths
scan / activation effects
command sequence assets
educational category icons
friendly space command objects
feedback / progress assets
assist / accessibility icons
game-specific progress icons
```

### Required Asset Groups

#### 6.1 Mission Click Target Assets

Include:

```text id="7da5qp"
default mission target
active mission target
hover mission target
correct mission target
missed mission target
retry mission target
combo mission target
large beginner target
small advanced target
high-contrast target
```

Rules:

```text id="fge5o9"
Targets should look like friendly rounded space-command targets, navigation pips, soft glowing rings, or star-map selection nodes.
Warm gold = click opportunity.
Cyan = hover / focus / active.
Lime = correct / success.
Soft purple = retry.
Do not use military crosshairs, weapon targeting reticles, danger lock-on visuals, or harsh red warning targets.
```

#### 6.2 Planet / Star Selection Assets

Include:

```text id="k5nadp"
friendly planet marker
ringed planet marker
tiny moon marker
star marker
constellation node
comet marker
nebula marker
galaxy marker
orbit path marker
destination planet marker
selected planet marker
completed planet marker
```

Rules:

```text id="tbhx20"
Planet and star assets should be symbolic, readable, friendly, and suitable for dynamic target selection.
They should feel exploratory, not like enemy targets.
```

#### 6.3 Navigation Node / Path Assets

Include:

```text id="r2qfci"
navigation node
active navigation node
completed navigation node
locked navigation node
generic sequence node
orbit path segment
curved navigation path
dotted navigation path
safe route highlight
route complete glow
```

Rules:

```text id="607jji"
Navigation assets should support path-following, sequencing, and safe navigation missions.
Navigation routes are exploration paths, not attack paths.
Do not show military route targeting or attack-path visuals.
```

#### 6.4 Scan / Activation Effect Assets

Include:

```text id="71sbvd"
scan ring
expanding scan pulse
target reveal glow
safe activation burst
soft command ripple
navigation ping
holographic shimmer
planet selected glow
star selected sparkle
mission complete wave
reduced-motion static scan marker
```

Rules:

```text id="8x5c40"
Scan effects should feel like friendly system activation, exploration, and discovery.
Scan effects are not surveillance, combat scanning, or weapon lock-on.
Do not show laser beams, missile trails, explosions, impact blasts, or danger pulses.
```

#### 6.5 Command Sequence Assets

Include:

```text id="x2d07k"
command card blank
command token blank
sequence slot
active sequence slot
completed sequence slot
retry sequence slot
mission queue chip
navigation step marker
scan command icon
select command icon
match command icon
follow path command icon
```

Rules:

```text id="10f0sc"
Command sequence assets should support educational command prompts without baked-in readable answers.
Actual text and educational labels should be rendered dynamically by code.
```

#### 6.6 Educational Category Target Icons

Include symbolic icon containers for:

```text id="4lhr7j"
letter target icon
number target icon
word target icon
shape target icon
color target icon
math target icon
fraction target icon
science term target icon
space vocabulary target icon
coding sequence target icon
pattern target icon
claim-evidence-reasoning target icon
```

Rules:

```text id="r1j6vg"
These should be symbolic icon containers only.
Do not bake readable text labels into the sprite.
Actual educational text should be rendered dynamically by code.
```

#### 6.7 Friendly Space Command Object Assets

Include:

```text id="1ndcwk"
holographic globe
mini star map
mission beacon
navigation compass
friendly satellite
tiny rover
space probe
telescope marker
scan dish
safe command button
soft dashboard light
safe system status glow orb
```

Rules:

```text id="3t0f5i"
These should feel like exploration tools and friendly command objects.
Do not make them look like weapons, loot, currency, or collectible gems.
Glow orbs should read as system status lights, not collectible gem rewards.
```

#### 6.8 Feedback / Progress Assets

Include:

```text id="o61aaq"
correct click sparkle
mission target complete ring
safe success pulse
soft retry shimmer
missed target fade
hint glow
target reveal glow
combo pulse
focus streak icon
navigation streak icon
mission progress sparkle
best streak star
mission complete badge
```

Rules:

```text id="3m9hxi"
Feedback should reward learning, focus, and accuracy without feeling like money, gambling, or public ranking.
```

Avoid:

```text id="3b6hl0"
coins
gems
cash
jackpot effects
loot chest rewards
leaderboard trophies
```

#### 6.9 Assist / Accessibility Helper Assets

Include:

```text id="dr6qa5"
larger targets icon
slower targets icon
simplified mission icon
reduced motion icon
target highlight icon
fewer targets icon
high contrast icon
sound icon
visual support icon
touch-friendly targets icon
practice without timer icon
path guidance icon
```

Rules:

```text id="hz62qu"
Assist should feel like mission support, not Easy Mode.
Assist icons should not imply weakness, shame, penalty, or remediation.
```

#### 6.10 Progress / Game-Specific Icons

Include:

```text id="7g6d7n"
click accuracy icon
reaction speed icon
visual scanning icon
target acquisition icon
mission complete icon
planets selected icon
stars scanned icon
navigation path icon
sequence complete icon
focus icon
best streak icon
play again icon
return icon
```

Rules:

```text id="lpqp2n"
Progress icons should communicate growth and mastery without looking competitive, monetized, or public-ranking based.
```

### Sprite Sheet Constraints

```text id="dhqaed"
transparent background
square 1:1
no labels
no title text
no logos
no full UI panels
no shell top bar
no keyboard panel
no assist panel
no round summary panel
no baked-in readable words
no fixed educational answers
no fixed gameplay scene
no coins
no gems
no cash icons
no wallet
no store
no shop
no loot chest
no treasure pile
no public leaderboard
no ranking
no chat
no combat items
no weapons
no enemies
no laser weapons
no missiles
no explosions
no space battle
no enemy ships
no alien attacks
no crashing rockets
no danger signs
no harsh red failure visuals
no scary black holes
no destructive planets
no military targeting reticles
no surveillance visuals
no hacker screens
no dark tactical war room
```

---

## 7. `ui-state-sheet.png`

### File Path

```text id="o94f2m"
/assets/skills/galaxy-click-command/ui-state-sheet.png
```

### Purpose

The UI state sheet shows the key Galaxy Click Command screen states for Codex planning and implementation.

It should reflect:

```text id="gqjjkm"
educational mission targets
planet and star selection
navigation nodes
scan rings and safe activation effects
command sequence prompts
correct click feedback
missed target / gentle retry feedback
navigation chain and streak progress
grade-based educational objectives
assist controls
round summary
fail-soft save behavior
```

### Expected Panels

```text id="vzon67"
Start / Ready State
Mission Setup State
Mission Target Spawn State
Correct Click / System Activation State
Scan / Planet Selection State
Navigation Sequence / Mission Progress State
Missed Target / Gentle Retry State
Assist / Reduced Motion State
Round Summary / Save State
```

### Core UI Rule

Galaxy Click Command should present:

```text id="2p9o2g"
Ready
→ Mission Setup
→ Target Spawn
→ Correct Click
→ Scan / Activation
→ Navigation Sequence
→ Gentle Retry
→ Assist
→ Summary
```

not:

```text id="m8pkx5"
combat setup
→ enemy targeting
→ fire weapon
→ destroy enemy
→ victory
```

### Core UI Elements

#### Mission UI

```text id="gwlt2r"
galaxy command play area
grade context
educational mission objective panel
mission progress
accuracy
current streak / navigation chain
XP earned this round
sound / assist / pause access from Shared Game Shell
```

#### Target UI

```text id="zb6uxl"
mission click target
planet / star marker
navigation node
scan ring
mission ring
target label rendered dynamically
hover / focus state
correct target state
missed target state
timeout state
target complete ring
```

#### Scan / Navigation UI

```text id="5c80o6"
expanding scan ring
planet selected glow
star selected sparkle
safe command ripple
holographic shimmer
navigation ping
safe route highlight
route node activation
command sequence slot
mission queue chip
```

#### Feedback UI

```text id="xle1ml"
Target confirmed!
Mission target selected!
Scan complete!
Planet selected.
Great focus!
Keep the chain going!
Navigation Chain x3!
Great scan streak!
Try the next mission target.
Almost — scan for the matching target.
New signal — keep going!
Look for the target that matches the mission.
```

#### Summary UI

```text id="0hxos4"
Round Complete
XP Earned
Targets Confirmed
Click Accuracy
Reaction Speed
Best Streak
Navigation Chain Length
Planets Selected
Stars Scanned
Sequences Completed
Educational Mastery
Average Response Time
Assist Used
Level Progress
Play Again
Return to Gaming
Progress saved.
Progress will sync when available.
```

---

## 8. `interaction-state-diagram.png`

### File Path

```text id="bmoa91"
/assets/skills/galaxy-click-command/interaction-state-diagram.png
```

### Purpose

The interaction-state diagram defines the Galaxy Click Command state machine.

It should guide Codex on:

```text id="qrj7kb"
route entry
profile/progress loading
grade context
mission generation
educational objective generation
dynamic target labels
mission target spawning
click input
click validation
correct click branch
safe scan / activation branch
navigation sequence branch
mission progress
missed target / gentle retry branch
hint / assist flow
pause/reset/replay
summary/save
cleanup
guardrails
```

### Required Flow Sections

```text id="w3w4ht"
Route Entry / Setup Flow
Ready / Start Mission Flow
Grade-Based Mission Generation Flow
Educational Mission Objective Flow
Mission Target Spawn Flow
Click Input Flow
Click Validation Flow
Correct Click / Mission Activation Branch
Scan / Planet Selection Branch
Navigation Sequence Branch
Mission Progress Branch
Missed Target / Gentle Retry Branch
Hint / Assist Flow
Pause / Reset / Replay Flow
Mission Complete / End Round Flow
Supabase Save / Fail-Soft Flow
Cleanup / Route Exit Flow
Guardrails Panel
```

---

## 9. Mission Target Spawn System

Galaxy Click Command should support dynamic mission target spawning.

### Mission Target Spawn Flow

```text id="ll9mr8"
mission setup active
spawn target timer starts
select target location
check target does not obscure key UI
render mission click target
render planet / star marker or navigation node
render scan ring or mission ring
start target pulse / focus glow
track spawn time
wait for click or timeout
```

### Target State Variables

Recommended variables:

```ts id="646cxp"
type GalaxyClickCommandTargetState = {
  id: string;
  label: string;
  category: string;
  isCorrect: boolean;
  position: { x: number; y: number };
  markerType:
    | "mission_target"
    | "planet"
    | "star"
    | "navigation_node"
    | "command_token"
    | "scan_marker";
  size: "large" | "medium" | "small";
  status:
    | "spawning"
    | "active"
    | "hover"
    | "focus"
    | "clicked_correct"
    | "clicked_incorrect"
    | "missed"
    | "timeout"
    | "complete";
  sequenceIndex?: number;
  spawnedAtMs: number;
  lifetimeMs: number;
};
```

Recommended spawn config:

```ts id="ul33ba"
type GalaxyClickCommandSpawnConfig = {
  spawnIntervalMs: number;
  targetLifetimeMs: number;
  simultaneousTargetLimit: number;
  targetSize: "large" | "medium" | "small";
  distractorRatio: number;
  allowMovingTargets?: boolean;
  avoidUiOverlap: boolean;
  requireSequenceOrder?: boolean;
  enableScanEffects?: boolean;
  enableNavigationPath?: boolean;
};
```

---

## 10. Educational Mission Objective System

Educational mission targets should be dynamic and grade-based.

### Objective Types

Recommended objective types:

```ts id="i846xx"
type GalaxyClickCommandObjectiveType =
  | "letters"
  | "numbers"
  | "shapes"
  | "colors"
  | "sight_words"
  | "nouns"
  | "verbs"
  | "adjectives"
  | "even_numbers"
  | "multiples"
  | "fractions"
  | "vocabulary"
  | "science_terms"
  | "space_vocabulary"
  | "coding_steps"
  | "patterns"
  | "claim_evidence_reasoning";
```

### Mission Themes

Recommended mission themes:

```ts id="1uu7hz"
type GalaxyClickCommandMissionTheme =
  | "planet_scan"
  | "star_map"
  | "constellation_route"
  | "nebula_navigation"
  | "moon_sequence"
  | "rover_signal"
  | "satellite_calibration"
  | "space_vocabulary"
  | "coding_command_path"
  | "evidence_route";
```

### Example Objectives

```text id="e6ar35"
Click all the even-numbered stars.
Select the planet with the matching fraction.
Click the science term.
Follow the command sequence.
Click claim → evidence → reasoning.
Look for the target that matches the mission.
```

### Rule

```text id="uac055"
Educational labels should be rendered dynamically by code, not baked into background art or static sprite assets.
```

---

## 11. Click Validation Rules

When a student clicks or taps, Galaxy Click Command should validate the click.

### Required Checks

```text id="wzuxtl"
capture click coordinates
check if click intersects active target
ignore disabled or completed targets
determine target_id
check current educational mission objective
check sequence order if mission requires sequence
determine whether target is correct
update reaction time
update total clicks
update correct clicks
update missed clicks
update click accuracy
update current streak
update best streak
update navigation chain
update targets confirmed
update planets selected
update stars scanned
update sequences completed
```

### Correct Click

If correct:

```text id="s2bptz"
show target complete ring
show lime confirmation glow
show warm gold command burst
award click XP tick if supported
increment current streak
increment navigation chain
mark target complete
trigger safe mission activation
send to Scan / Planet Selection or Navigation Sequence Branch
```

Student-facing copy:

```text id="ctcbmu"
Target confirmed!
Mission target selected!
Scan complete!
Great focus!
Keep the chain going!
```

Avoid:

```text id="9de5rw"
coins
gems
cash
jackpot
loot
public ranking
laser fire
explosion
enemy damage
weapon lock-on
```

### Incorrect Click, Empty Click, Wrong Sequence, or Timeout

If incorrect, empty, inactive, wrong order, or timed out:

```text id="ecz79b"
show soft purple retry shimmer
missed target fades softly
quietly update accuracy / attempts
reset or reduce streak according to product policy
offer next target opportunity
optionally show hint after repeated misses
continue target spawn flow
```

Supportive copy:

```text id="7yfv5u"
Try the next mission target.
Almost — scan for the matching target.
New signal — keep going!
Look for the target that matches the mission.
```

Avoid:

```text id="tnaeg3"
Wrong
Failed
Bad Click
Mission Failed
Game Over
You Lost
red X
alarm visuals
danger warning
shame-based feedback
```

Important:

```text id="l11q9w"
No XP deduction for retries.
Misses are retry opportunities, not failure moments.
```

---

## 12. Safe Scan / Activation System

Correct clicks may trigger safe mission activation events.

### Safe Activation Events May Include

```text id="l8s2dl"
target complete ring
lime confirmation glow
warm gold command burst
scan ring
planet selected glow
star selected sparkle
safe command ripple
holographic shimmer
navigation ping
route node activation
mission complete glow
```

### Scan / Selection Branch

Allowed:

```text id="167l7j"
expanding scan ring
planet selected glow
star selected sparkle
holographic shimmer
target reveal glow
safe route highlight
```

Reduced Motion replacement:

```text id="fbn06i"
no expanding scan animation
static scan marker
object glow
static target complete ring
simple route highlight
```

Avoid:

```text id="1ixxh0"
laser beams
missile trails
explosions
impact blasts
danger pulses
weapon fire
enemy damage
combat scanning
surveillance visuals
```

Important:

```text id="6kif6q"
Scan effects should feel like exploration and discovery, not combat scanning or surveillance.
```

---

## 13. Navigation Sequence System

Galaxy Click Command should support sequencing and route-following.

### Navigation Examples

```text id="dx1tqy"
click planets in order
scan stars in sequence
follow command tokens
connect route nodes
select matching category targets
complete a mission path
```

### Sequence Validation

```text id="fi41z0"
correct command step received
check expected sequence order
activate route node
highlight safe navigation path
advance command queue
update navigation_chain
check if sequence complete
```

If sequence is wrong:

```text id="oqhdvb"
route to Missed Target / Gentle Retry Branch
show supportive copy
offer next target or hint
do not deduct XP
```

Important:

```text id="u4xyfe"
Navigation routes are exploration paths, not attack paths.
```

Avoid:

```text id="axjbfq"
military route targeting
attack paths
enemy lock-on paths
missile trajectories
battle maps
surveillance grids
```

---

## 14. Grade-Based Difficulty

### K–1

Use:

```text id="3mxpjw"
large targets
simple letters
numbers
shapes
colors
slow spawns
few simultaneous targets
large click areas
clear feedback
minimal distractors
no timer pressure where possible
```

Examples:

```text id="av3x56"
Click the letter A.
Click the number 3.
Click the red star.
Click the triangle planet.
```

### 2nd–3rd

Use:

```text id="l2k742"
nouns
verbs
simple equations
categories
medium targets
moderate pacing
some distractors
simple sequence paths
```

Examples:

```text id="lip834"
Click all the nouns.
Click all the verbs.
Click the even-numbered stars.
Click the correct answer to 4 + 3.
```

### 4th–5th

Use:

```text id="zrr0l3"
fractions
evidence clues
science vocabulary
space vocabulary
coding sequence steps
claim/evidence/reasoning
smaller targets
faster pacing if assist allows
more distractors
multi-step target order
```

Examples:

```text id="yyr0pr"
Select the planet with the matching fraction.
Click the science term.
Click claim → evidence → reasoning.
Click the coding steps in order.
```

The visual style should remain polished and should not feel babyish for older students.

---

## 15. Game-Specific Stats

Galaxy Click Command should track stats for the shared XP / Round Summary System and Supabase Progress Layer.

Recommended stats:

```ts id="zch8bq"
type GalaxyClickCommandRoundStats = {
  targets_confirmed: number;
  correct_clicks: number;
  missed_clicks: number;
  total_clicks: number;
  click_accuracy: number;
  average_reaction_time_ms: number;
  best_streak: number;
  navigation_chain_length: number;
  planets_selected: number;
  stars_scanned: number;
  sequences_completed: number;
  educational_mastery?: number;
  assist_mode_used?: boolean;
  grade_level?: string;
  objective_types_mastered?: string[];
  scan_events_triggered?: number;
  reduced_motion_used?: boolean;
};
```

Recommended round result:

```ts id="42d29x"
type GalaxyClickCommandRoundResult = {
  game_key: "galaxy_click_command";
  grade_level?: string;
  xp_earned: number;
  accuracy?: number;
  total_correct: number;
  total_attempts: number;
  best_streak: number;
  game_specific_stats: GalaxyClickCommandRoundStats;
};
```

---

## 16. Shared-System Integration

### Shared Game Shell Owns

```text id="1x2l5j"
route wrapper
top bar
Back to Gaming
game title placement
grade context
XP display
accuracy
current streak / navigation chain
mission progress
sound control
assist access
pause control
pause modal
summary placement
save status placement where applicable
```

Do not create duplicate top bars.

### Galaxy Click Command Owns

```text id="myb9n7"
galaxy command play area
mission objective engine
dynamic educational target labels
mission click targets
planet / star markers
navigation nodes
scan effects
safe activation effects
command sequence logic
target spawning behavior
click validation
mission progress
game-specific stats
```

### Accessibility / Assist Controls Owns

```text id="zh7xwf"
Larger Targets
Slower Targets
Simplified Mission
Reduced Motion
Target Highlight
Fewer Targets
High Contrast
Sound
Visual Support
Touch-Friendly Targets
Practice Without Timer
Path Guidance
```

### XP / Round Summary System Owns

```text id="u1de72"
Round Complete
XP Earned
Targets Confirmed
Click Accuracy
Reaction Speed
Best Streak
Navigation Chain Length
Planets Selected
Stars Scanned
Sequences Completed
Educational Mastery
Average Response Time
Assist Used
Level Progress
Play Again
Return to Gaming
Save Status
```

### Supabase Progress Layer Owns

```text id="69gdn6"
progress loading
round result saving
game_specific_stats persistence
sync-later fail-soft behavior
```

---

## 17. Accessibility Rules

Galaxy Click Command should support or safely stub:

```text id="whrv5i"
larger targets
slower targets
simplified mission
reduced motion
target highlight
fewer targets
high contrast
sound on/off
visual support
touch-friendly targets
practice without timer
path guidance
```

### Reduced Motion

Reduced Motion should:

```text id="jf96n6"
disable or minimize expanding scan rings
replace scan animation with static scan marker
replace animated pulses with object glow
reduce command burst motion
reduce navigation path animation
avoid continuous target pulsing
keep target feedback clear
```

Reduced Motion should not make the game harder.

### High Contrast

High Contrast should:

```text id="lhl8g4"
increase target outlines
increase mission ring clarity
increase scan marker clarity
increase correct / retry distinction
increase objective panel readability
increase hover/focus state clarity
increase target-background separation
avoid relying only on color
```

### Touch-Friendly Targets

Touch-Friendly Targets should:

```text id="9pzizs"
increase click target size
increase spacing between targets
increase hit radius
reduce simultaneous targets if needed
avoid tiny targets for young students
```

### Path Guidance

Path Guidance should:

```text id="fzxryd"
show the next route node
highlight the current sequence slot
clarify safe navigation path
not solve the full mission unless product policy allows it
not shame the student
```

---

## 18. Feedback Language Rules

Use supportive copy:

```text id="l0brl9"
Ready for a galaxy mission?
Click the right targets and guide the route.
Click the targets that match the mission.
Target confirmed!
Mission target selected!
Scan complete!
Planet selected.
Great focus!
Keep the chain going!
Navigation Chain x3!
Great scan streak!
Try the next mission target.
Almost — scan for the matching target.
New signal — keep going!
Look for the target that matches the mission.
Adjust the mission so it works best for you.
Progress saved.
Progress will sync when available.
```

Avoid:

```text id="glluvx"
Wrong
Failed
Bad Click
Mission Failed
Game Over
You Lost
Enemy locked
Target destroyed
Fire!
Attack!
System error
Database error
Progress lost
```

Important:

```text id="iew5dq"
Misses are retry opportunities, not failure moments.
Retries should not deduct XP.
Assist settings are private and never shame the student.
Save failure is fail-soft and never hides the summary.
```

---

## 19. Sound Direction

Sound should feel like:

```text id="uiiurg"
soft command clicks
friendly target chimes
gentle scan pings
safe activation tones
planet selection shimmer
star sparkle chime
navigation path tones
combo sparkle tones
supportive retry shimmer
safe mission-complete chime
quiet space-command ambience
```

Avoid:

```text id="qg9llw"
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

Sound must be optional and never required to understand gameplay.

---

## 20. Animation Direction

Animation should clarify:

```text id="qysqwz"
which mission target is active
which target is hovered/focused
whether a click was correct
whether a click was missed
which educational objective is being followed
which planet/star/node was selected
when a safe scan or activation happens
which navigation node activates next
how sequence progress updates
how combo/streak progress updates
how to continue after a miss
when the mission is complete
```

Recommended animation states:

```text id="d7apqi"
idle
ready
mission_setup
objective_reveal
target_spawning
target_active
target_hover
target_clicked_correct
target_clicked_incorrect
target_timeout
safe_activation_start
scan_ring
planet_selected
star_selected
navigation_node_active
navigation_path_update
command_sequence_update
combo_update
mission_progress_update
gentle_retry
hint_active
assist_active
reduced_motion_scan
paused
resetting
replaying
mission_complete
summary_transition
cleanup
```

Avoid:

```text id="4k8lka"
laser beams
weapon fire
missile trails
explosions
impact blasts
enemy damage animations
combat lock-on
surveillance sweep
danger flashes
harsh red warning flashes
dark tactical effects
```

---

## 21. Performance / Technical Notes

Galaxy Click Command should remain MVP-friendly.

Recommended MVP support:

```text id="kfkaq4"
2D galaxy command scene layer
dynamic target placement
mouse / trackpad / touch click handling
target hit detection
grade-based target content
target spawn timer
target lifetime timer
correct / incorrect validation
sequence-order validation
simple scan ring animation
simple planet/star selection states
simple navigation path highlighting
combo and streak tracking
mission progress tracking
assist settings
reduced-motion branch
fail-soft save behavior
```

Avoid for MVP:

```text id="d0rk8s"
complex physics simulation
space combat engine
weapon systems
enemy AI
projectile systems
real orbital simulation
advanced procedural galaxy generation
public leaderboards
custom auth/profile/progress systems
```

Recommended architecture:

```text id="v0f6ux"
GalaxyClickCommandGame
GalaxyCommandScene
MissionObjectivePanel
MissionTargetLayer
MissionClickTarget
PlanetStarMarker
NavigationNode
ScanEffectLayer
CommandSequencePanel
NavigationPathLayer
MissionProgressTracker
GalaxyAssistAdapter
RoundSummaryAdapter
useGalaxyClickCommandEngine
useGalaxyMission
useGalaxyTargets
useGalaxyClickValidation
useGalaxyNavigationSequence
useGalaxyStats
```

Use existing project patterns and shared systems wherever possible.

---

## 22. Guardrails

Do not add:

```text id="sd36s4"
Keyboard Coach
keyboard panel
duplicate top bar
duplicate assist panel
duplicate round summary
new auth/profile/progress systems
coins
gems
cash
wallet
store
shop
loot chest
treasure pile
public leaderboard
ranking
chat
messaging
combat UI
weapons
enemies
laser weapons
missiles
explosions
space battle
enemy ships
alien attacks
crashing rockets
danger signs
harsh red failure UI
scary black holes
destructive planets
military targeting reticles
surveillance visuals
hacker screens
dark tactical war room
Game Over failure screen
shame-based feedback
XP deduction for retries
fixed educational answers baked into art
fixed click targets baked into background
raw backend errors shown to students
```

---

## 23. Active Asset Summary

Current active Galaxy Click Command asset package:

```text id="mq6wcs"
/assets/skills/galaxy-click-command/background.png
/assets/skills/galaxy-click-command/sprite-sheet.png
/assets/skills/galaxy-click-command/ui-state-sheet.png
/assets/skills/galaxy-click-command/interaction-state-diagram.png
/assets/skills/galaxy-click-command/asset-manifest.md
```

Recommended next files:

```text id="qes3vf"
/assets/skills/galaxy-click-command/animation-notes.md
/assets/skills/galaxy-click-command/sound-notes.md
/assets/skills/galaxy-click-command/reference/README.md
```

---

## 24. Final Implementation Note

The Galaxy Click Command asset package is designed to guide Codex toward a clear, child-safe, accessible, reusable **Friendly Galaxy Navigation / Mission Click Training** game.

The final implementation should:

```text id="kaqvar"
use Shared Game Shell
use Accessibility / Assist Controls
use XP / Round Summary System
use Supabase Progress Layer
use existing Gaming Hub integration
not use Keyboard Coach
not show a keyboard panel
render educational mission targets dynamically
generate grade-based objectives
spawn mission targets dynamically
validate clicks accurately
validate sequence order where needed
trigger safe scan / activation effects for correct clicks
treat navigation routes as exploration paths
treat misses as retry opportunities
avoid XP deduction for retries
support hints and assist controls privately
support reduced motion
save progress fail-soft
avoid duplicate shared UI
avoid monetization, combat, weapons, enemies, alien attacks, military targeting, surveillance, dark tactical visuals, scary danger framing, and shame-based feedback
```

```
```
