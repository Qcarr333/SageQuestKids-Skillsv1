````markdown
# Gravity Workshop Reference Folder

**Game:** Gravity Workshop  
**Module:** Sage Quest Kids – Skills  
**Folder:** `/assets/skills/gravity-workshop/reference/`  
**Purpose:** Store supporting reference material, earlier drafts, alternate designs, screenshots, and future visual experiments for Gravity Workshop.

---

## 1. Purpose

This folder is for **reference material only**.

Files placed here may support future iteration, Figma refinement, Codex planning, visual comparison, implementation discussion, or alternate gameplay exploration.

Reference files in this folder should not automatically be treated as active implementation assets.

The active Gravity Workshop assets live one level above this folder:

```text
/assets/skills/gravity-workshop/background.png
/assets/skills/gravity-workshop/sprite-sheet.png
/assets/skills/gravity-workshop/ui-state-sheet.png
/assets/skills/gravity-workshop/interaction-state-diagram.png
/assets/skills/gravity-workshop/asset-manifest.md
/assets/skills/gravity-workshop/animation-notes.md
/assets/skills/gravity-workshop/sound-notes.md
````

---

## 2. Revised Methodology Reminder

Gravity Workshop is a **Physics Builder / Gravity Sandbox** game.

The core loop is:

```text
Receive randomized or semi-randomized shape inventory
→ Build in Freeze mode
→ Validate placement
→ Simulate in Low Gravity or Earth Gravity
→ Observe falling, rolling, tipping, wobbling, collisions, support, and stability
→ Succeed or revise
→ Retry supportively
→ Complete the goal
```

Gravity Workshop should focus on:

```text
drag-and-drop building
shape placement
stacking
balancing
support structures
ramps
blocks
triangles
circles
platforms
connectors
beams
goal lines
target zones
switches
gaps
obstacles
Freeze / Low Gravity / Earth Gravity modes
Simulate / Reset / Replay / Adjust Build controls
stable structure success
gentle retry
```

Gravity Workshop should **not** primarily be:

```text
a force-arrow aiming game
a launch-to-target game
a space shooter
a combat physics game
a destruction simulator
an adult engineering dashboard
```

Force arrows, trajectory previews, or prediction guides may exist as optional helper or advanced mechanics, but they should not override the builder-sandbox methodology.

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
build mode references
random inventory references
gravity control references
placement validation references
No Goal-Spoof Placement Rule references
simulation running references
stable success references
gentle retry references
assist settings references
round summary references
save status references
reduced motion references
high contrast references
touch-friendly controls references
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

build-mode-reference.png
freeze-mode-reference.png
low-gravity-mode-reference.png
earth-gravity-mode-reference.png
gravity-control-reference.png
gravity-mode-toggle-reference.png

random-inventory-reference.png
inventory-tray-reference.png
shape-count-chip-reference.png
selected-tool-slot-reference.png
used-tool-dim-state-reference.png

shape-block-reference.png
square-block-reference.png
rectangle-block-reference.png
triangle-wedge-reference.png
circle-ball-reference.png
ramp-reference.png
beam-reference.png
platform-reference.png
connector-reference.png
heavy-block-reference.png
lightweight-block-reference.png

shape-selected-reference.png
shape-dragging-reference.png
ghost-placement-reference.png
valid-placement-reference.png
invalid-placement-reference.png
snap-guide-reference.png
placement-validation-reference.png
blocked-placement-reference.png

no-goal-spoof-rule-reference.png
goal-buffer-reference.png
target-zone-buffer-reference.png
valid-build-area-reference.png
restricted-zone-reference.png

sandbox-goal-line-reference.png
target-zone-reference.png
switch-pad-reference.png
gate-reference.png
gap-obstacle-reference.png
support-base-reference.png
bridge-anchor-reference.png
fragile-object-stand-reference.png

simulation-running-reference.png
object-falling-reference.png
object-rolling-reference.png
object-tipping-reference.png
structure-wobbling-reference.png
collision-puff-reference.png
stability-meter-reference.png

stable-success-reference.png
goal-reached-reference.png
bridge-complete-reference.png
balanced-platform-reference.png
structure-held-reference.png

gentle-retry-reference.png
structure-falls-reference.png
soft-collapse-reference.png
adjust-build-reference.png
reset-replay-reference.png

assist-settings-reference.png
larger-objects-reference.png
reduced-gravity-reference.png
highlighted-targets-reference.png
stability-hints-reference.png
slower-simulation-reference.png
simplified-puzzle-reference.png

round-summary-reference.png
save-status-reference.png
sync-later-reference.png

reduced-motion-reference.png
high-contrast-reference.png
touch-friendly-controls-reference.png
```

---

## 5. Naming Rules

Use clear, lowercase, hyphenated filenames.

Preferred:

```text
build-mode-reference.png
gravity-control-reference.png
random-inventory-reference.png
placement-validation-reference.png
no-goal-spoof-rule-reference.png
simulation-running-reference.png
stable-success-reference.png
gentle-retry-reference.png
round-summary-reference.png
```

Avoid:

```text
final-final.png
new-version.png
test.png
image1.png
copy-of-copy.png
gravitything.png
physicsstuff.png
```

If multiple versions exist, use numbered suffixes:

```text
ui-state-sheet-alt-01.png
ui-state-sheet-alt-02.png
sprite-sheet-alt-01.png
sprite-sheet-alt-02.png
interaction-state-diagram-alt-01.png
gravity-control-alt-01.png
build-mode-alt-01.png
```

---

## 6. Active vs Reference Asset Rule

The parent folder contains active assets.

The `/reference/` folder contains supporting material.

Active:

```text
/assets/skills/gravity-workshop/ui-state-sheet.png
```

Reference:

```text
/assets/skills/gravity-workshop/reference/ui-state-sheet-draft.png
/assets/skills/gravity-workshop/reference/ui-state-sheet-alt-01.png
```

Codex should prioritize active assets over reference assets.

---

## 7. Promotion Rule

If a reference asset becomes the chosen active asset, copy or rename it into the parent folder.

Example:

From:

```text
/assets/skills/gravity-workshop/reference/ui-state-sheet-alt-01.png
```

Promote to:

```text
/assets/skills/gravity-workshop/ui-state-sheet.png
```

Then update:

```text
/assets/skills/gravity-workshop/asset-manifest.md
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

Reference assets should continue supporting the established Gravity Workshop direction:

```text
Physics Builder / Gravity Sandbox methodology
friendly STEM invention lab mood
bright magical science-workshop style
randomized or semi-randomized inventory
drag-and-drop object placement
shape stacking
shape balancing
support structures
ramps, blocks, triangles, circles, platforms, connectors, and beams
goal lines
target zones
switches
gaps
obstacles
Freeze mode as default build state
Low Gravity mode for experimentation
Earth Gravity mode for normal simulation
Simulate / Reset / Replay / Adjust Build controls
placement validation
No Goal-Spoof Placement Rule
stable structure success
gentle retry and revision loop
private assist controls
shared game shell
shared XP / Round Summary System
Supabase fail-soft save behavior
reduced motion support
high contrast support
touch-friendly placement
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
force-arrow aiming as the primary game loop
trajectory launch game as the primary identity
space battle theme
combat UI
weapons
enemies
lasers
missiles
crashing rockets
danger signs
scary black holes
destructive planets
explosions
realistic destruction
adult engineering dashboard
complex simulation control panel
readable equations required for play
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
harsh red failure UI
Game Over failure screen
shame-based feedback
XP deduction for retries
raw backend errors shown to students
```

---

## 11. Gravity Mode Rules to Preserve

Gravity Workshop should support three core modes:

```text
Freeze
Low Gravity
Earth Gravity
```

### Freeze

```text
gravity = 0
simulation paused for placement
objects do not fall
objects can be placed safely
default build mode
best for planning and construction
```

### Low Gravity

```text
gravity = 0.5 or product-defined low value
objects float or fall slowly
useful for experimentation
useful for assist settings
useful for advanced comparison puzzles
```

### Earth Gravity

```text
gravity = 1.0 or product-defined normal value
objects fall, roll, tip, collide, balance, and settle
main simulation test mode
```

MVP rule:

```text
Use three presets rather than a free analog gravity slider:
Freeze, Low Gravity, Earth Gravity.
```

A continuous slider may be explored later, but the first implementation should prioritize understandable K–5 presets.

---

## 12. No Goal-Spoof Placement Rule

This rule must be preserved in references and implementation.

### Purpose

Prevent students from bypassing the physics challenge by placing a ball, sphere, switch activator, fragile object, or other goal-triggering object directly beside or inside the goal area.

### Rule

If the draggable object is a goal-triggering object, such as:

```text
ball
sphere
rolling object
fragile object
switch activator
target object
goal-triggering object
```

then the game should check distance from:

```text
end flag
target zone
goal line trigger
switch trigger
goal completion area
```

If too close:

```text
block placement
show soft boundary feedback
show supportive copy
return object to valid placement preview or inventory
```

Suggested copy:

```text
Place it farther back so your build can solve the challenge.
Start outside the goal zone. Build a way to reach it.
```

### Important distinction

Support pieces may be allowed near the goal if puzzle rules allow it.

Support pieces include:

```text
ramp
beam
triangle wedge
platform
connector
support block
bridge anchor
```

Goal-triggering objects should not be placed directly beside or inside the target.

Do not use shame-based copy such as:

```text
Cheating
Invalid
Wrong
Not allowed
Bad placement
Failed
```

---

## 13. Placement Validation Rules to Preserve

When a student releases an object, Gravity Workshop should validate placement before accepting it.

Checks:

```text
object must stay inside build area
object cannot overlap locked obstacles
object cannot exceed available inventory count
object cannot be placed inside target zone
object cannot block required spawn area unless puzzle allows it
object cannot be placed outside level bounds
goal-triggering objects cannot be placed too close to end flag or target zone
```

Valid placement:

```text
place object
decrement inventory count
mark object as placed
allow rotate/remove/adjust
continue Build Mode
```

Invalid placement:

```text
show soft purple placement shimmer
keep object in hand or return to inventory
show supportive copy
continue Build Mode
```

Supportive copy:

```text
Try placing it inside the build area.
Move it away from the obstacle.
Place it farther back so your build can solve the challenge.
Start outside the goal zone. Build a way to reach it.
```

---

## 14. Puzzle Types to Preserve

Reference assets should support the following puzzle types:

```text
stack_shapes
balance_platform
guide_ball
redirect_motion
activate_switch
support_structure
protect_object
bridge_gap
maintain_balance
chain_reaction
```

Examples:

```text
Stack two blocks above a glowing line.
Use a triangle to support a platform.
Build a ramp so the ball rolls into the target.
Use a beam to bridge a gap.
Use limited pieces to keep the structure stable.
Build a path so a ball activates a switch.
Protect a fragile object from tipping over.
```

---

## 15. Grade-Based Direction to Preserve

### K–1

Use:

```text
large shapes
simple stacking
simple balance
large targets
few pieces
few obstacles
Freeze and Earth Gravity only
no timer pressure
gentle visual hints
```

### 2nd–3rd

Use:

```text
ramps
rolling balls
triangles and wedges
simple obstacles
support structures
basic low-gravity comparison
limited inventory
simple stability goals
```

### 4th–5th

Use:

```text
multi-step builds
weight distribution
obstacle systems
efficiency challenges
stability duration goals
limited shape optimization
Low Gravity comparison
creative solution scoring
```

The visual style should remain polished and should not feel babyish for older students.

---

## 16. Shared-System Boundaries

Gravity Workshop owns:

```text
physics sandbox
randomized tool inventory
drag-and-drop object placement
placement validation
No Goal-Spoof Placement Rule
gravity mode controls
simulation controls
goal lines and target zones
obstacles and locked pieces
physics simulation state
structure stability feedback
success/retry feedback
game-specific stats
```

Shared systems own:

```text
Shared Game Shell:
top bar, pause, assist access, shell placement, summary placement

Accessibility / Assist Controls:
larger objects, reduced gravity mode, highlighted targets, stability hints, slower simulation, simplified puzzle, reduced motion, high contrast, sound, touch-friendly controls, practice without timer, visual support

XP / Round Summary System:
round summary, XP earned, puzzles completed, structures built, attempts used, stability score, level progress, actions, save status

Supabase Progress Layer:
progress loading, round-result saving, sync-later fail-soft behavior
```

Reference assets should respect these boundaries.

---

## 17. Feedback Language Rules to Preserve

Use supportive language:

```text
Ready to build and test gravity?
Place shapes, turn on gravity, and see what happens.
These are your pieces for this challenge.
Place the shape where it can support the structure.
Ready to test your build?
Turn on gravity to see if it works.
Gravity is on. Watch what moves, rolls, or balances.
Stable build!
Your design worked!
Goal reached!
You tested gravity like an engineer!
Try another idea.
Almost — add support and test again.
Your shape tipped when gravity turned on.
Try a wider base.
Place it farther back so your build can solve the challenge.
Start outside the goal zone. Build a way to reach it.
Progress saved.
Progress will sync when available.
```

Avoid:

```text
Wrong
Failed
Bad build
Bad aim
Crash
Game Over
Cheating
Invalid
You lost
Physics failed
System error
Database error
Progress lost
```

Important:

```text
Failure is experimental feedback, not punishment.
Retries should not deduct XP.
Assist settings are private and never shame the student.
Save failure is fail-soft and never hides the summary.
```

---

## 18. Assist Settings to Preserve

Gravity Workshop should support or safely stub:

```text
Larger Objects
Reduced Gravity Mode
Highlighted Targets
Stability Hints
Slower Simulation
Simplified Puzzle
Reduced Motion
High Contrast
Sound
Touch-Friendly Controls
Practice Without Timer
Visual Support
```

Assist settings should:

```text
apply locally where safe
apply next puzzle or next round when mid-simulation changes are unsafe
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
Bad Builder
Bad Physics
Slow Learner
Remedial Mode
```

---

## 19. Save Behavior to Preserve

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

## 20. Visual Guardrails to Preserve

Do not promote references that show:

```text
Keyboard Coach
keyboard panel
duplicate top bar
duplicate assist panel
duplicate round summary
new auth/profile/progress systems
force-arrow aiming as primary game identity
space battle visuals
combat UI
weapons
enemies
lasers
missiles
crashing rockets
danger signs
scary black holes
destructive planets
explosions
realistic destruction
adult engineering dashboards
complex simulation control panels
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
harsh red failure UI
Game Over
shame-based feedback
XP deduction for retries
```

---

## 21. Sound Guardrails to Preserve

Future audio references should avoid:

```text
explosions
destructive crashes
shattering
danger alarms
sirens
harsh buzzers
failure stings
sad trombone
weapon sounds
laser sounds
missile sounds
combat sounds
rocket launch sounds
scary black-hole rumble
scary space ambience
cash register
coin sounds
gem sounds
casino sounds
jackpot sounds
slot-machine sounds
loot chest sounds
leaderboard fanfare
crowd pressure
shame-based audio
```

Preferred sound direction:

```text
soft workshop clicks
friendly block snaps
gentle gravity hums
light rolling sounds
calm stability chimes
supportive retry shimmers
```

---

## 22. Current Active Gravity Workshop Package

Current active implementation-support package:

```text
/assets/skills/gravity-workshop/background.png
/assets/skills/gravity-workshop/sprite-sheet.png
/assets/skills/gravity-workshop/ui-state-sheet.png
/assets/skills/gravity-workshop/interaction-state-diagram.png
/assets/skills/gravity-workshop/asset-manifest.md
/assets/skills/gravity-workshop/animation-notes.md
/assets/skills/gravity-workshop/sound-notes.md
/assets/skills/gravity-workshop/reference/README.md
```

---

## 23. Suggested Reference Notes Format

When adding a major reference file, consider adding a brief note in this README or a nearby `.md` note.

Example:

```markdown
## ui-state-sheet-alt-01.png

- Created for: alternate UI layout comparison
- Useful parts: clearer inventory tray and better Freeze / Low / Earth gravity control
- Do not use: force-arrow aiming as primary loop, complex simulation dashboard, readable equations, or harsh failure visuals
- Status: reference only
```

Another example:

```markdown
## no-goal-spoof-rule-reference.png

- Created for: placement validation documentation
- Useful parts: clear buffer zone around target and supportive blocked-placement copy
- Do not use: red error signs, “cheating” language, or fully blocking support pieces near the goal
- Status: reference only
```

This helps Codex and future reviewers understand what should or should not be carried forward.

---

## 24. Final Note

This folder exists so Gravity Workshop can keep evolving without confusing active implementation assets with drafts.

Keep reference files organized, clearly named, and aligned to the revised Gravity Workshop methodology:

```text
Physics Builder / Gravity Sandbox
randomized inventory
Freeze / Low / Earth gravity modes
drag-and-drop building
placement validation
No Goal-Spoof Placement Rule
simulation testing
stable success
gentle retry
private assist support
shared-system boundaries
fail-soft save behavior
child-safe STEM design
```

```
```
