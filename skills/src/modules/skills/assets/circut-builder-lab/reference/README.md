````markdown
# Circuit Builder Lab Reference Folder

**Game:** Circuit Builder Lab  
**Module:** Sage Quest Kids – Skills  
**Folder:** `/assets/skills/circuit-builder-lab/reference/`  
**Purpose:** Store supporting reference material, earlier drafts, alternate designs, screenshots, and future visual experiments for Circuit Builder Lab.

---

## 1. Purpose

This folder is for **reference material only**.

Files placed here may support future iteration, Figma refinement, Codex planning, visual comparison, implementation discussion, or alternate gameplay exploration.

Reference files in this folder should not automatically be treated as active implementation assets.

The active Circuit Builder Lab assets live one level above this folder:

```text
/assets/skills/circuit-builder-lab/background.png
/assets/skills/circuit-builder-lab/sprite-sheet.png
/assets/skills/circuit-builder-lab/ui-state-sheet.png
/assets/skills/circuit-builder-lab/interaction-state-diagram.png
/assets/skills/circuit-builder-lab/asset-manifest.md
/assets/skills/circuit-builder-lab/animation-notes.md
/assets/skills/circuit-builder-lab/sound-notes.md
````

---

## 2. Game Methodology Reminder

Circuit Builder Lab is a **safe circuit-building and troubleshooting game**.

The core loop is:

```text
Receive limited or semi-randomized component inventory
→ Build circuit in safe Build Mode
→ Validate placement and connector snapping
→ Test Power
→ Visualize power flow
→ Confirm circuit success or identify open circuit
→ Adjust and retry supportively
→ Complete the goal
```

Circuit Builder Lab should focus on:

```text
safe circuit-building
limited or semi-randomized component inventory
drag-and-drop component placement
wire and connector snapping
switches
bulbs
batteries
power nodes
Test Power / Stop Test / Reset / Replay / Adjust Circuit controls
power-flow visualization
open-circuit troubleshooting
circuit-complete success feedback
gentle retry
private assist controls
shared round summary
Supabase fail-soft save behavior
```

Circuit Builder Lab should **not** primarily be:

```text
a high-voltage simulator
a dangerous shock game
a hacker terminal
a cyberpunk control room
an adult schematic dashboard
a combat laser puzzle
a scary electricity lab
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
component inventory references
connector snapping references
wire placement references
power-flow references
open-circuit troubleshooting references
circuit-complete references
assist settings references
round summary references
save status references
reduced motion references
high contrast references
touch-friendly placement references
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

component-inventory-reference.png
component-tray-reference.png
selected-component-reference.png
component-count-chip-reference.png
used-component-dim-state-reference.png

wire-segment-reference.png
straight-wire-reference.png
corner-wire-reference.png
curved-wire-reference.png
t-junction-wire-reference.png
cross-junction-wire-reference.png
open-ended-wire-reference.png
powered-wire-reference.png
inactive-wire-reference.png

connector-node-reference.png
connector-snapping-reference.png
compatible-connector-reference.png
open-connector-reference.png
powered-node-reference.png
junction-node-reference.png

power-source-reference.png
battery-module-reference.png
power-node-reference.png
power-flow-start-reference.png

switch-reference.png
toggle-switch-reference.png
lever-switch-reference.png
button-switch-reference.png
pressure-pad-switch-reference.png
sequence-switch-reference.png

bulb-output-reference.png
unlit-bulb-reference.png
lit-bulb-reference.png
goal-bulb-reference.png
output-node-reference.png

placement-validation-reference.png
valid-placement-reference.png
invalid-placement-reference.png
ghost-placement-reference.png
snap-guide-reference.png

power-flow-reference.png
current-trail-reference.png
node-activation-reference.png
switch-activation-reference.png
bulb-lit-reference.png

open-circuit-reference.png
power-stopped-reference.png
missing-wire-gap-reference.png
troubleshooting-reference.png
gentle-retry-reference.png

circuit-complete-reference.png
completed-circuit-glow-reference.png
goal-activated-reference.png
success-feedback-reference.png

assist-settings-reference.png
larger-nodes-reference.png
show-power-flow-reference.png
highlight-open-circuit-reference.png
simplified-circuit-reference.png
extra-wire-reference.png
slower-flow-reference.png

round-summary-reference.png
save-status-reference.png
sync-later-reference.png

reduced-motion-reference.png
high-contrast-reference.png
touch-friendly-placement-reference.png
```

---

## 5. Naming Rules

Use clear, lowercase, hyphenated filenames.

Preferred:

```text
component-inventory-reference.png
connector-snapping-reference.png
power-flow-reference.png
open-circuit-reference.png
circuit-complete-reference.png
assist-settings-reference.png
round-summary-reference.png
```

Avoid:

```text
final-final.png
new-version.png
test.png
image1.png
copy-of-copy.png
circuitthing.png
electricalstuff.png
```

If multiple versions exist, use numbered suffixes:

```text
ui-state-sheet-alt-01.png
ui-state-sheet-alt-02.png
sprite-sheet-alt-01.png
sprite-sheet-alt-02.png
interaction-state-diagram-alt-01.png
connector-snapping-alt-01.png
power-flow-alt-01.png
```

---

## 6. Active vs Reference Asset Rule

The parent folder contains active assets.

The `/reference/` folder contains supporting material.

Active:

```text
/assets/skills/circuit-builder-lab/ui-state-sheet.png
```

Reference:

```text
/assets/skills/circuit-builder-lab/reference/ui-state-sheet-draft.png
/assets/skills/circuit-builder-lab/reference/ui-state-sheet-alt-01.png
```

Codex should prioritize active assets over reference assets.

---

## 7. Promotion Rule

If a reference asset becomes the chosen active asset, copy or rename it into the parent folder.

Example:

From:

```text
/assets/skills/circuit-builder-lab/reference/ui-state-sheet-alt-01.png
```

Promote to:

```text
/assets/skills/circuit-builder-lab/ui-state-sheet.png
```

Then update:

```text
/assets/skills/circuit-builder-lab/asset-manifest.md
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

Reference assets should continue supporting the established Circuit Builder Lab direction:

```text
safe circuit-building
friendly electronics maker lab mood
bright magical STEM workbench style
limited or semi-randomized component inventory
drag-and-drop component placement
wire placement
connector snapping
power source state
bulb/output state
switch behavior
Test Power mode
Stop Test
Reset
Replay
Adjust Circuit
power-flow visualization
open-circuit troubleshooting
circuit validation
circuit-complete success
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
high-voltage danger theme
electric shock gameplay
danger signs
danger triangles
scary sparks
fire
burn marks
explosions
broken hazardous wires
adult electrical panel
full schematic dashboard
readable voltage values
readable equations required for play
hacker screen
cyberpunk control room
surveillance visual
combat UI
weapons
enemies
lasers as weapons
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

## 11. Build / Test Mode Rules to Preserve

Circuit Builder Lab should clearly separate building from testing.

### Build Mode

```text
power test is off
components can be placed safely
student may drag and snap components
student may rotate/remove/adjust pieces
component inventory is active
no shock, danger, or failure occurs while placing
```

### Test Power Mode

```text
placement locks during test
power-flow animation begins
game traces path from power source
connected components activate
open paths remain inactive
goal condition is evaluated
student may stop test or adjust circuit
```

### Adjust Circuit Mode

```text
power test stops
placed components become editable again
current circuit may be preserved if supported
student can fix open connections
student can reset or replay
```

---

## 12. Placement + Connector Validation Rules to Preserve

When a student releases a component, Circuit Builder Lab should validate placement before accepting it.

Checks:

```text
component must stay inside board area
component cannot overlap locked board objects
component cannot exceed available inventory count
component cannot block required start power node
component cannot block required goal/output node
component cannot be outside level bounds
wire endpoints should connect to a node or compatible component port
component should fit allowed grid/connector position
```

Valid placement:

```text
place component
snap to connector or grid
decrement inventory count
mark component as placed
allow rotate/remove/adjust
continue Build Mode
```

Invalid placement:

```text
show soft purple placement shimmer
keep component in hand or return to inventory
show supportive copy
continue Build Mode
```

Supportive copy:

```text
Try placing it on the circuit board.
Connect the wire to a glowing node.
That part needs a matching connector.
Leave the power and goal nodes open so the circuit can work.
```

Avoid:

```text
Invalid
Wrong
Failed
Bad circuit
Shock
Danger
Game Over
```

---

## 13. Circuit Validation Rules to Preserve

When the student selects **Test Power**, the game should trace the circuit path and evaluate the puzzle goal.

Required checks:

```text
path exists from power source to goal/output
wire endpoints are connected
required switches are closed
required bulbs/outputs are connected
open endpoints are detected
disconnected wire sections are detected
sequence components activate in order where applicable
logic components meet condition where applicable
```

Possible circuit states:

```text
complete circuit
open circuit
missing component
wrong switch state
unpowered output
partial path
sequence incomplete
logic condition unmet
```

Success:

```text
show lime completed circuit glow
show warm gold bulb/output glow
show circuit complete copy
award XP
update streak and stats
offer Next Puzzle / Replay / Adjust Circuit
```

Gentle retry:

```text
highlight where power stopped
show open connector / missing wire / switch state
show soft purple retry shimmer
keep goal visible
offer Hint / Adjust Circuit / Reset / Replay
return to Build Mode
```

---

## 14. Puzzle Types to Preserve

Reference assets should support the following puzzle types:

```text
complete_path
light_bulb
close_switch
fix_open_circuit
power_multiple_outputs
sequence_switches
match_color_output
logic_gate_intro
troubleshoot_path
build_shortest_path
```

Examples:

```text
Connect the power cell to the goal node.
Build a circuit that lights the bulb.
Use the switch to complete the circuit.
Find where power stops and add the missing wire.
Connect the circuit so both bulbs light up.
Turn on the switches in the correct order.
Connect the color component to the matching output.
Use simple logic blocks to power the goal.
Trace the path and repair the open connection.
Complete the circuit using the fewest pieces.
```

---

## 15. Grade-Based Direction to Preserve

### K–1

Use:

```text
large nodes
large wires
one battery
one bulb
few components
very clear connector snapping
simple complete-path puzzles
no timer pressure
gentle visual hints
```

### 2nd–3rd

Use:

```text
switches
simple branches
open-circuit troubleshooting
limited component inventory
larger but slightly more complex boards
simple multi-step circuits
```

### 4th–5th

Use:

```text
multi-output paths
sequence switches
simple logic gates
efficiency challenges
troubleshooting multiple breaks
shortest-path goals
color-matching outputs
```

The visual style should remain polished and should not feel babyish for older students.

---

## 16. Shared-System Boundaries

Circuit Builder Lab owns:

```text
circuit board workspace
component inventory
wire placement
connector snapping
placement validation
power source state
bulb/output state
switch behavior
power-flow animation
open-circuit troubleshooting
goal validation
success/retry feedback
game-specific stats
```

Shared systems own:

```text
Shared Game Shell:
top bar, pause, assist access, shell placement, summary placement

Accessibility / Assist Controls:
larger nodes, show power flow, highlight open circuit, simplified circuit, extra wire, slower flow, reduced motion, high contrast, sound, visual support, touch-friendly placement, practice without timer

XP / Round Summary System:
round summary, XP earned, circuits completed, power paths built, open circuits fixed, switches used, bulbs lit, attempts used, hints used, best circuit streak, accuracy, level progress, actions, save status

Supabase Progress Layer:
progress loading, round-result saving, sync-later fail-soft behavior
```

Reference assets should respect these boundaries.

---

## 17. Feedback Language Rules to Preserve

Use supportive language:

```text
Ready to build a circuit?
Connect the parts, test the power, and light the goal.
These are your parts for this challenge.
Place the wire between two connector nodes.
Ready to test your circuit?
Turn on power to see if it lights.
Power is flowing. Watch which parts turn on.
Circuit complete!
Your power path worked!
You lit the goal!
Great troubleshooting!
Almost — the circuit is still open.
Try connecting the glowing node.
Power stopped here. Add a wire to complete the path.
Check the switch and test again.
Try placing it on the circuit board.
Connect the wire to a glowing node.
That part needs a matching connector.
Leave the power and goal nodes open so the circuit can work.
Progress saved.
Progress will sync when available.
```

Avoid:

```text
Wrong
Failed
Bad circuit
Bad builder
Shock
Danger
Invalid
Game Over
You lost
System error
Database error
Progress lost
```

Important:

```text
Open circuits are troubleshooting opportunities, not failure moments.
Retries should not deduct XP.
Assist settings are private and never shame the student.
Save failure is fail-soft and never hides the summary.
```

---

## 18. Assist Settings to Preserve

Circuit Builder Lab should support or safely stub:

```text
Larger Nodes
Show Power Flow
Highlight Open Circuit
Simplified Circuit
Extra Wire
Slower Flow
Reduced Motion
High Contrast
Sound
Visual Support
Touch-Friendly Placement
Practice Without Timer
```

Assist settings should:

```text
apply locally where safe
apply next puzzle or next round when mid-test changes are unsafe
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
Bad Circuit
Bad Builder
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
high-voltage warning signs
danger triangles
electric shock danger
scary sparks
fire
explosions
burn marks
broken hazardous wires
adult electrical panels
full schematic dashboards
hacker screens
surveillance visuals
combat UI
weapons
enemies
lasers as weapons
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
electric shock sounds
high-voltage buzz
danger alarms
sirens
warning buzzers
harsh failure stings
sad trombone
scary sparks
explosions
fire sounds
burning sounds
crash sounds
weapon sounds
laser weapon sounds
missile sounds
combat hits
hacker glitch sounds
cyber alarm sounds
cash register
coin pickup
gem sparkle
casino jackpot
slot machine
loot chest open
leaderboard fanfare
crowd roar
shame-based sounds
```

Preferred sound direction:

```text
soft component clicks
friendly wire snaps
gentle connector chimes
safe power-flow hums
warm bulb glow tones
supportive open-circuit shimmers
calm circuit-complete chimes
```

---

## 22. Current Active Circuit Builder Lab Package

Current active implementation-support package:

```text
/assets/skills/circuit-builder-lab/background.png
/assets/skills/circuit-builder-lab/sprite-sheet.png
/assets/skills/circuit-builder-lab/ui-state-sheet.png
/assets/skills/circuit-builder-lab/interaction-state-diagram.png
/assets/skills/circuit-builder-lab/asset-manifest.md
/assets/skills/circuit-builder-lab/animation-notes.md
/assets/skills/circuit-builder-lab/sound-notes.md
/assets/skills/circuit-builder-lab/reference/README.md
```

---

## 23. Suggested Reference Notes Format

When adding a major reference file, consider adding a brief note in this README or a nearby `.md` note.

Example:

```markdown
## connector-snapping-alt-01.png

- Created for: alternate connector snapping visual comparison
- Useful parts: clearer snap guide and compatible connector highlighting
- Do not use: electric shock sparks, danger colors, or combat targeting visuals
- Status: reference only
```

Another example:

```markdown
## open-circuit-reference.png

- Created for: troubleshooting-state documentation
- Useful parts: clear power-stopped marker and supportive open connector highlight
- Do not use: red failure X, “wrong” text, shock language, or danger signs
- Status: reference only
```

This helps Codex and future reviewers understand what should or should not be carried forward.

---

## 24. Final Note

This folder exists so Circuit Builder Lab can keep evolving without confusing active implementation assets with drafts.

Keep reference files organized, clearly named, and aligned to the Circuit Builder Lab methodology:

```text
safe circuit-building
limited or semi-randomized component inventory
drag-and-drop component placement
connector snapping
placement validation
Test Power mode
power-flow visualization
open-circuit troubleshooting
circuit-complete success
gentle retry
private assist support
shared-system boundaries
fail-soft save behavior
child-safe STEM design
```

```
```
