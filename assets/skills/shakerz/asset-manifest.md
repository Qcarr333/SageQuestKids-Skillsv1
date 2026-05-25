````markdown
# Shakerz Asset Manifest

**Game:** Shakerz  
**Module:** Sage Quest Kids – Skills  
**Asset Folder:** `/assets/skills/shakerz/`  
**Purpose:** Define the Shakerz visual/reference assets used to guide Codex planning, implementation, gameplay refinement, UI behavior, interaction logic, animation, sound, accessibility, and guardrails.

---

## 1. Game Direction

Shakerz is a **K–5 educational mouse-click precision, reaction timing, target acquisition, visual tracking, focus, and educational recognition game**.

Students interact with a playful miniature world by:

- reading a grade-based educational objective
- watching dynamic educational click targets appear
- clicking correct shake-zone targets
- triggering harmless tiny-world tremor reactions
- watching props wobble, bounce, tilt, or recover
- seeing tiny characters and pets react safely and humorously
- building click accuracy, reaction speed, streaks, and scenario progress
- receiving gentle retry feedback when they miss
- completing scenario objectives
- earning XP through educational progress

Shakerz should feel like:

```text
a playful tiny-world click-training game
a safe environmental humor simulator
a miniature-world reaction playground
a target-recognition and visual-tracking skill game
a bright K–5 edtech click-precision activity
````

Shakerz should **not** feel like:

```text
a realistic earthquake disaster simulator
a harm-the-character game
a destruction game
a combat game
a dark humor game
a music/rhythm studio game
a punishment-based failure test
```

Core methodology:

```text
Load scenario
→ Show educational objective
→ Spawn dynamic click targets
→ Student clicks target
→ Validate click
→ Trigger safe tremor reaction if correct
→ Update combo / accuracy / progress
→ Gentle retry if missed
→ Complete scenario
→ Show summary
→ Save progress fail-soft
```

---

## 2. Active Folder Structure

Expected Shakerz asset folder:

```text
/assets/skills/shakerz/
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

```text
/assets/skills/shakerz/reference/README.md
/assets/skills/shakerz/reference/background-draft.png
/assets/skills/shakerz/reference/sprite-sheet-draft.png
/assets/skills/shakerz/reference/ui-state-sheet-draft.png
/assets/skills/shakerz/reference/interaction-state-diagram-draft.png
/assets/skills/shakerz/reference/click-target-reference.png
/assets/skills/shakerz/reference/shake-zone-reference.png
/assets/skills/shakerz/reference/tremor-reaction-reference.png
/assets/skills/shakerz/reference/character-reaction-reference.png
/assets/skills/shakerz/reference/pet-reaction-reference.png
/assets/skills/shakerz/reference/prop-reaction-reference.png
/assets/skills/shakerz/reference/reduced-motion-reference.png
/assets/skills/shakerz/reference/assist-controls-reference.png
```

---

## 3. Active Asset Inventory

| Asset                           | Status      | Purpose                                                                                                                                                                    |
| ------------------------------- | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `background.png`                | Required    | Bright miniature-world campsite/park/backyard environment                                                                                                                  |
| `sprite-sheet.png`              | Required    | Transparent gameplay assets for targets, shake zones, tremor effects, character reactions, pet/helper reactions, props, scenario markers, assist icons, and progress icons |
| `ui-state-sheet.png`            | Required    | Visual reference for Shakerz screen states                                                                                                                                 |
| `interaction-state-diagram.png` | Required    | State-machine / implementation flow for target spawning, click validation, tremor reactions, progress, retry, assist, summary, and save behavior                           |
| `asset-manifest.md`             | Required    | Source-of-truth asset usage, rules, and constraints                                                                                                                        |
| `animation-notes.md`            | Required    | Defines target spawn, click feedback, tremor, prop/character reaction, reduced-motion, and assist animation behavior                                                       |
| `sound-notes.md`                | Required    | Defines safe tiny-world click/tremor audio hooks and mute behavior                                                                                                         |
| `/reference/README.md`          | Recommended | Explains drafts, alternate designs, and supporting references                                                                                                              |

---

## 4. Source-of-Truth Priority

Codex should prioritize:

1. existing codebase structure
2. existing Shared Game Shell behavior
3. existing Accessibility / Assist Controls behavior
4. existing XP / Round Summary System behavior
5. existing Supabase Progress Layer behavior
6. initial build prompt / markdown spec
7. Shakerz asset manifest
8. interaction-state diagram
9. UI state sheet
10. sprite sheet
11. background image
12. animation notes
13. sound notes
14. reference folder

If there is conflict between assets and written specs, prioritize the written specs, especially:

```text
tiny-world educational click training
dynamic educational targets
shake-zone target rings
safe tremor reactions
harmless environmental humor
no character harm
gentle retry
reduced motion support
no disaster/destruction framing
```

---

## 5. `background.png`

### File Path

```text
/assets/skills/shakerz/background.png
```

### Purpose

The background establishes the Shakerz world, mood, color palette, and readability zones.

### Visual Direction

Shakerz should feel like:

```text
a bright miniature-world campsite / park / backyard
a playful tiny-world environment
a safe place for silly tremor reactions
a readable click-training playfield
a premium K–5 edtech skill game
```

### Required Background Qualities

The background should support:

```text
dynamic educational click targets
dynamic shake-zone rings
target labels rendered by code
combo indicators
gentle tremor effects
character reactions
pet/helper reactions
environmental prop reactions
objective panels
assist prompts
progress overlays
```

The background may include:

```text
open sandy or grassy central play area
tiny campsite elements
small tent
picnic blanket
tiny path
blank signpost
small bushes
soft trees
pebble path
tiny table
small dog area
camping or garden items
wobble-prone props
cheerful miniature-world details
```

### Background Should Avoid

```text
baked-in UI
title text
readable labels
readable words
fixed click targets
fixed educational answers
full gameplay panel
characters blocking the main gameplay area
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
harsh red warning visuals
violent screen-shake visuals
scary disaster lighting
dark humor
coins
gems
cash
store/shop imagery
leaderboards
chat
combat UI
weapons
enemies
```

### Gameplay Zones

Recommended layout zones:

```text
Top 15–20%:
Shared Game Shell top bar placement

Middle 60%:
main tiny-world play area for click targets, shake-zone rings, character movement, props, tremor reactions, educational labels, combo feedback, and scenario reactions

Bottom 20–25%:
objective panel, assist prompts, progress strip, scenario instructions, or gentle retry copy
```

---

## 6. `sprite-sheet.png`

### File Path

```text
/assets/skills/shakerz/sprite-sheet.png
```

### Purpose

The sprite sheet provides isolated reusable Shakerz gameplay assets on a transparent background.

It should support:

```text
educational click targets
shake-zone targets
tremor / wobble effects
tiny character reactions
pet/helper reactions
environment props
scenario markers
educational category icons
combo / streak feedback
correct / retry feedback
assist icons
progress icons
```

### Required Asset Groups

#### 6.1 Educational Click Target Assets

Include:

```text
default click target
correct click target
active click target
hover click target
missed click target
retry click target
combo click target
large beginner target
small advanced target
high-contrast target
```

Rules:

```text
Targets should be rounded, readable, friendly, and suitable for dynamically rendered letters, words, numbers, shapes, fractions, grammar concepts, or science vocabulary.
Do not bake readable educational labels into the sprite.
```

#### 6.2 Shake-Zone / Tremor Target Assets

Include:

```text
gentle shake-zone ring
active shake-zone ring
tremor-ready target
tremor-triggered target
soft pulse target
wobble target
focus glow target
warm gold target highlight
cyan tracking target
```

Visual rules:

```text
warm gold = click opportunity
cyan = focus / hover
lime = correct
soft purple = retry
no harsh red warning visuals
```

#### 6.3 Tremor / Wobble Effect Assets

Include:

```text
soft wobble lines
gentle ground ripple
tiny dust puff
cartoon bounce cue
tilt motion cue
mini shake wave
safe tremor pulse
object sway arc
soft vibration trail
reduced-motion static tremor marker
```

These should feel like harmless cartoon wobble effects.

Avoid:

```text
cracked ground
collapsing structures
fire
explosions
injury effects
danger symbols
violent shake visuals
```

#### 6.4 Tiny Character Reaction Assets

Include:

```text
tiny walker neutral
tiny walker surprised
tiny walker looking around
tiny walker shrugging
tiny walker fixing object
tiny walker chasing rolling item
tiny camper adjusting tent
tiny helper waving arms dramatically
tiny scientist checking table
tiny gardener steadying pot
tiny explorer holding map
```

Allowed emotional tones:

```text
surprised
curious
confused
silly
improvising
recovering
continuing their day
```

Avoid:

```text
injury
crying
panic
fear
harm
cruelty
terror
anger at the player
```

#### 6.5 Pet / Helper Reaction Assets

Include:

```text
small dog idle
small dog barking playfully
small dog running in circles
small dog chasing ball
small dog looking surprised
small bird hop
small bird flutter
tiny robot helper startled
tiny robot helper stabilizing object
```

Pets and helpers should feel cheerful, safe, and playful.

#### 6.6 Environment Prop Assets

Include:

```text
small tent
tent wobble state
tent tilted state
picnic blanket
picnic basket
wobbling cup
rolling ball
tiny table
table wobble state
chair tilt state
signpost blank
signpost tilted
map
map dropped
books stack
books sliding
garden pot
pot wobble state
watering can
lantern
camping backpack
small bridge piece
tiny crate
soft bush
pebble cluster
```

Allowed prop reactions:

```text
wobble
bounce
tilt
slide
roll
flutter
sway
puff
recover
```

Avoid prop reactions that show:

```text
breaking
shattering
burning
exploding
dangerous collapse
```

#### 6.7 Scenario Marker Assets

Include:

```text
campsite marker
park marker
backyard marker
science lab marker
beach picnic marker
observatory marker
garden marker
jungle camp marker
tiny town marker
tiny space station marker
```

These should be symbolic miniature-world scenario icons without readable text.

#### 6.8 Educational Category Target Icons

Include:

```text
letter target icon
number target icon
word target icon
shape target icon
color target icon
noun target icon
verb target icon
math target icon
fraction target icon
science word target icon
coding sequence target icon
claim-evidence-reasoning target icon
```

Rules:

```text
These should be symbolic target containers only.
Do not bake readable text labels into the sprite.
Actual educational text should be rendered dynamically by code.
```

#### 6.9 Combo / Streak Feedback Assets

Include:

```text
tremor chain icon
reaction streak icon
focus streak icon
accuracy sparkle
combo pulse
stability combo glow
scenario progress sparkle
best streak star
soft celebration burst
tiny world livens-up glow
```

These should reward accuracy, focus, and educational mastery.

Avoid:

```text
coins
gems
cash
jackpot
loot chest
slot-machine effects
public ranking badges
```

#### 6.10 Correct / Retry Feedback Assets

Include:

```text
correct click sparkle
target complete ring
soft success pulse
gentle retry shimmer
missed target fade
try-again pulse
hint glow
target reveal glow
soft neutral timeout fade
```

Incorrect feedback should be gentle and recoverable.

Avoid:

```text
red X
failure stamp
buzzer visual
danger warning
Game Over badge
```

#### 6.11 Assist / Accessibility Helper Assets

Include:

```text
larger targets icon
slower spawning icon
simplified categories icon
reduced motion icon
target highlight icon
fewer targets icon
high contrast icon
sound icon
visual support icon
touch-friendly targets icon
practice without timer icon
```

Assist should feel private and supportive, not remedial.

Avoid:

```text
Easy Mode
Weak Mode
Bad Clicker
Penalty
Remedial
```

#### 6.12 Progress / Game-Specific Icons

Include:

```text
click accuracy icon
reaction speed icon
target acquisition icon
visual tracking icon
focus icon
scenario completed icon
tiny world icon
educational mastery icon
combo chain icon
best streak icon
play again icon
return icon
```

Progress icons should communicate educational growth, not money or competition.

### Sprite Sheet Constraints

```text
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
no coins/gems/cash
no wallet/store/shop
no loot chest
no public leaderboard/ranking
no chat
no combat items
no weapons
no enemies
no realistic earthquake disaster
no collapsed buildings
no broken homes
no injury
no crying
no panic
no fear-based reactions
no destruction-heavy visuals
no fire
no explosions
no danger signs
no harsh red failure visuals
no violent screen-shake visuals
no scary disaster lighting
no dark humor
```

---

## 7. `ui-state-sheet.png`

### File Path

```text
/assets/skills/shakerz/ui-state-sheet.png
```

### Purpose

The UI state sheet shows the key Shakerz screen states for Codex planning and implementation.

It should reflect:

```text
educational click targets
shake-zone target rings
tiny-world scenario setup
safe tremor and wobble reactions
silly character and pet reactions
environmental prop reactions
correct click feedback
missed target / gentle retry feedback
combo and streak progress
grade-based educational objectives
assist controls
round summary
fail-soft save behavior
```

### Expected Panels

```text
Start / Ready State
Scenario Setup State
Educational Target Spawn State
Correct Click / Shake Trigger State
Tiny-World Tremor Reaction State
Combo / Scenario Progress State
Missed Target / Gentle Retry State
Assist / Reduced Motion State
Round Summary / Save State
```

### Core UI Rule

Shakerz should present:

```text
Ready → Scenario Setup → Target Spawn → Correct Click → Tremor Reaction → Progress → Gentle Retry → Assist → Summary
```

not:

```text
disaster → harm → panic → punish
```

### Core UI Elements

#### Scenario UI

```text
tiny-world play area
grade context
educational objective panel
scenario progress
accuracy
current streak / combo
XP earned this round
sound / assist / pause access from Shared Game Shell
```

#### Target UI

```text
educational click target
shake-zone ring
target label rendered dynamically
hover / focus state
correct target state
missed target state
timeout state
target complete ring
```

#### Reaction UI

```text
gentle screen wobble cue
soft ground ripple
tiny dust puff
tent wobble
picnic cup wobble
signpost tilt
dog running in circles
character looking around, shrugging, or fixing object
```

#### Feedback UI

```text
Nice click!
Correct target!
Great focus!
The tiny world wobbled!
That was silly — keep going!
Tremor Chain x3!
Great focus streak!
Try the next target.
Almost — look for the correct one.
New opportunity — keep going!
```

#### Summary UI

```text
Round Complete
XP Earned
Targets Completed
Click Accuracy
Reaction Speed
Best Streak
Combo Chain Length
Scenarios Completed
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

```text
/assets/skills/shakerz/interaction-state-diagram.png
```

### Purpose

The interaction-state diagram defines the Shakerz state machine.

It should guide Codex on:

```text
route entry
profile/progress loading
grade context
scenario generation
educational objective generation
dynamic target labels
target spawning
click input
click validation
correct click branch
safe tremor reaction branch
character/pet/prop reaction control
combo and scenario progress
missed target / gentle retry branch
hint / assist flow
pause/reset/replay
summary/save
cleanup
guardrails
```

### Required Flow Sections

```text
Route Entry / Setup Flow
Ready / Start Scenario Flow
Grade-Based Scenario Generation Flow
Educational Objective Flow
Target Spawn Flow
Click Input Flow
Click Validation Flow
Correct Click / Shake Trigger Branch
Tiny-World Tremor Reaction Branch
Character / Pet / Prop Reaction Controller
Combo / Scenario Progress Branch
Missed Target / Gentle Retry Branch
Hint / Assist Flow
Pause / Reset / Replay Flow
Scenario Complete / End Round Flow
Supabase Save / Fail-Soft Flow
Cleanup / Route Exit Flow
Guardrails Panel
```

---

## 9. Target Spawn System

Shakerz should support dynamic target spawning.

### Target Spawn Flow

```text
scenario setup active
spawn timer starts
select target location
check target does not obscure key UI or character
render click target
render shake-zone ring
start target pulse / focus glow
track spawn time
wait for click or timeout
```

### Target State Variables

Recommended variables:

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
    | "clicked_correct"
    | "clicked_incorrect"
    | "missed"
    | "timeout"
    | "complete";
  spawnedAtMs: number;
  lifetimeMs: number;
};
```

Recommended spawn config:

```ts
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

---

## 10. Educational Objective System

Educational targets should be dynamic and grade-based.

### Objective Types

Recommended objective types:

```ts
type ShakerzObjectiveType =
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
```

### Example Objectives

```text
Click all the nouns.
Click the even numbers.
Click the letter A.
Click the matching fraction.
Click claim → evidence → reasoning.
Look for the target that matches the objective.
```

### Rule

```text
Educational labels should be rendered dynamically by code, not baked into background art or static sprite assets.
```

---

## 11. Click Validation Rules

When a student clicks or taps, Shakerz should validate the click.

### Required Checks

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

### Incorrect Click or Empty Click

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

### Supportive Miss Copy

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

## 12. Safe Tremor Reaction System

Correct clicks may trigger safe tremor events.

### Safe Tremor Events May Include

```text
soft screen wobble
gentle ground ripple
tiny dust puff
object wobble
object bounce
object tilt
object slide
object roll
object flutter
character reaction
pet/helper reaction
```

### Prop Reactions

Allowed:

```text
tent wobbles
signpost tilts
cup bounces
ball rolls
map flutters
books slide gently
table wobbles
chair tilts
plant wiggles
lantern sways
```

Avoid:

```text
breaking
shattering
burning
exploding
dangerous collapse
```

### Character / Pet / Helper Reactions

Allowed emotional tones:

```text
surprised
curious
confused
silly
improvising
recovering
continuing their day
```

Allowed examples:

```text
tiny character looks around
tiny character shrugs
tiny camper adjusts tent
scientist steadies table
gardener steadies pot
dog runs in circles
bird flutters
robot helper stabilizes object
```

Disallowed:

```text
injury
crying
panic
terror
harm
cruelty
destruction
angry revenge
```

---

## 13. Scenario Themes

Recommended scenario themes:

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

### Scenario Requirements

Each scenario should include:

```text
a safe tiny-world play area
a scenario-appropriate character or helper
environment props that can wobble safely
click target spawn zones
clear central gameplay area
assist-compatible layout
reduced-motion fallback
```

---

## 14. Grade-Based Difficulty

### K–1

Use:

```text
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

```text
Click the letter A.
Click the number 3.
Click the red circle.
Click the triangle.
```

### 2nd–3rd

Use:

```text
nouns
verbs
simple equations
categories
medium targets
moderate pacing
some distractors
simple scenario objectives
```

Examples:

```text
Click all the nouns.
Click all the verbs.
Click the even numbers.
Click the correct answer to 4 + 3.
```

### 4th–5th

Use:

```text
fractions
evidence clues
science vocabulary
coding sequence steps
claim/evidence/reasoning
smaller targets
faster pacing if assist allows
more distractors
multi-step target order
```

Examples:

```text
Click the equivalent fraction.
Click the science term.
Click claim → evidence → reasoning.
Click the coding steps in order.
```

The visual style should remain polished and should not feel babyish for older students.

---

## 15. Game-Specific Stats

Shakerz should track stats for the shared XP / Round Summary System and Supabase Progress Layer.

Recommended stats:

```ts
type ShakerzRoundStats = {
  targets_completed: number;
  correct_clicks: number;
  missed_clicks: number;
  total_clicks: number;
  click_accuracy: number;
  average_reaction_time_ms: number;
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

## 16. Shared-System Integration

### Shared Game Shell Owns

```text
route wrapper
top bar
Back to Gaming
game title placement
grade context
XP display
accuracy
current streak / combo
scenario progress
sound control
assist access
pause control
pause modal
summary placement
save status placement where applicable
```

Do not create duplicate top bars.

### Shakerz Owns

```text
tiny-world environment
scenario engine
educational objective generation
dynamic educational target labels
educational click targets
shake-zone targets
target spawning behavior
click validation
tremor effect system
environment prop reactions
character reaction controller
pet/helper reactions
combo tracker
scenario progress
game-specific stats
```

### Accessibility / Assist Controls Owns

```text
Larger Targets
Slower Spawning
Simplified Categories
Reduced Motion
Target Highlight
Fewer Targets
High Contrast
Sound
Visual Support
Touch-Friendly Targets
Practice Without Timer
```

### XP / Round Summary System Owns

```text
Round Complete
XP Earned
Targets Completed
Click Accuracy
Reaction Speed
Best Streak
Combo Chain Length
Scenarios Completed
Educational Mastery
Average Response Time
Assist Used
Level Progress
Play Again
Return to Gaming
Save Status
```

### Supabase Progress Layer Owns

```text
progress loading
round result saving
game_specific_stats persistence
sync-later fail-soft behavior
```

---

## 17. Accessibility Rules

Shakerz should support or safely stub:

```text
larger targets
slower spawning
simplified categories
reduced motion
target highlight
fewer targets
high contrast
sound on/off
visual support
touch-friendly targets
practice without timer
```

### Reduced Motion

Reduced Motion should:

```text
disable or minimize screen wobble
replace tremor effects with static tremor marker
use object glow instead of shake
reduce dust puffs and movement trails
avoid repeated bounce loops
keep target feedback clear
```

Reduced Motion should not make the game harder.

### High Contrast

High Contrast should:

```text
increase target outlines
increase shake-zone ring clarity
increase correct / retry distinction
increase objective panel readability
increase hover/focus state clarity
increase click target contrast against scene
avoid relying only on color
```

### Touch-Friendly Targets

Touch-Friendly Targets should:

```text
increase click target size
increase spacing between targets
increase hit radius
reduce simultaneous targets if needed
avoid tiny targets for young students
```

---

## 18. Feedback Language Rules

Use supportive copy:

```text
Ready to shake up a tiny world?
Click the right targets and watch the scene react.
Click all the correct targets.
Nice click!
Correct target!
Great focus!
Keep the chain going!
The tiny world wobbled!
That was silly — keep going!
Tremor Chain x3!
Great focus streak!
Try the next target.
Almost — look for the correct one.
New opportunity — keep going!
Look for the target that matches the objective.
Adjust the challenge so it works best for you.
Progress saved.
Progress will sync when available.
```

Avoid:

```text
Wrong
Failed
Bad Click
Bad clicker
Game Over
You Lost
Disaster
Earthquake damage
You hurt them
Panic
System error
Database error
Progress lost
```

Important:

```text
Misses are retry opportunities, not failure moments.
Retries should not deduct XP.
Assist settings are private and never shame the student.
Save failure is fail-soft and never hides the summary.
```

---

## 19. Sound Direction

Sound should feel like:

```text
soft click pops
friendly target chimes
gentle tremor rumbles
tiny dust puff taps
playful prop wobble sounds
dog playful barks
soft character surprise chirps
combo sparkle tones
gentle retry shimmer
safe mini celebration chime
```

Avoid:

```text
real earthquake rumble
danger alarms
sirens
screams
crying
panic sounds
destruction sounds
crashing buildings
fire sounds
explosions
combat sounds
weapon sounds
casino sounds
coin sounds
cash sounds
failure buzzer
shame sounds
```

Sound must be optional and never required to understand gameplay.

---

## 20. Animation Direction

Animation should clarify:

```text
which target is active
which target is hovered/focused
whether a click was correct
whether a click was missed
which educational target was completed
when a safe tremor event happens
which prop reacts
which character or pet reacts
how combo/streak progress updates
how to continue after a miss
when the scenario is complete
```

Recommended animation states:

```text
idle
ready
scenario_setup
objective_reveal
target_spawning
target_active
target_hover
target_clicked_correct
target_clicked_incorrect
target_timeout
safe_tremor_start
screen_wobble
ground_ripple
prop_reaction
character_reaction
pet_reaction
combo_update
scenario_progress_update
gentle_retry
hint_active
assist_active
reduced_motion_tremor
paused
resetting
replaying
scenario_complete
summary_transition
cleanup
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
```

---

## 21. Performance / Technical Notes

Shakerz should remain MVP-friendly.

Recommended MVP support:

```text
2D scene layer
dynamic target placement
mouse / trackpad / touch click handling
target hit detection
grade-based target content
target spawn timer
target lifetime timer
correct / incorrect validation
simple tremor animation
prop reaction callbacks
character/pet reaction callbacks
combo and streak tracking
scenario progress tracking
assist settings
reduced-motion branch
fail-soft save behavior
```

Avoid for MVP:

```text
complex physics simulation
real earthquake simulation
destruction mechanics
ragdoll character behavior
camera trauma effects
advanced procedural animation
public leaderboards
custom auth/profile/progress systems
```

Recommended architecture:

```text
ShakerzGame
ShakerzScene
ShakerzTargetLayer
ShakerzTarget
ShakeZoneRing
TremorEffectLayer
TinyCharacterController
PetReactionController
PropReactionController
ScenarioObjectivePanel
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

Use existing project patterns and shared systems wherever possible.

---

## 22. Guardrails

Do not add:

```text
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
public leaderboard
ranking
chat
messaging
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

## 23. Active Asset Summary

Current active Shakerz asset package:

```text
/assets/skills/shakerz/background.png
/assets/skills/shakerz/sprite-sheet.png
/assets/skills/shakerz/ui-state-sheet.png
/assets/skills/shakerz/interaction-state-diagram.png
/assets/skills/shakerz/asset-manifest.md
```

Recommended next files:

```text
/assets/skills/shakerz/animation-notes.md
/assets/skills/shakerz/sound-notes.md
/assets/skills/shakerz/reference/README.md
```

---

## 24. Final Implementation Note

The Shakerz asset package is designed to guide Codex toward a clear, child-safe, accessible, reusable **Tiny-World Click Training / Tremor Reaction** game.

The final implementation should:

```text
use Shared Game Shell
use Accessibility / Assist Controls
use XP / Round Summary System
use Supabase Progress Layer
use existing Gaming Hub integration
not use Keyboard Coach
not show a keyboard panel
render educational targets dynamically
generate grade-based objectives
spawn click targets dynamically
validate clicks accurately
trigger safe tremor reactions for correct clicks
keep characters and pets safe
treat misses as retry opportunities
avoid XP deduction for retries
support hints and assist controls privately
support reduced motion
save progress fail-soft
avoid duplicate shared UI
avoid monetization, combat, destruction, disaster, harm, dark humor, and shame-based feedback
```

```
```
