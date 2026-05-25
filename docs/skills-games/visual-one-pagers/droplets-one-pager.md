Below is the **copy/paste-ready visual 1-pager text source of truth** for the Figma board.

Recommended file path:

```text
/docs/skills-games/visual-one-pagers/droplets-visual-one-pager.md
```

````markdown
# Droplets – Visual 1-Pager

**Sage Quest Kids · Skills Module · Visual Direction**  
**Aspect Ratio:** 4:3  
**Recommended Figma Frame Size:** 1600 × 1200 px  
**Purpose:** Use this 1-pager for visual direction, product alignment, and Codex refinement support. Pair with `/docs/skills-games/droplets.md` for implementation details.

---

## Header

### Title

Droplets

### Subtitle

Sage Quest Kids · Skills Module · Visual 1-Pager

### Visual Identity

Droplets should feel calm, magical, polished, and educational. It should visually communicate a gentle rain-powered word-building experience, not a stressful arcade game.

---

## Identity Chips

### Game Category

Keyboard Calm / Phonics

### Route

`/gaming/droplets`

### Game Key

`droplets`

### Recommended Grades

K–5

### Primary Skill

Letter sequencing and word formation

### Secondary Skills

Phonics, spelling, typing rhythm, vocabulary, keyboard familiarity

---

## Main Visual Scene Mockup

### Scene Concept

A magical rain garden where glowing raindrops fall from soft clouds. Each droplet contains one letter. As the student types the correct letters in order, the droplets stabilize and the letters collect into a word formation area.

### Main Scene Elements

- Deep navy/blue rainy background
- Soft clouds
- Falling glowing raindrops
- Lowercase letters inside droplets
- Glowing puddles
- Small plants and flowers
- Soft particle glow
- Optional friendly cloud or droplet helper
- Word formation tiles
- Keyboard Coach strip at the bottom of the play area

### Example Scene Word

`rain`

### Example Droplet Sequence

```text
r → a → i → n
````

### Example Word Progress Display

```text
r a i _
```

### Example Active Letter

```text
n
```

### Keyboard Coach Example

Highlight the `n` key and show:

```text
Press the highlighted key.
```

---

## Game UI Mockup Details

### Top Bar

Include:

* Back button
* Game title: Droplets
* Grade selector
* XP earned this round
* Accuracy
* Streak
* Sound toggle
* Pause button

Example:

```text
← Droplets | Grade 2 | XP 1,240 | Accuracy 92% | Streak 7 | Sound | Pause
```

### Main Play Area

Include:

* Rainfall scene
* Letter droplets
* Stabilized completed letters
* Soft success glow
* Word formation area

### Bottom Gameplay Panel

Include:

* Current Word
* Active Letter
* Word Progress
* Keyboard Coach overlay

Example:

```text
Current Word: rain
Instruction: Type the letters in order.
Active Letter: n
Word Progress: r a i _
```

---

## Purpose Panel

Droplets teaches students to build words letter-by-letter by typing falling raindrop letters in order. It reinforces phonics, spelling, keyboard recognition, and word formation through calm visual feedback.

The visual design should make the student feel:

* capable
* focused
* calm
* rewarded
* encouraged

The game should not feel:

* rushed
* chaotic
* punishing
* loud
* overstimulating

---

## Core Gameplay Loop Panel

1. Student selects grade level.
2. Rain scene loads.
3. A target word is chosen.
4. Letter droplets fall one-by-one.
5. Student types each letter in order.
6. Correct letters stabilize softly.
7. The word forms visually.
8. XP and progress are awarded.
9. Round summary saves progress.

---

## Visual Theme / Background Panel

### Setting

Magical rain garden

### Mood

Calm, gentle, rewarding

### Background

Soft clouds, rain streaks, glowing puddles, subtle plants

### Lighting

Cool blue and teal glow with warm highlights

### Colors

* deep navy
* sky blue
* teal
* soft purple
* white
* lime success glow
* small warm yellow/orange highlights

### Avoid

* violent storms
* dark frightening skies
* lightning overload
* chaotic motion
* combat objects
* enemies
* monetization icons

---

## Characters / Objects Panel

### Main Objects

Raindrops with letters

### Word Formation Area

Letters magnetize into the completed word after correct typing.

### Support Elements

* clouds
* puddles
* plants
* soft glow particles
* word tiles
* keyboard guide

### Instructional Support

Keyboard Coach overlay

### Optional Helper Character

Friendly cloud or rain sprite

### Avoid

* enemies
* combat objects
* scary storm characters
* monetization icons
* coins
* gems
* cash objects

---

## Player Interaction Panel

### Input Type

Keyboard

### Primary Action

Type target letters in order.

### Secondary Action

Use backspace to correct when appropriate.

### Mistake Handling

Gentle visual cue, no XP loss, retry allowed.

### Assist Option

Keyboard Coach highlights the target key.

### Interaction Example

```text
Target word: rain
Active droplet: n
Student presses: n
Result: droplet stabilizes, word progress updates
```

---

## Grade Scaling Panel

### Kindergarten–1st Grade

Use:

* single letters
* 2–4 letter words
* very slow droplets
* strong Keyboard Coach guidance
* large letters
* one droplet at a time

Example words:

```text
cat
dog
sun
map
rain
```

### 2nd–3rd Grade

Use:

* 4–6 letter words
* broader vocabulary
* more simultaneous droplets
* moderate pacing

Example words:

```text
bridge
planet
winter
garden
fraction
science
```

### 4th–5th Grade

Use:

* advanced vocabulary
* faster pace
* optional multiple word chains
* academic terms
* science/math/coding words

Example words:

```text
evidence
ecosystem
coordinate
hypothesis
equivalent
algorithm
```

---

## UI Layout Panel

### Top Bar

Back, title, grade, XP, accuracy, streak, sound toggle, pause

### Main Play Area

Rainfall scene with falling letter droplets

### Instruction Panel

Current word and task guidance

### Input Area

Active target letter and word progress

### Assist Area

Keyboard Coach overlay

### Round Summary

XP, accuracy, words completed, best streak, level progress

---

## Movement / Animation Panel

### Default Movement

Droplets fall slowly with slight sway.

### Correct Feedback

Droplet pauses and glows softly.

### Completion Animation

Letters magnetize into a full word.

### Reduced Motion

Use static fade and snap alignment.

### Avoid

* harsh shaking
* rapid flashing
* chaotic rain
* heavy lightning
* screen vibration
* jump-scare effects

---

## Sound Rules Panel

### Allowed Sounds

* soft chime
* gentle pop
* rain ambience
* calm completion tone
* subtle sparkle tone
* quiet keyboard tap

### Avoid Sounds

* coin sounds
* cash register sounds
* casino sounds
* slot-machine sounds
* buzzers
* harsh failure sounds
* intense thunder

### Trigger Moments

* correct letter
* word completion
* round completion
* optional pronunciation playback

### Mute Behavior

Must respect global sound toggle and game-level sound toggle.

---

## Feedback / Emotional Design Panel

### Correct Response

Use:

```text
Great job!
Nice work!
You got it!
```

Visual treatment:

* soft glow
* XP awarded
* droplet stabilizes
* progress advances

### Incorrect Response

Use:

```text
Try again.
Almost.
Find the highlighted key.
```

Visual treatment:

* subtle cue
* no XP loss
* retry allowed

### Missed Action

Use:

```text
Keep going.
Try the next one.
You’re getting closer.
```

Visual treatment:

* droplet reaches ground softly
* gentle splash
* continue play

### Completion Tone

Calm celebration

### Language to Use

* Try again
* Almost
* Nice work
* You’re getting closer
* Great job
* Keep going

### Language to Avoid

* Wrong
* Failed
* Bad
* Game over
* You lost
* Too slow

---

## Accessibility / Assist Modes Panel

Include:

* reduced motion
* sound toggle
* larger letters
* slower droplets
* reduced simultaneous targets
* Keyboard Coach always visible
* high contrast option
* touch-friendly menus
* support for struggling typists

### Assist Mode Labels

Use supportive labels:

```text
Slower Droplets
Larger Letters
Extra Guidance
Reduced Motion
Keyboard Coach
```

Avoid labels like:

```text
Easy Mode
Weak Mode
Beginner Only
```

---

## Codex Component Notes Panel

### Shared Components

Use existing shared components where available:

```text
GameTopBar
GradeSelector
XPProgress
RoundSummary
AssistControls
SoundToggle
KeyboardCoachOverlay
GameCard
AchievementToast
```

### Game-Specific Components

Create or refine:

```text
DropletsGame
RainEnvironment
FallingDroplet
WordFormationArea
TypingInputPanel
RainProgress
DropletsInstructionPanel
DropletsRoundSummary
```

### Hooks / Services

Use or create:

```text
useDropletsEngine
useKeyboardCoach
useGameProgress
useSoundSettings
useAssistSettings
awardXP
saveUserGameProgress
```

---

## Guardrails Panel

### Do Not Build

* monetization
* coins
* gems
* cash sounds
* cash register sounds
* casino sounds
* public leaderboard
* chat
* messaging
* harsh punishment
* violent framing
* enemies
* combat
* overstimulation
* intense thunder/lightning
* multiplayer for MVP
* full TTS engine unless already supported

---

## MVP vs Future Panel

### MVP

Include:

* falling droplets
* ordered typing
* word formation animation
* XP
* round summary
* Supabase save attempt
* basic accessibility toggles
* Keyboard Coach support
* simple grade-scaled word dataset

### Future

May include:

* pronunciation TTS
* theme packs
* teacher-assigned vocabulary
* AI-generated word lists
* advanced word chains
* phonics lessons
* spelling challenge mode
* vocabulary definition mode
* parent/teacher assignment alignment

---

## Testing Checklist Panel

Use checkboxes in the Figma visual.

```text
□ Route loads
□ Game appears in Gaming Hub
□ Grade selector changes difficulty
□ Droplets fall at expected pace
□ Typing input works correctly
□ Correct key stabilizes droplet
□ Incorrect key gives gentle feedback
□ Word formation animation triggers
□ XP awards correctly
□ Round summary appears
□ Supabase save attempts after round
□ Fail-safe save behavior works
□ Keyboard Coach highlights target key
□ Sound toggle works
□ Reduced motion works
□ No restricted reward language appears
□ Layout works on desktop and tablet
```

---

## Suggested 4:3 Layout

### Canvas

```text
1600 × 1200 px
```

### Suggested Visual Distribution

```text
Header: 1600 × 120
Identity chips: 1600 × 90
Main visual mockup: left 880 × 440
Purpose + loop panels: right 650 × 440
Middle content panels: 1600 × 260
Bottom detail panels: 1600 × 270
```

### Recommended Layout Structure

```text
------------------------------------------------
| Droplets Header + Identity Chips              |
------------------------------------------------
| Large Game Scene Mockup   | Purpose + Loop    |
| Rainfall + Keyboard Coach | Text Panels       |
------------------------------------------------
| Visual Theme | Characters | Interaction | UI   |
------------------------------------------------
| Motion | Sound | Feedback | Access | Codex    |
| Guardrails | MVP/Future | Testing             |
------------------------------------------------
```

---

## Figma Notes

### Use Visual Priority

The visual 1-pager should prioritize:

* game feel
* screen layout
* art direction
* interaction concept
* feedback style
* shared component alignment

It should not include every technical detail from the markdown spec.

### Pair With

```text
/docs/skills-games/droplets.md
```

### Recommended Figma Section Name

```text
Pilot Game Package – Droplets
```

### Recommended Frame Name

```text
Droplets – Visual 1-Pager
```

### Recommended Companion Frame Name

```text
Droplets – Markdown Spec Reference
```

---

## Visual Summary

Droplets is a calm, rain-themed typing game where students build words letter-by-letter by typing glowing raindrop letters in order. The design should feel magical and safe, with gentle motion, clear keyboard guidance, positive feedback, and strong accessibility support. The visual one-pager should help Codex and future designers understand the intended experience without overwhelming the implementation with excessive technical detail.

```
```
