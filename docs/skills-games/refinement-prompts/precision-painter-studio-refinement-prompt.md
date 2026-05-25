````markdown
# Precision Painter Studio Refinement Prompt

**File:** `/docs/skills-games/refinement-prompts/precision-painter-studio-refinement-prompt.md`  
**Game:** Precision Painter Studio  
**Module:** Sage Quest Kids – Skills  
**Prompt Type:** Codex refinement prompt  
**Purpose:** Refine or complete the Precision Painter Studio game using the existing Sage Quest Kids codebase, shared systems, and prepared implementation-support assets.

---

## Codex Prompt

You are working inside the existing Sage Quest Kids application.

Goal:

Refine or complete the **Precision Painter Studio** Skills Module game.

Precision Painter Studio is a K–5 educational mouse-control and pointer-precision game where students practice tracing, coloring, outlining, shape filling, target accuracy, smooth cursor movement, and creative educational interaction.

The game helps students improve:

- mouse precision
- click-and-drag control
- smooth cursor movement
- tracing accuracy
- shape/path control
- hand-eye coordination
- visual focus
- controlled brush movement
- educational highlighting
- creative confidence
- calm persistence

Precision Painter Studio should feel calm, creative, rewarding, artistic, exploratory, polished, bright, readable, and supportive.

It should not feel like a professional drawing app, complex art suite, high-pressure speed game, toddler finger-paint toy, combat target game, monetized paint tool, or adult software interface.

The focus is:

```text
smooth controlled movement and educational interaction
````

Do not copy existing games, brands, art tools, drawing apps, UI, audio, or art styles.

Do not imitate professional creative software.

Do not create casino, combat, store, shop, leaderboard, or monetization patterns.

Create a completely original, modern educational pointer-precision and creative control experience.

---

## Important Architecture Rules

Do not rebuild the entire app.

Do not create a new authentication system.

Do not create a new profile system.

Do not create a new progress backend.

Do not create a Keyboard Coach or keyboard panel for this game.

Do not create duplicate top bars, pause modals, assist panels, round summaries, save-status systems, or shared UI systems if existing shared versions are available.

Do not create a fixed professional toolbar, fixed color picker, complex layer system, or adult software interface.

Use existing shared systems wherever available:

```text
Shared Game Shell
Accessibility / Assist Controls
XP / Round Summary System
Supabase Progress Layer
Gaming Hub
grade selector
existing user profile
existing Supabase helpers
existing XP/progression helpers
existing achievement helper
existing styling/design system
existing shared game components
```

If Precision Painter Studio already exists in the repo, refine it instead of replacing it wholesale.

---

## Primary Route

Create, complete, or refine:

```text
/gaming/precision-painter-studio
```

The game should be reachable from the existing Gaming Hub.

---

## Gaming Hub Integration

Add or verify the Precision Painter Studio card in the Gaming Hub.

Game card:

```text
Title: Precision Painter Studio
Description: Trace, color, outline, and create while building smooth mouse and trackpad control.
Skills: Mouse precision, drag control, tracing, focus, visual coordination
Recommended grades: K–5
```

Do not create a separate hub or route system.

---

## Primary Asset References

Use these implementation-support assets:

```text
/assets/skills/precision-painter-studio/background.png
/assets/skills/precision-painter-studio/sprite-sheet.png
/assets/skills/precision-painter-studio/ui-state-sheet.png
/assets/skills/precision-painter-studio/interaction-state-diagram.png
/assets/skills/precision-painter-studio/asset-manifest.md
/assets/skills/precision-painter-studio/animation-notes.md
/assets/skills/precision-painter-studio/sound-notes.md
/assets/skills/precision-painter-studio/reference/README.md
```

These assets are planning/reference materials. Do not force exact pixel-perfect recreation unless the current project architecture supports it.

Use the written notes and manifest as the stronger source of truth when visual assets conflict with implementation constraints.

---

## Related Shared-System References

Use these shared-system specs if they exist:

```text
/docs/skills-games/shared-systems/shared-game-shell-spec.md
/docs/skills-games/shared-systems/accessibility-assist-controls-spec.md
/docs/skills-games/shared-systems/xp-round-summary-system-spec.md
/docs/skills-games/shared-systems/supabase-progress-layer-spec.md
```

---

## Existing Original Prompt Reference

The original build prompt established these core requirements:

```text
/docs/skills-games/initial-build-prompts/Precision-Painter-Studio.md
```

If this exact file path does not exist, use the available original Precision Painter Studio prompt content in the repo or the current planning docs.

Preserve the original intent:

* K–5 educational mouse-control and pointer-precision mini-game
* `/gaming/precision-painter-studio`
* Gaming Hub integration
* grade-scaled tracing, coloring, outlining, highlighting, and pointer-control challenges
* reusable art/tracing challenge system
* mouse, trackpad, and touch support where practical
* forgiving precision measurement
* XP/progression
* Supabase save behavior
* accessibility support
* sound toggle
* no monetization
* no coins/gems/cash
* no store/shop
* no public leaderboard
* no chat
* no harsh failure
* no shame-based feedback
* no complex professional art suite
* no fixed toolbar or fixed color picker

---

## Core Product Concept

Students use mouse, trackpad, or touch controls to complete educational art and precision challenges.

Students may:

```text
trace lines
outline shapes
connect dots
color areas
follow paths
paint educational objects
complete diagrams
highlight correct items
trace letters
trace words
trace numbers
trace geometry
trace graphs
highlight text evidence
annotate paragraph elements
```

The game should feel:

```text
calm
creative
rewarding
artistic
exploratory
modern
polished
colorful
focused
supportive
```

It should not feel:

```text
professional drawing app
complex art suite
high-pressure speed game
toddler finger-paint toy
messy splatter app
combat target game
public competition
monetized brush system
```

---

## Core Gameplay Loop

Implement or refine this loop:

```text
Student enters /gaming/precision-painter-studio
→ Shared Game Shell loads
→ user/profile/progress context loads
→ grade context is resolved
→ assist settings load
→ Precision Painter dataset loads
→ Ready state appears
→ student starts studio round
→ grade-based challenge is selected
→ challenge type is determined
→ dynamic canvas task is built
→ trace path / fill shape / color target / precision target renders
→ assist modifiers are applied
→ pointer tracking enables
→ student traces, fills, taps, highlights, or colors
→ game validates pointer movement / target overlap / educational correctness
→ progress, accuracy, completion, and streak update
→ gentle recovery appears for off-path or incorrect actions
→ task completes
→ next task loads or round completes
→ round summary appears
→ Supabase Progress Layer saves round result fail-soft
```

Important:

```text
Precision Painter Studio validates pointer movement, trace accuracy, fill accuracy, target completion, boundary exits, completion percentage, and educational correctness where applicable.
This is a mouse-control and pointer-precision game.
Do not show Keyboard Coach.
Do not show a keyboard panel.
Do not create a fixed professional toolbar or fixed color picker.
Outside-boundary behavior is recoverable and fail-soft.
Boundary exits should not deduct XP.
Hints and assist settings are private support tools and should not shame the student.
```

---

## Shared-System Ownership

### Precision Painter Studio owns

```text
dynamic canvas/play area
brush cursor states
trace paths
shape fill zones
color target tokens
precision targets
stroke accuracy
fill accuracy
completion percentage
target accuracy
boundary exits
smoothness tracking
educational target validation
inside-boundary success feedback
outside-boundary recovery feedback
guide path behavior
game-specific stats
```

### Shared Game Shell owns

```text
route wrapper
top bar
Back to Gaming
grade context display
XP display
precision score / accuracy display
completion percentage display where supported
sound control
assist access
pause access
pause modal
summary placement where applicable
```

### Accessibility / Assist Controls owns

```text
Larger Targets
Wider Paths
Larger Brush
Slower Guide
Simplified Artwork
Show Guide Path
Target Glow Assist
Snap Assist
Reduced Motion
High Contrast
Sound
Practice Without Timer
Visual Support
Touch-Friendly Controls
```

### XP / Round Summary System owns

```text
Round Complete summary
XP Earned
Precision Score
Completion Percentage
Accuracy
Best Streak
Artwork Progress
Level Progress
Game-Specific Stats
Play Again
Return to Gaming
Save Status
```

### Supabase Progress Layer owns

```text
progress loading
progress saving
XP persistence
game_specific_stats persistence
sync-later fail-soft behavior
```

---

## Screen Layout Requirements

Use the existing Shared Game Shell pattern where possible.

### Top Bar

Should come from Shared Game Shell if available.

Include or support:

```text
Back to Gaming
Precision Painter Studio
Grade level
XP earned this round
Precision score
Completion percentage
Sound toggle
Assist
Pause
```

Do not create duplicate top bars.

### Main Art Canvas

Precision Painter Studio owns this area.

Include:

```text
bright art-studio background
dynamic tracing/coloring task
drawing or tracing surface
educational target area
progress overlay
brush cursor
trace path
fill zone
precision target
color token where needed
inside/outside boundary feedback
```

### Tool Area

Use simple dynamic tool controls only if needed.

Allowed:

```text
simple brush size selection: small, medium, large
simple eraser if truly needed
cursor size options
assist mode controls if not already handled by shared assist system
restart current activity
```

Avoid:

```text
advanced layer system
professional toolbar
fixed color picker
locked brushes
paid cosmetics
complex art suite controls
```

### Instruction Panel

Include short, readable challenge instructions.

Examples:

```text
Trace the letter carefully.
Trace the glowing path.
Color only the nouns.
Color the red circle.
Outline the triangle.
Highlight the evidence statements.
Follow the guide path.
```

Use short, grade-appropriate instructions.

### End-of-Round Summary

Use XP / Round Summary System if available.

Include:

```text
XP earned
Precision score
Completion percentage
Accuracy
Best streak
Artwork progress
Level progress
Strokes completed
Shapes filled
Targets completed
Boundary exits
Assist used
Play Again
Return to Gaming
Progress saved.
Progress will sync when available.
```

---

## Visual Direction

Use the prepared Precision Painter Studio visual direction:

```text
warm cream background
soft white canvas panels
light sky blue
mint green
aqua teal
soft lavender
peach
coral accents
butter yellow
lime success glow
soft purple retry shimmer
peach/gold guide glow
warm orange sync-later/fail-soft status only
light slate typography and borders
subtle graphite accents
readable text
soft shadows
bright modern art-studio workspace feel
```

Avoid:

```text
dark fantasy styling
coins/gems/cash
wallet/store/shop visuals
loot chest
public leaderboard/ranking
chat/social visuals
combat UI
weapons/enemies
military crosshairs
harsh red failure states
Game Over screens
duplicate shared UI
Keyboard Coach
keyboard panel
fixed toolbar
fixed color picker
fixed baked-in canvas task
professional adult software interface
overly childish finger-paint look
messy paint explosion
```

---

## Challenge System

Create or refine a flexible art/tracing challenge system.

Suggested task types:

```ts
type PrecisionPainterTaskType =
  | "trace_letter"
  | "trace_word"
  | "trace_number"
  | "trace_path"
  | "connect_dots"
  | "color_shape"
  | "color_category"
  | "outline_diagram"
  | "highlight_text"
  | "annotate_paragraph"
  | "trace_geometry"
  | "trace_graph"
  | "fill_shape"
  | "tap_target"
  | "color_match_fill"
  | "paint_inside_boundary"
  | "follow_dotted_guide"
  | "multi_stroke_pattern"
  | "stencil_path"
  | "shape_sequence"
  | "precision_dot_path";
```

Each task object should include:

```ts
type PrecisionPainterTask = {
  id: string;
  grade_level: number;
  task_type: PrecisionPainterTaskType;
  instruction: string;
  target_paths?: string[];
  target_areas?: string[];
  allowed_colors?: string[];
  educational_targets?: string[];
  precision_requirement: number;
  xp_value: number;
  difficulty: "easy" | "medium" | "hard";
  assist_recommended?: boolean;
};
```

Example younger-grade task:

```ts
const gradeOneTask: PrecisionPainterTask = {
  id: "grade-1-trace-word-cat",
  grade_level: 1,
  task_type: "trace_word",
  instruction: "Trace the word carefully.",
  target_paths: ["cat"],
  precision_requirement: 0.65,
  xp_value: 15,
  difficulty: "easy"
};
```

Example older-grade task:

```ts
const gradeFiveTask: PrecisionPainterTask = {
  id: "grade-5-highlight-evidence",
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
};
```

---

## Grade-Based Difficulty

Use grade context to select educational complexity.

### Kindergarten

Use:

```text
large tracing paths
connect dots
shape tracing
color matching
uppercase/lowercase tracing
large brush cursor
very forgiving thresholds
no timer by default
```

Examples:

```text
Trace letter A.
Color the red circle.
Connect dots 1–5.
Trace the triangle.
```

### 1st Grade

Use:

```text
simple word tracing
shape outlining
beginning sound matching
basic number tracing
large readable targets
```

Examples:

```text
Trace the word “cat.”
Color all objects that start with M.
Trace numbers 1–20.
Outline the square.
```

### 2nd Grade

Use:

```text
sentence tracing
vocabulary matching
color-by-category
basic geometry outlines
moderate path widths
```

Examples:

```text
Color all nouns blue.
Trace the multiplication path.
Outline the triangle.
Trace the sentence.
```

### 3rd Grade

Use:

```text
diagram tracing
grammar highlighting
map/path outlining
multiplication/fraction visual tasks
short multi-step strokes
```

Examples:

```text
Highlight the adjectives.
Trace the water cycle path.
Color the equivalent fractions.
Outline the path on the map.
```

### 4th Grade

Use:

```text
graph outlines
paragraph highlighting
geometry tracing
multi-step educational diagrams
more precise target zones
```

Examples:

```text
Trace the coordinate path.
Highlight evidence in the paragraph.
Outline the angle shapes.
Trace the graph line.
```

### 5th Grade

Use:

```text
detailed diagrams
sentence/paragraph annotation
STEM diagrams
visual organization tasks
moderately tighter precision
cleaner mature UI
```

Examples:

```text
Trace the science diagram.
Highlight claims and evidence.
Outline the fraction model.
Annotate the paragraph structure.
```

---

## Precision System

Keep the MVP precision system simple and forgiving.

Suggested metrics:

```text
completion percentage
path overlap
time near target
correct highlighted areas
boundary exits
target misses
trace accuracy
fill accuracy
average cursor smoothness
educational correctness
```

Avoid:

```text
pixel-perfect precision requirements
harsh grading
instant failure
aggressive timers
punishment for minor slips
```

Younger grades should use:

```text
very forgiving precision thresholds
large tracing zones
slower interactions
wide paths
large targets
no default timer pressure
```

Older grades should use:

```text
moderately tighter precision
more detailed tracing
more educational complexity
multi-step tasks
fair but cleaner target zones
```

Recommended thresholds:

```text
K–1: 0.55–0.65 precision requirement
2nd–3rd: 0.65–0.75 precision requirement
4th–5th: 0.70–0.82 precision requirement
```

Do not harshly fail the round when students leave the target area.

---

## Input Support

Support:

```text
mouse
trackpad
touch if practical
```

Do not require:

```text
right-click
double-click
advanced gestures
pressure-sensitive stylus
multi-touch gestures
```

Pointer behavior:

```text
pointer enters canvas
tracking begins when task requires it
brush cursor follows pointer responsively
geometry validation runs against active task
progress updates as the student traces, fills, taps, or highlights
input pauses during task completion, pause modal, summary, or route exit
```

---

## Brush / Cursor System

Keep the brush system simple.

Allowed brush sizes:

```text
small
medium
large
```

Useful states:

```text
default
hover
active
dragging
inside_boundary
outside_boundary
completed
retry
snap_assist
reduced_motion
focused
```

Do not build:

```text
advanced layer systems
full paint engine
professional design tools
advanced brush marketplace
locked brushes
paid cosmetics
complex tool palettes
```

---

## Core Mechanics

The game should measure:

```text
tracing accuracy
smoothness
completion percentage
time on target
correct highlighted areas
educational correctness where applicable
boundary exits
target accuracy
```

The game should:

```text
encourage careful movement
reward improvement
avoid punishing small mistakes harshly
allow continuation after errors
give gentle feedback
```

If the student leaves the target area:

```text
show soft purple retry shimmer
keep the guide visible
pause or slow progress
optionally guide back with Snap Assist
show supportive copy
allow continuation
do not deduct XP
do not fail the round instantly
```

Supportive copy:

```text
Almost — guide the brush back to the path.
Keep going.
Try the glowing guide.
```

Avoid:

```text
Wrong
Failed
Bad control
Bad at painting
Messy
You lost
Game Over
```

---

## Feedback System

Correct / successful behavior:

```text
line glows softly
completed path turns lime
artwork fills gradually
gentle sparkle appears
brush trail smooths
XP awarded
progress updates
```

Minor mistakes:

```text
soft correction
guide path stays visible
allow retry
continue painting
no XP loss
no harsh failure
```

Incorrect educational selection:

```text
gentle “Try again”
subtle highlight cue
no buzzer
no XP loss
allow retry
```

---

## Hint / Guide System

Hints should be optional and private.

Supported hint types may include:

```ts
type PrecisionPainterHintType =
  | "show_guide_path"
  | "highlight_target_zone"
  | "highlight_boundary"
  | "show_next_stroke"
  | "show_color_match_hint"
  | "reduce_visual_clutter";
```

Hint flow:

```text
Student selects Hint / Show Guide
→ check if hint is available
→ hints_used + 1
→ highlight guide path / target / boundary
→ show warm gold guide dots
→ show supportive copy
→ hint fades or stays if setting enabled
→ continue active task
```

Supportive copy:

```text
Follow the guide path.
Try the glowing guide.
Look for the matching paint dab.
```

Avoid:

```text
Easy Mode
Weak Mode
Bad Control Help
Penalty warning
```

Hints should not shame the student.

---

## XP and Progression

Use competency XP, not currency.

Award XP for:

```text
accurate tracing
completion percentage
educational correctness
smooth movement
completing tasks
completing rounds
improvement over previous score
new personal best
high precision
clean fill
correct educational highlight
```

Do not deduct XP.

Example XP:

```text
trace completion: 5 XP
high precision: 10 XP
correct educational highlight: 5 XP
complete artwork: 15 XP
accuracy above 80%: 15 XP bonus
new personal best: 20 XP bonus
```

Avoid:

```text
coins
gems
cash
wallet
store credit
redeem
shop
loot
treasure reward
jackpot
```

XP is educational progress, not money or currency.

---

## Round Structure

Default round:

```text
complete a set of tracing, filling, highlighting, or target tasks
```

Possible round flow:

```text
3–5 tasks for K–2
4–6 tasks for 2nd–3rd
5–8 tasks for 4th–5th
```

Include:

```text
Start
Pause
Resume
Restart Round
End Round
Play Again
Return to Gaming
```

Avoid time pressure for K–2.

Do not use harsh timers or aggressive penalties.

---

## Assist Settings Integration

Precision Painter Studio should consume shared Accessibility / Assist Controls.

Relevant settings:

```text
soundEnabled
reducedMotion
highContrast
largerTargets
largerBrush
widerPaths
slowerGuide
simplifiedArtwork
showGuidePath
targetGlowAssist
snapAssist
practiceWithoutTimer
visualSupport
touchFriendlyControls
```

Setting effects:

```text
Larger Targets → increase precision target radius and tap area
Larger Brush → increase brush/cursor visual size where helpful
Wider Paths → increase trace-path hit radius and visual width
Slower Guide → slow moving guide/path cue if used
Simplified Artwork → use fewer shapes or simpler targets
Show Guide Path → make guide path visible
Target Glow Assist → strengthen active target glow
Snap Assist → gently keep brush near valid path/zone
Reduced Motion → static state changes, no brush bounce, no animated guide loops
High Contrast → stronger path, boundary, target, color token, and focus outlines
Practice Without Timer → hide or disable timer pressure
Visual Support → strengthen selected/active/success/retry cues
Touch-Friendly Controls → increase touch target size and spacing
Sound → mute/unmute Precision Painter Studio sound hooks
```

Assist use should never shame the student.

Do not show assist use publicly.

Do not use labels like:

```text
Easy Mode
Weak Mode
Bad at Painting
Bad Control
Slow Learner
Remedial Mode
Disabled Mode
```

---

## Pause / Resume Behavior

Pause flow:

```text
User clicks Pause
→ Shared Game Shell sets isPaused = true
→ Precision Painter Studio freezes input
→ pause pointer tracking
→ pause stroke timers
→ pause guide animation
→ pause fill progress
→ pause hint timers
→ show shared pause modal
```

Resume flow:

```text
isPaused = false
→ resume timers
→ re-enable pointer tracking if not resolving completion
→ preserve active task / stroke / fill state
→ continue safely
```

Restart:

```text
reset current round state
return to Ready or start new round
```

Exit:

```text
cleanup temporary game state
navigate to Gaming Hub
```

Pause should not clear the active canvas task unless Restart Round is selected.

---

## End Round / Summary Flow

At round end:

```text
all tasks complete OR round goal complete
→ stop pointer tracking
→ stop timers
→ calculate XP earned
→ calculate precision score
→ calculate completion percentage
→ calculate overall accuracy
→ calculate trace accuracy
→ calculate fill accuracy
→ calculate best streak
→ calculate artwork progress
→ build Precision Painter Studio game_specific_stats
→ build SkillGameRoundResult
→ show XP / Round Summary System
→ attempt Supabase save
```

Recommended stats:

```ts
type PrecisionPainterRoundStats = {
  average_precision: number;
  precision_score: number;
  completion_percentage: number;
  tracing_time?: number;
  path_accuracy?: number;
  trace_accuracy?: number;
  fill_accuracy?: number;
  overall_accuracy?: number;
  educational_targets_completed?: number;
  average_cursor_smoothness?: number;
  strokes_completed?: number;
  shapes_filled?: number;
  targets_completed?: number;
  boundary_exits?: number;
  target_misses?: number;
  hints_used?: number;
  current_stroke_streak?: number;
  best_stroke_streak?: number;
  longest_clean_stroke?: number;
  average_stroke_control?: number;
  selected_color_accuracy?: number;
  artwork_progress?: number;
  tasks_completed?: number;
  task_types_completed?: string[];
  mastered_task_types?: string[];
  assist_mode_used?: boolean;
  assist_settings_used?: boolean;
  grade_level?: string;
};
```

Recommended round result:

```ts
type PrecisionPainterRoundResult = {
  game_key: "precision_painter_studio";
  grade_level?: string;
  xp_earned: number;
  accuracy?: number;
  total_correct: number;
  total_attempts: number;
  best_streak: number;
  game_specific_stats: PrecisionPainterRoundStats;
};
```

---

## Supabase Integration

Use existing logged-in user profile and existing helper functions where possible.

Existing or expected helpers may include:

```text
getUserGameProgress(userId, "precision_painter_studio")
saveUserGameProgress(userId, "precision_painter_studio", progressData)
awardXP(userId, "precision_painter_studio", amount, reason)
calculateLevelFromXP(xp)
```

Save after completed round:

```text
user_id
game_key: precision_painter_studio
grade_level
xp
level
best_score
total_sessions
total_correct
total_attempts
accuracy
precision_score
current_difficulty
best_streak
mastered_task_types
game_specific_stats
updated_at
```

Game-specific stats may include:

```text
average_precision
completion_percentage
tracing_time
assist_mode_used
path_accuracy
educational_targets_completed
average_cursor_smoothness
strokes_completed
shapes_filled
targets_completed
boundary_exits
```

Use safe Supabase upsert patterns.

If Supabase save fails:

```text
continue locally
preserve summary
keep Play Again available
keep Return to Gaming available
show “Progress will sync when available.”
do not crash
do not show raw backend error
```

---

## Sound Design

Use placeholder sound hooks only if actual audio assets are not available.

Allowed sounds:

```text
soft brush sound
gentle pop
calm sparkle tone
soft page turn
light nature ambience
calm completion tone
soft brush tap
gentle paper swish
clean paint dab
warm guide bell
soft retry shimmer
```

Avoid:

```text
coin sounds
gem sounds
cash register sounds
casino sounds
slot-machine sounds
jackpot sounds
loot chest sounds
loud buzzer
failure/shame sounds
combat sounds
weapon sounds
military target sounds
messy paint explosion sounds
adult software alert sounds
```

Audio should feel:

```text
calm
creative
soothing
encouraging
```

Avoid:

```text
aggressive sound effects
stressful pacing
chaotic feedback
```

Sound should be optional and respect:

```text
soundEnabled
global mute
Shared Game Shell sound toggle
Accessibility / Assist Controls sound setting
```

No critical feedback should be audio-only.

---

## Animation Requirements

Use the Precision Painter Studio animation notes.

Core expectations:

```text
brush position is clear
active task is clear
trace path progress is readable
shape fill progress is readable
precision target state is readable
inside-boundary success is supportive
outside-boundary recovery is gentle and fail-soft
hints and guide paths are private and supportive
pause freezes gameplay correctly
assist settings apply safely
reduced motion is respected
high contrast improves readability
```

Avoid:

```text
messy paint explosions
giant splatter bursts
military crosshairs
combat targeting
weapon hit markers
fixed professional toolbar
fixed color picker
adult software UI
screen shake
rapid flashing
harsh red failure UI
Game Over screens
dark/scary mood
```

---

## Accessibility Requirements

Required:

```text
large readable text
high contrast
reduced motion support
sound toggle
mute option
trackpad-friendly interactions
touch-friendly interactions if practical
avoid tiny tracing targets
avoid time pressure for K–2
clear focus states
keyboard navigation for menus optional
non-color-only feedback
assist modes
```

Assist options:

```text
wider tracing path
larger brush
larger targets
slower mode
simplified artwork
target glow assist
show guide path
snap assist
reduced motion
high contrast
practice without timer
visual support
touch-friendly controls
```

Do not shame students for using assist modes.

Do not reduce XP because assist settings were used unless existing product policy explicitly requires it.

---

## Achievements

Use existing achievement helper if available.

Suggested achievements:

```text
first_artwork_completed
smooth_tracer
precision_artist
geometry_painter
paragraph_highlighter
studio_master_level_1
steady_hand_star
clean_fill_creator
guide_path_finisher
```

Do not build a new achievement system if one already exists.

---

## Data / Privacy Guardrails

Do not add:

```text
public leaderboards
chat
messaging
ads
monetization
external child-facing links
unnecessary personal data collection
student-to-student comparison
public ranking
```

---

## Technical Requirements

Use existing project structure.

Use React/Next.js patterns if the app uses React/Next.

Use TypeScript if the app uses TypeScript.

Use Tailwind or existing styling system if used.

Reuse shared Gaming components where practical.

Avoid unnecessary dependencies.

Do not build a complex art engine.

Do not build a professional drawing suite.

Do not build a paid brush/tool system.

Keep code modular and easy to extend.

Recommended architecture:

```text
PrecisionPainterStudioGame
ArtCanvas
TracingPath
BrushToolPanel
PrecisionMeter
InstructionPanel
ProgressOverlay
RoundSummary
usePrecisionPainterEngine
usePointerTracking
useTraceValidation
useFillValidation
usePrecisionTaskGenerator
```

Only create these components if they fit the existing repo structure.

If existing shared components already cover some responsibilities, reuse them.

Do not create Keyboard Coach or a keyboard panel.

---

## MVP Scope

MVP should include:

```text
/gaming/precision-painter-studio route
Gaming Hub card
grade-based challenge dataset
reusable art/tracing challenge system
responsive dynamic canvas/play area
ready/start state
trace path task
shape fill or color shape task
precision target or connect-dot task
mouse support
trackpad support
touch support if practical
pointer tracking
forgiving precision scoring
completion percentage tracking
boundary exit tracking
gentle retry feedback
XP awarding
round summary
Supabase save attempt
fail-soft save copy
pause/resume
assist settings consumption
wider paths support
larger targets or larger brush support
show guide path support
reduced motion support
high contrast support
sound hooks or safe stubs
```

Do not overbuild:

```text
professional drawing suite
complex brush engine
layer system
paid cosmetics
locked brushes
public art competitions
public rankings
teacher dashboards
inventory systems
shops
loot systems
casino systems
gambling mechanics
custom auth/profile/progress systems
advanced drawing engine
```

---

## Guardrails

Do not add:

```text
Keyboard Coach
keyboard panel
duplicate top bar
duplicate assist panel
duplicate round summary
new auth/profile/progress systems
fixed toolbar
fixed color picker
fixed baked-in canvas task
professional adult software interface
overly childish finger-paint look
messy paint explosion
military crosshairs
weapon targeting
combat UI
weapons/enemies
monetized paint tools
locked brushes
paid cosmetics
art competition systems
coins
gems
cash
cash sounds
wallet
store/shop
loot chest
public leaderboard
ranking
chat
messaging
ads
harsh red failure UI
Game Over failure screen
XP deduction for boundary exits
shame-based feedback
dark/scary mood
raw backend errors shown to students
casino sounds
slot-machine sounds
cash register sounds
coin pickup sounds
jackpot sounds
loot chest sounds
leaderboard fanfare
crowd applause pressure
loud buzzer
failure/shame sounds
combat sounds
weapon sounds
scary sounds
adult software alert sounds
```

---

## Testing Checklist

After implementation, run the project’s existing lint/type/build/test commands if available.

Verify:

### Route / Hub

* [ ] `/gaming/precision-painter-studio` loads.
* [ ] Precision Painter Studio card appears on Gaming Hub.
* [ ] Back to Gaming works.
* [ ] Shared Game Shell is used where available.

### Grade Difficulty

* [ ] Grade selector changes tracing/content difficulty.
* [ ] Kindergarten uses simple tracing/coloring/connect-dot tasks.
* [ ] 1st grade uses simple word tracing, shape outlining, and beginning sound matching.
* [ ] 2nd grade uses sentence tracing, vocabulary matching, color-by-category, and basic geometry.
* [ ] 3rd grade uses diagram tracing, grammar highlighting, and multiplication/fraction visual tasks.
* [ ] 4th/5th grade uses diagrams, annotation, highlighting, graph outlines, geometry tracing, and paragraph evidence tasks.
* [ ] Older-grade UI feels polished and not babyish.
* [ ] Younger-grade UI remains friendly and accessible.

### Gameplay

* [ ] Bright art-studio scene appears.
* [ ] Dynamic canvas/play area appears.
* [ ] Trace path task works.
* [ ] Shape fill or color task works.
* [ ] Precision target / connect-dot task works.
* [ ] Mouse tracing works smoothly.
* [ ] Trackpad users can reasonably play.
* [ ] Touch input works if implemented.
* [ ] Pointer tracking works.
* [ ] Precision tracking works.
* [ ] Completion percentage updates.
* [ ] Boundary exits are tracked gently.
* [ ] Student can recover after leaving the path.
* [ ] Correct educational targets award XP.
* [ ] Incorrect actions allow retry gently.
* [ ] No XP is deducted.
* [ ] Round summary appears.

### Shared Systems

* [ ] Shared Game Shell owns the top bar.
* [ ] Shared pause modal is used if available.
* [ ] Shared assist panel is used if available.
* [ ] Shared XP / Round Summary is used if available.
* [ ] No duplicate top bar appears.
* [ ] No duplicate assist panel appears.
* [ ] No duplicate round summary appears.
* [ ] Keyboard Coach does not appear.
* [ ] No keyboard panel appears.
* [ ] No fixed professional toolbar appears.
* [ ] No fixed color picker appears.

### XP / Summary / Save

* [ ] XP is awarded for task completion and precision.
* [ ] Precision score is calculated.
* [ ] Completion percentage is calculated.
* [ ] Accuracy is calculated.
* [ ] Best streak is tracked if applicable.
* [ ] Game-specific stats are passed to summary.
* [ ] Shared round summary appears.
* [ ] Progress attempts to save to Supabase.
* [ ] Game continues if Supabase save fails.
* [ ] “Progress will sync when available.” appears if save fails.
* [ ] Raw backend errors are not shown.

### Accessibility

* [ ] Wider Paths works or is safely stubbed.
* [ ] Larger Targets works or is safely stubbed.
* [ ] Larger Brush works or is safely stubbed.
* [ ] Slower Guide works or is safely stubbed.
* [ ] Simplified Artwork works or is safely stubbed.
* [ ] Show Guide Path works or is safely stubbed.
* [ ] Target Glow Assist works or is safely stubbed.
* [ ] Snap Assist works or is safely stubbed.
* [ ] Reduced Motion works or is safely stubbed.
* [ ] High Contrast works or is safely stubbed.
* [ ] Practice Without Timer works or is safely stubbed.
* [ ] Visual Support works or is safely stubbed.
* [ ] Touch-Friendly Controls works or is safely stubbed.
* [ ] Sound toggle works or is safely stubbed.
* [ ] Touch users can reasonably play.
* [ ] Mouse users can reasonably play.
* [ ] Trackpad users can reasonably play.
* [ ] Layout works on desktop and tablet sizes.
* [ ] K–2 avoids harsh time pressure.

### Sound

* [ ] Sounds are optional.
* [ ] Sound toggle mutes Precision Painter Studio sounds.
* [ ] No coin sounds.
* [ ] No gem sounds.
* [ ] No cash register sounds.
* [ ] No casino sounds.
* [ ] No slot-machine sounds.
* [ ] No jackpot sounds.
* [ ] No loot chest sounds.
* [ ] No leaderboard/crowd applause sounds.
* [ ] No loud buzzer sounds.
* [ ] No failure/shame sounds.
* [ ] No combat sounds.
* [ ] No weapon sounds.
* [ ] No military target sounds.
* [ ] No messy paint explosion sounds.
* [ ] No adult software alert sounds.
* [ ] Visual feedback still works with sound off.

### Guardrails

* [ ] No monetization language.
* [ ] No coins/gems/cash.
* [ ] No store/shop.
* [ ] No loot chest.
* [ ] No leaderboard/ranking.
* [ ] No chat/messaging.
* [ ] No combat UI.
* [ ] No weapons/enemies.
* [ ] No military crosshairs.
* [ ] No fixed professional toolbar.
* [ ] No fixed color picker.
* [ ] No fixed baked-in canvas task.
* [ ] No adult software interface complexity.
* [ ] No messy paint explosion.
* [ ] No overly childish finger-paint look.
* [ ] No harsh red failure UI.
* [ ] No Game Over failure screen.
* [ ] No shame-based feedback.
* [ ] No XP deduction for boundary exits.
* [ ] No duplicate shared systems.
* [ ] No Keyboard Coach or keyboard panel.

If any commands fail, summarize:

1. what failed
2. why it failed
3. what was fixed
4. what still needs human review

---

## Deliverable

Deliver a working or refined Precision Painter Studio MVP that:

```text
loads at /gaming/precision-painter-studio
appears in the Gaming Hub
uses the shared game architecture
uses shared assist controls
uses shared XP / Round Summary
uses Supabase save helpers if available
does not use Keyboard Coach or a keyboard panel
does not create a professional drawing app
does not use a fixed toolbar or fixed color picker
supports grade-scaled tracing, coloring, outlining, highlighting, and pointer-control tasks
supports a reusable art/tracing challenge architecture
supports a responsive dynamic canvas/play area
supports mouse and trackpad input
supports touch input where practical
tracks precision score, completion percentage, accuracy, and task progress
handles off-path movement supportively
awards XP as educational progress
supports reduced motion/high contrast/wider paths/larger targets/show guide path/snap assist where practical
saves progress fail-soft
avoids monetization/social/combat/casino/gambling/harsh-failure patterns
```

Prioritize:

```text
smooth controlled movement
educational interaction
readability
calm rewarding gameplay
pointer precision
trace/fill/target clarity
accessibility
maintainability
reusable architecture
```

Over:

```text
professional drawing tools
complex art-engine behavior
flashy arcade behavior
messy splatter effects
strict speed pressure
public scoring
punishment mechanics
unnecessary new systems
```

```
```
