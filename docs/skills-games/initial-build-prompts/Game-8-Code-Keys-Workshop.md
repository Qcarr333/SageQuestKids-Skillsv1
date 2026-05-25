You are working inside an existing K–5 educational web application.

Goal:
Build a new Gaming module mini-game: “Code Keys Workshop.”

This game helps K–5 students improve:
- keyboard familiarity
- symbol recognition
- typing confidence
- beginner coding readiness
- logic sequencing
- number/symbol typing
- coding-related keyboard fluency
- pattern recognition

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
 /gaming/code-keys-workshop

Gaming Hub integration:
Add Code Keys Workshop as an additional game card in the Gaming Hub.

Game card:
Title: Code Keys Workshop
Description: Repair robots, activate inventions, and learn keyboard symbols through beginner coding challenges.
Skills: Keyboarding, symbols, coding readiness, logic, typing confidence
Recommended grades: K–5

Core game concept:
Students help repair and activate inventions, robots, machines, and digital systems by typing:
- letters
- number patterns
- symbols
- coding-style sequences
- beginner logic commands
- keyboard combinations

This game acts as:
# a bridge between keyboarding and the future Coding module.

The focus is:
- keyboard confidence
- coding-related symbol familiarity
- logic pattern recognition
- typing fluency
- beginner command structures

This is NOT:
- a real programming IDE
- advanced coding syntax
- a compiler
- a strict coding environment

The experience should feel:
- playful
- inventive
- STEM-oriented
- approachable
- confidence-building

Core gameplay loop:
1. Student selects grade level or uses Gaming Hub selected grade.
2. Workshop scene appears.
3. Robot or machine needs repair/activation.
4. Student types the required pattern, symbol, code, or command.
5. Correct input powers or repairs the invention.
6. XP is awarded for progress and completion.
7. Progress saves to Supabase after the round.

Look and feel:
- Friendly invention lab / robotics workshop / STEM lab
- Soft neon lights
- Friendly robots and machines
- Futuristic but welcoming
- Modern, polished, colorful
- Fun for K–5 without feeling babyish
- Rounded UI panels
- Clean interfaces
- Calm animations
- Avoid clutter
- Avoid overstimulation
- No combat
- No hacking/dark cyber themes
- No coins, gems, stores, purchases, or cash visuals
- No cash register or coin sounds

Suggested visual progression:
- machines light up
- robots power on
- conveyor systems activate
- gears spin
- circuits glow
- invention blueprints unlock
- workshop sections restore

Do NOT use:
- hacking/criminal themes
- dark terminal aesthetics
- combat robots
- destructive gameplay
- currency systems

Screen layout:
1. Top bar:
   - Back to Gaming button
   - Game title
   - Grade level
   - XP earned this round
   - Accuracy
   - Current streak
   - Sound toggle
   - Pause button

2. Main workshop scene:
   - Robot/invention being repaired
   - Visual machine progress
   - Current workshop task

3. Coding challenge area:
   - Current typing prompt
   - Input field
   - Symbol guidance
   - Pattern display
   - Optional logic clue

4. Keyboard support area:
   - On-screen keyboard
   - Highlight target keys
   - Highlight symbols
   - Highlight number row
   - Highlight home row A S D F J K L ;
   - Show hand placement guidance
   - Allow show/hide keyboard guide

5. End-of-round summary:
   - XP earned
   - Accuracy
   - Patterns completed
   - Symbols mastered
   - Best streak
   - Workshop progress
   - Level progress
   - Play again
   - Return to Gaming

On-screen keyboard:
Use shared VisualKeyboard component if available.

Requirements:
- Standard QWERTY layout
- Highlight current target key
- Highlight number row
- Highlight symbol keys when relevant
- Highlight home row
- Show left/right hand resting positions
- Support finger guidance where practical
- Support keyboard guide toggle
- Visible by default for K–3
- Optional/collapsible for grades 4–5

Important symbol support:
Students should gradually become familiar with:
- =
- +
- -
- /
- *
- (
- )
- [
- ]
- {
- }
- :
- ;
- _
- <
- >
- !
- ?
- quotation marks

Do NOT overwhelm younger students with symbols too early.

Keyboard guidance:
- highlight next key
- optionally show finger guidance
- reinforce home row return
- encourage smooth typing flow
- support multi-character sequences

Examples:
“Find the equals key.”
“Use the number row.”
“Type the repair pattern.”

Do not overload the student with technical jargon.

Grade-based difficulty:

Kindergarten:
- simple letter patterns
- shape/color matching
- simple symbol recognition
- no coding terminology
- large text
- no timer by default

Examples:
A A B B
Press the blue key
Type: =

1st Grade:
- simple patterns
- beginner number-row familiarity
- matching symbols
- repeated sequences

Examples:
1 2 1 2
+ +
A B C
= =

2nd Grade:
- simple command patterns
- letter-number combinations
- simple symbol use
- sequencing

Examples:
A1
B2
x = 5
1 + 1

3rd Grade:
- beginner logic patterns
- symbol combinations
- simple coding-style syntax
- directional commands

Examples:
if blue
x = 4
left right
( )

4th Grade:
- short coding-style commands
- variables
- grouped symbols
- sequencing logic
- condition-style patterns

Examples:
score = 10
if x == 5
robot.move
[1,2,3]

5th Grade:
- beginner pseudo-code
- variable logic
- nested symbol familiarity
- command sequencing
- logic chain typing

Examples:
if score > 10
energy = 5
robot.activate()
for i = 1
evidence_count = 3

Important:
This is coding readiness, NOT full coding instruction.

Avoid:
- strict syntax punishment
- compiler behavior
- advanced debugging systems

Game modes:
Create a flexible challenge/task system.

Suggested task types:
- type_pattern
- type_symbol
- type_sequence
- type_command
- type_variable
- type_logic_chain
- type_number_symbol_combo
- type_bracket_pair
- type_robot_command
- type_pseudocode

Each task object should include:
- grade_level
- task_type
- instruction
- prompt
- answer
- clue
- xp_value
- difficulty
- highlighted_keys optional

Example task:
{
  grade_level: 2,
  task_type: "type_sequence",
  instruction: "Type the repair sequence to activate the robot.",
  prompt: "A1 B2",
  answer: "A1 B2",
  clue: "Follow the sequence carefully.",
  xp_value: 15,
  difficulty: "easy"
}

Example older-grade task:
{
  grade_level: 5,
  task_type: "type_pseudocode",
  instruction: "Type the activation command.",
  prompt: "if score > 10",
  answer: "if score > 10",
  clue: "The command activates when score is greater than 10.",
  xp_value: 30,
  difficulty: "medium"
}

Workshop progression:
Create lightweight visual progression systems:
- power meter fills
- robot activates
- workshop sections unlock
- machines repair
- conveyor belts activate
- blueprint pages reveal

Keep progression lightweight and visual.

Do NOT create:
- full coding IDE
- advanced programming system
- multiplayer coding
- large engineering simulation

Round structure:
- Default round: 8 challenges or 60 seconds
- Kindergarten should use challenge-count rounds, not timed rounds
- Older grades may optionally use timed challenge mode
- Include Start, Pause, Resume, End Round

Input behavior:
- focused typing input
- Backspace works
- Enter submits
- support multi-character answers
- maintain typed input buffer
- allow correction
- do not harshly clear input after one mistake

Feedback:
Correct:
- robot powers on
- machine glows
- gears move
- workshop lights activate
- soft chime
- XP awarded

Incorrect:
- gentle “Try again”
- optional highlighted key guidance
- optional clue after repeated attempts
- no buzzer
- no XP loss
- no shame language

Hint behavior:
- first incorrect attempt: gentle visual cue
- second incorrect attempt: optional key highlight
- third incorrect attempt: optional simplified explanation

Examples:
“The equals sign is near the number row.”
“Brackets help group information.”

Keep explanations simple and age-appropriate.

XP and progression:
Use competency XP, not currency.

Award XP for:
- correct typing
- completing challenge
- completing round
- typing accuracy
- symbol mastery
- new personal best
- mastered patterns
- improvement over previous score

Do not deduct XP.

Example XP:
- correct symbol: 2 XP
- correct pattern: 5 XP
- correct command: 8 XP
- complete round: 15 XP
- accuracy above 80%: 15 XP bonus
- new personal best: 20 XP bonus

Supabase integration:
Use existing logged-in user profile.
Use existing helper functions where possible:
- getUserGameProgress(userId, "code_keys_workshop")
- saveUserGameProgress(userId, "code_keys_workshop", progressData)
- awardXP(userId, "code_keys_workshop", amount, reason)
- calculateLevelFromXP(xp)

Save after each completed round:
- user_id
- game_key: code_keys_workshop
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
- mastered_symbols
- mastered_patterns
- mastered_commands
- game_specific_stats
- updated_at

Game-specific stats may include:
- symbols_practiced
- coding_patterns_completed
- average_typing_accuracy
- keyboard_guide_used
- logic_sequences_completed
- number_row_usage
- average_response_time

Use safe Supabase upsert patterns.
If Supabase save fails:
- continue locally
- show quiet message: “Progress will sync when available”
- do not crash

Achievements:
Use existing achievement helper if available.

Suggested achievements:
- first_robot_repaired
- symbol_explorer
- number_row_engineer
- logic_builder
- workshop_master_level_1
- command_pathfinder

Accessibility:
- large readable text
- high contrast
- reduced motion support
- sound toggle
- mute option
- keyboard navigable menus
- clear instructions
- no rapid flashing
- avoid tiny UI elements
- avoid time pressure for K–2
- support assist modes
- provide visual feedback without relying only on sound

Assist options:
- slower typing mode
- highlighted symbols
- keyboard guide always visible
- simplified prompts
- larger text
- reduced motion

Do not shame students for using assist options.

Sound:
Use placeholder sound hooks only.

Allowed sounds:
- soft mechanical click
- gentle chime
- calm synth tone
- light workshop hum
- soft power-up tone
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
- intense industrial noise
- alarming sounds
- stressful pacing

Data/privacy:
Do not add:
- public leaderboards
- chat
- messaging
- ads
- monetization
- external child-facing links
- unnecessary personal data collection

Technical requirements:
- use existing project structure
- use React/Next.js patterns if app uses React/Next
- use TypeScript if app uses TypeScript
- use Tailwind or existing styling system if used
- reuse shared Gaming components where practical
- avoid unnecessary dependencies
- do not build a complex coding engine
- keep code modular and easy to extend

Create reusable components:
- CodeKeysWorkshopGame
- WorkshopScene
- RobotRepairPanel
- CodingChallengePanel
- SymbolGuide
- VisualKeyboard if not already shared
- HandPlacementGuide
- WorkshopProgressPanel
- RoundSummary

Testing checklist:
Verify:
1. Game loads from /gaming/code-keys-workshop
2. Game card appears on Gaming Hub
3. Grade selector changes challenge difficulty/content
4. Kindergarten uses simple patterns/symbols
5. 4th/5th grade uses beginner coding-style patterns
6. On-screen keyboard highlights target keys/symbols
7. Home row guidance appears
8. Correct typing progresses workshop
9. Incorrect typing allows retry gently
10. XP is awarded
11. Round summary appears
12. Progress attempts to save to Supabase
13. Game continues if Supabase save fails
14. No monetization language or coin/cash sounds exist
15. Layout works on desktop and tablet sizes
16. Reduced motion works or is safely stubbed
17. Sound toggle works or is safely stubbed

Deliverable:
A working MVP of Code Keys Workshop that plugs into the Gaming Hub, supports grade-adjusted coding-readiness typing activities, includes symbol and keyboard guidance, saves progress through Supabase, and follows the child-safe design rules of the platform.