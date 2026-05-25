You are working inside an existing K–5 educational web application.

Goal:
Build a new Gaming module mini-game: “Cipher Quest.”

This game helps K–5 students improve:
- pattern recognition
- logical reasoning
- reading comprehension
- vocabulary
- sequencing
- keyboard familiarity
- problem solving
- coding readiness

Important:
Cipher Quest is inspired by classic cryptograph and secret-message puzzle concepts, but it must be:
# completely original.

Do NOT:
- copy existing puzzle game branding
- imitate copyrighted cipher game visuals
- reuse famous puzzle UI designs
- create hacking/criminal themes

Instead:
Create:
# a modern educational mystery and decoding adventure.

Use the existing:
- Gaming Hub
- grade selector
- XP/progression system
- user profile
- Supabase helper functions
- accessibility settings
- shared game components
- Keyboard Coach overlay integration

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
 /gaming/cipher-quest

--------------------------------------------------
GAMING HUB INTEGRATION
--------------------------------------------------

Add Cipher Quest as an additional game card in the Gaming Hub.

Game card:
Title: Cipher Quest
Description: Decode hidden messages, solve educational mysteries, and uncover secret knowledge through logic and typing.
Skills: Logic, decoding, typing, vocabulary, reading comprehension
Recommended grades: K–5

--------------------------------------------------
CORE GAME CONCEPT
--------------------------------------------------

Students explore mystery-themed educational environments and decode:
- secret messages
- symbol patterns
- hidden clues
- educational ciphers
- coded instructions
- logic chains
- vocabulary puzzles

Students should feel like:
- investigators
- explorers
- puzzle solvers
- code breakers
- knowledge seekers

The game should feel:
- mysterious
- rewarding
- educational
- clever
- exploratory

NOT:
- dark hacking simulator
- criminal activity
- stressful puzzle punishment
- surveillance themes

--------------------------------------------------
CORE GAMEPLAY LOOP
--------------------------------------------------

1. Student selects grade level or uses Gaming Hub selected grade.
2. A mystery scene or puzzle appears.
3. Student analyzes clues and cipher patterns.
4. Student types or selects decoded answers.
5. Correct decoding reveals story progress or unlocks the next clue.
6. XP is awarded.
7. Progress saves to Supabase after the round.

--------------------------------------------------
LOOK AND FEEL
--------------------------------------------------

Visual style:
- explorer archive aesthetic
- ancient maps
- glowing runes
- science mystery lab
- hidden observatory
- puzzle library
- educational detective board
- magical code journal

Modern and polished:
- readable typography
- clean puzzle layouts
- soft glowing clues
- animated parchment/cards
- fun for K–5 without feeling babyish

Avoid:
- dark hacker terminals
- criminal themes
- military hacking
- dystopian aesthetics
- violent mystery themes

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
   - XP earned this round
   - Puzzle progress
   - Current streak
   - Sound toggle
   - Pause button

2. Main mystery area:
   - Cipher puzzle
   - Clue board
   - Symbols/encoded text
   - Environmental scene

3. Input/decoding panel:
   - Typed answer field
   - Decoding tools
   - Hint area
   - Pattern reference panel

4. Keyboard Coach integration area:
   - Shared Keyboard Coach overlay
   - Target-key guidance
   - Typing support

5. End-of-round summary:
   - XP earned
   - Puzzles solved
   - Logic accuracy
   - Vocabulary mastery
   - Best streak
   - Level progress
   - Play again
   - Return to Gaming

--------------------------------------------------
IMPORTANT DESIGN PHILOSOPHY
--------------------------------------------------

The focus is:
# educational mystery-solving.

NOT:
# impossible puzzle difficulty.

Students should:
- discover patterns
- feel clever
- learn through experimentation
- gain confidence

Failure should:
- encourage retry
- provide hints
- remain low-pressure

Avoid:
- punishing dead ends
- harsh failure states
- impossible cryptography
- excessive complexity

--------------------------------------------------
GRADE-BASED DIFFICULTY
--------------------------------------------------

Kindergarten:
- simple symbol matching
- picture-to-letter clues
- color pattern decoding
- very simple sequences

Examples:
☀ = SUN
🐟 = FISH
A = 🔵

1st Grade:
- letter substitution
- simple directional clues
- basic matching systems

Examples:
A → D
CAT → coded word
Simple hidden-word puzzles

2nd Grade:
- word substitution
- sequencing clues
- beginner cipher chains

Examples:
Replace every A with O
Decode the hidden direction
Unscramble clue words

3rd Grade:
- simple Caesar-shift style puzzles
- vocabulary clues
- context-based decoding
- logic sequencing

Examples:
Shift letters by 1
Decode the science clue
Follow the hidden instruction

4th Grade:
- multi-step cipher clues
- paragraph/context decoding
- evidence-based logic
- STEM clue integration

Examples:
Decode the hidden experiment note
Reveal the map coordinates
Solve the coded paragraph clue

5th Grade:
- layered clue systems
- advanced logic chains
- inference-based decoding
- educational mystery sequences

Examples:
Decode the research journal
Follow multi-step coded instructions
Reveal the hidden expedition clue

--------------------------------------------------
CIPHER TYPES
--------------------------------------------------

Create multiple reusable cipher systems.

Suggested cipher/task types:
- symbol_match
- picture_substitution
- letter_substitution
- simple_shift_cipher
- word_scramble
- hidden_word
- sequence_logic
- vocabulary_decode
- clue_chain
- pattern_sequence
- directional_code
- map_coordinate_decode

IMPORTANT:
Keep puzzles:
- educational
- age-appropriate
- readable
- solvable

Avoid:
- military-grade encryption
- impossible puzzle chains
- highly abstract cryptography

--------------------------------------------------
PUZZLE DATA STRUCTURE
--------------------------------------------------

Create reusable puzzle architecture.

Each puzzle object should include:
- grade_level
- puzzle_type
- story_text
- encoded_text
- clues
- valid_answers
- optional_hint
- xp_value
- difficulty

Example:
{
  grade_level: 2,
  puzzle_type: "letter_substitution",
  story_text: "The explorer found a hidden note.",
  encoded_text: "DPU",
  clues: [
    "Each letter moves back by one."
  ],
  valid_answers: ["CAT"],
  optional_hint: "C comes before D.",
  xp_value: 15,
  difficulty: "easy"
}

Example advanced:
{
  grade_level: 5,
  puzzle_type: "clue_chain",
  story_text: "The science station left a coded instruction.",
  encoded_text: "VJG TQEM KU WPFGT VJG YCVGT",
  clues: [
    "Shift each letter backward by 2."
  ],
  valid_answers: ["THE ROCK IS UNDER THE WATER"],
  optional_hint: "Try moving letters backward in the alphabet.",
  xp_value: 35,
  difficulty: "medium"
}

--------------------------------------------------
MYSTERY ENVIRONMENTS
--------------------------------------------------

Create reusable environments:
- ancient library
- observatory
- jungle ruins
- underwater archive
- mountain temple
- hidden laboratory
- explorer camp
- signal station
- puzzle cavern

Environments should:
- reinforce mystery
- remain educational
- avoid fear/horror themes

--------------------------------------------------
KEYBOARD COACH INTEGRATION
--------------------------------------------------

Use shared Keyboard Coach overlay.

Requirements:
- highlight typed letters
- support word transitions
- finger guidance
- home-row support
- hide/show support
- reduced motion compatibility

Especially useful for:
- younger typists
- struggling students
- accessibility support

--------------------------------------------------
ROUND STRUCTURE
--------------------------------------------------

Default round:
- 5–10 puzzles
OR
- 5–8 minutes

Include:
- Start
- Pause
- Resume
- End Quest

--------------------------------------------------
HINT SYSTEM
--------------------------------------------------

Hints should feel:
- supportive
- educational
- gradual

Suggested hint progression:
1. subtle clue
2. pattern reminder
3. partial reveal
4. simplified explanation

Do NOT:
- immediately reveal answers
- shame incorrect attempts

--------------------------------------------------
FEEDBACK DESIGN
--------------------------------------------------

Correct:
- clues reveal
- parchment glows
- map unlocks
- mystery progresses
- XP awarded
- soft chime

Incorrect:
- gentle retry
- optional clue
- subtle visual cue
- no buzzer
- no harsh punishment

Avoid:
- “wrong”
- “failure”
- harsh puzzle resets

--------------------------------------------------
XP AND PROGRESSION
--------------------------------------------------

Use competency XP, not currency.

Award XP for:
- puzzle completion
- logic accuracy
- low hint usage
- vocabulary mastery
- solving chains
- improvement over previous sessions

Do not deduct XP.

Example XP:
- simple puzzle: 10 XP
- advanced puzzle: 20 XP
- clue chain completion: 25 XP
- low-hint bonus: 15 XP
- complete round: 20 XP
- new personal best: 20 XP bonus

--------------------------------------------------
SUPABASE INTEGRATION
--------------------------------------------------

Use existing logged-in user profile.
Use existing helper functions where possible:
- getUserGameProgress(userId, "cipher_quest")
- saveUserGameProgress(userId, "cipher_quest", progressData)
- awardXP(userId, "cipher_quest", amount, reason)
- calculateLevelFromXP(xp)

Save after each completed round:
- user_id
- game_key: cipher_quest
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
- mastered_puzzle_types
- mastered_vocabulary
- game_specific_stats
- updated_at

Game-specific stats may include:
- puzzles_completed
- average_hint_usage
- logic_accuracy
- decoding_speed
- environments_unlocked
- clue_chain_completion_rate
- keyboard_coach_used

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
- first_cipher_solved
- clue_chain_master
- vocabulary_decoder
- observatory_explorer
- mystery_solver_level_1
- hidden_message_expert

--------------------------------------------------
ACCESSIBILITY
--------------------------------------------------

Required:
- large readable text
- high contrast mode
- reduced motion support
- sound toggle
- mute option
- keyboard navigable menus
- scalable puzzle text
- avoid tiny symbols
- avoid time pressure for K–2

Assist options:
- simplified puzzles
- extra hints
- partial answer reveal
- larger text
- reduced motion
- Keyboard Coach always visible

Do not shame students for using assist modes.

--------------------------------------------------
SOUND DESIGN
--------------------------------------------------

Use placeholder sound hooks only.

Allowed:
- soft parchment sounds
- gentle rune chime
- calm mystery ambience
- subtle unlock sound
- soft page turns
- light magical tones

Avoid:
- dark horror sounds
- alarm sounds
- hacking sounds
- buzzer sounds
- coin sounds
- cash register sounds

Audio should feel:
- mysterious
- educational
- adventurous
- calm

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
- CipherQuestGame
- MysteryEnvironment
- CipherPuzzlePanel
- ClueBoard
- PuzzleInputPanel
- HintSystem
- QuestProgress
- RoundSummary
- useCipherQuestEngine

--------------------------------------------------
TESTING CHECKLIST
--------------------------------------------------

Verify:
1. Game loads from /gaming/cipher-quest
2. Game card appears on Gaming Hub
3. Grade selector changes puzzle complexity
4. Kindergarten uses simple symbol matching
5. 4th/5th grade uses multi-step logic chains
6. Keyboard Coach integration works
7. Typing input works reliably
8. Hint progression works correctly
9. Puzzle validation works
10. XP is awarded
11. Round summary appears
12. Progress attempts to save to Supabase
13. Game continues if Supabase save fails
14. No monetization language or coin/cash sounds exist
15. Layout works on desktop and tablet sizes
16. Assist options work or are safely stubbed
17. Reduced motion works or is safely stubbed
18. Sound toggle works or is safely stubbed
19. Puzzle readability remains strong

--------------------------------------------------
DELIVERABLE
--------------------------------------------------

Deliver:
1. Working Cipher Quest MVP
2. Reusable educational cipher engine
3. Multi-type puzzle architecture
4. Mystery environment system
5. Keyboard Coach integration
6. Accessibility support
7. Supabase persistence integration
8. Grade-scaled puzzle progression

Important:
Prioritize:
- educational mystery-solving
- readable logic progression
- calm rewarding gameplay
- maintainability
- accessibility
- reusable architecture

Over:
- impossible puzzle difficulty
- dark hacking themes
- punishment mechanics.