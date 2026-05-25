You are working inside an existing K–5 educational web application.

Goal:
Build a new Gaming module mini-game: “Rhythm Row Typing.”

This game helps K–5 students improve:
- keyboard familiarity
- typing rhythm
- finger movement flow
- home row confidence
- typing timing
- typing accuracy
- hand coordination
- smooth key transitions

Important:
Use the existing Gaming Hub, grade selector, XP/progression system, user profile, Supabase helper functions, accessibility settings, and shared game components where available.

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

Game route:
Create or complete the page:
 /gaming/rhythm-row-typing

Gaming Hub integration:
Add Rhythm Row Typing as an additional game card in the Gaming Hub.

Game card:
Title: Rhythm Row Typing
Description: Follow rhythmic typing patterns and build smooth keyboard skills through music and movement.
Skills: Keyboarding, rhythm, typing flow, home row confidence, timing
Recommended grades: K–5

Core game concept:
Students type highlighted letters, words, or typing patterns in rhythm with calm music and visual timing cues.

This should feel:
- musical
- smooth
- satisfying
- low-pressure
- calming
- educational

This is NOT:
- a fast arcade rhythm game
- Guitar Hero
- Dance Dance Revolution
- a punishing timing game

The focus is:
# building smooth typing flow and hand confidence.

Core gameplay loop:
1. Student selects grade level or uses Gaming Hub selected grade.
2. Rhythm lane appears.
3. Letters/words move toward a target zone.
4. Student types in rhythm with the visual timing cues.
5. Correct timing and typing build combo flow.
6. XP is awarded for smooth accurate typing.
7. Progress saves to Supabase after the round.

Look and feel:
- Calm music studio / neon keyboard / digital rhythm atmosphere
- Soft glowing rhythm lanes
- Floating musical or light particles
- Modern, polished, colorful
- Fun for K–5 without feeling babyish
- Smooth transitions
- Rounded UI panels
- Calm visual motion
- Avoid clutter
- Avoid overstimulation
- No flashing strobe effects
- No combat
- No coins, gems, stores, purchases, or cash visuals
- No cash register or coin sounds

Suggested visual progression:
- correct rhythm builds glowing trails
- keyboard lights softly pulse
- combo meter glows
- music visualizer gently expands
- stars or musical notes appear softly
- stage environment becomes more energized with success

Do NOT use:
- failure explosions
- aggressive flashing
- punishment mechanics
- chaotic lane overload

Screen layout:
1. Top bar:
   - Back to Gaming button
   - Game title
   - Grade level
   - XP earned this round
   - Accuracy
   - Combo streak
   - Sound toggle
   - Pause button

2. Main rhythm area:
   - Rhythm lanes
   - Incoming letters/words
   - Timing target zone
   - Combo/flow indicator
   - Optional visualizer

3. Typing support area:
   - On-screen keyboard
   - Highlight target keys
   - Highlight home row A S D F J K L ;
   - Hand placement guidance
   - Current pattern display

4. Optional assist area:
   - Slower rhythm mode
   - Reduced motion toggle
   - Keyboard guide toggle

5. End-of-round summary:
   - XP earned
   - Accuracy
   - Timing consistency
   - Best combo
   - Keys mastered
   - Rhythm flow score
   - Level progress
   - Play again
   - Return to Gaming

Core mechanics:
- Letters, numbers, symbols, or words move toward a timing zone.
- Student types them as they align with the zone.
- Correct timing increases combo/flow.
- Slight timing errors are still accepted generously.
- Focus should be encouragement and rhythm confidence.
- Missing a key should not heavily punish the student.
- The game should never feel stressful.

Timing system:
Use generous timing windows.

Suggested timing ratings:
- Great
- Good
- Nice Try

Avoid:
- “Miss”
- “Fail”
- “Bad”

Timing should prioritize:
- confidence building
- rhythm familiarity
- typing flow

On-screen keyboard:
Use shared VisualKeyboard component if available.

Requirements:
- Standard QWERTY layout
- Highlight current target key
- Highlight home row
- Show left/right hand resting positions
- Optionally show finger guidance
- Support keyboard guide toggle
- Visible by default for K–2
- Optional/collapsible for older grades

Keyboard guidance:
- highlight next target key
- optionally show movement from home row
- encourage hand positioning
- reinforce smooth typing transitions

Examples:
“Keep your fingers near home row.”
“Flow smoothly to the next key.”
“Great rhythm!”

Do not overload with instructional text.

Grade-based difficulty:

Kindergarten:
- Single letters only
- Very slow rhythm
- Large timing windows
- Large text
- Home row guidance always visible
- No timer pressure

Examples:
A
S
M
T

1st Grade:
- Single letters
- Simple repeating patterns
- Home row practice
- Slow rhythm

Examples:
A S A S
F J F J

2nd Grade:
- Short words
- Letter patterns
- Sight words
- Number row introduction

Examples:
cat
run
the
1 2 3

3rd Grade:
- Longer words
- Home row sequences
- Number row patterns
- Short phrases

Examples:
planet
helper
A S D F
type fast

4th Grade:
- Vocabulary words
- Multi-row typing
- Symbol integration
- Short sentence fragments

Examples:
fraction
keyboard
x = 5
type the clue

5th Grade:
- Academic vocabulary
- Number/symbol integration
- Coding-style patterns
- Sentence-level typing

Examples:
evidence
variable
if x == 5
follow the pattern

Game modes:
Create a flexible rhythm challenge/task system.

Suggested task types:
- rhythm_letter
- rhythm_pattern
- rhythm_word
- rhythm_phrase
- rhythm_home_row
- rhythm_number_row
- rhythm_symbol_pattern
- rhythm_sentence
- rhythm_coding_pattern

Each task object should include:
- grade_level
- task_type
- prompt_sequence
- bpm
- timing_window
- instruction
- xp_value
- difficulty

Example task:
{
  grade_level: 2,
  task_type: "rhythm_word",
  prompt_sequence: ["cat", "run", "jump"],
  bpm: 70,
  timing_window: 450,
  instruction: "Type the words with the rhythm.",
  xp_value: 15,
  difficulty: "easy"
}

Example older-grade task:
{
  grade_level: 5,
  task_type: "rhythm_coding_pattern",
  prompt_sequence: ["x", "=", "5"],
  bpm: 95,
  timing_window: 320,
  instruction: "Follow the coding rhythm pattern.",
  xp_value: 30,
  difficulty: "medium"
}

Rhythm system:
Keep MVP rhythm system simple.

Recommended:
- predictable scrolling
- fixed timing lane
- simple animation loops
- soft beat indicators

Do NOT build:
- advanced music synchronization engine
- multiplayer rhythm systems
- complex beat maps

Use simple:
- requestAnimationFrame
- timed state updates
- reusable rhythm lane components

Round structure:
- Default round: 60–90 seconds
- Kindergarten should use slower shorter rounds
- Older grades may optionally use faster patterns
- Include Start, Pause, Resume, End Round

Combo system:
Combo should reward:
- consistency
- smoothness
- flow

NOT:
- perfectionism

Examples:
- Flow Streak
- Smooth Combo
- Rhythm Chain

Do not punish combo breaks harshly.

Feedback:
Correct:
- lane glows
- combo builds
- keyboard pulses softly
- soft chime
- XP awarded

Slight timing error:
- “Nice Try”
- soft correction
- continue flow

Incorrect:
- gentle visual feedback
- no loud buzzer
- no XP loss
- no harsh combo punishment

XP and progression:
Use competency XP, not currency.

Award XP for:
- correct typing
- rhythm consistency
- completing rounds
- combo streaks
- high accuracy
- new personal best
- mastered keys/patterns
- improvement over previous rounds

Do not deduct XP.

Example XP:
- correct key: 1 XP
- correct word: 4 XP
- smooth combo streak: 10 XP
- complete round: 15 XP
- accuracy above 80%: 15 XP bonus
- new personal best: 20 XP bonus

Supabase integration:
Use existing logged-in user profile.
Use existing helper functions where possible:
- getUserGameProgress(userId, "rhythm_row_typing")
- saveUserGameProgress(userId, "rhythm_row_typing", progressData)
- awardXP(userId, "rhythm_row_typing", amount, reason)
- calculateLevelFromXP(xp)

Save after each completed round:
- user_id
- game_key: rhythm_row_typing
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
- mastered_keys
- mastered_patterns
- game_specific_stats
- updated_at

Game-specific stats may include:
- average_timing_accuracy
- longest_combo
- bpm_completed
- patterns_completed
- keyboard_guide_used
- average_response_time

Use safe Supabase upsert patterns.
If Supabase save fails:
- continue locally
- show quiet message: “Progress will sync when available”
- do not crash

Achievements:
Use existing achievement helper if available.

Suggested achievements:
- first_rhythm_round
- smooth_flow_10
- home_row_rhythm
- typing_conductor
- rhythm_master_level_1
- pattern_explorer

Accessibility:
- large readable text
- high contrast
- reduced motion support
- sound toggle
- mute option
- keyboard navigable menus
- no rapid flashing
- no harsh visual punishment
- avoid tiny UI elements
- support slower rhythm modes
- support assist modes
- visual feedback should not rely only on sound

Assist options:
- slower BPM
- larger timing windows
- keyboard guide always visible
- simplified patterns
- reduced motion
- lower visual intensity

Do not shame students for using assist modes.

Sound:
Use placeholder sound hooks only.

Allowed sounds:
- soft beat
- calm synth tones
- gentle chime
- light keyboard tap
- soft musical pulse
- calm completion tone

Avoid:
- coin sounds
- cash register sounds
- casino sounds
- slot-machine sounds
- loud buzzer
- failure/shame sounds

Audio guidance:
Music should be:
- calm
- light
- supportive
- low-pressure

Avoid:
- aggressive EDM
- intense rhythm pressure
- stressful pacing

Data/privacy:
Do not add:
- public leaderboards
- chat
- messaging
- ads
- monetization
- unnecessary personal data collection

Technical requirements:
- use existing project structure
- use React/Next.js patterns if app uses React/Next
- use TypeScript if app uses TypeScript
- use Tailwind or existing styling system if used
- reuse shared Gaming components where practical
- avoid unnecessary dependencies
- do not build a complex rhythm engine
- keep code modular and easy to extend

Create reusable components:
- RhythmRowTypingGame
- RhythmLane
- TimingZone
- RhythmPrompt
- ComboMeter
- VisualKeyboard if not already shared
- HandPlacementGuide
- RhythmProgressPanel
- RoundSummary

Testing checklist:
Verify:
1. Game loads from /gaming/rhythm-row-typing
2. Game card appears on Gaming Hub
3. Grade selector changes rhythm difficulty/content
4. Kindergarten uses slow single-letter patterns
5. 4th/5th grade uses vocabulary/symbol/coding-style patterns
6. On-screen keyboard highlights target keys
7. Home row guidance appears
8. Timing windows feel generous and encouraging
9. Correct typing builds combo flow
10. Incorrect timing does not harshly punish
11. XP is awarded
12. Round summary appears
13. Progress attempts to save to Supabase
14. Game continues if Supabase save fails
15. No monetization language or coin/cash sounds exist
16. Layout works on desktop and tablet sizes
17. Reduced motion works or is safely stubbed
18. Sound toggle works or is safely stubbed

Deliverable:
A working MVP of Rhythm Row Typing that plugs into the Gaming Hub, supports grade-adjusted rhythm typing activities, includes keyboard guidance and home-row support, saves progress through Supabase, and follows the child-safe design rules of the platform.