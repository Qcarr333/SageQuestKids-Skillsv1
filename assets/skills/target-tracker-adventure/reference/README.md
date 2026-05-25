````markdown
# Target Tracker Adventure Reference Folder

**Game:** Target Tracker Adventure  
**Module:** Sage Quest Kids – Skills  
**Folder:** `/assets/skills/target-tracker-adventure/reference/`  
**Purpose:** Store supporting reference material, earlier drafts, alternate designs, screenshots, and future visual experiments for Target Tracker Adventure.

---

## 1. Purpose

This folder is for **reference material only**.

Files placed here may support future iteration, Figma refinement, Codex planning, visual comparison, implementation discussion, animation planning, or alternate gameplay exploration.

Reference files in this folder should not automatically be treated as active implementation assets.

The active Target Tracker Adventure assets live one level above this folder:

```text
/assets/skills/target-tracker-adventure/background.png
/assets/skills/target-tracker-adventure/sprite-sheet.png
/assets/skills/target-tracker-adventure/sprite-sheet-characters.png
/assets/skills/target-tracker-adventure/ui-state-sheet.png
/assets/skills/target-tracker-adventure/interaction-state-diagram.png
/assets/skills/target-tracker-adventure/asset-manifest.md
/assets/skills/target-tracker-adventure/animation-notes.md
/assets/skills/target-tracker-adventure/sound-notes.md
````

---

## 2. Revised Game Methodology Reminder

Target Tracker Adventure is a **friendly character-follow computer-skills game**.

The revised core gameplay is:

```text
A friendly moving character travels across an adventure course.
The student follows the character with the mouse cursor.
The student tries to keep the cursor inside or near a tracking zone around the character.
As the character moves, it drops learning objects, trail clues, or backpack tokens along its path.
The student clicks the correct dropped learning objects before they fade.
As difficulty increases, the character becomes faster, dropped objects become smaller, objects disappear faster, distractors appear, and the tracking zone becomes smaller.
```

The core loop is:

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

## 3. What Target Tracker Adventure Should Focus On

Target Tracker Adventure should focus on:

```text
mouse movement
cursor tracking
hand-eye coordination
keeping cursor near a moving character
tracking zone accuracy
click accuracy
reaction timing
target acquisition
educational recognition
dropped learning objects
object lifetime
correct object collection
safe distractors
difficulty ramp
assist settings
reduced motion support
shared round summary
Supabase fail-soft save behavior
```

It should not focus on:

```text
hunting
combat targeting
enemy tracking
monster chasing
survival danger
weapon aiming
military targeting
surveillance
stealing
tricking a character
punishment-based reflex testing
```

---

## 4. When to Use This Folder

Use this folder for:

```text
draft background images
alternate background images
older sprite sheets
alternate gameplay sprite sheets
older character sprite sheets
alternate character movement sprite sheets
Figma exports
visual experiments
implementation screenshots
style comparisons
character movement references
directional sprite references
tracking-zone references
cursor-follow references
dropped-object references
collectible-object references
distractor-object references
object-lifetime references
difficulty-ramp references
assist-control references
reduced-motion references
high-contrast references
round-summary references
save-status references
```

Do not use this folder for:

```text
active production asset references
current source-of-truth specs
current implementation docs
shared system documentation
final Codex prompts
general product documentation
```

---

## 5. Suggested Reference Files

Recommended optional files:

```text
background-draft.png
background-alt-01.png
background-alt-02.png

sprite-sheet-draft.png
sprite-sheet-alt-01.png
sprite-sheet-alt-02.png

sprite-sheet-characters-draft.png
sprite-sheet-characters-alt-01.png
sprite-sheet-characters-alt-02.png

ui-state-sheet-draft.png
ui-state-sheet-alt-01.png
ui-state-sheet-alt-02.png

interaction-state-diagram-draft.png
interaction-state-diagram-alt-01.png

character-movement-reference.png
character-direction-reference.png
character-drop-state-reference.png
character-reaction-reference.png
character-speed-up-reference.png
character-reduced-motion-reference.png

tracking-zone-reference.png
tracking-zone-large-reference.png
tracking-zone-small-reference.png
cursor-follow-reference.png
cursor-inside-zone-reference.png
cursor-outside-zone-reference.png

dropped-object-reference.png
learning-object-token-reference.png
collectible-object-states-reference.png
distractor-object-reference.png
object-lifetime-reference.png
object-fade-reference.png

difficulty-ramp-reference.png
speed-up-reference.png
object-size-change-reference.png
tracking-zone-shrink-reference.png
distractor-added-reference.png

assist-controls-reference.png
larger-tracking-zone-reference.png
slower-character-reference.png
larger-objects-reference.png
longer-object-lifetime-reference.png
fewer-distractors-reference.png
reduced-movement-reference.png
target-highlight-reference.png

reduced-motion-reference.png
high-contrast-reference.png
touch-friendly-targets-reference.png
practice-without-timer-reference.png

round-summary-reference.png
save-status-reference.png
sync-later-reference.png
```

---

## 6. Naming Rules

Use clear, lowercase, hyphenated filenames.

Preferred:

```text
character-movement-reference.png
tracking-zone-reference.png
cursor-follow-reference.png
dropped-object-reference.png
collectible-object-states-reference.png
difficulty-ramp-reference.png
assist-controls-reference.png
reduced-motion-reference.png
high-contrast-reference.png
round-summary-reference.png
save-status-reference.png
```

Avoid:

```text
final-final.png
new-version.png
test.png
image1.png
copy-of-copy.png
targetstuff.png
sprites2.png
animalthing.png
random-items.png
```

If multiple versions exist, use numbered suffixes:

```text
sprite-sheet-characters-alt-01.png
sprite-sheet-characters-alt-02.png
tracking-zone-alt-01.png
tracking-zone-alt-02.png
dropped-object-alt-01.png
dropped-object-alt-02.png
ui-state-sheet-alt-01.png
interaction-state-diagram-alt-01.png
```

---

## 7. Active vs Reference Asset Rule

The parent folder contains active assets.

The `/reference/` folder contains supporting material.

Active:

```text
/assets/skills/target-tracker-adventure/sprite-sheet-characters.png
```

Reference:

```text
/assets/skills/target-tracker-adventure/reference/sprite-sheet-characters-draft.png
/assets/skills/target-tracker-adventure/reference/sprite-sheet-characters-alt-01.png
```

Codex should prioritize active parent-folder assets over reference-folder assets.

---

## 8. Promotion Rule

If a reference asset becomes the chosen active asset, copy or rename it into the parent folder.

Example:

From:

```text
/assets/skills/target-tracker-adventure/reference/character-movement-alt-01.png
```

Promote to:

```text
/assets/skills/target-tracker-adventure/sprite-sheet-characters.png
```

Another example:

From:

```text
/assets/skills/target-tracker-adventure/reference/tracking-zone-alt-01.png
```

Promote to a future active asset only if the implementation requires a separate active tracking-zone asset:

```text
/assets/skills/target-tracker-adventure/tracking-zone-reference.png
```

Then update:

```text
/assets/skills/target-tracker-adventure/asset-manifest.md
```

Do not leave the chosen active version only inside `/reference/`.

---

## 9. Reference Priority

When Codex or a human reviewer sees multiple reference files, use this priority order:

```text
1. active parent-folder assets
2. asset-manifest.md
3. revised interaction-state-diagram.png
4. sprite-sheet-characters.png
5. sprite-sheet.png
6. animation-notes.md
7. sound-notes.md
8. ui-state-sheet.png
9. current markdown spec
10. current refinement prompt
11. reference folder assets
12. older drafts
```

Reference assets can inspire implementation, but they should not override the active source of truth.

---

## 10. What Reference Assets Should Preserve

Reference assets should continue supporting the revised Target Tracker Adventure direction:

```text
friendly moving character
cursor-follow tracking zone
student follows character with cursor
tracking zone measures proximity
character drops learning objects
dropped objects have lifetimes
student clicks correct dropped objects before they fade
educational labels rendered dynamically
safe distractors for older grades
gentle retry
difficulty ramp
assist controls
reduced motion support
high contrast support
touch-friendly targets
shared game shell
shared XP / Round Summary System
Supabase fail-soft save behavior
```

---

## 11. What Reference Assets Should Avoid

Do not promote or rely on reference assets that introduce:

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

## 12. Character Movement Rules to Preserve

The moving character is the **primary cursor-tracking target**.

Reference character assets should preserve:

```text
clear character silhouette
friendly expression
readable movement direction
front / toward-user view
back / away-from-user view
left side view
right side view
diagonal movement views
dropping-object state
happy collected reaction
surprised missed-object reaction
speed-up state
reduced-motion static pose
```

Character roster:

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

Character progression:

```text
Early rounds:
snail, turtle, caterpillar

Middle rounds:
rabbit, fox, bird

Advanced rounds:
snake, dragonfly, comet, robot drone
```

Reference character assets should avoid:

```text
predator styling
enemy styling
scary expressions
angry reactions
crying
panic
combat poses
hunting cues
chasing behavior
theft framing
money bags
loot bags
treasure pouches
```

---

## 13. Cursor-Follow Tracking Zone Rules to Preserve

The tracking zone is the scoring area around the moving character.

Reference assets should preserve:

```text
large tracking zone
medium tracking zone
small tracking zone
cursor-inside state
cursor-outside state
tracking success pulse
soft guidance cue
high-contrast tracking zone
reduced-motion static tracking zone
```

Color logic:

```text
cyan / aqua = active tracking
lime = successful cursor-inside tracking
warm gold = focus opportunity
soft purple = gentle correction
```

Reference assets should avoid:

```text
crosshairs
hunting reticles
weapon lock-on
military target rings
danger warning rings
harsh red failure rings
surveillance targeting visuals
```

---

## 14. Dropped Learning Object Rules to Preserve

The character drops learning objects, trail clues, or backpack tokens along the path.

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
Do not bake fixed educational answers into assets.
```

Object states to preserve:

```text
freshly dropped
active collectible
hover collectible
correct collected
incorrect clicked
distractor
missed
fading
expired
hint-highlighted
```

Reference assets should avoid:

```text
money drops
coin drops
loot drops
treasure drops
stealing visuals
punishment visuals
danger objects
bombs
traps
poison symbols
monster objects
```

---

## 15. Difficulty Ramp Rules to Preserve

Difficulty should increase gradually and fairly.

Possible difficulty changes:

```text
character speed increases
object size decreases
object lifetime shortens
distractors appear
tracking zone radius decreases
movement complexity increases
drop frequency increases
```

Reference assets may explore:

```text
speed-up cues
tracking-zone shrink cues
object-size-down cues
object-lifetime-shorter cues
distractor-added cues
round difficulty step markers
next-difficulty glow
```

Reference assets should avoid:

```text
danger warnings
panic countdowns
red alerts
threatening challenge cues
aggressive chase effects
unfair difficulty framing
```

Assist settings may cap or reduce difficulty.

---

## 16. Grade-Based Direction to Preserve

### Kindergarten

Use:

```text
very slow character
large character
large objects
no distractors
long object lifetime
large tracking zone
letters
colors
shapes
numbers
minimal time pressure
```

### 1st Grade

Use:

```text
slow character
large objects
very few distractors
large tracking zone
beginning sounds
sight words
simple numbers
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

### 4th Grade

Use:

```text
faster character
smaller objects
objects disappear faster
more distractors
grammar
fractions
multi-step math
vocabulary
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

The visual style should remain polished and should not feel babyish for older students.

---

## 17. Shared-System Boundaries

Target Tracker Adventure owns:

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

Shared systems own:

```text
Shared Game Shell:
top bar, Back to Gaming, grade context, XP display, timer, sound, assist access, pause, pause modal, summary placement

Accessibility / Assist Controls:
larger tracking zone, slower character, larger objects, longer object lifetime, fewer distractors, reduced movement, target highlight, high contrast, sound, visual support, touch-friendly targets, practice without timer

XP / Round Summary System:
round complete, XP earned, objects collected, correct clicks, missed clicks, click accuracy, tracking accuracy, best streak, successful tracking time, average cursor distance, level progress, assist used, actions, save status

Supabase Progress Layer:
progress loading, round-result saving, sync-later fail-soft behavior
```

Reference assets should respect these boundaries.

---

## 18. Feedback Language Rules to Preserve

Use supportive language:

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

## 19. Assist Settings to Preserve

Target Tracker Adventure should support or safely stub:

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

Assist settings should:

```text
apply locally where safe
apply next round when mid-round changes are unsafe
not restart the round unless technically necessary
not shame the student
not appear publicly
not use “Easy Mode” labels
not reduce XP unless an existing product policy explicitly requires it
```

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

## 20. Reduced Motion Rules to Preserve

Reduced Motion should reduce or disable:

```text
motion blur
constant bobbing
rapid direction-change effects
trail particles
pulsing tracking rings
object pop bounce
large success bursts
speed-line effects
continuous sparkle loops
```

Reduced Motion should replace heavy motion with:

```text
static character pose where needed
simple directional state swaps
static tracking zone
clear object outlines
static success border
static retry shimmer
minimal opacity fade
simple path cue
```

Reduced Motion should not make the game harder.

---

## 21. High Contrast Rules to Preserve

High Contrast should improve:

```text
tracking-zone outline
cursor-inside / cursor-outside distinction
dropped object outlines
correct / distractor distinction
instruction panel contrast
object label readability
object-background separation
```

State should be readable through:

```text
shape
outline
icon
border
position
copy
pattern
```

Do not rely on color alone.

---

## 22. Save Behavior to Preserve

Reference assets should preserve fail-soft save behavior.

Student-facing statuses:

```text
Progress saved.
Progress will sync when available.
```

If save fails:

```text
preserve the round summary
keep Play Again available
keep Return to Gaming available
do not show raw backend error
do not hide XP/stats
do not block gameplay
```

Avoid:

```text
Save failed.
Database error.
Progress lost.
Critical error.
```

---

## 23. Visual Guardrails to Preserve

Do not promote references that show:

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

## 24. Sound Guardrails to Preserve

Future audio references should avoid:

```text
cash register sounds
coin sounds
casino sounds
slot-machine sounds
loot chest sounds
weapon sounds
bow/gun/sword sounds
trap sounds
predator sounds
monster sounds
hunting horns
danger alarms
surveillance beeps
military lock-on sounds
loud buzzer
failure sting
sad trombone
angry character sounds
crying sounds
panic sounds
shame-based audio
```

Preferred sound direction:

```text
soft nature tones
gentle trail pings
friendly character movement cues
learning-object drop sparkles
warm collect pops
supportive retry shimmers
calm round-complete chimes
quiet outdoor ambience
```

---

## 25. Current Active Target Tracker Adventure Package

Current active implementation-support package:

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

---

## 26. Suggested Reference Notes Format

When adding a major reference file, consider adding a brief note in this README or a nearby `.md` note.

Example:

```markdown
## sprite-sheet-characters-alt-01.png

- Created for: alternate directional movement reference
- Useful parts: clearer up/away and down/toward character poses
- Do not use: angry reactions, predator cues, chase behavior, or theft framing
- Status: reference only
```

Another example:

```markdown
## tracking-zone-alt-01.png

- Created for: alternate cursor-follow tracking zone visual comparison
- Useful parts: clearer cursor-inside and cursor-outside states
- Do not use: crosshair, weapon lock-on, hunting reticle, or danger-ring styling
- Status: reference only
```

Another example:

```markdown
## dropped-object-reference.png

- Created for: learning-object container exploration
- Useful parts: symbolic token containers and clear object lifetime states
- Do not use: coins, gems, money pouches, loot bags, treasure bags, or fixed answer text
- Status: reference only
```

---

## 27. Final Note

This folder exists so Target Tracker Adventure can keep evolving without confusing active implementation assets with drafts.

Keep reference files organized, clearly named, and aligned to the revised Target Tracker Adventure methodology:

```text
friendly moving character
cursor-follow tracking zone
student follows character with cursor
character drops learning objects
student clicks correct dropped objects before they fade
dynamic educational labels
predictable movement
gentle retry
difficulty ramp
assist support
reduced motion support
shared-system boundaries
fail-soft save behavior
child-safe edtech design
```

```
```
