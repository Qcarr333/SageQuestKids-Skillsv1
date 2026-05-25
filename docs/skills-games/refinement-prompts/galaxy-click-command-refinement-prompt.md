````markdown
# Galaxy Click Command Refinement Prompt

**File:** `/docs/skills-games/refinement-prompts/galaxy-click-command-refinement-prompt.md`  
**Game:** Galaxy Click Command  
**Module:** Sage Quest Kids – Skills  
**Prompt Type:** Codex refinement prompt  
**Purpose:** Refine or complete the Galaxy Click Command game using the existing Sage Quest Kids codebase, shared systems, and prepared implementation-support assets.

---

## Codex Prompt

You are working inside the existing Sage Quest Kids application.

Goal:

Refine or complete the **Galaxy Click Command** Skills Module game.

Galaxy Click Command is a K–5 educational **mouse-click precision, reaction timing, target acquisition, visual scanning, focus, sequencing, hand-eye coordination, decision-making, and educational recognition** game.

The game helps students improve:

- mouse click accuracy
- cursor targeting
- visual scanning
- focus and concentration
- reaction timing
- educational recognition speed
- decision-making
- hand-eye coordination
- target selection
- sequencing
- accuracy under gentle time pressure

Galaxy Click Command should combine:

```text
click-training + educational recognition + safe galaxy mission activation
````

The game should feel like:

```text
a friendly galaxy navigation click-training game
a calm educational space mission
a safe mission-command target recognition activity
a visual-scanning and command-sequencing game
a bright K–5 edtech space-navigation experience
```

It should not feel like:

```text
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

---

## Important Architecture Rules

Do not rebuild the entire app.

Do not create a new authentication system.

Do not create a new profile system.

Do not create a new progress backend.

Do not create duplicate top bars, pause modals, assist panels, round summaries, save-status systems, or shared UI systems if existing shared versions are available.

Use existing shared systems wherever available:

```text
Shared Game Shell
Gaming Hub
grade selector
existing user profile
existing Supabase helpers
existing XP/progression helpers
existing achievement helper
Accessibility / Assist Controls
XP / Round Summary System
Supabase Progress Layer
existing shared game components
existing styling/design system
```

Do not use Keyboard Coach for Galaxy Click Command.

This is a mouse/touch click-training game, not a typing game.

---

## Primary Route

Create, complete, or refine:

```text
/gaming/galaxy-click-command
```

The game should be reachable from the existing Gaming Hub.

---

## Gaming Hub Integration

Add or verify the Galaxy Click Command card in the Gaming Hub.

Game card:

```text
Title: Galaxy Click Command
Description: Activate signals, repair systems, and select the correct targets to guide your crew through space missions.
Skills: Mouse clicking, focus, target selection, reaction timing, educational recognition
Recommended grades: K–5
```

Do not create a separate hub or route system.

---

## Primary Asset References

Use these implementation-support assets:

```text
/assets/skills/galaxy-click-command/background.png
/assets/skills/galaxy-click-command/sprite-sheet.png
/assets/skills/galaxy-click-command/ui-state-sheet.png
/assets/skills/galaxy-click-command/interaction-state-diagram.png
/assets/skills/galaxy-click-command/asset-manifest.md
/assets/skills/galaxy-click-command/animation-notes.md
/assets/skills/galaxy-click-command/sound-notes.md
/assets/skills/galaxy-click-command/reference/README.md
```

These assets are planning/reference materials. Do not force exact pixel-perfect recreation unless the current project architecture supports it.

Use written documentation as the stronger source of truth when visual assets conflict with implementation constraints.

---

## Existing Original Prompt Reference

The original build prompt established these core requirements:

```text
/docs/skills-games/initial-build-prompts/GalaxyClickCommand.md
```

If this exact file path does not exist, use the available original Galaxy Click Command prompt content in the repo or current planning docs.

Preserve the original intent:

* K–5 educational click-training game
* `/gaming/galaxy-click-command`
* Gaming Hub integration
* existing grade selector
* existing XP/progression system
* existing user profile
* existing Supabase helper functions
* existing accessibility settings
* existing shared game components
* calm educational space mission
* mouse click accuracy
* cursor targeting
* visual scanning
* focus
* reaction timing
* educational recognition speed
* decision-making
* hand-eye coordination
* educational targets appearing on screen
* correct clicks activating systems or mission progress
* XP awarded for accuracy and completion
* progress saving to Supabase after each round
* no new auth/profile systems
* no monetization
* no coins/gems/cash
* no store/shop
* no public leaderboard
* no chat/messaging
* no combat-heavy design
* no violent visuals
* no frantic or overstimulating arcade chaos
* no harsh failure
* no shame-based feedback

---

## Refined Core Methodology

The current source-of-truth methodology is:

```text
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

The gameplay identity is:

```text
scan → recognize → click → activate → navigate → progress
```

Not:

```text
target enemy → fire → attack → destroy → win
```

---

## Core Gameplay Loop

Implement or refine this loop:

```text
Student enters /gaming/galaxy-click-command
→ Shared Game Shell loads
→ user/profile/progress context loads
→ grade context is resolved
→ assist settings load
→ Galaxy Click Command mission dataset loads
→ Ready state appears
→ student starts mission
→ grade-based mission set is selected
→ mission theme is selected
→ educational objective is generated
→ target pool and distractor pool are prepared
→ dynamic educational mission targets spawn in the galaxy command play area
→ student clicks/taps targets
→ click validation checks correctness
→ sequence validation checks order when needed
→ correct click triggers target success feedback and safe scan / activation effect
→ planet, star, signal, system, or navigation route updates
→ navigation chain, accuracy, streak, XP, and mission progress update
→ missed/incorrect/timeout targets receive gentle retry feedback
→ mission completes when objective goal is reached
→ shared round summary appears
→ Supabase Progress Layer saves result fail-soft
```

---

## Game Concept

The student acts as the commander of a calm educational space mission.

Signals, energy nodes, educational targets, mission objects, planet markers, star nodes, and command sequence prompts appear on screen.

Students must click the correct targets before they fade, drift away, or the next mission step appears.

The game should be inspired by classic educational arcade games, but modernized to be:

```text
calmer
more accessible
less chaotic
less punishing
more educationally adaptive
more readable
more supportive
```

The fun comes from:

```text
safe space exploration
target selection
mission sequencing
navigation
system activation
educational recognition
```

Not from:

```text
attacking enemies
destroying ships
shooting lasers
defending against threats
chaotic arcade pressure
```

Correct clicks may:

```text
activate signals
restore power systems
select planets
scan stars
connect constellations
reveal mission maps
activate satellites
power on drones
unlock safe navigation routes
illuminate exploration zones
complete command sequences
```

Avoid:

```text
weapon systems
explosions
enemy destruction
violent combat
missile launches
laser attacks
danger alarms
cash/currency reward loops
```

---

## Camera and Visual Style

Use:

```text
friendly 2D / slightly elevated galaxy command deck perspective
```

The interface should feel like a safe mission-control command deck or observation bridge.

Visual style should be:

```text
space command center / galaxy exploration theme
friendly futuristic interface
smooth stars, planets, nebulae, satellites, drones
modern, polished, colorful
fun for K–5 without feeling babyish
rounded UI panels
calm animated backgrounds
soft glows and particles
clear target contrast
readable playfield
```

Avoid:

```text
military cockpit
battle dashboard
dark tactical war room
surveillance room
alien attack scene
crashing rockets
combat radar
weapon lock-on visuals
aggressive arcade chaos
cluttered target fields
```

---

## Screen Layout

Use the existing Shared Game Shell pattern where possible.

### Top Bar

Should come from Shared Game Shell if available.

Include or support:

```text
Back to Gaming
Galaxy Click Command
Grade level
XP earned this round
Accuracy
Current streak / navigation chain
Mission progress
Sound toggle
Assist
Pause
```

Do not create duplicate top bars.

### Main Mission Area

Galaxy Click Command owns this area.

Include dynamic layouts for:

```text
galaxy command play area
floating educational targets
planet/star markers
mission objects
navigation/progress visualization
scan effects
safe activation effects
command sequence prompts
mission progress layer
target spawn layer
click validation feedback
```

### Educational Mission Objective Panel

Include current mission objective.

Examples:

```text
Click all the nouns to repair the satellite.
Activate the correct answer before the signal fades.
Click all the even-numbered stars.
Select the planet with the matching fraction.
Click the science term.
Follow the command sequence.
Click claim → evidence → reasoning.
```

### Optional Assist Area

Use shared assist controls if available.

Support:

```text
larger targets
slower targets
reduced movement
simplified mode
lower object count
extended target lifetime
reduced motion
target highlighting
high contrast
touch-friendly targets
practice without timer
path guidance
```

### End-of-Round Summary

Use XP / Round Summary System if available.

Include:

```text
XP earned
Accuracy
Targets completed / targets confirmed
Reaction speed
Best streak
Navigation chain length
Mission progress
Planets selected
Stars scanned
Sequences completed
Educational mastery
Average response time
Assist used
Level progress
Play Again
Return to Gaming
Progress saved.
Progress will sync when available.
```

---

## Mission System

Create a reusable mission architecture.

Recommended mission themes:

```text
planet_scan
star_map
constellation_route
nebula_navigation
moon_sequence
rover_signal
satellite_calibration
space_vocabulary
coding_command_path
evidence_route
```

Suggested visual progression:

```text
power systems restore
satellites activate
mission maps reveal
constellations connect
drones power on
navigation routes unlock
exploration zones illuminate
signals stabilize
planet markers confirm
star paths complete
```

Each mission should:

```text
contain educational target overlays
include safe exploration feedback
include mission-appropriate markers
include scan / activation reactions
support dynamic target spawn zones
support command sequencing where needed
support reduced motion
support assist settings
```

Avoid mission themes that imply:

```text
enemy invasion
space battle
missile defense
surveillance targeting
weapon calibration
destruction
danger emergency
alien attack
```

---

## Mission Data Structure

Use a reusable mission object.

Recommended shape:

```ts
type GalaxyClickCommandMission = {
  id: string;
  grade_level: number;
  mission_theme: GalaxyClickCommandMissionTheme;
  task_type: GalaxyClickCommandTaskType;
  instruction: string;

  correct_targets: GalaxyClickCommandTarget[];
  distractor_targets: GalaxyClickCommandTarget[];

  target_speed: number;
  target_size: number;
  target_lifetime: number;
  simultaneous_target_limit: number;

  target_spawn_config: GalaxyClickCommandSpawnConfig;
  navigation_sequence?: string[];
  scan_behavior?: GalaxyClickCommandScanBehavior;
  xp_value: number;
  difficulty: "easy" | "medium" | "hard";
};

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

type GalaxyClickCommandTaskType =
  | "click_letter"
  | "click_shape"
  | "click_number"
  | "click_word"
  | "click_math_answer"
  | "click_grammar_category"
  | "click_vocabulary"
  | "click_sequence"
  | "click_fraction_relationship"
  | "click_claim_evidence_reasoning"
  | "click_science_term"
  | "click_space_vocabulary"
  | "click_pattern";

type GalaxyClickCommandTarget = {
  id: string;
  label: string;
  correct?: boolean;
  category?: string;
  marker_type?:
    | "mission_target"
    | "planet"
    | "star"
    | "navigation_node"
    | "command_token"
    | "scan_marker";
};

type GalaxyClickCommandScanBehavior =
  | "scan_ring"
  | "planet_selected_glow"
  | "star_selected_sparkle"
  | "navigation_ping"
  | "system_activation"
  | "route_reveal";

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

Example Grade 2 mission:

```ts
const gradeTwoSignalRestoreMission: GalaxyClickCommandMission = {
  id: "grade-2-signal-nouns",
  grade_level: 2,
  mission_theme: "satellite_calibration",
  task_type: "click_grammar_category",
  instruction: "Click all the nouns to restore the signal.",
  correct_targets: [
    { id: "dog", label: "dog", category: "noun", marker_type: "star" },
    { id: "planet", label: "planet", category: "noun", marker_type: "planet" }
  ],
  distractor_targets: [
    { id: "run", label: "run", category: "verb", marker_type: "mission_target" },
    { id: "blue", label: "blue", category: "adjective", marker_type: "mission_target" }
  ],
  target_speed: 1.2,
  target_size: 90,
  target_lifetime: 5000,
  simultaneous_target_limit: 4,
  target_spawn_config: {
    spawnIntervalMs: 1600,
    targetLifetimeMs: 5000,
    simultaneousTargetLimit: 4,
    targetSize: "medium",
    distractorRatio: 0.35,
    allowMovingTargets: true,
    avoidUiOverlap: true,
    enableScanEffects: true,
    enableNavigationPath: false
  },
  scan_behavior: "system_activation",
  xp_value: 20,
  difficulty: "easy"
};
```

Example Grade 5 mission:

```ts
const gradeFiveFractionMission: GalaxyClickCommandMission = {
  id: "grade-5-fraction-relationship",
  grade_level: 5,
  mission_theme: "constellation_route",
  task_type: "click_fraction_relationship",
  instruction: "Activate the equivalent values.",
  correct_targets: [
    { id: "0.25", label: "0.25", category: "equivalent", marker_type: "navigation_node" },
    { id: "1/4", label: "1/4", category: "equivalent", marker_type: "navigation_node" }
  ],
  distractor_targets: [
    { id: "0.5", label: "0.5", category: "not_equivalent", marker_type: "star" },
    { id: "1/3", label: "1/3", category: "not_equivalent", marker_type: "planet" }
  ],
  target_speed: 2.1,
  target_size: 62,
  target_lifetime: 3600,
  simultaneous_target_limit: 8,
  target_spawn_config: {
    spawnIntervalMs: 1000,
    targetLifetimeMs: 3600,
    simultaneousTargetLimit: 8,
    targetSize: "small",
    distractorRatio: 0.45,
    allowMovingTargets: true,
    avoidUiOverlap: true,
    requireSequenceOrder: false,
    enableScanEffects: true,
    enableNavigationPath: true
  },
  scan_behavior: "route_reveal",
  xp_value: 35,
  difficulty: "medium"
};
```

---

## Educational Mission Target System

The mission targets should not always be generic circles.

They can contain dynamically rendered:

```text
letters
words
numbers
symbols
shapes
colors
fractions
math answers
grammar concepts
vocabulary words
science terms
space vocabulary
coding sequence steps
patterns
claim/evidence/reasoning markers
```

Important rule:

```text
Target containers, rings, markers, and icons may be static assets.
Educational labels should be rendered dynamically by code.
Do not bake fixed educational answers into background or sprite assets.
```

Targets should:

```text
appear naturally in the galaxy command environment
remain readable
support touch and mouse
support trackpads
gently pulse or highlight
avoid critical UI overlap
maintain sufficient spacing
stay predictable when moving
```

Avoid:

```text
flashing targets
tiny click zones
overwhelming clutter
danger-symbol targets
coin-like targets
combat reticles
enemy markers
military crosshairs
```

Movement should:

```text
remain smooth and predictable
stay accessible
be disabled or reduced if assist settings require it
```

Allowed movement:

```text
gentle floating
slow drift
orbit paths
soft sine-wave movement
subtle pulse movement
```

Avoid movement:

```text
sudden teleporting
chaotic bouncing
aggressive movement
impossible reaction timing
```

---

## Target State Model

Recommended target state:

```ts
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

---

## Target Spawn Flow

Implement or refine:

```text
mission setup active
→ spawn target timer starts
→ select target location
→ check target does not obscure key UI
→ render mission click target
→ render planet / star marker or navigation node
→ render scan ring or mission ring
→ start target pulse / focus glow
→ track spawn time
→ wait for click or timeout
```

Recommended state variables:

```text
active_targets
target_pool
correct_targets_remaining
distractor_targets
spawn_interval_ms
target_lifetime_ms
simultaneous_target_limit
target_size
target_status
current_mission_type
navigation_sequence
```

Suggested simultaneous target limits:

```text
Kindergarten: 2–4 objects at once
1st–2nd: 4–6 objects at once
3rd–5th: 6–10 objects at once
```

Prioritize clarity over difficulty.

---

## Click Validation Flow

When a student clicks or taps:

```text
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

```text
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

```text
Target confirmed!
Mission target selected!
Scan complete!
Great focus!
Keep the chain going!
```

### Incorrect Click, Empty Click, Wrong Sequence, or Timeout

If incorrect, empty, inactive, wrong order, or timed out:

```text
show soft purple retry shimmer
missed target fades softly
quietly update accuracy / attempts
reset or reduce streak according to product policy
offer next target opportunity
optionally show hint after repeated misses
continue target spawn flow
```

Supportive copy:

```text
Try the next mission target.
Almost — scan for the matching target.
New signal — keep going!
Look for the target that matches the mission.
```

Avoid:

```text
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

```text
No XP deduction for retries.
Misses are retry opportunities, not failure moments.
```

---

## Safe Scan / Activation System

The “command activation” effect should be:

```text
friendly, exploratory, and controlled
```

Use:

```text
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

Avoid:

```text
laser beams
missile trails
explosions
impact blasts
danger pulses
weapon fire
enemy damage
combat scanning
surveillance visuals
military radar lock-on
```

### Safe Scan / Activation Branch

Correct target clicked:

```text
safe mission activation starts
→ choose scan behavior based on mission type
→ render expanding scan ring if Reduced Motion is off
→ render planet selected glow or star selected sparkle
→ show holographic shimmer
→ update planet/star/node status
→ return to mission progress check
```

### Reduced Motion

If Reduced Motion is on:

```text
no expanding scan animation
static scan marker
object glow
static target complete ring
simple route highlight
minimal pulse motion
```

Important:

```text
Scan effects should feel like exploration and discovery, not combat scanning or surveillance.
```

---

## Navigation Sequence System

Galaxy Click Command should support sequencing and route-following.

Navigation examples:

```text
click planets in order
scan stars in sequence
follow command tokens
connect route nodes
select matching category targets
complete a mission path
click claim → evidence → reasoning
click variable → equation → answer
```

Sequence validation:

```text
correct command step received
check expected sequence order
activate route node
highlight safe navigation path
advance command queue
update navigation_chain
check if sequence complete
```

If sequence is wrong:

```text
route to Missed Target / Gentle Retry Branch
show supportive copy
offer next target or hint
do not deduct XP
```

Important:

```text
Navigation routes are exploration paths, not attack paths.
```

Avoid:

```text
military route targeting
attack paths
enemy lock-on paths
missile trajectories
battle maps
surveillance grids
```

---

## Grade-Based Difficulty

Use grade context to select educational complexity.

### Kindergarten

Use:

```text
very large targets
very slow movement
few objects at once
letters
colors
shapes
numbers
no timer pressure
minimal distractors
large click areas
```

Examples:

```text
Click the letter A.
Click the red circle.
Click the number 5.
Click the triangle planet.
```

### 1st Grade

Use:

```text
large targets
simple sight words
beginning sounds
simple addition answers
very few distractors
slow spawning
clear target labels
```

Examples:

```text
Click the word “cat.”
Click the answer to 4 + 2.
Click the picture that starts with B.
Click all vowels.
```

### 2nd Grade

Use:

```text
medium-large targets
nouns
verbs
sight words
addition/subtraction
vocabulary
moderate distractors
```

Examples:

```text
Click the nouns.
Click the verbs.
Click the answer to 15 - 7.
Click the correct vocabulary word.
```

### 3rd Grade

Use:

```text
medium targets
multiplication/division
adjectives
vocabulary
science words
sequencing targets
moderate speed
more distractors
```

Examples:

```text
Click the adjective.
Click the answer to 6 × 7.
Click the next story event.
Click all multiples of 5.
Click the science word.
```

### 4th Grade

Use:

```text
smaller targets
fractions/decimals
sentence components
vocabulary/context clues
evidence clues
moderate reaction timing
```

Examples:

```text
Click the equivalent fraction.
Click the evidence statement.
Click the adverb.
Click the decimal that matches the fraction.
```

### 5th Grade

Use:

```text
smallest targets that remain accessible
academic vocabulary
inference/context clues
fractions/percent/decimal relationships
multi-step click sequences
claim/evidence/reasoning
coding/math/science terms
```

Examples:

```text
Click claim → evidence → reasoning.
Click 0.25 and 1/4.
Click the strongest inference clue.
Click variable → equation → answer.
Click the coding steps in order.
```

The visual style should remain polished and should not feel babyish for older students.

---

## Round Structure

Default round can be:

```text
60 seconds
```

Kindergarten may use shorter, slower rounds or no timer pressure.

Include:

```text
Start
Pause
Resume
End Round
Reset Mission
Replay Mission where supported
Next Mission
Round Summary
```

Avoid time pressure for K–2 where possible, or allow Practice Without Timer.

---

## Feedback Design

### Correct

```text
target glows
target complete ring appears
system activates
constellation lights up
planet/star marker confirms
navigation route updates
soft sparkle/chime
XP awarded
combo/streak updates
```

### Incorrect

```text
gentle “Try again”
subtle visual cue
allow retry
new opportunity appears
optional hint after repeated misses
no buzzer
no harsh punishment
no XP loss
```

### Missed Targets

```text
fade softly
allow next opportunity
accuracy updates quietly
avoid harsh punishment
```

Avoid:

```text
game-over punishment
harsh reset loops
red X
failure buzzer
Mission Failed
shame-based feedback
```

---

## XP and Progression

Use competency XP, not currency.

Award XP for:

```text
correct clicks
high accuracy
streaks
sequence completion
round completion
mission completion
educational correctness
improvement over previous score
new personal best
educational category mastery
```

Do not deduct XP.

Example XP:

```text
correct target: 3 XP
sequence completion: 8 XP
complete round: 15 XP
mission completion: 15 XP
accuracy above 80%: 15 XP bonus
new personal best: 20 XP bonus
no-hint completion: 10 XP bonus
```

Avoid:

```text
coins
gems
cash
wallet
store credit
redeem
shop
loot
treasure reward economy
jackpot
```

XP is educational progress, not money or currency.

---

## Game-Specific Stats

Track stats for shared summary and Supabase.

Recommended stats:

```ts
type GalaxyClickCommandRoundStats = {
  targets_confirmed: number;
  targets_clicked?: number;
  targets_missed?: number;
  correct_clicks: number;
  missed_clicks: number;
  total_clicks: number;
  click_accuracy: number;
  average_reaction_time_ms: number;
  average_reaction_time?: number;
  educational_accuracy?: number;
  sequence_completion_rate?: number;
  average_click_precision?: number;
  best_streak: number;
  navigation_chain_length: number;
  planets_selected: number;
  stars_scanned: number;
  sequences_completed: number;
  educational_mastery?: number;
  mastered_task_types?: string[];
  assist_mode_used?: boolean;
  grade_level?: string;
  objective_types_mastered?: string[];
  scan_events_triggered?: number;
  reduced_motion_used?: boolean;
};
```

Recommended round result:

```ts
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

## Supabase Integration

Use existing logged-in user profile and existing helper functions where possible.

Existing or expected helpers may include:

```text
getUserGameProgress(userId, "galaxy_click_command")
saveUserGameProgress(userId, "galaxy_click_command", progressData)
awardXP(userId, "galaxy_click_command", amount, reason)
calculateLevelFromXP(xp)
```

Save after each completed round:

```text
user_id
game_key: galaxy_click_command
grade_level
xp
level
best_score
total_sessions
total_correct
total_attempts
accuracy
current_difficulty
best_streak
mastered_task_types
game_specific_stats
updated_at
```

Use safe Supabase upsert patterns.

If Supabase save fails:

```text
continue locally
preserve summary
keep Play Again available
keep Return to Gaming available
show “Progress will sync when available.”
do not crash
do not show raw backend error
```

---

## Achievements

Use existing achievement helper if available.

Suggested achievements:

```text
first_mission_completed
signal_restorer
precision_commander
constellation_builder
galaxy_master_level_1
click_accuracy_90
navigation_chain_builder
mission_focus_streak
```

Do not build a new achievement system if one already exists.

---

## Accessibility and Assist Controls

Required:

```text
large readable text
high contrast
reduced motion support
sound toggle
mute option
trackpad-friendly
touch-friendly if practical
avoid tiny targets
avoid time pressure for K–2
provide assist modes
visual feedback that does not rely only on sound
click targets that are not too small
keyboard navigable menus where applicable
```

Assist options:

```text
larger targets
slower targets
reduced movement
simplified mode
lower object count
extended target lifetime
reduced motion
target highlighting
high contrast
sound
visual support
touch-friendly targets
practice without timer
path guidance
```

Assist setting effects:

```text
Larger Targets → increase click target size and hit radius
Slower Targets → increase target lifetime and spawn interval
Reduced Movement → reduce drift/orbit/pulse motion
Simplified Mode → reduce distractors and simplify objective language
Lower Object Count → reduce simultaneous target limit
Extended Target Lifetime → increase time before target fade
Reduced Motion → remove expanding scan rings and replace with static markers/glow
Target Highlight → strengthen correct target ring or category cue
High Contrast → strengthen outlines, text containers, target-background separation
Touch-Friendly Targets → increase spacing and hit radius
Practice Without Timer → disable or soften target lifetime pressure
Path Guidance → highlight current route node or next sequence slot
Visual Support → strengthen selected/success/retry/hint states
Sound → enable/disable optional feedback audio
```

Do not shame students for using assist options.

Avoid labels such as:

```text
Easy Mode
Weak Mode
Bad Clicker
Slow Learner
Remedial Mode
Penalty Help
```

---

## Animation Requirements

Use the Galaxy Click Command animation notes.

Core expectations:

```text
dynamic mission targets are clear
click opportunities are readable
hover/focus states are visible
correct clicks feel satisfying
missed clicks feel recoverable
scan effects feel exploratory
planet/star selection is clear
navigation routes feel like exploration paths
sequence progress is understandable
combo/navigation-chain feedback is rewarding but not currency-like
mission progress is clear
reduced motion replaces scan expansion with static support
high contrast improves readability
pause/reset/replay behave predictably
shared systems are not duplicated
guardrails are preserved
```

Avoid:

```text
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

## Sound Design

Use placeholder sound hooks only if actual audio assets are unavailable.

Allowed sounds:

```text
soft command clicks
friendly target chimes
gentle scan pings
safe activation tones
planet selection shimmer
star sparkle chimes
navigation path tones
combo sparkles
supportive retry shimmers
safe mission-complete chimes
calm futuristic tone
light sparkle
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
cash register sounds
coin sounds
casino sounds
slot-machine sounds
loot chest sounds
loud buzzer
failure/shame sounds
sad trombone
```

Sound should be optional and respect:

```text
soundEnabled
global mute
Shared Game Shell sound toggle
Accessibility / Assist Controls sound setting
```

No critical feedback should be audio-only.

---

## Data / Privacy Guardrails

Do not add:

```text
public leaderboards
chat
messaging
ads
monetization
external child-facing links
unnecessary personal data collection
student-to-student comparison
public ranking
```

---

## Technical Requirements

Use existing project structure.

Use React/Next.js patterns if the app uses React/Next.

Use TypeScript if the app uses TypeScript.

Use Tailwind or existing styling system if used.

Reuse shared Gaming components where practical.

Avoid unnecessary dependencies.

Do not build a complex game engine.

Do not build a space combat engine.

Do not build weapon systems.

Do not build enemy AI.

Do not build projectile systems.

Do not build a real orbital simulation.

Keep code modular and easy to extend.

Recommended architecture:

```text
GalaxyClickCommandGame
GalaxyCommandScene
MissionScene
MissionObjectivePanel
MissionInstructionPanel
MissionTargetLayer
FloatingTarget
MissionClickTarget
PlanetStarMarker
NavigationNode
ScanEffectLayer
CommandSequencePanel
NavigationPathLayer
ConstellationProgress
AccuracyMeter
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

Only create these components if they fit the existing repo structure.

If existing shared components already cover some responsibilities, reuse them.

---

## MVP Scope

MVP should include:

```text
/gaming/galaxy-click-command route
Gaming Hub card
grade-based mission dataset
reusable mission/task architecture
galaxy command play environment
educational mission objective panel
dynamic educational mission target system
planet/star markers or mission nodes
mouse / trackpad / touch click handling
target hit detection
correct / incorrect validation
sequence-order validation where needed
target spawn timer
target lifetime timer where appropriate
safe scan / activation animation
planet/star selection states
navigation path highlighting where practical
combo and streak tracking
mission progress tracking
XP awarding
round summary
Supabase save attempt
fail-soft save copy
assist settings consumption
reduced motion support
high contrast support
sound hooks or safe stubs
```

Recommended first task types:

```text
click_letter
click_shape
click_number
click_word
click_math_answer
click_grammar_category
click_vocabulary
click_sequence
click_fraction_relationship
click_claim_evidence_reasoning
```

Recommended first missions:

```text
planet scan letters/colors/shapes
star map numbers
satellite nouns/verbs
constellation fractions
rover vocabulary
evidence route claim/evidence/reasoning
coding command path sequence steps
```

Do not overbuild:

```text
space combat
weapon systems
enemy AI
projectile systems
complex physics
real orbital simulation
advanced procedural galaxy generation
public leaderboards
chat systems
custom auth/profile/progress systems
monetization systems
```

---

## Guardrails

Do not add:

```text
Keyboard Coach
keyboard panel
duplicate top bar
duplicate assist panel
duplicate round summary
new auth/profile/progress systems
monetization
coins
gems
cash
cash sounds
wallet
store/shop
loot chest
treasure pile
public leaderboard
ranking
chat
messaging
ads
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
Mission Failed failure screen
shame-based feedback
XP deduction for retries
fixed educational answers baked into art
fixed click targets baked into background
raw backend errors shown to students
```

---

## Testing Checklist

After implementation, run the project’s existing lint/type/build/test commands if available.

Verify:

### Route / Hub

* [ ] `/gaming/galaxy-click-command` loads.
* [ ] Galaxy Click Command card appears on Gaming Hub.
* [ ] Back to Gaming works.
* [ ] Shared Game Shell is used where available.
* [ ] No duplicate shared UI appears.

### Grade Difficulty

* [ ] Grade selector changes educational complexity.
* [ ] Kindergarten uses large simple targets.
* [ ] 1st grade uses sight words, beginning sounds, or simple addition.
* [ ] 2nd grade uses nouns/verbs, addition/subtraction, or vocabulary.
* [ ] 3rd grade uses multiplication/division, adjectives, vocabulary, or sequencing.
* [ ] 4th grade uses fractions/decimals, sentence components, vocabulary, or evidence clues.
* [ ] 5th grade uses academic vocabulary, inference/context clues, fraction/percent/decimal relationships, or multi-step sequences.
* [ ] Older-grade UI feels polished and not babyish.
* [ ] Younger-grade UI remains friendly and accessible.

### Target System

* [ ] Educational target labels render dynamically.
* [ ] Mission targets spawn in readable locations.
* [ ] Targets avoid critical UI.
* [ ] Mouse input works reliably.
* [ ] Trackpad input works reasonably.
* [ ] Touch input works where implemented.
* [ ] Large target mode works or is safely stubbed.
* [ ] Target hover/focus state is visible.
* [ ] Target timeout fades softly if enabled.
* [ ] Target movement is smooth and predictable.
* [ ] Target counts stay within readable limits.
* [ ] Fixed educational answers are not baked into art.

### Click Validation

* [ ] Correct target clicks register correctly.
* [ ] Incorrect target clicks are handled gently.
* [ ] Empty clicks are handled safely.
* [ ] Wrong sequence order is handled gently.
* [ ] Missed targets fade softly.
* [ ] Accuracy updates.
* [ ] Reaction time updates.
* [ ] Best streak updates.
* [ ] Navigation chain updates.
* [ ] XP is awarded.
* [ ] XP is not deducted for retries.

### Scan / Navigation / Mission Progress

* [ ] Correct clicks trigger safe scan or activation effects.
* [ ] Scan effects feel exploratory, not surveillance-like.
* [ ] Planet/star selection states are clear.
* [ ] Navigation paths look like exploration paths, not attack paths.
* [ ] Sequence progression is understandable.
* [ ] Mission progress updates.
* [ ] Mission completes correctly.
* [ ] No weapons, lasers, missiles, explosions, enemies, or alien attacks appear.

### XP / Summary / Save

* [ ] Correct clicks can award XP.
* [ ] Sequence completion can award XP.
* [ ] Round/mission completion can award XP.
* [ ] Accuracy bonuses work if implemented.
* [ ] Round summary appears.
* [ ] Game-specific stats are passed to summary.
* [ ] Progress attempts to save to Supabase.
* [ ] Game continues if Supabase save fails.
* [ ] “Progress will sync when available.” appears if save fails.
* [ ] Raw backend errors are not shown.

### Accessibility

* [ ] Large readable targets are used.
* [ ] High Contrast works or is safely stubbed.
* [ ] Reduced Motion works or is safely stubbed.
* [ ] Sound toggle works or is safely stubbed.
* [ ] Larger Targets works or is safely stubbed.
* [ ] Slower Targets works or is safely stubbed.
* [ ] Reduced Movement works or is safely stubbed.
* [ ] Simplified Mode works or is safely stubbed.
* [ ] Lower Object Count works or is safely stubbed.
* [ ] Extended Target Lifetime works or is safely stubbed.
* [ ] Target Highlight works or is safely stubbed.
* [ ] Touch-Friendly Targets works or is safely stubbed.
* [ ] Practice Without Timer works or is safely stubbed.
* [ ] Path Guidance works or is safely stubbed.
* [ ] Avoids time pressure for K–2.
* [ ] Visual feedback does not rely only on sound.
* [ ] Assist options do not shame the student.

### Sound

* [ ] Sounds are optional.
* [ ] Sound toggle mutes Galaxy Click Command sounds.
* [ ] No coin sounds.
* [ ] No cash register sounds.
* [ ] No casino sounds.
* [ ] No slot-machine sounds.
* [ ] No loud buzzer.
* [ ] No failure/shame sounds.
* [ ] No laser shots.
* [ ] No missile launches.
* [ ] No explosions.
* [ ] No combat sounds.
* [ ] No enemy alarms.
* [ ] No alien attack sounds.
* [ ] No surveillance scanning sounds.
* [ ] No military radar lock-on sounds.
* [ ] Visual feedback still works with sound off.

### Guardrails

* [ ] No monetization language.
* [ ] No coins/gems/cash.
* [ ] No store/shop.
* [ ] No loot chest.
* [ ] No public leaderboard/ranking.
* [ ] No chat/messaging.
* [ ] No combat UI.
* [ ] No weapons/enemies.
* [ ] No laser weapons.
* [ ] No missiles.
* [ ] No explosions.
* [ ] No space battle.
* [ ] No enemy ships.
* [ ] No alien attacks.
* [ ] No crashing rockets.
* [ ] No danger signs.
* [ ] No harsh red failure UI.
* [ ] No scary black holes.
* [ ] No destructive planets.
* [ ] No military targeting reticles.
* [ ] No surveillance visuals.
* [ ] No hacker screens.
* [ ] No dark tactical war room.
* [ ] No Game Over failure screen.
* [ ] No Mission Failed failure screen.
* [ ] No shame-based feedback.
* [ ] No XP deduction for retries.
* [ ] No fixed educational answers baked into art.
* [ ] No fixed click targets baked into background.
* [ ] No raw backend errors shown to students.
* [ ] No duplicate shared systems.
* [ ] No Keyboard Coach.
* [ ] No keyboard panel.

If any commands fail, summarize:

1. what failed
2. why it failed
3. what was fixed
4. what still needs human review

---

## Deliverable

Deliver a working or refined Galaxy Click Command MVP that:

```text
loads at /gaming/galaxy-click-command
appears in the Gaming Hub
uses the shared game architecture
uses shared assist controls
uses shared XP / Round Summary
uses Supabase save helpers if available
supports grade-adjusted educational target clicking activities
supports dynamic mission target spawning
supports mouse / trackpad / touch click validation
supports safe scan / activation behavior
supports planet/star selection
supports navigation route highlighting where practical
supports command sequencing where practical
supports combo and streak tracking
supports mission progress
supports missed-target gentle retry
tracks click accuracy, reaction speed, targets confirmed, best streak, navigation chain length, planets selected, stars scanned, sequences completed, educational mastery, and assist use
awards XP as educational progress
supports reduced motion, high contrast, larger targets, slower targets, reduced movement, simplified mode, lower object count, extended target lifetime, target highlighting, touch-friendly targets, practice without timer, path guidance, and sound toggle where practical
saves progress fail-soft
avoids monetization, social comparison, combat, weapons, enemies, alien attacks, military targeting, surveillance framing, dark tactical visuals, scary danger framing, and shame-based feedback
```

Prioritize:

```text
playful educational interaction
safe mission activation
readable target recognition
responsive click precision
visual scanning
accessibility
maintainability
reusable mission architecture
```

Over:

```text
combat mechanics
weapon systems
violent effects
chaotic movement
overwhelming target counts
space battle visuals
surveillance scanning
public scoring
unnecessary new systems
```

```
```
