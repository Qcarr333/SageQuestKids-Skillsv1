````markdown
# Circuit Builder Lab Animation Notes

**Game:** Circuit Builder Lab  
**Module:** Sage Quest Kids – Skills  
**File:** `/assets/skills/circuit-builder-lab/animation-notes.md`

**Related Assets:**

```text
/assets/skills/circuit-builder-lab/background.png
/assets/skills/circuit-builder-lab/sprite-sheet.png
/assets/skills/circuit-builder-lab/ui-state-sheet.png
/assets/skills/circuit-builder-lab/interaction-state-diagram.png
/assets/skills/circuit-builder-lab/asset-manifest.md
````

---

## 1. Purpose

This file defines animation and motion behavior for **Circuit Builder Lab**.

Circuit Builder Lab is a K–5 educational **circuit-building and troubleshooting game** where students:

```text
receive a limited or semi-randomized component inventory
drag wires, connectors, switches, bulbs, batteries, and power nodes onto a circuit board
snap components to compatible connector nodes or ports
build safe circuit paths
test power flow
observe which parts activate
troubleshoot open circuits
revise and try again supportively
complete circuit goals
```

Animation should make the core loop clear:

```text
Build
→ Connect
→ Test Power
→ Observe Power Flow
→ Troubleshoot
→ Adjust
→ Solve
```

---

## 2. Animation Philosophy

Circuit Builder Lab animation should feel:

```text
curious
inventive
scientific
safe
hands-on
organized
readable
polished
playful
K–5 appropriate
```

It should not feel:

```text
dangerous
high-voltage
punishing
cyberpunk
hacker-like
combat-like
scary
chaotic
adult-engineering-heavy
failure-focused
```

The animation identity should be:

```text
a friendly electronics maker lab where students safely connect components, test power, and troubleshoot circuits.
```

---

## 3. Core Animation Rule

Every animation should help answer one of these questions:

```text
Which component did I select?
Where can this part be placed?
Which connector will it snap to?
Is this placement valid?
Is the circuit ready to test?
Where is power flowing?
Where did power stop?
Which bulb, switch, or output is active?
Is the circuit complete?
How can I adjust and try again?
```

If an animation does not improve gameplay clarity, reduce it or remove it.

---

## 4. System Ownership

### Circuit Builder Lab owns

```text
component selection animation
dragging and ghost placement preview
connector highlight animation
snap guide animation
valid / invalid placement feedback
component inventory state changes
Test Power transition
power-flow animation
node activation animation
switch activation animation
bulb/output activation animation
open-circuit troubleshooting feedback
circuit-complete success feedback
gentle retry feedback
hint / guide animation
reset / replay / adjust circuit transitions
game-specific progress feedback
```

### Shared Game Shell owns

```text
top bar animation
Back to Gaming behavior
pause modal
shared sound / assist / pause access
shell layout transitions
```

### Accessibility / Assist Controls owns

```text
assist panel animation
larger nodes
show power flow
highlight open circuit
simplified circuit
extra wire
slower flow
reduced motion
high contrast
sound
visual support
touch-friendly placement
practice without timer
```

### XP / Round Summary System owns

```text
round summary reveal
XP earned display
level progress display
stat reveal
Play Again / Return to Gaming buttons
save-status display
```

### Supabase Progress Layer owns

```text
save result
sync-later state
fail-soft save behavior
```

Important:

```text
Do not show Keyboard Coach.
Do not show a keyboard panel.
Do not duplicate shared top bar, assist panel, pause modal, or round summary.
```

---

## 5. Core Animation States

Recommended state names:

```ts
type CircuitBuilderLabAnimationState =
  | "idle"
  | "ready"
  | "puzzle_setup"
  | "inventory_ready"
  | "component_selected"
  | "dragging_component"
  | "placement_preview"
  | "placement_valid"
  | "placement_invalid"
  | "component_placed"
  | "connector_highlighted"
  | "connector_snapped"
  | "build_ready"
  | "test_power_starting"
  | "power_flow_running"
  | "node_powered"
  | "switch_activated"
  | "bulb_lit"
  | "open_circuit_detected"
  | "circuit_complete"
  | "gentle_retry"
  | "hint_active"
  | "paused"
  | "resetting"
  | "replaying"
  | "adjust_circuit"
  | "summary_transition"
  | "cleanup";
```

Recommended component visual states:

```ts
type CircuitComponentVisualState =
  | "inventory"
  | "selected"
  | "dragging"
  | "ghost"
  | "valid_preview"
  | "invalid_preview"
  | "placed"
  | "snapped"
  | "inactive"
  | "powered"
  | "completed"
  | "open"
  | "retry"
  | "hint"
  | "disabled"
  | "high_contrast";
```

Recommended power-flow visual states:

```ts
type CircuitPowerFlowVisualState =
  | "idle"
  | "testing"
  | "flowing"
  | "blocked"
  | "complete"
  | "stopped"
  | "reduced_motion";
```

---

## 6. Timing Guidelines

### Ready / Start

```text
250ms–500ms
```

Use for:

```text
start panel reveal
component preview reveal
Start Build button hover/press
safe lab background glow
```

### Puzzle Setup

```text
350ms–700ms
```

Use for:

```text
circuit board appearing
power node appearing
goal node / bulb appearing
connector points appearing
instruction card appearing
component tray appearing
```

### Component Selection

```text
100ms–220ms
```

Use for:

```text
selected tray slot glow
component lift
selected component outline
```

### Drag / Placement Preview

```text
immediate to 120ms
```

Use for:

```text
ghost preview
snap guide
connector highlight
valid / invalid preview
```

### Connector Snap

```text
120ms–260ms
```

Use for:

```text
wire endpoint snapping to node
component port locking to connector
small confirmation pulse
```

### Placement Accepted

```text
150ms–300ms
```

Use for:

```text
component settling into place
inventory count decrement
placed state glow
```

### Placement Blocked

```text
250ms–500ms
```

Use for:

```text
soft purple invalid-placement shimmer
restricted area cue
return-to-inventory motion
supportive message reveal
```

### Test Power Start

```text
250ms–600ms
```

Use for:

```text
Test Power button press
build lock transition
power source activation
current trail begins
```

### Power Flow

Use path-driven animation.

Recommended:

```text
current pulse across short segment: 150ms–350ms
node activation ring: 180ms–350ms
switch activation glow: 200ms–450ms
bulb warm-up: 350ms–700ms
open-circuit stop pulse: 300ms–700ms
```

### Circuit Complete

```text
500ms–1000ms
```

Use for:

```text
completed circuit glow
bulb glow
goal activation
small connection sparkle
XP/streak pulse
```

### Gentle Retry

```text
500ms–1200ms
```

Use for:

```text
open node highlight
power stopped marker
soft purple retry shimmer
Adjust Circuit prompt
```

### Summary Transition

```text
500ms–900ms
```

Use for:

```text
test flow settles
round-complete transition
shared summary reveal
```

---

## 7. Easing Guidelines

Use calm, clear easing.

Recommended:

```text
ease-out
ease-in-out
cubic-bezier(0.22, 1, 0.36, 1)
cubic-bezier(0.16, 1, 0.3, 1)
```

Avoid:

```text
aggressive bounce
screen shake
violent impact motion
rapid flashing
alarm pulses
electric shock jitter
explosive bursts
chaotic spark effects
```

---

## 8. Ready / Start State Animation

### Purpose

Introduce Circuit Builder Lab as a safe circuit-building game.

### Behavior

On ready screen:

```text
show soft electronics maker lab background
show Circuit Builder Lab title
show component preview
show Start Build button
show safe bulb / connector glow
```

Allowed:

```text
gentle glow around component previews
soft bulb shimmer
small connector pulse
subtle lab light movement
```

Avoid:

```text
high-voltage animations
danger flashes
sparks
explosions
hacker screen effects
combat laser effects
```

---

## 9. Puzzle Setup Animation

### Purpose

Clearly establish the puzzle objective.

### Behavior

When a puzzle loads:

```text
render circuit board bounds
render start power node
render goal node / bulb / output
render connector points
render required switches or blocked spaces
render instruction card
render component tray
```

Visual treatment:

```text
board fades in softly
connector nodes appear with gentle cyan pulse
power node glows softly
goal bulb or output gently highlights
instruction card slides in gently
component tray appears after board setup
```

Avoid:

```text
full schematic dashboard
readable equations
readable voltage values
adult engineering grid overload
danger warning visuals
```

---

## 10. Component Inventory Animation

### Purpose

Show students their available parts.

### Behavior

When inventory appears:

```text
component tiles appear in tray
component-count chips appear
available parts are clear
used parts dim after placement
remaining count updates
```

Visual treatment:

```text
gentle tile pop-in
small count-chip update
teal selected slot glow
used component dim state
```

Avoid:

```text
loot chest reveal
coin/gem reward animation
store/shop feel
casino animation
```

Important:

```text
Inventory should feel like a design challenge, not a reward economy.
```

---

## 11. Component Selection Animation

### Purpose

Show which component the student is about to place.

### Behavior

When a component is selected:

```text
inventory tile lifts slightly
selected component receives teal outline
compatible board nodes may softly pulse
component count remains visible
```

Visual treatment:

```text
teal selection glow
soft lift
clear outline
cursor/touch-follow preparation
```

Avoid:

```text
weapon targeting
combat reticle
danger lock-on
laser targeting
```

---

## 12. Dragging / Ghost Placement Animation

### Purpose

Help students understand where a component will be placed.

### Behavior

While dragging:

```text
component follows pointer/touch
ghost preview appears on circuit board
compatible connector nodes highlight
snap guide appears between compatible endpoints
valid placement uses teal or warm gold guide
invalid placement uses soft purple guide
goal and power nodes remain visible
```

Visual treatment:

```text
semi-transparent ghost component
dashed placement outline
warm gold snap guide
teal valid preview
soft purple invalid preview
small connector pulse on compatible node
```

Avoid:

```text
harsh red invalid flashing
error buzz animation
screen shake
shock effects
danger signs
```

Important:

```text
No failure occurs while dragging.
Placement is only evaluated when the component is released or committed.
```

---

## 13. Connector Highlight / Snap Animation

### Purpose

Connector snapping is central to Circuit Builder Lab.

### Behavior

When the dragged component approaches a valid connector:

```text
nearby compatible node softly pulses
wire endpoint aligns to node or port
snap guide line appears
release snaps component into place
small connection ring confirms snap
```

Visual treatment:

```text
cyan connector pulse
warm gold snap guide
small teal ring on successful snap
brief connection sparkle
```

Avoid:

```text
electric shock arc
scary spark
violent snap
laser beam
```

### Valid connector examples

```text
wire endpoint to connector node
wire endpoint to power source port
wire endpoint to bulb/output port
wire endpoint to switch port
component port to matching board node
```

---

## 14. Placement Validation Animation

### Purpose

Accept or block placement clearly and gently.

### Validation checks:

```text
component must stay inside board area
component cannot overlap locked board objects
component count must be available
component cannot block required start power node
component cannot block required goal/output node
component cannot be outside level bounds
wire endpoints should connect to node or compatible component port
component should fit allowed grid/connector position
```

### Valid placement

When valid:

```text
component settles into place
wire/node snap confirms
inventory count decrements
rotate/remove controls appear if selected
```

Visual treatment:

```text
soft snap
light shadow settle
small teal-to-gold confirmation
```

### Invalid placement

When invalid:

```text
show soft purple placement shimmer
show valid connector hint
keep component in hand or return to inventory
show supportive copy
```

Suggested copy:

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
red X
alarm
```

---

## 15. Rotate / Remove / Adjust Animation

### Rotate

When rotating a selected wire or component:

```text
component rotates in clear increments
ghost preview updates
connector compatibility recalculates
snap guide updates
placement validity updates
```

Use:

```text
smooth 90-degree or configured step rotation
teal active outline
```

Avoid:

```text
continuous uncontrolled spinning
motion that makes connector alignment unclear
```

### Remove

When removing:

```text
component fades or slides back to inventory
inventory count increments
board updates
connected path recalculates
```

Use:

```text
soft return-to-tray motion
no punishment cue
```

### Adjust Circuit

When returning from Test Power:

```text
power test stops
power-flow animation clears
placed components become editable again
open circuit marker may remain as hint
```

---

## 16. Build Ready / Test Power Button Animation

### Purpose

Show that the circuit can be tested.

### Behavior

When one or more valid components are placed:

```text
Test Power button becomes active
Reset button remains available
Replay may be disabled until a test has run
circuit status updates
```

Visual treatment:

```text
Test Power button teal/cyan glow
power source receives subtle ready shimmer
instruction copy updates
```

Suggested copy:

```text
Ready to test your circuit?
Turn on power to see if it lights.
```

Avoid:

```text
pressure countdown
urgent warning
danger tone
high-voltage warning
```

---

## 17. Test Power Start Animation

### Purpose

Signal transition from building to testing.

### Behavior

On Test Power:

```text
lock component placement
disable drag handles during test
activate power source
start power-flow trace
set test_status = running
track goal condition
```

Visual treatment:

```text
brief safe power pulse
power source glow begins
board shifts from build outlines to test state
cyan current trail starts
```

Avoid:

```text
electric shock
danger alarm
scary spark
explosive start
weapon laser charge
```

---

## 18. Power Flow Animation

### Purpose

Teach cause and effect by showing the path power takes.

### Behavior

During test:

```text
current starts at power source
cyan pulse travels through connected wires
nodes activate as power reaches them
closed switches pass power
open switches stop power
bulbs/outputs warm up when powered
open endpoints show where power stopped
```

Visual treatment:

```text
cyan / teal current trail
small node activation rings
soft switch glow
warm bulb glow
inactive paths remain muted
open-circuit stop marker uses soft purple
```

Avoid:

```text
electric shock arcs
scary sparks
fire
explosions
high-voltage effects
combat laser beams
harsh red danger flashes
```

---

## 19. Node Powered Animation

### Purpose

Make connection status visible.

### Behavior

When a node receives power:

```text
node glows cyan
small ring expands
connected wire segment brightens
```

If node is not powered:

```text
node remains muted
open connector may be highlighted only during troubleshooting
```

Reduced motion version:

```text
node changes to static powered state
no expanding ring
```

---

## 20. Switch Activation Animation

### Purpose

Show cause and effect from switches.

### Behavior

When switch is closed or activated:

```text
switch lever/button changes state
switch receives cyan or gold glow
power can pass through switch
connected path brightens
```

If switch blocks power:

```text
switch remains inactive
power-flow trail stops before or at switch
hint may highlight switch
```

Avoid:

```text
danger sparks
shock effects
industrial high-voltage switch visuals
```

---

## 21. Bulb / Output Activation Animation

### Purpose

Clearly confirm output activation.

### Behavior

When bulb/output receives power:

```text
bulb warms from dim to glowing
goal/output pad activates
warm gold glow appears
completed output receives lime edge if goal is satisfied
```

Visual treatment:

```text
soft yellow bulb glow
small warm gold halo
lime success accent for completed goal
```

Avoid:

```text
bulb bursting
broken glass
fire
burn marks
explosion
```

---

## 22. Open Circuit Detection Animation

### Purpose

Show where the circuit needs repair.

### Behavior

If power cannot reach goal:

```text
power-flow trail stops at last powered node
open connector highlights softly
missing wire gap is indicated
inactive branch remains muted
soft purple retry shimmer appears
hint option becomes available
```

Suggested copy:

```text
Almost — the circuit is still open.
Try connecting the glowing node.
Power stopped here. Add a wire to complete the path.
Check the switch and test again.
```

Visual treatment:

```text
soft purple open-node ring
dotted missing-connection guide if hint is active
no harsh red failure
goal remains visible
```

Avoid:

```text
Wrong
Failed
Bad circuit
Shock
Danger
Game Over
red X
danger signs
scary sparks
explosions
fire
```

Important:

```text
Open circuits are troubleshooting opportunities, not failure moments.
Retries should not deduct XP.
```

---

## 23. Circuit Complete Animation

### Purpose

Confirm that the student’s circuit solved the challenge.

### Behavior

When goal condition is achieved:

```text
completed path glows lime
bulb/output glows warm gold
goal node activates
small connection sparkles appear
XP/streak feedback pulses
offer Next Puzzle / Replay / Adjust Circuit
```

Suggested copy:

```text
Circuit complete!
Your power path worked!
You lit the goal!
Great troubleshooting!
```

Visual treatment:

```text
lime completed circuit glow
warm gold bulb glow
small safe sparkle
goal output pulse
completed path halo
```

Avoid:

```text
coin burst
gem burst
cash reward
jackpot
loot chest
leaderboard jump
firework explosion
electric shock celebration
```

Success is learning progress, not currency.

---

## 24. Gentle Retry Animation

### Purpose

Invite revision after an incomplete circuit.

### Behavior

If goal condition is not achieved:

```text
attempts_used + 1
show where power stopped
show open connector / missing wire / switch state
show soft purple retry shimmer
keep goal visible
offer Hint / Adjust Circuit / Reset / Replay
return to Build Mode
```

Suggested copy:

```text
Almost — the circuit is still open.
Try connecting the glowing node.
Power stopped here. Add a wire to complete the path.
Check the switch and test again.
```

Visual treatment:

```text
soft purple shimmer
dotted replay trace showing where power stopped
open node glow
Adjust Circuit button becomes prominent
```

Avoid:

```text
Wrong
Failed
Bad circuit
Shock
Danger
Game Over
red X
danger signs
sparks
fire
explosions
harsh red outline
```

---

## 25. Hint / Guide Animation

### Purpose

Help students troubleshoot.

### Hint types:

```text
highlight open connector
show power-flow path
highlight missing wire gap
highlight switch state
highlight goal output
suggest extra connector
suggest shorter path
simplify component set
slow power-flow animation
```

Visual treatment:

```text
warm gold highlight
dotted guide line
soft target pulse
valid connector glow
gentle component suggestion cue
```

Suggested copy:

```text
Try connecting the glowing node.
Add a wire here to complete the path.
Check the switch and test again.
The goal lights when power reaches this node.
```

Avoid:

```text
Easy Mode
Weak Mode
Bad Circuit Help
Penalty warning
public assist label
```

Hints are private support tools.

---

## 26. Pause / Resume Animation

### Pause

When paused:

```text
Shared Game Shell sets isPaused = true
pause power-flow animation
pause timers
freeze active test state
show shared pause modal
```

Visual treatment:

```text
circuit board dims slightly
power-flow animation freezes
shared pause modal appears
```

### Resume

When resumed:

```text
resume power-flow/test if it was running
preserve current test state
preserve placed components
continue animation if applicable
```

Avoid:

```text
resetting active circuit
clearing placed components
changing puzzle state unexpectedly
```

---

## 27. Reset / Replay / Adjust Circuit Animation

### Reset

```text
clear placed components
reset inventory
test_status = idle
return to Build Mode
```

Visual treatment:

```text
components fade or slide back
inventory replenishes
board clears
```

### Replay

```text
re-run last power test from current circuit arrangement
preserve placed components
preserve inventory state
```

Visual treatment:

```text
power-flow trace rewinds softly
current trail clears and restarts
Replay button triggers test again
```

### Adjust Circuit

```text
stop test
return to editable build state
keep current placed components if supported
show open connector hint if retry state triggered it
```

Visual treatment:

```text
power trails fade
edit handles reappear
placed components regain draggable outlines
```

---

## 28. Assist Setting Animation

Assist settings should never shame the student.

### Larger Nodes

```text
increase connector hit area
increase node size
increase endpoint snap range
```

### Show Power Flow

```text
make current trail more visible
show direction of power movement
```

### Highlight Open Circuit

```text
increase open-connector glow
show where power stopped
```

### Simplified Circuit

```text
reduce required branches
reduce components needed
increase connector spacing
```

### Extra Wire

```text
add one additional wire to inventory
show it as a normal support option
```

### Slower Flow

```text
slow power-flow animation
make observation easier
```

### Reduced Motion

```text
disable animated current trails or simplify them
replace repeated pulses with static highlights
disable decorative sparkles
```

### High Contrast

```text
strengthen board boundaries
increase wire/node outlines
increase powered/unpowered distinction
increase open-circuit visibility
```

### Touch-Friendly Placement

```text
increase drag targets
increase connector snapping tolerance
increase inventory spacing
```

---

## 29. Reduced Motion Rules

Reduced Motion is required.

When enabled, disable or simplify:

```text
looping current pulses
decorative particles
large bulb-light bursts
connection sparkles
repeated node rings
animated circuit complete waves
```

Replace with:

```text
static selected outline
static placement preview
static valid/invalid border
simple fade transitions
static powered path highlight
static open-circuit highlight
static completed circuit glow
```

Reduced Motion should not make the game harder.

---

## 30. High Contrast Rules

High Contrast should improve readability.

When enabled:

```text
increase circuit board boundary contrast
increase wire outlines
increase connector outlines
increase powered/unpowered distinction
increase goal/output contrast
increase selected component contrast
increase open-circuit marker contrast
avoid color-only feedback
```

State should be readable through:

```text
shape
outline
icon
position
copy
border
pattern
```

---

## 31. Performance Rules

Circuit Builder Lab animation should remain lightweight.

Prioritize:

```text
stable drag performance
clear connector snapping
responsive placement validation
simple power-flow path animation
rate-limited sparkles
safe pause/resume
clean reset/replay
responsive inventory updates
```

Avoid:

```text
large particle systems
continuous full-screen effects
expensive per-frame layout recalculation
real electrical simulation visuals
complex lighting
hacker-screen animation
danger animations
```

Recommended implementation:

```text
state-driven visual classes
CSS transitions for UI states
SVG or canvas path highlight for power flow
single animation loop for power-flow test if needed
reduced-motion branch
high-contrast branch
timer cleanup on unmount
clear test animation on route exit
```

---

## 32. Suggested Animation Config

```ts
type CircuitBuilderLabAnimationConfig = {
  reducedMotion: boolean;
  highContrast: boolean;
  largerNodes: boolean;
  showPowerFlow: boolean;
  highlightOpenCircuit: boolean;
  simplifiedCircuit: boolean;
  extraWire: boolean;
  slowerFlow: boolean;
  touchFriendlyPlacement: boolean;

  enableGhostPreview: boolean;
  enableSnapGuide: boolean;
  enableConnectorPulse: boolean;
  enablePlacementGlow: boolean;
  enableInvalidPlacementShimmer: boolean;
  enablePowerFlowTrail: boolean;
  enableNodeActivationRing: boolean;
  enableBulbGlow: boolean;
  enableConnectionSparkle: boolean;
  enableSuccessGlow: boolean;
  enableRetryShimmer: boolean;

  readyRevealMs: number;
  puzzleSetupMs: number;
  componentSelectMs: number;
  connectorSnapMs: number;
  placementAcceptedMs: number;
  placementInvalidMs: number;
  testPowerStartMs: number;
  powerFlowSegmentMs: number;
  bulbWarmupMs: number;
  successFeedbackMs: number;
  retryFeedbackMs: number;
  summaryTransitionMs: number;
};
```

Recommended default:

```ts
const circuitBuilderLabAnimationDefaults: CircuitBuilderLabAnimationConfig = {
  reducedMotion: false,
  highContrast: false,
  largerNodes: false,
  showPowerFlow: true,
  highlightOpenCircuit: true,
  simplifiedCircuit: false,
  extraWire: false,
  slowerFlow: false,
  touchFriendlyPlacement: false,

  enableGhostPreview: true,
  enableSnapGuide: true,
  enableConnectorPulse: true,
  enablePlacementGlow: true,
  enableInvalidPlacementShimmer: true,
  enablePowerFlowTrail: true,
  enableNodeActivationRing: true,
  enableBulbGlow: true,
  enableConnectionSparkle: true,
  enableSuccessGlow: true,
  enableRetryShimmer: true,

  readyRevealMs: 400,
  puzzleSetupMs: 500,
  componentSelectMs: 160,
  connectorSnapMs: 180,
  placementAcceptedMs: 220,
  placementInvalidMs: 400,
  testPowerStartMs: 450,
  powerFlowSegmentMs: 220,
  bulbWarmupMs: 550,
  successFeedbackMs: 800,
  retryFeedbackMs: 900,
  summaryTransitionMs: 700
};
```

Reduced-motion default:

```ts
const circuitBuilderLabReducedMotionConfig: CircuitBuilderLabAnimationConfig = {
  reducedMotion: true,
  highContrast: false,
  largerNodes: false,
  showPowerFlow: true,
  highlightOpenCircuit: true,
  simplifiedCircuit: false,
  extraWire: false,
  slowerFlow: false,
  touchFriendlyPlacement: false,

  enableGhostPreview: true,
  enableSnapGuide: true,
  enableConnectorPulse: false,
  enablePlacementGlow: true,
  enableInvalidPlacementShimmer: false,
  enablePowerFlowTrail: false,
  enableNodeActivationRing: false,
  enableBulbGlow: true,
  enableConnectionSparkle: false,
  enableSuccessGlow: true,
  enableRetryShimmer: false,

  readyRevealMs: 120,
  puzzleSetupMs: 160,
  componentSelectMs: 100,
  connectorSnapMs: 100,
  placementAcceptedMs: 120,
  placementInvalidMs: 150,
  testPowerStartMs: 150,
  powerFlowSegmentMs: 0,
  bulbWarmupMs: 160,
  successFeedbackMs: 180,
  retryFeedbackMs: 180,
  summaryTransitionMs: 180
};
```

---

## 33. Testing Checklist

### Ready / Setup

* [ ] Ready state appears calmly.
* [ ] Start Build works.
* [ ] Puzzle setup renders board, power node, goal/output, connectors, and inventory.
* [ ] No Keyboard Coach appears.
* [ ] No keyboard panel appears.

### Inventory / Placement

* [ ] Limited/semi-randomized inventory appears.
* [ ] Component counts are clear.
* [ ] Selecting a component highlights it.
* [ ] Dragging shows ghost preview.
* [ ] Compatible connectors highlight.
* [ ] Snap guide appears.
* [ ] Valid placement shows supportive guide.
* [ ] Invalid placement is gentle and recoverable.
* [ ] Inventory count decrements after valid placement.
* [ ] Rotate/remove controls work where applicable.
* [ ] No failure occurs during dragging.

### Connector Snapping

* [ ] Wire endpoint snaps to compatible node.
* [ ] Wire endpoint snaps to compatible component port.
* [ ] Invalid endpoints do not silently place.
* [ ] Open connectors are visually clear.
* [ ] Connector feedback is visible without sound.

### Test Power

* [ ] Test Power activates when circuit can be tested.
* [ ] Placement locks during test.
* [ ] Power source activates.
* [ ] Power flow starts from power source.
* [ ] Current trail follows connected path.
* [ ] Nodes activate in order.
* [ ] Closed switches pass power.
* [ ] Open switches stop power.
* [ ] Bulbs/outputs light when powered.
* [ ] Open circuit shows where power stopped.

### Success / Retry

* [ ] Circuit complete uses lime/gold feedback.
* [ ] Circuit complete copy is supportive.
* [ ] Open circuit uses soft purple troubleshooting feedback.
* [ ] Retry shows what needs attention.
* [ ] Retry returns to Build Mode or Adjust Circuit.
* [ ] No XP is deducted.
* [ ] No Game Over appears.
* [ ] No electric shock, scary spark, fire, or explosion visuals appear.

### Assist / Accessibility

* [ ] Larger Nodes works or is safely stubbed.
* [ ] Show Power Flow works or is safely stubbed.
* [ ] Highlight Open Circuit works or is safely stubbed.
* [ ] Simplified Circuit works or is safely stubbed.
* [ ] Extra Wire works or is safely stubbed.
* [ ] Slower Flow works or is safely stubbed.
* [ ] Reduced Motion works.
* [ ] High Contrast works.
* [ ] Touch-Friendly Placement works or is safely stubbed.
* [ ] Assist settings do not shame the student.

### Guardrails

* [ ] No Keyboard Coach.
* [ ] No keyboard panel.
* [ ] No duplicate shared UI.
* [ ] No coins/gems/cash.
* [ ] No store/shop.
* [ ] No public leaderboard/ranking.
* [ ] No chat.
* [ ] No combat UI.
* [ ] No weapons/enemies.
* [ ] No lasers as weapons.
* [ ] No electric shock danger.
* [ ] No high-voltage warning signs.
* [ ] No danger triangles.
* [ ] No scary sparks.
* [ ] No explosions.
* [ ] No fire.
* [ ] No burn marks.
* [ ] No broken hazardous wires.
* [ ] No harsh red failure UI.
* [ ] No shame-based feedback.
* [ ] No adult electrical dashboard.
* [ ] No hacker screen.
* [ ] No surveillance visual.

---

## 34. Acceptance Criteria

Circuit Builder Lab animation is acceptable when:

```text
the component inventory is clear
component selection is clear
dragging and ghost placement are clear
connector snapping is understandable
placement validation is gentle and supportive
Test Power clearly switches from build to test mode
power flow clearly shows the connected path
open circuits clearly show where power stopped
success communicates circuit completion
retry communicates troubleshooting guidance
students can adjust and try again
reduced motion is respected
high contrast improves readability
pause/reset/replay behave predictably
shared systems are not duplicated
guardrails are preserved
```

---

## 35. Final Direction

Circuit Builder Lab animation should feel like:

```text
a friendly electronics maker lab where students safely connect components, test power, observe power flow, and troubleshoot circuits with confidence.
```

It should not feel like:

```text
a high-voltage simulator, hacker terminal, combat laser puzzle, scary electricity scene, adult electrical dashboard, or punishment-based failure test.
```

Use animation to support **component placement, connector snapping, power-flow clarity, open-circuit troubleshooting, circuit-complete success, gentle retry, accessibility, and the build-connect-test-revise loop**.

```
```
