You are working inside an existing K–5 educational web application.

Goal:
Build a new Gaming module mini-game: “Memory Match.”

This game helps K–5 students improve:
- memory recall
- visual recognition
- vocabulary association
- pattern recognition
- sequencing
- reading comprehension support
- mouse click precision
- focus and concentration

Important:
Memory Match is inspired by classic memory card matching games, but it must be:
# completely original.

Do NOT:
- copy copyrighted card art/styles
- imitate existing branded memory games
- reuse trademarked themes
- create casino/gambling aesthetics

Instead:
Create:
# a modern educational memory and matching experience.

Use the existing:
- Gaming Hub
- grade selector
- XP/progression system
- user profile
- Supabase helper functions
- accessibility settings
- shared game components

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
 /gaming/memory-match

--------------------------------------------------
GAMING HUB INTEGRATION
--------------------------------------------------

Add Memory Match as an additional game card in the Gaming Hub.

Game card:
Title: Memory Match
Description: Flip, discover, and connect educational matches through memory and pattern recognition.
Skills: Memory, focus, vocabulary, sequencing, visual recognition
Recommended grades: K–5

--------------------------------------------------
CORE GAME CONCEPT
--------------------------------------------------

Students flip cards to discover educational matches.

Matches may include:
- picture-to-picture
- word-to-picture
- vocabulary-to-definition
- equation-to-answer
- fraction-to-decimal
- synonym-to-word
- claim-to-evidence
- coding symbol relationships
- sequencing pairs

The game should feel:
- calm
- rewarding
- thoughtful
- educational
- polished

NOT:
- casino-like
- gambling-themed
- overly flashy
- overly childish

--------------------------------------------------
CORE GAMEPLAY LOOP
--------------------------------------------------

1. Student selects grade level or uses Gaming Hub selected grade.
2. Card grid appears.
3. Student clicks cards to reveal hidden content.
4. Student attempts to find educational matches.
5. Correct matches remain revealed.
6. XP is awarded for matches and completion.
7. Progress saves to Supabase after the round.

--------------------------------------------------
LOOK AND FEEL
--------------------------------------------------

Visual style:
- modern educational puzzle aesthetic
- soft glowing card reveals
- clean card layouts
- polished educational visuals
- colorful but readable
- calm animations
- fun for K–5 without feeling babyish

Possible themes:
- forest explorer cards
- science lab cards
- galaxy archive cards
- underwater discovery cards
- coding station cards
- ancient library cards

Avoid:
- casino visuals
- slot-machine aesthetics
- realistic poker cards
- gambling themes
- overstimulation

No:
- coins
- gems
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
   - Matches completed
   - Accuracy
   - Sound toggle
   - Pause button

2. Main card area:
   - Card grid
   - Flip animations
   - Match indicators
   - Combo/progress effects

3. Instruction panel:
   - Current educational category
   - Example:
     “Match the vocabulary words to their definitions.”
     “Match the fractions to their decimal forms.”

4. Optional assist area:
   - Hint button
   - Simplified mode
   - Reduced card count mode

5. End-of-round summary:
   - XP earned
   - Matches completed
   - Accuracy
   - Memory streak
   - Educational mastery
   - Level progress
   - Play again
   - Return to Gaming

--------------------------------------------------
IMPORTANT DESIGN PHILOSOPHY
--------------------------------------------------

The focus is:
# educational association and memory.

NOT:
# speed pressure.

Students should:
- think carefully
- recognize patterns
- improve recall
- build confidence

Failure should:
- encourage retry
- remain low-pressure

Avoid:
- harsh timers
- aggressive penalties
- gambling-style excitement loops

--------------------------------------------------
CARD TYPES
--------------------------------------------------

Support multiple educational relationship types.

Suggested card pair systems:
- image_to_image
- word_to_image
- word_to_definition
- equation_to_answer
- synonym_pair
- antonym_pair
- fraction_decimal_pair
- sentence_completion_pair
- coding_symbol_pair
- claim_evidence_pair
- sequence_pair

--------------------------------------------------
GRADE-BASED DIFFICULTY
--------------------------------------------------

Kindergarten:
- picture matching
- shape matching
- color matching
- letter matching
- small card counts
- large cards

Examples:
A ↔ A
cat picture ↔ cat picture
triangle ↔ triangle

1st Grade:
- simple sight words
- picture-to-word matching
- beginning sounds

Examples:
dog ↔ dog picture
sun ↔ sun picture

2nd Grade:
- vocabulary
- equation matching
- simple definitions
- sequencing pairs

Examples:
5 + 2 ↔ 7
noun ↔ person place thing

3rd Grade:
- multiplication pairs
- grammar relationships
- science vocabulary
- context clues

Examples:
6 × 7 ↔ 42
evaporation ↔ water turning into vapor

4th Grade:
- fractions/decimals
- paragraph concepts
- evidence matching
- advanced vocabulary

Examples:
1/2 ↔ 0.5
claim ↔ supporting evidence

5th Grade:
- academic vocabulary
- coding logic
- inference relationships
- STEM terminology

Examples:
variable ↔ stores changing value
hypothesis ↔ scientific prediction

--------------------------------------------------
CARD DATA STRUCTURE
--------------------------------------------------

Create reusable card pair architecture.

Each pair object should include:
- grade_level
- category
- pair_type
- card_a
- card_b
- xp_value
- difficulty

Example:
{
  grade_level: 2,
  category: "math",
  pair_type: "equation_to_answer",
  card_a: "5 + 2",
  card_b: "7",
  xp_value: 10,
  difficulty: "easy"
}

Example advanced:
{
  grade_level: 5,
  category: "science",
  pair_type: "word_to_definition",
  card_a: "hypothesis",
  card_b: "A scientific prediction based on evidence",
  xp_value: 20,
  difficulty: "medium"
}

--------------------------------------------------
CARD GRID SYSTEM
--------------------------------------------------

Grid size should scale by grade/difficulty.

Suggested:
Kindergarten:
- 2x2
- 2x3

1st–2nd:
- 3x4

3rd–5th:
- 4x4
- 5x4
- 6x4 optional later

Cards should:
- remain readable
- support touch/mouse
- scale responsively

--------------------------------------------------
CARD INTERACTION
--------------------------------------------------

Support:
- mouse clicks
- touch taps
- keyboard navigation optional

Card behavior:
- flip smoothly
- reveal clearly
- remain readable
- highlight successful matches

Avoid:
- rapid flashy animations
- overly fast flips
- tiny text/cards

--------------------------------------------------
MATCH FEEDBACK
--------------------------------------------------

Correct match:
- cards glow softly
- gentle sparkle
- educational explanation optional
- XP awarded
- combo increases

Incorrect match:
- cards flip back gently
- subtle cue
- no buzzer
- no harsh penalty

Optional:
- delayed flip-back timing
- educational hint system

--------------------------------------------------
OLDER STUDENT ENGAGEMENT
--------------------------------------------------

IMPORTANT:
Do NOT make this feel “babyish.”

For older students:
- use more advanced educational relationships
- use cleaner UI
- use sophisticated themes
- use achievement systems
- include combo/memory streaks

The mechanic remains the same.
The educational layer evolves.

--------------------------------------------------
COMBO/STREAK SYSTEM
--------------------------------------------------

Reward:
- consecutive correct matches
- efficient recall
- low mistake count

Examples:
- Memory Chain
- Recall Streak
- Pattern Master

Avoid:
- overhyped arcade intensity

--------------------------------------------------
ROUND STRUCTURE
--------------------------------------------------

Default round:
- complete all matches in board

Optional later:
- challenge boards
- timed mastery mode
- sequence memory mode

Include:
- Start
- Pause
- Resume
- End Round

--------------------------------------------------
XP AND PROGRESSION
--------------------------------------------------

Use competency XP, not currency.

Award XP for:
- correct matches
- low mistake count
- board completion
- educational mastery
- combo streaks
- improvement over previous rounds

Do not deduct XP.

Example XP:
- simple match: 5 XP
- advanced match: 10 XP
- complete board: 20 XP
- low mistake bonus: 15 XP
- combo streak bonus: 10 XP
- new personal best: 20 XP bonus

--------------------------------------------------
SUPABASE INTEGRATION
--------------------------------------------------

Use existing logged-in user profile.
Use existing helper functions where possible:
- getUserGameProgress(userId, "memory_match")
- saveUserGameProgress(userId, "memory_match", progressData)
- awardXP(userId, "memory_match", amount, reason)
- calculateLevelFromXP(xp)

Save after each completed round:
- user_id
- game_key: memory_match
- grade_level
- xp
- level
- best_score
- total_sessions
- total_matches
- total_attempts
- accuracy
- current_difficulty
- best_streak
- mastered_categories
- mastered_pair_types
- game_specific_stats
- updated_at

Game-specific stats may include:
- average_completion_time
- combo_chain_length
- memory_accuracy
- categories_completed
- hint_usage
- assist_mode_used
- average_attempts_per_match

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
- first_match_board_completed
- memory_chain_master
- vocabulary_connector
- fraction_match_expert
- recall_guardian
- memory_master_level_1

--------------------------------------------------
ACCESSIBILITY
--------------------------------------------------

Required:
- large readable text
- high contrast mode
- reduced motion support
- sound toggle
- mute option
- touch-friendly cards
- scalable card sizes
- avoid tiny text
- avoid time pressure for K–2

Assist options:
- reduced card count
- larger cards
- longer reveal time
- simplified educational categories
- optional hints
- reduced motion

Do not shame students for using assist modes.

--------------------------------------------------
SOUND DESIGN
--------------------------------------------------

Use placeholder sound hooks only.

Allowed:
- soft card flip
- gentle sparkle tone
- calm confirmation tone
- subtle ambient music
- light puzzle completion sound

Avoid:
- casino sounds
- slot-machine sounds
- loud buzzer sounds
- coin sounds
- cash register sounds

Audio should feel:
- calm
- thoughtful
- rewarding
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
- MemoryMatchGame
- CardGrid
- MatchCard
- MatchPairEngine
- MatchInstructionPanel
- ComboTracker
- RoundSummary
- useMemoryMatchEngine

--------------------------------------------------
TESTING CHECKLIST
--------------------------------------------------

Verify:
1. Game loads from /gaming/memory-match
2. Game card appears on Gaming Hub
3. Grade selector changes educational complexity
4. Kindergarten uses simple image/shape matching
5. 4th/5th grade uses advanced educational relationships
6. Card flipping works smoothly
7. Match detection works correctly
8. Mouse/touch interaction works reliably
9. Combo/streak system functions
10. XP is awarded
11. Round summary appears
12. Progress attempts to save to Supabase
13. Game continues if Supabase save fails
14. No monetization language or coin/cash sounds exist
15. Layout works on desktop and tablet sizes
16. Assist options work or are safely stubbed
17. Reduced motion works or is safely stubbed
18. Sound toggle works or is safely stubbed
19. Card readability remains strong across devices

--------------------------------------------------
DELIVERABLE
--------------------------------------------------

Deliver:
1. Working Memory Match MVP
2. Reusable educational matching engine
3. Grade-scaled educational card system
4. Combo/streak system
5. Accessibility support
6. Supabase persistence integration
7. Responsive card-grid architecture

Important:
Prioritize:
- educational association
- readability
- calm rewarding gameplay
- maintainability
- accessibility
- reusable architecture

Over:
- flashy arcade behavior
- gambling-style reward loops
- excessive visual complexity.