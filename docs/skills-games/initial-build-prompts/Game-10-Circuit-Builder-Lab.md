You are working inside an existing K–5 educational web application.

Goal:
Build a new Gaming module mini-game: “Circuit Builder Lab.”

This game helps K–5 students improve:
- drag-and-drop precision
- mouse control
- sequencing
- logic organization
- pattern recognition
- STEM reasoning
- coding readiness
- visual problem solving

Important:
Use the existing Gaming Hub, grade selector, XP/progression system, user profile, Supabase helper functions, accessibility settings, and shared game components where available.

Do not create:
- a new authentication system
- a new profile system
- monetization
- coins
- gems
- cash sounds
- store/shop systems
- public leaderboards
- chat/messaging

Game route:
Create or complete the page:
 /gaming/circuit-builder-lab

Gaming Hub integration:
Add Circuit Builder Lab as an additional game card in the Gaming Hub.

Game card:
Title: Circuit Builder Lab
Description: Connect pathways, power inventions, and solve logic challenges through drag-and-drop building.
Skills: Drag-and-drop, sequencing, logic, coding readiness, STEM thinking
Recommended grades: K–5

Core game concept:
Students repair and build circuits, pathways, machines, and logic chains by dragging components into the correct order or position.

The game acts as:
# a bridge between mouse skills and future coding/logic systems.

Students should feel like:
- inventors
- engineers
- problem solvers
- builders

The game should feel:
- STEM-oriented
- rewarding
- exploratory
- logical
- calm

NOT:
- stressful
- overly technical
- visually chaotic
- competitive

Core gameplay loop:
1. Student selects grade level or uses Gaming Hub selected grade.
2. A machine, robot, circuit, or logic path appears incomplete.
3. Student drags components into correct positions.
4. Correct placements activate pathways and systems.
5. XP is awarded for logic completion and precision.
6. Progress saves to Supabase after the round.

Look and feel:
- Friendly STEM lab / invention workshop / energy station
- Clean futuristic panels
- Soft glowing circuits
- Friendly robots or helper drones
- Modern, polished, colorful
- Fun for K–5 without feeling babyish
- Rounded UI panels
- Calm animated energy flow
- Avoid clutter
- Avoid overstimulation
- No combat
- No coins, gems, stores, purchases, or cash visuals
- No cash register or coin sounds

Suggested visual progression:
- wires glow
- pathways light up
- robots activate
- machines power on
- bridges extend
- invention diagrams complete
- energy flows through completed circuits

Do NOT use:
- realistic electrical danger
- hacking themes
- weapon systems
- destructive gameplay
- currency systems

Screen layout:
1. Top bar:
   - Back to Gaming button
   - Game title
   - Grade level
   - XP earned this round
   - Completion percentage
   - Current streak
   - Sound toggle
   - Pause button

2. Main circuit workspace:
   - Circuit/machine layout
   - Empty connection slots
   - Draggable components
   - Visual energy flow/progress

3. Instruction panel:
   - Current challenge instructions
   - Example: “Connect the energy path in the correct order.”
   - Example: “Build the logic chain to activate the robot.”

4. Tool/help area:
   - Hint button
   - Restart current puzzle
   - Assist mode controls
   - Optional simplified mode

5. End-of-round summary:
   - XP earned
   - Accuracy
   - Correct placements
   - Completion percentage
   - Logic chains completed
   - Level progress
   - Play again
   - Return to Gaming

Core mechanics:
- Students drag components into correct locations.
- Components may include:
  - wires
  - paths
  - commands
  - symbols
  - logic blocks
  - sequence tiles
  - directional arrows
  - educational labels
  - STEM objects

Correct placement:
- locks into place
- glows softly
- activates energy flow
- progresses the puzzle

Incorrect placement:
- gently returns
- gives subtle feedback
- allows retry
- does not harshly punish

The game should prioritize:
- logical thinking
- sequencing
- visual organization
- smooth drag-and-drop interaction

Grade-based difficulty:

Kindergarten:
- simple matching
- connect colors/shapes
- basic left-to-right sequencing
- very large drag targets
- no timer by default

Examples:
Connect red wire to red socket
Match shape paths
Put numbers 1–3 in order

1st Grade:
- simple sequences
- directional paths
- beginner patterns
- color/symbol matching

Examples:
Connect arrows left → right
Build simple number sequence
Match beginning sound symbols

2nd Grade:
- multi-step paths
- simple logic chains
- math order
- sentence ordering
- beginner drag logic

Examples:
Build the addition path
Put story events in order
Connect noun → verb → sentence

3rd Grade:
- branching logic
- multiplication chains
- grammar flow
- simple coding-readiness systems

Examples:
Complete multiplication circuit
Build cause → effect chain
Connect command sequence

4th Grade:
- more complex pathways
- fractions/decimals
- sentence structure logic
- STEM diagrams
- multi-step logic puzzles

Examples:
Build equivalent fraction chain
Connect subject → evidence → conclusion
Complete energy flow diagram

5th Grade:
- advanced sequencing
- paragraph logic
- coding-style flow structures
- variables and logic pathways
- multi-stage systems

Examples:
Build claim → evidence → reasoning chain
Complete variable logic path
Connect order-of-operations sequence

Game modes:
Create a flexible logic/circuit challenge system.

Suggested task types:
- connect_colors
- connect_shapes
- sequence_numbers
- sequence_story
- build_sentence
- build_logic_chain
- build_math_path
- connect_fraction_relationship
- connect_vocabulary_flow
- connect_claim_evidence_reasoning
- connect_coding_sequence

Each task object should include:
- grade_level
- task_type
- instruction
- draggable_components
- target_slots
- correct_connections
- optional_sequence
- xp_value
- difficulty

Example task:
{
  grade_level: 2,
  task_type: "build_math_path",
  instruction: "Connect the addition circuit in the correct order.",
  draggable_components: [
    "4 + 2",
    "=",
    "6"
  ],
  target_slots: 3,
  correct_connections: {
    slot1: "4 + 2",
    slot2: "=",
    slot3: "6"
  },
  xp_value: 20,
  difficulty: "easy"
}

Example older-grade task:
{
  grade_level: 5,
  task_type: "connect_claim_evidence_reasoning",
  instruction: "Build the argument flow in the correct order.",
  draggable_components: [
    "Claim",
    "Reasoning",
    "Evidence"
  ],
  target_slots: 3,
  correct_connections: {
    slot1: "Claim",
    slot2: "Evidence",
    slot3: "Reasoning"
  },
  xp_value: 35,
  difficulty: "medium"
}

Drag-and-drop system:
Use accessible drag-and-drop patterns.

Requirements:
- smooth dragging
- touch support if practical
- large drop zones for younger grades
- highlighted valid drop zones
- click-to-select and click-to-place alternative
- forgiving snapping behavior

Younger grades:
- larger targets
- fewer components
- simpler layouts

Older grades:
- more components
- branching paths
- more distractors
- more complex logic relationships

Important:
Do NOT require pixel-perfect placement.

Visual logic flow:
Completed systems should visually activate:
- glowing wires
- flowing energy
- activated pathways
- powered machines
- completed diagrams

Keep animations:
- calm
- readable
- smooth

Avoid:
- rapid flashing
- chaotic effects

Round structure:
- Default round: 5–8 puzzles or 60–90 seconds
- Kindergarten should use untimed puzzle rounds
- Older grades may optionally use timed challenge mode
- Include Start, Pause, Resume, End Round

Feedback:
Correct:
- component snaps into place
- circuit glows
- energy flows
- machine activates
- soft chime
- XP awarded

Incorrect:
- gentle “Try again”
- subtle return animation
- optional hint after repeated attempts
- no buzzer
- no XP loss
- no shame language

Hint behavior:
- first incorrect attempt: subtle glow
- second incorrect attempt: optional target highlight
- third incorrect attempt: optional simplified guidance

Examples:
“This piece connects after the equation.”
“Try placing the evidence after the claim.”

XP and progression:
Use competency XP, not currency.

Award XP for:
- correct placements
- completing logic chains
- completing rounds
- high accuracy
- low hint usage
- new personal best
- mastered logic patterns
- improvement over previous score

Do not deduct XP.

Example XP:
- correct placement: 3 XP
- completed chain: 10 XP
- completed puzzle: 15 XP
- high accuracy: 15 XP bonus
- no-hint completion: 10 XP bonus
- new personal best: 20 XP bonus

Supabase integration:
Use existing logged-in user profile.
Use existing helper functions where possible:
- getUserGameProgress(userId, "circuit_builder_lab")
- saveUserGameProgress(userId, "circuit_builder_lab", progressData)
- awardXP(userId, "circuit_builder_lab", amount, reason)
- calculateLevelFromXP(xp)

Save after each completed round:
- user_id
- game_key: circuit_builder_lab
- grade_level
- xp
- level
- best_score
- total_sessions
- total_correct
- total_attempts
- accuracy
- current_difficulty
- best_streak
- mastered_task_types
- game_specific_stats
- updated_at

Game-specific stats may include:
- circuits_completed
- logic_chains_completed
- drag_accuracy
- average_completion_time
- assist_mode_used
- sequence_accuracy
- puzzle_completion_rate

Use safe Supabase upsert patterns.
If Supabase save fails:
- continue locally
- show quiet message: “Progress will sync when available”
- do not crash

Achievements:
Use existing achievement helper if available.

Suggested achievements:
- first_circuit_completed
- logic_builder
- energy_flow_master
- sequence_engineer
- workshop_architect
- circuit_master_level_1

Accessibility:
- large readable text
- high contrast
- reduced motion support
- sound toggle
- mute option
- trackpad-friendly
- touch-friendly if practical
- avoid tiny drop zones
- avoid time pressure for K–2
- provide assist modes
- visual feedback should not rely only on sound

Assist options:
- larger drop zones
- simplified layouts
- fewer distractors
- highlighted valid slots
- slower animation mode
- reduced motion

Do not shame students for using assist modes.

Sound:
Use placeholder sound hooks only.

Allowed sounds:
- soft electrical hum
- gentle click
- calm synth pulse
- soft activation tone
- gentle energy flow sound
- calm completion tone

Avoid:
- coin sounds
- cash register sounds
- casino sounds
- slot-machine sounds
- loud buzzer
- failure/shame sounds

Audio guidance:
Audio should feel:
- calm
- inventive
- futuristic
- supportive

Avoid:
- aggressive industrial sounds
- alarm sounds
- stressful pacing

Data/privacy:
Do not add:
- public leaderboards
- chat
- messaging
- ads
- monetization
- unnecessary personal data collection

Technical requirements:
- use existing project structure
- use React/Next.js patterns if app uses React/Next
- use TypeScript if app uses TypeScript
- use Tailwind or existing styling system if used
- reuse shared Gaming components where practical
- avoid unnecessary dependencies
- do not build a complex physics engine
- keep code modular and easy to extend

Create reusable components:
- CircuitBuilderLabGame
- CircuitWorkspace
- DraggableComponent
- TargetSlot
- LogicFlowVisualizer
- InstructionPanel
- AssistControls
- RoundSummary

Testing checklist:
Verify:
1. Game loads from /gaming/circuit-builder-lab
2. Game card appears on Gaming Hub
3. Grade selector changes logic difficulty/content
4. Kindergarten uses simple matching/sequencing
5. 4th/5th grade uses advanced logic/flow structures
6. Drag-and-drop works smoothly
7. Click-to-place alternative works
8. Trackpad users can reasonably play
9. Touch input works if implemented
10. Correct placements award XP
11. Incorrect placements allow retry gently
12. XP is awarded
13. Round summary appears
14. Progress attempts to save to Supabase
15. Game continues if Supabase save fails
16. No monetization language or coin/cash sounds exist
17. Layout works on desktop and tablet sizes
18. Assist options work or are safely stubbed
19. Reduced motion works or is safely stubbed
20. Sound toggle works or is safely stubbed

Deliverable:
A working MVP of Circuit Builder Lab that plugs into the Gaming Hub, supports grade-adjusted drag-and-drop logic and sequencing activities, saves progress through Supabase, and follows the child-safe design rules of the platform.