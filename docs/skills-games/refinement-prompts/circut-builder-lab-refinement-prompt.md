````markdown
# Circuit Builder Lab Refinement Prompt

**File:** `/docs/skills-games/refinement-prompts/circuit-builder-lab-refinement-prompt.md`  
**Game:** Circuit Builder Lab  
**Module:** Sage Quest Kids – Skills  
**Prompt Type:** Codex refinement prompt  
**Purpose:** Refine or complete the Circuit Builder Lab game using the existing Sage Quest Kids codebase, shared systems, and prepared implementation-support assets.

---

## Codex Prompt

You are working inside the existing Sage Quest Kids application.

Goal:

Refine or complete the **Circuit Builder Lab** Skills Module game.

Circuit Builder Lab is a K–5 educational **circuit-building, logic, sequencing, cause-and-effect, and STEM reasoning game** where students connect pathways, power inventions, repair circuits, complete logic chains, sequence components, and solve safe hands-on circuit puzzles through drag-and-drop building.

The game helps students improve:

- drag-and-drop precision
- mouse control
- trackpad control
- touch placement where supported
- sequencing
- logic organization
- pattern recognition
- STEM reasoning
- coding readiness
- visual problem solving
- cause-and-effect thinking
- troubleshooting
- persistence through revision

Circuit Builder Lab should feel like:

```text
a friendly electronics maker lab
a safe circuit-building puzzle game
a playful invention workshop
a hands-on STEM troubleshooting workspace
a bridge between mouse-control skills and future coding/logic systems
````

It should not feel like:

```text
a high-voltage simulator
a dangerous shock game
a hacker terminal
a cyberpunk control room
an adult schematic dashboard
a combat laser puzzle
a scary electricity lab
a punishment-based failure test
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

Do not use Keyboard Coach for Circuit Builder Lab.

This is a mouse/touch drag-and-drop circuit and logic game, not a typing game.

---

## Primary Route

Create, complete, or refine:

```text
/gaming/circuit-builder-lab
```

The game should be reachable from the existing Gaming Hub.

---

## Gaming Hub Integration

Add or verify the Circuit Builder Lab card in the Gaming Hub.

Game card:

```text
Title: Circuit Builder Lab
Description: Connect pathways, power inventions, and solve logic challenges through drag-and-drop building.
Skills: Drag-and-drop, sequencing, logic, coding readiness, STEM thinking
Recommended grades: K–5
```

Do not create a separate hub or route system.

---

## Primary Asset References

Use these implementation-support assets:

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

These assets are planning/reference materials. Do not force exact pixel-perfect recreation unless the current project architecture supports it.

Use written documentation as the stronger source of truth when visual assets conflict with implementation constraints.

---

## Existing Original Prompt Reference

The original build prompt established these core requirements:

```text
/docs/skills-games/initial-build-prompts/Circuit-Builder-Lab.md
```

If this exact file path does not exist, use the available original Circuit Builder Lab prompt content in the repo or current planning docs.

Preserve the original intent:

* K–5 educational drag-and-drop logic game
* `/gaming/circuit-builder-lab`
* Gaming Hub integration
* existing grade selector
* existing XP/progression system
* existing user profile
* existing Supabase helper functions
* existing accessibility settings
* existing shared game components
* drag-and-drop components
* circuit/path/logic/sequence challenges
* grade-scaled difficulty
* STEM-oriented invention workshop feel
* calm visual energy flow
* no monetization
* no coins/gems/cash
* no store/shop
* no public leaderboard
* no chat/messaging
* no combat
* no realistic electrical danger
* no hacking theme
* no destructive gameplay
* no harsh failure
* no shame-based feedback

---

## Refined Core Methodology

The current source-of-truth methodology is:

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

Circuit Builder Lab is primarily:

```text
Circuit Builder / Troubleshooting Lab
```

It also supports the original broader logic scope:

```text
logic chains
sequence ordering
coding-readiness flows
math paths
story/event order
claim-evidence-reasoning flows
vocabulary relationships
grade-based educational logic puzzles
```

The MVP should prioritize the safe circuit-building and drag-and-drop logic loop, while keeping the puzzle system flexible enough to support non-electrical logic chains.

---

## Core Gameplay Loop

Implement or refine this loop:

```text
Student enters /gaming/circuit-builder-lab
→ Shared Game Shell loads
→ user/profile/progress context loads
→ grade context is resolved
→ assist settings load
→ Circuit Builder Lab dataset loads
→ Ready state appears
→ student starts build round
→ grade-based puzzle set is selected
→ puzzle type is determined
→ circuit board or logic path level is built
→ limited or semi-randomized component inventory is generated
→ student drags and places components into target slots / connector nodes
→ placement and connector rules validate each object
→ correct placements snap and glow softly
→ student presses Test Power when applicable
→ power-flow / logic-flow visualization runs
→ goal condition is evaluated
→ success branch or gentle retry branch occurs
→ next puzzle loads or round completes
→ shared round summary appears
→ Supabase Progress Layer saves result fail-soft
```

---

## Game Modes / Puzzle Types

Create a flexible challenge system.

The original build prompt supports both circuit-style puzzles and broader logic/sequencing activities. Use a reusable model that can support both.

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
  | "build_shortest_path"
  | "connect_colors"
  | "connect_shapes"
  | "sequence_numbers"
  | "sequence_story"
  | "build_sentence"
  | "build_logic_chain"
  | "build_math_path"
  | "connect_fraction_relationship"
  | "connect_vocabulary_flow"
  | "connect_claim_evidence_reasoning"
  | "connect_coding_sequence";
```

Recommended MVP-first puzzle types:

```text
complete_path
light_bulb
close_switch
fix_open_circuit
sequence_numbers
build_logic_chain
build_math_path
connect_coding_sequence
```

---

## Build / Test Mode System

Circuit Builder Lab should clearly separate building from testing.

### Build Mode

```text
power test is off
components can be placed safely
student may drag and snap components
student may rotate/remove/adjust pieces where supported
component inventory is active
no shock, danger, or failure occurs while placing
```

### Test Power Mode

```text
placement locks during test
power-flow or logic-flow animation begins
game traces path from power source or start node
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

## Component Inventory

Use limited, grade-scaled, randomized, or semi-randomized inventory where appropriate.

Students should not always freely choose unlimited components.

Examples:

```text
2 straight wires
1 corner wire
2 connector nodes
1 switch
1 bulb
1 power source
```

For broader logic activities:

```text
3 number tiles
2 operator tiles
1 equals tile
3 story-event tiles
3 claim/evidence/reasoning tiles
4 command sequence tiles
```

This encourages:

```text
experimentation
logic organization
planning
replayability
reduced clutter
reduced optimization paralysis
coding-readiness thinking
```

The tool inventory should support:

```text
available components
remaining component counts
selected component state
used component dim state
drag-and-drop placement
click-to-select and click-to-place alternative
reset/replay behavior
```

---

## Component Types

Circuit-style components may include:

```text
straight wire
corner wire
curved wire
T-junction wire
cross-junction wire
connector node
battery / power source
power cell
bulb / output
goal node
toggle switch
button switch
lever switch
pressure pad switch
sequence switch
splitter
combiner
simple logic gate container
color matcher component
```

Broader logic/coding-readiness components may include:

```text
path pieces
commands
symbols
logic blocks
sequence tiles
directional arrows
educational labels rendered dynamically
STEM objects
number tiles
math operator tiles
word tiles
sentence tiles
claim/evidence/reasoning tiles
vocabulary relationship tiles
coding sequence blocks
```

Avoid baking readable labels into static image assets when the text should be rendered dynamically.

---

## Puzzle Data Structure

Use a reusable puzzle architecture.

Recommended shape:

```ts
type CircuitBuilderLabPuzzle = {
  id: string;
  grade_level: number;
  task_type: CircuitBuilderLabPuzzleType;
  instruction: string;

  layout_type:
    | "circuit_board"
    | "logic_chain"
    | "sequence_path"
    | "matching_path"
    | "coding_flow";

  draggable_components: CircuitBuilderLabComponent[];
  target_slots?: CircuitBuilderLabTargetSlot[];
  connector_nodes?: CircuitBuilderLabConnectorNode[];
  correct_connections?: Record<string, string>;
  optional_sequence?: string[];

  goal_conditions: CircuitBuilderLabGoalConditions;
  environment_settings?: CircuitBuilderLabEnvironmentSettings;
  placement_rules?: CircuitBuilderLabPlacementRules;

  xp_value: number;
  difficulty: "easy" | "medium" | "hard";
};

type CircuitBuilderLabComponent = {
  id: string;
  type:
    | "wire_straight"
    | "wire_corner"
    | "wire_curve"
    | "wire_t_junction"
    | "connector_node"
    | "power_source"
    | "bulb_output"
    | "goal_node"
    | "switch"
    | "button"
    | "logic_gate"
    | "splitter"
    | "combiner"
    | "sequence_tile"
    | "number_tile"
    | "operator_tile"
    | "word_tile"
    | "sentence_tile"
    | "claim_tile"
    | "evidence_tile"
    | "reasoning_tile"
    | "coding_command_tile";
  label?: string;
  count?: number;
  compatible_ports?: string[];
  correct_slot_id?: string;
  correct_order_index?: number;
  is_required?: boolean;
};

type CircuitBuilderLabTargetSlot = {
  id: string;
  position?: { x: number; y: number };
  accepts_component_types: string[];
  correct_component_id?: string;
  order_index?: number;
};

type CircuitBuilderLabConnectorNode = {
  id: string;
  position: { x: number; y: number };
  compatible_component_types: string[];
  is_start_node?: boolean;
  is_goal_node?: boolean;
};

type CircuitBuilderLabGoalConditions = {
  power_reaches_goal?: boolean;
  bulb_lit?: boolean;
  all_bulbs_lit?: boolean;
  switch_closed?: boolean;
  sequence_completed?: boolean;
  color_output_matched?: boolean;
  no_open_endpoints?: boolean;
  shortest_path_used?: boolean;
  logic_gate_condition_met?: boolean;
  correct_order_completed?: boolean;
  correct_matches_completed?: boolean;
};

type CircuitBuilderLabEnvironmentSettings = {
  allow_test_power?: boolean;
  allow_replay?: boolean;
  allow_stop_test?: boolean;
  allow_pause?: boolean;
  timer_enabled?: boolean;
};

type CircuitBuilderLabPlacementRules = {
  require_connector_snap?: boolean;
  allow_free_slot_drop?: boolean;
  prevent_blocking_start_node?: boolean;
  prevent_blocking_goal_node?: boolean;
  allow_click_to_place?: boolean;
  snap_tolerance_px?: number;
};
```

Example Grade 2 circuit puzzle:

```ts
const gradeTwoCircuitPuzzle: CircuitBuilderLabPuzzle = {
  id: "grade-2-light-bulb-switch",
  grade_level: 2,
  task_type: "light_bulb",
  layout_type: "circuit_board",
  instruction: "Use the switch to complete the circuit and light the goal.",
  draggable_components: [
    { id: "wire-1", type: "wire_straight", count: 2 },
    { id: "wire-2", type: "wire_corner", count: 1 },
    { id: "switch-1", type: "switch", count: 1 },
    { id: "bulb-1", type: "bulb_output", count: 1 },
    { id: "power-1", type: "power_source", count: 1 }
  ],
  connector_nodes: [
    {
      id: "start-node",
      position: { x: 120, y: 240 },
      compatible_component_types: ["wire_straight", "wire_corner", "power_source"],
      is_start_node: true
    },
    {
      id: "goal-node",
      position: { x: 620, y: 240 },
      compatible_component_types: ["wire_straight", "wire_corner", "bulb_output"],
      is_goal_node: true
    }
  ],
  goal_conditions: {
    power_reaches_goal: true,
    bulb_lit: true
  },
  environment_settings: {
    allow_test_power: true,
    allow_replay: true,
    allow_stop_test: true
  },
  placement_rules: {
    require_connector_snap: true,
    prevent_blocking_start_node: true,
    prevent_blocking_goal_node: true,
    allow_click_to_place: true,
    snap_tolerance_px: 36
  },
  xp_value: 20,
  difficulty: "easy"
};
```

Example Grade 5 logic-flow puzzle:

```ts
const gradeFiveLogicPuzzle: CircuitBuilderLabPuzzle = {
  id: "grade-5-claim-evidence-reasoning",
  grade_level: 5,
  task_type: "connect_claim_evidence_reasoning",
  layout_type: "logic_chain",
  instruction: "Build the argument flow in the correct order.",
  draggable_components: [
    { id: "claim", type: "claim_tile", label: "Claim", correct_order_index: 1 },
    { id: "evidence", type: "evidence_tile", label: "Evidence", correct_order_index: 2 },
    { id: "reasoning", type: "reasoning_tile", label: "Reasoning", correct_order_index: 3 }
  ],
  target_slots: [
    { id: "slot-1", accepts_component_types: ["claim_tile"], order_index: 1 },
    { id: "slot-2", accepts_component_types: ["evidence_tile"], order_index: 2 },
    { id: "slot-3", accepts_component_types: ["reasoning_tile"], order_index: 3 }
  ],
  goal_conditions: {
    correct_order_completed: true
  },
  environment_settings: {
    allow_test_power: true,
    allow_replay: true
  },
  placement_rules: {
    allow_free_slot_drop: true,
    allow_click_to_place: true,
    snap_tolerance_px: 48
  },
  xp_value: 35,
  difficulty: "medium"
};
```

---

## Placement + Connector Validation

When a student releases a component, validate placement before accepting it.

Required checks:

```text
component must stay inside board or workspace area
component cannot overlap locked board objects
component cannot exceed available inventory count
component cannot block required start power node
component cannot block required goal/output node
component cannot be outside level bounds
wire endpoints should connect to a node or compatible component port when connector snapping is required
component should fit allowed grid/connector/target-slot position
component should match the accepted component type for a target slot
```

If valid:

```text
place component
snap to connector, grid, or target slot
decrement inventory count where applicable
mark component as placed
allow rotate/remove/adjust where supported
continue Build Mode
```

If invalid:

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
Try the next slot in the sequence.
This piece connects after the equation.
Try placing the evidence after the claim.
```

Avoid:

```text
Invalid
Wrong
Failed
Bad circuit
Bad builder
Shock
Danger
Game Over
```

---

## Circuit / Logic Validation

When the student selects **Test Power**, or when a sequence puzzle is ready for validation, evaluate the puzzle goal.

Circuit-style checks:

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

Logic/sequencing checks:

```text
components are in correct target slots
components are in correct order
required matches are completed
logic chain is complete
math path is in correct order
claim/evidence/reasoning order is correct
coding sequence is valid
```

Possible states:

```text
complete circuit
open circuit
missing component
wrong switch state
unpowered output
partial path
sequence incomplete
logic condition unmet
incorrect order
correct chain completed
```

Success:

```text
show lime completed circuit glow
show warm gold bulb/output glow
show completed logic path
show success copy
award XP
update streak and stats
offer Next Puzzle / Replay / Adjust Circuit
```

Gentle retry:

```text
highlight where power stopped or where sequence needs attention
show open connector / missing wire / switch state / incorrect order hint
show soft purple retry shimmer
keep goal visible
offer Hint / Adjust Circuit / Reset / Replay
return to Build Mode
```

---

## Grade-Based Difficulty

Use grade context to select educational complexity.

### Kindergarten

Use:

```text
large nodes
large wires
simple color and shape matching
one battery
one bulb
few components
very clear connector snapping
simple left-to-right sequencing
no timer pressure
very large drag targets
```

Examples:

```text
Connect red wire to red socket.
Match shape paths.
Put numbers 1–3 in order.
Place one wire between two glowing nodes.
```

### 1st Grade

Use:

```text
simple sequences
directional paths
beginner patterns
color/symbol matching
one switch
large readable targets
```

Examples:

```text
Connect arrows left → right.
Build a simple number sequence.
Match beginning sound symbols.
Turn on the switch to light the bulb.
```

### 2nd Grade

Use:

```text
multi-step paths
simple logic chains
math order
sentence ordering
beginner drag logic
open-circuit troubleshooting
limited component inventory
```

Examples:

```text
Build the addition path.
Put story events in order.
Connect noun → verb → sentence.
Find the open node and add the wire.
```

### 3rd Grade

Use:

```text
branching logic
multiplication chains
grammar flow
simple coding-readiness systems
switches and simple branches
cause-and-effect chains
```

Examples:

```text
Complete multiplication circuit.
Build cause → effect chain.
Connect command sequence.
Use the switch to complete the circuit.
```

### 4th Grade

Use:

```text
more complex pathways
fractions/decimals
sentence structure logic
STEM diagrams
multi-step logic puzzles
multi-output paths
efficiency challenges
```

Examples:

```text
Build equivalent fraction chain.
Connect subject → evidence → conclusion.
Complete energy flow diagram.
Power both outputs with limited wires.
```

### 5th Grade

Use:

```text
advanced sequencing
paragraph logic
coding-style flow structures
variables and logic pathways
multi-stage systems
sequence switches
simple logic gates
troubleshooting multiple breaks
shortest-path goals
```

Examples:

```text
Build claim → evidence → reasoning chain.
Complete variable logic path.
Connect order-of-operations sequence.
Use the correct switch sequence.
Complete the circuit with the fewest pieces.
```

The visual style should remain polished and should not feel babyish for older students.

---

## Screen Layout

Use the existing Shared Game Shell pattern where possible.

### Top Bar

Should come from Shared Game Shell if available.

Include or support:

```text
Back to Gaming
Circuit Builder Lab
Grade level
XP earned this round
Completion percentage or puzzle progress
Current streak
Sound toggle
Assist
Pause
```

Do not create duplicate top bars.

### Main Circuit / Logic Workspace

Circuit Builder Lab owns this area.

Include dynamic layouts for:

```text
circuit board workspace
start power node
goal node / bulb / output
connector points
target slots
component paths
logic chain path
sequence target slots
wire segments
switches
bulbs
power-flow or logic-flow visualization
open-circuit troubleshooting
completed path glow
```

### Component Inventory Area

Include:

```text
available components
remaining component counts
selected component state
used component dim state
drag-and-drop controls
click-to-select and click-to-place alternative
rotate component where supported
remove component
reset puzzle
test power
stop test
replay test
adjust circuit
```

### Instruction Panel

Include:

```text
current challenge instructions
optional hints
supportive guidance
grade-appropriate instructions
```

Examples:

```text
Connect the power cell to the bulb.
Use the switch to complete the circuit and light the goal.
Connect the energy path in the correct order.
Build the logic chain to activate the robot.
Build the argument flow in the correct order.
```

### End-of-Round Summary

Use XP / Round Summary System if available.

Include:

```text
XP earned
Accuracy
Correct placements
Completion percentage
Circuits completed
Logic chains completed
Power paths built
Open circuits fixed
Switches used
Bulbs lit
Attempts used
Hints used
Best circuit streak
Level progress
Play Again
Return to Gaming
Progress saved.
Progress will sync when available.
```

---

## Feedback Design

Correct placement:

```text
component snaps into place
circuit glows softly
energy path updates
XP may be awarded if appropriate
progress moves forward
```

Incorrect placement:

```text
component gently returns or remains selected
subtle feedback appears
student can retry immediately
optional hint after repeated attempts
no buzzer
no XP loss
no shame language
```

Test success:

```text
power flows through completed circuit
bulb/output lights
machine/diagram/path activates
circuit-complete copy appears
XP/streak updates
```

Test retry:

```text
power stops at open connector
missing path or incorrect sequence is highlighted
student receives supportive troubleshooting copy
student can adjust and test again
```

Suggested copy:

```text
Circuit complete!
Your power path worked!
You lit the goal!
Great troubleshooting!
Almost — the circuit is still open.
Try connecting the glowing node.
Power stopped here. Add a wire to complete the path.
Check the switch and test again.
Try another idea.
```

Avoid:

```text
Wrong
Failed
Bad circuit
Bad builder
Shock
Danger
Game Over
You lost
```

---

## Hint Behavior

Hint behavior should remain supportive and private.

Suggested progression:

```text
first incorrect attempt: subtle glow
second incorrect attempt: optional target highlight
third incorrect attempt: optional simplified guidance
```

Hint types:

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
highlight correct sequence slot
highlight next logic-chain step
```

Example hint copy:

```text
Try connecting the glowing node.
Add a wire here to complete the path.
Check the switch and test again.
This piece connects after the equation.
Try placing the evidence after the claim.
```

Do not label assists as:

```text
Easy Mode
Weak Mode
Bad Circuit Help
Penalty Help
Remedial Mode
```

---

## XP and Progression

Use competency XP, not currency.

Award XP for:

```text
correct placements
completing logic chains
completing circuits
completing rounds
high accuracy
low hint usage
new personal best
mastered logic patterns
improvement over previous score
successful troubleshooting
clean connector placement
```

Do not deduct XP.

Example XP:

```text
correct placement: 3 XP
completed chain: 10 XP
completed circuit: 15 XP
completed puzzle: 15 XP
high accuracy: 15 XP bonus
no-hint completion: 10 XP bonus
new personal best: 20 XP bonus
troubleshooting fix: 5 XP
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
treasure reward economy
jackpot
```

XP is educational progress, not money or currency.

---

## Game-Specific Stats

Track stats for shared summary and Supabase.

Recommended stats:

```ts
type CircuitBuilderLabRoundStats = {
  circuits_completed: number;
  logic_chains_completed: number;
  power_paths_built: number;
  open_circuits_fixed: number;
  switches_used: number;
  bulbs_lit: number;
  components_placed: number;
  correct_placements: number;
  total_placements: number;
  attempts_used: number;
  hints_used: number;
  best_circuit_streak: number;
  drag_accuracy?: number;
  sequence_accuracy?: number;
  troubleshooting_accuracy?: number;
  puzzle_completion_rate?: number;
  average_completion_time?: number;
  assist_mode_used?: boolean;
  mastered_task_types?: string[];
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

## Supabase Integration

Use existing logged-in user profile and existing helper functions where possible.

Existing or expected helpers may include:

```text
getUserGameProgress(userId, "circuit_builder_lab")
saveUserGameProgress(userId, "circuit_builder_lab", progressData)
awardXP(userId, "circuit_builder_lab", amount, reason)
calculateLevelFromXP(xp)
```

Save after each completed round:

```text
user_id
game_key: circuit_builder_lab
grade_level
xp
level
best_score
total_sessions
total_correct
total_attempts
accuracy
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
high contrast mode
reduced motion support
sound toggle
mute option
trackpad-friendly controls
touch-friendly if practical
avoid tiny drop zones
avoid time pressure for K–2
click-to-select and click-to-place alternative
clear focus states
keyboard navigable menus where applicable
non-color-only feedback
```

Assist options:

```text
larger nodes
larger drop zones
show power flow
highlight open circuit
simplified circuit
extra wire
highlighted valid slots
slower flow
slower animation mode
reduced motion
high contrast
sound
visual support
touch-friendly placement
practice without timer
fewer distractors
```

Assist setting effects:

```text
Larger Nodes / Larger Drop Zones → increase connector/drop target hit areas
Show Power Flow → make current trail or logic flow more visible
Highlight Open Circuit → strengthen power-stopped and open-node highlight
Simplified Circuit → reduce obstacles, branches, or distractors
Extra Wire → add one helper component when appropriate
Slower Flow → slow power-flow or logic-flow animation
Reduced Motion → reduce trails, sparkles, pulses, and decorative motion
High Contrast → strengthen outlines, board boundaries, target slots, powered/unpowered distinction
Touch-Friendly Placement → increase drag handles, spacing, and snap tolerance
Practice Without Timer → remove time pressure where present
Visual Support → strengthen selected/success/retry/hint states
```

Do not shame students for using assist options.

---

## Animation Requirements

Use the Circuit Builder Lab animation notes.

Core expectations:

```text
component inventory is clear
component selection is clear
dragging and ghost placement are clear
connector snapping is understandable
placement validation is gentle and supportive
Test Power clearly switches from build to test mode
power flow clearly shows the connected path
open circuits clearly show where power stopped
logic/sequencing paths clearly show order and completion
success communicates circuit or logic completion
retry communicates troubleshooting guidance
students can adjust and try again
reduced motion is respected
high contrast improves readability
pause/reset/replay behave predictably
shared systems are not duplicated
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
hacker animations
adult electrical dashboard animation
```

---

## Sound Design

Use placeholder sound hooks only if actual audio assets are unavailable.

Allowed sounds:

```text
soft component clicks
friendly wire snaps
gentle connector chimes
safe power-flow hums
warm bulb glow tones
soft switch clicks
supportive open-circuit shimmers
calm circuit-complete chimes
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
cash register sounds
coin sounds
gem sounds
casino sounds
jackpot sounds
slot-machine sounds
loot chest sounds
combat sounds
weapon sounds
laser weapon sounds
missile sounds
hacker glitch sounds
failure buzzer
shame sounds
```

Audio should feel:

```text
calm
inventive
futuristic
supportive
safe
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

## Achievements

Use existing achievement helper if available.

Suggested achievements:

```text
first_circuit_completed
logic_builder
energy_flow_master
sequence_engineer
workshop_architect
circuit_master_level_1
troubleshooting_star
connector_champion
no_hint_builder
power_path_pro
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

Do not build a complex physics engine.

Do not build a real electrical simulation.

Keep code modular and easy to extend.

Recommended architecture:

```text
CircuitBuilderLabGame
CircuitWorkspace
ComponentInventory
DraggableComponent
CircuitComponent
WireSegment
ConnectorNode
PowerSource
SwitchComponent
BulbOutput
TargetSlot
LogicFlowVisualizer
PowerFlowEngine
PlacementValidator
ConnectorSnapSystem
CircuitGoalEvaluator
InstructionPanel
HintSystem
AssistControls
RoundSummaryAdapter
useCircuitBuilderEngine
useCircuitInventory
useCircuitPlacementRules
usePowerFlowTrace
useCircuitStats
```

Only create these components if they fit the existing repo structure.

If existing shared components already cover some responsibilities, reuse them.

---

## MVP Scope

MVP should include:

```text
/gaming/circuit-builder-lab route
Gaming Hub card
grade-based puzzle dataset
reusable puzzle architecture
safe circuit / logic workspace
limited or semi-randomized component inventory
drag-and-drop component placement
click-to-select and click-to-place alternative
placement validation
connector snapping where needed
Build Mode
Test Power Mode
Adjust Circuit Mode
Test Power / Stop Test / Reset / Replay / Adjust Circuit controls
power-flow or logic-flow visualization
goal condition system
at least 4 puzzle types
gentle retry flow
circuit/logic success feedback
XP awarding
round summary
Supabase save attempt
fail-soft save copy
assist settings consumption
reduced motion support
high contrast support
sound hooks or safe stubs
```

Recommended first puzzle types:

```text
complete_path
light_bulb
close_switch
fix_open_circuit
sequence_numbers
build_logic_chain
```

Do not overbuild:

```text
real electrical simulation
complex circuit physics
voltage/current formulas
advanced electronics dashboards
hacker terminal
combat mechanics
monetization systems
leaderboards
chat systems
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
monetization
coins
gems
cash
cash sounds
wallet
store/shop
loot chest
treasure reward economy
public leaderboard
ranking
chat
messaging
ads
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
realistic electrical danger
harsh red failure UI
Game Over failure screen
XP deduction for retries
shame-based feedback
adult electrical dashboard
full schematic control panel
readable equations required for play
readable voltage values
hacker screens
surveillance visuals
raw backend errors shown to students
```

---

## Testing Checklist

After implementation, run the project’s existing lint/type/build/test commands if available.

Verify:

### Route / Hub

* [ ] `/gaming/circuit-builder-lab` loads.
* [ ] Circuit Builder Lab card appears on Gaming Hub.
* [ ] Back to Gaming works.
* [ ] Shared Game Shell is used where available.
* [ ] No duplicate shared UI appears.

### Grade Difficulty

* [ ] Grade selector changes logic difficulty/content.
* [ ] Kindergarten uses simple matching/sequencing and large targets.
* [ ] 1st grade uses simple sequences, directional paths, and beginner patterns.
* [ ] 2nd grade uses multi-step paths, simple logic chains, and open-circuit troubleshooting.
* [ ] 3rd grade uses branching logic, multiplication chains, grammar flow, or coding-readiness systems.
* [ ] 4th/5th grade uses advanced logic, flow structures, STEM diagrams, sequence switches, or simple logic gates.
* [ ] Older-grade UI feels polished and not babyish.
* [ ] Younger-grade UI remains friendly and accessible.

### Inventory / Placement

* [ ] Limited or semi-randomized component inventory appears.
* [ ] Component counts are clear.
* [ ] Drag-and-drop placement works smoothly.
* [ ] Click-to-select and click-to-place alternative works.
* [ ] Trackpad users can reasonably play.
* [ ] Touch input works if implemented.
* [ ] Valid drop zones highlight.
* [ ] Connector snapping works where required.
* [ ] Incorrect placements gently return or remain selected.
* [ ] No failure occurs while dragging.
* [ ] No pixel-perfect placement is required.

### Circuit / Logic Flow

* [ ] Test Power activates when puzzle can be tested.
* [ ] Power-flow visualization works for circuit puzzles.
* [ ] Logic-flow visualization works for sequence/logic puzzles.
* [ ] Correct placements activate pathways or systems.
* [ ] Completed circuits light bulbs or activate goals.
* [ ] Open circuits highlight where power stopped.
* [ ] Incorrect sequences provide supportive retry feedback.
* [ ] Reset current puzzle works.
* [ ] Replay test works where supported.
* [ ] Adjust Circuit returns to editable Build Mode.

### XP / Summary / Save

* [ ] Correct placements can award XP.
* [ ] Completed chains award XP.
* [ ] Completed puzzles award XP.
* [ ] Accuracy is tracked.
* [ ] Correct placements are tracked.
* [ ] Completion percentage is tracked.
* [ ] Logic chains completed are tracked.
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
* [ ] Larger Nodes / Larger Drop Zones works or is safely stubbed.
* [ ] Show Power Flow works or is safely stubbed.
* [ ] Highlight Open Circuit works or is safely stubbed.
* [ ] Simplified Circuit works or is safely stubbed.
* [ ] Extra Wire works or is safely stubbed.
* [ ] Slower Flow works or is safely stubbed.
* [ ] Touch-Friendly Placement works or is safely stubbed.
* [ ] Avoids time pressure for K–2.
* [ ] Visual feedback does not rely only on sound.
* [ ] Assist options do not shame the student.

### Sound

* [ ] Sounds are optional.
* [ ] Sound toggle mutes Circuit Builder Lab sounds.
* [ ] No coin sounds.
* [ ] No cash register sounds.
* [ ] No casino sounds.
* [ ] No slot-machine sounds.
* [ ] No loud buzzer.
* [ ] No failure/shame sounds.
* [ ] No electric shock sounds.
* [ ] No high-voltage buzz.
* [ ] No fire/explosion sounds.
* [ ] No combat/weapon/laser weapon sounds.
* [ ] No hacker glitch sounds.
* [ ] Visual feedback still works with sound off.

### Guardrails

* [ ] No monetization language.
* [ ] No coins/gems/cash.
* [ ] No store/shop.
* [ ] No loot chest.
* [ ] No public leaderboard/ranking.
* [ ] No chat/messaging.
* [ ] No combat UI.
* [ ] No weapons/enemies.
* [ ] No lasers as weapons.
* [ ] No electric shock danger.
* [ ] No high-voltage warning signs.
* [ ] No danger triangles.
* [ ] No scary sparks.
* [ ] No fire/explosions.
* [ ] No burn marks.
* [ ] No broken hazardous wires.
* [ ] No hacker screens.
* [ ] No surveillance visuals.
* [ ] No adult electrical dashboard.
* [ ] No full schematic control panel.
* [ ] No harsh red failure UI.
* [ ] No Game Over failure screen.
* [ ] No shame-based feedback.
* [ ] No XP deduction for retries.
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

Deliver a working or refined Circuit Builder Lab MVP that:

```text
loads at /gaming/circuit-builder-lab
appears in the Gaming Hub
uses the shared game architecture
uses shared assist controls
uses shared XP / Round Summary
uses Supabase save helpers if available
supports grade-adjusted drag-and-drop circuit, logic, and sequencing activities
supports limited or semi-randomized component inventory
supports drag-and-drop and click-to-place interactions
supports placement validation
supports connector snapping where needed
supports Test Power / Stop Test / Reset / Replay / Adjust Circuit flow
supports power-flow or logic-flow visualization
supports open-circuit troubleshooting
supports gentle retry
supports circuit/logic success feedback
tracks circuits completed, logic chains completed, correct placements, attempts, accuracy, completion percentage, and mastered task types
awards XP as educational progress
supports reduced motion, high contrast, larger drop zones, highlighted valid slots, slower animation, and sound toggle where practical
saves progress fail-soft
avoids monetization/social/combat/casino/high-voltage/hacker/scary-electricity/harsh-failure patterns
```

Prioritize:

```text
experimentation
educational intuition
logic organization
safe STEM discovery
readable power-flow / logic-flow feedback
accessible drag-and-drop
maintainability
reusable architecture
```

Over:

```text
real electrical simulation
advanced engineering realism
complex schematic software
visual chaos
punishment mechanics
public scoring
unnecessary new systems
```

```
```
