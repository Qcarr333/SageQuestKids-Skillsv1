You are working inside an existing K–5 educational web application.

Goal:
Build the third Gaming module mini-game: “Target Tracker Adventure.”

This game helps K–5 students improve mouse movement, cursor tracking, click accuracy, focus, reaction timing, and hand-eye coordination.

Important:
Use the existing Gaming Hub, grade selector, XP/progression system, user profile, and Supabase helper functions where available. Do not create a new authentication system.

Game route:
Create or complete the page:
 /gaming/target-tracker

Core game concept:
A friendly character moves across the screen. The student follows the character with the mouse cursor and clicks or collects learning objects that appear or drop along the path.

The game should become progressively more challenging:
- The moving character starts slow and large.
- As difficulty increases, the character becomes faster.
- Collectible objects become smaller.
- Some objects disappear faster.
- Distractor objects appear for older grades.
- More precise cursor movement is required.

This should feel like a fun computer-skills adventure, not a reflex punishment game.

Look and feel:
- Nature/adventure theme
- Friendly animal or explorer character
- Clean, colorful, modern
- Fun for K–5 without feeling babyish
- Rounded UI
- Large readable text
- Smooth motion
- No coins, gems, cash, shop, store, purchases, or currency language
- No cash register or coin sounds

Suggested character progression:
Use different moving characters by difficulty:
- Early rounds: snail, turtle, caterpillar
- Middle rounds: rabbit, fox, bird
- Advanced rounds: snake, dragonfly, comet, robot drone

Do not use copyrighted characters.

Game screen layout:
1. Top bar:
   - Back to Gaming button
   - Game title
   - Grade level
   - XP earned this round
   - Accuracy
   - Current streak
   - Time remaining

2. Main play area:
   - Moving target character
   - Collectible learning objects
   - Optional safe path or trail
   - Visual cursor-follow feedback

3. Instructions panel:
   - Short instruction based on grade level
   - Example: “Follow the turtle and click the letter A when it appears.”

4. End-of-round summary:
   - XP earned
   - Objects collected
   - Correct clicks
   - Missed clicks
   - Accuracy
   - Best streak
   - Level progress
   - Play again button
   - Return to Gaming button

Core mechanics:
- Student follows the moving character with the cursor.
- The game tracks how closely the cursor follows the character.
- Objects appear along the trail.
- Student clicks the correct objects before they disappear.
- Correct clicks award XP.
- Incorrect clicks give gentle feedback but do not remove XP.
- The round lasts 60 seconds by default.
- Include Start, Pause, Resume, and End Round controls.

Tracking mechanics:
Measure:
- Time cursor stays near the moving character
- Number of correct objects clicked
- Accuracy of clicks
- Missed objects
- Streaks
- Improvement over previous score

Cursor-follow scoring:
Create a “tracking zone” around the moving character.
If the cursor is inside the zone, count it as successful tracking time.
Younger grades should have a larger tracking zone.
Older grades should have a smaller tracking zone.

Example:
- Kindergarten: 140px tracking zone
- 1st: 125px
- 2nd: 110px
- 3rd: 95px
- 4th: 80px
- 5th: 70px

Grade-based difficulty:

Kindergarten:
- Very slow target
- Large character
- Large objects
- No distractors
- Objects stay visible longer
- Practice letters, colors, shapes
- Example: click the red circle, click letter A

1st Grade:
- Slow target
- Large objects
- Very few distractors
- Beginning sounds, sight words, simple numbers
- Example: click the word “cat”

2nd Grade:
- Moderate speed
- Medium-large objects
- Simple distractors
- Sight words, nouns/verbs, addition/subtraction answers
- Example: click the answer 14

3rd Grade:
- Medium speed
- Medium objects
- Distractors included
- Multiplication facts, vocabulary, grammar categories
- Example: click the adjective

4th Grade:
- Faster target
- Smaller objects
- Objects disappear faster
- More distractors
- Grammar, fractions, multi-step math, vocabulary
- Example: click the equivalent fraction

5th Grade:
- Fastest target but still fair
- Smaller objects
- Shorter object visibility
- More challenging distractors
- Academic vocabulary, decimals, fractions, inference terms
- Example: click the word that means “evidence”

Content examples:
Kindergarten:
- A, B, C
- red circle
- blue square
- number 3

1st:
- cat
- sun
- 5
- beginning sound /m/

2nd:
- noun
- verb
- 12
- friend

3rd:
- adjective
- 7 x 4 = 28
- planet
- cause

4th:
- 3/4
- adverb
- estimate
- 0.5

5th:
- inference
- evidence
- variable
- 75%
- 0.25

Game modes:
Create a flexible task system for future expansion.

Suggested task types:
- click_target_letter
- click_target_word
- click_correct_math_answer
- click_correct_category
- follow_target_only
- collect_sequence

Each task should include:
- grade_level
- task_type
- instruction
- correct_targets
- distractors
- object_size
- object_lifetime
- target_speed
- tracking_zone_radius
- xp_value

Example task object:
{
  grade_level: 2,
  task_type: "click_correct_math_answer",
  instruction: "Follow the fox and click the answer to 8 + 6.",
  correct_targets: [{ id: "14", label: "14" }],
  distractors: [{ id: "12", label: "12" }, { id: "16", label: "16" }],
  object_size: 72,
  object_lifetime: 4500,
  target_speed: 2.2,
  tracking_zone_radius: 110,
  xp_value: 20
}

Progression and XP:
Use competency XP, not currency.

Award XP for:
- Correct clicks
- Staying on the moving target
- Completing the round
- Accuracy above 80%
- Improvement over previous best
- Streak milestones

Do not remove XP for mistakes.

Example XP:
- Correct object click: 3 XP
- Tracking target for 10 seconds total: 5 XP
- Streak of 5 correct clicks: 10 XP
- Round completion: 15 XP
- Accuracy above 80%: 15 XP
- New personal best: 20 XP

Supabase integration:
Use the existing logged-in user profile.
Use existing helper functions where possible:
- getUserGameProgress(userId, "target_tracker")
- saveUserGameProgress(userId, "target_tracker", progressData)
- awardXP(userId, "target_tracker", amount, reason)
- calculateLevelFromXP(xp)

Save after each completed round:
- user_id
- game_key: target_tracker
- grade_level
- xp
- level
- best_score
- total_sessions
- total_correct
- total_attempts
- accuracy
- tracking_accuracy
- current_difficulty
- best_streak
- mastered_task_types
- updated_at

Use safe Supabase upsert patterns.

Data/privacy:
- Do not store unnecessary child personal information
- Do not add chat
- Do not add public leaderboards
- Do not add ads
- Do not add monetization
- Do not add external links inside the child game screen

Accessibility:
- Large readable text
- High contrast
- Reduced-motion option
- No rapid flashing
- Sound toggle
- Mute option
- Avoid tiny targets for younger grades
- Provide large click zones
- Do not require impossible precision
- Allow difficulty to be reduced
- Include pause button
- Make instructions simple and short

Mouse and trackpad support:
The game should work with:
- mouse
- trackpad
- touchscreen if feasible

For trackpad users:
- Avoid requiring constant clicking while dragging
- Make click targets fair
- Do not require right-click
- Do not require double-click for MVP

Best-practice note:
Elementary mouse-skill games often focus on point, click, drag, scrolling, and precision movement, with difficulty increasing gradually. Keep the early rounds extremely gentle and build toward smaller/faster targets only after the child has success. Current examples of child mouse-skill practice emphasize click, double-click, drag/drop, and staged difficulty. 

Sound:
Create placeholder sound hooks only.

Allowed sounds:
- soft chime
- gentle pop
- soft nature tone
- calm success tone
- light whoosh

Avoid:
- cash register sounds
- coin sounds
- casino sounds
- loud buzzers
- shame/failure sounds

Error handling:
- If Supabase save fails, game should continue locally
- Show quiet non-blocking message: “Progress will sync when available”
- Do not crash
- Keep local round stats in state

Technical requirements:
- Use existing project structure and conventions
- Use React/Next.js patterns if the app uses React/Next
- Use TypeScript if the project already uses TypeScript
- Use Tailwind or existing CSS system if available
- Keep code modular
- Avoid unnecessary dependencies
- Do not build a complex game engine
- Use requestAnimationFrame for smooth character movement if practical
- Keep performance smooth on student laptops/tablets

Create reusable components:
- TargetTrackerGame
- MovingTargetCharacter
- CollectibleObject
- TrackingZone
- GameInstructionPanel
- RoundSummary
- GradeDifficultyTasks

Movement behavior:
Use simple predictable movement patterns first:
- horizontal wave
- gentle diagonal movement
- circular path
- figure-eight path for harder grades

Avoid random chaotic movement for younger grades.

Testing checklist:
After implementation, verify:
1. Game loads from /gaming/target-tracker
2. Grade selector changes difficulty/content
3. Moving target appears and moves smoothly
4. Cursor tracking is measured
5. Collectible objects appear
6. Correct clicks award XP
7. Incorrect clicks do not punish harshly
8. Object size changes by grade/difficulty
9. Object lifetime changes by grade/difficulty
10. Target speed increases appropriately
11. Round summary appears
12. Progress attempts to save to Supabase
13. Game still works if Supabase save fails
14. No monetization language or coin/cash sounds exist
15. Layout works on desktop and tablet sizes
16. Trackpad users can reasonably play

Deliverable:
A working MVP of Target Tracker Adventure that plugs into the Gaming Hub and supports grade-adjusted mouse tracking, clicking accuracy, and educational target selection.