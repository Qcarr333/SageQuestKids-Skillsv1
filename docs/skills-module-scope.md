# Sage Quest Kids – Skills Module Scope Document

**Project:** Sage Quest Kids  
**Module:** Skills / Gaming  
**Status:** Planning and Codex refinement scope  
**Audience:** Product planning, visual design, Codex implementation, QA  
**Primary Goal:** Define the full scope, shared systems, asset strategy, implementation standards, and delivery rules for the Sage Quest Kids Skills module and its included games/components.

---

## 1. Purpose

The Sage Quest Kids Skills module is a K–5 educational interaction system designed to help students build digital literacy, keyboard fluency, mouse control, logic, STEM reasoning, reading support, math support, coding readiness, and healthy screen habits through playful mini-games.

This module is not intended to be a generic arcade or entertainment-only game hub.

It should function as:

- a keyboard skills builder
- a mouse skills builder
- a drag-and-drop skills builder
- a visual tracking and click accuracy trainer
- a logic and sequencing practice space
- a STEM experimentation space
- a coding readiness bridge
- a calm educational game center
- a child-safe, parent/teacher-trustworthy learning environment

---

## 2. Product Philosophy

The Skills module should feel:

- playful
- polished
- modern
- educational
- safe
- calm where needed
- exciting where appropriate
- accessible
- age-scalable for K–5
- not babyish for 4th and 5th graders

The module should avoid:

- monetization
- coins
- gems
- cash sounds
- cash register sounds
- casino-like reward loops
- public leaderboards
- chat/messaging
- social pressure systems
- harsh punishment
- violent framing
- overstimulation
- manipulative engagement loops

The goal is educational mastery, not addictive gameplay.

---

## 3. Core Learning Areas

The Skills module supports the following learning and interaction areas:

### Keyboard Skills

Students practice:

- letter recognition
- key location
- home-row movement
- typing rhythm
- word typing
- sentence typing
- number row usage
- symbol recognition
- coding-readiness typing

### Mouse / Trackpad Skills

Students practice:

- clicking
- target acquisition
- dragging
- dropping
- tracing
- tracking
- path following
- precision movement
- hand-eye coordination

### Logic and STEM Skills

Students practice:

- sequencing
- cause and effect
- pattern recognition
- simple coding logic
- physics intuition
- engineering thinking
- problem solving

### Reading and Language Support

Students practice:

- phonics
- vocabulary
- spelling
- comprehension
- grammar
- sentence structure
- claim/evidence relationships
- inference clues

### Math Support

Students practice:

- number recognition
- arithmetic
- fractions
- decimals
- equivalent values
- math vocabulary
- order and sequencing

---

## 4. Included Games and Components

### Keyboard / Typing Games

| Game | Route | game_key | Primary Purpose |
|---|---|---|---|
| Typing Meteor Defense | `/gaming/typing-meteor-defense` | `typing_meteor_defense` | Typing fluency and target typing |
| Word Builder Farm | `/gaming/word-builder-farm` | `word_builder_farm` | Spelling, phonics, and vocabulary |
| Math Key Quest | `/gaming/math-key-quest` | `math_key_quest` | Number row and math typing |
| Keyboard Expedition | `/gaming/keyboard-expedition` | `keyboard_expedition` | Typing commands, clues, and sentences |
| Rhythm Row Typing | `/gaming/rhythm-row-typing` | `rhythm_row_typing` | Typing rhythm and home-row flow |
| Code Keys Workshop | `/gaming/code-keys-workshop` | `code_keys_workshop` | Symbol typing and coding readiness |
| Discovery Trails | `/gaming/discovery-trails` | `discovery_trails` | Typing decisions and reading comprehension |
| Word Storm | `/gaming/word-storm` | `word_storm` | Falling word typing fluency |
| Droplets | `/gaming/droplets` | `droplets` | Phonics, spelling, and word formation |
| Shape Shifter | `/gaming/shape-shifter` | `shape_shifter` | Keyboard runner and home-row mastery |

### Mouse / Click / Drag Games

| Game | Route | game_key | Primary Purpose |
|---|---|---|---|
| Story Sort | `/gaming/story-sort` | `story_sort` | Drag/drop sequencing and categories |
| Target Tracker Adventure | `/gaming/target-tracker` | `target_tracker` | Cursor tracking and click accuracy |
| Bug Trail Maze | `/gaming/bug-trail-maze` | `bug_trail_maze` | Mouse path control |
| Precision Painter Studio | `/gaming/precision-painter-studio` | `precision_painter_studio` | Tracing and precision movement |
| Galaxy Click Command | `/gaming/galaxy-click-command` | `galaxy_click_command` | Educational click targeting |
| Memory Match | `/gaming/memory-match` | `memory_match` | Memory, matching, and click practice |
| Shakerz | `/gaming/shakerz` | `shakerz` | Click precision with safe environmental humor |

### Logic / STEM Games

| Game | Route | game_key | Primary Purpose |
|---|---|---|---|
| Circuit Builder Lab | `/gaming/circuit-builder-lab` | `circuit_builder_lab` | Drag/drop logic and sequencing |
| Gravity Workshop | `/gaming/gravity-workshop` | `gravity_workshop` | Physics intuition and STEM reasoning |
| Cipher Quest | `/gaming/cipher-quest` | `cipher_quest` | Decoding, vocabulary, and logic |

### Shared Systems

| System | Purpose |
|---|---|
| Keyboard Coach | Global keyboard guidance overlay |
| Healthy Play System | Session wellness and screen-time guidance |
| Shared Game Shell | Consistent game layout and controls |
| XP and Progress System | Competency-based progression |
| Supabase Progress Layer | User profile, progress, and game stats |
| Accessibility System | Assist modes, reduced motion, sound control |
| Shared Audio System | Controlled sound hooks and safe sound rules |

---

## 5. Standard Game Documentation Package

Each game should have the following files/assets before major Codex refinement.

### Required

```text
/docs/skills-games/markdown-spec/[game-name]-markdown-spec.md
/docs/skills-games/markdown-spec/[game-name]-visual-markdown-spec.png
/docs/skills-games/visual-one-pagers/[game-name]-one-pager.md
/docs/skills-games/visual-one-pagers/[game-name]-visual-one-pager.png
/docs/skills-games/initial-build-prompts/
/assets/skills/[game-name]/background.png
/assets/skills/[game-name]/sprite-sheet.png
/assets/skills/[game-name]/asset-manifest.md

````

### Recommended

```text
/assets/skills/[game-name]/ui-state-sheet.png
/assets/skills/[game-name]/interaction-state-diagram.png
/assets/skills/[game-name]/animation-notes.md
/assets/skills/[game-name]/sound-notes.md
/assets/skills/[game-name]/reference/
```

---

## 6. Visual Asset Strategy

Visual assets should support Codex planning and refinement, but should not replace written specs.

Each visual should be paired with clear written notes.

### Background Visual

Each game should include a background visual that shows:

* main environment
* color palette
* lighting direction
* mood
* depth/layering
* safe visual boundaries
* what should not appear

Example:

```text
/assets/skills/droplets/background-rain-garden.png
```

Usage:

```text
Primary gameplay background reference for Droplets.
Should inspire the rainfall scene, color palette, and calm visual tone.
Do not interpret this as a requirement to exactly reproduce every detail.
```

### Sprite Sheet / Asset Sheet

Each game should include a sprite sheet or asset sheet with:

* main character/object states
* target states
* correct feedback states
* incorrect feedback states
* idle state
* active state
* completion state
* reduced-motion variant if useful

Example:

```text
/assets/skills/droplets/droplets-sprite-sheet.png
```

Suggested Droplets sprite states:

```text
droplet_idle
droplet_active
droplet_correct
droplet_missed
droplet_stabilized
letter_tile_empty
letter_tile_filled
word_complete_glow
```

### UI State Sheet

Each game should include a UI state sheet showing:

* start screen
* active gameplay
* correct action
* incorrect action
* pause
* assist settings
* round summary
* save success
* save fail-soft state

Example:

```text
/assets/skills/droplets/ui-state-sheet.png
```

### Interaction State Diagram

Each game should include a simple interaction/state diagram.

Example:

```text
Start
→ Select Grade
→ Load Word
→ Drop Letter
→ Type Letter
→ Correct?
   → Yes: Stabilize Letter
   → No: Gentle Retry
→ Word Complete?
   → Yes: Word Formation + XP
→ Round Complete
→ Save Progress
→ Summary
```

### Asset Manifest

Every game should include an asset manifest explaining each visual.

Example:

```text
/assets/skills/droplets/asset-manifest.md
```

The manifest should include:

```markdown
# Droplets Asset Manifest

## background-rain-garden.png
Purpose: primary gameplay background reference.
Usage: use for visual direction, not exact implementation requirement.
Notes: calm rain garden, blue/teal palette, glowing puddles.

## droplets-sprite-sheet.png
Purpose: reference states for droplet and word formation objects.
States:
- droplet_idle
- droplet_active
- droplet_correct
- droplet_missed
- word_complete_glow

## ui-state-sheet.png
Purpose: reference for screen states and UI behavior.
States:
- start
- active_gameplay
- correct_letter
- incorrect_letter
- word_complete
- round_summary
- save_failed_sync_later
```

---

## 7. Codex Planning Guidance

Codex should use the following priority order when refining games:

1. Existing codebase
2. Written markdown spec
3. Visual one-pager
4. Asset manifest
5. Background visual
6. Sprite sheet
7. UI state sheet
8. Interaction state diagram
9. Codex prompt

Codex should not blindly recreate visuals pixel-for-pixel unless explicitly instructed.

Visuals should guide:

* color
* layout
* mood
* component structure
* object states
* animation intent
* feedback style

Written specs should guide:

* routing
* component architecture
* Supabase fields
* XP rules
* accessibility rules
* testing checklist
* guardrails
* MVP scope

---

## 8. Shared Visual Rules

All games should follow these visual principles:

### Use

* rounded UI panels
* large readable text
* calm glow effects
* controlled motion
* clear focus states
* accessible contrast
* age-appropriate themes
* polished edtech look
* consistent top bar
* consistent round summary

### Avoid

* clutter
* excessive particles
* rapid flashing
* tiny targets
* hard-to-read text
* combat-heavy framing
* dark fear-based scenes
* casino-like reward visuals
* monetization symbols

---

## 9. Shared Sound Rules

Allowed sound categories:

* soft chime
* gentle pop
* subtle sparkle
* light whoosh
* calm completion tone
* soft environmental ambience
* quiet keyboard tap
* page turn
* soft mechanical click

Avoid:

* coin sounds
* cash register sounds
* casino sounds
* slot-machine sounds
* harsh buzzers
* loud alarms
* failure sounds
* screaming
* combat sounds
* aggressive music

All sounds must respect:

* global sound toggle
* game-level sound toggle
* accessibility settings

---

## 10. Shared Accessibility Rules

Each game should support or safely stub:

* reduced motion
* sound toggle
* high contrast
* larger targets or text
* slower mode where relevant
* assist mode
* touch-friendly menus
* trackpad-friendly controls
* keyboard navigation for menus
* Keyboard Coach where keyboard input is central

Assist modes should not be framed negatively.

Use labels like:

```text
Extra Guidance
Slower Mode
Larger Targets
Reduced Motion
Keyboard Coach
```

Avoid labels like:

```text
Easy Mode
Weak Mode
Bad at Typing
```

---

## 11. XP and Progression Scope

XP is competency progress, not currency.

Do not use:

* coins
* gems
* money
* stores
* purchases
* cash sounds

XP may be awarded for:

* correct actions
* completed rounds
* high accuracy
* improvement over previous sessions
* streaks
* mastery signals
* completed categories
* healthy session consistency

XP should not be deducted for mistakes.

---

## 12. Supabase Progress Scope

Each game should save progress using the existing user profile and progress helpers where available.

Standard save fields:

```ts
type GameProgressData = {
  user_id: string;
  game_key: string;
  grade_level: string;
  xp: number;
  level: number;
  best_score?: number;
  total_sessions: number;
  total_correct: number;
  total_attempts: number;
  accuracy: number;
  current_difficulty?: string;
  best_streak?: number;
  mastered_categories?: string[];
  game_specific_stats?: Record<string, unknown>;
  updated_at: string;
};
```

Fail-safe behavior:

If Supabase save fails:

* continue locally
* do not crash
* preserve round summary
* show quiet message:

```text
Progress will sync when available.
```

---

## 13. Standard Game Implementation Expectations

Each game should include:

* route page
* Gaming Hub card
* grade scaling
* shared top bar
* active gameplay area
* instruction panel
* assist controls
* sound toggle
* pause state
* round summary
* XP calculation
* Supabase save attempt
* accessibility support
* fail-safe behavior

---

## 14. Standard Testing Expectations

Each game should verify:

### Route

* route loads
* page title is correct
* game appears in Gaming Hub

### Grade Scaling

* grade selector changes content
* grade selector changes difficulty
* younger grades are more forgiving
* older grades are more challenging but still fair

### Gameplay

* primary interaction works
* correct action gives positive feedback
* incorrect action gives gentle retry feedback
* round can complete
* summary appears

### Progress

* XP awards correctly
* accuracy calculates correctly
* streaks update correctly
* Supabase save attempts
* fail-safe behavior works

### Accessibility

* sound toggle works
* reduced motion works or is safely stubbed
* assist modes work or are safely stubbed
* layout is readable
* touch/trackpad support works where relevant

### Guardrails

* no monetization
* no coins/gems
* no cash sounds
* no public leaderboard
* no chat
* no harsh failure language
* no violent framing

---

## 15. Delivery Workflow

Recommended workflow per game:

```text
1. Confirm game concept.
2. Create visual one-pager.
3. Create written visual one-pager source.
4. Create markdown implementation spec.
5. Create background visual.
6. Create sprite sheet / asset sheet.
7. Create asset manifest.
8. Create Codex refinement prompt.
9. Run Codex in plan mode.
10. Review plan for architecture drift.
11. Allow implementation.
12. Run tests/build.
13. Review UI manually.
14. Iterate.
```

---

## 16. Batch Delivery Plan

### Batch 1 – Keyboard Foundation

* Droplets
* Word Storm
* Keyboard Expedition
* Code Keys Workshop

### Batch 2 – Mouse Foundation

* Galaxy Click Command
* Memory Match
* Precision Painter Studio
* Shakerz

### Batch 3 – Logic and STEM

* Circuit Builder Lab
* Gravity Workshop
* Cipher Quest

### Batch 4 – Advanced / Higher Complexity

* Shape Shifter
* Rhythm Row Typing
* Discovery Trails

### Remaining / Existing Foundation

* Typing Meteor Defense
* Word Builder Farm
* Math Key Quest
* Story Sort
* Target Tracker Adventure
* Bug Trail Maze

---

## 17. Priority Recommendation

Prioritize shared systems before polishing every individual game.

Most important shared systems:

1. Shared Game Shell
2. Supabase Progress Layer
3. XP and Round Summary
4. Keyboard Coach
5. Accessibility / Assist Controls
6. Shared Sound System
7. Healthy Play System
8. Shared Game Dataset Structure

This prevents each game from becoming a disconnected one-off implementation.

---

## 18. Codex Guardrail Instruction

Use this instruction in Codex prompts:

```text
Use the existing codebase as the source of truth. Use the markdown spec for implementation behavior. Use the visual one-pager and visual assets for design direction. Do not rebuild from scratch unless required. Reuse shared systems wherever available. Avoid duplicate component logic. Do not add monetization, coins, gems, cash sounds, public leaderboards, chat, harsh punishment, or overstimulating effects.
```

---

## 19. Acceptance Criteria for Skills Module

The Skills module is acceptable when:

* games load from the Gaming Hub
* each game has a clear educational purpose
* grade scaling works
* XP and round summaries work
* progress attempts to save to Supabase
* save failures do not crash gameplay
* shared UI is visually consistent
* Keyboard Coach supports keyboard games
* accessibility controls are present
* no restricted reward mechanics appear
* games feel cohesive under the Sage Quest Kids brand
* the module supports future parent/teacher assignment workflows

---

## 20. Notes for Future Expansion

Future expansions may include:

* teacher-assigned games
* parent progress dashboards
* AI-generated practice content
* curriculum-aligned datasets
* seasonal visual themes
* classroom mode
* adaptive difficulty engine
* deeper analytics
* audio narration
* richer progress reports

Future features should continue to follow the same guardrails:

* child-safe
* educational
* accessible
* non-monetized
* non-punitive
* reusable
* maintainable

````


