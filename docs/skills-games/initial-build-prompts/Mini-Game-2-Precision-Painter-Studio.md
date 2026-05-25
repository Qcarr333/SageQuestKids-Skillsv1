You are working inside an existing K–5 educational web application.

Goal:
Build a new Gaming module mini-game: “Precision Painter Studio.”

This game helps K–5 students improve:
- mouse precision
- click-and-drag control
- smooth cursor movement
- tracing accuracy
- hand-eye coordination
- shape/path control
- visual focus
- creative confidence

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
 /gaming/precision-painter-studio

Gaming Hub integration:
Add Precision Painter Studio as an additional game card in the Gaming Hub.

Game card:
Title: Precision Painter Studio
Description: Trace, color, outline, and create while building smooth mouse and trackpad control.
Skills: Mouse precision, drag control, tracing, focus, visual coordination
Recommended grades: K–5

Core game concept:
Students use the mouse, trackpad, or touch controls to:
- trace lines
- outline shapes
- connect dots
- color areas
- follow paths
- paint educational objects
- complete diagrams
- highlight correct items

The game should feel:
- calm
- creative
- rewarding
- artistic
- exploratory

This is NOT:
- a professional drawing app
- a complex art suite
- a high-pressure speed game

The focus is:
# smooth controlled movement and educational interaction.

Core gameplay loop:
1. Student selects grade level or uses Gaming Hub selected grade.
2. A tracing, coloring, outlining, or painting challenge appears.
3. Student uses cursor/touch to complete the task.
4. Smooth movement and correct completion award XP.
5. Visual progress fills the artwork or learning diagram.
6. Progress saves to Supabase after the round.

Look and feel:
- Art studio / creativity lab / magical sketchbook atmosphere
- Calm pastel and vibrant accent colors
- Soft glowing brushes and outlines
- Modern, polished, colorful
- Fun for K–5 without feeling babyish
- Rounded UI panels
- Smooth animations
- Clean workspace layout
- Avoid clutter
- Avoid overstimulation
- No combat
- No coins, gems, stores, purchases, or cash visuals
- No cash register or coin sounds

Suggested visual progression:
- traced lines glow softly
- paintings gradually complete
- stars/sparkles appear gently
- murals reveal
- scenes fill with color
- diagrams animate softly
- sketchbook pages unlock

Do NOT use:
- monetized paint tools
- locked brushes
- paid cosmetics
- art competition systems

Screen layout:
1. Top bar:
   - Back to Gaming button
   - Game title
   - Grade level
   - XP earned this round
   - Precision score
   - Completion percentage
   - Sound toggle
   - Pause button

2. Main art canvas:
   - Current tracing/coloring task
   - Drawing or tracing surface
   - Educational target area
   - Progress overlay

3. Tool area:
   - Simple brush selector
   - Eraser if needed
   - Cursor size options
   - Assist mode controls
   - Restart current activity

4. Instruction panel:
   - Simple challenge instructions
   - Example: “Trace the letter carefully.”
   - Example: “Color only the nouns.”

5. End-of-round summary:
   - XP earned
   - Precision score
   - Completion percentage
   - Accuracy
   - Best streak
   - Artwork progress
   - Level progress
   - Play again
   - Return to Gaming

Core mechanics:
- Student moves cursor/finger along target paths or areas.
- Game measures:
  - tracing accuracy
  - smoothness
  - completion percentage
  - time on target
  - educational correctness where applicable

The game should:
- encourage careful movement
- reward improvement
- avoid punishing small mistakes harshly

If student leaves the target area:
- provide gentle feedback
- allow continuation
- do not harshly fail the round

Grade-based difficulty:

Kindergarten:
- large tracing paths
- connect dots
- shape tracing
- color matching
- uppercase/lowercase tracing
- no timer by default

Examples:
Trace letter A
Color the red circle
Connect dots 1–5

1st Grade:
- simple word tracing
- shape outlining
- beginning sound matching
- basic number tracing

Examples:
Trace the word “cat”
Color all objects that start with M
Trace numbers 1–20

2nd Grade:
- sentence tracing
- vocabulary matching
- color-by-category
- basic geometry outlines

Examples:
Color all nouns blue
Trace the multiplication path
Outline the triangle

3rd Grade:
- diagram tracing
- grammar highlighting
- map/path outlining
- multiplication/fraction visual tasks

Examples:
Highlight the adjectives
Trace the water cycle path
Color the equivalent fractions

4th Grade:
- graph outlines
- paragraph highlighting
- geometry tracing
- multi-step educational diagrams

Examples:
Trace the coordinate path
Highlight evidence in the paragraph
Outline the angle shapes

5th Grade:
- detailed diagrams
- sentence/paragraph annotation
- STEM diagrams
- visual organization tasks

Examples:
Trace the science diagram
Highlight claims and evidence
Outline the fraction model

Game modes:
Create a flexible art/tracing challenge system.

Suggested task types:
- trace_letter
- trace_word
- trace_number
- trace_path
- connect_dots
- color_shape
- color_category
- outline_diagram
- highlight_text
- annotate_paragraph
- trace_geometry
- trace_graph

Each task object should include:
- grade_level
- task_type
- instruction
- target_paths
- target_areas
- allowed_colors optional
- educational_targets optional
- precision_requirement
- xp_value
- difficulty

Example task:
{
  grade_level: 1,
  task_type: "trace_word",
  instruction: "Trace the word carefully.",
  target_paths: ["cat"],
  precision_requirement: 0.65,
  xp_value: 15,
  difficulty: "easy"
}

Example older-grade task:
{
  grade_level: 5,
  task_type: "highlight_text",
  instruction: "Highlight the evidence statements in the paragraph.",
  educational_targets: [
    "Evidence statement 1",
    "Evidence statement 2"
  ],
  precision_requirement: 0.75,
  xp_value: 30,
  difficulty: "medium"
}

Precision system:
Keep MVP precision system simple and forgiving.

Suggested metrics:
- completion percentage
- path overlap
- time near target
- correct highlighted areas

Avoid:
- pixel-perfect precision requirements
- harsh grading
- instant failure

Younger grades:
- very forgiving precision thresholds
- large tracing zones
- slower interactions

Older grades:
- moderately tighter precision
- more detailed tracing
- more educational complexity

Input support:
Support:
- mouse
- trackpad
- touch if practical

Do NOT require:
- right-click
- double-click
- advanced gestures

Brush/cursor system:
Keep simple:
- small
- medium
- large brush sizes

Do NOT build:
- advanced layer systems
- full paint engine
- advanced art toolsets

Feedback:
Correct:
- line glows softly
- artwork fills
- gentle sparkle
- brush trail smooths
- XP awarded

Minor mistakes:
- soft correction
- allow retry
- continue painting

Incorrect educational selection:
- gentle “Try again”
- subtle highlight cue
- no buzzer
- no XP loss

XP and progression:
Use competency XP, not currency.

Award XP for:
- accurate tracing
- completion percentage
- educational correctness
- smooth movement
- completing rounds
- improvement over previous score
- new personal best

Do not deduct XP.

Example XP:
- trace completion: 5 XP
- high precision: 10 XP
- correct educational highlight: 5 XP
- complete artwork: 15 XP
- accuracy above 80%: 15 XP bonus
- new personal best: 20 XP bonus

Supabase integration:
Use existing logged-in user profile.
Use existing helper functions where possible:
- getUserGameProgress(userId, "precision_painter_studio")
- saveUserGameProgress(userId, "precision_painter_studio", progressData)
- awardXP(userId, "precision_painter_studio", amount, reason)
- calculateLevelFromXP(xp)

Save after each completed round:
- user_id
- game_key: precision_painter_studio
- grade_level
- xp
- level
- best_score
- total_sessions
- total_correct
- total_attempts
- accuracy
- precision_score
- current_difficulty
- best_streak
- mastered_task_types
- game_specific_stats
- updated_at

Game-specific stats may include:
- average_precision
- completion_percentage
- tracing_time
- assist_mode_used
- path_accuracy
- educational_targets_completed
- average_cursor_smoothness

Use safe Supabase upsert patterns.
If Supabase save fails:
- continue locally
- show quiet message: “Progress will sync when available”
- do not crash

Achievements:
Use existing achievement helper if available.

Suggested achievements:
- first_artwork_completed
- smooth_tracer
- precision_artist
- geometry_painter
- paragraph_highlighter
- studio_master_level_1

Accessibility:
- large readable text
- high contrast
- reduced motion support
- sound toggle
- mute option
- trackpad-friendly
- touch-friendly if practical
- avoid tiny tracing targets
- avoid time pressure for K–2
- provide assist modes
- visual feedback should not rely only on sound

Assist options:
- wider tracing path
- larger brush
- slower mode
- simplified artwork
- target glow assist
- reduced motion

Do not shame students for using assist modes.

Sound:
Use placeholder sound hooks only.

Allowed sounds:
- soft brush sound
- gentle pop
- calm sparkle tone
- soft page turn
- light nature ambience
- calm completion tone

Avoid:
- coin sounds
- cash register sounds
- casino sounds
- slot-machine sounds
- loud buzzer
- failure/shame sounds

Audio guidance:
Audio should feel:
- calm
- creative
- soothing
- encouraging

Avoid:
- aggressive sound effects
- stressful pacing
- chaotic feedback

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
- do not build a complex art engine
- keep code modular and easy to extend

Create reusable components:
- PrecisionPainterStudioGame
- ArtCanvas
- TracingPath
- BrushToolPanel
- PrecisionMeter
- InstructionPanel
- ProgressOverlay
- RoundSummary

Testing checklist:
Verify:
1. Game loads from /gaming/precision-painter-studio
2. Game card appears on Gaming Hub
3. Grade selector changes tracing/content difficulty
4. Kindergarten uses simple tracing/coloring
5. 4th/5th grade uses diagrams/annotation/highlighting
6. Mouse tracing works smoothly
7. Trackpad users can reasonably play
8. Touch input works if implemented
9. Precision tracking works
10. Correct educational targets award XP
11. Incorrect actions allow retry gently
12. XP is awarded
13. Round summary appears
14. Progress attempts to save to Supabase
15. Game continues if Supabase save fails
16. No monetization language or coin/cash sounds exist
17. Layout works on desktop and tablet sizes
18. Assist options work or are safely stubbed
19. Reduced motion works or is safely stubbed
20. Sound toggle works or is safely stubbed

Deliverable:
A working MVP of Precision Painter Studio that plugs into the Gaming Hub, supports grade-adjusted tracing and educational art interactions, saves progress through Supabase, and follows the child-safe design rules of the platform.