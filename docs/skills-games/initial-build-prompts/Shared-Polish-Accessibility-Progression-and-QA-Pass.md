You are working inside an existing K–5 educational web application.

Goal:
Perform a polish, accessibility, progression, and QA pass across the Gaming module and the first three MVP games.

Existing Gaming module should include:
1. Gaming Hub
2. Typing Meteor Defense
3. Story Sort Drag-and-Drop
4. Target Tracker Adventure

Do not rebuild everything from scratch.
Review the existing implementation and improve consistency, usability, accessibility, Supabase persistence, XP handling, and student-friendly polish.

Primary objective:
Make the Gaming module feel like one unified learning experience rather than three disconnected mini-games.

Global look and feel:
- Clean, colorful, friendly, and modern
- Fun for Kindergarten through 5th grade
- Avoid anything babyish for older students
- Avoid overstimulation
- Use consistent spacing, cards, buttons, typography, and icons
- Use rounded corners and soft visual feedback
- Use clear contrast for readability
- Keep game screens uncluttered

Color direction:
Use a consistent palette across the Gaming module:
- Deep navy / space blue for header or background depth
- Teal / sky blue for primary actions
- Purple for achievement/progress accents
- Orange or coral for energy/highlight accents
- Lime or green for success states
- White or very light panels for content readability

Do not use:
- Money colors as a reward metaphor
- Gold coins
- Gem icons
- Store/shop visuals
- Cash register visuals
- Casino-like animations

Global navigation:
Ensure each game has:
- Back to Gaming button
- Clear game title
- Grade level display
- XP earned this round
- Accuracy or progress indicator
- Pause button
- Mute/sound toggle
- End round option
- Round summary screen

Gaming Hub:
Improve the Gaming Hub if needed:
- Make game cards visually consistent
- Show each game’s skill focus
- Show progress or “Not started” state
- Show current level/XP summary
- Make grade selector easy to understand
- Add short parent/teacher-friendly explanation:
  “Games help students practice keyboard, mouse, tracking, and learning skills.”

XP and progression:
Use XP as a competency/progress indicator, not currency.

Allowed language:
- XP
- level
- skill growth
- mastery
- progress
- badge
- achievement
- explorer rank
- skill streak

Avoid language:
- coins
- cash
- money
- gems
- wallet
- purchase
- shop
- store
- spend
- earn money

XP rules should be consistent:
- Award XP for correct actions
- Award XP for completing a round
- Award XP for high accuracy
- Award XP for new personal bests
- Award XP for improvement
- Never deduct XP for mistakes

Level system:
Use one shared helper:
calculateLevelFromXP(xp)

Recommended level thresholds:
- Level 1: 0 XP
- Level 2: 100 XP
- Level 3: 250 XP
- Level 4: 500 XP
- Level 5: 850 XP
- Level 6: 1300 XP
- Level 7: 1850 XP
- Level 8: 2500 XP
- Level 9: 3250 XP
- Level 10: 4100 XP

Supabase persistence:
Review Supabase helper functions and make them consistent.

Use or create reusable helpers:
- getUserGameProgress(userId, gameKey)
- saveUserGameProgress(userId, gameKey, progressData)
- awardXP(userId, gameKey, amount, reason)
- calculateLevelFromXP(xp)

Progress table:
Assume a table named user_game_progress unless the project already has a better name.

Recommended fields:
- id
- user_id
- game_key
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
- unlocked_badges
- settings
- game_specific_stats
- created_at
- updated_at

Use safe upsert patterns.
Do not break existing Supabase authentication/profile logic.
Do not create duplicate user systems.
If database schema is missing, add clear TODO comments or migration notes instead of crashing the app.

Important:
If Supabase save fails:
- Game should continue locally
- Show quiet non-blocking message: “Progress will sync when available”
- Do not block gameplay
- Do not crash the page

Grade selection:
Make grade behavior consistent across games.

Grades:
- Kindergarten
- 1st Grade
- 2nd Grade
- 3rd Grade
- 4th Grade
- 5th Grade

Rules:
- Gaming Hub selected grade should pass into games if available
- Each game should allow grade change before starting
- Changing grade should reset only the current round, not all saved progress
- Save progress with grade_level included
- Older students should not be forced into childish visuals

Difficulty by grade:
Kindergarten:
- Very slow
- Large targets
- Fewer items
- Clear audio/visual guidance
- No timer by default where practical

1st:
- Slow
- Large targets
- Basic letters, words, shapes, simple math

2nd:
- Moderate speed
- Sight words, nouns/verbs, addition/subtraction

3rd:
- Medium difficulty
- Multiplication, grammar categories, sequencing

4th:
- Harder
- Sentence structure, fractions, vocabulary, multi-step thinking

5th:
- Hardest
- Academic vocabulary, inference, evidence, decimals/fractions, paragraph logic

Accessibility pass:
Apply to all Gaming screens:
- Large readable text
- High contrast
- Reduced motion setting
- Mute/sound toggle
- Avoid rapid flashing
- Avoid tiny click targets
- Clear instructions
- Large buttons
- Keyboard navigable controls
- Touch support where practical
- Trackpad-friendly interactions
- No time pressure for Kindergarten where possible
- Helpful retry states
- No harsh negative feedback

Add or improve settings:
- Sound on/off
- Reduced motion on/off
- Show keyboard guide on/off where relevant
- Difficulty assist on/off where relevant

Failure and correction style:
Use gentle language:
- “Try again”
- “Almost”
- “Take another look”
- “Good effort”
- “You’re getting closer”

Avoid:
- “Wrong”
- “Failed”
- “Bad”
- red flashing punishment
- loud buzzers
- negative sounds

Sound system:
Create or standardize placeholder sound hooks:
- playCorrectSound()
- playCompleteSound()
- playSoftClickSound()
- playGentleWhoosh()
- playTryAgainSound()

Allowed sounds:
- soft chime
- gentle pop
- page flip
- soft puzzle snap
- calm success tone
- light whoosh
- nature tone

Avoid:
- coin sounds
- cash register sounds
- casino sounds
- slot-machine sounds
- loud buzzer
- shame/failure sounds

Typing Meteor Defense polish:
Review and improve:
- On-screen keyboard
- Target key highlight
- Home row highlight: A S D F J K L ;
- Hand placement guide
- Optional keyboard guide toggle
- Grade-based content
- Meteor speed fairness
- Word input buffer
- Backspace support
- Round summary

Make sure:
- K–1 students are not overwhelmed
- 4th–5th graders can hide the keyboard guide
- Incorrect typing does not harshly punish

Story Sort Drag-and-Drop polish:
Review and improve:
- Drag/drop behavior
- Click-to-select and click-to-place accessibility
- Drop zone highlighting
- Touch support
- Grade-based task content
- Retry behavior
- Round summary

Make sure:
- Kindergarten uses simple picture/shape/letter tasks
- 4th–5th grade uses grammar, paragraph, vocabulary, or math logic
- Incorrect placement returns gently or allows retry

Target Tracker Adventure polish:
Review and improve:
- Cursor tracking measurement
- Moving target smoothness
- Object size/difficulty scaling
- Object lifetime scaling
- Grade-based task content
- Trackpad usability
- Round summary

Make sure:
- Younger students get large tracking zones
- Older students get faster/smaller challenges
- Movement is predictable, not chaotic
- Trackpad users can reasonably play

Parent/teacher alignment:
Add comments or display labels where helpful:
Each game should clearly communicate skill purpose:
- Typing Meteor Defense: keyboarding, spelling, letter recognition, math entry
- Story Sort: drag/drop, sequencing, comprehension, grammar, sorting
- Target Tracker: mouse tracking, clicking accuracy, focus, hand-eye coordination

Optional teacher-friendly metadata:
Each game object/card can include:
- skills_practiced
- recommended_grades
- estimated_round_time
- learning_objectives

Data/privacy:
Ensure the Gaming module does not add:
- Public leaderboards
- Student-to-student chat
- Ads
- Monetization
- External links inside child gameplay
- Unnecessary personal data collection

Technical cleanup:
- Remove duplicate code where possible
- Use shared components where practical
- Keep game-specific logic separated
- Keep types/interfaces clear
- Avoid unnecessary new dependencies
- Use TypeScript if project uses TypeScript
- Keep files organized
- Add TODO comments for future improvements
- Avoid overengineering

Suggested shared components:
- GameTopBar
- GradeSelector
- XPProgress
- RoundSummary
- SoundToggle
- ReducedMotionToggle
- GameCard
- ProgressBadge
- InstructionPanel

Suggested shared utilities:
- xpUtils
- gameProgressService
- gradeDifficultyConfig
- soundEffects
- accessibilitySettings

QA checklist:
Verify all of the following:

Gaming Hub:
1. Loads correctly
2. Shows three game cards
3. Grade selector works
4. XP/progress display works or shows placeholder safely
5. Game cards route correctly

Typing Meteor Defense:
1. Loads correctly
2. Keyboard guide displays
3. Home row is highlighted
4. Target key is highlighted
5. Grade content changes
6. Correct typing works
7. Incorrect typing gives gentle feedback
8. Round summary appears

Story Sort:
1. Loads correctly
2. Drag/drop works
3. Click-to-place works
4. Grade content changes
5. Incorrect placement allows retry
6. Round summary appears

Target Tracker:
1. Loads correctly
2. Moving target works
3. Tracking score works
4. Correct objects can be clicked
5. Grade difficulty changes
6. Round summary appears

Supabase:
1. Progress loads when logged in
2. Progress saves after a round
3. XP updates correctly
4. App does not crash if save fails
5. No duplicate user profile logic is created

Accessibility:
1. Buttons are large
2. Text is readable
3. Reduced motion works or is safely stubbed
4. Sound toggle works or is safely stubbed
5. No harsh failure feedback
6. Games are usable with mouse/trackpad
7. Layout works on desktop and tablet

Deliverable:
A polished, consistent, accessible Gaming module MVP with three playable games, shared XP/progression behavior, Supabase progress support, and child-safe design choices.