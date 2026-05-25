You are working inside an existing K–5 educational web application.

Goal:
Build the first Gaming module mini-game: “Typing Meteor Defense.”

This game helps K–5 students improve keyboard familiarity, typing accuracy, letter recognition, spelling, sight word practice, and basic math answer entry.

Important:
The Gaming Hub foundation should already exist. Use the existing Gaming layout, XP system, grade selector, user profile, and Supabase helper functions where available. Do not create a new authentication system.

Game route:
Create or complete the page:
 /gaming/typing-meteor-defense

Core game concept:
Meteors fall from the top of the screen. Each meteor has a letter, word, short phrase, or math answer on it depending on the selected grade level. The student types the correct key or full answer before the meteor reaches the bottom.

When the student types correctly:
- Meteor disappears
- Positive animation plays
- XP is awarded
- Accuracy/streak updates
- The next meteor appears or continues falling

When the student types incorrectly:
- Show gentle visual feedback
- Do not shame the child
- Do not use harsh sounds
- Do not remove XP
- Allow continued play

Look and feel:
- Space/adventure theme
- Friendly, colorful, modern
- Not babyish
- Works for Kindergarten through 5th grade
- Dark navy/space background
- Meteors should be colorful and readable
- Use large text
- Rounded UI cards
- Fun but not overstimulating
- No coins, gems, store, shop, money, or cash visuals
- No cash register or coin sounds

Game screen layout:
1. Top bar:
   - Back to Gaming button
   - Game title
   - Grade level
   - XP earned this round
   - Current streak
   - Accuracy

2. Main play area:
   - Falling meteors
   - Clear target prompt
   - Soft animated background

3. Bottom area:
   - On-screen keyboard
   - Home row hand placement guide
   - Current target key highlight
   - Optional finger guidance

4. End-of-round summary:
   - XP earned
   - Accuracy
   - Correct answers
   - Missed answers
   - Best streak
   - Level progress
   - Play again button
   - Return to Gaming button

On-screen keyboard requirements:
Create a visual keyboard component.

The keyboard should:
- Display standard QWERTY keys
- Highlight the current target key
- Highlight home row keys: A S D F J K L ;
- Show left-hand and right-hand resting zones
- For single-letter prompts, indicate which finger should be used
- Visually show movement from home row to target key if possible
- Be simple enough for K–2 but not embarrassing for older students
- Allow hiding the keyboard guide for older grades or advanced users

Hand placement guidance:
Include a small visual or text guide:
- Left hand rests on A S D F
- Right hand rests on J K L ;
- Thumbs rest near the space bar

For target keys, provide guidance such as:
- “Use your left pinky for A”
- “Use your right index finger for J”
- “Return to home row after each key”

If exact finger mapping is complex, implement a basic mapping and add TODO comments for refinement.

Grade-based difficulty:
At the start of the game, use the Gaming Hub selected grade if available. Also allow the student to change grade before starting.

Kindergarten:
- Single letters only
- Slow meteors
- Large meteors
- Long response time
- Focus on letter recognition
- On-screen keyboard always visible
- Highlight target key strongly

1st Grade:
- Single letters and simple CVC words
- Slow/medium meteors
- Large targets
- Keyboard visible by default

2nd Grade:
- Sight words
- Short spelling words
- Simple math answers 0–20
- Medium speed

3rd Grade:
- Vocabulary words
- Short phrases
- Multiplication/division facts
- Medium speed
- Slightly more meteors

4th Grade:
- Longer vocabulary words
- Grammar terms
- Multi-digit math answers
- Faster speed
- Optional keyboard guide

5th Grade:
- Academic vocabulary
- Short answer typing
- Fractions/decimals as typed answers where practical
- Faster speed
- Smaller meteors
- Keyboard guide optional/collapsible

Content examples:
Kindergarten:
A, S, M, T, P

1st:
cat, sun, map, red, big

2nd:
because, friend, jump, 12, 18

3rd:
multiply, planet, divide, 24, 36

4th:
adjective, estimate, fraction, 144

5th:
variable, inference, decimal, evidence, 3.75

Game mechanics:
- Round length should be 60 seconds by default
- Include Start, Pause, Resume, and End Round controls
- Meteor speed should scale with difficulty
- New meteors should appear at reasonable intervals
- Avoid overwhelming younger students
- For K–1, only one meteor should be active at a time at first
- For older grades, allow multiple meteors over time
- Maintain typed input buffer for word/answer prompts
- Clear input after correct answer
- Backspace should work
- Enter may submit full-answer prompts if needed

Progression and XP:
Use competency XP, not currency.

Award XP for:
- Correct answer
- Streak milestone
- Completing a round
- Accuracy above 80%
- Improvement over previous best

Do not deduct XP for mistakes.

Example XP:
- Correct single letter: 2 XP
- Correct word: 5 XP
- Correct math answer: 5 XP
- Streak of 5: 10 XP bonus
- Round completion: 15 XP
- Accuracy above 80%: 20 XP bonus
- New personal best: 25 XP bonus

Supabase integration:
Use the existing logged-in user profile.
Use existing helper functions where possible:
- getUserGameProgress(userId, "typing_meteor_defense")
- saveUserGameProgress(userId, "typing_meteor_defense", progressData)
- awardXP(userId, "typing_meteor_defense", amount, reason)
- calculateLevelFromXP(xp)

If helper functions do not exist, create them in a reusable file with TODO comments.

Save after each completed round:
- user_id
- game_key: typing_meteor_defense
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
- mastered_keys
- mastered_words
- updated_at

Use safe Supabase upsert patterns for saving progress. Supabase supports upsert behavior for inserting a row when it does not exist or updating it when the conflict key already exists. Use an appropriate conflict key such as user_id + game_key if the database supports it.

Data/privacy:
- Do not store unnecessary child personal information
- Do not add chat, messaging, or public leaderboard features
- Do not add ads
- Do not add monetization
- Do not add external links inside the child game screen

Accessibility:
- Large readable text
- Strong contrast
- Reduced-motion support
- Keyboard navigable menus
- Avoid rapid flashing
- Add mute option
- Add sound toggle
- Add option to hide animations
- Ensure buttons are large enough for young users
- Avoid tiny click targets

Sound:
Create placeholder sound hooks only.

Allowed sound types:
- soft chime for correct answer
- gentle whoosh when meteor disappears
- calm round-complete tone
- soft tap for key press

Avoid:
- cash register sounds
- coin sounds
- casino sounds
- loud buzzer
- negative/failure shame sounds

Error handling:
- If Supabase save fails, the game should still work locally
- Show a quiet non-blocking message such as “Progress will sync when available”
- Do not crash the game
- Keep local round stats in state

Technical requirements:
- Use the app’s existing framework and file structure
- Use React/Next.js patterns if this is a React/Next app
- Use TypeScript if the project already uses TypeScript
- Use Tailwind or existing CSS system if already used
- Keep code modular
- Create reusable components:
  - TypingMeteorGame
  - VisualKeyboard
  - HandPlacementGuide
  - Meteor
  - RoundSummary
- Avoid unnecessary new dependencies
- Do not introduce a complex game engine
- Use requestAnimationFrame or simple timed state updates for meteor movement
- Keep performance smooth on student laptops/tablets

Testing checklist:
After implementation, verify:
1. Game loads from /gaming/typing-meteor-defense
2. Grade selector affects difficulty/content
3. Single-letter prompts work
4. Word prompts work
5. Math answer prompts work
6. On-screen keyboard highlights target keys
7. Home row keys are visible
8. Correct answers remove meteors
9. Incorrect answers do not punish harshly
10. XP is awarded
11. Round summary appears
12. Progress attempts to save to Supabase
13. Game still works if Supabase save fails
14. No monetization language or coin/cash sounds exist
15. Layout works on desktop and tablet sizes

Deliverable:
A working MVP of Typing Meteor Defense that plugs into the Gaming Hub and can be improved later.