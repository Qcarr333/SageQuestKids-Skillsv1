````markdown
# Droplets

**Sage Quest Kids – Skills Module**  
**Game Type:** Keyboard Calm / Phonics  
**Status:** MVP refinement spec  
**Primary Route:** `/gaming/droplets`  
**Game Key:** `droplets`

---

## 1. Identity

| Field | Value |
|---|---|
| Game Name | Droplets |
| Category | Keyboard Calm / Phonics |
| Route | `/gaming/droplets` |
| game_key | `droplets` |
| Recommended Grades | K–5 |
| Primary Skill | Letter sequencing and word formation |
| Secondary Skills | Phonics, spelling, typing rhythm, vocabulary, keyboard familiarity |

---

## 2. Purpose

Droplets is a calm educational typing game where letters appear inside falling raindrops. Students type the letters in order to form complete words, reinforcing phonics, spelling, keyboard familiarity, vocabulary recognition, and word construction.

The goal is not speed pressure. The goal is to help students visually and physically understand how letters combine into words while building confidence with the keyboard.

Droplets should feel:

- calm
- magical
- rewarding
- readable
- educational
- low-pressure
- confidence-building

Droplets should not feel:

- chaotic
- punishing
- combat-focused
- overstimulating
- arcade-stressful

---

## 3. Learning Goals

Droplets helps students improve:

- typing fluency
- letter sequencing
- phonics
- spelling
- word formation
- vocabulary recognition
- keyboard familiarity
- typing rhythm
- calm focus
- confidence with letter-to-key association

---

## 4. Core Gameplay Loop

1. Student selects grade level or enters from the Gaming Hub with a selected grade.
2. Rain environment loads.
3. A target word is selected from the grade-based content set.
4. Letters fall one-by-one inside animated droplets.
5. Student types each letter in the correct order.
6. Correct letters stabilize softly.
7. When all letters are typed correctly, the letters magnetize into the complete word.
8. Optional pronunciation/audio hook triggers.
9. XP and progress update.
10. End-of-round summary appears.
11. Progress attempts to save to Supabase.
12. If saving fails, gameplay continues locally and shows a quiet sync message.

---

## 5. Grade Scaling

### Kindergarten

Use:

- single letters
- 2–3 letter words
- very slow droplets
- one active droplet at a time
- large readable letters
- strong Keyboard Coach support
- no speed pressure

Example words:

```text
cat
dog
sun
map
red
big
````

### 1st Grade

Use:

* 3–4 letter words
* beginner sight words
* slow pacing
* one droplet at a time or very light overlap
* clear phonics support

Example words:

```text
fish
tree
play
book
jump
rain
```

### 2nd Grade

Use:

* 4–6 letter words
* simple vocabulary
* occasional overlapping droplets
* slightly faster pacing
* broader word categories

Example words:

```text
bridge
planet
winter
garden
yellow
school
```

### 3rd Grade

Use:

* larger vocabulary
* moderate pacing
* some simultaneous droplets
* grammar and academic word categories

Example words:

```text
fraction
science
adjective
multiply
weather
chapter
```

### 4th Grade

Use:

* academic vocabulary
* faster droplet pacing
* stronger spelling expectations
* optional multi-word phrase introduction

Example words:

```text
evidence
ecosystem
multiply
coordinate
describe
compare
```

### 5th Grade

Use:

* advanced vocabulary
* science/math/coding terms
* optional phrase mode
* stronger fluency expectations
* multiple word chains if appropriate

Example words:

```text
hypothesis
equivalent
algorithm
variable
inference
coordinate
```

---

## 6. UI Structure

### Top Bar

Include:

* Back to Gaming button
* game title: Droplets
* selected grade level
* XP earned this round
* accuracy
* current streak
* sound toggle
* pause button

### Main Play Area

Include:

* rainfall scene
* falling letter droplets
* stabilized letters
* soft background animation
* word formation space
* subtle success effects

### Instruction Panel

Include:

* current word or task
* simple directions
* optional category label
* optional phonics/vocabulary hint

Example:

```text
Current Word: rain
Type the letters in order.
```

### Input Area

Include:

* active target letter
* current word progress
* typed letters
* remaining letters
* correction state if needed

Example:

```text
Active Letter: n
Word Progress: r a i _
```

### Assist Area

Include:

* Keyboard Coach overlay
* target key highlight
* optional finger guidance
* home-row guidance
* show/hide control

### Round Summary

Include:

* XP earned
* words completed
* accuracy
* best streak
* vocabulary mastered
* level progress
* Play Again button
* Return to Gaming button

---

## 7. Game Mechanics

### Input Type

Keyboard.

Touch/click should not be the main interaction for gameplay, though menus and buttons should be touch-friendly.

### Primary Action

Student types the currently active letter in the correct order.

### Secondary Action

Student may use backspace to correct typed input where appropriate.

### Correct Behavior

When the student types the correct letter:

* active droplet stabilizes
* droplet glows softly
* letter remains visible
* progress advances to next letter
* XP may be awarded
* Keyboard Coach advances to next target key

### Incorrect Behavior

When the student types the wrong key:

* show subtle visual cue
* allow retry
* do not deduct XP
* do not trigger harsh sound
* do not reset the word immediately

Suggested feedback:

```text
Try again.
Almost.
Find the highlighted key.
```

Avoid:

```text
Wrong.
Failed.
Bad.
Game over.
```

### Missed Behavior

If a droplet reaches the ground before the correct key is typed:

* droplet lands softly
* gentle splash effect
* continue gameplay
* no harsh reset
* no XP deduction

For younger grades, missed droplets should be very forgiving.

### Word Completion

When all letters in a word are typed correctly:

* letters magnetize together
* full word forms visually
* word glows softly
* optional pronunciation hook triggers
* XP is awarded
* next word begins after a short pause

### Difficulty Scaling

Difficulty may scale through:

* droplet speed
* droplet spacing
* word length
* number of active droplets
* vocabulary complexity
* reduced hints
* increased target variety

Avoid sudden difficulty spikes.

---

## 8. Educational Modes

Support reusable content categories.

Suggested modes:

* phonics
* sight words
* spelling
* vocabulary
* science terms
* math terms
* coding terms
* grammar words
* sentence fragments

For MVP, prioritize:

```text
phonics
sight_words
spelling
vocabulary
```

Future modes may include:

```text
science_terms
math_terms
coding_terms
teacher_assigned_vocabulary
ai_generated_word_lists
```

---

## 9. Word Data Structure

Use a reusable content structure for words.

Example:

```ts
type DropletsWord = {
  id: string;
  grade_level: "K" | "1" | "2" | "3" | "4" | "5";
  category: "phonics" | "sight_words" | "spelling" | "vocabulary" | "science_terms" | "math_terms" | "coding_terms";
  word: string;
  display_word?: string;
  letter_speed: number;
  droplet_spacing_ms: number;
  xp_value: number;
  difficulty: "easy" | "medium" | "hard";
  phonics_hint?: string;
  definition_hint?: string;
};
```

Example record:

```ts
{
  id: "grade1_rain",
  grade_level: "1",
  category: "sight_words",
  word: "rain",
  display_word: "rain",
  letter_speed: 1.0,
  droplet_spacing_ms: 1400,
  xp_value: 10,
  difficulty: "easy",
  phonics_hint: "The word rain starts with r."
}
```

Advanced example:

```ts
{
  id: "grade5_hypothesis",
  grade_level: "5",
  category: "science_terms",
  word: "hypothesis",
  display_word: "hypothesis",
  letter_speed: 2.2,
  droplet_spacing_ms: 800,
  xp_value: 20,
  difficulty: "medium",
  definition_hint: "A scientific prediction based on evidence."
}
```

---

## 10. Visual Direction

### Visual Theme

Magical rain garden / calm educational rainstorm.

### Mood

* gentle
* rewarding
* polished
* calm
* magical
* confidence-building

### Background Elements

Use:

* soft clouds
* falling rain streaks
* glowing puddles
* subtle plants
* gentle particles
* word formation glow
* soft blue/teal environment

Optional helper:

* friendly cloud
* rain sprite
* droplet mascot

### Color Palette

Use:

* deep navy for contrast
* sky blue
* teal
* soft purple
* white
* lime success glow
* small warm yellow/orange highlights

### Avoid Visuals

Do not use:

* violent storms
* dark frightening skies
* lightning overload
* chaotic rain
* combat objects
* enemies
* destruction
* monetization icons
* coins
* gems
* cash visuals

---

## 11. Animation and Motion Rules

### Default Movement

Droplets fall slowly with slight sway.

Movement should be:

* readable
* smooth
* predictable
* gentle

### Correct Feedback

When a letter is typed correctly:

* droplet pauses
* glow appears
* letter stabilizes
* small sparkle or ripple may appear

### Completion Animation

When the word is complete:

* letters magnetize together
* full word aligns clearly
* word glows softly
* optional soft pulse
* then transition to next word

### Reduced Motion Version

If reduced motion is enabled:

* remove sway
* reduce falling speed animation intensity
* use static fade instead of magnet motion
* use snap alignment instead of animated pull
* minimize particle effects

### Avoid Motion

Do not use:

* rapid flashing
* harsh shaking
* chaotic rain
* intense lightning
* screen vibration
* abrupt jump scares
* overstimulating particle bursts

---

## 12. Sound Rules

### Allowed Sounds

Use soft placeholder hooks for:

* gentle chime
* soft pop
* light rain ambience
* calm completion tone
* subtle sparkle tone
* quiet keyboard tap

### Avoid Sounds

Do not use:

* coin sounds
* cash register sounds
* casino sounds
* slot-machine sounds
* harsh buzzers
* loud failure sounds
* intense thunder
* combat sounds

### Trigger Moments

Sound may trigger on:

* correct letter
* word completion
* round completion
* soft success milestone
* optional pronunciation playback

### Mute Behavior

All sounds must respect:

* global sound toggle
* game-level sound toggle
* user accessibility settings

If muted, visual feedback should still communicate progress.

---

## 13. Feedback and Emotional Design

### Correct Response

Use:

```text
Great job!
Nice work!
You got it!
```

Feedback style:

* soft glow
* gentle chime
* XP awarded
* visible progress

### Incorrect Response

Use:

```text
Try again.
Almost.
Look for the highlighted key.
```

Feedback style:

* subtle cue
* no XP loss
* no harsh sound
* retry allowed

### Missed Action

Use:

```text
Keep going.
Try the next one.
You’re getting closer.
```

Feedback style:

* droplet reaches ground softly
* small splash
* gameplay continues

### Completion Tone

Round completion should feel:

* calm
* encouraging
* celebratory but not overstimulating

### Language to Avoid

Avoid:

```text
Wrong
Failed
Bad
Game over
You lost
Too slow
```

---

## 14. Accessibility and Assist Modes

Required support:

* reduced motion
* sound toggle / mute
* larger letters
* slower droplets
* reduced simultaneous targets
* Keyboard Coach always visible option
* high contrast option
* touch-friendly menus
* keyboard-only gameplay support
* support for struggling typists

### Assist Mode Options

Suggested assist settings:

```ts
type DropletsAssistSettings = {
  reducedMotion: boolean;
  soundEnabled: boolean;
  highContrast: boolean;
  largerLetters: boolean;
  slowerDroplets: boolean;
  reducedSimultaneousTargets: boolean;
  keyboardCoachAlwaysVisible: boolean;
};
```

Assist modes should never be described as “easy mode” or framed negatively.

Use supportive labels:

```text
Slower Droplets
Larger Letters
Extra Guidance
Reduced Motion
Keyboard Coach
```

---

## 15. Keyboard Coach Integration

Droplets should integrate with the shared Keyboard Coach system.

When the active target letter changes:

* send target key to Keyboard Coach
* highlight the correct key
* optionally show finger guidance
* optionally show home-row return guidance
* advance to next letter after correct input

Example interaction:

```ts
keyboardCoach.setTarget({
  key: activeLetter,
  mode: "single_key",
  hint: "Press the highlighted key."
});
```

For a full word:

```ts
keyboardCoach.setSequence({
  sequence: word.split(""),
  currentIndex,
  mode: "word"
});
```

Keyboard Coach should be:

* visible by default for K–2
* optional/collapsible for older grades
* compatible with reduced motion
* non-obstructive to gameplay

---

## 16. XP and Progression

Use competency XP, not currency.

Do not use:

* coins
* gems
* money
* stores
* purchases
* cash sounds

### XP Awarded For

Award XP for:

* completed words
* typing accuracy
* combo streaks
* category mastery
* completing a round
* improvement over previous sessions
* new personal best

Do not deduct XP.

### Example XP Values

| Action                  |          XP |
| ----------------------- | ----------: |
| Short word completed    |        5 XP |
| Medium word completed   |       10 XP |
| Advanced word completed |       15 XP |
| Combo bonus             |       10 XP |
| Complete round          |       20 XP |
| High accuracy bonus     |       15 XP |
| New personal best       | 20 XP bonus |

### Mastery Signals

Track:

* words completed
* categories mastered
* accuracy improvement
* streak growth
* keyboard coach usage
* typing response time
* phonics accuracy

---

## 17. Supabase Data

Use the existing logged-in user profile and shared progress helpers where available.

Suggested helper functions:

```ts
getUserGameProgress(userId, "droplets");
saveUserGameProgress(userId, "droplets", progressData);
awardXP(userId, "droplets", amount, reason);
calculateLevelFromXP(xp);
```

### Save After Each Completed Round

Save:

```ts
type DropletsProgressData = {
  user_id: string;
  game_key: "droplets";
  grade_level: string;
  xp: number;
  level: number;
  best_score: number;
  total_sessions: number;
  total_correct: number;
  total_attempts: number;
  accuracy: number;
  current_difficulty: string;
  best_streak: number;
  mastered_categories: string[];
  mastered_words: string[];
  game_specific_stats: {
    words_completed: number;
    typing_speed?: number;
    phonics_accuracy?: number;
    combo_chain_length?: number;
    average_response_time?: number;
    keyboard_coach_used?: boolean;
    pronunciation_plays?: number;
    missed_droplets?: number;
    assist_mode_used?: boolean;
  };
  updated_at: string;
};
```

### Fail-Safe Save Behavior

If Supabase save fails:

* do not crash
* continue locally
* preserve round summary
* show quiet message:

```text
Progress will sync when available.
```

---

## 18. Components and Hooks

### Shared Components

Reuse where available:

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

## 19. Suggested File Structure

Adapt to the existing project structure.

Suggested structure:

```text
/app/gaming/droplets/page.tsx
/components/games/droplets/DropletsGame.tsx
/components/games/droplets/RainEnvironment.tsx
/components/games/droplets/FallingDroplet.tsx
/components/games/droplets/WordFormationArea.tsx
/components/games/droplets/TypingInputPanel.tsx
/components/games/droplets/RainProgress.tsx
/components/games/droplets/DropletsRoundSummary.tsx
/hooks/games/useDropletsEngine.ts
/data/games/dropletsWords.ts
```

Use the actual existing app structure if different.

---

## 20. Guardrails / Do Not Build

Do not build:

* monetization
* coins
* gems
* cash sounds
* cash register sounds
* store/shop system
* public leaderboard
* chat
* messaging
* harsh punishment
* violent framing
* combat mechanics
* multiplayer for MVP
* intense thunder/lightning effects
* overstimulation
* complex weather simulation
* full TTS engine unless already available

---

## 21. MVP Scope

The MVP should include:

* `/gaming/droplets` route
* Gaming Hub card
* grade selector support
* rainfall play area
* falling letter droplets
* ordered letter typing
* word formation animation
* basic word dataset
* Keyboard Coach integration
* XP calculation
* round summary
* Supabase save attempt
* fail-safe save behavior
* sound toggle
* reduced motion support
* assist mode basics

---

## 22. Future Scope

Future improvements may include:

* pronunciation TTS
* teacher-assigned vocabulary
* AI-generated word lists
* theme packs
* expanded curriculum modes
* phonics-specific lessons
* parent/teacher assignment alignment
* detailed mastery dashboards
* seasonal rain environments
* advanced multi-word chains
* spelling challenge mode
* vocabulary definition mode

Do not implement future scope items in MVP unless the existing app already supports them cleanly.

---

## 23. Testing Checklist

### Route and Rendering

* [ ] `/gaming/droplets` loads successfully.
* [ ] Game card appears on Gaming Hub.
* [ ] Game title and route are correct.
* [ ] Layout works on desktop.
* [ ] Layout works on tablet.

### Grade Scaling

* [ ] Grade selector changes word difficulty.
* [ ] Kindergarten uses slow single-droplet flow.
* [ ] 4th/5th grade uses advanced vocabulary.
* [ ] Droplet speed and spacing adjust by grade.
* [ ] Letter size remains readable.

### Gameplay

* [ ] Droplets fall at expected pace.
* [ ] Active target letter displays correctly.
* [ ] Typing correct letter stabilizes droplet.
* [ ] Typing incorrect key gives gentle retry cue.
* [ ] Backspace correction works where applicable.
* [ ] Missed droplet does not harshly reset game.
* [ ] Completed word forms visually.
* [ ] Next word loads after completion.

### Keyboard Coach

* [ ] Keyboard Coach receives active target key.
* [ ] Target key highlights correctly.
* [ ] Word sequence guidance works.
* [ ] Overlay can be hidden or collapsed.
* [ ] Reduced motion mode affects Keyboard Coach animation.

### XP and Progress

* [ ] XP awards correctly for completed words.
* [ ] Combo/streak updates correctly.
* [ ] Round summary appears.
* [ ] Accuracy calculates correctly.
* [ ] New personal best is detected where supported.

### Supabase

* [ ] Progress save attempts after completed round.
* [ ] Correct `game_key` is used: `droplets`.
* [ ] Saved stats include `game_specific_stats`.
* [ ] App does not crash if save fails.
* [ ] Fail-safe message appears when needed.

### Accessibility

* [ ] Sound toggle works.
* [ ] Reduced motion works.
* [ ] Larger letters mode works or is safely stubbed.
* [ ] Slower droplets mode works or is safely stubbed.
* [ ] High contrast option works or is safely stubbed.
* [ ] Game remains playable without audio.

### Guardrails

* [ ] No coins.
* [ ] No gems.
* [ ] No cash sounds.
* [ ] No store/shop language.
* [ ] No public leaderboard.
* [ ] No chat/messaging.
* [ ] No harsh punishment language appears.
* [ ] No violent/combat framing appears.

---

## 24. Codex Refinement Instruction

When using this spec with Codex, use this instruction style:

```text
Refine the existing Droplets implementation using this markdown spec and the Droplets visual one-pager. Do not rebuild from scratch unless the route/component is missing. Reuse existing Gaming Hub, Supabase progress helpers, Keyboard Coach, XP system, accessibility controls, and shared UI components wherever available. Prioritize MVP functionality, readable UI, gentle motion, and child-safe interaction. After changes, verify the testing checklist.
```

---

## 25. Acceptance Criteria

Droplets is acceptable when:

* the route loads
* the game is playable
* students can type falling letters in order
* words form visually after completion
* grade selection affects difficulty
* Keyboard Coach highlights the active key
* XP and round summary work
* progress attempts to save to Supabase
* save failure does not break gameplay
* accessibility controls are supported or safely stubbed
* all sound/visual guardrails are respected

```
```
