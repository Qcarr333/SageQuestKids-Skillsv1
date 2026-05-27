````markdown
# Target Tracker Adventure Asset Manifest

**Game:** Target Tracker Adventure  
**Module:** Sage Quest Kids – Skills  
**Asset Folder:** `/assets/skills/target-tracker-adventure/`  
**Purpose:** Define the Target Tracker Adventure visual/reference assets used to guide Codex planning, implementation, gameplay refinement, UI behavior, interaction logic, animation, sound, accessibility, and guardrails.

---

## 1. Game Direction

Target Tracker Adventure is a **K–5 educational mouse-movement, cursor tracking, click accuracy, reaction timing, target acquisition, focus, hand-eye coordination, and educational recognition game**.

The revised source-of-truth gameplay is:

```text
A friendly moving character travels across an adventure course.
The student follows the character with the mouse cursor.
The student tries to keep the cursor inside or near a tracking zone around the character.
As the character moves, it drops learning objects, trail clues, or backpack tokens along its path.
The student clicks the correct dropped learning objects before they fade.
As difficulty increases, the character becomes faster, dropped objects become smaller, objects disappear faster, distractors appear, and the tracking zone becomes smaller.
````

This game should feel like:

```text
a friendly character-follow computer-skills adventure
a cursor tracking and click-accuracy practice game
a safe dropped-object collection challenge
a visual focus and hand-eye coordination activity
a playful K–5 adventure trail game
```

It should **not** feel like:

```text
a hunting game
a combat targeting game
an enemy tracking game
a survival danger game
a monster chase game
a theft/stealing game
a weapon aiming game
a military targeting game
a punishment-based reflex test
```

Gameplay identity:

```text
follow
→ track
→ collect
→ focus
→ improve
```

Not:

```text
hunt
→ aim
→ shoot
→ defeat
```

---

## 2. Active Folder Structure

Expected Target Tracker Adventure asset folder:

```text
/assets/skills/target-tracker-adventure/
  background.png
  sprite-sheet.png
  sprite-sheet-characters.png
  ui-state-sheet.png
  interaction-state-diagram.png
  asset-manifest.md
  animation-notes.md
  sound-notes.md
  /reference/
```

Recommended optional future files:

```text
/assets/skills/target-tracker-adventure/reference/README.md
/assets/skills/target-tracker-adventure/reference/background-draft.png
/assets/skills/target-tracker-adventure/reference/sprite-sheet-draft.png
/assets/skills/target-tracker-adventure/reference/sprite-sheet-characters-draft.png
/assets/skills/target-tracker-adventure/reference/ui-state-sheet-draft.png
/assets/skills/target-tracker-adventure/reference/interaction-state-diagram-draft.png
/assets/skills/target-tracker-adventure/reference/character-movement-reference.png
/assets/skills/target-tracker-adventure/reference/tracking-zone-reference.png
/assets/skills/target-tracker-adventure/reference/dropped-object-reference.png
/assets/skills/target-tracker-adventure/reference/assist-controls-reference.png
/assets/skills/target-tracker-adventure/reference/reduced-motion-reference.png
```

---

## 3. Active Asset Inventory

| Asset                           | Status      | Purpose                                                                                                                                              |
| ------------------------------- | ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `background.png`                | Required    | Friendly adventure tracking course background                                                                                                        |
| `sprite-sheet.png`              | Required    | General gameplay sprite sheet for tracking zones, dropped objects, collectible states, effects, paths, assist icons, and props                       |
| `sprite-sheet-characters.png`   | Required    | Dedicated character movement and directional animation reference sheet                                                                               |
| `ui-state-sheet.png`            | Required    | Visual reference for Target Tracker Adventure screen states                                                                                          |
| `interaction-state-diagram.png` | Required    | State-machine / implementation flow for character-follow tracking, dropped objects, click validation, assist, summary, save behavior, and guardrails |
| `asset-manifest.md`             | Required    | Source-of-truth asset usage, rules, and constraints                                                                                                  |
| `animation-notes.md`            | Required    | Defines character movement, tracking-zone, dropped-object, collection, retry, assist, and reduced-motion animation behavior                          |
| `sound-notes.md`                | Required    | Defines safe adventure audio hooks and mute behavior                                                                                                 |
| `/reference/README.md`          | Recommended | Explains drafts, alternate designs, and supporting references                                                                                        |

---

## 4. Source-of-Truth Priority

Codex should prioritize:

```text
1. existing codebase structure
2. existing Shared Game Shell behavior
3. existing Accessibility / Assist Controls behavior
4. existing XP / Round Summary System behavior
5. existing Supabase Progress Layer behavior
6. initial build prompt / markdown spec
7. Target Tracker Adventure asset manifest
8. revised interaction-state diagram
9. revised methodology notes
10. sprite-sheet-characters.png
11. sprite-sheet.png
12. ui-state-sheet.png
13. background.png
14. animation notes
15. sound notes
16. reference folder
```

If there is conflict between older visual assets and the revised methodology, prioritize the revised methodology:

```text
friendly moving character
cursor-follow tracking zone
student follows character with cursor
character drops learning objects
student clicks correct dropped objects before they fade
difficulty increases through speed, object size, object lifetime, distractors, and tracking-zone size
misses are retry opportunities
no hunting, combat, theft, or punishment framing
```

The initial build prompt explicitly defines the game as a moving-character cursor tracking game where the student follows the character and clicks/collects learning objects that appear or drop along the path. 

---

## 5. `background.png`

### File Path

```text
/assets/skills/target-tracker-adventure/background.png
```

### Purpose

The background establishes the adventure course, visual mood, and readable gameplay zones.

### Visual Direction

The background should feel like:

```text
a friendly adventure tracking course
a safe outdoor trail / explorer training area
a readable cursor-follow playfield
a bright K–5 edtech adventure environment
```

### Required Background Qualities

The background should support:

```text
moving character pathing
cursor-follow tracking zone overlay
dropped learning objects
dynamic educational labels
collectible object timers
object fade states
tracking accuracy feedback
click accuracy feedback
assist prompts
progress overlays
round summary transition
```

The background may include:

```text
curving explorer trail
soft grassy zones
small stepping stones
safe rope bridge
rounded ruins
friendly jungle leaves
map-like trail markings with no readable words
soft glowing path accents
blank signpost
small camp marker
gentle compass motif
distant waterfall or sky glow
tidy adventure props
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
coins
gems
cash
wallet/store/shop imagery
loot chest
treasure pile
public leaderboard
chat
combat UI
weapons
bows/arrows as weapons
guns
swords
spears
traps
enemies
monsters
predators
hunting visuals
danger signs
harsh red warning visuals
injury
scary jungle
dark cave threat
falling hazards
fire
explosions
surveillance visuals
military targeting reticles
```

### Gameplay Zones

Recommended layout zones:

```text
Top 15–20%:
Shared Game Shell top bar placement

Middle 60%:
main adventure tracking play area for moving character, tracking zone, dropped learning objects, dynamic labels, object effects, and cursor-follow feedback

Bottom 20–25%:
objective panel, assist prompts, progress strip, tracking status, or instructions
```

---

## 6. `sprite-sheet.png`

### File Path

```text
/assets/skills/target-tracker-adventure/sprite-sheet.png
```

### Purpose

The main sprite sheet provides general Target Tracker Adventure gameplay assets on a transparent background.

This includes:

```text
cursor-follow tracking zones
cursor/pointer feedback
dropped learning object containers
collectible object states
distractor object states
object drop / collection effects
movement path assets
difficulty progression icons
correct / retry feedback
combo / progress icons
assist / accessibility icons
adventure props
```

### Main Sprite Sheet Asset Groups

#### 6.1 Cursor-Follow Tracking Zone Assets

Include:

```text
large tracking zone ring
medium tracking zone ring
small tracking zone ring
active cursor-inside zone
cursor-outside zone
tracking success pulse
tracking warning-soft edge
high-contrast tracking zone
reduced-motion static tracking zone
```

Rules:

```text
Tracking zone represents the scoring area around the moving character.
Cyan/aqua = active tracking.
Lime = successful cursor-inside tracking.
Warm gold = focus opportunity.
Soft purple = gentle correction.
Do not use crosshairs, hunting reticles, weapon lock-on, military target rings, danger warning rings, or harsh red failure rings.
```

#### 6.2 Cursor / Pointer Feedback Assets

Include:

```text
friendly cursor glow
cursor-near-character indicator
cursor-follow trail
cursor-inside-zone sparkle
cursor-outside-zone soft hint
touch-friendly tap ring
trackpad-friendly hover glow
```

Rules:

```text
Pointer feedback supports computer-skills mouse and trackpad practice.
Do not make cursor feedback feel like weapon aiming or target lock-on.
```

#### 6.3 Dropped Learning Object Containers

Include symbolic collectible containers for:

```text
letter token container
number token container
word token container
shape token container
color token container
math answer token container
fraction token container
grammar token container
vocabulary token container
science word token container
pattern token container
sequence token container
claim-evidence-reasoning token container
```

Rules:

```text
These are symbolic containers only.
Actual labels should be rendered dynamically by code.
Do not bake readable answers into sprite assets.
```

#### 6.4 Collectible Object States

Include:

```text
freshly dropped object
active collectible
hover collectible
correct collected object
incorrect clicked object
missed object
fading object
expired object
hint-highlighted object
```

Rules:

```text
Incorrect or missed feedback should be gentle and recoverable.
No harsh failure visuals.
```

#### 6.5 Distractor Object Assets

Include:

```text
neutral distractor token
category distractor token
wrong-answer token
lookalike token
sequence distractor token
fading distractor
disabled distractor
```

Rules:

```text
Distractors are safe educational challenge objects.
Do not show danger icons, bombs, traps, monsters, poison symbols, combat hazards, or threatening objects.
```

#### 6.6 Object Drop / Collection Effects

Include:

```text
small drop sparkle
soft backpack drop puff
trail clue appear glow
collect pop
correct collection sparkle
object complete ring
missed fade shimmer
gentle retry shimmer
timeout dissolve
```

Rules:

```text
Objects should feel like trail clues, learning tokens, or backpack learning supplies.
Do not imply stealing, theft, anger, punishment, money, loot, or treasure.
```

#### 6.7 Movement Path Assets

Include:

```text
horizontal wave path
gentle diagonal path
circular path
figure-eight path
soft dotted trail
character movement trail
drop trail marker
path checkpoint
route complete glow
reduced-motion static path marker
```

Rules:

```text
Paths communicate predictable character movement.
Do not show attack paths, escape-danger routes, trap paths, surveillance trails, or chaotic motion.
```

#### 6.8 Difficulty Progression Assets

Include:

```text
speed-up cue
object-size-down cue
object-lifetime-shorter cue
distractor-added cue
tracking-zone-smaller cue
round difficulty step marker
next difficulty glow
```

Rules:

```text
Difficulty cues should feel encouraging and skill-building.
Do not use threatening or danger-based cues.
```

#### 6.9 Correct / Retry Feedback Assets

Include:

```text
correct click sparkle
collected object ring
tracking success pulse
streak sparkle
gentle retry shimmer
missed object fade
try-again pulse
hint glow
target reveal glow
soft neutral timeout fade
```

Avoid:

```text
red X
failure stamp
buzzer icon
danger warning
Game Over badge
shame icon
```

#### 6.10 Combo / Progress Assets

Include:

```text
tracking streak icon
follow-time icon
objects collected icon
click accuracy icon
tracking accuracy icon
best streak star
path progress glow
personal best sparkle
round complete badge
safe celebration burst
```

Rules:

```text
Progress assets should reward skill growth without feeling like currency, gambling, loot, or public ranking.
```

Avoid:

```text
coins
gems
cash
jackpot
loot chest
treasure pile
leaderboard trophy
```

#### 6.11 Assist / Accessibility Assets

Include:

```text
larger tracking zone icon
slower character icon
larger objects icon
longer object lifetime icon
fewer distractors icon
reduced movement icon
target highlight icon
high contrast icon
sound icon
visual support icon
touch-friendly targets icon
practice without timer icon
```

Rules:

```text
Assist should feel like trail support, not Easy Mode or penalty support.
Assist should not imply shame, weakness, or remediation.
```

#### 6.12 Adventure Prop Assets

Include:

```text
soft leaf cluster
small stepping stones
blank signpost
tiny rope bridge piece
friendly compass tile
small camp tent icon
rolled map icon with no readable text
trail post
rounded ruin stone
safe explorer lantern
small waterfall splash
grass tuft
pebble cluster
wooden path plank
backpack icon
dropped learning pouch icon without currency
```

Rules:

```text
If a backpack or pouch is used, it should look like a learning supplies bag, not a money bag, loot bag, or treasure pouch.
```

---

## 7. `sprite-sheet-characters.png`

### File Path

```text
/assets/skills/target-tracker-adventure/sprite-sheet-characters.png
```

### Purpose

The character movement sprite sheet provides dedicated directional and state references for the moving characters.

This second sprite sheet is required because Target Tracker Adventure’s core mechanic depends on following a character with the cursor, tracking its directional movement, and collecting dropped learning objects. The character sheet specifically documents front/back/left/right/diagonal movement, object-dropping states, happy collected reactions, missed-object reactions, speed-up states, and reduced-motion static poses. 

### Character Roster

Include:

```text
snail
turtle
caterpillar
rabbit
fox
bird
snake
dragonfly
comet with a cute face
robot drone
```

### Character Progression

```text
Early rounds:
snail, turtle, caterpillar

Middle rounds:
rabbit, fox, bird

Advanced rounds:
snake, dragonfly, comet, robot drone
```

### Required Directional States

For each character, include:

```text
idle front / facing user
idle back / facing away from user
moving right
moving left
moving up / away from user
moving down / toward user
moving up-right
moving up-left
moving down-right
moving down-left
```

### Required Gameplay States

For each character or representative character set, include:

```text
dropping object while moving
happy collected reaction
surprised missed-object reaction
speed-up state
reduced-motion static pose
```

### Directional Rules

```text
“Up / away from user” should clearly show back/top/back-of-head/shell/body orientation.
“Down / toward user” should clearly show face/front orientation.
Left/right poses should be clean side views.
Diagonal poses should feel natural from the slightly elevated/isometric perspective.
```

### Character Personality Rules

```text
snail: slow glide, soft body stretch, friendly shell, early easy-to-follow character
turtle: steady step, stable body, large readable early character
caterpillar: soft inching wave, cheerful beginner/mid character
rabbit: gentle hop, faster but safe middle character
fox: smooth trot, friendly and focused middle character
bird: small flap/glide, light movement, safe and readable
snake: friendly curved slither, not predatory or scary
dragonfly: quick hover drift, agile but not threatening
comet: smooth streaking arc with cute face, advanced but friendly
robot drone: hover bob with small propeller tilt, advanced but cute and safe
```

### Character Sheet Should Avoid

```text
scary expressions
angry reactions
crying
panic
predator styling
enemy styling
combat poses
hunting cues
chasing behavior
stealing/theft framing
money bags
loot bags
treasure pouches
```

---

## 8. `ui-state-sheet.png`

### File Path

```text
/assets/skills/target-tracker-adventure/ui-state-sheet.png
```

### Purpose

The UI state sheet shows the key Target Tracker Adventure screen states for Codex planning and implementation.

Because the methodology has been revised, future UI interpretation should prioritize the character-follow gameplay over the earlier abstract movement-target concept.

### Expected Revised Panels

```text
Start / Ready State
Round Setup / Objective State
Character Follow / Tracking Zone State
Object Drop State
Dropped Object Collection State
Correct Collection State
Missed Object / Gentle Retry State
Difficulty Ramp State
Assist / Reduced Motion State
Round Summary / Save State
```

### Core UI Rule

Target Tracker Adventure should present:

```text
Ready
→ Round Setup
→ Character Movement Starts
→ Cursor Follows Character
→ Character Drops Learning Objects
→ Student Clicks Correct Objects
→ Correct Collection / Gentle Retry
→ Difficulty Ramp
→ Assist if needed
→ Round Summary
```

Not:

```text
abstract target prediction only
hunting target
enemy tracking
weapon aiming
survival chase
```

### Core UI Elements

#### Main Round UI

```text
moving character
cursor-follow tracking zone
cursor-near-character feedback
tracking accuracy meter
educational instruction panel
dropped learning objects
object lifetime states
correct/distractor object states
round timer
current streak
XP earned this round
click accuracy
tracking accuracy
objects collected
```

#### Dropped Object UI

```text
freshly dropped object
active collectible
hover collectible
correct collected object
incorrect clicked object
distractor object
missed object
fading object
expired object
hint-highlighted object
```

#### Feedback UI

```text
Collected!
Nice click!
Great tracking!
Correct object!
Keep following!
Try the next object.
Almost — look for the matching one.
Keep following the character.
New object coming up!
Watch for the next object.
Another clue is coming.
```

#### Summary UI

```text
Round Complete
XP Earned
Objects Collected
Correct Clicks
Missed Clicks
Click Accuracy
Tracking Accuracy
Best Streak
Successful Tracking Time
Average Cursor Distance
Level Progress
Assist Used
Play Again
Return to Gaming
Progress saved.
Progress will sync when available.
```

---

## 9. `interaction-state-diagram.png`

### File Path

```text
/assets/skills/target-tracker-adventure/interaction-state-diagram.png
```

### Purpose

The interaction-state diagram defines the Target Tracker Adventure state machine.

The revised interaction-state diagram should guide Codex on:

```text
route entry
profile/progress loading
grade context
task generation
character selection
movement setup
cursor-follow tracking zone
character movement
learning object drop timing
collectible object lifetime
click input
click validation
correct object collection
incorrect / distractor click handling
missed / expired object handling
cursor tracking score
difficulty ramp
hint / assist flow
pause / resume / end round
summary/save
cleanup
guardrails
```

### Required Flow Sections

```text
Route Entry / Setup Flow
Ready / Start Round Flow
Grade-Based Task Generation Flow
Character Selection / Movement Setup Flow
Cursor-Follow Tracking Zone Flow
Character Movement Flow
Learning Object Drop Flow
Collectible Object Lifetime Flow
Click Input Flow
Click Validation Flow
Correct Object Collection Branch
Incorrect / Distractor Click Branch
Missed Object / Expired Object Branch
Cursor Tracking Score Branch
Difficulty Ramp Branch
Hint / Assist Flow
Pause / Resume / End Round Flow
Round Complete / Summary Flow
Supabase Save / Fail-Soft Flow
Cleanup / Route Exit Flow
Guardrails Panel
```

---

## 10. Character-Follow Tracking System

### Purpose

Cursor-follow tracking is the central skill mechanic.

### Flow

```text
character active
→ render tracking zone around character
→ track cursor position
→ measure cursor distance from character center
→ check whether cursor is inside tracking zone
→ accumulate successful tracking time
→ accumulate outside-zone time
→ calculate tracking accuracy
→ award tracking-time XP milestones
```

### Tracking Zone Radius by Grade

```text
Kindergarten: 140px
1st Grade: 125px
2nd Grade: 110px
3rd Grade: 95px
4th Grade: 80px
5th Grade: 70px
```

Younger grades should have larger tracking zones. Older grades should have smaller tracking zones, but they must remain fair and accessible.

### Recommended State

```ts
type TargetTrackerFollowState = {
  characterId: string;
  characterPosition: { x: number; y: number };
  cursorPosition: { x: number; y: number };
  trackingZoneRadius: number;
  isCursorInsideZone: boolean;
  cursorDistanceFromCharacter: number;
  successfulTrackingTimeMs: number;
  outsideZoneTimeMs: number;
  trackingAccuracy: number;
  bestFollowStreakMs: number;
};
```

---

## 11. Character Movement System

### Purpose

The moving character is the primary cursor-tracking target.

### Character Movement Flow

```text
round active
→ character moves along pattern
→ update directional sprite based on movement direction
→ render front/back/side/diagonal orientation
→ update tracking zone position
→ check drop timing
→ continue until pause, end round, or round complete
```

### Movement Patterns

Start simple:

```text
horizontal_wave
gentle_diagonal
circular_path
figure_eight_path
checkpoint_path
```

Use predictable movement, especially for younger grades.

Avoid:

```text
random chaotic movement
impossible reaction timing
aggressive speed lines
danger flashes
enemy chase behavior
```

### Recommended State

```ts
type TargetTrackerCharacterState = {
  characterId:
    | "snail"
    | "turtle"
    | "caterpillar"
    | "rabbit"
    | "fox"
    | "bird"
    | "snake"
    | "dragonfly"
    | "comet"
    | "robot_drone";
  position: { x: number; y: number };
  previousPosition: { x: number; y: number };
  direction:
    | "right"
    | "left"
    | "up_away"
    | "down_toward"
    | "up_right"
    | "up_left"
    | "down_right"
    | "down_left";
  movementPattern:
    | "horizontal_wave"
    | "gentle_diagonal"
    | "circular_path"
    | "figure_eight_path"
    | "checkpoint_path";
  speed: number;
  visualState:
    | "idle"
    | "moving"
    | "dropping_object"
    | "happy_collected"
    | "surprised_missed"
    | "speed_up"
    | "reduced_motion_static";
};
```

---

## 12. Learning Object Drop System

### Purpose

Dropped objects create the click-accuracy and educational recognition challenge.

### Flow

```text
drop timer or drop trigger reached
→ character plays dropping-object state
→ spawn dropped learning object near character trail
→ render dynamic label container
→ start object lifetime timer
→ add object to active collectibles
```

### Dropped Object Content

Dropped objects may represent:

```text
letters
numbers
shapes
colors
sight words
nouns
verbs
adjectives
math answers
fractions
vocabulary
science terms
patterns
sequence steps
claim / evidence / reasoning
```

### Important Rule

```text
Educational labels should be rendered dynamically by code, not baked into art.
```

### Recommended State

```ts
type TargetTrackerDroppedObjectState = {
  id: string;
  label: string;
  taskType: TargetTrackerTaskType;
  category?: string;
  isCorrect: boolean;
  isDistractor: boolean;
  position: { x: number; y: number };
  sizePx: number;
  spawnedAtMs: number;
  lifetimeMs: number;
  status:
    | "freshly_dropped"
    | "active"
    | "hover"
    | "collected_correct"
    | "clicked_incorrect"
    | "missed"
    | "fading"
    | "expired"
    | "hint_highlighted";
  sequenceIndex?: number;
};
```

---

## 13. Task System

### Task Types

Use a flexible task system for future expansion.

Recommended task types:

```ts
type TargetTrackerTaskType =
  | "click_target_letter"
  | "click_target_word"
  | "click_correct_math_answer"
  | "click_correct_category"
  | "follow_target_only"
  | "collect_sequence";
```

### Recommended Task Object

```ts
type TargetTrackerTask = {
  grade_level: number;
  task_type: TargetTrackerTaskType;
  instruction: string;
  correct_targets: Array<{ id: string; label: string; category?: string }>;
  distractors: Array<{ id: string; label: string; category?: string }>;
  object_size: number;
  object_lifetime: number;
  target_speed: number;
  tracking_zone_radius: number;
  xp_value: number;
};
```

### Example

```ts
const gradeTwoTask: TargetTrackerTask = {
  grade_level: 2,
  task_type: "click_correct_math_answer",
  instruction: "Follow the fox and click the answer to 8 + 6.",
  correct_targets: [{ id: "14", label: "14" }],
  distractors: [
    { id: "12", label: "12" },
    { id: "16", label: "16" }
  ],
  object_size: 72,
  object_lifetime: 4500,
  target_speed: 2.2,
  tracking_zone_radius: 110,
  xp_value: 20
};
```

---

## 14. Grade-Based Difficulty

### Kindergarten

Use:

```text
very slow target
large character
large objects
no distractors
objects stay visible longer
large tracking zone
letters
colors
shapes
numbers
minimal time pressure
```

Examples:

```text
Click the red circle.
Click letter A.
Click the number 3.
```

### 1st Grade

Use:

```text
slow target
large objects
very few distractors
large tracking zone
beginning sounds
sight words
simple numbers
```

Examples:

```text
Click the word “cat.”
Click the beginning sound /m/.
```

### 2nd Grade

Use:

```text
moderate speed
medium-large objects
simple distractors
sight words
nouns / verbs
addition / subtraction answers
```

Examples:

```text
Click the answer 14.
Click the noun.
Click the verb.
```

### 3rd Grade

Use:

```text
medium speed
medium objects
distractors included
multiplication facts
vocabulary
grammar categories
```

Examples:

```text
Click the adjective.
Click 7 × 4 = 28.
Click the vocabulary word.
```

### 4th Grade

Use:

```text
faster target
smaller objects
objects disappear faster
more distractors
grammar
fractions
multi-step math
vocabulary
```

Examples:

```text
Click the equivalent fraction.
Click the adverb.
Click 0.5.
```

### 5th Grade

Use:

```text
fastest fair speed
smaller objects
shorter object visibility
more challenging distractors
academic vocabulary
decimals
fractions
inference terms
```

Examples:

```text
Click the word that means evidence.
Click inference.
Click variable.
Click 75%.
```

---

## 15. Click Validation Rules

When the student clicks or taps:

```text
capture click coordinates
check if click intersects active collectible
if object hit, determine object id
check current educational task
check if object is correct
check if object is distractor
check sequence order if collect_sequence task
update total_clicks
update reaction_time
```

### Correct Object Collection

If correct:

```text
show collect pop
show lime success glow
show correct collection sparkle
mark object collected
award correct click XP tick
increment correct clicks
increment current streak
increment objects collected
update click accuracy
continue round
```

Student-facing copy:

```text
Collected!
Nice click!
Great tracking!
Correct object!
Keep following!
```

### Incorrect / Distractor Click

If incorrect or distractor:

```text
show soft purple retry shimmer
mark attempt
quietly update accuracy
reset or reduce streak according to product policy
keep round going
optional hint after repeated misses
```

Supportive copy:

```text
Try the next object.
Almost — look for the matching one.
Keep following the character.
New object coming up!
```

Avoid:

```text
Wrong
Failed
Bad Click
You Missed
Game Over
You Lost
red X
buzzer visuals
danger warning
shame-based feedback
```

Important:

```text
No XP deduction.
Misses are retry opportunities, not failure moments.
```

### Missed / Expired Object

If object timer expires:

```text
object fades softly
increment missed objects if product policy counts it
quietly update accuracy or collection rate
continue round
spawn new opportunity
```

Supportive copy:

```text
Watch for the next object.
Keep following!
Another clue is coming.
```

Avoid:

```text
failure stamp
red warning
harsh penalty
alarm
Game Over
```

---

## 16. Difficulty Ramp

Target Tracker Adventure should become progressively more challenging.

Possible difficulty changes:

```text
increase character speed
decrease object size
decrease object lifetime
add distractors
decrease tracking zone radius
increase movement complexity
increase drop frequency
```

Important:

```text
Difficulty should increase only while remaining fair.
Early rounds should be extremely gentle.
Assist settings may cap or reduce difficulty.
```

---

## 17. XP and Progression

Use competency XP, not currency.

Award XP for:

```text
correct clicks
staying near the moving character
completing the round
accuracy above 80%
improvement over previous best
streak milestones
tracking-time milestones
```

Example XP:

```text
Correct object click: 3 XP
Tracking target for 10 seconds total: 5 XP
Streak of 5 correct clicks: 10 XP
Round completion: 15 XP
Accuracy above 80%: 15 XP
New personal best: 20 XP
```

Do not deduct XP for mistakes.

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

## 18. Game-Specific Stats

Target Tracker Adventure should track stats for the shared XP / Round Summary System and Supabase Progress Layer.

Recommended stats:

```ts
type TargetTrackerRoundStats = {
  objects_collected: number;
  correct_clicks: number;
  missed_clicks: number;
  total_clicks: number;
  click_accuracy: number;
  tracking_accuracy: number;
  successful_tracking_time_ms: number;
  outside_zone_time_ms: number;
  average_cursor_distance: number;
  best_follow_streak_ms: number;
  best_streak: number;
  mastered_task_types?: string[];
  assist_mode_used?: boolean;
  grade_level?: string;
  reduced_motion_used?: boolean;
};
```

Recommended round result:

```ts
type TargetTrackerRoundResult = {
  game_key: "target_tracker";
  grade_level?: string;
  xp_earned: number;
  accuracy?: number;
  total_correct: number;
  total_attempts: number;
  best_streak: number;
  game_specific_stats: TargetTrackerRoundStats;
};
```

---

## 19. Shared-System Integration

### Shared Game Shell Owns

```text
route wrapper
top bar
Back to Gaming
game title placement
grade context
XP display
accuracy
current streak
time remaining
sound control
assist access
pause control
pause modal
summary placement
save status placement where applicable
```

Do not create duplicate top bars.

### Target Tracker Adventure Owns

```text
adventure play area
moving character
directional character state
tracking zone around character
cursor tracking measurement
character movement loop
learning-object drop schedule
dynamic educational object labels
active collectible objects
object lifetime timers
click validation
difficulty ramp
game-specific stats
```

### Accessibility / Assist Controls Owns

```text
Larger Tracking Zone
Slower Character
Larger Objects
Longer Object Lifetime
Fewer Distractors
Reduced Movement
Target Highlight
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
Objects Collected
Correct Clicks
Missed Clicks
Click Accuracy
Tracking Accuracy
Best Streak
Successful Tracking Time
Average Cursor Distance
Level Progress
Assist Used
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

## 20. Accessibility Rules

Target Tracker Adventure should support or safely stub:

```text
larger tracking zone
slower character
larger objects
longer object lifetime
fewer distractors
reduced movement
target highlight
high contrast
sound on/off
visual support
touch-friendly targets
practice without timer
```

### Reduced Motion

Reduced Motion should:

```text
reduce or remove motion blur
reduce character bobbing
reduce trail particles
reduce pulsing rings
use simpler predictable paths
use reduced-motion static character pose where needed
keep tracking-zone feedback visible
keep dropped objects readable
```

Reduced Motion should not make the game harder.

### High Contrast

High Contrast should:

```text
increase object outlines
increase tracking-zone clarity
increase cursor-inside / cursor-outside distinction
increase object-background separation
increase instruction readability
avoid relying only on color
```

### Touch-Friendly Targets

Touch-Friendly Targets should:

```text
increase object hit radius
increase object size
increase spacing between dropped objects
increase tracking-zone tolerance if needed
avoid tiny objects for young students
```

### Practice Without Timer

Practice Without Timer should:

```text
disable or soften the 60-second round timer
reduce pressure
allow object collection practice
preserve XP policy according to product rules
avoid timeout-punishment language
```

---

## 21. Feedback Language Rules

Use supportive copy:

```text
Ready to follow the trail?
Follow the character and collect the matching objects.
Keep your cursor near the character.
Collected!
Nice click!
Great tracking!
Correct object!
Keep following!
Try the next object.
Almost — look for the matching one.
Keep following the character.
New object coming up!
Watch for the next object.
Another clue is coming.
Progress saved.
Progress will sync when available.
```

Avoid:

```text
Wrong
Failed
Bad Click
You Missed
Game Over
You Lost
Caught
Stolen
Steal
Sneak
Punish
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

## 22. Sound Direction

Sound should feel like:

```text
soft nature tones
gentle pop
soft chime
calm success tone
light whoosh
friendly collect sound
soft trail clue sparkle
gentle object fade shimmer
warm round complete chime
```

Avoid:

```text
cash register sounds
coin sounds
casino sounds
slot-machine sounds
loud buzzers
shame/failure sounds
danger alarms
weapon sounds
combat hits
monster sounds
hunting sounds
stealing sounds
angry character sounds
```

Sound must be optional and never required to understand gameplay.

---

## 23. Animation Direction

Animation should clarify:

```text
where the character is moving
whether the cursor is inside the tracking zone
when the character drops an object
which objects are collectible
which object was collected correctly
which object was a distractor
when an object is fading or expired
when a hint is active
when difficulty increases
when the round is complete
```

Recommended animation states:

```text
idle
ready
round_setup
character_moving
character_direction_change
character_dropping_object
object_freshly_dropped
object_active
object_hover
object_collected_correct
object_clicked_incorrect
object_missed
object_fading
object_expired
cursor_inside_zone
cursor_outside_zone
tracking_success
difficulty_ramp
hint_active
assist_active
reduced_motion_static
paused
resumed
round_complete
summary_transition
cleanup
```

Avoid:

```text
weapon fire
enemy hit
trap trigger
monster chase
danger flashes
harsh red warning flashes
theft animations
angry character reactions
panic running
explosions
```

---

## 24. Performance / Technical Notes

Target Tracker Adventure should remain MVP-friendly.

Recommended MVP support:

```text
2D adventure scene layer
requestAnimationFrame character movement loop
predictable movement patterns
directional sprite state
tracking zone overlay
cursor position tracking
cursor-distance calculation
successful tracking time accumulation
object drop timer
dynamic educational object labels
object lifetime timer
click/tap hit detection
correct / incorrect validation
streak and accuracy tracking
tracking accuracy calculation
difficulty ramp
assist settings
reduced-motion branch
high-contrast branch
fail-soft save behavior
```

Avoid for MVP:

```text
complex physics engine
enemy AI
combat system
projectiles
procedural world generation
advanced pathfinding
public leaderboards
custom auth/profile/progress systems
```

Recommended architecture:

```text
TargetTrackerGame
MovingTargetCharacter
CharacterTrackingZone
CollectibleObject
DroppedObjectLayer
GameInstructionPanel
TargetTrackerStatsPanel
TargetTrackerAssistAdapter
TargetTrackerRoundSummaryAdapter
GradeDifficultyTasks
useTargetTrackerEngine
useTargetTrackerCharacter
useTargetTrackerCursorFollow
useTargetTrackerDroppedObjects
useTargetTrackerClickValidation
useTargetTrackerDifficultyRamp
useTargetTrackerStats
```

Use existing project patterns and shared systems wherever possible.

---

## 25. Guardrails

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
treasure pile
public leaderboard
ranking
chat
messaging
combat UI
weapons
bows
arrows as weapons
guns
swords
spears
traps
enemies
monsters
predators
hunting visuals
danger signs
harsh red failure UI
injury
scary jungle
dark cave threat
falling hazards
fire
explosions
surveillance visuals
military targeting reticles
stealing/theft framing
angry character reactions
Game Over failure screen
shame-based feedback
XP deduction for retries
fixed educational answers baked into art
fixed click targets baked into background
raw backend errors shown to students
```

---

## 26. Active Asset Summary

Current active Target Tracker Adventure asset package:

```text
/assets/skills/target-tracker-adventure/background.png
/assets/skills/target-tracker-adventure/sprite-sheet.png
/assets/skills/target-tracker-adventure/sprite-sheet-characters.png
/assets/skills/target-tracker-adventure/ui-state-sheet.png
/assets/skills/target-tracker-adventure/interaction-state-diagram.png
/assets/skills/target-tracker-adventure/asset-manifest.md
```

Recommended next files:

```text
/assets/skills/target-tracker-adventure/animation-notes.md
/assets/skills/target-tracker-adventure/sound-notes.md
/assets/skills/target-tracker-adventure/reference/README.md
```

---

## 27. Final Implementation Note

The Target Tracker Adventure asset package is designed to guide Codex toward a clear, child-safe, accessible, reusable **Friendly Character-Follow / Dropped Learning Object Collection** game.

The final implementation should:

```text
use Shared Game Shell
use Accessibility / Assist Controls
use XP / Round Summary System
use Supabase Progress Layer
use existing Gaming Hub integration
not use Keyboard Coach
not show a keyboard panel
render educational object labels dynamically
generate grade-based tasks
move a friendly character predictably
track cursor position near the moving character
render a tracking zone around the character
drop learning objects along the character path
validate object clicks accurately
increase difficulty gradually and fairly
treat misses as retry opportunities
avoid XP deduction for retries
support hints and assist controls privately
support reduced motion
save progress fail-soft
avoid duplicate shared UI
avoid monetization, combat, weapons, enemies, hunting, military targeting, surveillance, theft framing, scary danger framing, and shame-based feedback
```

```
```
