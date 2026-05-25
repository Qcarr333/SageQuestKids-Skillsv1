Yes — before going back into Figma, the 1-pagers should be tightened into a **repeatable game/component spec template** that gives Codex enough context to refine code without overloading it.

For the **Sage Quest Kids – Skills module**, each 1-pager should act like a mini design brief + implementation guide.

# Recommended 4:3 One-Pager Structure

Use a **4:3 landscape layout** for each component.

Suggested size in Figma:

```text
1600 x 1200 px
```

or

```text
1200 x 900 px
```

The structure should be consistent across all games so Codex can interpret the design language and component expectations clearly.

---

# 1. Header / Identity

This should be at the top of every 1-pager.

Include:

```text
Game Name:
Game Category:
Route:
game_key:
Recommended Grades:
Primary Skill:
Secondary Skills:
```

Example:

```text
Game Name: Droplets
Category: Keyboard Calm / Phonics
Route: /gaming/droplets
game_key: droplets
Recommended Grades: K–5
Primary Skill: Letter sequencing and word formation
Secondary Skills: phonics, spelling, typing rhythm, vocabulary
```

Why this matters for Codex: it connects the visual concept directly to routing, Supabase progress, shared components, and implementation naming.

---

# 2. Game Purpose / Learning Goal

This should be a short, clear product statement.

Include:

```text
What the game teaches
Why the interaction matters
How it supports K–5 learning
```

Example:

```text
Droplets teaches students to build words letter-by-letter by typing falling raindrop letters in order. It reinforces phonics, spelling, keyboard recognition, and word formation through calm visual feedback.
```

This prevents Codex from turning the game into “just an arcade mechanic.”

---

# 3. Core Gameplay Loop

This is one of the most important sections.

Use a simple numbered sequence:

```text
1. Student selects grade.
2. Game scene loads.
3. Educational prompt appears.
4. Student interacts.
5. Correct action gives feedback.
6. XP/progress updates.
7. Round summary saves to Supabase.
```

For each game, this should be specific.

Example for **Memory Match**:

```text
1. Student selects grade level.
2. A themed card grid appears.
3. Student flips two cards.
4. If the educational relationship matches, cards stay revealed.
5. If not, cards flip back gently.
6. Board completion awards XP.
7. Progress saves through Supabase.
```

Codex needs this because it defines the state machine.

---

# 4. Visual Theme / Background

This is where you capture the environment.

Include:

```text
Setting:
Mood:
Background elements:
Lighting:
Color palette:
Avoid:
```

Example:

```text
Setting: magical rain garden
Mood: calm, gentle, rewarding
Background: soft clouds, rain streaks, glowing puddles, subtle plants
Lighting: blue/teal glow with warm highlights
Colors: sky blue, teal, soft purple, white, lime success glow
Avoid: violent storms, dark skies, lightning overload, chaotic motion
```

This helps Codex and future design work keep the visuals aligned.

---

# 5. Characters / Main Objects

Every game should define the “actors” and objects.

Include:

```text
Main character or object:
Helper character:
Targets:
Obstacles:
Collectibles:
Environment objects:
```

Examples:

For **Gravity Workshop**:

```text
Main objects: square blocks, circles, triangles, ramps, platforms
Goal objects: target line, balance zone, switch, portal
Obstacles: gaps, uneven platforms, blockers
Helper character: optional friendly robot engineer
```

For **Shakerz**:

```text
Main character: tiny stick-figure explorer
Supporting characters: dog, bird, robot helper, camper
Targets: educational shake zones
Environment objects: tent, picnic table, books, signs, lab props
Avoid: injury, fear, cruelty, realistic disaster effects
```

This helps Codex generate the right entities/components.

---

# 6. Player Interaction Mechanics

This section defines exactly what the user does.

Include:

```text
Input type:
Primary action:
Secondary action:
Mistake handling:
Assist option:
```

Examples:

```text
Input type: keyboard
Primary action: type target letters in order
Secondary action: use backspace to correct
Mistake handling: gentle visual cue; no XP loss
Assist option: Keyboard Coach highlights target key
```

or

```text
Input type: mouse / trackpad / touch
Primary action: click correct educational target
Secondary action: use hint or assist mode
Mistake handling: soft “Try again” feedback
Assist option: larger targets or slower movement
```

This should be extremely clear because this is where Codex maps UX to code.

---

# 7. Educational Content Rules

Each game should specify how content changes by grade.

Include:

```text
Kindergarten:
1st Grade:
2nd Grade:
3rd Grade:
4th Grade:
5th Grade:
```

Example for **Cipher Quest**:

```text
Kindergarten: symbol matching and picture-letter clues
1st Grade: simple letter substitution
2nd Grade: word substitution and sequencing
3rd Grade: simple shift ciphers and vocabulary clues
4th Grade: multi-step clues and paragraph decoding
5th Grade: inference-based clue chains and academic vocabulary
```

This keeps the game from being one-size-fits-all.

---

# 8. UI Layout / Screen Areas

Each 1-pager should describe the screen layout.

Include:

```text
Top Bar:
Main Play Area:
Instruction Panel:
Input Area:
Assist Area:
Round Summary:
```

Example:

```text
Top Bar: Back to Gaming, grade, XP, accuracy, streak, sound toggle, pause
Main Play Area: rainfall scene with falling letter droplets
Instruction Panel: current word/task guidance
Input Area: active target letter and word progress
Assist Area: Keyboard Coach overlay
Round Summary: XP, accuracy, words completed, best streak, level progress
```

This helps Codex place components consistently across games.

---

# 9. Movement / Animation Rules

This is very important for games.

Include:

```text
Default movement:
Correct feedback animation:
Incorrect feedback animation:
Completion animation:
Reduced-motion version:
Avoid:
```

Example:

```text
Default movement: droplets fall slowly with slight sway
Correct feedback: droplet pauses and glows softly
Completion: letters magnetize into full word
Reduced motion: static fade and snap alignment
Avoid: harsh shaking, rapid flashing, chaotic rain
```

For **Shape Shifter**, this would include:

```text
Shape auto-moves left to right.
Correct keypress triggers jump.
Obstacle layout remains fixed.
Checkpoint reached creates soft glow.
Reduced motion limits trails and pulses.
```

Codex can use this to implement transitions without making them too intense.

---

# 10. Sound Rules

Every 1-pager should have sound direction.

Include:

```text
Allowed sounds:
Avoid sounds:
When sounds trigger:
Mute behavior:
```

Example:

```text
Allowed: soft chime, gentle pop, rain ambience, calm completion tone
Avoid: coin sounds, cash register sounds, buzzers, harsh failure sounds
Triggers: correct letter, word completion, round completion
Mute: must respect global sound toggle
```

This is especially important because you have been clear about avoiding coins/cash-register sounds.

---

# 11. Feedback and Emotional Design

Each game should define the emotional tone of success and mistakes.

Include:

```text
Correct response:
Incorrect response:
Missed action:
Round completion:
Language to use:
Language to avoid:
```

Example:

```text
Correct: “Great job!” / soft glow / XP awarded
Incorrect: “Try again” / subtle visual cue
Missed: target fades gently; continue play
Completion: calm celebration
Use: Try again, Almost, Nice work, You’re getting closer
Avoid: Wrong, Failed, Bad, Game over
```

This keeps the platform emotionally safe and consistent.

---

# 12. XP / Progression / Supabase

Each 1-pager should define the data model expectations.

Include:

```text
XP awarded for:
Stats to save:
Supabase game_key:
Achievements:
Fail-safe behavior:
```

Example:

```text
XP awarded for:
- correct target
- completed round
- high accuracy
- new personal best

Stats to save:
- grade_level
- xp
- level
- total_correct
- total_attempts
- accuracy
- best_streak
- game_specific_stats

Supabase game_key: droplets

Fail-safe:
If save fails, continue locally and show “Progress will sync when available.”
```

This directly helps Codex align visuals with the existing backend.

---

# 13. Accessibility / Assist Modes

This should be on every 1-pager.

Include:

```text
Reduced motion:
Sound toggle:
Large target mode:
Slow mode:
Keyboard Coach:
Touch/trackpad support:
Hints:
```

Example:

```text
Assist Modes:
- slower droplets
- larger letters
- reduced simultaneous targets
- Keyboard Coach always visible
- reduced motion
- sound off
```

This prevents accessibility from being bolted on later.

---

# 14. Game-Specific Components Codex Should Reuse/Create

This section should list likely React components.

Include:

```text
Shared components:
Game-specific components:
Hooks/services:
```

Example:

```text
Shared:
- GameTopBar
- GradeSelector
- XPProgress
- RoundSummary
- AssistControls
- SoundToggle
- KeyboardCoachOverlay

Game-specific:
- DropletsGame
- RainEnvironment
- FallingDroplet
- WordFormationArea
- TypingInputPanel
- RainProgress

Hooks:
- useDropletsEngine
- useKeyboardCoach
- useGameProgress
```

This is a major Codex helper because it guides file/component structure.

---

# 15. “Do Not Build” Guardrails

Every 1-pager should include a guardrail box.

Example:

```text
Do Not Build:
- no monetization
- no coins/gems
- no cash sounds
- no public leaderboard
- no chat
- no harsh punishment
- no violent framing
- no overstimulation
- no complex engine beyond MVP
```

This is especially important with AI-assisted coding because it prevents Codex from adding common game patterns you do not want.

---

# 16. MVP Scope vs Future Ideas

Each one-pager should separate what goes in now from what comes later.

Use:

```text
MVP:
Future:
Do not implement yet:
```

Example:

```text
MVP:
- falling droplets
- type letters in order
- word formation animation
- XP and round summary
- Supabase save

Future:
- TTS pronunciation
- theme packs
- AI-generated word lists
- teacher-assigned vocabulary

Do not implement yet:
- multiplayer
- store
- advanced weather simulation
```

This is very useful for Codex because it narrows scope.

---

# 17. Testing Checklist

Each 1-pager should end with test expectations.

Example:

```text
Testing:
- route loads
- grade selector changes difficulty
- controls work
- XP awards correctly
- Supabase save attempts
- fail-safe save behavior works
- sound toggle works
- reduced motion works
- no restricted reward language appears
- layout works desktop/tablet
```

This helps Codex generate and validate changes.

---

# Recommended 4:3 Layout

For each 1-pager, I would structure the visual like this:

```text
------------------------------------------------
| Header: Game Name, Category, Route, game_key  |
------------------------------------------------
| Visual Scene Mockup       | Core Gameplay Loop |
| Background / Characters   | Mechanics          |
| Main Objects              | Educational Rules  |
------------------------------------------------
| UI Layout                 | Motion + Sound     |
| XP / Supabase             | Accessibility      |
------------------------------------------------
| Codex Components          | MVP / Guardrails   |
------------------------------------------------
```

For Figma, a clean 4:3 structure could be:

```text
Canvas size: 1600 x 1200

Top header: 1600 x 120
Left visual column: 620 x 620
Right mechanics column: 900 x 620
Bottom technical row: 1520 x 360
```

---

# Final 1-Pager Template

This is the exact structure I recommend using for each game/component:

```text
1. Header / Identity
2. Game Purpose
3. Core Gameplay Loop
4. Visual Theme / Background
5. Characters / Objects
6. Player Interaction Mechanics
7. Educational Content Rules by Grade
8. UI Layout / Screen Areas
9. Movement / Animation Rules
10. Sound Rules
11. Feedback / Emotional Design
12. XP / Progression / Supabase
13. Accessibility / Assist Modes
14. Components / Hooks / Services
15. Guardrails / Do Not Build
16. MVP vs Future Scope
17. Testing Checklist
```

That is the best balance between **design planning**, **product clarity**, and **Codex implementation usefulness**.





I **would not use a single 1-pager as the main delivery format to Codex** for everything.

A 1-pager is best for **visual direction and quick product alignment**, but it is too compressed for full implementation refinement. For Codex, the better structure is a **3-layer handoff system**:

# Best Structure for Codex Refinement

## 1. Figma 1-Pager = Visual + Concept Brief

Use the 4:3 one-pager for the parts Codex needs to “see” or quickly understand.

The 1-pager should include:

```text
Game identity
Visual theme
Background/environment
Characters/objects
Main interaction concept
Core gameplay loop
UI layout areas
Motion/animation direction
Sound direction
Accessibility tone
Do-not-build guardrails
```

This is the “what should this feel like?” layer.

It should not carry every technical rule, data field, test case, and grade-level detail. That would make it visually crowded and less useful.

---

## 2. Markdown Spec = Full Implementation Brief

For each game, create a separate markdown file/spec that Codex can use as the deeper instruction set.

Example:

```text
/docs/skills-games/droplets.md
/docs/skills-games/word-storm.md
/docs/skills-games/gravity-workshop.md
/docs/skills-games/cipher-quest.md
```

Each markdown spec should include:

```text
Route
game_key
Purpose
Gameplay loop
Grade scaling
Task/data structures
Components to create/reuse
Supabase fields
XP rules
Accessibility rules
Sound rules
Testing checklist
MVP vs future scope
```

This is the “how should this be built?” layer.

This is where most of the detail belongs.

---

## 3. Shared System Docs = Reusable Rules

Instead of repeating the same rules inside every game, create a few shared docs:

```text
/docs/skills-games/shared-game-shell.md
/docs/skills-games/keyboard-coach.md
/docs/skills-games/xp-and-progress.md
/docs/skills-games/accessibility-and-sound.md
/docs/skills-games/healthy-play.md
/docs/skills-games/supabase-progress.md
/docs/skills-games/grade-scaling.md
```

This is the “rules every game follows” layer.

This prevents you from pasting the same giant instructions into every Codex prompt.

---

# My Recommended Workflow

Use this structure:

```text
Figma 1-pager
↓
Markdown spec
↓
Codex task prompt
```

For example:

## Figma says:

“Droplets is a calm rain typing game where letters fall in raindrops and form words.”

## Markdown spec says:

“Use /gaming/droplets, game_key droplets, save words_completed, accuracy, keyboard_coach_used, etc.”

## Codex prompt says:

“Using the Droplets markdown spec and Figma visual one-pager, refine the existing Droplets game implementation. Do not rebuild from scratch.”

That is much cleaner.

---

# What the Figma 1-Pager Should Focus On

For the 4:3 Figma design, I would reduce it to these sections:

```text
1. Header / identity
2. Visual scene mockup
3. Characters / objects
4. Core loop
5. Interaction mechanics
6. UI layout
7. Motion and sound direction
8. Accessibility / guardrails
```

That is enough for visuals and conceptual alignment.

Do **not** try to cram in:

```text
Full Supabase schema
All test cases
Every grade-level task
All XP values
All component hooks
Full MVP/future scope
```

Those belong in markdown.

---

# Best Utility Mix

For your project, I would use:

| Tool                         | Best Use                                                          |
| ---------------------------- | ----------------------------------------------------------------- |
| **Figma / FigJam**           | Visual identity, game feel, layout, characters, scene composition |
| **Markdown docs**            | Full Codex implementation specs                                   |
| **Codex prompts**            | Specific development tasks                                        |
| **Supabase migration files** | Database structure and RLS                                        |
| **Component inventory doc**  | Shared React components and hooks                                 |
| **Testing checklist doc**    | QA and validation                                                 |

---

# Best Final Format

For each game/component, use this package:

```text
1. Figma 1-pager
2. Markdown implementation spec
3. Codex refinement prompt
```

That gives Codex:

* visual direction,
* technical structure,
* focused task instructions.

That is stronger than relying on a single giant 1-pager.

---

# Recommended Next Step

Before adding more to Figma, I would create a **standard 1-pager template** and a **standard markdown spec template**.

Then every game follows the same pattern:

```text
Droplets
Word Storm
Gravity Workshop
Discovery Trails
Memory Match
Cipher Quest
Shakerz
Shape Shifter
etc.
```

