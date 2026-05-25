````markdown
# Shakerz Refinement Prompt

**File:** `/docs/skills-games/refinement-prompts/shakerz-refinement-prompt.md`  
**Game:** Shakerz  
**Module:** Sage Quest Kids – Skills  
**Prompt Type:** Codex refinement prompt  
**Purpose:** Refine or complete the Shakerz game using the existing Sage Quest Kids codebase, shared systems, and prepared implementation-support assets.

---

## Codex Prompt

You are working inside the existing Sage Quest Kids application.

Goal:

Refine or complete the **Shakerz** Skills Module game.

Shakerz is a K–5 educational **mouse-click precision, reaction timing, target acquisition, visual tracking, focus, hand-eye coordination, and educational recognition** game.

The game helps students improve:

- mouse click precision
- reaction timing
- target acquisition
- visual tracking
- focus and concentration
- educational recognition speed
- hand-eye coordination
- accuracy under gentle time pressure
- target scanning
- grade-based academic recognition

Shakerz should combine:

```text
click-training + environmental humor + educational interaction
````

The game should feel like:

```text
a playful tiny-world click-training game
a safe environmental humor simulator
a miniature-world reaction playground
a grade-based educational target-recognition activity
a bright K–5 edtech click-precision game
```

It should not feel like:

```text
a realistic earthquake disaster simulator
a harm-the-character game
a destruction game
a combat game
a dark humor game
a music/rhythm studio game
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

Do not use Keyboard Coach for Shakerz.

This is a mouse/touch click-training game, not a typing game.

---

## Primary Route

Create, complete, or refine:

```text
/gaming/shakerz
```

The game should be reachable from the existing Gaming Hub.

---

## Gaming Hub Integration

Add or verify the Shakerz card in the Gaming Hub.

Game card:

```text
Title: Shakerz
Description: Trigger silly tremors, complete educational click challenges, and watch tiny worlds react in playful ways.
Skills: Mouse clicking, focus, visual tracking, educational recognition
Recommended grades: K–5
```

Do not create a separate hub or route system.

---

## Primary Asset References

Use these implementation-support assets:

```text
/assets/skills/shakerz/background.png
/assets/skills/shakerz/sprite-sheet.png
/assets/skills/shakerz/ui-state-sheet.png
/assets/skills/shakerz/interaction-state-diagram.png
/assets/skills/shakerz/asset-manifest.md
/assets/skills/shakerz/animation-notes.md
/assets/skills/shakerz/sound-notes.md
/assets/skills/shakerz/reference/README.md
```

These assets are planning/reference materials. Do not force exact pixel-perfect recreation unless the current project architecture supports it.

Use written documentation as the stronger source of truth when visual assets conflict with implementation constraints.

---

## Existing Original Prompt Reference

The original build prompt established these core requirements:

```text
/docs/skills-games/initial-build-prompts/Shakerz.md
```

If this exact file path does not exist, use the available original Shakerz prompt content in the repo or current planning docs.

Preserve the original intent:

* K–5 educational click-training game
* `/gaming/shakerz`
* Gaming Hub integration
* existing grade selector
* existing XP/progression system
* existing user profile
* existing Supabase helper functions
* existing accessibility settings
* existing shared game components
* click-training + environmental humor + educational interaction
* tiny animated environments
* clickable shake zones
* gentle tremor/environment reactions
* humorous but safe character reactions
* grade-based educational click targets
* slightly isometric/top-down miniature-world style
* no monetization
* no coins/gems/cash
* no store/shop
* no public leaderboard
* no chat/messaging
* no combat
* no realistic disasters
* no injury, panic, crying, cruelty, or destruction humor
* no harsh failure
* no shame-based feedback

---

## Refined Core Methodology

The current source-of-truth methodology is:

```text
Load scenario
→ Show grade-based educational objective
→ Spawn dynamic educational click targets
→ Student clicks target
→ Validate click
→ Trigger safe tremor reaction if correct
→ Update combo / accuracy / progress
→ Gentle retry if missed
→ Complete scenario
→ Show shared summary
→ Save progress fail-soft
```

The gameplay identity is:

```text
look → recognize → click → shake → react → progress
```

Not:

```text
destroy → scare → punish → fail
```

---

## Core Gameplay Loop

Implement or refine this loop:

```text
Student enters /gaming/shakerz
→ Shared Game Shell loads
→ user/profile/progress context loads
→ grade context is resolved
→ assist settings load
→ Shakerz scenario dataset loads
→ Ready state appears
→ student starts scenario
→ grade-based scenario set is selected
→ scenario theme is selected
→ educational objective is generated
→ target pool and distractor pool are prepared
→ dynamic educational targets spawn in the tiny-world environment
→ student clicks/taps targets
→ click validation checks correctness
→ correct click triggers target success feedback and safe tremor reaction
→ character, pet, and props react humorously but safely
→ combo, accuracy, streak, XP, and scenario progress update
→ missed/incorrect/timeout targets receive gentle retry feedback
→ scenario completes when objective goal is reached
→ shared round summary appears
→ Supabase Progress Layer saves result fail-soft
```

---

## Game Concept

The player watches tiny animated environments where characters go about daily life.

Clickable **shake zones** appear as educational targets.

When students click correct targets:

```text
the target reacts
the ground gently wobbles
objects wobble, bounce, tilt, roll, or flutter
characters react humorously
pets or helpers may react playfully
the environment changes slightly
educational goals progress
XP / combo / accuracy update
```

The fun comes from:

```text
environmental reactions and silly situations
```

Not from:

```text
harming characters
causing destruction
scaring characters
punishing mistakes
```

Characters should:

```text
react with surprise
look around
improvise
adapt
fix or steady objects
shrug
continue their day
```

Avoid:

```text
pain
fear
crying
injury
panic
cruelty
destruction humor
```

---

## Camera and Visual Style

Use:

```text
slight angled/isometric 2D perspective
```

Do not use:

```text
pure top-down
full side-scroller
fully realistic 3D
```

The slight angled/isometric view improves:

```text
readability
humor visibility
click clarity
environmental depth
prop reaction clarity
character reaction clarity
```

Visual style should be:

```text
playful miniature-world aesthetic
animated tiny environments
soft exaggerated cartoon reactions
modern polished educational style
colorful but readable
fun for K–5 without feeling babyish
```

Recommended environment themes:

```text
campsite
tiny town
science lab
park
beach picnic
observatory
backyard
jungle camp
garden
tiny space station
```

Avoid:

```text
realistic disasters
destruction-heavy visuals
fear themes
violent chaos
dark humor
collapsed cities
danger zones
```

---

## Screen Layout

Use the existing Shared Game Shell pattern where possible.

### Top Bar

Should come from Shared Game Shell if available.

Include or support:

```text
Back to Gaming
Shakerz
Grade level
XP earned this round
Accuracy
Current streak / combo
Scenario progress
Sound toggle
Assist
Pause
```

Do not create duplicate top bars.

### Main Environment Area

Shakerz owns this area.

Include dynamic layouts for:

```text
tiny-world scene
animated character(s)
pet/helper reactions
environmental props
clickable shake zones
educational target labels rendered dynamically
target spawn layer
tremor effect layer
prop reaction layer
character reaction layer
combo/streak feedback
```

### Educational Objective Panel

Include current click challenge.

Examples:

```text
Click all the nouns.
Click the even numbers.
Click the science words.
Click the letter A.
Click the matching fraction.
Click claim → evidence → reasoning.
```

### Optional Assist Panel

Use shared assist controls if available.

Support:

```text
larger targets
slower spawning
simplified educational categories
reduced motion
target highlighting
fewer simultaneous targets
high contrast
sound
visual support
touch-friendly targets
practice without timer
```

### End-of-Round Summary

Use XP / Round Summary System if available.

Include:

```text
XP earned
Accuracy
Targets completed
Reaction speed
Best streak
Combo chain length
Scenarios completed
Educational mastery
Average response time
Assist used
Scenario progress
Level progress
Play Again
Return to Gaming
Progress saved.
Progress will sync when available.
```

---

## Scenario System

Create a reusable scenario architecture.

Recommended scenarios:

```text
setting up camp
building tent
cooking soup
painting signs
science experiment
beach picnic
repairing observatory
planting garden
reading map
training robot helper
backyard picnic
tiny-town morning walk
tiny space-station maintenance
```

Each scenario should:

```text
contain environmental reactions
support educational target overlays
include safe humor
include scenario-appropriate props
include dynamic target spawn zones
support reduced motion
support assist settings
```

Scenario themes:

```ts
type ShakerzScenarioTheme =
  | "campsite"
  | "park"
  | "backyard"
  | "science_lab"
  | "beach_picnic"
  | "observatory"
  | "garden"
  | "jungle_camp"
  | "tiny_town"
  | "tiny_space_station";
```

---

## Scenario Data Structure

Use a reusable scenario object.

Recommended shape:

```ts
type ShakerzScenario = {
  id: string;
  grade_level: number;
  scenario_type: ShakerzScenarioTheme;
  educational_category: ShakerzEducationalCategory;
  objective: string;

  clickable_targets: ShakerzClickableTarget[];
  environment_reactions: ShakerzEnvironmentReaction[];
  character_reactions?: ShakerzCharacterReaction[];
  pet_reactions?: ShakerzPetReaction[];

  target_spawn_config: ShakerzSpawnConfig;
  assist_overrides?: Partial<ShakerzAssistSettings>;

  xp_value: number;
  difficulty: "easy" | "medium" | "hard";
};

type ShakerzClickableTarget = {
  id: string;
  label: string;
  correct: boolean;
  category?: string;
  target_type?:
    | "letter"
    | "number"
    | "word"
    | "shape"
    | "color"
    | "fraction"
    | "grammar"
    | "science"
    | "coding"
    | "claim_evidence_reasoning";
};

type ShakerzEnvironmentReaction =
  | "tent_wobble"
  | "tent_tilt_recover"
  | "picnic_items_bounce"
  | "dog_runs_circles"
  | "books_slide"
  | "campfire_flicker_safe"
  | "character_drops_map"
  | "dishes_wobble"
  | "birds_flutter"
  | "sign_tilt"
  | "chair_tips_gently"
  | "robot_stabilizes_object"
  | "plant_wiggle"
  | "lantern_sway";

type ShakerzCharacterReaction =
  | "look_around_confused"
  | "shrug"
  | "adjust_tent"
  | "catch_falling_object"
  | "run_after_rolling_item"
  | "fix_tilted_sign"
  | "wave_arms_dramatically"
  | "continue_day";

type ShakerzPetReaction =
  | "dog_barks_playfully"
  | "dog_runs_circles"
  | "dog_chases_ball"
  | "bird_flutters"
  | "robot_helper_chirps";

type ShakerzEducationalCategory =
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
  | "coding_steps"
  | "claim_evidence_reasoning";

type ShakerzSpawnConfig = {
  spawnIntervalMs: number;
  targetLifetimeMs: number;
  simultaneousTargetLimit: number;
  targetSize: "large" | "medium" | "small";
  distractorRatio: number;
  allowMovingTargets?: boolean;
  avoidCharacterOverlap: boolean;
  avoidUiOverlap: boolean;
};
```

Example Grade 2 scenario:

```ts
const gradeTwoCampsiteScenario: ShakerzScenario = {
  id: "grade-2-campsite-nouns",
  grade_level: 2,
  scenario_type: "campsite",
  educational_category: "nouns",
  objective: "Click all the nouns.",
  clickable_targets: [
    { id: "target-tent", label: "tent", correct: true, category: "noun", target_type: "grammar" },
    { id: "target-run", label: "run", correct: false, category: "verb", target_type: "grammar" },
    { id: "target-dog", label: "dog", correct: true, category: "noun", target_type: "grammar" },
    { id: "target-map", label: "map", correct: true, category: "noun", target_type: "grammar" }
  ],
  environment_reactions: [
    "tent_wobble",
    "picnic_items_bounce",
    "sign_tilt"
  ],
  character_reactions: [
    "look_around_confused",
    "shrug",
    "adjust_tent"
  ],
  pet_reactions: [
    "dog_barks_playfully",
    "dog_runs_circles"
  ],
  target_spawn_config: {
    spawnIntervalMs: 1600,
    targetLifetimeMs: 4500,
    simultaneousTargetLimit: 2,
    targetSize: "medium",
    distractorRatio: 0.35,
    avoidCharacterOverlap: true,
    avoidUiOverlap: true
  },
  xp_value: 20,
  difficulty: "easy"
};
```

Example Grade 5 scenario:

```ts
const gradeFiveScienceLabScenario: ShakerzScenario = {
  id: "grade-5-science-equivalent-values",
  grade_level: 5,
  scenario_type: "science_lab",
  educational_category: "fractions",
  objective: "Click all equivalent values.",
  clickable_targets: [
    { id: "target-0-5", label: "0.5", correct: true, category: "equivalent", target_type: "fraction" },
    { id: "target-1-2", label: "1/2", correct: true, category: "equivalent", target_type: "fraction" },
    { id: "target-1-3", label: "1/3", correct: false, category: "not_equivalent", target_type: "fraction" }
  ],
  environment_reactions: [
    "books_slide",
    "robot_stabilizes_object",
    "plant_wiggle"
  ],
  character_reactions: [
    "catch_falling_object",
    "look_around_confused"
  ],
  pet_reactions: [
    "robot_helper_chirps"
  ],
  target_spawn_config: {
    spawnIntervalMs: 1100,
    targetLifetimeMs: 3200,
    simultaneousTargetLimit: 3,
    targetSize: "small",
    distractorRatio: 0.45,
    avoidCharacterOverlap: true,
    avoidUiOverlap: true
  },
  xp_value: 35,
  difficulty: "medium"
};
```

---

## Educational Click Target System

The click zones should not always be generic circles.

They can contain dynamically rendered:

```text
letters
words
numbers
symbols
shapes
colors
fractions
grammar concepts
science vocabulary
coding sequence steps
claim/evidence/reasoning markers
```

Important rule:

```text
Target containers, rings, and icons may be static assets.
Educational labels should be rendered dynamically by code.
Do not bake fixed educational answers into background or sprite assets.
```

Targets should:

```text
appear naturally in the environment
remain readable
support touch and mouse
support trackpads
gently pulse or highlight
avoid critical UI overlap
avoid fully obscuring key character when possible
```

Avoid:

```text
flashing targets
tiny click zones
overwhelming clutter
danger-symbol targets
coin-like targets
combat reticles
```

Movement should:

```text
remain predictable
stay accessible
be disabled or reduced if assist settings require it
```

---

## Target State Model

Recommended target state:

```ts
type ShakerzTargetState = {
  id: string;
  label: string;
  category: string;
  isCorrect: boolean;
  position: { x: number; y: number };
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
  spawnedAtMs: number;
  lifetimeMs: number;
};
```

---

## Target Spawn Flow

Implement or refine:

```text
scenario setup active
→ spawn timer starts
→ select target location
→ check target does not obscure key UI or character
→ render click target
→ render shake-zone ring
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
```

---

## Click Validation Flow

When a student clicks or taps:

```text
capture click coordinates
check if click intersects active target
ignore disabled or completed targets
determine target_id
check current educational objective
determine whether target is correct
update reaction time
update total clicks
update correct clicks
update missed clicks
update accuracy
update current streak
update best streak
update combo chain
update targets completed
```

### Correct Click

If correct:

```text
show target complete ring
show lime success pulse
show warm gold click burst
award click XP tick if supported
increment current streak
increment combo chain
mark target complete
trigger safe tremor event
send to tiny-world tremor reaction branch
```

Student-facing copy:

```text
Nice click!
Correct target!
Great focus!
Keep the chain going!
```

### Incorrect Click, Empty Click, or Timeout

If incorrect, empty, inactive, or timed out:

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
Try the next target.
Almost — look for the correct one.
New opportunity — keep going!
Look for the target that matches the objective.
```

Avoid:

```text
Wrong
Failed
Bad Click
Bad clicker
Game Over
You Lost
red X
buzzer visuals
shame-based feedback
```

Important:

```text
No XP deduction for retries.
Misses are retry opportunities, not failure moments.
```

---

## Tremor System

The “earthquake” effect should be:

```text
playful and controlled
```

Use:

```text
gentle wobble
object bounce
environmental sway
soft ground ripple
tiny dust puff
tiny camera shake
```

Avoid:

```text
violent screen shaking
seizure-risk flashing
aggressive movement
cracked ground
collapse effects
injury
panic
danger visuals
fire
explosions
destruction
```

### Safe Tremor Reaction Branch

Correct target clicked:

```text
safe tremor event starts
→ choose reaction intensity based on combo and assist settings
→ apply gentle screen wobble only if Reduced Motion is off
→ show soft ground ripple
→ show tiny dust puff
→ trigger one or more prop reactions
→ trigger one character / pet / helper reaction
→ return to target spawning or progress check
```

### Reduced Motion

If Reduced Motion is on:

```text
no screen wobble
minimal prop motion
static tremor marker
object glow
small ripple
no violent or repeated motion
```

---

## Character Reaction System

Characters should react:

```text
humorously
safely
expressively
briefly
recoverably
```

Allowed reactions:

```text
looks around confused
catches falling object
runs after rolling item
shrugs
fixes tilted sign
adjusts tent
waves arms dramatically
continues walking
continues daily task
```

Characters should never:

```text
appear injured
cry
panic severely
be harmed
look terrified
blame the player
act like a victim
```

The character reaction should feel like:

```text
cartoon slapstick-lite
safe environmental comedy
surprise → recover → continue
```

Not:

```text
torment
harm
fear
distress
cruelty
```

---

## Pet / Helper Reaction System

Pets and helpers may react playfully.

Allowed reactions:

```text
small dog barks playfully
small dog runs in circles
small dog chases ball
small dog looks surprised
bird hops
bird flutters
tiny robot helper steadies object
tiny robot helper looks startled and recovers
```

Avoid:

```text
pet injury
pet fear
pet crying
animal distress
panic behavior
danger behavior
```

---

## Prop Reaction System

Allowed prop reactions:

```text
tent wobbles
tent tilts and recovers
picnic items bounce
doghouse shakes gently
books slide
campfire flickers safely
character drops map
dishes wobble
birds flutter
sign tilts
chair tips gently and recovers
plant wiggles
lantern sways
ball rolls
map flutters
```

Avoid:

```text
breaking
shattering
burning
exploding
dangerous collapse
flying debris
falling onto character
crushed objects
```

Every prop reaction should recover or remain harmless.

---

## Combo / Streak System

Reward:

```text
accurate clicks
educational mastery
reaction timing
consistent focus
visual tracking
low hint usage
scenario completion
```

Examples:

```text
Tremor Chain
Stability Combo
Reaction Streak
Focus Streak
Target Mastery
No-Hint Streak
```

Combo visuals:

```text
environment livens up
stars sparkle
scene becomes slightly more colorful
tiny world reacts positively
combo badge pulses
scenario progress updates
```

Avoid:

```text
arcade overload
aggressive flashing
casino effects
coin showers
public ranking
leaderboard jump
```

---

## Grade-Based Difficulty

Use grade context to select educational complexity.

### Kindergarten

Use:

```text
large targets
simple shapes
simple colors
simple letters
simple numbers
very slow spawning
very soft tremors
few simultaneous targets
large click areas
minimal distractors
no timer pressure where possible
```

Examples:

```text
Click all red circles.
Click the letter A.
Click the number 3.
Click the triangle.
```

### 1st Grade

Use:

```text
simple words
sight words
beginning sounds
easy number recognition
simple vowels
large targets
slow spawning
```

Examples:

```text
Click the word “cat.”
Click all vowels.
Click the beginning sound.
```

### 2nd Grade

Use:

```text
nouns
verbs
simple equations
vocabulary
sequencing clicks
medium targets
moderate pacing
some distractors
```

Examples:

```text
Click all nouns.
Click the answer to 4 + 3.
Click all verbs.
```

### 3rd Grade

Use:

```text
multiplication
grammar categories
science vocabulary
moderate speed
category recognition
more distractors
```

Examples:

```text
Click all adjectives.
Click all multiples of 5.
Click the science word.
```

### 4th Grade

Use:

```text
fractions
decimals
advanced vocabulary
inference clues
faster reactions
smaller targets where appropriate
```

Examples:

```text
Click equivalent fractions.
Click the strongest evidence clue.
Click the decimal that matches the fraction.
```

### 5th Grade

Use:

```text
advanced educational targeting
coding terms
math/science terms
multi-step click sequences
claim/evidence/reasoning
faster challenge pacing if assist allows
```

Examples:

```text
Click variable → equation → answer.
Click claim → evidence → reasoning.
Click the coding steps in order.
```

The visual style should remain polished and should not feel babyish for older students.

---

## Round Structure

Default round can be:

```text
60–90 seconds
```

Or:

```text
complete scenario objectives
```

Include:

```text
Start
Pause
Resume
Reset Scenario
Replay Scenario where supported
Next Scenario
End Scenario
Round Summary
```

Avoid time pressure for K–1 where possible, or allow Practice Without Timer.

---

## Feedback Design

### Correct

```text
target reacts
target complete ring appears
environment wobbles gently
character reacts humorously
XP awarded
combo/streak updates
soft sparkle/chime
```

### Incorrect

```text
subtle cue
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
new opportunities appear
accuracy updates quietly
no failure stamp
```

Avoid:

```text
game-over punishment
harsh reset loops
red X
failure buzzer
shame-based feedback
```

---

## XP and Progression

Use competency XP, not currency.

Award XP for:

```text
correct clicks
educational accuracy
combo streaks
scenario completion
low mistake count
improvement over previous sessions
new personal best
educational category mastery
reaction speed improvement
```

Do not deduct XP.

Example XP:

```text
correct target: 5 XP
combo bonus: 10 XP
scenario completion: 20 XP
high accuracy bonus: 15 XP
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
type ShakerzRoundStats = {
  targets_completed: number;
  correct_clicks: number;
  missed_clicks: number;
  total_clicks: number;
  click_accuracy: number;
  average_reaction_time_ms: number;
  reaction_speed?: number;
  best_streak: number;
  combo_chain_length: number;
  scenarios_completed: number;
  educational_mastery?: number;
  assist_mode_used?: boolean;
  grade_level?: string;
  objective_types_mastered?: string[];
  reaction_events_triggered?: number;
  reduced_motion_used?: boolean;
};
```

Recommended round result:

```ts
type ShakerzRoundResult = {
  game_key: "shakerz";
  grade_level?: string;
  xp_earned: number;
  accuracy?: number;
  total_correct: number;
  total_attempts: number;
  best_streak: number;
  game_specific_stats: ShakerzRoundStats;
};
```

---

## Supabase Integration

Use existing logged-in user profile and existing helper functions where possible.

Existing or expected helpers may include:

```text
getUserGameProgress(userId, "shakerz")
saveUserGameProgress(userId, "shakerz", progressData)
awardXP(userId, "shakerz", amount, reason)
calculateLevelFromXP(xp)
```

Save after each completed round:

```text
user_id
game_key: shakerz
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
mastered_categories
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
first_scenario_completed
tremor_master
tiny_world_helper
reaction_specialist
educational_explorer
shakerz_master_level_1
focus_streak_builder
target_master
no_hint_shaker
```

Do not build a new achievement system if one already exists.

---

## Accessibility and Assist Controls

Required:

```text
large readable targets
high contrast mode
reduced motion support
sound toggle
mute option
touch-friendly targets
trackpad-friendly targets
avoid rapid flashing
avoid violent shaking
avoid time pressure for K–1
visual feedback that does not rely only on color
click targets that are not too small
keyboard navigable menus where applicable
```

Assist options:

```text
larger targets
slower spawning
simplified educational categories
reduced motion
target highlighting
reduced simultaneous targets
high contrast
sound
visual support
touch-friendly targets
practice without timer
```

Assist setting effects:

```text
Larger Targets → increase click target size and hit radius
Slower Spawning → increase target lifetime and spawn interval
Simplified Categories → reduce distractors and simplify objective language
Reduced Motion → remove screen wobble and replace with static markers/glow
Target Highlight → strengthen correct target ring or category cue
Fewer Targets → lower simultaneous target limit
High Contrast → strengthen outlines, text containers, target-background separation
Touch-Friendly Targets → increase spacing and hit radius
Practice Without Timer → disable or soften target lifetime pressure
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

Use the Shakerz animation notes.

Core expectations:

```text
dynamic targets are clear
click opportunities are readable
hover/focus states are visible
correct clicks feel satisfying
missed clicks feel recoverable
safe tremor reactions are playful
props react without destruction
characters and pets are never harmed
combo/streak feedback is rewarding but not currency-like
scenario progress is clear
reduced motion replaces wobble with static support
high contrast improves readability
pause/reset/replay behave predictably
shared systems are not duplicated
guardrails are preserved
```

Avoid:

```text
violent screen shake
disaster collapse
injury reactions
panic animations
crying animations
fire
explosions
dark humor
harsh red warning flashes
destruction-heavy visuals
```

---

## Sound Design

Use placeholder sound hooks only if actual audio assets are unavailable.

Allowed sounds:

```text
soft click pops
friendly target chimes
gentle tiny-world tremor bumps
playful prop wobble sounds
cheerful pet reactions
light combo sparkles
supportive retry shimmers
safe mini celebration chimes
playful cartoon ambience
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
combat sounds
weapon sounds
coin sounds
cash register sounds
casino sounds
jackpot sounds
slot-machine sounds
loot chest sounds
failure buzzer
sad trombone
shame sounds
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

Do not build a complex physics engine.

Do not build a real earthquake simulation.

Do not build destruction mechanics.

Keep code modular and easy to extend.

Recommended architecture:

```text
ShakerzGame
TinyWorldEnvironment
ScenarioEngine
ScenarioObjectivePanel
ClickTarget
ShakeZoneRing
TargetSpawnLayer
TremorEffectSystem
CharacterReactionController
PetReactionController
PropReactionController
ComboTracker
ShakerzAssistAdapter
RoundSummaryAdapter
useShakerzEngine
useShakerzScenario
useShakerzTargets
useShakerzClickValidation
useShakerzReactions
useShakerzStats
```

Only create these components if they fit the existing repo structure.

If existing shared components already cover some responsibilities, reuse them.

---

## MVP Scope

MVP should include:

```text
/gaming/shakerz route
Gaming Hub card
grade-based scenario dataset
reusable scenario architecture
tiny-world play environment
educational objective panel
dynamic educational click-target system
shake-zone target rings
mouse / trackpad / touch click handling
target hit detection
correct / incorrect validation
target spawn timer
target lifetime timer where appropriate
safe tremor animation
prop reaction callbacks
character reaction callbacks
pet/helper reaction callbacks if practical
combo and streak tracking
scenario progress tracking
XP awarding
round summary
Supabase save attempt
fail-soft save copy
assist settings consumption
reduced motion support
high contrast support
sound hooks or safe stubs
```

Recommended first scenario/objective types:

```text
campsite nouns
park colors/shapes
backyard even numbers
science lab fractions
observatory vocabulary
tiny town sight words
```

Do not overbuild:

```text
real earthquake simulation
complex physics
destruction mechanics
ragdoll behavior
camera trauma effects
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
treasure reward economy
public leaderboard
ranking
chat
messaging
ads
combat UI
weapons
enemies
realistic earthquake disaster
collapsed buildings
broken homes
injury
crying
panic
fear-based reactions
destruction-heavy visuals
fire
explosions
danger signs
harsh red failure UI
violent screen-shake visuals
scary disaster lighting
dark humor
Game Over failure screen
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

* [ ] `/gaming/shakerz` loads.
* [ ] Shakerz card appears on Gaming Hub.
* [ ] Back to Gaming works.
* [ ] Shared Game Shell is used where available.
* [ ] No duplicate shared UI appears.

### Grade Difficulty

* [ ] Grade selector changes educational complexity.
* [ ] Kindergarten uses simple large targets.
* [ ] 1st grade uses simple words, sight words, vowels, or easy number recognition.
* [ ] 2nd grade uses nouns/verbs, simple equations, vocabulary, or sequencing clicks.
* [ ] 3rd grade uses multiplication, grammar categories, science vocabulary, or moderate speed.
* [ ] 4th grade uses fractions/decimals, advanced vocabulary, or inference clues.
* [ ] 5th grade uses advanced educational targeting, coding/math/science terms, or multi-step click sequences.
* [ ] Older-grade UI feels polished and not babyish.
* [ ] Younger-grade UI remains friendly and accessible.

### Target System

* [ ] Educational target labels render dynamically.
* [ ] Click targets spawn in readable locations.
* [ ] Click targets avoid critical UI.
* [ ] Click targets avoid fully covering key character when practical.
* [ ] Click targeting works reliably.
* [ ] Mouse input works.
* [ ] Trackpad input works.
* [ ] Touch input works where implemented.
* [ ] Large target mode works or is safely stubbed.
* [ ] Small advanced targets remain accessible.
* [ ] Target hover/focus state is visible.
* [ ] Target timeout fades softly if enabled.
* [ ] Fixed educational answers are not baked into art.

### Click Validation

* [ ] Correct target clicks register correctly.
* [ ] Incorrect target clicks are handled gently.
* [ ] Empty clicks are handled safely.
* [ ] Missed targets fade softly.
* [ ] Accuracy updates.
* [ ] Reaction time updates.
* [ ] Best streak updates.
* [ ] Combo chain updates.
* [ ] XP is awarded.
* [ ] XP is not deducted for retries.

### Tremor / Reactions

* [ ] Correct clicks trigger safe tremor reactions.
* [ ] Tremor effects remain gentle and readable.
* [ ] Screen wobble is not violent.
* [ ] Reduced Motion removes or minimizes wobble.
* [ ] Props wobble, tilt, bounce, roll, or recover safely.
* [ ] Character reactions feel playful and safe.
* [ ] Pet/helper reactions feel cheerful and safe.
* [ ] No injury appears.
* [ ] No crying appears.
* [ ] No panic appears.
* [ ] No destruction appears.
* [ ] No realistic disaster appears.

### Combo / Progress

* [ ] Combo system functions smoothly.
* [ ] Scenario progress updates.
* [ ] Scenario completes correctly.
* [ ] Combo visuals are not casino-like.
* [ ] No coins/gems/cash are shown.

### XP / Summary / Save

* [ ] Correct clicks can award XP.
* [ ] Combo streaks can award XP.
* [ ] Scenario completion can award XP.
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
* [ ] Slower Spawning works or is safely stubbed.
* [ ] Simplified Categories works or is safely stubbed.
* [ ] Target Highlight works or is safely stubbed.
* [ ] Fewer Targets works or is safely stubbed.
* [ ] Touch-Friendly Targets works or is safely stubbed.
* [ ] Practice Without Timer works or is safely stubbed.
* [ ] Avoids time pressure for K–1.
* [ ] Visual feedback does not rely only on sound.
* [ ] Assist options do not shame the student.

### Sound

* [ ] Sounds are optional.
* [ ] Sound toggle mutes Shakerz sounds.
* [ ] No coin sounds.
* [ ] No cash register sounds.
* [ ] No casino sounds.
* [ ] No slot-machine sounds.
* [ ] No loud buzzer.
* [ ] No failure/shame sounds.
* [ ] No real earthquake rumble.
* [ ] No disaster sounds.
* [ ] No panic sounds.
* [ ] No crying sounds.
* [ ] No injury sounds.
* [ ] No fire/explosion sounds.
* [ ] No combat/weapon sounds.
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
* [ ] No realistic earthquake disaster.
* [ ] No collapsed buildings.
* [ ] No broken homes.
* [ ] No injury.
* [ ] No crying.
* [ ] No panic.
* [ ] No fear-based reactions.
* [ ] No destruction-heavy visuals.
* [ ] No fire/explosions.
* [ ] No danger signs.
* [ ] No harsh red failure UI.
* [ ] No violent screen-shake visuals.
* [ ] No scary disaster lighting.
* [ ] No dark humor.
* [ ] No Game Over failure screen.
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

Deliver a working or refined Shakerz MVP that:

```text
loads at /gaming/shakerz
appears in the Gaming Hub
uses the shared game architecture
uses shared assist controls
uses shared XP / Round Summary
uses Supabase save helpers if available
supports grade-adjusted educational click targets
supports dynamic target spawning
supports mouse / trackpad / touch click validation
supports safe shake-zone target behavior
supports gentle tremor reactions
supports safe prop reactions
supports safe character and pet/helper reactions
supports combo and streak tracking
supports scenario progress
supports missed-target gentle retry
tracks click accuracy, reaction speed, targets completed, best streak, combo chain length, scenarios completed, educational mastery, and assist use
awards XP as educational progress
supports reduced motion, high contrast, larger targets, slower spawning, simplified categories, target highlighting, fewer targets, touch-friendly targets, practice without timer, and sound toggle where practical
saves progress fail-soft
avoids monetization, social comparison, combat, realistic disaster, destruction, harm, dark humor, and shame-based feedback
```

Prioritize:

```text
playful educational interaction
safe environmental humor
readable target recognition
responsive click precision
accessibility
maintainability
reusable scenario architecture
```

Over:

```text
destruction humor
punishment mechanics
violent effects
chaotic screen shaking
realistic earthquake simulation
complex physics
public scoring
unnecessary new systems
```

```
```
