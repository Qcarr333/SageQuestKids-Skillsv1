````markdown
# Target Tracker Adventure Refinement Prompt

**File:** `/docs/skills-games/refinement-prompts/target-tracker-adventure-refinement-prompt.md`  
**Game:** Target Tracker Adventure  
**Module:** Sage Quest Kids – Skills  
**Prompt Type:** Codex refinement prompt  
**Purpose:** Refine or complete the Target Tracker Adventure game using the existing Sage Quest Kids codebase, shared systems, and prepared implementation-support assets.

---

## Codex Prompt

You are working inside the existing Sage Quest Kids application.

Goal:

Refine or complete the **Target Tracker Adventure** Skills Module game.

Target Tracker Adventure is a K–5 educational **mouse-movement, cursor tracking, click accuracy, reaction timing, target acquisition, focus, hand-eye coordination, and educational recognition** game.

The game helps students improve:

- mouse movement
- cursor tracking
- click accuracy
- focus
- reaction timing
- target acquisition
- hand-eye coordination
- visual attention
- educational recognition
- precision movement
- confidence using mouse, trackpad, and touch input where feasible

The game should combine:

```text
character-follow cursor tracking + dropped learning-object collection + grade-based educational recognition
````

The game should feel like:

```text
a friendly character-follow computer-skills adventure
a safe moving-character tracking game
a dropped learning-object collection challenge
a K–5 mouse and trackpad control practice game
a playful adventure trail for focus and accuracy
```

It should not feel like:

```text
a hunting game
a combat targeting game
an enemy tracking game
a monster chase game
a survival danger game
a weapon aiming game
a theft or stealing game
a military targeting simulator
a punishment-based reflex test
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

Do not use Keyboard Coach for Target Tracker Adventure.

This is a mouse-movement, cursor-follow, and click-collection game, not a typing game.

---

## Primary Route

Create, complete, or refine:

```text
/gaming/target-tracker
```

The game should be reachable from the existing Gaming Hub.

---

## Gaming Hub Integration

Add or verify the Target Tracker Adventure card in the Gaming Hub.

Game card:

```text
Title: Target Tracker Adventure
Description: Follow a friendly moving character, keep your cursor close, and collect the correct learning objects along the trail.
Skills: Mouse movement, cursor tracking, click accuracy, focus, reaction timing, hand-eye coordination
Recommended grades: K–5
```

Do not create a separate hub or route system.

---

## Primary Asset References

Use these implementation-support assets:

```text
/assets/skills/target-tracker-adventure/background.png
/assets/skills/target-tracker-adventure/sprite-sheet.png
/assets/skills/target-tracker-adventure/sprite-sheet-characters.png
/assets/skills/target-tracker-adventure/ui-state-sheet.png
/assets/skills/target-tracker-adventure/interaction-state-diagram.png
/assets/skills/target-tracker-adventure/asset-manifest.md
/assets/skills/target-tracker-adventure/animation-notes.md
/assets/skills/target-tracker-adventure/sound-notes.md
/assets/skills/target-tracker-adventure/reference/README.md
```

These assets are planning/reference materials. Do not force exact pixel-perfect recreation unless the current project architecture supports it.

Use written documentation as the stronger source of truth when visual assets conflict with implementation constraints.

---

## Existing Original Prompt Reference

The original build prompt established these core requirements:

```text
/docs/skills-games/initial-build-prompts/TargetTrackerAdventure.md
```

If this exact file path does not exist, use the available original Target Tracker Adventure prompt content in the repo or current planning docs.

Preserve the original intent:

* K–5 educational mouse tracking game
* `/gaming/target-tracker`
* Gaming Hub integration
* existing grade selector
* existing XP/progression system
* existing user profile
* existing Supabase helper functions
* friendly character moves across the screen
* student follows the character with the cursor
* student clicks or collects learning objects that appear or drop along the path
* character starts slow and large
* difficulty increases through faster character movement
* collectible objects become smaller
* objects disappear faster
* distractor objects appear for older grades
* more precise cursor movement is required
* game feels like computer-skills adventure, not reflex punishment
* no coins/gems/cash/shop/store/purchases/currency language
* no cash register or coin sounds
* no new auth system
* no public leaderboard
* no chat
* no ads
* no monetization
* no harsh punishment

---

## Revised Core Methodology

The current source-of-truth methodology is:

```text
A friendly moving character travels across an adventure course.
The student follows the character with the mouse cursor.
The student tries to keep the cursor inside or near a tracking zone around the character.
As the character moves, it drops learning objects, trail clues, or backpack tokens along its path.
The student clicks the correct dropped learning objects before they fade.
As difficulty increases, the character becomes faster, dropped objects become smaller, objects disappear faster, distractors appear, and the tracking zone becomes smaller.
```

Core loop:

```text
Enter round
→ Select grade-based task
→ Select friendly moving character
→ Start predictable character movement
→ Student follows character with cursor
→ Tracking zone measures cursor proximity
→ Character drops learning objects along path
→ Student clicks correct dropped objects before they fade
→ Correct collection updates XP, streak, accuracy, and objects collected
→ Misses or distractors receive gentle retry feedback
→ Difficulty increases gradually and fairly
→ Round summary appears
→ Progress saves fail-soft
```

Gameplay identity:

```text
follow → track → collect → focus → improve
```

Not:

```text
hunt → aim → shoot → defeat
```

---

## Core Gameplay Loop

Implement or refine this loop:

```text
Student enters /gaming/target-tracker
→ Shared Game Shell loads
→ user/profile/progress context loads
→ grade context is resolved
→ assist settings load
→ Target Tracker task dataset loads
→ Ready state appears
→ student starts round
→ grade-based task is selected
→ moving character is selected by difficulty
→ movement pattern is selected
→ educational instruction is generated
→ character begins predictable movement
→ tracking zone renders around character
→ cursor position is tracked
→ cursor-inside-zone time is accumulated
→ character drops learning objects along path
→ dropped objects render dynamic educational labels
→ object lifetime timer starts
→ student clicks/taps objects
→ click validation checks whether object is correct, distractor, or expired
→ correct object collection updates XP/streak/accuracy/objects collected
→ missed/incorrect/distractor clicks receive gentle retry feedback
→ difficulty ramps gradually and fairly
→ round ends at timer or goal completion
→ shared round summary appears
→ Supabase Progress Layer saves result fail-soft
```

---

## Game Concept

The student follows a friendly character across a safe adventure course.

The student practices moving the cursor smoothly and keeping it near the character. A visible or lightly implied tracking zone around the character measures whether the cursor is close enough.

As the character moves, it drops learning objects, trail clues, or backpack learning tokens. The student clicks the correct objects before they fade.

This creates two linked skills:

```text
1. cursor-follow skill: keep the cursor near the moving character
2. click-collection skill: quickly select correct educational objects
```

Correct clicks should feel like helping the character collect learning clues.

Misses should feel recoverable.

The fun comes from:

```text
following a friendly character
collecting learning objects
building smooth cursor control
reacting accurately
improving tracking accuracy
progressing through character difficulty
```

Not from:

```text
hunting
shooting
stealing
tricking the character
chasing enemies
escaping danger
survival threats
combat
punishment
```

---

## Character Progression

Use friendly non-copyrighted characters by difficulty.

Suggested progression:

```text
Early rounds:
snail
turtle
caterpillar

Middle rounds:
rabbit
fox
bird

Advanced rounds:
snake
dragonfly
comet
robot drone
```

Character personality:

```text
snail: slow glide, easy-to-follow beginner character
turtle: steady step, large readable beginner character
caterpillar: soft inching wave, cheerful beginner/mid character
rabbit: gentle hop, quicker but safe
fox: smooth trot, friendly and focused
bird: small flap/glide, light movement
snake: friendly curved slither, not predatory or scary
dragonfly: quick hover drift, agile but safe
comet: smooth streaking arc with cute face, advanced but friendly
robot drone: hover bob with small propeller tilt, advanced but cute
```

Character states should include:

```text
idle
moving
moving right
moving left
moving up / away from user
moving down / toward user
moving diagonally
dropping object
happy collected reaction
surprised missed-object reaction
speed-up state
reduced-motion static pose
```

Avoid:

```text
predator styling
enemy styling
angry reactions
crying
panic
combat poses
hunting cues
chasing behavior
stealing/theft framing
money bags
loot bags
treasure pouches
```

---

## Camera and Visual Style

Use:

```text
friendly 2D / slightly elevated adventure-course perspective
```

The environment should feel like a safe outdoor computer-skills adventure.

Visual style should be:

```text
nature/adventure theme
friendly animal or explorer character
clean, colorful, modern
fun for K–5 without feeling babyish
rounded UI
large readable text
smooth motion
soft trail details
clear objects
bright but not overstimulating
```

Avoid:

```text
scary jungle
dark cave threat
danger survival environment
hunting field
enemy chase layout
combat arena
military tracking interface
surveillance dashboard
treasure/loot economy visuals
```

---

## Screen Layout

Use the existing Shared Game Shell pattern where possible.

### Top Bar

Should come from Shared Game Shell if available.

Include or support:

```text
Back to Gaming
Target Tracker Adventure
Grade level
XP earned this round
Accuracy
Current streak
Time remaining
Sound toggle
Assist
Pause
```

Do not create duplicate top bars.

### Main Play Area

Target Tracker Adventure owns this area.

Include:

```text
friendly moving character
tracking zone around character
cursor-follow feedback
collectible learning objects
optional safe path or trail
object lifetime states
distractor objects where applicable
correct collection feedback
gentle retry feedback
difficulty-ramp cues
```

### Instructions Panel

Include a short instruction based on grade level and task.

Examples:

```text
Follow the turtle and click the letter A when it appears.
Follow the fox and click the answer to 8 + 6.
Follow the rabbit and click the nouns.
Follow the dragonfly and click the equivalent fraction.
Follow the comet and click the word that means evidence.
```

Keep instructions simple and short.

### End-of-Round Summary

Use XP / Round Summary System if available.

Include:

```text
XP earned
Objects collected
Correct clicks
Missed clicks
Accuracy
Tracking accuracy
Best streak
Successful tracking time
Average cursor distance
Level progress
Assist used
Play again
Return to Gaming
Progress saved.
Progress will sync when available.
```

---

## Task System

Create a flexible task system for future expansion.

Suggested task types:

```ts
type TargetTrackerTaskType =
  | "click_target_letter"
  | "click_target_word"
  | "click_correct_math_answer"
  | "click_correct_category"
  | "follow_target_only"
  | "collect_sequence";
```

Each task should include:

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

Example task object:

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

## Dynamic Educational Labels

Dropped objects should render labels dynamically in code.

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

Important rule:

```text
Object containers may be static assets.
Educational labels should be rendered dynamically by code.
Do not bake fixed educational answers into art.
```

---

## Cursor-Follow Tracking Zone

Create a tracking zone around the moving character.

If the cursor is inside the zone, count successful tracking time.

If the cursor is outside the zone, show gentle guidance and keep the round going.

### Tracking Zone Radius by Grade

Use these defaults:

```text
Kindergarten: 140px
1st Grade: 125px
2nd Grade: 110px
3rd Grade: 95px
4th Grade: 80px
5th Grade: 70px
```

Younger grades should have larger tracking zones.

Older grades should have smaller tracking zones, but still fair and accessible.

### Tracking State

Recommended state:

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

### Tracking Feedback

When cursor is inside zone:

```text
show tracking success pulse
increment successful tracking time
update tracking accuracy
award tracking-time XP milestones
```

When cursor is outside zone:

```text
show soft guidance cue
track outside-zone time
do not punish harshly
do not show Game Over
```

Avoid tracking zone visuals that look like:

```text
weapon crosshair
hunting reticle
military target lock
surveillance ring
danger warning
```

---

## Character Movement

Use predictable movement patterns first.

Movement patterns:

```text
horizontal_wave
gentle_diagonal
circular_path
figure_eight_path
checkpoint_path
```

Avoid random chaotic movement for younger grades.

Character movement should be:

```text
smooth
predictable
readable
fair
assist-aware
```

Avoid:

```text
random teleporting
chaotic bouncing
impossible reaction timing
aggressive chase behavior
danger flashes
panic movement
```

### Character State

Recommended state:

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

## Learning Object Drop System

When the drop timer or trigger fires:

```text
character plays dropping-object state
spawn dropped learning object near character trail
render dynamic label container
start object lifetime timer
add object to active collectibles
```

Object placement should:

```text
stay near the character trail
avoid the top bar
avoid hiding behind the character
avoid unreadable edges
avoid overlapping too many objects
remain fair for mouse, trackpad, and touch
```

### Dropped Object State

Recommended state:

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

## Click Validation Flow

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

No XP deduction.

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

## Grade-Based Difficulty

Use grade context to select educational complexity and movement difficulty.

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

The visual style should remain polished and should not feel babyish for older students.

---

## Round Structure

Default round:

```text
60 seconds
```

Include:

```text
Start
Pause
Resume
End Round
Round Summary
Play Again
Return to Gaming
```

Kindergarten and early grades may have slower rounds, larger zones, and more forgiving object lifetimes.

Practice Without Timer may remove or soften the round timer if the shared assist system supports it.

---

## Difficulty Ramp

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
difficulty should increase only while remaining fair
early rounds should be extremely gentle
assist settings may cap or reduce difficulty
do not create impossible precision requirements
do not punish students for needing assist
```

---

## XP and Progression

Use competency XP, not currency.

Award XP for:

```text
correct clicks
staying on or near the moving character
completing the round
accuracy above 80%
improvement over previous best
streak milestones
tracking-time milestones
task mastery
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

## Game-Specific Stats

Track stats for the shared XP / Round Summary System and Supabase Progress Layer.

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

## Supabase Integration

Use existing logged-in user profile and existing helper functions where possible.

Existing or expected helpers may include:

```text
getUserGameProgress(userId, "target_tracker")
saveUserGameProgress(userId, "target_tracker", progressData)
awardXP(userId, "target_tracker", amount, reason)
calculateLevelFromXP(xp)
```

Save after each completed round:

```text
user_id
game_key: target_tracker
grade_level
xp
level
best_score
total_sessions
total_correct
total_attempts
accuracy
tracking_accuracy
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

## Accessibility and Assist Controls

Required:

```text
large readable text
high contrast
reduced motion support
sound toggle
mute option
avoid tiny targets for younger grades
large click zones
fair target spacing
trackpad-friendly click timing
pause button
simple short instructions
visual feedback that does not rely only on sound
```

Assist options:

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

Assist setting effects:

```text
Larger Tracking Zone → increase tracking zone radius
Slower Character → reduce character movement speed
Larger Objects → increase object size and hit radius
Longer Object Lifetime → extend object visibility before fade
Fewer Distractors → reduce distractor spawn rate
Reduced Movement → use simpler paths, reduce bobbing/blur/quick turns
Target Highlight → strengthen correct object outline or hint glow
High Contrast → improve tracking zone, object, and label readability
Sound → enable/disable optional feedback audio
Visual Support → strengthen selected/success/retry/hint states
Touch-Friendly Targets → increase object spacing and hit radius
Practice Without Timer → disable or soften timer pressure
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

Reduced Motion should not make the game harder.

---

## Mouse, Trackpad, and Touch Support

The game should work with:

```text
mouse
trackpad
touchscreen if feasible
```

For trackpad users:

```text
avoid requiring constant clicking while dragging
make click targets fair
do not require right-click
do not require double-click for MVP
use reasonable object sizes
avoid impossible cursor-follow precision
```

---

## Animation Requirements

Use the Target Tracker Adventure animation notes.

Core expectations:

```text
moving character is easy to follow
directional character states are readable
tracking zone clearly communicates cursor proximity
students can tell when they are inside or outside the zone
dropped objects are easy to identify and click
correct collection feels satisfying
misses feel recoverable
difficulty increases gradually and fairly
assist settings improve accessibility without shame
reduced motion meaningfully reduces non-essential motion
shared systems are not duplicated
guardrails are preserved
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

## Sound Design

Use placeholder sound hooks only if actual audio assets are unavailable.

Allowed sounds:

```text
soft nature tone
gentle pop
soft chime
calm success tone
light whoosh
soft trail ping
learning-object drop sparkle
warm collect pop
supportive retry shimmer
quiet outdoor ambience
```

Avoid:

```text
cash register sounds
coin sounds
casino sounds
slot-machine sounds
loot chest sounds
loud buzzers
shame/failure sounds
danger alarms
weapon sounds
bow/gun/sword sounds
trap sounds
predator sounds
monster sounds
hunting horns
surveillance beeps
military lock-on sounds
angry character sounds
crying sounds
panic sounds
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

Do not build enemy AI.

Do not build combat systems.

Do not build projectile systems.

Do not build procedural world generation.

Use `requestAnimationFrame` for smooth character movement and cursor-distance tracking if practical.

Keep performance smooth on student laptops/tablets.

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

Only create these components if they fit the existing repo structure.

If existing shared components already cover some responsibilities, reuse them.

---

## MVP Scope

MVP should include:

```text
/gaming/target-tracker route
Gaming Hub card
grade-based task dataset
reusable task architecture
friendly adventure course play environment
moving character
basic character progression
tracking zone around character
cursor position tracking
cursor-distance calculation
successful tracking time accumulation
dynamic dropped learning objects
object lifetime timer
mouse / trackpad click handling
touch click handling where feasible
correct / incorrect validation
simple distractors for older grades
click accuracy tracking
tracking accuracy tracking
streak tracking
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
click_target_letter
click_target_word
click_correct_math_answer
click_correct_category
follow_target_only
collect_sequence
```

Recommended first character progression:

```text
snail
turtle
caterpillar
rabbit
fox
bird
dragonfly
robot drone
```

Do not overbuild:

```text
complex physics
enemy AI
combat systems
projectiles
procedural world generation
advanced pathfinding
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
store
shop
loot chest
treasure pile
public leaderboard
ranking
chat
messaging
ads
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

* [ ] `/gaming/target-tracker` loads.
* [ ] Target Tracker Adventure card appears on Gaming Hub.
* [ ] Back to Gaming works.
* [ ] Shared Game Shell is used where available.
* [ ] No duplicate shared UI appears.

### Grade Difficulty

* [ ] Grade selector changes educational content.
* [ ] Grade selector changes character speed.
* [ ] Grade selector changes object size.
* [ ] Grade selector changes object lifetime.
* [ ] Grade selector changes tracking-zone radius.
* [ ] Kindergarten uses very slow character, large objects, no distractors, and large tracking zone.
* [ ] 1st grade uses slow character, large objects, and simple words/numbers.
* [ ] 2nd grade supports sight words, nouns/verbs, and simple math answers.
* [ ] 3rd grade supports multiplication, vocabulary, and grammar categories.
* [ ] 4th grade supports fractions, grammar, multi-step math, and more distractors.
* [ ] 5th grade supports academic vocabulary, decimals/fractions, and fair faster movement.
* [ ] Older-grade UI feels polished and not babyish.
* [ ] Younger-grade UI remains friendly and accessible.

### Character Movement

* [ ] Moving character appears and moves smoothly.
* [ ] Character movement is predictable.
* [ ] Character does not move chaotically.
* [ ] Directional character states are readable.
* [ ] Character speed increases appropriately with grade/difficulty.
* [ ] Character remains visually friendly and non-threatening.
* [ ] Reduced Motion reduces character movement effects.

### Cursor Tracking

* [ ] Tracking zone appears around character.
* [ ] Cursor position is tracked.
* [ ] Cursor-inside-zone time is measured.
* [ ] Cursor-outside-zone time is measured.
* [ ] Tracking accuracy updates.
* [ ] Tracking-zone radius changes by grade.
* [ ] Tracking-zone feedback is supportive.
* [ ] Tracking zone does not look like a weapon reticle or hunting target.

### Dropped Objects

* [ ] Character drops or leaves learning objects along its path.
* [ ] Educational object labels render dynamically.
* [ ] Objects are readable.
* [ ] Objects avoid critical UI.
* [ ] Object lifetime timer works.
* [ ] Objects fade gently when expired.
* [ ] Object size changes by grade/difficulty.
* [ ] Distractors appear for older grades.
* [ ] Fixed educational answers are not baked into art.

### Click Validation

* [ ] Correct object clicks register correctly.
* [ ] Incorrect object clicks are handled gently.
* [ ] Distractor clicks are handled gently.
* [ ] Empty clicks are handled safely.
* [ ] Expired objects are handled safely.
* [ ] Correct clicks award XP.
* [ ] Incorrect clicks do not deduct XP.
* [ ] Click accuracy updates.
* [ ] Correct clicks update streak.
* [ ] Missed clicks update according to product policy.

### Difficulty Ramp

* [ ] Character speed can increase.
* [ ] Object size can decrease.
* [ ] Object lifetime can shorten.
* [ ] Distractors can increase.
* [ ] Tracking zone can shrink.
* [ ] Movement complexity can increase.
* [ ] Difficulty remains fair.
* [ ] Assist settings can cap or reduce difficulty.

### XP / Summary / Save

* [ ] Correct clicks award XP.
* [ ] Tracking-time milestones can award XP.
* [ ] Round completion can award XP.
* [ ] Accuracy bonus can award XP if implemented.
* [ ] Personal best bonus can award XP if implemented.
* [ ] Round summary appears.
* [ ] Game-specific stats are passed to summary.
* [ ] Progress attempts to save to Supabase.
* [ ] Game continues if Supabase save fails.
* [ ] “Progress will sync when available.” appears if save fails.
* [ ] Raw backend errors are not shown.

### Accessibility

* [ ] Large readable text is used.
* [ ] High Contrast works or is safely stubbed.
* [ ] Reduced Motion works or is safely stubbed.
* [ ] Sound toggle works or is safely stubbed.
* [ ] Larger Tracking Zone works or is safely stubbed.
* [ ] Slower Character works or is safely stubbed.
* [ ] Larger Objects works or is safely stubbed.
* [ ] Longer Object Lifetime works or is safely stubbed.
* [ ] Fewer Distractors works or is safely stubbed.
* [ ] Reduced Movement works or is safely stubbed.
* [ ] Target Highlight works or is safely stubbed.
* [ ] Touch-Friendly Targets works or is safely stubbed.
* [ ] Practice Without Timer works or is safely stubbed.
* [ ] Visual feedback does not rely only on sound.
* [ ] Assist options do not shame the student.

### Mouse / Trackpad / Touch

* [ ] Mouse input works reliably.
* [ ] Trackpad input is reasonably playable.
* [ ] Touch input works where implemented.
* [ ] No right-click is required.
* [ ] No double-click is required for MVP.
* [ ] Targets are fair for trackpad users.
* [ ] Young-grade targets are not tiny.

### Sound

* [ ] Sounds are optional.
* [ ] Sound toggle mutes Target Tracker Adventure sounds.
* [ ] No cash register sounds.
* [ ] No coin sounds.
* [ ] No casino sounds.
* [ ] No slot-machine sounds.
* [ ] No loot chest sounds.
* [ ] No loud buzzer.
* [ ] No shame/failure sounds.
* [ ] No danger alarms.
* [ ] No weapon sounds.
* [ ] No hunting sounds.
* [ ] No surveillance or military lock-on sounds.
* [ ] No angry character sounds.
* [ ] Visual feedback still works with sound off.

### Guardrails

* [ ] No monetization language.
* [ ] No coins/gems/cash.
* [ ] No store/shop.
* [ ] No loot chest.
* [ ] No public leaderboard/ranking.
* [ ] No chat/messaging.
* [ ] No combat UI.
* [ ] No weapons.
* [ ] No bows/arrows as weapons.
* [ ] No traps.
* [ ] No enemies/monsters/predators.
* [ ] No hunting visuals.
* [ ] No danger signs.
* [ ] No harsh red failure UI.
* [ ] No scary jungle.
* [ ] No surveillance visuals.
* [ ] No military targeting reticles.
* [ ] No stealing/theft framing.
* [ ] No angry character reactions.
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

Deliver a working or refined Target Tracker Adventure MVP that:

```text
loads at /gaming/target-tracker
appears in the Gaming Hub
uses the shared game architecture
uses shared assist controls
uses shared XP / Round Summary
uses Supabase save helpers if available
supports grade-adjusted cursor tracking and educational object collection
shows a friendly moving character
renders a tracking zone around the character
measures cursor proximity and tracking accuracy
drops learning objects along the character path
renders educational labels dynamically
supports correct object click validation
supports distractors for older grades
supports object lifetime and gentle expiration
supports click accuracy, tracking accuracy, objects collected, missed clicks, best streak, successful tracking time, and average cursor distance
awards XP as educational progress
supports reduced motion, high contrast, larger tracking zone, slower character, larger objects, longer object lifetime, fewer distractors, target highlight, touch-friendly targets, practice without timer, and sound toggle where practical
saves progress fail-soft
avoids monetization, public ranking, combat, weapons, enemies, hunting, military targeting, surveillance, theft framing, scary danger framing, and shame-based feedback
```

Prioritize:

```text
friendly character-follow interaction
smooth cursor tracking
readable dropped objects
fair click accuracy
dynamic educational content
accessibility
maintainability
reusable task architecture
```

Over:

```text
complex game engine features
chaotic movement
enemy/chase mechanics
combat mechanics
weapon systems
loot/currency systems
public scoring
unnecessary new systems
```

```
```
