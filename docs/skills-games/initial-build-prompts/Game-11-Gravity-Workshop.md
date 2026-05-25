You are working inside an existing K–5 educational web application.

Goal:
Build a new Gaming module mini-game: “Gravity Workshop.”

This game helps K–5 students improve:
- physics intuition
- problem solving
- STEM reasoning
- spatial reasoning
- logic planning
- experimentation
- engineering thinking
- mouse drag-and-drop precision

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
 /gaming/gravity-workshop

Gaming Hub integration:
Add Gravity Workshop as an additional game card in the Gaming Hub.

Game card:
Title: Gravity Workshop
Description: Experiment with shapes, balance, gravity, and motion to solve physics-based challenges.
Skills: STEM reasoning, physics intuition, logic, engineering, spatial thinking
Recommended grades: K–5

Core game concept:
Students solve physics-based puzzles by placing, stacking, balancing, or positioning shapes and objects inside a 2D environment.

The student’s goal may include:
- reaching a target line
- balancing objects
- guiding a ball/path
- activating switches
- supporting structures
- protecting fragile objects
- redirecting movement
- stabilizing systems

Students should feel like:
- inventors
- builders
- engineers
- experimenters

The game should feel:
- exploratory
- creative
- rewarding
- educational
- playful

NOT:
- punishing
- chaotic
- hyper-competitive
- realistic dangerous physics

Core gameplay loop:
1. Student selects grade level or uses Gaming Hub selected grade.
2. Physics puzzle appears.
3. Student receives a randomized or partially randomized set of shapes/tools.
4. Student drags and places objects into the environment.
5. Student starts the simulation.
6. Physics interactions occur.
7. If the goal condition succeeds, XP is awarded.
8. Progress saves to Supabase after the round.

Look and feel:
- Friendly STEM workshop / invention lab
- Soft futuristic educational aesthetic
- Calm glowing physics sandbox environment
- Modern, polished, colorful
- Fun for K–5 without feeling babyish
- Rounded UI panels
- Smooth physics animations
- Avoid clutter
- Avoid overstimulation
- No combat
- No destructive violence
- No coins, gems, stores, purchases, or cash visuals
- No cash register or coin sounds

Suggested visual progression:
- energy pathways activate
- target zones glow
- structures stabilize
- inventions power on
- bridges extend
- machines activate
- stars/blueprints unlock softly

Do NOT use:
- realistic destruction
- explosions
- weapon mechanics
- dangerous real-world engineering simulations
- currency systems

--------------------------------------------------
CORE GAMEPLAY SYSTEMS
--------------------------------------------------

The player receives:
- shapes
- blocks
- ramps
- circles
- triangles
- platforms
- connectors
- lightweight/simple physics tools

The player drags them into the level space.

Then:
- presses Play/Simulate
OR
- simulation auto-starts

Physics then determines:
- falling
- balance
- rolling
- collisions
- tipping
- support
- stability

Students learn through:
# experimentation and observation.

--------------------------------------------------
IMPORTANT DESIGN PHILOSOPHY
--------------------------------------------------

Do NOT make this:
# a hyper-accurate physics simulator.

This is:
# an educational intuition sandbox.

Prioritize:
- fun
- readability
- experimentation
- replayability
- logic discovery

Over:
- scientific precision
- engineering realism

--------------------------------------------------
PHYSICS ENGINE
--------------------------------------------------

Use a lightweight browser physics engine.

Recommended:
- Matter.js

Alternative:
- planck.js

Requirements:
- gravity
- collision detection
- object stacking
- object rotation
- basic friction
- basic mass
- stability interactions

Avoid:
- overcomplicated physics realism
- advanced fluid simulation
- rope simulation for MVP
- large-scale destruction systems

--------------------------------------------------
SCREEN LAYOUT
--------------------------------------------------

1. Top bar:
   - Back to Gaming button
   - Game title
   - Grade level
   - XP earned this round
   - Puzzle progress
   - Current streak
   - Sound toggle
   - Pause button

2. Main workshop simulation area:
   - Physics sandbox
   - Goal zones
   - Obstacles
   - Platforms
   - Environmental objects

3. Tool inventory area:
   - Available shapes/components
   - Remaining pieces count
   - Drag-and-drop controls
   - Reset button
   - Simulate button

4. Instruction panel:
   - Puzzle objective
   - Optional hints
   - Example:
     “Balance the platform above the target line.”
     “Guide the ball into the energy portal.”

5. End-of-round summary:
   - XP earned
   - Puzzle completion
   - Creativity bonus
   - Efficiency score
   - Attempts used
   - Level progress
   - Play again
   - Return to Gaming

--------------------------------------------------
RANDOMIZED TOOL SYSTEM
--------------------------------------------------

IMPORTANT:
Students should NOT always freely choose unlimited pieces.

Instead:
- provide randomized or semi-randomized shape sets
- encourage experimentation
- prevent optimization paralysis

Examples:
- 2 squares
- 1 triangle
- 1 circle
- 1 ramp

This is:
# one of the strongest mechanics in the design.

--------------------------------------------------
GRADE-BASED DIFFICULTY
--------------------------------------------------

Kindergarten:
- simple shape stacking
- large objects
- very forgiving physics
- basic balance
- no timers by default

Examples:
Stack the blocks without falling.
Place the circle on the platform.

1st Grade:
- simple ramps
- rolling balls
- shape matching
- easy balancing

Examples:
Guide the ball to the target.
Balance the bridge.

2nd Grade:
- obstacle navigation
- multiple shapes
- simple force reasoning
- stability puzzles

Examples:
Use the triangle to support the platform.
Keep the object above the line.

3rd Grade:
- multi-step physics puzzles
- redirect motion
- simple chain reactions
- timing interactions

Examples:
Roll the ball into the switch.
Use balance to activate the gate.

4th Grade:
- more complex engineering logic
- weight distribution
- obstacle systems
- efficiency challenges

Examples:
Build the tallest stable structure.
Guide both objects into targets.

5th Grade:
- advanced sequencing
- multi-stage puzzles
- friction reasoning
- optimization challenges
- engineering experimentation

Examples:
Use minimal shapes to solve the puzzle.
Balance the platform for 10 seconds.
Guide objects through multiple obstacles.

--------------------------------------------------
PUZZLE TYPES
--------------------------------------------------

Create a flexible puzzle system.

Suggested task types:
- stack_shapes
- balance_platform
- guide_ball
- redirect_motion
- activate_switch
- support_structure
- protect_object
- bridge_gap
- maintain_balance
- chain_reaction

Each puzzle object should include:
- grade_level
- task_type
- instruction
- available_shapes
- goal_conditions
- obstacles
- environment_settings
- xp_value
- difficulty

Example puzzle:
{
  grade_level: 2,
  task_type: "guide_ball",
  instruction: "Guide the ball into the glowing target.",
  available_shapes: [
    "triangle",
    "square",
    "ramp"
  ],
  goal_conditions: {
    ball_in_target: true
  },
  obstacles: [
    "gap"
  ],
  xp_value: 20,
  difficulty: "easy"
}

Example older-grade puzzle:
{
  grade_level: 5,
  task_type: "maintain_balance",
  instruction: "Keep the platform balanced for 10 seconds using only 3 shapes.",
  available_shapes: [
    "rectangle",
    "triangle",
    "circle"
  ],
  goal_conditions: {
    stable_duration_seconds: 10
  },
  obstacles: [
    "uneven_platform"
  ],
  xp_value: 40,
  difficulty: "medium"
}

--------------------------------------------------
OBJECT TYPES
--------------------------------------------------

Suggested objects:
- square
- rectangle
- circle
- triangle
- ramp
- lightweight beam
- heavy block
- spring platform (optional later)
- rolling ball
- target zone

Properties may include:
- mass
- friction
- bounce
- stability
- rotation lock optional

Keep MVP object count manageable.

--------------------------------------------------
SIMULATION CONTROLS
--------------------------------------------------

Required:
- drag-and-drop placement
- rotate object
- remove object
- reset puzzle
- replay simulation

Optional later:
- slow motion
- pause simulation
- replay recording

--------------------------------------------------
FAILURE DESIGN
--------------------------------------------------

IMPORTANT:
Failure should feel:
- playful
- educational
- experimental

NOT:
- punishing

Examples:
- shapes wobble
- structure falls softly
- “Try another idea!”
- gentle retry flow

Avoid:
- explosions
- harsh failure sounds
- game-over screens
- shame language

--------------------------------------------------
XP AND PROGRESSION
--------------------------------------------------

Use competency XP, not currency.

Award XP for:
- completing puzzle
- creative solutions
- fewer attempts
- stable structures
- experimentation
- completing challenge goals
- improvement over previous attempts

Do not deduct XP.

Example XP:
- puzzle completion: 20 XP
- stable solution bonus: 10 XP
- creative solution bonus: 10 XP
- first-try completion: 15 XP
- new personal best: 20 XP bonus

--------------------------------------------------
SUPABASE INTEGRATION
--------------------------------------------------

Use existing logged-in user profile.
Use existing helper functions where possible:
- getUserGameProgress(userId, "gravity_workshop")
- saveUserGameProgress(userId, "gravity_workshop", progressData)
- awardXP(userId, "gravity_workshop", amount, reason)
- calculateLevelFromXP(xp)

Save after each completed round:
- user_id
- game_key: gravity_workshop
- grade_level
- xp
- level
- best_score
- total_sessions
- total_correct
- total_attempts
- completion_rate
- current_difficulty
- best_streak
- mastered_puzzle_types
- game_specific_stats
- updated_at

Game-specific stats may include:
- puzzles_completed
- average_attempts
- stability_score
- object_types_used
- average_completion_time
- creative_solution_count
- assist_mode_used

Use safe Supabase upsert patterns.
If Supabase save fails:
- continue locally
- show quiet message: “Progress will sync when available”
- do not crash

--------------------------------------------------
ACHIEVEMENTS
--------------------------------------------------

Use existing achievement helper if available.

Suggested achievements:
- first_structure_built
- balance_master
- gravity_explorer
- engineering_pathfinder
- workshop_inventor
- stability_genius

--------------------------------------------------
ACCESSIBILITY
--------------------------------------------------

Required:
- large readable text
- high contrast mode
- reduced motion support
- sound toggle
- mute option
- touch-friendly drag/drop
- trackpad-friendly controls
- forgiving placement zones
- avoid tiny draggable objects

Assist options:
- simplified puzzles
- reduced gravity mode
- larger objects
- highlighted target areas
- stability hints
- slower simulation mode

Do not shame students for using assist options.

--------------------------------------------------
SOUND DESIGN
--------------------------------------------------

Use placeholder sound hooks only.

Allowed:
- soft block placement
- gentle activation tone
- calm workshop hum
- light rolling sound
- soft completion tone

Avoid:
- explosions
- destruction sounds
- harsh crashes
- coin sounds
- cash register sounds
- casino sounds

Audio should feel:
- calm
- inventive
- exploratory
- playful

--------------------------------------------------
DATA/PRIVACY
--------------------------------------------------

Do not add:
- public leaderboards
- chat
- messaging
- ads
- monetization
- unnecessary personal data collection

--------------------------------------------------
TECHNICAL REQUIREMENTS
--------------------------------------------------

- use existing project structure
- use React/Next.js patterns if app uses React/Next
- use TypeScript if app uses TypeScript
- use Tailwind or existing styling system if used
- reuse shared Gaming components where practical
- avoid unnecessary dependencies
- keep code modular and easy to extend

Recommended architecture:
- GravityWorkshopGame
- PhysicsSandbox
- ToolInventory
- ShapeObject
- GoalZone
- SimulationControls
- WorkshopInstructionPanel
- RoundSummary

IMPORTANT:
Prioritize:
- maintainability
- smooth performance
- educational readability
- simple extensibility

Over:
- advanced physics realism

--------------------------------------------------
TESTING CHECKLIST
--------------------------------------------------

Verify:
1. Game loads from /gaming/gravity-workshop
2. Game card appears on Gaming Hub
3. Physics simulation behaves consistently
4. Drag-and-drop placement works
5. Touch/trackpad users can reasonably play
6. Grade selector changes puzzle difficulty
7. Randomized shape inventory works
8. Puzzle completion detection works
9. XP is awarded
10. Round summary appears
11. Progress attempts to save to Supabase
12. Game continues if Supabase save fails
13. No monetization language or coin/cash sounds exist
14. Layout works on desktop and tablet sizes
15. Assist options work or are safely stubbed
16. Reduced motion works or is safely stubbed
17. Reset/replay simulation works reliably
18. Physics performance remains smooth

--------------------------------------------------
DELIVERABLE
--------------------------------------------------

Deliver:
1. Working Gravity Workshop MVP
2. Lightweight physics sandbox system
3. Reusable puzzle architecture
4. Drag-and-drop object placement
5. Goal condition system
6. Randomized tool inventory system
7. Educational progression scaling
8. Accessibility support
9. Supabase persistence integration

Important:
Prioritize:
- experimentation
- educational intuition
- playful STEM discovery
- maintainability
- accessibility
- reusable architecture

Over:
- hyper-realistic physics simulation.