````markdown
# Galaxy Click Command Reference Folder

**Game:** Galaxy Click Command  
**Module:** Sage Quest Kids – Skills  
**Folder:** `/assets/skills/galaxy-click-command/reference/`  
**Purpose:** Store supporting reference material, earlier drafts, alternate designs, screenshots, and future visual experiments for Galaxy Click Command.

---

## 1. Purpose

This folder is for **reference material only**.

Files placed here may support future iteration, Figma refinement, Codex planning, visual comparison, implementation discussion, or alternate gameplay exploration.

Reference files in this folder should not automatically be treated as active implementation assets.

The active Galaxy Click Command assets live one level above this folder:

```text
/assets/skills/galaxy-click-command/background.png
/assets/skills/galaxy-click-command/sprite-sheet.png
/assets/skills/galaxy-click-command/ui-state-sheet.png
/assets/skills/galaxy-click-command/interaction-state-diagram.png
/assets/skills/galaxy-click-command/asset-manifest.md
/assets/skills/galaxy-click-command/animation-notes.md
/assets/skills/galaxy-click-command/sound-notes.md
````

---

## 2. Game Methodology Reminder

Galaxy Click Command is a **friendly galaxy navigation click-training game**.

The core loop is:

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

Galaxy Click Command should focus on:

```text
mouse-click precision
reaction timing
target acquisition
visual scanning
focus
sequencing
educational recognition
dynamic educational mission targets
planet and star selection
navigation nodes
safe scan / activation effects
command sequence prompts
mission progress
navigation chain / streak progress
assist controls
reduced motion support
shared round summary
Supabase fail-soft save behavior
```

Galaxy Click Command should **not** primarily be:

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

Gameplay identity:

```text
scan → recognize → click → activate → navigate → progress
```

Not:

```text
target enemy → fire → attack → destroy → win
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
mission-target references
planet/star marker references
navigation-node references
scan-effect references
safe-activation references
command-sequence references
educational-category references
assist-control references
reduced-motion references
high-contrast references
touch-friendly-target references
path-guidance references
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

mission-target-reference.png
mission-target-large-reference.png
mission-target-small-reference.png
mission-target-high-contrast-reference.png

planet-star-reference.png
planet-marker-reference.png
star-marker-reference.png
constellation-node-reference.png
destination-marker-reference.png

navigation-node-reference.png
navigation-path-reference.png
route-highlight-reference.png
command-sequence-reference.png
sequence-slot-reference.png
command-token-reference.png

scan-effect-reference.png
scan-ring-reference.png
safe-activation-reference.png
planet-selected-reference.png
star-selected-reference.png
reduced-motion-scan-reference.png

educational-category-icons-reference.png
grade-k-1-targets-reference.png
grade-2-3-targets-reference.png
grade-4-5-targets-reference.png

assist-controls-reference.png
larger-targets-reference.png
slower-targets-reference.png
simplified-mission-reference.png
target-highlight-reference.png
fewer-targets-reference.png
path-guidance-reference.png

reduced-motion-reference.png
high-contrast-reference.png
touch-friendly-targets-reference.png
practice-without-timer-reference.png

round-summary-reference.png
save-status-reference.png
sync-later-reference.png
```

---

## 5. Naming Rules

Use clear, lowercase, hyphenated filenames.

Preferred:

```text
mission-target-reference.png
planet-star-reference.png
navigation-node-reference.png
scan-effect-reference.png
command-sequence-reference.png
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
space-stuff.png
galaxything.png
random-targets.png
```

If multiple versions exist, use numbered suffixes:

```text
ui-state-sheet-alt-01.png
ui-state-sheet-alt-02.png
sprite-sheet-alt-01.png
sprite-sheet-alt-02.png
interaction-state-diagram-alt-01.png
mission-target-alt-01.png
scan-effect-alt-01.png
navigation-node-alt-01.png
```

---

## 6. Active vs Reference Asset Rule

The parent folder contains active assets.

The `/reference/` folder contains supporting material.

Active:

```text
/assets/skills/galaxy-click-command/ui-state-sheet.png
```

Reference:

```text
/assets/skills/galaxy-click-command/reference/ui-state-sheet-draft.png
/assets/skills/galaxy-click-command/reference/ui-state-sheet-alt-01.png
```

Codex should prioritize active assets over reference assets.

---

## 7. Promotion Rule

If a reference asset becomes the chosen active asset, copy or rename it into the parent folder.

Example:

From:

```text
/assets/skills/galaxy-click-command/reference/navigation-node-alt-01.png
```

Promote to:

```text
/assets/skills/galaxy-click-command/navigation-node-reference.png
```

Or, for replacing a core asset:

```text
/assets/skills/galaxy-click-command/reference/ui-state-sheet-alt-01.png
```

Promote to:

```text
/assets/skills/galaxy-click-command/ui-state-sheet.png
```

Then update:

```text
/assets/skills/galaxy-click-command/asset-manifest.md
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

Reference assets should continue supporting the established Galaxy Click Command direction:

```text
friendly galaxy navigation click training
dynamic educational mission targets
target labels rendered by code
planet and star selection
navigation nodes
command sequence prompts
safe scan / activation effects
exploration paths, not attack paths
mission progress
navigation chain / streak progress
gentle retry
private assist controls
reduced motion support
high contrast support
touch-friendly target support
path guidance support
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
raw backend errors shown to students
```

---

## 11. Dynamic Target Rules to Preserve

Galaxy Click Command should render educational content dynamically.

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
space vocabulary
coding steps
patterns
claim / evidence / reasoning
```

Important rule:

```text
Target containers, rings, markers, and icons may be static assets.
Educational labels should be rendered dynamically by code.
```

This keeps the game flexible for K–5 grade scaling.

---

## 12. Mission Target Spawn Rules to Preserve

Galaxy Click Command should support dynamic mission target spawning.

Target spawn should preserve:

```text
clear mission targets
readable target labels
safe spawn locations
avoidance of key UI
hover / focus states
correct target states
missed target states
timeout states
large beginner targets
small advanced targets
high contrast targets
touch-friendly targets
path-guided targets where applicable
```

Reference assets should not imply:

```text
fixed click targets baked into the background
all targets always visible
targets as coins or rewards
targets as danger warnings
targets as combat reticles
targets as enemy markers
```

---

## 13. Safe Scan / Activation Rules to Preserve

Correct clicks may trigger a safe scan or activation event.

Allowed scan / activation visuals:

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

Reduced Motion replacement:

```text
no expanding scan animation
static scan marker
object glow
static target complete ring
simple route highlight
minimal pulse motion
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

Important:

```text
Scan effects should feel like exploration and discovery, not combat scanning or surveillance.
```

---

## 14. Planet / Star / Navigation Rules to Preserve

### Planet and Star Selection

Allowed examples:

```text
planet selected glow
star selected sparkle
constellation node shimmer
destination marker pulse
completed marker glow
soft orbit highlight
```

Avoid:

```text
planet damage
planet destruction
black hole danger
enemy ship hit
laser impact
explosion
```

### Navigation Routes

Allowed examples:

```text
route node activation
safe path highlight
dotted route brightening
command queue advancement
sequence slot completion
navigation chain increment
```

Avoid:

```text
missile trajectory
attack path
enemy tracking line
military targeting line
surveillance grid
battle map route
```

Important:

```text
Navigation routes are exploration paths, not attack paths.
```

---

## 15. Scenario / Mission Themes to Preserve

Reference assets may explore these mission themes:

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

Each mission should include:

```text
a safe galaxy command play area
a clear central gameplay zone
planet/star markers or mission nodes
dynamic target spawn zones
grade-based objective support
assist-compatible layout
reduced-motion fallback
friendly exploration mood
```

Avoid scenario references that feel like:

```text
space battlefield
enemy invasion
military war room
dark emergency cockpit
missile defense dashboard
surveillance control room
alien attack scene
destruction zone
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
simple sequence paths
```

### 4th–5th

Use:

```text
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

The visual style should remain polished and should not feel babyish for older students.

---

## 17. Shared-System Boundaries

Galaxy Click Command owns:

```text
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

Shared systems own:

```text
Shared Game Shell:
top bar, pause, assist access, shell placement, summary placement

Accessibility / Assist Controls:
larger targets, slower targets, simplified mission, reduced motion, target highlight, fewer targets, high contrast, sound, visual support, touch-friendly targets, practice without timer, path guidance

XP / Round Summary System:
round summary, XP earned, targets confirmed, click accuracy, reaction speed, best streak, navigation chain length, planets selected, stars scanned, sequences completed, educational mastery, average response time, assist used, level progress, actions, save status

Supabase Progress Layer:
progress loading, round-result saving, sync-later fail-soft behavior
```

Reference assets should respect these boundaries.

---

## 18. Feedback Language Rules to Preserve

Use supportive language:

```text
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

```text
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

```text
Misses are retry opportunities, not failure moments.
Retries should not deduct XP.
Assist settings are private and never shame the student.
Save failure is fail-soft and never hides the summary.
```

---

## 19. Assist Settings to Preserve

Galaxy Click Command should support or safely stub:

```text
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

Assist settings should:

```text
apply locally where safe
apply next mission or next round when mid-mission changes are unsafe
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

## 22. Sound Guardrails to Preserve

Future audio references should avoid:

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

Preferred sound direction:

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
quiet space-command ambience
```

---

## 23. Current Active Galaxy Click Command Package

Current active implementation-support package:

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

---

## 24. Suggested Reference Notes Format

When adding a major reference file, consider adding a brief note in this README or a nearby `.md` note.

Example:

```markdown
## mission-target-alt-01.png

- Created for: alternate mission target visual comparison
- Useful parts: clearer warm gold opportunity ring and cyan hover state
- Do not use: weapon reticles, danger rings, or combat lock-on visuals
- Status: reference only
```

Another example:

```markdown
## scan-effect-reference.png

- Created for: safe scan-effect documentation
- Useful parts: friendly scan ring, planet selected glow, and static reduced-motion marker
- Do not use: surveillance sweep, laser beam, missile trail, or enemy lock-on effects
- Status: reference only
```

Another example:

```markdown
## navigation-path-alt-01.png

- Created for: alternate path-guidance visual comparison
- Useful parts: dotted exploration route and active node highlight
- Do not use: missile trajectory, attack path, battle map, or surveillance grid styling
- Status: reference only
```

---

## 25. Final Note

This folder exists so Galaxy Click Command can keep evolving without confusing active implementation assets with drafts.

Keep reference files organized, clearly named, and aligned to the Galaxy Click Command methodology:

```text
friendly galaxy navigation click training
dynamic educational mission targets
planet and star selection
navigation nodes
safe scan / activation effects
command sequence prompts
exploration paths, not attack paths
gentle retry
private assist support
shared-system boundaries
reduced motion support
fail-soft save behavior
child-safe edtech design
```

```
```
