You are working inside an existing K–5 educational web application.

Goal:
Build a new Gaming module mini-game: “Shape Shifter.”

This game helps K–5 students improve:
- keyboard fluency
- home-row mastery
- typing rhythm
- reaction timing
- finger transitions
- typing endurance
- keyboard confidence
- muscle memory

Important:
Shape Shifter is inspired by rhythm-based movement and obstacle-runner concepts, but it must be:
# completely original.

Do NOT:
- reference Geometry Dash branding
- imitate Geometry Dash visuals/audio/UI
- copy exact level design patterns
- recreate copyrighted gameplay feel
- use identical movement pacing/music style

Instead:
Create:
# a physics-inspired educational keyboard runner.

Use the existing:
- Gaming Hub
- grade selector
- XP/progression system
- user profile
- Supabase helper functions
- accessibility settings
- shared game components
- Keyboard Coach overlay integration
- Healthy Play system integration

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

--------------------------------------------------
GAME ROUTE
--------------------------------------------------

Create or complete the page:
 /gaming/shape-shifter

--------------------------------------------------
GAMING HUB INTEGRATION
--------------------------------------------------

Add Shape Shifter as an additional game card in the Gaming Hub.

Game card:
Title: Shape Shifter
Description: Shift across obstacle paths using keyboard mastery, rhythm, and shape-based movement physics.
Skills: Typing fluency, keyboard mastery, reaction timing, finger transitions
Recommended grades: 2–5

--------------------------------------------------
CORE GAME CONCEPT
--------------------------------------------------

A geometric shape continuously moves through obstacle courses.

The player must:
- press specific keyboard keys
- trigger jumps
- navigate platforms
- climb obstacle sequences
- maintain typing rhythm
- master home-row transitions

The shape changes movement behavior depending on:
- shape type
- friction
- speed
- momentum

Unlike traditional endless runners:
# keyboard input is educationally meaningful.

Students are actively training:
- typing
- finger placement
- home-row transitions
- rhythm fluency
- keyboard confidence

--------------------------------------------------
IMPORTANT DESIGN PHILOSOPHY
--------------------------------------------------

This game should feel:
- rhythmic
- skill-based
- satisfying
- educational
- momentum-driven

NOT:
- punishing
- rage-inducing
- hyper-competitive
- overstimulating

Failure should:
- encourage retry
- reinforce mastery
- remain readable and fair

--------------------------------------------------
CORE GAMEPLAY LOOP
--------------------------------------------------

1. Student selects grade level or uses Gaming Hub selected grade.
2. Player selects shape or challenge mode.
3. Level begins.
4. Shape moves automatically.
5. Keyboard prompts appear inside or near the shape.
6. Student presses correct keys to jump/navigate.
7. Obstacles remain fixed and learnable.
8. Checkpoints save mastery progress.
9. XP is awarded for completion and accuracy.
10. Progress saves to Supabase after the round.

--------------------------------------------------
IMPORTANT GAMEPLAY DIFFERENTIATOR
--------------------------------------------------

Obstacle placement:
# DOES NOT RANDOMIZE.

This is VERY important.

The fixed-level structure allows:
- mastery
- pattern learning
- typing repetition
- muscle memory development
- measurable improvement

This is:
# one of the strongest educational features.

--------------------------------------------------
LOOK AND FEEL
--------------------------------------------------

Visual style:
- futuristic educational rhythm world
- glowing geometric pathways
- momentum trails
- polished minimalistic environments
- clean readable obstacles
- smooth physics movement
- colorful but readable
- modern without being aggressive

Themes:
- neon pathways
- crystal caverns
- digital valleys
- gravity tunnels
- cosmic geometry
- kinetic forests
- rhythm observatories

Avoid:
- combat aesthetics
- dark aggressive visuals
- seizure-risk flashing
- hyper-chaotic effects

No:
- coins
- gems
- stores
- purchases
- cash visuals
- cash register sounds

--------------------------------------------------
SCREEN LAYOUT
--------------------------------------------------

1. Top bar:
   - Back to Gaming button
   - Game title
   - Grade level
   - XP earned this run
   - Accuracy
   - Current streak
   - Checkpoint progress
   - Sound toggle
   - Pause button

2. Main gameplay area:
   - Shape movement path
   - Obstacles/platforms
   - Keyboard prompts
   - Visual rhythm effects

3. Keyboard Coach integration area:
   - Shared Keyboard Coach overlay
   - Finger guidance
   - Home-row visualization
   - Transition guidance

4. Progress panel:
   - Current level %
   - Typing accuracy
   - Correct key streak
   - Current speed/friction

5. End-of-round summary:
   - XP earned
   - Accuracy
   - Checkpoints reached
   - Typing mastery
   - Best streak
   - Level completion %
   - Play again
   - Return to Gaming

--------------------------------------------------
SHAPE SYSTEM
--------------------------------------------------

Shapes affect movement speed and handling.

Suggested shape types:

1. Circle
- fastest
- low friction
- difficult control
- momentum-heavy

2. Octagon
- moderately fast
- smoother handling

3. Hexagon
- balanced movement

4. Square
- standard/default speed
- easiest balance

5. Rectangle
- slower
- more stable

6. Rhombus
- slowest
- highest friction
- easiest timing

--------------------------------------------------
IMPORTANT:
--------------------------------------------------

The shape differences should:
- feel noticeable
- affect pacing
- create replayability

BUT:
- remain fair
- remain educationally usable

Avoid:
- wildly uncontrollable physics

--------------------------------------------------
KEYBOARD INPUT SYSTEM
--------------------------------------------------

The shape only jumps/moves correctly when:
# the correct key is pressed.

Examples:
- F
- J
- D
- K
- ASDF
- JKL;
- number row
- symbols

The prompt should:
- appear clearly
- remain readable
- sync with obstacle timing

Incorrect key:
- no jump
OR
- failed jump

Correct key:
- successful movement

--------------------------------------------------
HOME-ROW MASTERY SYSTEM
--------------------------------------------------

IMPORTANT:
This game is fundamentally:
# a home-row typing mastery trainer.

Early levels focus heavily on:
- ASDF
- JKL;
- reversals
- finger transitions

Examples:
- F → J
- D → K
- S → L
- ASDF → JKL;

This should:
- reinforce finger memory
- improve typing speed
- strengthen transitions

--------------------------------------------------
LEVEL STRUCTURE
--------------------------------------------------

Levels are:
# fixed and replayable.

Examples:
Level 1:
- Home-row basics
- Single jumps
- Simple transitions

Level 2:
- Word fragments
- Multi-step jumps
- Faster pacing

Level 3:
- Number row
- Shift timing
- Symbol prompts

Level 4+:
- full words
- coding symbols
- grammar patterns
- rhythm chains

--------------------------------------------------
GRADE-BASED DIFFICULTY
--------------------------------------------------

2nd Grade:
- simple home-row keys
- slow pacing
- forgiving jumps
- basic transitions

3rd Grade:
- larger sequences
- moderate speed
- word fragments

4th Grade:
- advanced transitions
- number row integration
- rhythm chaining

5th Grade:
- coding symbols
- long sequences
- advanced timing
- faster movement

--------------------------------------------------
KEY PROMPT SYSTEM
--------------------------------------------------

Prompts should:
- appear early enough to react
- remain readable
- sync to movement timing

Display:
- inside shape
OR
- directly above shape

Optional:
- next-key preview
- transition path indicator

--------------------------------------------------
CHECKPOINT SYSTEM
--------------------------------------------------

VERY IMPORTANT FEATURE.

Students should:
# not always restart from the beginning.

Create:
- checkpoint nodes
- mastery checkpoints
- saved progression points

Examples:
- 25%
- 50%
- 75%

This reduces:
- frustration
- repetitive punishment

--------------------------------------------------
KEYBOARD COACH INTEGRATION
--------------------------------------------------

Use shared Keyboard Coach overlay.

Requirements:
- highlight active keys
- show finger guidance
- visualize transitions
- reinforce home row
- hide/show support
- reduced motion compatibility

This is:
# one of the most important integrations.

--------------------------------------------------
MOVEMENT/PHYSICS SYSTEM
--------------------------------------------------

Movement should feel:
- smooth
- rhythmic
- readable
- momentum-based

NOT:
- hyper-chaotic
- precision-impossible

Support:
- jumps
- platform landings
- stair climbs
- chained movement

Avoid:
- impossible reaction windows
- unfair collision boxes

--------------------------------------------------
OBSTACLE DESIGN
--------------------------------------------------

Obstacles should:
- remain readable
- support timing mastery
- reinforce typing rhythm

Examples:
- spikes
- gaps
- stairs
- moving gates
- floating platforms

Avoid:
- clutter overload
- hidden hazards
- random trap generation

--------------------------------------------------
AUDIO DESIGN
--------------------------------------------------

Audio should:
- reinforce rhythm
- remain calm enough for education
- support focus

Allowed:
- synth pulse
- soft rhythm effects
- gentle jump sound
- calm ambient music
- subtle combo chime

Avoid:
- aggressive EDM
- harsh bass
- overstimulating music
- buzzer sounds
- coin sounds
- cash register sounds

--------------------------------------------------
COMBO/STREAK SYSTEM
--------------------------------------------------

Reward:
- consistent accuracy
- smooth transitions
- typing rhythm
- checkpoint progression

Examples:
- Momentum Chain
- Rhythm Flow
- Transition Master

Combo visuals:
- subtle glow
- momentum trails
- environment brightening

Avoid:
- excessive arcade overload

--------------------------------------------------
FEEDBACK DESIGN
--------------------------------------------------

Correct:
- smooth jump
- glow effect
- momentum continuation
- XP awarded
- combo progression

Incorrect:
- soft retry
- restart at checkpoint
- gentle feedback
- no shame language

Avoid:
- harsh explosions
- rage-inducing reset effects

--------------------------------------------------
ROUND STRUCTURE
--------------------------------------------------

Default:
- level-based progression

Optional:
- practice mode
- checkpoint practice
- home-row drill mode

Include:
- Start
- Pause
- Resume
- Restart
- Exit Level

--------------------------------------------------
XP AND PROGRESSION
--------------------------------------------------

Use competency XP, not currency.

Award XP for:
- level completion
- checkpoint mastery
- typing accuracy
- combo streaks
- low error count
- improvement over previous sessions

Do not deduct XP.

Example XP:
- checkpoint reached: 10 XP
- level completion: 30 XP
- high accuracy bonus: 20 XP
- home-row mastery bonus: 15 XP
- new personal best: 20 XP bonus

--------------------------------------------------
SUPABASE INTEGRATION
--------------------------------------------------

Use existing logged-in user profile.
Use existing helper functions where possible:
- getUserGameProgress(userId, "shape_shifter")
- saveUserGameProgress(userId, "shape_shifter", progressData)
- awardXP(userId, "shape_shifter", amount, reason)
- calculateLevelFromXP(xp)

Save after each completed round:
- user_id
- game_key: shape_shifter
- grade_level
- xp
- level
- best_score
- total_sessions
- total_correct
- total_attempts
- accuracy
- current_level
- checkpoint_progress
- best_streak
- mastered_key_groups
- game_specific_stats
- updated_at

Game-specific stats may include:
- typing_accuracy
- checkpoint_completion_rate
- combo_chain_length
- average_response_time
- shape_usage_stats
- keyboard_coach_used
- home_row_mastery_score

Use safe Supabase upsert patterns.
If Supabase save fails:
- continue locally
- show quiet message:
“Progress will sync when available”
- do not crash

--------------------------------------------------
ACHIEVEMENTS
--------------------------------------------------

Use existing achievement helper if available.

Suggested achievements:
- first_shape_completed
- home_row_master
- rhythm_runner
- momentum_specialist
- keyboard_flow_expert
- shape_shifter_level_1

--------------------------------------------------
ACCESSIBILITY
--------------------------------------------------

Required:
- reduced motion support
- high contrast mode
- sound toggle
- mute option
- readable prompts
- scalable UI
- adjustable speed modes

Assist options:
- slower movement
- larger prompts
- checkpoint assist
- reduced obstacle density
- Keyboard Coach always visible
- simplified rhythm mode

Do not shame students for using assist modes.

--------------------------------------------------
HEALTHY PLAY SYSTEM INTEGRATION
--------------------------------------------------

Integrate with Healthy Play system.

Requirements:
- support break reminders
- support reduced stimulation mode
- support XP efficiency scaling
- support healthy session balancing

This is important because:
# rhythm games can encourage overplay loops.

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
- ShapeShifterGame
- MovementEngine
- ObstacleCourse
- KeyboardPromptSystem
- CheckpointManager
- ComboTracker
- ShapePhysicsController
- RoundSummary
- useShapeShifterEngine

--------------------------------------------------
TESTING CHECKLIST
--------------------------------------------------

Verify:
1. Game loads from /gaming/shape-shifter
2. Game card appears on Gaming Hub
3. Shape movement feels smooth
4. Shape differences feel meaningful
5. Keyboard prompts sync correctly
6. Home-row drills function properly
7. Keyboard Coach integration works
8. Checkpoint system functions correctly
9. Fixed obstacle patterns persist
10. XP is awarded
11. Round summary appears
12. Progress attempts to save to Supabase
13. Game continues if Supabase save fails
14. No monetization language or coin/cash sounds exist
15. Layout works on desktop and tablet sizes
16. Assist options work or are safely stubbed
17. Reduced motion works or is safely stubbed
18. Sound toggle works or is safely stubbed
19. Healthy Play integration works correctly
20. Difficulty scaling feels fair and educational

--------------------------------------------------
DELIVERABLE
--------------------------------------------------

Deliver:
1. Working Shape Shifter MVP
2. Educational rhythm-runner engine
3. Shape-based movement physics system
4. Fixed-level checkpoint architecture
5. Keyboard mastery progression system
6. Keyboard Coach integration
7. Healthy Play integration
8. Accessibility support
9. Supabase persistence integration

Important:
Prioritize:
- educational keyboard mastery
- rhythm-based fluency
- fair replayable progression
- maintainability
- accessibility
- reusable architecture

Over:
- hyper-competitive difficulty
- rage-game mechanics
- overstimulation
- punishment loops.