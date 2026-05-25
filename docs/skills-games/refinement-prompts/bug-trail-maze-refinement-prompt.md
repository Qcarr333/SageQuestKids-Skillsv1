````markdown
# Bug Trail Maze Refinement Prompt

**File:** `/docs/skills-games/refinement-prompts/bug-trail-maze-refinement-prompt.md`  
**Game:** Bug Trail Maze  
**Module:** Sage Quest Kids – Skills  
**Prompt Type:** Codex refinement prompt  
**Purpose:** Refine or complete the Bug Trail Maze mouse-control game using the existing Sage Quest Kids codebase, shared systems, and prepared implementation-support assets.

---

## Codex Prompt

You are working inside the existing Sage Quest Kids application.

Goal:

Refine or complete the **Bug Trail Maze** Skills Module game.

Bug Trail Maze is a K–5 educational mouse-control and pointer-tracking game where students guide a friendly bug through gentle garden trails, hover checkpoints, click targets, and smooth maze paths.

The game helps students improve:

- mouse tracking
- smooth cursor movement
- pointer accuracy
- path following
- hover control
- click accuracy
- hand-eye coordination
- sequencing
- visual focus
- fine motor confidence
- calm persistence

Bug Trail Maze should feel calm, exploratory, skill-building, friendly, readable, and supportive.

It should not feel like a scary maze, trap course, racing game, bug-smashing game, combat game, public competition, or punishing precision test.

The focus is:

```text
building smooth pointer control and fine motor confidence
````

Do not copy existing games, brands, UI, audio, or art.

---

## Important Architecture Rules

Do not rebuild the entire app.

Do not create a new authentication system.

Do not create a new profile system.

Do not create a new progress backend.

Do not create a Keyboard Coach or keyboard panel for this game.

Do not create duplicate top bars, pause modals, assist panels, round summaries, save-status systems, or shared UI systems if existing shared versions are available.

Use existing shared systems wherever available:

```text
Shared Game Shell
Accessibility / Assist Controls
XP / Round Summary System
Supabase Progress Layer
Gaming Hub
grade selector
existing user profile
existing Supabase helpers
existing XP/progression helpers
existing styling/design system
existing shared game components
```

If Bug Trail Maze already exists in the repo, refine it instead of replacing it wholesale.

---

## Primary Route

Create, complete, or refine:

```text
/gaming/bug-trail-maze
```

The game should be reachable from the existing Gaming Hub.

---

## Gaming Hub Integration

Add or verify the Bug Trail Maze card in the Gaming Hub.

Game card:

```text
Title: Bug Trail Maze
Description: Guide a friendly bug through paths, collect learning items, and practice smooth mouse control.
Skills: Mouse tracking, cursor control, path accuracy, focus, sequencing
Recommended grades: K–5
```

Do not create a separate hub or route system.

---

## Primary Asset References

Use these implementation-support assets:

```text
/assets/skills/bug-trail-maze/background.png
/assets/skills/bug-trail-maze/sprite-sheet.png
/assets/skills/bug-trail-maze/ui-state-sheet.png
/assets/skills/bug-trail-maze/interaction-state-diagram.png
/assets/skills/bug-trail-maze/asset-manifest.md
/assets/skills/bug-trail-maze/animation-notes.md
/assets/skills/bug-trail-maze/sound-notes.md
/assets/skills/bug-trail-maze/reference/README.md
```

These assets are planning/reference materials. Do not force exact pixel-perfect recreation unless the current project architecture supports it.

Use the written notes and manifest as the stronger source of truth when visual assets conflict with implementation constraints.

---

## Related Shared-System References

Use these shared-system specs if they exist:

```text
/docs/skills-games/shared-systems/shared-game-shell-spec.md
/docs/skills-games/shared-systems/accessibility-assist-controls-spec.md
/docs/skills-games/shared-systems/xp-round-summary-system-spec.md
/docs/skills-games/shared-systems/supabase-progress-layer-spec.md
```

---

## Existing Original Prompt Reference

The original build prompt established these core requirements:

```text
/docs/skills-games/initial-build-prompts/Bug-Trail-Maze.md
```

If this exact file path does not exist, use the available original Bug Trail Maze prompt content in the repo or the current planning docs.

Preserve the original intent:

* K–5 educational mouse-control mini-game
* `/gaming/bug-trail-maze`
* Gaming Hub integration
* grade-scaled mouse path control
* friendly bug / garden / nature trail theme
* educational item collection
* path accuracy tracking
* smooth cursor movement
* hover and click control
* XP/progression
* Supabase save behavior
* accessibility support
* sound toggle
* no coins/gems/cash
* no store/shop
* no public leaderboard
* no chat
* no harsh punishment
* no bug-smashing
* no combat
* no scary maze/trap course

---

## Core Product Concept

Students guide a friendly bug through a garden trail or maze using the mouse, trackpad, or touch input.

Students may:

```text
follow glowing paths
stay within soft trail boundaries
hover at checkpoints
click friendly garden targets
collect educational items
collect items in a required order
avoid distractors where grade-appropriate
complete trails and earn XP as skill progress
```

Correct movement and choices can:

```text
light up path segments
activate checkpoints
make flowers bloom
complete hover rings
collect correct learning items
build trail streaks
increase path accuracy
complete a garden trail
earn XP as skill progress
```

The game should feel:

```text
calm
friendly
exploratory
nature-based
skill-building
readable
supportive
private-practice oriented
fine-motor focused
```

It should not feel:

```text
scary
punishing
combat-based
bug-smashing based
race-based
trap-based
casino-like
loot-based
leaderboard-driven
high-pressure
```

---

## Core Gameplay Loop

Implement or refine this loop:

```text
Student enters /gaming/bug-trail-maze
→ Shared Game Shell loads
→ user/profile/progress context loads
→ grade context is resolved
→ assist settings load
→ trail pattern dataset loads
→ Ready state appears
→ student starts trail
→ grade-based trail challenge is selected
→ trail path is built
→ checkpoints are placed
→ hover targets are placed where applicable
→ click targets and/or educational items are placed where applicable
→ active trail overlay appears
→ pointer tracking begins
→ student guides bug along the trail
→ Bug Trail Maze validates pointer position, path accuracy, hover control, and click targets
→ on-path movement advances trail progress
→ hover checkpoints test steady pointer control
→ click targets test pointer accuracy
→ correct learning item collection awards XP
→ off-path or incorrect interactions give gentle recovery feedback
→ trail complete state appears
→ round summary appears
→ Supabase Progress Layer saves round result
```

Important:

```text
Bug Trail Maze validates pointer movement, hover control, click targets, educational item collection, and path accuracy.
This is a mouse-control game.
Do not show Keyboard Coach.
Do not show a keyboard panel.
Off-path behavior is recoverable and fail-soft.
Clicking is pointer accuracy practice, not bug-smashing or combat.
```

---

## Shared-System Ownership

### Bug Trail Maze owns

```text
bug movement
trail path overlays
hover targets
checkpoint states
click targets
educational collectible items
pointer tracking
path accuracy
trail flow / smoothness feedback
off-path retry feedback
goal reached feedback
game-specific stats
```

### Shared Game Shell owns

```text
route wrapper
top bar
Back to Gaming
grade context display
XP display
path accuracy display
trail streak display
sound control
assist access
pause access
pause modal
summary placement where applicable
```

### Accessibility / Assist Controls owns

```text
Wider Trail
Larger Targets
Larger Collectibles
Slower Guide
Extra Path Glow
Show Checkpoint Hints
Show Hint
Reduced Motion
High Contrast
Practice Without Timer
Sound
Reduced Simultaneous Targets
Restart Current Maze if shared pattern exists
```

### XP / Round Summary System owns

```text
Round Complete summary
XP Earned
Level Progress
Path Accuracy
Hover Accuracy
Click Accuracy
Items Collected
Correct Items
Missed / Incorrect Items
Best Streak
Correct / Attempts
game-specific stats display
Play Again
Return to Gaming
save status display
```

### Supabase Progress Layer owns

```text
progress loading
progress saving
XP persistence
game_specific_stats persistence
sync-later fail-soft behavior
```

---

## Screen Layout Requirements

Use the existing Shared Game Shell pattern where possible.

### Top Bar

Should come from Shared Game Shell if available.

Include or support:

```text
Back to Gaming
Bug Trail Maze
Grade
XP earned this round
Path Accuracy
Current Streak / Trail Streak
Sound
Assist
Pause
```

Do not create duplicate top bars.

### Instruction Panel

Include a short instruction for the current trail task.

Examples:

```text
Guide the ladybug along the path and collect the nouns.
Follow the glowing trail.
Hold steady at the flower checkpoint.
Click the glowing leaf.
Collect claim, evidence, and reasoning in order.
```

Use short, readable instructions.

### Main Maze Area

Bug Trail Maze owns this area.

Include:

```text
magical bug garden background
trail/path overlay
friendly bug character
checkpoint markers
hover targets
click targets
educational collectible items
distractor items where grade-appropriate
start and goal markers
path accuracy feedback
off-path recovery guide
```

### Help / Assist Area

Use shared Accessibility / Assist Controls if available.

Optional game-specific helper controls may include:

```text
Show Hint
Restart Current Trail
Wider Trail
Larger Targets
Practice Without Timer
```

Do not create a separate duplicate assist system if shared assist controls already exist.

### End-of-Round Summary

Use XP / Round Summary System if available.

Include:

```text
XP earned
Trails completed
Path accuracy
Hover accuracy
Click accuracy
Items collected
Correct items
Incorrect items touched
Missed items
Best streak
Level progress
Play Again
Return to Gaming
Progress saved.
Progress will sync when available.
```

---

## Visual Direction

Use the prepared Bug Trail Maze visual direction:

```text
deep navy background
magical twilight bug garden environment
leaf green
soft teal path glow
soft cyan highlights
gentle lime success glow
warm gold guide-light accents
soft purple assist/retry states
white/slate rounded panels
warm orange sync-later/fail-soft status only
calm garden paths
leaf halos
checkpoint details
friendly bug visuals
```

Avoid:

```text
coins
gems
cash
wallet/store/shop visuals
loot chest
public leaderboard/ranking
chat/social visuals
combat UI
weapons/enemies
bug-smashing imagery
traps/spikes/danger signs
scary maze visuals
scary bug faces
harsh red failure states
Game Over screens
duplicate shared UI
Keyboard Coach
keyboard panel
race finish line
countdown pressure
```

---

## Challenge / Task System

Create or refine a flexible trail task system so new educational activities can be added later.

Suggested task types:

```text
collect_letters
collect_shapes
collect_numbers_in_order
collect_word
collect_category_items
collect_sequence
collect_math_answer
collect_sentence_parts
collect_equivalent_values
collect_claim_evidence_reasoning
pass_through_checkpoint
hover_checkpoint
click_target_checkpoint
mixed_tracking_path
```

Each task object should include:

```ts
type BugTrailMazeTaskType =
  | "collect_letters"
  | "collect_shapes"
  | "collect_numbers_in_order"
  | "collect_word"
  | "collect_category_items"
  | "collect_sequence"
  | "collect_math_answer"
  | "collect_sentence_parts"
  | "collect_equivalent_values"
  | "collect_claim_evidence_reasoning"
  | "pass_through_checkpoint"
  | "hover_checkpoint"
  | "click_target_checkpoint"
  | "mixed_tracking_path";

type BugTrailMazeDifficulty = "easy" | "medium" | "hard";

type BugTrailMazeTaskItem = {
  id: string;
  label: string;
  isCorrect?: boolean;
  orderIndex?: number;
};

type BugTrailMazeTask = {
  grade_level: number;
  task_type: BugTrailMazeTaskType;
  instruction: string;
  path_difficulty: "easy" | "medium" | "hard";
  path_width: number;
  correct_items: BugTrailMazeTaskItem[];
  distractor_items?: BugTrailMazeTaskItem[];
  required_order?: boolean;
  item_size: number;
  xp_value: number;
  hint?: string;
  difficulty: BugTrailMazeDifficulty;
};
```

Example task:

```ts
const exampleTask: BugTrailMazeTask = {
  grade_level: 3,
  task_type: "collect_category_items",
  instruction: "Guide the beetle along the trail and collect only the adjectives.",
  path_difficulty: "medium",
  path_width: 90,
  correct_items: [
    { id: "blue", label: "blue", isCorrect: true },
    { id: "quick", label: "quick", isCorrect: true }
  ],
  distractor_items: [
    { id: "run", label: "run", isCorrect: false },
    { id: "dog", label: "dog", isCorrect: false }
  ],
  required_order: false,
  item_size: 64,
  xp_value: 25,
  hint: "Adjectives describe nouns.",
  difficulty: "medium"
};
```

Older-grade example:

```ts
const olderGradeTask: BugTrailMazeTask = {
  grade_level: 5,
  task_type: "collect_claim_evidence_reasoning",
  instruction: "Collect the paragraph parts in order: claim, evidence, reasoning.",
  path_difficulty: "hard",
  path_width: 70,
  correct_items: [
    { id: "claim", label: "Claim", isCorrect: true, orderIndex: 0 },
    { id: "evidence", label: "Evidence", isCorrect: true, orderIndex: 1 },
    { id: "reasoning", label: "Reasoning", isCorrect: true, orderIndex: 2 }
  ],
  distractor_items: [
    { id: "setting", label: "Setting", isCorrect: false },
    { id: "character", label: "Character", isCorrect: false }
  ],
  required_order: true,
  item_size: 52,
  xp_value: 35,
  hint: "A strong response often makes a claim, supports it with evidence, then explains the reasoning.",
  difficulty: "hard"
};
```

---

## Trail / Maze System

Keep MVP simple.

Use predefined path layouts rather than complex procedural generation.

Suggested path types:

```text
straight_path
gentle_curve
s_curve
loop_path
zigzag_path
branching_path
checkpoint_path
hover_hold_path
click_target_path
mixed_tracking_path
wide_beginner_trail
narrow_precision_trail
multi_checkpoint_maze
```

Do not overbuild procedural maze generation for MVP.

Preferred implementation:

```text
SVG paths with visible trail width
generous invisible hit zones around paths
predefined path templates by grade
simple checkpoint coordinate arrays
simple collectible coordinate arrays
```

If exact path collision detection is complex, implement a simpler MVP:

```text
Use path segments as large invisible zones.
Track whether cursor is near the bug/path area.
Track checkpoint and collectible collision with generous radii.
Add TODO comments for more precise collision later.
```

Prioritize reliable playability over complex path math.

---

## Controls

Support:

```text
mouse
trackpad
touch if practical
```

Do not require:

```text
right-click
double-click
constant clicking while dragging
precise drag mechanics for K–2
```

Optional control modes:

```text
Follow cursor mode:
Bug follows cursor directly.

Click-and-guide mode:
Student clicks start, then moves cursor through path.

Touch mode:
Student drags bug with finger.
```

For MVP, implement the simplest reliable mode first.

Recommended MVP:

```text
Follow cursor mode with generous path hit detection.
```

---

## Path Control / Tracking

Track:

```text
time spent inside the path
time spent outside the path
path accuracy percentage
correct items collected
incorrect items touched
completion time
smoothness if practical
path exits
best trail streak
```

Validation flow:

```text
Pointer enters gameplay area
→ track pointer position
→ calculate distance to active path or active hit zone
→ determine on-path / near-edge / off-path state
→ update bug position
→ update path accuracy
→ update trail streak
→ update checkpoint or item collision
```

If pointer is on path:

```text
update bug position / guide position
accumulate on-path time
update Trail Flow / Path Accuracy
show teal / lime active path feedback
move toward current checkpoint
```

If pointer leaves path:

```text
increment off_path_count if threshold exceeded
bug pauses gently
show soft purple retry shimmer
show guide-light path back
display supportive message
no XP deduction
wait for pointer to return to path
```

Friendly copy:

```text
Almost — guide the bug back to the trail.
Keep going.
Try the glowing path.
Return to the trail.
```

Avoid:

```text
Wrong
Failed
You lost
Game Over
Off track
Mistake
```

---

## Educational Item Collection

The original prompt includes educational item collection. Preserve this mechanic.

Collectible items may be:

```text
letters
numbers
shapes
sight words
grammar words
math answers
sentence parts
sequence cards
equivalent values
claim/evidence/reasoning cards
```

Correct item behavior:

```text
gentle chime if sound is on
flower blooms
item glows
bug celebrates lightly
XP awarded
correct_items_collected increments
trail continues
```

Incorrect item behavior:

```text
gentle “Try again”
item wiggles softly
no harsh sound
no XP loss
incorrect_items_touched increments
continue playing
```

Required order behavior:

```text
if item is correct and next in sequence:
  collect item
  advance required_order index
else if item is correct but out of order:
  show gentle sequence hint
  no XP loss
  allow continued play
else:
  show gentle retry feedback
  no XP loss
```

Use educational collection as part of the trail challenge, not as a currency system.

---

## Hover Checkpoint Behavior

Hover checkpoints help students practice steady pointer control.

Flow:

```text
Checkpoint reached
→ activate hover ring
→ start hover timer
→ pointer inside hover target?
→ fill hover progress ring
→ hover complete?
→ checkpoint complete
```

If pointer leaves hover target:

```text
pause hover timer or slowly decay progress
show gentle guidance
no XP loss
allow retry
```

Supportive copy:

```text
Hold steady.
Nice control!
Checkpoint reached.
```

Avoid:

```text
Don’t move!
Failed!
Hold perfectly!
```

---

## Click Target Behavior

Click targets help students practice pointer accuracy.

Flow:

```text
Click target appears
→ student moves pointer over target
→ student clicks
→ validate click inside target
```

Successful click:

```text
click_targets_completed + 1
total_correct + 1
click_accuracy updates
show “Great click!”
advance trail progress
```

Missed click:

```text
total_attempts + 1
show soft retry cue
keep target visible
no XP loss
allow retry
```

Important:

```text
Clicking is pointer accuracy practice, not bug-smashing or combat.
```

Avoid:

```text
weapon crosshair
military reticle
shooting target
bug-smashing target
hit marker
red X
combat flash
```

---

## Grade-Based Difficulty

Use grade context to select challenge difficulty and content.

### Kindergarten

Use:

```text
very wide path
simple shapes/colors/letters
large collectibles
few turns
no timer by default
no distractors or very few
large targets
gentle pointer feedback
```

Examples:

```text
Collect all letter A flowers.
Follow the path to the red circle.
Pick up numbers 1, 2, 3 in order.
```

### 1st Grade

Use:

```text
wide path
simple sight words
letter sounds
basic counting/addition
very few distractors
large collectibles
```

Examples:

```text
Collect the word “cat.”
Collect the pictures that start with M.
Collect the answer to 4 + 2.
```

### 2nd Grade

Use:

```text
medium-wide path
story sequence items
nouns/verbs
addition/subtraction
simple distractors
moderate hover targets
```

Examples:

```text
Collect the events in order: first, next, last.
Collect only verbs.
Collect the answer to 15 - 7.
```

### 3rd Grade

Use:

```text
medium path
multiplication facts
grammar categories
cause/effect
vocabulary
moderate distractors
```

Examples:

```text
Collect the adjectives.
Collect the answer to 6 x 7.
Collect the cause before the effect.
```

### 4th Grade

Use:

```text
narrower path but still accessible
sentence components
fractions/decimals
vocabulary/context clues
more distractors
larger trackpad-friendly hit zones
```

Examples:

```text
Collect the subject, then predicate.
Collect equivalent fractions.
Collect the best vocabulary word for the sentence.
```

### 5th Grade

Use:

```text
most challenging path but still fair
academic vocabulary
claims/evidence/reasoning
fractions/decimals/percent
paragraph sequencing
moderate distractors
sequenced collection
```

Examples:

```text
Collect claim, evidence, reasoning in order.
Collect 0.25, 1/4, and 25%.
Collect events in the correct paragraph order.
```

---

## Visual Progression

Use grade-appropriate visual challenge without making the game scary.

Suggested visual progression:

```text
Early grades:
wide garden trails, large flower targets, bright friendly paths

Middle grades:
winding flower paths, medium checkpoints, simple distractors

Older grades:
forest trails, glowing garden paths, crystal garden paths, coded/circuit-inspired trail details if appropriate
```

Correct collection may:

```text
make flowers bloom
activate trail markers
light guide beacons
make a checkpoint glow
fill a trail progress path
```

Do not introduce:

```text
selling items
buying upgrades
market/shop themes
money/currency metaphors
treasure piles
loot chests
```

---

## XP and Progression

Use competency XP, not currency.

Award XP for:

```text
staying on path
correct item collection
correct sequence completion
hover checkpoint completion
click target completion
completing maze/trail
high path accuracy
no incorrect items
new personal best
improvement over previous round
```

Do not deduct XP.

Example XP values:

```text
Correct item: 3 XP
Correct sequence item: 5 XP
Hover checkpoint: 3 XP
Click target: 3 XP
Complete maze/trail: 15 XP
Path accuracy above 80%: 15 XP bonus
No incorrect items: 10 XP bonus
New personal best: 20 XP bonus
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
treasure reward
```

XP is educational progress, not money or currency.

---

## Round Structure

Default round:

```text
one trail / maze task or a short sequence of trails
```

K–2:

```text
short challenge-count rounds
very wide paths
large targets
no timer pressure by default
few or no distractors
generous recovery
```

3rd–5th:

```text
longer trails
more educational item collection
moderate distractors
sequencing/category tasks
optional timer if product model supports it
still trackpad-friendly
```

Round supports:

```text
Start
Pause
Resume
Restart Trail
End Round
Play Again
Return to Gaming
```

---

## Assist Settings Integration

Bug Trail Maze should consume shared Accessibility / Assist Controls.

Relevant settings:

```text
soundEnabled
reducedMotion
highContrast
largerTargets
largerCollectibles
widerTrail
slowerGuide
slowerMode
extraPathGlow
showCheckpointHints
showHint
practiceWithoutTimer
reducedSimultaneousTargets
```

Setting effects:

```text
Wider Trail → increase active path width and hit radius
Larger Targets → increase hover/click target radius
Larger Collectibles → increase educational item size
Slower Guide → slow bug/guide movement if animated
Extra Path Glow → brighten active path and guide-light route
Show Checkpoint Hints → show next checkpoint beacon
Show Hint → reveal short instructional hint
Reduced Motion → remove bug bounce, particle trails, and path pulsing
High Contrast → strengthen path borders and target outlines
Practice Without Timer → hide/disable timer pressure
Reduced Simultaneous Targets → show one active target/checkpoint/item group at a time
Sound → mute/unmute Bug Trail Maze sound hooks
```

Assist use should never reduce XP.

Do not show assist use publicly.

Do not use labels like:

```text
Easy Mode
Weak Mode
Bad at Mouse
Poor Control
Slow Learner
Remedial Mode
Disabled Mode
```

---

## Pause / Resume Behavior

Pause flow:

```text
User clicks Pause
→ Shared Game Shell sets isPaused = true
→ Bug Trail Maze freezes pointer tracking
→ pause timer
→ freeze bug movement
→ freeze checkpoint progress
→ disable gameplay input
→ show shared pause modal
```

Resume flow:

```text
isPaused = false
→ resume timer
→ re-enable pointer tracking
→ keep current trail segment
→ keep current checkpoint progress
→ continue safely
```

Restart:

```text
reset current trail state
return to Ready or start new trail
```

Exit:

```text
cleanup temporary game state
navigate to Gaming Hub
```

---

## End Round / Summary Flow

At round end:

```text
stop pointer tracking
freeze current trail state
calculate XP earned
calculate path accuracy
calculate hover accuracy
calculate click accuracy
calculate best trail streak
calculate item collection stats
build Bug Trail Maze game_specific_stats
build SkillGameRoundResult
show XP / Round Summary System
attempt Supabase save
```

Recommended Bug Trail Maze stats:

```ts
type BugTrailMazeRoundStats = {
  trails_completed: number;
  checkpoints_reached: number;
  hover_targets_completed?: number;
  click_targets_completed?: number;
  path_accuracy: number;
  hover_accuracy?: number;
  click_accuracy?: number;
  path_exits?: number;
  off_path_count?: number;
  average_off_path_count?: number;
  completion_time?: number;
  correct_items_collected?: number;
  incorrect_items_touched?: number;
  missed_items?: number;
  required_sequence_completed?: boolean;
  mastered_task_types?: string[];
  task_type?: string;
  best_trail_streak: number;
  current_trail_streak?: number;
  smoothest_trail?: number;
  average_hover_hold_time?: number;
  total_pointer_distance?: number;
  average_cursor_control_score?: number;
  total_correct: number;
  total_attempts: number;
  assist_mode_used?: boolean;
  assist_settings_used?: boolean;
  grade_level?: string;
};
```

Recommended round result:

```ts
type BugTrailMazeRoundResult = {
  game_key: "bug_trail_maze";
  grade_level?: string;
  xp_earned: number;
  accuracy?: number;
  path_accuracy?: number;
  total_correct: number;
  total_attempts: number;
  best_streak: number;
  game_specific_stats: BugTrailMazeRoundStats;
};
```

---

## Supabase Integration

Use existing logged-in user profile and existing helper functions where possible.

Existing or expected helpers may include:

```text
getUserGameProgress(userId, "bug_trail_maze")
saveUserGameProgress(userId, "bug_trail_maze", progressData)
awardXP(userId, "bug_trail_maze", amount, reason)
calculateLevelFromXP(xp)
```

Save after completed round:

```text
user_id
game_key: bug_trail_maze
grade_level
xp
level
best_score
total_sessions
total_correct
total_attempts
accuracy
path_accuracy
current_difficulty
best_streak
mastered_task_types
game_specific_stats
updated_at
```

Game-specific stats may include:

```text
path_accuracy
path_exits
completion_time
correct_items_collected
incorrect_items_touched
required_sequence_completed
task_type
assist_mode_used
average_cursor_control_score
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

## Sound Design

Use placeholder sound hooks only if actual audio assets are not available.

Allowed sounds:

```text
soft chime
gentle pop
nature tone
soft leaf rustle
calm completion tone
light whoosh
soft garden chime
guide-light sparkle
friendly bug movement cue
```

Avoid:

```text
coin sounds
cash register sounds
casino sounds
slot-machine sounds
jackpot sounds
loot chest sounds
leaderboard fanfare
race finish horn
loud buzzer
failure/shame sounds
alarm/siren
combat sounds
weapon sounds
bug-squash sounds
trap sounds
scary insect sounds
maze-horror ambience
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

## Animation Requirements

Use the Bug Trail Maze animation notes.

Core expectations:

```text
active trail is readable
bug position is clear
pointer tracking feels responsive
hover targets are easy to understand
click targets are clearly non-combat
off-path recovery is gentle and fail-soft
goal completion feels rewarding without coins/gems/cash
pause freezes gameplay correctly
assist settings apply immediately where safe
reduced motion is respected
high contrast improves readability
```

Avoid:

```text
trap animations
bug injury animations
bug-smashing effects
combat hit effects
screen shake
rapid flashing
danger flashes
harsh red failure UI
path collapse
scary maze effects
race finish banners
coin/gem/cash effects
jackpot effects
Game Over screens
```

---

## Accessibility Requirements

Required:

```text
large readable text
high contrast mode
reduced motion support
sound toggle
mute option
trackpad-friendly control
touch-friendly control if practical
avoid tiny targets
avoid time pressure for K–1
provide wide path assist
provide slow mode if movement is animated
provide larger targets/collectibles
provide extra path glow
provide checkpoint hints
provide short clear instructions
no rapid flashing
non-color-only feedback
```

Assist options:

```text
Wider Trail
Slower Guide
Larger Targets
Larger Collectibles
Show Hint
Extra Path Glow
Show Checkpoint Hints
Practice Without Timer
Reduced Simultaneous Targets
Restart Current Trail
```

Do not shame students for using assist modes.

Do not reduce XP because assist settings were used.

---

## Achievements

Use existing achievement helper if available.

Suggested achievements:

```text
first_trail_completed
smooth_path_80
smooth_path_90
no_wrong_turns
sequence_trail_master
bug_guide_level_1
checkpoint_helper
steady_hover
great_clicker
```

Do not build a new achievement system if one already exists.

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

Do not build a complex physics/game engine.

Do not build advanced procedural maze generation for MVP.

Keep code modular and easy to extend.

Use `requestAnimationFrame` only if needed for smooth movement.

Prioritize reliability over complex maze detection.

Recommended architecture:

```text
BugTrailMazeGame
MazePath
BugCharacter
CollectibleTrailItem
CheckpointMarker
HoverCheckpoint
ClickTarget
PathAccuracyMeter
MazeInstructionPanel
TrailProgressPanel
useBugTrailMazeEngine
```

Only create these components if they fit the existing repo structure.

If existing shared components already cover some responsibilities, reuse them.

Do not create Keyboard Coach or a keyboard panel.

---

## MVP Scope

MVP should include:

```text
/gaming/bug-trail-maze route
Gaming Hub card
grade-based task dataset
predefined trail layouts
ready/start state
main trail gameplay loop
friendly bug follows cursor or guide method
active trail overlay
path accuracy tracking
off-path gentle recovery
checkpoint markers
educational collectible items
correct item collection
incorrect item gentle feedback
optional hover checkpoint
optional click target
XP/streak/accuracy tracking
round summary
Supabase save attempt
fail-soft save copy
pause/resume
assist settings consumption
wider trail support
larger targets/collectibles support
reduced motion support
high contrast support
sound hooks or safe stubs
```

Do not overbuild:

```text
complex procedural maze generation
advanced physics
multiplayer
public rankings
teacher dashboards
inventory systems
shops
loot systems
combat systems
bug-smashing mechanics
custom auth/profile/progress systems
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
coins
gems
cash
wallet
store/shop
loot chest
public leaderboard
ranking
chat
combat UI
weapons/enemies
bug-smashing imagery
traps
spikes
danger signs
scary maze visuals
scary bug faces
harsh red failure UI
Game Over failure screen
XP deduction for mistakes
shame-based feedback
race finish line
countdown pressure
raw backend errors shown to students
cash register sounds
casino sounds
coin pickup sounds
loot chest sounds
leaderboard fanfare
race finish horn
loud buzzer
failure/shame sounds
bug-squash sounds
combat sounds
trap sounds
maze-horror ambience
```

---

## Testing Checklist

After implementation, run the project’s existing lint/type/build/test commands if available.

Verify:

### Route / Hub

* [ ] `/gaming/bug-trail-maze` loads.
* [ ] Bug Trail Maze card appears on Gaming Hub.
* [ ] Back to Gaming works.
* [ ] Shared Game Shell is used where available.

### Grade Difficulty

* [ ] Grade selector changes path/content difficulty.
* [ ] Kindergarten uses wide paths and simple items.
* [ ] 1st grade uses wide paths, simple sight words, letter sounds, and basic counting/addition.
* [ ] 2nd grade uses medium-wide paths, nouns/verbs, sequencing, addition/subtraction.
* [ ] 3rd grade uses grammar categories, multiplication facts, vocabulary, cause/effect.
* [ ] 4th/5th grade uses grammar, paragraph, vocabulary, math logic, equivalent values, or claim/evidence/reasoning.
* [ ] Difficulty remains fair for trackpad users.

### Gameplay

* [ ] Bug garden scene appears.
* [ ] Trail/path appears.
* [ ] Bug follows cursor or chosen control method reliably.
* [ ] Path accuracy is tracked.
* [ ] On-path state is detected.
* [ ] Off-path state is forgiving.
* [ ] Leaving path does not harshly fail the round.
* [ ] Student can return to the path and continue.
* [ ] Correct items can be collected.
* [ ] Incorrect items give gentle feedback.
* [ ] Required-order tasks work if enabled.
* [ ] Hover checkpoint works if enabled.
* [ ] Click target works if enabled.
* [ ] Trail complete state appears.
* [ ] XP is awarded.
* [ ] XP is not deducted.

### Shared Systems

* [ ] Shared Game Shell owns the top bar.
* [ ] Shared pause modal is used if available.
* [ ] Shared assist panel is used if available.
* [ ] Shared XP / Round Summary is used if available.
* [ ] No duplicate top bar appears.
* [ ] No duplicate assist panel appears.
* [ ] No duplicate round summary appears.
* [ ] Keyboard Coach does not appear.
* [ ] No keyboard panel appears.

### XP / Summary / Save

* [ ] XP is awarded for trail completion and correct items.
* [ ] Accuracy/path accuracy is calculated.
* [ ] Best streak is tracked.
* [ ] Game-specific stats are passed to summary.
* [ ] Shared round summary appears.
* [ ] Progress attempts to save to Supabase.
* [ ] Game continues if Supabase save fails.
* [ ] “Progress will sync when available.” appears if save fails.
* [ ] Raw backend errors are not shown.

### Accessibility

* [ ] Wider Trail works or is safely stubbed.
* [ ] Larger Targets works or is safely stubbed.
* [ ] Larger Collectibles works or is safely stubbed.
* [ ] Slower Guide works or is safely stubbed.
* [ ] Extra Path Glow works or is safely stubbed.
* [ ] Show Checkpoint Hints works or is safely stubbed.
* [ ] Practice Without Timer works or is safely stubbed.
* [ ] Reduced Motion works or is safely stubbed.
* [ ] High Contrast works or is safely stubbed.
* [ ] Sound toggle works or is safely stubbed.
* [ ] Trackpad users can reasonably play.
* [ ] Touch works if claimed.
* [ ] Layout works on desktop and tablet sizes.
* [ ] K–1 avoids harsh time pressure.

### Sound

* [ ] Sounds are optional.
* [ ] Sound toggle mutes Bug Trail Maze sounds.
* [ ] No coin sounds.
* [ ] No cash register sounds.
* [ ] No casino sounds.
* [ ] No slot-machine sounds.
* [ ] No loot chest sounds.
* [ ] No leaderboard/crowd applause sounds.
* [ ] No race finish horn.
* [ ] No harsh buzzer sounds.
* [ ] No failure/shame sounds.
* [ ] No bug-squash sounds.
* [ ] No combat sounds.
* [ ] No trap sounds.
* [ ] Visual feedback still works with sound off.

### Guardrails

* [ ] No monetization language.
* [ ] No coins/gems/cash.
* [ ] No store/shop.
* [ ] No loot chest.
* [ ] No leaderboard/ranking.
* [ ] No chat/messaging.
* [ ] No combat UI.
* [ ] No weapons/enemies.
* [ ] No bug-smashing.
* [ ] No scary maze/trap visuals.
* [ ] No harsh red failure UI.
* [ ] No Game Over failure screen.
* [ ] No shame-based feedback.
* [ ] No XP deduction for mistakes.
* [ ] No duplicate shared systems.
* [ ] No Keyboard Coach or keyboard panel.

If any commands fail, summarize:

1. what failed
2. why it failed
3. what was fixed
4. what still needs human review

---

## Deliverable

Deliver a working or refined Bug Trail Maze MVP that:

```text
loads at /gaming/bug-trail-maze
appears in the Gaming Hub
uses the shared game architecture
uses shared assist controls
uses shared XP / Round Summary
uses Supabase save helpers if available
does not use Keyboard Coach or a keyboard panel
supports grade-scaled mouse path control
supports educational item collection
supports predefined trail layouts
supports correct / incorrect item feedback
supports hover checkpoints and click targets where practical
tracks path accuracy, item collection, streaks, and game-specific stats
handles off-path recovery supportively
uses XP as educational progress
supports reduced motion/high contrast/larger targets/wider trail where practical
saves progress fail-soft
avoids monetization/social/combat/bug-smashing/scary-maze/harsh-failure patterns
```

Prioritize:

```text
smooth mouse control
fine motor confidence
path readability
trackpad-friendly play
generous recovery
educational item collection
grade-appropriate challenge
accessibility
maintainability
reusable architecture
```

Over:

```text
complex procedural mazes
strict precision enforcement
advanced physics
public scoring
arcade pressure
bug-smashing mechanics
loot mechanics
punishment mechanics
unnecessary new systems
```

```
```
