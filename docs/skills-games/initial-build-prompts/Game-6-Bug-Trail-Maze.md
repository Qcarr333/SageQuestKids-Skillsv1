You are working inside an existing K–5 educational web application.

Goal:
Build a new Gaming module mini-game: “Bug Trail Maze.”

This game helps K–5 students improve mouse tracking, smooth cursor movement, path control, click accuracy, visual focus, sequencing, and educational item collection.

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
 /gaming/bug-trail-maze

Gaming Hub integration:
Add Bug Trail Maze as an additional game card in the Gaming Hub.

Game card:
Title: Bug Trail Maze
Description: Guide a friendly bug through paths, collect learning items, and practice smooth mouse control.
Skills: Mouse tracking, cursor control, path accuracy, focus, sequencing
Recommended grades: K–5

Core game concept:
Students guide a friendly bug through a maze or trail using the mouse, trackpad, or touch input.

The goal is to stay on the path, avoid edges or obstacles, and collect the correct educational items along the way.

This should feel calm, skill-building, and exploratory — not stressful or punishing.

Core loop:
1. Student selects grade level or uses Gaming Hub selected grade.
2. A trail/maze appears.
3. Student moves the cursor to guide the bug along the path.
4. Student collects correct learning items in the correct order or category.
5. The path becomes more challenging by grade/difficulty.
6. Correct collection and smooth tracking award XP.
7. End-of-round progress saves to Supabase.

Look and feel:
- Garden / nature trail / tiny bug adventure theme
- Friendly ladybug, caterpillar, beetle, butterfly, or glowing firefly guide
- Soft grass greens, sky blue, flower colors, warm soil paths
- Clean, colorful, modern
- Fun for K–5 without feeling babyish
- Older grades can use more polished explorer/pathfinding visuals
- Large readable text
- Rounded UI panels
- Soft animations
- Avoid clutter
- Avoid overstimulation
- No coins, gems, store, shop, money, purchases, or cash visuals
- No cash register or coin sounds

Suggested visual progression:
- Early grades: wide garden trails
- Middle grades: winding flower paths
- Older grades: forest trails, glowing caves, crystal garden paths, coded circuit trails
- Correct item collection makes flowers bloom, lights appear, or trail markers activate

Do NOT use:
- selling items
- buying upgrades
- market/shop themes
- money/currency metaphors

Screen layout:
1. Top bar:
   - Back to Gaming button
   - Game title
   - Grade level
   - XP earned this round
   - Path accuracy
   - Current streak
   - Sound toggle
   - Pause button

2. Instruction panel:
   - Simple instruction for the current maze
   - Example: “Guide the ladybug along the path and collect the nouns.”

3. Main maze area:
   - Trail/path
   - Bug character
   - Collectible learning items
   - Obstacles or distractors when appropriate
   - Start and finish markers

4. Help area:
   - Optional hint
   - Optional “slow mode” or “wide path” assist
   - Optional restart current maze button

5. End-of-round summary:
   - XP earned
   - Path accuracy
   - Items collected
   - Correct items
   - Missed items
   - Best streak
   - Level progress
   - Play again
   - Return to Gaming

Core mechanics:
- Student controls the bug by moving cursor, trackpad, or touch.
- The bug follows the cursor or is attached to the cursor.
- Student must keep the bug within the trail boundaries.
- If the bug leaves the path, give gentle visual feedback.
- Do not harshly fail the round.
- Allow the student to return to the path and continue.
- Collectible educational items appear along the trail.
- Some items are correct; some are distractors for older grades.
- Correct items award XP.
- Incorrect items give gentle feedback and allow continued play.

Path control:
Track:
- Time spent inside the path
- Time spent outside the path
- Path accuracy percentage
- Correct items collected
- Incorrect items touched
- Completion time
- Smoothness if practical

Younger grades:
- Very wide paths
- Fewer turns
- No harsh boundary penalties
- Large collectibles

Older grades:
- Narrower paths
- More curves
- More distractors
- More sequencing or category choices
- Still fair for trackpad users

Grade-based difficulty:

Kindergarten:
- Very wide path
- Simple shapes/colors/letters
- Large collectibles
- No timer by default
- No distractors or very few
- Collect matching item: letter A, red flower, circle

Examples:
Collect all letter A flowers.
Follow the path to the red circle.
Pick up numbers 1, 2, 3 in order.

1st Grade:
- Wide path
- Simple sight words
- Letter sounds
- Basic counting/addition
- Very few distractors

Examples:
Collect the word “cat.”
Collect the pictures that start with M.
Collect the answer to 4 + 2.

2nd Grade:
- Medium-wide path
- Story sequence items
- Nouns/verbs
- Addition/subtraction
- Simple distractors

Examples:
Collect the events in order: first, next, last.
Collect only verbs.
Collect the answer to 15 - 7.

3rd Grade:
- Medium path
- Multiplication facts
- Grammar categories
- Cause/effect
- Vocabulary

Examples:
Collect the adjectives.
Collect the answer to 6 x 7.
Collect the cause before the effect.

4th Grade:
- Narrower path but still accessible
- Sentence components
- Fractions/decimals
- Vocabulary/context clues
- More distractors

Examples:
Collect the subject, then predicate.
Collect equivalent fractions.
Collect the best vocabulary word for the sentence.

5th Grade:
- Most challenging path
- Academic vocabulary
- Claims/evidence/reasoning
- Fractions/decimals/percent
- Paragraph sequencing
- Moderate distractors

Examples:
Collect claim, evidence, reasoning in order.
Collect 0.25, 1/4, and 25%.
Collect events in the correct paragraph order.

Game modes:
Create a flexible maze task system so new activities can be added later.

Suggested task types:
- collect_letters
- collect_shapes
- collect_numbers_in_order
- collect_word
- collect_category_items
- collect_sequence
- collect_math_answer
- collect_sentence_parts
- collect_equivalent_values
- collect_claim_evidence_reasoning

Each task object should include:
- grade_level
- task_type
- instruction
- path_difficulty
- path_width
- correct_items
- distractor_items
- required_order optional
- item_size
- xp_value
- hint
- difficulty

Example task:
{
  grade_level: 3,
  task_type: "collect_category_items",
  instruction: "Guide the beetle along the trail and collect only the adjectives.",
  path_difficulty: "medium",
  path_width: 90,
  correct_items: [
    { id: "blue", label: "blue" },
    { id: "quick", label: "quick" }
  ],
  distractor_items: [
    { id: "run", label: "run" },
    { id: "dog", label: "dog" }
  ],
  required_order: false,
  item_size: 64,
  xp_value: 25,
  hint: "Adjectives describe nouns.",
  difficulty: "medium"
}

Example older-grade task:
{
  grade_level: 5,
  task_type: "collect_claim_evidence_reasoning",
  instruction: "Collect the paragraph parts in order: claim, evidence, reasoning.",
  path_difficulty: "hard",
  path_width: 70,
  correct_items: [
    { id: "claim", label: "Claim" },
    { id: "evidence", label: "Evidence" },
    { id: "reasoning", label: "Reasoning" }
  ],
  distractor_items: [
    { id: "setting", label: "Setting" },
    { id: "character", label: "Character" }
  ],
  required_order: true,
  item_size: 52,
  xp_value: 35,
  hint: "A strong response often makes a claim, supports it with evidence, then explains the reasoning.",
  difficulty: "hard"
}

Maze/path generation:
Keep the MVP simple.

Use predefined path layouts rather than complex procedural generation.

Suggested path types:
- straight_path
- gentle_curve
- s_curve
- loop_path
- zigzag_path
- branching_path for older grades

Do not overbuild procedural maze generation for MVP.

Path implementation:
Use a simple SVG or div/canvas-based path system.

Preferred:
- SVG paths with visible trail width
- Track cursor distance from path if practical
- Or use generous invisible hit zones around the path

If exact path collision detection is complex, implement a simpler MVP:
- Use path segments as large invisible zones
- Track whether cursor is near the bug/path area
- Add TODO comments for more precise collision later

Controls:
Support:
- mouse
- trackpad
- touch if practical

Do not require:
- right-click
- double-click
- constant clicking while dragging

Optional control modes:
1. Follow cursor mode:
   - Bug follows cursor directly
2. Click-and-guide mode:
   - Student clicks start, then moves cursor through path
3. Touch mode:
   - Student drags bug with finger

For MVP, implement the simplest reliable mode first.

Feedback:
Correct item:
- gentle chime
- flower blooms
- item glows
- bug celebrates lightly
- XP awarded

Incorrect item:
- gentle “Try again”
- item wiggles softly
- no harsh sound
- no XP loss
- continue playing

Leaving path:
- path glows softly
- show “Return to the trail”
- no harsh failure
- no round reset unless user chooses restart

XP and progression:
Use competency XP, not currency.

Award XP for:
- Staying on path
- Correct item collection
- Completing maze
- High path accuracy
- Correct sequence completion
- New personal best
- Improvement over previous round

Do not deduct XP.

Example XP:
- Correct item: 3 XP
- Correct sequence item: 5 XP
- Complete maze: 15 XP
- Path accuracy above 80%: 15 XP bonus
- No incorrect items: 10 XP bonus
- New personal best: 20 XP bonus

Supabase integration:
Use existing logged-in user profile.
Use existing helper functions where possible:
- getUserGameProgress(userId, "bug_trail_maze")
- saveUserGameProgress(userId, "bug_trail_maze", progressData)
- awardXP(userId, "bug_trail_maze", amount, reason)
- calculateLevelFromXP(xp)

Save after each completed round:
- user_id
- game_key: bug_trail_maze
- grade_level
- xp
- level
- best_score
- total_sessions
- total_correct
- total_attempts
- accuracy
- path_accuracy
- current_difficulty
- best_streak
- mastered_task_types
- game_specific_stats
- updated_at

Game-specific stats may include:
- path_accuracy
- path_exits
- completion_time
- correct_items_collected
- incorrect_items_touched
- required_sequence_completed
- task_type
- assist_mode_used
- average_cursor_control_score

Use safe Supabase upsert patterns.
If Supabase save fails:
- Continue locally
- Show quiet message: “Progress will sync when available”
- Do not crash

Achievements:
Use existing achievement helper if available.

Suggested achievements:
- first_trail_completed
- smooth_path_80
- smooth_path_90
- no_wrong_turns
- sequence_trail_master
- bug_guide_level_1

Accessibility:
- Large readable text
- High contrast
- Reduced motion support
- Sound toggle
- Mute option
- Trackpad-friendly
- Touch-friendly if practical
- Avoid tiny targets
- Avoid time pressure for K–1
- Provide wide path assist
- Provide slow mode if movement is animated
- No rapid flashing
- Instructions should be short and clear

Assist options:
- Wider path
- Slower mode
- Larger collectibles
- Show hint
- Restart current maze

These assists should not shame the student.

Sound:
Use placeholder sound hooks only.

Allowed sounds:
- soft chime
- gentle pop
- nature tone
- soft leaf rustle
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
- Reuse shared Gaming components where practical
- Avoid unnecessary dependencies
- Do not build a complex physics/game engine
- Keep code modular and easy to extend
- Use requestAnimationFrame only if needed for smooth movement
- Prioritize reliability over complex maze detection

Create reusable components:
- BugTrailMazeGame
- MazePath
- BugCharacter
- CollectibleTrailItem
- PathAccuracyMeter
- MazeInstructionPanel
- AssistControls
- RoundSummary

Testing checklist:
Verify:
1. Game loads from /gaming/bug-trail-maze
2. Game card appears on Gaming Hub
3. Grade selector changes path/content difficulty
4. Kindergarten uses wide paths and simple items
5. 4th/5th grade uses grammar, paragraph, vocabulary, or math logic
6. Bug follows cursor or control method works reliably
7. Path accuracy is tracked
8. Correct items can be collected
9. Incorrect items give gentle feedback
10. Leaving path does not harshly fail the round
11. XP is awarded
12. Round summary appears
13. Progress attempts to save to Supabase
14. Game continues if Supabase save fails
15. No monetization language or coin/cash sounds exist
16. Layout works on desktop and tablet sizes
17. Trackpad users can reasonably play
18. Assist options work or are safely stubbed
19. Sound toggle works or is safely stubbed
20. Reduced motion works or is safely stubbed

Deliverable:
A working MVP of Bug Trail Maze that plugs into the Gaming Hub, supports grade-adjusted mouse path control and educational item collection, saves progress through Supabase, and follows the child-safe design rules of the platform.