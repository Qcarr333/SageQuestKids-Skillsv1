````markdown
# Shakerz Reference Folder

**Game:** Shakerz  
**Module:** Sage Quest Kids – Skills  
**Folder:** `/assets/skills/shakerz/reference/`  
**Purpose:** Store supporting reference material, earlier drafts, alternate designs, screenshots, and future visual experiments for Shakerz.

---

## 1. Purpose

This folder is for **reference material only**.

Files placed here may support future iteration, Figma refinement, Codex planning, visual comparison, implementation discussion, or alternate gameplay exploration.

Reference files in this folder should not automatically be treated as active implementation assets.

The active Shakerz assets live one level above this folder:

```text
/assets/skills/shakerz/background.png
/assets/skills/shakerz/sprite-sheet.png
/assets/skills/shakerz/ui-state-sheet.png
/assets/skills/shakerz/interaction-state-diagram.png
/assets/skills/shakerz/asset-manifest.md
/assets/skills/shakerz/animation-notes.md
/assets/skills/shakerz/sound-notes.md
````

---

## 2. Game Methodology Reminder

Shakerz is a **tiny-world educational click-training game**.

The core loop is:

```text
Load scenario
→ Show grade-based educational objective
→ Spawn dynamic click targets
→ Student clicks target
→ Validate click
→ Trigger safe tremor reaction if correct
→ Update combo / accuracy / progress
→ Gentle retry if missed
→ Complete scenario
→ Show shared summary
→ Save progress fail-soft
```

Shakerz should focus on:

```text
mouse-click precision
reaction timing
target acquisition
visual tracking
focus
educational recognition
dynamic educational targets
shake-zone rings
safe tremor reactions
tiny-world environmental humor
character reactions
pet/helper reactions
prop wobble reactions
combo and streak progress
scenario completion
assist controls
reduced motion support
shared round summary
Supabase fail-soft save behavior
```

Shakerz should **not** primarily be:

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

## 3. When to Use This Folder

Use this folder for:

```text
draft background images
alternate sprite sheets
older UI state sheet versions
older interaction-state diagrams
Figma exports
visual experiments
reference screenshots
style comparisons
click-target references
shake-zone references
tremor-reaction references
character-reaction references
pet-reaction references
prop-reaction references
scenario-theme references
educational-objective references
assist-control references
reduced-motion references
high-contrast references
touch-friendly-target references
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

## 4. Suggested Reference Files

Recommended optional files:

```text
background-draft.png
background-alt-01.png
background-alt-02.png

sprite-sheet-draft.png
sprite-sheet-alt-01.png
sprite-sheet-alt-02.png

ui-state-sheet-draft.png
ui-state-sheet-alt-01.png
ui-state-sheet-alt-02.png

interaction-state-diagram-draft.png
interaction-state-diagram-alt-01.png

click-target-reference.png
click-target-large-reference.png
click-target-small-reference.png
click-target-high-contrast-reference.png

shake-zone-reference.png
shake-ring-reference.png
focus-ring-reference.png
target-hover-reference.png
target-complete-reference.png
target-retry-reference.png

tremor-reaction-reference.png
safe-ground-ripple-reference.png
dust-puff-reference.png
reduced-motion-tremor-reference.png

character-reaction-reference.png
tiny-walker-reference.png
tiny-camper-reference.png
tiny-scientist-reference.png
tiny-gardener-reference.png
tiny-explorer-reference.png

pet-reaction-reference.png
dog-running-reference.png
dog-barking-reference.png
bird-flutter-reference.png
robot-helper-reference.png

prop-reaction-reference.png
tent-wobble-reference.png
signpost-tilt-reference.png
cup-bounce-reference.png
ball-roll-reference.png
map-flutter-reference.png
books-slide-reference.png
plant-wiggle-reference.png
lantern-sway-reference.png

scenario-campsite-reference.png
scenario-park-reference.png
scenario-backyard-reference.png
scenario-science-lab-reference.png
scenario-beach-picnic-reference.png
scenario-observatory-reference.png
scenario-garden-reference.png
scenario-tiny-town-reference.png
scenario-tiny-space-station-reference.png

educational-objective-reference.png
grade-k-1-targets-reference.png
grade-2-3-targets-reference.png
grade-4-5-targets-reference.png

assist-controls-reference.png
larger-targets-reference.png
slower-spawning-reference.png
simplified-categories-reference.png
target-highlight-reference.png
fewer-targets-reference.png

reduced-motion-reference.png
high-contrast-reference.png
touch-friendly-targets-reference.png

round-summary-reference.png
save-status-reference.png
sync-later-reference.png
```

---

## 5. Naming Rules

Use clear, lowercase, hyphenated filenames.

Preferred:

```text
click-target-reference.png
shake-zone-reference.png
tremor-reaction-reference.png
character-reaction-reference.png
pet-reaction-reference.png
prop-reaction-reference.png
reduced-motion-reference.png
assist-controls-reference.png
round-summary-reference.png
```

Avoid:

```text
final-final.png
new-version.png
test.png
image1.png
copy-of-copy.png
earthquakething.png
shake-stuff.png
random-targets.png
```

If multiple versions exist, use numbered suffixes:

```text
ui-state-sheet-alt-01.png
ui-state-sheet-alt-02.png
sprite-sheet-alt-01.png
sprite-sheet-alt-02.png
interaction-state-diagram-alt-01.png
click-target-alt-01.png
tremor-reaction-alt-01.png
```

---

## 6. Active vs Reference Asset Rule

The parent folder contains active assets.

The `/reference/` folder contains supporting material.

Active:

```text
/assets/skills/shakerz/ui-state-sheet.png
```

Reference:

```text
/assets/skills/shakerz/reference/ui-state-sheet-draft.png
/assets/skills/shakerz/reference/ui-state-sheet-alt-01.png
```

Codex should prioritize active assets over reference assets.

---

## 7. Promotion Rule

If a reference asset becomes the chosen active asset, copy or rename it into the parent folder.

Example:

From:

```text
/assets/skills/shakerz/reference/prop-reaction-alt-01.png
```

Promote to:

```text
/assets/skills/shakerz/prop-reaction-reference.png
```

Or, for replacing a core asset:

```text
/assets/skills/shakerz/reference/ui-state-sheet-alt-01.png
```

Promote to:

```text
/assets/skills/shakerz/ui-state-sheet.png
```

Then update:

```text
/assets/skills/shakerz/asset-manifest.md
```

Do not leave the chosen active version only inside `/reference/`.

---

## 8. Reference Priority

When Codex or a human reviewer sees multiple reference files, use this priority order:

```text
1. active parent-folder assets
2. asset-manifest.md
3. interaction-state-diagram.png
4. ui-state-sheet.png
5. animation-notes.md
6. sound-notes.md
7. current markdown spec
8. current refinement prompt
9. reference folder assets
10. older drafts
```

Reference assets can inspire implementation, but they should not override the active source of truth.

---

## 9. What Reference Assets Should Preserve

Reference assets should continue supporting the established Shakerz direction:

```text
tiny-world educational click training
dynamic educational targets
target labels rendered by code
shake-zone rings
safe tremor reactions
harmless environmental humor
tiny character reactions
pet/helper reactions
prop wobble reactions
combo and streak progress
scenario completion
gentle retry
private assist controls
reduced motion support
high contrast support
touch-friendly target support
shared game shell
shared XP / Round Summary System
Supabase fail-soft save behavior
```

---

## 10. What Reference Assets Should Avoid

Do not promote or rely on reference assets that introduce:

```text
Keyboard Coach
keyboard panel
duplicate top bar
duplicate assist panel
duplicate round summary
new auth/profile/progress systems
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
raw backend errors shown to students
```

---

## 11. Dynamic Target Rules to Preserve

Shakerz should render educational content dynamically.

Reference assets should not bake in fixed educational answers.

Dynamic target examples:

```text
letters
numbers
shapes
colors
sight words
nouns
verbs
adjectives
even numbers
multiples
fractions
vocabulary
science terms
coding steps
claim / evidence / reasoning
```

Important rule:

```text
Target containers, rings, and icons may be static assets.
Educational labels should be rendered dynamically by code.
```

This keeps the game flexible for K–5 grade scaling.

---

## 12. Target Spawn Rules to Preserve

Shakerz should support dynamic target spawning.

Target spawn should preserve:

```text
clear click targets
readable target labels
safe spawn locations
avoidance of key UI
avoidance of fully covering key character when practical
hover / focus states
correct target states
missed target states
timeout states
large beginner targets
small advanced targets
high contrast targets
touch-friendly targets
```

Reference assets should not imply:

```text
fixed click targets baked into the background
all targets always visible
targets as coins or rewards
targets as danger warnings
targets as combat reticles
```

---

## 13. Safe Tremor Rules to Preserve

Correct clicks may trigger a safe tremor event.

Allowed tremor visuals:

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

Reduced Motion replacement:

```text
no screen wobble
static tremor marker
object glow
small ripple
minimal prop motion
```

Avoid:

```text
realistic earthquake disaster
deep damage visuals
cracked ground
collapsed structures
broken homes
fire
explosions
danger signs
violent screen shake
scary disaster lighting
destruction-heavy humor
```

---

## 14. Character / Pet / Prop Reaction Rules to Preserve

### Character Reactions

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
tiny character pauses and looks around
tiny character shrugs
tiny helper waves arms dramatically
tiny camper adjusts tent
tiny scientist steadies table
tiny gardener steadies pot
tiny explorer checks map
tiny character chases a rolling item
tiny character continues walking
```

Avoid:

```text
injury
crying
panic
terror
harm
cruelty
anger at the player
character blaming the player
```

### Pet / Helper Reactions

Allowed examples:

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

### Prop Reactions

Allowed:

```text
tent wobbles
tent tilts and recovers
signpost tilts and springs back
cup bounces gently
ball rolls a short distance
map flutters
books slide slightly
plant wiggles
lantern sways
table wobbles
chair tilts and recovers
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
```

---

## 15. Scenario Themes to Preserve

Reference assets may explore these themes:

```text
campsite
park
backyard
science_lab
beach_picnic
observatory
garden
jungle_camp
tiny_town
tiny_space_station
```

Each scenario should include:

```text
a safe tiny-world play area
a clear central gameplay zone
scenario-appropriate props
safe wobble-prone objects
dynamic target spawn zones
assist-compatible layout
reduced-motion fallback
friendly miniature-world mood
```

Avoid scenario references that feel like:

```text
disaster zone
battlefield
crime scene
horror scene
collapsed city
dark humor playground
punishment arena
```

---

## 16. Grade-Based Direction to Preserve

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
minimal distractors
no timer pressure where possible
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

The visual style should remain polished and should not feel babyish for older students.

---

## 17. Shared-System Boundaries

Shakerz owns:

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

Shared systems own:

```text
Shared Game Shell:
top bar, pause, assist access, shell placement, summary placement

Accessibility / Assist Controls:
larger targets, slower spawning, simplified categories, reduced motion, target highlight, fewer targets, high contrast, sound, visual support, touch-friendly targets, practice without timer

XP / Round Summary System:
round summary, XP earned, targets completed, click accuracy, reaction speed, best streak, combo chain length, scenarios completed, educational mastery, average response time, assist used, level progress, actions, save status

Supabase Progress Layer:
progress loading, round-result saving, sync-later fail-soft behavior
```

Reference assets should respect these boundaries.

---

## 18. Feedback Language Rules to Preserve

Use supportive language:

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

## 19. Assist Settings to Preserve

Shakerz should support or safely stub:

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

Assist settings should:

```text
apply locally where safe
apply next scenario or next round when mid-scenario changes are unsafe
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

## 20. Save Behavior to Preserve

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

## 21. Visual Guardrails to Preserve

Do not promote references that show:

```text
Keyboard Coach
keyboard panel
duplicate top bar
duplicate assist panel
duplicate round summary
new auth/profile/progress systems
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
Game Over
shame-based feedback
XP deduction for retries
fixed educational answers baked into art
fixed click targets baked into background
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
raw backend errors shown to students
```

---

## 22. Sound Guardrails to Preserve

Future audio references should avoid:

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

Preferred sound direction:

```text
soft click pops
friendly target chimes
gentle tiny-world tremor bumps
playful prop wobble sounds
cheerful pet reactions
light combo sparkles
supportive retry shimmers
safe mini celebration chimes
```

---

## 23. Current Active Shakerz Package

Current active implementation-support package:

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

---

## 24. Suggested Reference Notes Format

When adding a major reference file, consider adding a brief note in this README or a nearby `.md` note.

Example:

```markdown
## click-target-alt-01.png

- Created for: alternate click target visual comparison
- Useful parts: clearer warm gold opportunity ring and cyan hover state
- Do not use: coin-like reward styling, danger rings, or combat reticle visuals
- Status: reference only
```

Another example:

```markdown
## tremor-reaction-reference.png

- Created for: safe tiny-world wobble documentation
- Useful parts: gentle ground ripple, small dust puff, and harmless prop tilt
- Do not use: cracked ground, collapsed structures, panic, or disaster framing
- Status: reference only
```

This helps Codex and future reviewers understand what should or should not be carried forward.

---

## 25. Final Note

This folder exists so Shakerz can keep evolving without confusing active implementation assets with drafts.

Keep reference files organized, clearly named, and aligned to the Shakerz methodology:

```text
tiny-world educational click training
dynamic educational targets
shake-zone rings
safe tremor reactions
harmless environmental humor
character / pet / prop reactions
gentle retry
private assist support
shared-system boundaries
reduced motion support
fail-soft save behavior
child-safe edtech design
```

```
```
