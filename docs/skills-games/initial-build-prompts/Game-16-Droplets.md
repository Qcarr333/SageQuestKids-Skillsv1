You are working inside an existing K–5 educational web application.

Goal:
Build a new Gaming module mini-game: “Droplets.”

This game helps K–5 students improve:
- typing fluency
- spelling
- phonics
- keyboard familiarity
- word formation
- typing rhythm
- reading confidence
- letter sequencing

Important:
Droplets is inspired by progressive typing and falling-letter mechanics, but it must be:
# completely original.

Do NOT:
- copy existing typing game branding
- imitate copyrighted visual styles
- recreate exact falling-word mechanics from other products
- use combat-heavy themes

Instead:
Create:
# a calm educational rain-and-word formation experience.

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
 /gaming/droplets

--------------------------------------------------
GAMING HUB INTEGRATION
--------------------------------------------------

Add Droplets as an additional game card in the Gaming Hub.

Game card:
Title: Droplets
Description: Type falling letters before they reach the ground and watch completed words come together through rain-powered learning.
Skills: Typing, spelling, phonics, word formation, sequencing
Recommended grades: K–5

--------------------------------------------------
CORE GAME CONCEPT
--------------------------------------------------

Letters appear individually inside animated raindrops.

As students type the letters correctly:
- the droplets stop/freeze softly
- completed letters remain visible
- letters magnetize together
- the full word forms visually
- the word is spoken aloud (placeholder hook)
- the storm calms slightly
- XP is awarded

This game focuses on:
# progressive word formation.

Students visually experience:
- letter order
- word construction
- spelling progression
- typing sequencing

The game should feel:
- calming
- rewarding
- magical
- educational
- smooth

NOT:
- stressful
- combat-focused
- visually overwhelming
- punishment-heavy

--------------------------------------------------
CORE GAMEPLAY LOOP
--------------------------------------------------

1. Student selects grade level or uses Gaming Hub selected grade.
2. Rain environment appears.
3. A word is selected.
4. Letters fall one-by-one inside droplets.
5. Student types the correct letters in order.
6. Correct letters stabilize.
7. The completed word forms visually.
8. Word pronunciation/audio hook triggers.
9. XP is awarded.
10. Progress saves to Supabase after the round.

--------------------------------------------------
LOOK AND FEEL
--------------------------------------------------

Visual style:
- gentle rainfall
- glowing raindrops
- soft environmental lighting
- calm educational atmosphere
- polished and colorful
- smooth visual transitions
- magical word formation effects
- fun for K–5 without feeling babyish

Possible themes:
- rainforest
- nighttime city rain
- magical storm
- cloud garden
- underwater bubbles
- glowing science rain
- fantasy drizzle
- neon mist

Avoid:
- violent storms
- lightning overload
- chaotic effects
- destruction themes
- combat systems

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
   - Current streak
   - Rain meter/progress
   - Sound toggle
   - Pause button

2. Main rainfall area:
   - Falling droplets
   - Stabilized letters
   - Word formation area
   - Environmental animations

3. Typing input area:
   - Active target letter
   - Current word progress
   - Optional pronunciation button placeholder

4. Keyboard Coach integration area:
   - Shared Keyboard Coach overlay
   - Finger guidance
   - Home-row visualization
   - Target key highlighting

5. End-of-round summary:
   - XP earned
   - Words completed
   - Accuracy
   - Best streak
   - Typing fluency
   - Vocabulary mastered
   - Level progress
   - Play again
   - Return to Gaming

--------------------------------------------------
IMPORTANT DESIGN PHILOSOPHY
--------------------------------------------------

The focus is:
# educational word construction.

NOT:
# speed punishment.

Students should:
- visually understand spelling
- build typing confidence
- connect sounds and words
- improve sequencing
- experience satisfying completion moments

Failure should:
- encourage retry
- remain low-pressure
- avoid anxiety

Avoid:
- harsh timers
- instant game-over
- buzzer sounds
- punishing resets

--------------------------------------------------
LETTER DROP SYSTEM
--------------------------------------------------

Each word is introduced:
# one letter at a time.

Example:
Word = ANT

1st droplet:
A

Student types A
→ droplet stabilizes softly

2nd droplet:
N

Student types N
→ stabilizes

3rd droplet:
T

Student types T
→ all letters magnetize together
→ ANT forms visually
→ optional pronunciation hook triggers

This:
# progressive construction mechanic
is one of the MOST important features.

--------------------------------------------------
WORD FORMATION SYSTEM
--------------------------------------------------

Completed letters should:
- remain visible
- float gently
- magnetize together after completion
- align smoothly into completed word form

This creates:
- readability
- satisfaction
- visual synthesis
- educational reinforcement

Avoid:
- abrupt disappearance
- harsh visual resets

--------------------------------------------------
GRADE-BASED DIFFICULTY
--------------------------------------------------

Kindergarten:
- single letters
- 2–3 letter words
- very slow droplets
- one droplet at a time
- phonics-focused

Examples:
cat
sun
dog
map

1st Grade:
- 3–4 letter words
- beginner sight words
- slow multi-letter pacing

Examples:
tree
play
fish
book

2nd Grade:
- 4–6 letter words
- vocabulary words
- multiple active droplets possible

Examples:
bridge
planet
winter

3rd Grade:
- larger vocabulary
- moderate pacing
- simultaneous droplet sequences
- grammar categories

Examples:
fraction
science
adjective

4th Grade:
- academic vocabulary
- longer spelling sequences
- faster rain pacing

Examples:
evidence
ecosystem
multiply

5th Grade:
- advanced vocabulary
- coding/science terms
- multi-word phrase mode optional
- stronger fluency requirements

Examples:
hypothesis
equivalent
algorithm
coordinate

--------------------------------------------------
EDUCATIONAL MODES
--------------------------------------------------

Create reusable educational categories.

Suggested modes:
- phonics
- sight_words
- spelling
- vocabulary
- science_terms
- math_terms
- coding_terms
- grammar_words
- sentence_fragments

Examples:
- Type the animal words
- Complete the science vocabulary
- Build the coding terms

--------------------------------------------------
WORD DATA STRUCTURE
--------------------------------------------------

Create reusable word architecture.

Each word object should include:
- grade_level
- category
- word
- letter_speed
- droplet_spacing
- xp_value
- difficulty

Example:
{
  grade_level: 1,
  category: "sight_words",
  word: "fish",
  letter_speed: 1.0,
  droplet_spacing: 1400,
  xp_value: 10,
  difficulty: "easy"
}

Example advanced:
{
  grade_level: 5,
  category: "science_terms",
  word: "hypothesis",
  letter_speed: 2.2,
  droplet_spacing: 800,
  xp_value: 20,
  difficulty: "medium"
}

--------------------------------------------------
MULTI-DROPLET SYSTEM
--------------------------------------------------

IMPORTANT:
Difficulty should scale naturally.

Kindergarten:
- single active droplet

Older grades:
- multiple droplets may coexist
- overlapping letter timing
- multiple word chains

Maintain:
- readability
- fairness
- educational pacing

Avoid:
- screen overload
- impossible reaction windows

--------------------------------------------------
KEYBOARD COACH INTEGRATION
--------------------------------------------------

Use shared Keyboard Coach overlay.

Requirements:
- highlight active target key
- support finger guidance
- support word transitions
- show home-row movement
- hide/show support
- reduced motion compatibility

Especially useful for:
- younger students
- struggling typists
- accessibility support

--------------------------------------------------
WORD AUDIO SYSTEM
--------------------------------------------------

When a word completes:
- trigger optional pronunciation hook

Examples:
- “ant”
- “bridge”
- “planet”

For MVP:
- use placeholder hooks only
- do NOT build full TTS engine initially

Audio should reinforce:
- phonics
- vocabulary
- reading confidence

--------------------------------------------------
ROUND STRUCTURE
--------------------------------------------------

Default round:
- 60–90 seconds
OR
- target number of completed words

Include:
- Start
- Pause
- Resume
- End Round

--------------------------------------------------
FEEDBACK DESIGN
--------------------------------------------------

Correct:
- droplet stabilizes
- letter glows softly
- completed word forms
- soft sparkle
- rain calms slightly
- XP awarded
- gentle chime

Incorrect:
- subtle cue
- allow retry
- no buzzer
- no harsh punishment

Missed letters:
- droplet reaches ground softly
- gentle splash effect
- continue gameplay
- no harsh reset

Avoid:
- dramatic failure effects
- punishment-heavy systems

--------------------------------------------------
COMBO/STREAK SYSTEM
--------------------------------------------------

Reward:
- rhythm
- consistency
- improvement
- word completion

Examples:
- Rain Rhythm
- Word Flow
- Droplet Chain

Combo visuals:
- soft glow increase
- calmer rain
- environmental blooms
- cloud clearing effects

Avoid:
- aggressive arcade visuals

--------------------------------------------------
XP AND PROGRESSION
--------------------------------------------------

Use competency XP, not currency.

Award XP for:
- completed words
- typing accuracy
- combo streaks
- category mastery
- phonics mastery
- improvement over previous sessions

Do not deduct XP.

Example XP:
- short word: 5 XP
- medium word: 10 XP
- advanced vocabulary: 15 XP
- combo bonus: 10 XP
- complete round: 20 XP
- high accuracy bonus: 15 XP
- new personal best: 20 XP bonus

--------------------------------------------------
SUPABASE INTEGRATION
--------------------------------------------------

Use existing logged-in user profile.
Use existing helper functions where possible:
- getUserGameProgress(userId, "droplets")
- saveUserGameProgress(userId, "droplets", progressData)
- awardXP(userId, "droplets", amount, reason)
- calculateLevelFromXP(xp)

Save after each completed round:
- user_id
- game_key: droplets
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
- mastered_categories
- mastered_words
- game_specific_stats
- updated_at

Game-specific stats may include:
- words_completed
- typing_speed
- phonics_accuracy
- combo_chain_length
- average_response_time
- keyboard_coach_used
- pronunciation_plays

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
- first_word_completed
- rain_reader
- phonics_explorer
- droplet_chain_master
- vocabulary_rainkeeper
- droplets_master_level_1

--------------------------------------------------
ACCESSIBILITY
--------------------------------------------------

Required:
- large readable letters
- high contrast mode
- reduced motion support
- sound toggle
- mute option
- avoid rapid flashing
- avoid overwhelming screen clutter
- avoid time pressure for K–1

Assist options:
- slower droplets
- larger droplets
- simplified vocabulary
- reduced simultaneous droplets
- Keyboard Coach always visible
- reduced motion

Do not shame students for using assist modes.

--------------------------------------------------
SOUND DESIGN
--------------------------------------------------

Use placeholder sound hooks only.

Allowed:
- soft rain ambience
- gentle droplet sound
- soft sparkle tone
- calm word completion chime
- subtle environmental ambience

Avoid:
- thunder overload
- harsh storm sounds
- combat sounds
- buzzer sounds
- coin sounds
- cash register sounds

Audio should feel:
- calming
- magical
- educational
- rhythmic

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
- DropletsGame
- RainEnvironment
- FallingDroplet
- WordFormationArea
- TypingInputPanel
- RainProgress
- ComboTracker
- RoundSummary
- useDropletsEngine

--------------------------------------------------
TESTING CHECKLIST
--------------------------------------------------

Verify:
1. Game loads from /gaming/droplets
2. Game card appears on Gaming Hub
3. Grade selector changes vocabulary difficulty
4. Kindergarten uses single slow droplets
5. 4th/5th grade uses advanced vocabulary and multiple droplets
6. Word formation animation works smoothly
7. Droplet timing feels fair
8. Keyboard Coach integration works
9. Word completion triggers correctly
10. XP is awarded
11. Round summary appears
12. Progress attempts to save to Supabase
13. Game continues if Supabase save fails
14. No monetization language or coin/cash sounds exist
15. Layout works on desktop and tablet sizes
16. Assist options work or are safely stubbed
17. Reduced motion works or is safely stubbed
18. Sound toggle works or is safely stubbed
19. Letter readability remains strong
20. Word pronunciation hooks trigger safely or are stubbed

--------------------------------------------------
DELIVERABLE
--------------------------------------------------

Deliver:
1. Working Droplets MVP
2. Progressive letter-droplet engine
3. Word formation animation system
4. Educational category system
5. Keyboard Coach integration
6. Accessibility support
7. Supabase persistence integration
8. Grade-scaled vocabulary progression

Important:
Prioritize:
- educational word construction
- calm rewarding pacing
- readability
- maintainability
- accessibility
- reusable architecture

Over:
- excessive difficulty
- chaotic visuals
- punishment mechanics.