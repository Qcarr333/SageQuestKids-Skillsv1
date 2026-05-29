You are working inside an existing K–5 educational web application.

Goal:
Build a new Gaming module mini-game: “Word Builder Farm.”

This game helps K–5 students improve keyboarding, spelling, vocabulary, phonics, sight word recognition, and typed word construction.

Important:
Use the existing Gaming Hub, grade selector, XP/progression system, user profile, Supabase helper functions, accessibility settings, and shared game components where available.

Do not create:
- a new authentication system
- a new profile system
- monetization
- coins
- gems
- cash sounds
- store/shop features
- public leaderboards
- chat/messaging

Game route:
Create or complete the page:
 /gaming/word-builder-farm

Gaming Hub integration:
Add Word Builder Farm as an additional game card in the Gaming Hub.

Game card:
Title: Word Builder Farm
Description: Build words by typing letters in the right order and helping the farm grow.
Skills: Keyboarding, spelling, phonics, sight words, vocabulary
Recommended grades: K–5

Core game concept:
Students help a friendly farm grow by typing letters or words correctly.

Animals bring letter tiles, word parts, or vocabulary prompts. The student types the correct letters or full word to build farm items such as:
- garden rows
- barns
- fences
- apple trees
- flower beds
- animal homes

The game should feel calm, rewarding, and educational, not frantic.

Core loop:
1. Student selects grade level or uses Gaming Hub selected grade.
2. A farm task appears.
3. An animal brings a letter, sound, word, or clue.
4. Student types the correct answer.
5. Correct answers add visual progress to the farm.
6. Incorrect answers give gentle support and allow retry.
7. XP is awarded for progress and completion.
8. Round summary saves progress to Supabase.

Look and feel:
- Friendly farm / garden theme
- Bright daytime colors
- Soft green fields, sky blue, warm barn red, sunflower yellow, soft brown paths
- Clean and modern, not overly babyish
- Rounded UI panels
- Large readable text
- Fun for K–5
- Avoid clutter
- Avoid overstimulation
- No coins, gems, money, stores, purchases, or cash-register visuals

Suggested visual progression:
- Correct letters plant seeds
- Correct words grow plants
- Completed word builds a farm object
- Completed round improves the farm scene
- Older grades can unlock more mature-looking farm areas such as greenhouse, orchard, workshop, market board without using money/sales concepts

Do NOT use cash register, selling, shopping, or farm-market monetization themes.

Screen layout:
1. Top bar:
   - Back to Gaming button
   - Game title
   - Grade level
   - XP earned this round
   - Streak
   - Accuracy
   - Sound toggle
   - Pause button

2. Main farm scene:
   - Farm progress area
   - Animal helper
   - Current word/task display
   - Visual progress as word is built

3. Typing area:
   - Typed input field
   - Letter slots
   - Optional word clue
   - Optional image/picture clue for younger grades

4. Keyboard support area:
   - On-screen keyboard
   - Highlight target key
   - Highlight home row A S D F J K L ;
   - Show hand placement guidance
   - Allow hiding keyboard guide for older/advanced users

5. End-of-round summary:
   - XP earned
   - Words completed
   - Accuracy
   - Best streak
   - New mastered words or keys
   - Level progress
   - Play again
   - Return to Gaming

On-screen keyboard:
Use the shared VisualKeyboard component if available.

Requirements:
- Standard QWERTY layout
- Highlight current target key
- Highlight home row
- Show basic finger guidance where available
- Support “show/hide keyboard guide”
- Default to visible for K–2
- Optional/collapsible for grades 3–5

Keyboarding guidance:
For single-letter or letter-by-letter tasks:
- Show the next target letter
- Highlight the target key
- Give short guidance such as:
  “Use your left index finger for F”
  “Return to home row”
  “Find the next letter”

Do not overload the child with too much text.

Grade-based difficulty:

Kindergarten:
- Single letters
- Match uppercase/lowercase
- Beginning sounds
- Very short CVC words with support
- Picture clues
- Large letters
- No timer by default
- Keyboard guide always visible

Examples:
A
M
S
cat
sun

1st Grade:
- CVC words
- Simple sight words
- Beginning and ending sounds
- Type missing letter
- Type full short word
- Picture clues still available

Examples:
dog
map
run
the
and

2nd Grade:
- Sight words
- Simple spelling words
- Word families
- Nouns/verbs
- Short vocabulary definitions

Examples:
friend
jump
because
playful
garden

3rd Grade:
- Vocabulary words
- Prefix/suffix introduction
- Compound words
- Short definition clues
- Optional time challenge

Examples:
planet
helper
replay
sunlight
multiply

4th Grade:
- Longer vocabulary words
- Academic vocabulary
- Grammar-linked word building
- Prefix, suffix, root word work
- Spelling from definition/context clue

Examples:
estimate
fraction
adjective
compare
evidence

5th Grade:
- Academic vocabulary
- Morphology: prefix/root/suffix
- Context clue typing
- Domain vocabulary from reading/math/coding
- Longer words and phrases

Examples:
inference
variable
decimal
conclusion
responsibility

Game modes:
Create a flexible task system so new word-building activities can be added later.

Suggested task types:
- type_letter
- type_missing_letter
- type_full_word
- match_sound_to_letter
- build_cvc_word
- build_sight_word
- type_from_definition
- type_from_context_clue
- build_prefix_root_suffix

Each task object should include:
- grade_level
- task_type
- instruction
- prompt
- answer
- clue
- image_clue optional
- letter_sequence optional
- xp_value
- difficulty

Example task:
{
  grade_level: 2,
  task_type: "type_full_word",
  instruction: "Type the word the sheep brought to the garden.",
  prompt: "friend",
  answer: "friend",
  clue: "A person you like and spend time with.",
  xp_value: 15,
  difficulty: "easy"
}

Example older-grade task:
{
  grade_level: 5,
  task_type: "type_from_context_clue",
  instruction: "Type the vocabulary word that best completes the sentence.",
  prompt: "The detective used the clue as _____ to support her idea.",
  answer: "evidence",
  clue: "Information that supports a claim.",
  xp_value: 25,
  difficulty: "medium"
}

Round structure:
- Default round length: 8 tasks or 60 seconds, whichever is easier to implement cleanly
- Kindergarten should use task-count rounds, not timed rounds by default
- Older grades may optionally use timed challenge mode
- Include Start, Pause, Resume, End Round

Input behavior:
- Student types into focused input area
- Backspace works
- Enter submits when full word is typed
- For letter-by-letter mode, correct letters can fill slots automatically
- Incorrect keypress should gently shake or highlight the current slot
- Do not clear the full word harshly after one mistake
- Allow retry

Feedback:
Correct:
- plant grows
- animal celebrates gently
- soft chime
- word slot fills
- farm object builds

Incorrect:
- gentle “Try again”
- highlight the correct keyboard area if appropriate
- no buzzer
- no loss of XP
- no shame language

XP and progression:
Use competency XP, not currency.

Award XP for:
- Correct letter
- Correct word
- Completing a task
- Completing a round
- High accuracy
- New personal best
- Mastering a word or key
- Improvement over previous score

Do not deduct XP.

Example XP:
- Correct letter: 1 XP
- Correct missing letter: 2 XP
- Correct full word: 5 XP
- Definition/context clue: 8 XP
- Complete round: 15 XP
- Accuracy above 80%: 15 XP bonus
- New personal best: 20 XP bonus

Supabase integration:
Use existing logged-in user profile.
Use existing helper functions where possible:
- getUserGameProgress(userId, "word_builder_farm")
- saveUserGameProgress(userId, "word_builder_farm", progressData)
- awardXP(userId, "word_builder_farm", amount, reason)
- calculateLevelFromXP(xp)

Save after each completed round:
- user_id
- game_key: word_builder_farm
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
- game_specific_stats
- updated_at

Game-specific stats may include:
- words_completed
- letters_typed_correctly
- missed_letters
- mastered_word_families
- vocabulary_words_practiced
- keyboard_guide_used
- average_response_time

Use safe Supabase upsert patterns.
If Supabase save fails:
- Continue locally
- Show quiet message: “Progress will sync when available”
- Do not crash

Achievements:
Use existing achievement helper if available.

Suggested achievements:
- first_word_built
- five_words_in_a_row
- home_row_helper
- farm_builder_level_1
- vocabulary_grower

Accessibility:
- Large readable text
- High contrast
- Reduced motion support
- Sound toggle
- Mute option
- Keyboard navigable menus
- Clear instructions
- No rapid flashing
- No tiny targets
- Avoid time pressure for K–1
- Allow keyboard guide to stay visible
- Provide visual feedback without relying only on sound

Sound:
Use placeholder sound hooks only.

Allowed sounds:
- soft chime
- gentle pop
- page flip
- soft nature tone
- calm completion tone
- light whoosh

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
- Use existing project structure
- Use React/Next.js patterns if app uses React/Next
- Use TypeScript if app uses TypeScript
- Use Tailwind or existing styling system if used
- Reuse shared components where practical
- Avoid unnecessary dependencies
- Do not build a complex game engine
- Keep code modular and easy to extend

Create reusable components:
- WordBuilderFarmGame
- FarmScene
- AnimalHelper
- WordTaskPanel
- LetterSlots
- VisualKeyboard if not already shared
- HandPlacementGuide if not already shared
- RoundSummary

Testing checklist:
Verify:
1. Game loads from /gaming/word-builder-farm
2. Game card appears on Gaming Hub
3. Grade selector changes word/task difficulty
4. Kindergarten uses letters/simple words with strong support
5. 4th/5th grade uses vocabulary/context/morphology tasks
6. On-screen keyboard highlights target keys
7. Home row guidance appears
8. Correct answers build farm progress
9. Incorrect answers allow retry gently
10. XP is awarded
11. Round summary appears
12. Progress attempts to save to Supabase
13. Game continues if Supabase save fails
14. No monetization language or coin/cash sounds exist
15. Layout works on desktop and tablet sizes
16. Sound toggle works or is safely stubbed
17. Reduced motion works or is safely stubbed

Deliverable:
A working MVP of Word Builder Farm that plugs into the Gaming Hub, supports grade-adjusted word-building tasks, includes keyboard guidance, saves progress through Supabase, and follows the child-safe design rules of the platform.