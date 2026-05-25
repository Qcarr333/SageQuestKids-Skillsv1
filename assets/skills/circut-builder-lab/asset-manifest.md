````markdown
# Circuit Builder Lab Asset Manifest

**Game:** Circuit Builder Lab  
**Module:** Sage Quest Kids – Skills  
**Asset Folder:** `/assets/skills/circuit-builder-lab/`  
**Purpose:** Define the Circuit Builder Lab visual/reference assets used to guide Codex planning, implementation, gameplay refinement, UI behavior, interaction logic, animation, sound, accessibility, and guardrails.

---

## 1. Game Direction

Circuit Builder Lab is a **K–5 educational circuit-building, logic, cause-and-effect, and STEM reasoning game**.

Students solve challenges by:

- receiving a limited, grade-scaled, randomized, or semi-randomized component inventory
- dragging wires, connectors, switches, bulbs, batteries, power nodes, and logic components onto a circuit board
- snapping wires and components to compatible connector nodes or ports
- building a safe circuit path
- pressing **Test Power** to visualize power flow
- observing which parts turn on
- troubleshooting open circuits or missing connections
- revising the circuit after gentle retry feedback
- completing a circuit goal such as lighting a bulb, activating a switch, powering multiple outputs, or completing a sequence

Circuit Builder Lab should feel like:

```text
a friendly electronics maker lab
a safe circuit-building puzzle game
a hands-on STEM troubleshooting workspace
a playful cause-and-effect logic lab
a bright magical electronics workbench
````

Circuit Builder Lab should **not** feel like:

```text
a high-voltage simulator
a dangerous shock game
a hacker terminal
a cyberpunk control room
an adult schematic dashboard
a combat laser puzzle
a scary electricity lab
```

Core methodology:

```text
Receive component inventory
→ Build circuit in safe Build Mode
→ Validate placement and connector snapping
→ Test Power
→ Visualize power flow
→ Confirm circuit success or identify open circuit
→ Adjust and retry supportively
→ Complete the goal
```

---

## 2. Active Folder Structure

Expected Circuit Builder Lab asset folder:

```text
/assets/skills/circuit-builder-lab/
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
/assets/skills/circuit-builder-lab/reference/README.md
/assets/skills/circuit-builder-lab/reference/background-draft.png
/assets/skills/circuit-builder-lab/reference/sprite-sheet-draft.png
/assets/skills/circuit-builder-lab/reference/ui-state-sheet-draft.png
/assets/skills/circuit-builder-lab/reference/interaction-state-diagram-draft.png
/assets/skills/circuit-builder-lab/reference/component-inventory-reference.png
/assets/skills/circuit-builder-lab/reference/connector-snapping-reference.png
/assets/skills/circuit-builder-lab/reference/power-flow-reference.png
/assets/skills/circuit-builder-lab/reference/open-circuit-reference.png
/assets/skills/circuit-builder-lab/reference/circuit-complete-reference.png
/assets/skills/circuit-builder-lab/reference/assist-controls-reference.png
```

---

## 3. Active Asset Inventory

| Asset                           | Status      | Purpose                                                                                                                                      |
| ------------------------------- | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `background.png`                | Required    | Bright magical electronics maker lab environment                                                                                             |
| `sprite-sheet.png`              | Required    | Transparent gameplay assets for wires, nodes, components, power sources, bulbs, switches, feedback effects, assist icons, and progress icons |
| `ui-state-sheet.png`            | Required    | Visual reference for Circuit Builder Lab screen states                                                                                       |
| `interaction-state-diagram.png` | Required    | State-machine / implementation flow for safe circuit building and troubleshooting                                                            |
| `asset-manifest.md`             | Required    | Source-of-truth asset usage, rules, and constraints                                                                                          |
| `animation-notes.md`            | Required    | Defines placement, snapping, power-flow, success, retry, reduced-motion, and assist animation behavior                                       |
| `sound-notes.md`                | Required    | Defines safe electronics lab audio hooks and mute behavior                                                                                   |
| `/reference/README.md`          | Recommended | Explains drafts, alternate designs, and supporting references                                                                                |

---

## 4. Source-of-Truth Priority

Codex should prioritize:

1. existing codebase structure
2. existing Shared Game Shell behavior
3. existing Accessibility / Assist Controls behavior
4. existing XP / Round Summary System behavior
5. existing Supabase Progress Layer behavior
6. initial build prompt / markdown spec
7. Circuit Builder Lab asset manifest
8. interaction-state diagram
9. UI state sheet
10. sprite sheet
11. background image
12. animation notes
13. sound notes
14. reference folder

If there is conflict between assets and written specs, prioritize the written specs, especially:

```text
safe circuit-building
limited or semi-randomized component inventory
drag-and-drop component placement
connector snapping
Test Power flow
open-circuit troubleshooting
gentle retry
no dangerous electricity visuals
no hacker/cyber/combat theme
```

---

## 5. `background.png`

### File Path

```text
/assets/skills/circuit-builder-lab/background.png
```

### Purpose

The background establishes the visual world, mood, color palette, and readability zones for Circuit Builder Lab.

### Visual Direction

Circuit Builder Lab should feel like:

```text
a bright magical electronics maker lab
a safe circuit-building workbench
a friendly STEM troubleshooting space
a polished K–5 electronics activity table
```

### Required Background Qualities

The background should support:

```text
open center circuit board workspace
dynamic wires and components
dynamic connector nodes
dynamic power-flow animation
dynamic goal/output indicators
dynamic component tray
dynamic instruction and progress overlays
```

The background may include:

```text
warm cream work surfaces
soft sky-blue electronics glow
safe cyan connector accents
rounded component trays near edges
soft wire curves
friendly bulb shapes
battery-like modules with no readable labels
maker-lab shelving
tidy plastic parts
gentle circuit traces
warm desk-lamp glow
soft cyan electric aura
```

### Background Should Avoid

```text
baked-in UI
title text
readable labels
readable words
readable equations
readable voltage values
fixed circuit puzzle
full schematic panel
adult electrical panel
hacker screens
surveillance visuals
characters blocking gameplay
high-voltage warning signs
danger triangles
electric shock danger
scary sparks
fire
explosions
burn marks
broken hazardous wires
coins
gems
cash
store/shop imagery
leaderboards
chat
combat UI
weapons
lasers as weapons
```

### Gameplay Zones

Recommended layout zones:

```text
Top 15–20%:
Shared Game Shell top bar placement

Middle 60%:
main circuit board workspace for wires, nodes, switches, bulbs, power sources, outputs, goals, and power-flow effects

Bottom 20–25%:
component tray, instructions, assist prompts, simulation controls, or progress strip
```

---

## 6. `sprite-sheet.png`

### File Path

```text
/assets/skills/circuit-builder-lab/sprite-sheet.png
```

### Purpose

The sprite sheet provides isolated reusable Circuit Builder Lab gameplay assets on a transparent background.

It should support:

```text
wire path pieces
connector nodes
power sources
bulbs / outputs
switches
component blocks
placement states
inventory pieces
power-flow effects
success/retry effects
goal markers
assist icons
progress icons
```

### Required Asset Groups

#### 6.1 Wire / Path Segment Assets

Include:

```text
straight wire segment
curved wire segment
corner wire segment
T-junction wire
cross-junction wire
short bridge wire
open-ended wire
completed powered wire
inactive wire
broken/open circuit wire
retry wire state
hint-highlight wire
```

Visual notes:

```text
rounded safe circuit path pieces
cyan/teal active glow
lime completed glow
soft purple retry/open-circuit shimmer
warm gold hint accents
clean readable boundaries
```

Avoid:

```text
scary sparks
shock effects
fire
hazardous exposed wires
broken dangerous cables
```

#### 6.2 Connector / Node Assets

Include:

```text
default connector node
active connector node
powered connector node
completed connector node
open connector node
retry connector node
hint-highlight connector node
start power node
end goal node
junction node
large beginner node
small advanced node
```

These should look like friendly glowing circuit sockets or rounded plug-in points.

Avoid dangerous exposed electrical terminals.

#### 6.3 Power Source Assets

Include:

```text
battery module
power cell
power base
safe energy core
inactive power source
active power source
low-power source
completed power source
power flow start marker
```

Do not bake in:

```text
readable labels
voltage values
equations
warning text
high-voltage icons
```

#### 6.4 Bulb / Output Assets

Include:

```text
unlit bulb
lit bulb
dim bulb
completed bulb
retry bulb
goal bulb
color-light output
safe glow output
```

Use warm yellow/gold glow and lime success accents.

Avoid:

```text
broken glass
burnt bulbs
fire
scary sparks
danger visuals
```

#### 6.5 Switch / Control Component Assets

Include:

```text
toggle switch off
toggle switch on
button switch off
button switch pressed
lever switch off
lever switch on
pressure pad switch
sequence switch
locked switch
hint-highlight switch
```

Switches should be rounded, chunky, friendly, and readable for K–5 students.

#### 6.6 Circuit Component Assets

Include:

```text
resistor-like safe component
capacitor-like safe component
relay-like component
logic gate container
AND-style gate container
OR-style gate container
NOT-style gate container
splitter component
combiner component
delay component
color matcher component
```

Important:

```text
These should be clean component containers or symbolic parts.
Do not bake readable labels, formulas, equations, or complex schematic markings into static assets.
```

#### 6.7 Placement / Inventory Assets

Include:

```text
component tray slot
selected tray slot
empty tray slot
available component glow
used component dim state
component count chip
random component token
drag ghost component
valid placement outline
invalid placement outline
snap guide marker
```

These support limited and semi-randomized inventories.

#### 6.8 Power Flow / Feedback Effects

Include:

```text
power-flow pulse
cyan current trail
completed circuit glow
open-circuit shimmer
safe retry pulse
connection sparkle
node activation ring
bulb-light burst
switch activation glow
circuit complete wave
hint path glow
```

Use:

```text
cyan / teal for active power
lime for completed circuit
warm gold for hints and bulb glow
soft purple for retry/open circuit
warm orange only for sync-later/fail-soft system state
```

Avoid:

```text
electric shock effects
scary sparks
fire
explosions
harsh red failure
danger flashes
combat laser effects
```

#### 6.9 Goal / Challenge Assets

Include:

```text
goal socket
goal light pad
power destination node
circuit complete badge
sequence complete marker
all bulbs lit marker
switch goal marker
path complete marker
safe test complete marker
```

These should communicate circuit goals without looking like coins, gems, treasure, or loot.

#### 6.10 Assist / Accessibility Helper Assets

Include:

```text
larger nodes icon
show power flow icon
highlight open circuit icon
simplified circuit icon
extra wire icon
slower flow icon
reduced motion icon
high contrast icon
touch-friendly placement icon
sound icon
visual support icon
practice without timer icon
```

#### 6.11 Progress / Game-Specific Icons

Include:

```text
circuit icon
wire path icon
power icon
switch icon
bulb icon
connector icon
logic icon
troubleshooting icon
accuracy icon
focus icon
experiment complete icon
practice star
level progress star
play again icon
return icon
```

Progress icons should communicate educational progress, not currency.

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
no readable equations
no readable voltage values
no fixed circuit puzzle
no full schematic diagram
no adult electrical dashboard
no hacker screen
no surveillance visual
no coins/gems/cash
no wallet/store/shop
no loot chest
no public leaderboard/ranking
no chat
no combat items
no weapons
no enemies
no lasers as weapons
no electric shock danger
no high-voltage warning signs
no danger triangles
no scary sparks
no explosions
no fire
no burn marks
no broken hazardous wires
no harsh red failure visuals
```

---

## 7. `ui-state-sheet.png`

### File Path

```text
/assets/skills/circuit-builder-lab/ui-state-sheet.png
```

### Purpose

The UI state sheet shows the key Circuit Builder Lab screen states for Codex planning and implementation.

It should reflect:

```text
safe circuit-building
limited or randomized component inventory
drag-and-drop component placement
wire and connector snapping
Test Power / Reset / Replay controls
power-flow visualization
open-circuit troubleshooting
gentle retry and revision loop
circuit-complete success feedback
shared round summary
fail-soft save behavior
```

### Expected Panels

```text
Start / Ready State
Puzzle Setup State
Component Inventory State
Dragging / Placing Component State
Circuit Built / Ready to Test State
Power Flow Running State
Circuit Complete Success State
Open Circuit / Gentle Retry State
Round Summary / Save State
```

### Core UI Rule

Circuit Builder Lab should present:

```text
Build → Connect → Test Power → Observe → Troubleshoot → Solve
```

not:

```text
shock → danger → fail → punish
```

### Core UI Elements

#### Build UI

```text
circuit board workspace
start power node
goal node / bulb / output
connector points
component tray
wire pieces
selected tray slot
ghost placement preview
snap guide
valid placement outline
invalid placement outline
rotate/remove controls where appropriate
```

#### Test UI

```text
Test Power
Stop Test
Reset
Replay
Adjust Circuit
power-flow path
powered nodes
inactive/open paths
bulb/output state
switch state
```

#### Feedback UI

```text
Circuit complete!
Your power path worked!
Almost — the circuit is still open.
Try connecting the glowing node.
Power stopped here. Add a wire to complete the path.
```

#### Summary UI

```text
Round Complete
XP Earned
Circuits Completed
Power Paths Built
Open Circuits Fixed
Switches Used
Bulbs Lit
Attempts Used
Hints Used
Best Circuit Streak
Accuracy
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
/assets/skills/circuit-builder-lab/interaction-state-diagram.png
```

### Purpose

The interaction-state diagram defines the Circuit Builder Lab state machine.

It should guide Codex on:

```text
route entry
profile/progress loading
grade context
puzzle generation
component inventory
build mode
component placement
connector snapping
placement validation
power testing
circuit validation
success branch
open-circuit retry branch
hint/assist flow
pause/reset/replay
summary/save
cleanup
guardrails
```

### Required Flow Sections

```text
Route Entry / Setup Flow
Ready / Start Build Flow
Puzzle Generation Flow
Component Inventory Flow
Build Mode / Component Placement Flow
Placement + Connector Validation Flow
Circuit Built / Ready to Test Flow
Power Test Running Flow
Circuit Validation Flow
Circuit Complete Success Branch
Open Circuit / Gentle Retry Branch
Hint / Assist Flow
Pause / Reset / Replay Flow
End Round / Summary Flow
Supabase Save / Fail-Soft Flow
Cleanup / Route Exit Flow
```

---

## 9. Build / Test Mode System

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

## 10. Placement + Connector Validation Rules

When a student releases a component, Circuit Builder Lab should validate placement before accepting it.

### Required Checks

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

### Valid Placement

If valid:

```text
place component
snap to connector or grid
decrement inventory count
mark component as placed
allow rotate/remove/adjust
continue Build Mode
```

### Invalid Placement

If invalid:

```text
show soft purple placement shimmer
keep component in hand or return to inventory
show supportive copy
continue Build Mode
```

Suggested supportive copy:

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

## 11. Circuit Validation Rules

When the student selects **Test Power**, the game should trace the circuit path and evaluate the puzzle goal.

### Required Checks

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

### Possible Circuit States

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

### Success

If complete:

```text
show lime completed circuit glow
show warm gold bulb/output glow
show circuit complete copy
award XP
update streak and stats
offer Next Puzzle / Replay / Adjust Circuit
```

### Gentle Retry

If not complete:

```text
highlight where power stopped
show open connector / missing wire / switch state
show soft purple retry shimmer
keep goal visible
offer Hint / Adjust Circuit / Reset / Replay
return to Build Mode
```

---

## 12. Puzzle Types

Recommended puzzle types:

```ts
type CircuitBuilderLabPuzzleType =
  | "complete_path"
  | "light_bulb"
  | "close_switch"
  | "fix_open_circuit"
  | "power_multiple_outputs"
  | "sequence_switches"
  | "match_color_output"
  | "logic_gate_intro"
  | "troubleshoot_path"
  | "build_shortest_path";
```

### Puzzle Examples

#### Complete Path

```text
Connect the power cell to the goal node.
```

#### Light Bulb

```text
Build a circuit that lights the bulb.
```

#### Close Switch

```text
Use the switch to complete the circuit.
```

#### Fix Open Circuit

```text
Find where power stops and add the missing wire.
```

#### Power Multiple Outputs

```text
Connect the circuit so both bulbs light up.
```

#### Sequence Switches

```text
Turn on the switches in the correct order.
```

#### Match Color Output

```text
Connect the color component to the matching output.
```

#### Logic Gate Intro

```text
Use simple logic blocks to power the goal.
```

#### Troubleshoot Path

```text
Trace the path and repair the open connection.
```

#### Build Shortest Path

```text
Complete the circuit using the fewest pieces.
```

---

## 13. Grade-Based Difficulty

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

Examples:

```text
Connect the power cell to the light.
Place one wire between two glowing nodes.
Turn on the switch to light the bulb.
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

Examples:

```text
Find the open node and add the wire.
Use the switch to complete the circuit.
Connect two bulbs to the power path.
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

Examples:

```text
Power both outputs with limited wires.
Use the correct switch sequence.
Complete the circuit with the fewest pieces.
Fix two open connections before testing again.
```

The visual style should remain polished and should not feel babyish for older students.

---

## 14. Game-Specific Stats

Circuit Builder Lab should track stats for the shared XP / Round Summary System and Supabase Progress Layer.

Recommended stats:

```ts
type CircuitBuilderLabRoundStats = {
  circuits_completed: number;
  power_paths_built: number;
  open_circuits_fixed: number;
  switches_used: number;
  bulbs_lit: number;
  components_placed: number;
  attempts_used: number;
  hints_used: number;
  best_circuit_streak: number;
  troubleshooting_accuracy?: number;
  average_attempts?: number;
  average_completion_time?: number;
  assist_mode_used?: boolean;
  mastered_puzzle_types?: string[];
  grade_level?: string;
};
```

Recommended round result:

```ts
type CircuitBuilderLabRoundResult = {
  game_key: "circuit_builder_lab";
  grade_level?: string;
  xp_earned: number;
  accuracy?: number;
  total_correct: number;
  total_attempts: number;
  best_streak: number;
  game_specific_stats: CircuitBuilderLabRoundStats;
};
```

---

## 15. Shared-System Integration

### Shared Game Shell Owns

```text
route wrapper
top bar
Back to Gaming
grade context
XP display
puzzle progress
current streak
sound control
assist access
pause control
pause modal
summary placement
save status placement where applicable
```

Do not create duplicate top bars.

### Circuit Builder Lab Owns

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

### Accessibility / Assist Controls Owns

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

### XP / Round Summary System Owns

```text
Round Complete
XP Earned
Circuits Completed
Power Paths Built
Open Circuits Fixed
Switches Used
Bulbs Lit
Attempts Used
Hints Used
Best Circuit Streak
Accuracy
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

## 16. Accessibility Rules

Circuit Builder Lab should support or safely stub:

```text
larger nodes
show power flow
highlight open circuit
simplified circuit
extra wire
slower flow
reduced motion
high contrast
sound on/off
visual support
touch-friendly placement
practice without timer
```

### Reduced Motion

Reduced Motion should:

```text
reduce animated current trails
replace repeated pulses with static highlights
disable excessive sparkles
simplify bulb-light bursts
simplify connection waves
use clear static state changes where possible
```

Reduced Motion should not make the game harder.

### High Contrast

High Contrast should:

```text
increase board boundaries
increase wire and node outlines
increase powered/unpowered distinction
increase open-circuit visibility
increase selected component contrast
increase goal/output contrast
avoid relying only on color
```

### Touch-Friendly Placement

Touch-Friendly Placement should:

```text
increase connector hit areas
increase wire endpoint hit areas
increase inventory tile sizes
increase spacing between controls
make snap previews easier to see
```

---

## 17. Feedback Language Rules

Use supportive copy:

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

## 18. Sound Direction

Sound should feel like:

```text
soft component clicks
friendly wire snaps
gentle connector chimes
safe power-flow hums
warm bulb glow tones
soft switch clicks
supportive open-circuit shimmer
calm circuit-complete chime
safe electronics workshop ambience
```

Avoid:

```text
electric shock sounds
high-voltage buzz
danger alarms
sirens
scary sparks
explosions
fire sounds
burning sounds
crash sounds
combat sounds
weapon sounds
laser weapon sounds
cash register sounds
coins
gems
casino sounds
jackpot
failure buzzer
shame sounds
```

Sound must be optional and never required to understand gameplay.

---

## 19. Animation Direction

Animation should clarify:

```text
which component is selected
where a component can be placed
which connectors are compatible
whether a wire snapped correctly
where power is flowing
where power stopped
which switch or bulb is active
whether the circuit goal is complete
how to adjust and try again
```

Recommended animation states:

```text
idle
ready
puzzle_setup
inventory_ready
component_selected
dragging_component
placement_preview
placement_valid
placement_invalid
component_placed
connector_snapped
build_ready
test_power_starting
power_flow_running
node_powered
switch_activated
bulb_lit
open_circuit_detected
circuit_complete
gentle_retry
hint_active
paused
resetting
replaying
adjust_circuit
summary_transition
cleanup
```

Avoid:

```text
electric shock
danger flashes
scary sparks
fire
explosions
screen shake
combat laser effects
harsh red warnings
```

---

## 20. Performance / Technical Notes

Circuit Builder Lab should remain MVP-friendly.

Recommended MVP support:

```text
grid or node-based placement
drag-and-drop component placement
connector snapping
wire endpoint matching
basic graph traversal from power source
switch state handling
output activation
simple branches
open endpoint detection
basic logic components for older grades if scope allows
```

Avoid for MVP:

```text
real electrical simulation
voltage/current formulas
complex circuit physics
adult schematic authoring tools
advanced electronics dashboards
high-voltage concepts
hazard simulation
```

Recommended architecture:

```text
CircuitBuilderLabGame
CircuitBoardWorkspace
ComponentInventory
CircuitComponent
WireSegment
ConnectorNode
PowerSource
SwitchComponent
BulbOutput
PlacementValidator
ConnectorSnapSystem
PowerFlowEngine
CircuitGoalEvaluator
HintSystem
RoundSummaryAdapter
useCircuitBuilderEngine
useCircuitInventory
useCircuitPlacementRules
usePowerFlowTrace
useCircuitStats
```

Use existing project patterns and shared systems wherever possible.

---

## 21. Guardrails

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
lasers as weapons
electric shock danger
high-voltage warning signs
danger triangles
scary sparks
explosions
fire
burn marks
broken hazardous wires
harsh red failure UI
Game Over failure screen
shame-based feedback
XP deduction for retries
adult electrical dashboard
full schematic control panel
readable equations required for play
readable voltage values
hacker screens
surveillance visuals
raw backend errors shown to students
```

---

## 22. Active Asset Summary

Current active Circuit Builder Lab asset package:

```text
/assets/skills/circuit-builder-lab/background.png
/assets/skills/circuit-builder-lab/sprite-sheet.png
/assets/skills/circuit-builder-lab/ui-state-sheet.png
/assets/skills/circuit-builder-lab/interaction-state-diagram.png
/assets/skills/circuit-builder-lab/asset-manifest.md
```

Recommended next files:

```text
/assets/skills/circuit-builder-lab/animation-notes.md
/assets/skills/circuit-builder-lab/sound-notes.md
/assets/skills/circuit-builder-lab/reference/README.md
```

---

## 23. Final Implementation Note

The Circuit Builder Lab asset package is designed to guide Codex toward a clear, child-safe, accessible, reusable **Circuit Builder / Troubleshooting Lab** game.

The final implementation should:

```text
use Shared Game Shell
use Accessibility / Assist Controls
use XP / Round Summary System
use Supabase Progress Layer
use existing Gaming Hub integration
not use Keyboard Coach
not show a keyboard panel
render circuit objects dynamically
generate limited or semi-randomized component inventories
support Build Mode, Test Power Mode, and Adjust Circuit Mode
validate component placement before accepting it
support connector snapping
trace power flow visually
highlight open circuits supportively
treat open circuits as troubleshooting opportunities
avoid XP deduction for retries
support hints and assist controls privately
save progress fail-soft
avoid duplicate shared UI
avoid monetization, combat, scary electricity, hacker/cyberpunk, adult dashboards, and shame-based feedback
```

```
```
