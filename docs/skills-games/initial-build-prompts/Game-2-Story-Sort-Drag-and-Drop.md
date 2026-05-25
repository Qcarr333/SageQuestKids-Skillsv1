You are working inside an existing K–5 educational web application.

Goal:
Build the second Gaming module mini-game: “Story Sort Drag-and-Drop.”

This game helps K–5 students improve mouse control, drag-and-drop accuracy, sequencing, reading comprehension, grammar, vocabulary, and math sorting.

Important:
Use the existing Gaming Hub, grade selector, XP/progression system, user profile, and Supabase helper functions where available. Do not create a new authentication system.

Game route:
Create or complete the page:
 /gaming/story-sort

Core game concept:
Students drag items into the correct order, category, or answer zone.

The task changes based on grade level:
- Younger students complete picture puzzles, letter matching, shape sorting, and simple sequencing.
- Older students sort sentence parts, story events, grammar elements, vocabulary, math answers, and paragraph components.

Look and feel:
- Adventure/library/workshop theme
- Clean, colorful, modern
- Fun for K–5 without feeling babyish
- Rounded cards
- Large drag targets
- Soft animations
- Clear instructions
- No coins, gems, store, shop, money, or cash visuals
- No cash register or coin sounds

Game screen layout:
1. Top bar:
   - Back to Gaming button
   - Game title
   - Grade level
   - XP earned this round
   - Accuracy
   - Current streak

2. Instruction panel:
   - Short task instruction
   - Example: “Drag the story events into the correct order.”

3. Main activity area:
   - Draggable item bank
   - Drop zones
   - Visual completion indicator

4. Help area:
   - Optional hint button
   - Optional read-aloud button placeholder
   - “Try again” support

5. End-of-round summary:
   - XP earned
   - Correct placements
   - Attempts
   - Accuracy
   - Best streak
   - Level progress
   - Play again button
   - Return to Gaming button

Grade-based activities:

Kindergarten:
- Drag puzzle pieces to complete a simple picture
- Match uppercase to lowercase letters
- Match pictures to beginning sounds
- Sort colors or shapes
- Very large targets
- No timer by default

1st Grade:
- Put 3 picture story events in order
- Match simple words to pictures
- Sort short vowel words
- Sort simple addition answers
- Large targets
- Optional gentle timer

2nd Grade:
- Sequence 4 story events
- Sort nouns and verbs
- Match vocabulary words to meanings
- Sort addition/subtraction answers
- Medium-large targets

3rd Grade:
- Sequence 5 story events
- Sort nouns, verbs, adjectives
- Match cause and effect
- Match multiplication facts to answers
- Introduce distractor items

4th Grade:
- Arrange sentence parts
- Sort subject, predicate, adjective, adverb
- Sequence paragraph events
- Sort fractions/decimals or multi-step math answers
- Smaller but still accessible targets

5th Grade:
- Sort claims, evidence, and reasoning
- Arrange paragraph structure
- Sort grammar components
- Match vocabulary to context clues
- Sort fraction, decimal, and percent equivalents
- Include moderate challenge without overwhelming the student

Game modes:
Create a flexible task system so future tasks can be added easily.

Suggested task types:
- sequence_order
- category_sort
- match_pair
- puzzle_placement
- sentence_builder
- math_sort

Each task should include:
- grade_level
- task_type
- instruction
- draggable_items
- drop_zones
- correct_answers
- hint
- xp_value

Example task object:
{
  grade_level: 3,
  task_type: "category_sort",
  instruction: "Drag each word into the correct grammar category.",
  draggable_items: [
    { id: "run", label: "run" },
    { id: "blue", label: "blue" },
    { id: "dog", label: "dog" }
  ],
  drop_zones: [
    { id: "noun", label: "Noun" },
    { id: "verb", label: "Verb" },
    { id: "adjective", label: "Adjective" }
  ],
  correct_answers: {
    "run": "verb",
    "blue": "adjective",
    "dog": "noun"
  },
  hint: "A noun is a person, place, or thing.",
  xp_value: 20
}

Drag-and-drop behavior:
- Use accessible drag-and-drop if possible
- Support mouse and touch
- Items should visibly lift when dragged
- Drop zones should highlight when hovered
- Correct placement should lock into place or show positive feedback
- Incorrect placement should gently return the item to the bank
- Do not use harsh negative sounds
- Allow students to try again
- For K–2, use larger drop zones and fewer items
- For 3–5, allow more items and moderate distractors

Keyboard accessibility:
Also allow click-to-select and click-to-place as an alternative to dragging:
- Student clicks an item
- Then clicks a drop zone
- Item moves there

This is important for accessibility and younger users.

Progression and XP:
Use competency XP, not currency.

Award XP for:
- Correct placement
- Completing a round
- High accuracy
- Improvement over prior best
- Completing without using hints

Do not remove XP for mistakes.

Example XP:
- Correct placement: 3 XP
- Complete task: 15 XP
- Accuracy above 80%: 15 XP bonus
- No-hint completion: 10 XP bonus
- New personal best: 20 XP bonus

Supabase integration:
Use the existing logged-in user profile.
Use existing helper functions where possible:
- getUserGameProgress(userId, "story_sort")
- saveUserGameProgress(userId, "story_sort", progressData)
- awardXP(userId, "story_sort", amount, reason)
- calculateLevelFromXP(xp)

Save after each completed round:
- user_id
- game_key: story_sort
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
- Reduced-motion support
- Touch support
- Keyboard navigable where possible
- Click-to-place alternative
- No rapid flashing
- Add mute option
- Add sound toggle
- Avoid tiny targets
- Use clear success/failure states

Sound:
Create placeholder sound hooks only.

Allowed sounds:
- soft chime
- gentle pop
- page flip
- soft puzzle snap
- calm completion tone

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

Create reusable components:
- StorySortGame
- DraggableItem
- DropZone
- TaskInstructionPanel
- HintPanel
- RoundSummary
- GradeDifficultyTasks

Testing checklist:
After implementation, verify:
1. Game loads from /gaming/story-sort
2. Grade selector changes activity type and difficulty
3. Kindergarten mode uses simple large drag/drop activities
4. 4th/5th grade modes use grammar, paragraph, vocabulary, or math sorting
5. Drag-and-drop works with mouse
6. Touch support works if available
7. Click-to-select and click-to-place works
8. Correct placements give positive feedback
9. Incorrect placements allow retry
10. XP is awarded properly
11. Round summary appears
12. Progress attempts to save to Supabase
13. Game still works if Supabase save fails
14. No monetization language or coin/cash sounds exist
15. Layout works on desktop and tablet sizes

Deliverable:
A working MVP of Story Sort Drag-and-Drop that plugs into the Gaming Hub and supports grade-adjusted educational drag-and-drop tasks.