You are working inside an existing K–5 educational web application.

Goal:
Build a new Gaming module mini-game: “Math Key Quest.”

This game helps K–5 students improve keyboarding, number-row familiarity, math fact fluency, typed answer entry, symbol recognition, accuracy, and confidence using the keyboard for math tasks.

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
 /gaming/math-key-quest

Gaming Hub integration:
Add Math Key Quest as an additional game card in the Gaming Hub.

Game card:
Title: Math Key Quest
Description: Solve math challenges by typing answers and using number keys with confidence.
Skills: Keyboarding, number row, math facts, symbols, accuracy
Recommended grades: K–5

Core game concept:
Students guide a character through a quest by solving math prompts and typing the answer on the keyboard.

Each correct typed answer helps the character move forward, unlock a bridge, open a gate, light a path, repair a machine, or reveal the next step in the quest.

The game should feel like an adventure puzzle, not a worksheet.

Core loop:
1. Student selects grade level or uses Gaming Hub selected grade.
2. A math challenge appears.
3. Student types the answer using the keyboard.
4. The on-screen keyboard highlights helpful number/symbol keys.
5. Correct answers move the quest forward.
6. Incorrect answers give gentle hints and allow retry.
7. XP is awarded for progress and completion.
8. Round summary saves progress to Supabase.

Look and feel:
- Adventure quest theme
- Can use ruins, forest path, space station, crystal cave, or puzzle temple style
- Clean, colorful, modern
- Fun for K–5 without feeling babyish
- Large readable math prompts
- Rounded UI panels
- Soft animations
- Avoid clutter
- Avoid overstimulation
- No coins, gems, store, shop, purchases, or cash visuals
- No cash register or coin sounds

Suggested visual progression:
- Correct answer lights a stepping stone
- Correct answer opens a gate
- Correct answer builds a bridge
- Correct answer powers a friendly robot
- Correct answer reveals a map path
- Completed round advances the quest scene

Do NOT use treasure, money, shopping, cash, or coin-based reward themes.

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

2. Main quest scene:
   - Character or path progress
   - Current challenge
   - Visual quest object being completed

3. Math answer area:
   - Math prompt
   - Typed answer field
   - Optional hint area
   - Optional step support for younger students or difficulty assist

4. Keyboard support area:
   - On-screen keyboard
   - Highlight number-row keys
   - Highlight target digits when possible
   - Highlight math symbol keys when relevant
   - Home row reminder available but less prominent than number guidance

5. End-of-round summary:
   - XP earned
   - Problems completed
   - Accuracy
   - Best streak
   - New mastered math facts or keys
   - Level progress
   - Play again
   - Return to Gaming

On-screen keyboard:
Use the shared VisualKeyboard component if available.

Requirements:
- Standard QWERTY layout
- Number row visible and emphasized
- Highlight digits needed for the answer
- Highlight symbols when relevant:
  - plus
  - minus
  - equals
  - decimal point
  - slash for fractions if used
- Show simple number-row guidance:
  “Use the number row to type your answer.”
  “Find 7 near the top of the keyboard.”
- Allow show/hide keyboard guide
- Default visible for K–3
- Optional/collapsible for 4th–5th grade

Keyboarding guidance:
For typed numeric answers:
- Highlight next needed digit
- Support multi-digit answers
- Support backspace
- Support Enter to submit
- Provide gentle correction
- Do not punish one wrong key harshly

Grade-based difficulty:

Kindergarten:
- Number recognition
- Count objects and type the number
- Match numerals
- Answers 0–10
- Large prompts
- No timer by default
- Keyboard guide always visible

Examples:
Count 3 stars → type 3
What number is shown? 5
Which comes next: 1, 2, 3, __

1st Grade:
- Addition/subtraction within 20
- Missing numbers
- Simple counting patterns
- Type one- or two-digit answers

Examples:
4 + 3 = __
9 - 2 = __
10 + 5 = __

2nd Grade:
- Addition/subtraction within 100
- Place value basics
- Even/odd
- Simple skip counting

Examples:
24 + 8 = __
45 - 10 = __
What is the tens digit in 63?

3rd Grade:
- Multiplication/division facts
- Addition/subtraction review
- Basic fractions as concepts
- Simple word problem answers

Examples:
7 x 4 = __
36 ÷ 6 = __
What is half of 10?

4th Grade:
- Multi-digit multiplication/division
- Fractions
- Decimals
- Rounding
- Multi-step problems

Examples:
12 x 8 = __
3/4 = __ out of 4 parts
Round 347 to the nearest ten

5th Grade:
- Decimals
- Fractions
- Percent basics
- Variables
- Order of operations basics
- Multi-step word problems

Examples:
0.5 + 0.25 = __
3 x n = 21, n = __
25% of 100 = __
8 + 2 x 3 = __

Game modes:
Create a flexible task system so additional math challenge types can be added later.

Suggested task types:
- type_number
- count_and_type
- addition
- subtraction
- multiplication
- division
- missing_number
- place_value
- fraction_answer
- decimal_answer
- variable_answer
- order_of_operations
- word_problem_number_answer

Each task object should include:
- grade_level
- task_type
- instruction
- prompt
- answer
- hint
- allowed_inputs
- xp_value
- difficulty
- visual_support optional

Example task:
{
  grade_level: 2,
  task_type: "addition",
  instruction: "Type the answer to open the bridge.",
  prompt: "24 + 8 = ?",
  answer: "32",
  hint: "Add 24 and 8. Try making 30 first.",
  allowed_inputs: ["0","1","2","3","4","5","6","7","8","9"],
  xp_value: 15,
  difficulty: "easy"
}

Example older-grade task:
{
  grade_level: 5,
  task_type: "variable_answer",
  instruction: "Solve for n to power the gate.",
  prompt: "3 × n = 21",
  answer: "7",
  hint: "Think: 21 divided by 3.",
  allowed_inputs: ["0","1","2","3","4","5","6","7","8","9"],
  xp_value: 25,
  difficulty: "medium"
}

Round structure:
- Default round length: 8 math challenges or 60 seconds
- Kindergarten should use task-count rounds, not timed rounds by default
- Older grades may optionally use timed challenge mode
- Include Start, Pause, Resume, End Round

Input behavior:
- Student types into focused answer area
- Backspace works
- Enter submits
- Numeric keys should be captured cleanly
- Decimal point should be allowed for decimal tasks
- Slash should be allowed for fraction tasks only if used
- Prevent irrelevant character input where practical
- Do not clear the answer harshly after one mistake
- Allow retry

Feedback:
Correct:
- path lights up
- gate opens
- bridge piece appears
- quest character moves forward
- soft chime
- XP awarded

Incorrect:
- gentle “Try again”
- optional hint appears after repeated attempts
- highlight useful number key
- no buzzer
- no XP loss
- no shame language

Hint behavior:
- First incorrect attempt: gentle visual cue
- Second incorrect attempt: show hint
- Third incorrect attempt: offer “show step” if difficulty assist is enabled
- Do not auto-solve unless future setting allows it

XP and progression:
Use competency XP, not currency.

Award XP for:
- Correct answer
- Completing a task
- Completing a round
- High accuracy
- New personal best
- Mastering a math fact or number key
- Improvement over prior score

Do not deduct XP.

Example XP:
- Correct number recognition: 2 XP
- Correct basic fact: 5 XP
- Correct multi-step problem: 8 XP
- Complete round: 15 XP
- Accuracy above 80%: 15 XP bonus
- New personal best: 20 XP bonus
- No-hint completion: 10 XP bonus

Supabase integration:
Use existing logged-in user profile.
Use existing helper functions where possible:
- getUserGameProgress(userId, "math_key_quest")
- saveUserGameProgress(userId, "math_key_quest", progressData)
- awardXP(userId, "math_key_quest", amount, reason)
- calculateLevelFromXP(xp)

Save after each completed round:
- user_id
- game_key: math_key_quest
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
- mastered_number_keys
- mastered_math_facts
- game_specific_stats
- updated_at

Game-specific stats may include:
- problems_completed
- operation_types_practiced
- missed_facts
- number_keys_used
- average_response_time
- hints_used
- keyboard_guide_used

Use safe Supabase upsert patterns.
If Supabase save fails:
- Continue locally
- Show quiet message: “Progress will sync when available”
- Do not crash

Achievements:
Use existing achievement helper if available.

Suggested achievements:
- first_math_quest_completed
- five_facts_in_a_row
- number_row_navigator
- multiplication_pathfinder
- decimal_discoverer

Accessibility:
- Large readable math prompts
- High contrast
- Reduced motion support
- Sound toggle
- Mute option
- Keyboard navigable menus
- Clear instructions
- No rapid flashing
- No tiny targets
- Avoid time pressure for K–1
- Provide hints without shame
- Allow keyboard guide to stay visible
- Provide visual feedback without relying only on sound

Sound:
Use placeholder sound hooks only.

Allowed sounds:
- soft chime
- gentle pop
- magical sparkle
- calm completion tone
- light whoosh
- soft button tap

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
- MathKeyQuestGame
- QuestScene
- MathPromptPanel
- NumericAnswerInput
- VisualKeyboard if not already shared
- NumberRowGuide
- HintPanel
- RoundSummary

Testing checklist:
Verify:
1. Game loads from /gaming/math-key-quest
2. Game card appears on Gaming Hub
3. Grade selector changes math difficulty
4. Kindergarten uses number recognition/counting
5. 4th/5th grade uses fractions, decimals, variables, or multi-step math
6. Number row keys are highlighted
7. Correct answers progress the quest
8. Incorrect answers allow retry gently
9. Hints appear after repeated attempts
10. XP is awarded
11. Round summary appears
12. Progress attempts to save to Supabase
13. Game continues if Supabase save fails
14. No monetization language or coin/cash sounds exist
15. Layout works on desktop and tablet sizes
16. Sound toggle works or is safely stubbed
17. Reduced motion works or is safely stubbed

Deliverable:
A working MVP of Math Key Quest that plugs into the Gaming Hub, supports grade-adjusted math answer typing, includes number-row keyboard guidance, saves progress through Supabase, and follows the child-safe design rules of the platform.