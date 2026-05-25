You are working inside an existing K–5 educational web application.

Goal:
Build a new Gaming module mini-game: “Galaxy Click Command.”

This game helps K–5 students improve:
- mouse click accuracy
- cursor targeting
- visual scanning
- focus
- reaction timing
- educational recognition speed
- decision making
- hand-eye coordination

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
 /gaming/galaxy-click-command

Gaming Hub integration:
Add Galaxy Click Command as an additional game card in the Gaming Hub.

Game card:
Title: Galaxy Click Command
Description: Activate signals, repair systems, and select the correct targets to guide your crew through space missions.
Skills: Mouse clicking, focus, target selection, reaction timing, educational recognition
Recommended grades: K–5

Core game concept:
Students act as the commander of a calm educational space mission.

Signals, energy nodes, educational targets, and mission objects appear on screen. Students must click the correct targets before they fade or drift away.

This is inspired by the “educational arcade” philosophy of classic learning games, but modernized to be:
- calmer
- more accessible
- less chaotic
- less punishing
- more educationally adaptive

The game should feel:
- exciting
- exploratory
- futuristic
- rewarding
- low-pressure

NOT:
- combat-heavy
- violent
- frantic
- overstimulating

Core gameplay loop:
1. Student selects grade level or uses Gaming Hub selected grade.
2. Space mission scene appears.
3. Educational targets appear on screen.
4. Student clicks the correct targets.
5. Correct clicks activate systems or progress the mission.
6. XP is awarded for accuracy and completion.
7. Progress saves to Supabase after the round.

Look and feel:
- Space command center / galaxy exploration theme
- Friendly futuristic interface
- Smooth stars, planets, nebulae, satellites, drones
- Modern, polished, colorful
- Fun for K–5 without feeling babyish
- Rounded UI panels
- Calm animated backgrounds
- Soft glows and particles
- Avoid clutter
- Avoid overstimulation
- No combat-focused design
- No coins, gems, stores, purchases, or cash visuals
- No cash register or coin sounds

Suggested visual progression:
- power systems restore
- satellites activate
- mission maps reveal
- constellations connect
- drones power on
- navigation routes unlock
- exploration zones illuminate

Do NOT use:
- weapon systems
- explosions
- enemy destruction
- violent combat
- currency systems
- aggressive arcade chaos

Screen layout:
1. Top bar:
   - Back to Gaming button
   - Game title
   - Grade level
   - XP earned this round
   - Accuracy
   - Current streak
   - Mission progress
   - Sound toggle
   - Pause button

2. Main mission area:
   - Space environment
   - Floating educational targets
   - Mission objects
   - Navigation/progress visualization

3. Instruction panel:
   - Current mission objective
   - Example: “Click all the nouns to repair the satellite.”
   - Example: “Activate the correct answer before the signal fades.”

4. Optional assist area:
   - Slower mode
   - Larger targets
   - Reduced motion
   - Hint mode

5. End-of-round summary:
   - XP earned
   - Accuracy
   - Targets completed
   - Best streak
   - Mission progress
   - Level progress
   - Play again
   - Return to Gaming

Core mechanics:
- Educational targets appear on screen.
- Student clicks the correct targets.
- Correct targets activate mission systems.
- Incorrect targets give gentle feedback.
- Targets may:
  - float
  - drift
  - pulse softly
  - fade after time
  - move slowly

The game should prioritize:
- readability
- fairness
- accessibility
- smooth pacing

Avoid:
- overwhelming object counts
- chaotic movement
- tiny targets
- impossible reaction timing

Grade-based difficulty:

Kindergarten:
- very large targets
- very slow movement
- few objects at once
- letters
- colors
- shapes
- numbers
- no timer pressure

Examples:
Click the letter A
Click the red circle
Click the number 5

1st Grade:
- large targets
- simple sight words
- beginning sounds
- simple addition answers
- very few distractors

Examples:
Click the word “cat”
Click the answer to 4 + 2
Click the picture that starts with B

2nd Grade:
- medium-large targets
- nouns/verbs
- sight words
- addition/subtraction
- moderate distractors

Examples:
Click the nouns
Click the answer to 15 - 7
Click the correct vocabulary word

3rd Grade:
- medium targets
- multiplication/division
- adjectives
- vocabulary
- sequencing targets

Examples:
Click the adjective
Click the answer to 6 × 7
Click the next story event

4th Grade:
- smaller targets
- fractions/decimals
- sentence components
- vocabulary/context clues
- moderate reaction timing

Examples:
Click the equivalent fraction
Click the evidence statement
Click the adverb

5th Grade:
- smallest targets (still accessible)
- academic vocabulary
- inference/context clues
- fractions/percent/decimal relationships
- multi-step click sequences

Examples:
Click claim → evidence → reasoning
Click 0.25 and 1/4
Click the strongest inference clue

Game modes:
Create a flexible educational target system.

Suggested task types:
- click_letter
- click_shape
- click_number
- click_word
- click_math_answer
- click_grammar_category
- click_vocabulary
- click_sequence
- click_fraction_relationship
- click_claim_evidence_reasoning

Each task object should include:
- grade_level
- task_type
- instruction
- correct_targets
- distractor_targets
- target_speed
- target_size
- target_lifetime
- xp_value
- difficulty

Example task:
{
  grade_level: 2,
  task_type: "click_grammar_category",
  instruction: "Click all the nouns to restore the signal.",
  correct_targets: [
    { id: "dog", label: "dog" },
    { id: "planet", label: "planet" }
  ],
  distractor_targets: [
    { id: "run", label: "run" },
    { id: "blue", label: "blue" }
  ],
  target_speed: 1.2,
  target_size: 90,
  target_lifetime: 5000,
  xp_value: 20,
  difficulty: "easy"
}

Example older-grade task:
{
  grade_level: 5,
  task_type: "click_fraction_relationship",
  instruction: "Activate the equivalent values.",
  correct_targets: [
    { id: "0.25", label: "0.25" },
    { id: "1/4", label: "1/4" }
  ],
  distractor_targets: [
    { id: "0.5", label: "0.5" },
    { id: "1/3", label: "1/3" }
  ],
  target_speed: 2.1,
  target_size: 62,
  target_lifetime: 3600,
  xp_value: 35,
  difficulty: "medium"
}

Target movement:
Keep movement patterns smooth and predictable.

Suggested movement:
- gentle floating
- slow drift
- orbit paths
- soft sine-wave movement
- pulse movement

Avoid:
- sudden teleporting
- chaotic bouncing
- aggressive movement

Target spawning:
Keep screen readable.

Suggested limits:
- Kindergarten: 2–4 objects at once
- 1st–2nd: 4–6 objects
- 3rd–5th: 6–10 objects

Prioritize clarity over difficulty.

Round structure:
- Default round: 60 seconds
- Kindergarten may use shorter slower rounds
- Include Start, Pause, Resume, End Round

Click handling:
Support:
- mouse
- trackpad
- touch if practical

Do NOT require:
- right-click
- double-click
- drag-only controls

Feedback:
Correct:
- target glows
- system activates
- constellation lights up
- soft sparkle
- XP awarded

Incorrect:
- gentle “Try again”
- subtle visual cue
- no loud buzzer
- no XP loss
- no shame language

Missed target:
- fade softly
- allow next opportunity
- avoid harsh punishment

XP and progression:
Use competency XP, not currency.

Award XP for:
- correct clicks
- high accuracy
- streaks
- completing rounds
- educational correctness
- improvement over previous score
- new personal best

Do not deduct XP.

Example XP:
- correct target: 3 XP
- sequence completion: 8 XP
- complete round: 15 XP
- accuracy above 80%: 15 XP bonus
- new personal best: 20 XP bonus

Supabase integration:
Use existing logged-in user profile.
Use existing helper functions where possible:
- getUserGameProgress(userId, "galaxy_click_command")
- saveUserGameProgress(userId, "galaxy_click_command", progressData)
- awardXP(userId, "galaxy_click_command", amount, reason)
- calculateLevelFromXP(xp)

Save after each completed round:
- user_id
- game_key: galaxy_click_command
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
- targets_clicked
- targets_missed
- average_reaction_time
- educational_accuracy
- sequence_completion_rate
- assist_mode_used
- average_click_precision

Use safe Supabase upsert patterns.
If Supabase save fails:
- continue locally
- show quiet message: “Progress will sync when available”
- do not crash

Achievements:
Use existing achievement helper if available.

Suggested achievements:
- first_mission_completed
- signal_restorer
- precision_commander
- constellation_builder
- galaxy_master_level_1
- click_accuracy_90

Accessibility:
- large readable text
- high contrast
- reduced motion support
- sound toggle
- mute option
- trackpad-friendly
- touch-friendly if practical
- avoid tiny targets
- avoid time pressure for K–2
- provide assist modes
- visual feedback should not rely only on sound

Assist options:
- larger targets
- slower targets
- reduced movement
- simplified mode
- lower object count
- extended target lifetime

Do not shame students for using assist modes.

Sound:
Use placeholder sound hooks only.

Allowed sounds:
- soft synth chime
- gentle pop
- calm futuristic tone
- light sparkle
- soft activation sound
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
- futuristic
- exploratory
- supportive

Avoid:
- stressful arcade intensity
- loud combat sounds
- overwhelming music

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
- do not build a complex game engine
- keep code modular and easy to extend

Create reusable components:
- GalaxyClickCommandGame
- MissionScene
- FloatingTarget
- MissionInstructionPanel
- ConstellationProgress
- AccuracyMeter
- AssistControls
- RoundSummary

Testing checklist:
Verify:
1. Game loads from /gaming/galaxy-click-command
2. Game card appears on Gaming Hub
3. Grade selector changes difficulty/content
4. Kindergarten uses large simple targets
5. 4th/5th grade uses vocabulary/fraction/inference tasks
6. Floating targets move smoothly
7. Mouse clicking works reliably
8. Trackpad users can reasonably play
9. Touch input works if implemented
10. Correct targets award XP
11. Incorrect clicks allow retry gently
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
A working MVP of Galaxy Click Command that plugs into the Gaming Hub, supports grade-adjusted educational target clicking activities, saves progress through Supabase, and follows the child-safe design rules of the platform.