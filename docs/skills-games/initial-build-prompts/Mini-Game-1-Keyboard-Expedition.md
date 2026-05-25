You are working inside an existing K–5 educational web application.

Goal:
Build a new Gaming module mini-game: “Keyboard Expedition.”

This game helps K–5 students improve:
- keyboard familiarity
- home row confidence
- typing fluency
- sentence typing
- directional typing
- reading comprehension integration
- vocabulary typing
- instruction-following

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
 /gaming/keyboard-expedition

Gaming Hub integration:
Add Keyboard Expedition as an additional game card in the Gaming Hub.

Game card:
Title: Keyboard Expedition
Description: Explore ancient ruins, caves, forests, and hidden stations by typing clues, directions, and commands.
Skills: Keyboarding, typing fluency, vocabulary, comprehension, instruction-following
Recommended grades: K–5

Core game concept:
Students guide an explorer through educational adventures by typing:
- letters
- words
- directions
- clues
- phrases
- short sentences
- simple command sequences

Typing correctly unlocks exploration progress such as:
- opening doors
- activating bridges
- restoring power
- revealing maps
- decoding clues
- moving the expedition forward

The game should feel adventurous and exploratory, not stressful or combat-focused.

Core gameplay loop:
1. Student selects grade level or uses Gaming Hub selected grade.
2. Expedition scene appears.
3. Explorer encounters a challenge.
4. Student types the required letters, words, clues, or commands.
5. Correct typing advances the expedition.
6. XP is awarded for progress and accuracy.
7. Progress saves to Supabase after the round.

Look and feel:
- Explorer/adventure theme
- Ancient ruins, caves, forests, observatories, hidden libraries, crystal caverns, space ruins, or expedition camps
- Modern, polished, colorful
- Fun for K–5 without feeling babyish
- Large readable text
- Rounded UI panels
- Soft glowing effects
- Calm adventure atmosphere
- Avoid clutter
- Avoid overstimulation
- No combat-heavy design
- No coins, gems, stores, money, purchases, or cash visuals
- No cash register or coin sounds

Suggested progression visuals:
- typed clues reveal map sections
- bridges activate
- runes glow
- pathways open
- expedition journal updates
- campfires light
- hidden doors open
- explorer advances through environments

Do NOT use:
- combat-focused mechanics
- enemies
- weapon systems
- treasure purchasing
- market/shop themes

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

2. Main expedition scene:
   - Explorer character
   - Map/path progression
   - Expedition environment
   - Current challenge or objective

3. Typing challenge area:
   - Current typing prompt
   - Typed input field
   - Optional clue panel
   - Optional reading/context panel
   - Typing progress indicator

4. Keyboard support area:
   - On-screen keyboard
   - Highlight target keys
   - Highlight home row A S D F J K L ;
   - Show hand placement guidance
   - Allow hide/show keyboard guide
   - Highlight movement from home row to target key when practical

5. End-of-round summary:
   - XP earned
   - Typing accuracy
   - Challenges completed
   - Best streak
   - New mastered words/keys
   - Expedition progress
   - Level progress
   - Play again
   - Return to Gaming

On-screen keyboard:
Use shared VisualKeyboard component if available.

Requirements:
- Standard QWERTY layout
- Highlight current target key
- Highlight home row
- Show left/right hand resting positions
- Support finger guidance where practical
- Support keyboard guide toggle
- Visible by default for K–2
- Optional/collapsible for grades 3–5

Keyboard guidance:
For typing tasks:
- highlight next required key
- optionally show finger guidance
- gently encourage returning to home row
- support multi-letter typing
- support sentence typing

Examples:
“Use your left index finger for F”
“Find the next key near home row”
“Type the clue to unlock the bridge”

Do not overload the student with too much text.

Grade-based difficulty:

Kindergarten:
- single letters
- simple directional words
- very short words
- picture-supported prompts
- large text
- no timer by default

Examples:
LEFT
UP
MAP
SUN
A
M

1st Grade:
- short words
- basic directions
- simple clues
- short commands

Examples:
OPEN
GO LEFT
TREE
KEY
FIND MAP

2nd Grade:
- short phrases
- simple sentences
- sight words
- sequencing clues

Examples:
OPEN THE GATE
GO TO THE TREE
FIND THE CLUE

3rd Grade:
- vocabulary clues
- short instructions
- reading comprehension integration
- multi-step directions

Examples:
TYPE THE SECRET CODE
MOVE NORTH TO THE CAVE
ACTIVATE THE BRIDGE

4th Grade:
- longer instructions
- context-based clues
- grammar/vocabulary integration
- short expedition journal entries

Examples:
RESTORE POWER TO THE OBSERVATORY
TYPE THE VOCABULARY CLUE
FOLLOW THE MAP DIRECTIONS

5th Grade:
- academic vocabulary
- short paragraph fragments
- inference/context clues
- coding-style commands optionally

Examples:
DECODE THE ANCIENT MESSAGE
FOLLOW THE EXPEDITION LOG
ACTIVATE THE CRYSTAL GENERATOR
TYPE THE EVIDENCE CLUE

Game modes:
Create a flexible challenge/task system.

Suggested task types:
- type_letter
- type_word
- type_direction
- type_short_phrase
- type_sentence
- type_from_clue
- type_from_context
- type_sequence
- type_coordinates
- type_command

Each task object should include:
- grade_level
- task_type
- instruction
- prompt
- answer
- clue
- xp_value
- difficulty
- visual_support optional

Example task:
{
  grade_level: 2,
  task_type: "type_short_phrase",
  instruction: "Type the clue to open the stone gate.",
  prompt: "OPEN THE GATE",
  answer: "OPEN THE GATE",
  clue: "The gate responds to typed commands.",
  xp_value: 15,
  difficulty: "easy"
}

Example older-grade task:
{
  grade_level: 5,
  task_type: "type_from_context",
  instruction: "Type the vocabulary word that best completes the expedition log.",
  prompt: "The explorers used the hidden map as _____ to support their theory.",
  answer: "evidence",
  clue: "Information that supports a claim.",
  xp_value: 30,
  difficulty: "medium"
}

Expedition progression:
Create simple visual progression systems:
- unlock next room
- reveal map tiles
- activate path markers
- restore ancient machines
- light environmental objects

Keep progression lightweight and visually rewarding.

Do NOT create:
- large open-world systems
- RPG systems
- inventory systems
- combat systems
- complex NPC AI

Round structure:
- Default round: 8 challenges or 60 seconds
- Kindergarten should use challenge-count rounds, not timed rounds by default
- Older grades may optionally use timed challenge mode
- Include Start, Pause, Resume, End Round

Input behavior:
- focused typing input
- Backspace works
- Enter submits
- support multi-word answers
- maintain typed input buffer
- allow correction
- do not harshly clear entire answer after one mistake

Feedback:
Correct:
- expedition progresses
- bridge lights
- rune glows
- explorer moves forward
- map reveals
- soft chime
- XP awarded

Incorrect:
- gentle “Try again”
- optional keyboard guidance
- optional clue after repeated attempts
- no buzzer
- no XP loss
- no shame language

Hint behavior:
- first incorrect attempt: gentle visual cue
- second incorrect attempt: optional clue
- third incorrect attempt: optional highlighted key assistance

XP and progression:
Use competency XP, not currency.

Award XP for:
- correct typing
- completing challenge
- completing round
- typing accuracy
- streaks
- new personal best
- mastered keys
- mastered vocabulary
- improvement over previous score

Do not deduct XP.

Example XP:
- correct letter: 1 XP
- correct word: 4 XP
- correct phrase: 6 XP
- correct sentence/clue: 10 XP
- complete round: 15 XP
- accuracy above 80%: 15 XP bonus
- new personal best: 20 XP bonus

Supabase integration:
Use existing logged-in user profile.
Use existing helper functions where possible:
- getUserGameProgress(userId, "keyboard_expedition")
- saveUserGameProgress(userId, "keyboard_expedition", progressData)
- awardXP(userId, "keyboard_expedition", amount, reason)
- calculateLevelFromXP(xp)

Save after each completed round:
- user_id
- game_key: keyboard_expedition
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
- mastered_words
- mastered_keys
- mastered_task_types
- game_specific_stats
- updated_at

Game-specific stats may include:
- words_typed
- sentences_completed
- average_typing_accuracy
- keyboard_guide_used
- reading_clues_completed
- command_sequences_completed
- average_response_time

Use safe Supabase upsert patterns.
If Supabase save fails:
- continue locally
- show quiet message: “Progress will sync when available”
- do not crash

Achievements:
Use existing achievement helper if available.

Suggested achievements:
- first_expedition_completed
- home_row_explorer
- clue_solver
- typing_pathfinder
- expedition_master_level_1
- map_decoder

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
- avoid time pressure for K–1
- support assist modes
- provide visual feedback without relying only on sound

Assist options:
- slower typing mode
- highlighted keys
- larger text
- extra clue mode
- simplified prompts
- keyboard guide always visible

Do not shame students for using assist options.

Sound:
Use placeholder sound hooks only.

Allowed sounds:
- soft chime
- magical sparkle
- calm completion tone
- soft page turn
- light whoosh
- ambient nature/exploration tone

Avoid:
- coin sounds
- cash register sounds
- casino sounds
- slot-machine sounds
- loud buzzer
- failure/shame sounds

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
- do not build a complex game engine
- keep code modular and easy to extend

Create reusable components:
- KeyboardExpeditionGame
- ExpeditionScene
- ExplorerCharacter
- TypingChallengePanel
- CluePanel
- VisualKeyboard if not already shared
- HandPlacementGuide
- ExpeditionMapProgress
- RoundSummary

Testing checklist:
Verify:
1. Game loads from /gaming/keyboard-expedition
2. Game card appears on Gaming Hub
3. Grade selector changes typing difficulty/content
4. Kindergarten uses letters/simple directions
5. 4th/5th grade uses context clues and longer typing
6. On-screen keyboard highlights target keys
7. Home row guidance appears
8. Correct typing progresses expedition
9. Incorrect typing allows retry gently
10. XP is awarded
11. Round summary appears
12. Progress attempts to save to Supabase
13. Game continues if Supabase save fails
14. No monetization language or coin/cash sounds exist
15. Layout works on desktop and tablet sizes
16. Sound toggle works or is safely stubbed
17. Reduced motion works or is safely stubbed

Deliverable:
A working MVP of Keyboard Expedition that plugs into the Gaming Hub, supports grade-adjusted typing adventures, includes keyboard guidance and home-row support, saves progress through Supabase, and follows the child-safe design rules of the platform.