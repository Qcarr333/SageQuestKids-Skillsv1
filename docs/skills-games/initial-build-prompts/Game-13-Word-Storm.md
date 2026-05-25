You are working inside an existing K–5 educational web application.

Goal:
Build a new Gaming module mini-game: “Word Storm.”

This game helps K–5 students improve:
- typing fluency
- keyboard familiarity
- spelling
- vocabulary recognition
- reaction timing
- typing accuracy
- reading speed
- word decoding

Important:
Word Storm is inspired by classic falling-word typing games, but it must be:
# completely original.

Do NOT:
- reference existing typing game brands
- copy existing game visuals
- copy exact gameplay presentation
- imitate copyrighted UI/audio/art

Instead:
Create:
# a modern educational typing storm experience.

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
 /gaming/word-storm

--------------------------------------------------
GAMING HUB INTEGRATION
--------------------------------------------------

Add Word Storm as an additional game card in the Gaming Hub.

Game card:
Title: Word Storm
Description: Type words before they drift through the storm and stabilize the learning environment.
Skills: Typing fluency, spelling, vocabulary, reaction timing
Recommended grades: K–5

--------------------------------------------------
CORE GAME CONCEPT
--------------------------------------------------

Words appear in the environment and slowly drift or fall downward through themed storm environments.

Students type the words to:
- stabilize signals
- calm the storm
- activate shields
- restore balance
- clear the environment

Typing words correctly:
- removes or stabilizes them
- awards XP
- builds combo streaks
- progresses the environment

The game should feel:
- exciting
- smooth
- rewarding
- educational
- readable

NOT:
- violent
- combat-heavy
- overly stressful
- visually chaotic

--------------------------------------------------
CORE GAMEPLAY LOOP
--------------------------------------------------

1. Student selects grade level or uses Gaming Hub selected grade.
2. Word storm environment appears.
3. Words begin drifting/falling.
4. Student types visible words.
5. Correctly typed words stabilize/disappear.
6. XP and streaks are awarded.
7. Difficulty gradually increases.
8. Progress saves to Supabase after the round.

--------------------------------------------------
LOOK AND FEEL
--------------------------------------------------

Visual style:
- storm energy aesthetic
- glowing educational signals
- floating word particles
- soft environmental effects
- modern educational arcade feel
- polished and colorful
- fun for K–5 without feeling babyish

Possible storm themes:
- rainstorm
- snowstorm
- cosmic storm
- jungle mist
- digital signal storm
- underwater currents
- magical windstorm

Avoid:
- combat weapons
- enemy destruction
- explosions
- dark aggressive themes
- overstimulation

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
   - Accuracy
   - Current combo/streak
   - Storm meter
   - Sound toggle
   - Pause button

2. Main storm area:
   - Falling/drifting words
   - Environmental animations
   - Storm intensity effects
   - Combo visuals

3. Typing input area:
   - Active typed text
   - Optional target preview
   - Accuracy feedback

4. Keyboard Coach integration area:
   - Shared Keyboard Coach overlay
   - Key highlighting
   - Finger guidance
   - Home-row support

5. End-of-round summary:
   - XP earned
   - Words completed
   - Accuracy
   - Best combo
   - Vocabulary mastered
   - Typing speed
   - Level progress
   - Play again
   - Return to Gaming

--------------------------------------------------
IMPORTANT DESIGN PHILOSOPHY
--------------------------------------------------

This should feel:
# educational arcade flow.

NOT:
# punishment.

Students should:
- improve rhythm
- build fluency
- gain confidence
- gradually handle complexity

Failure should:
- encourage retry
- remain low-pressure

Avoid:
- instant harsh punishment
- impossible reaction windows
- chaotic screen overload

--------------------------------------------------
WORD MOVEMENT SYSTEM
--------------------------------------------------

Words may:
- drift downward
- float diagonally
- sway slightly
- pulse softly
- fade slowly

Movement should be:
- smooth
- readable
- predictable

Avoid:
- erratic bouncing
- teleporting
- impossible movement

--------------------------------------------------
GRADE-BASED DIFFICULTY
--------------------------------------------------

Kindergarten:
- single letters
- very short words
- large readable text
- slow falling speed
- few simultaneous words
- no timer pressure

Examples:
cat
sun
map
A
B

1st Grade:
- short sight words
- simple vocabulary
- very slow movement

Examples:
jump
tree
fish
play

2nd Grade:
- medium words
- simple academic vocabulary
- more simultaneous words

Examples:
planet
bridge
number
winter

3rd Grade:
- larger vocabulary
- sentence fragments
- grammar categories
- moderate speed

Examples:
adjective
fraction
science
follow map

4th Grade:
- advanced vocabulary
- context-based words
- faster flow
- multiple concurrent targets

Examples:
evidence
multiply
ecosystem
coordinate

5th Grade:
- academic vocabulary
- coding/science terms
- complex typing sequences
- high fluency expectations

Examples:
hypothesis
equivalent
variable
inference
algorithm

--------------------------------------------------
EDUCATIONAL MODES
--------------------------------------------------

Create multiple reusable educational modes.

Suggested modes:
- sight_words
- vocabulary
- spelling
- math_terms
- science_terms
- coding_terms
- grammar_words
- sentence_fragments
- category_filtering

Examples:
“Type only the nouns.”
“Type all multiplication words.”
“Type the science vocabulary.”

--------------------------------------------------
WORD SYSTEM
--------------------------------------------------

Create a reusable word object structure.

Each word object should include:
- grade_level
- category
- word
- speed
- movement_pattern
- xp_value
- difficulty

Example:
{
  grade_level: 2,
  category: "vocabulary",
  word: "bridge",
  speed: 1.1,
  movement_pattern: "gentle_fall",
  xp_value: 10,
  difficulty: "easy"
}

Example advanced:
{
  grade_level: 5,
  category: "science_terms",
  word: "hypothesis",
  speed: 2.2,
  movement_pattern: "diagonal_drift",
  xp_value: 20,
  difficulty: "medium"
}

--------------------------------------------------
TYPING INPUT SYSTEM
--------------------------------------------------

Typing should:
- automatically target matching visible words
- support partial matching
- visually highlight active target word
- support correction with backspace
- support smooth transitions between words

Correct typing:
- stabilizes/removes word
- creates soft visual effect
- awards XP

Incorrect typing:
- gentle correction
- no harsh punishment
- allow retry

--------------------------------------------------
COMBO/STREAK SYSTEM
--------------------------------------------------

Reward:
- consistency
- fluency
- rhythm
- improvement

NOT:
- perfectionism

Examples:
- Storm Stabilizer
- Signal Chain
- Word Flow Combo

Combo visuals:
- gentle glow increase
- environment calming
- shield activation
- constellation effects

Avoid:
- aggressive flashing
- overwhelming VFX

--------------------------------------------------
DIFFICULTY SCALING
--------------------------------------------------

Gradually increase:
- word count
- movement speed
- simultaneous words
- vocabulary complexity

Do NOT spike difficulty suddenly.

Maintain:
- readability
- fairness
- accessibility

--------------------------------------------------
KEYBOARD COACH INTEGRATION
--------------------------------------------------

Use shared Keyboard Coach overlay.

Requirements:
- highlight active target letters
- support finger movement guidance
- support word-by-word transitions
- allow hide/show
- reduced motion compatibility

Especially useful for:
- K–2 students
- struggling typists
- accessibility support

--------------------------------------------------
ROUND STRUCTURE
--------------------------------------------------

Default round:
- 60–90 seconds

Younger grades:
- slower rounds
- fewer simultaneous words

Include:
- Start
- Pause
- Resume
- End Round

--------------------------------------------------
FEEDBACK DESIGN
--------------------------------------------------

Correct:
- word stabilizes/fades
- storm calms slightly
- soft sparkle
- combo builds
- XP awarded
- gentle chime

Incorrect:
- soft visual cue
- no buzzer
- no harsh reset
- no shame language

Missed words:
- drift away softly
- storm meter rises gently
- continue gameplay

Avoid:
- instant game-over
- overwhelming punishment

--------------------------------------------------
XP AND PROGRESSION
--------------------------------------------------

Use competency XP, not currency.

Award XP for:
- correctly typed words
- combo streaks
- typing accuracy
- completing rounds
- category mastery
- improvement over previous sessions

Do not deduct XP.

Example XP:
- short word: 3 XP
- medium word: 5 XP
- advanced vocabulary: 10 XP
- combo bonus: 10 XP
- complete round: 15 XP
- high accuracy bonus: 15 XP
- new personal best: 20 XP bonus

--------------------------------------------------
SUPABASE INTEGRATION
--------------------------------------------------

Use existing logged-in user profile.
Use existing helper functions where possible:
- getUserGameProgress(userId, "word_storm")
- saveUserGameProgress(userId, "word_storm", progressData)
- awardXP(userId, "word_storm", amount, reason)
- calculateLevelFromXP(xp)

Save after each completed round:
- user_id
- game_key: word_storm
- grade_level
- xp
- level
- best_score
- total_sessions
- total_correct
- total_attempts
- accuracy
- current_difficulty
- best_combo
- mastered_categories
- mastered_words
- game_specific_stats
- updated_at

Game-specific stats may include:
- words_typed
- average_typing_speed
- combo_chain_length
- vocabulary_accuracy
- category_completion_rate
- keyboard_coach_used
- average_response_time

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
- first_storm_completed
- word_flow_master
- signal_stabilizer
- vocabulary_guardian
- typing_tempest_level_1
- combo_streak_25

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
- avoid rapid flashing
- avoid overwhelming screen clutter
- avoid time pressure for K–1

Assist options:
- slower word speed
- larger words
- simplified vocabulary
- reduced simultaneous words
- Keyboard Coach always visible
- reduced motion

Do not shame students for using assist modes.

--------------------------------------------------
SOUND DESIGN
--------------------------------------------------

Use placeholder sound hooks only.

Allowed:
- soft wind ambience
- gentle signal tone
- calm synth pulse
- light sparkle
- soft typing confirmation
- calm completion tone

Avoid:
- combat sounds
- explosions
- buzzer sounds
- coin sounds
- cash register sounds
- casino sounds

Audio should feel:
- energetic
- calm
- futuristic
- educational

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
- WordStormGame
- StormEnvironment
- FallingWord
- TypingInputPanel
- ComboMeter
- StormProgress
- RoundSummary
- useWordStormEngine

--------------------------------------------------
TESTING CHECKLIST
--------------------------------------------------

Verify:
1. Game loads from /gaming/word-storm
2. Game card appears on Gaming Hub
3. Grade selector changes vocabulary difficulty
4. Kindergarten uses simple slow words
5. 4th/5th grade uses advanced vocabulary
6. Word movement remains readable
7. Typing targeting works correctly
8. Keyboard Coach integration works
9. Combo system functions smoothly
10. XP is awarded
11. Round summary appears
12. Progress attempts to save to Supabase
13. Game continues if Supabase save fails
14. No monetization language or coin/cash sounds exist
15. Layout works on desktop and tablet sizes
16. Assist options work or are safely stubbed
17. Reduced motion works or is safely stubbed
18. Sound toggle works or is safely stubbed
19. Difficulty scaling feels gradual and fair

--------------------------------------------------
DELIVERABLE
--------------------------------------------------

Deliver:
1. Working Word Storm MVP
2. Reusable falling-word engine
3. Educational category system
4. Combo/streak system
5. Keyboard Coach integration
6. Accessibility support
7. Supabase persistence integration
8. Grade-scaled vocabulary progression

Important:
Prioritize:
- educational fluency
- readability
- calm arcade flow
- maintainability
- accessibility
- reusable architecture

Over:
- excessive difficulty
- chaotic visuals
- punishment mechanics.