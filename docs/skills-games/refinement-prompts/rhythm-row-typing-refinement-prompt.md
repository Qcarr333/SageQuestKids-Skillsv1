````markdown
# Rhythm Row Typing Refinement Prompt

**File:** `/docs/skills-games/refinement-prompts/rhythm-row-typing-refinement-prompt.md`  
**Game:** Rhythm Row Typing  
**Module:** Sage Quest Kids – Skills  
**Prompt Type:** Codex refinement prompt  
**Purpose:** Refine or complete the Rhythm Row Typing rhythm-keyboarding game using the existing Sage Quest Kids codebase, shared systems, and prepared implementation-support assets.

---

## Codex Prompt

You are working inside the existing Sage Quest Kids application.

Goal:

Refine or complete the **Rhythm Row Typing** Skills Module game.

Rhythm Row Typing is a K–5 educational keyboarding and rhythm typing game where students practice typing letters, home-row patterns, key sequences, short words, phrases, number patterns, and coding-style prompts in time with gentle beat cues.

The game helps students improve:

- keyboard familiarity
- typing rhythm
- typing flow
- home row confidence
- timing awareness
- typing accuracy
- hand coordination
- smooth key transitions
- rhythm confidence
- finger movement fluency

Rhythm Row Typing should feel musical, smooth, satisfying, low-pressure, calming, educational, readable, and supportive.

It should not feel like a fast arcade rhythm game, Guitar Hero, Dance Dance Revolution, a public performance contest, a nightclub game, a combat rhythm game, or a punishing timing test.

The focus is:

```text
building smooth typing flow and hand confidence
````

Do not copy existing games, brands, UI, audio, or art.

---

## Important Architecture Rules

Do not rebuild the entire app.

Do not create a new authentication system.

Do not create a new profile system.

Do not create a new progress backend.

Do not create a separate Keyboard Coach or duplicate VisualKeyboard if a shared keyboard guidance system already exists.

Do not create duplicate top bars, pause modals, assist panels, round summaries, save-status systems, or keyboard guidance systems if shared versions already exist.

Use existing shared systems wherever available:

```text
Shared Game Shell
Keyboard Coach
Accessibility / Assist Controls
XP / Round Summary System
Supabase Progress Layer
Gaming Hub
grade selector
existing user profile
existing Supabase helpers
existing XP/progression helpers
existing styling/design system
existing shared game components
```

If Rhythm Row Typing already exists in the repo, refine it instead of replacing it wholesale.

---

## Primary Route

Create, complete, or refine:

```text
/gaming/rhythm-row-typing
```

The game should be reachable from the existing Gaming Hub.

---

## Gaming Hub Integration

Add or verify the Rhythm Row Typing card in the Gaming Hub.

Game card:

```text
Title: Rhythm Row Typing
Description: Follow rhythmic typing patterns and build smooth keyboard skills through music and movement.
Skills: Keyboarding, rhythm, typing flow, home row confidence, timing
Recommended grades: K–5
```

Do not create a separate hub or route system.

---

## Primary Asset References

Use these implementation-support assets:

```text
/assets/skills/rhythm-row-typing/background.png
/assets/skills/rhythm-row-typing/sprite-sheet.png
/assets/skills/rhythm-row-typing/ui-state-sheet.png
/assets/skills/rhythm-row-typing/interaction-state-diagram.png
/assets/skills/rhythm-row-typing/asset-manifest.md
/assets/skills/rhythm-row-typing/animation-notes.md
/assets/skills/rhythm-row-typing/sound-notes.md
/assets/skills/rhythm-row-typing/reference/README.md
```

These assets are planning/reference materials. Do not force exact pixel-perfect recreation unless the current project architecture supports it.

Use the written notes and manifest as the stronger source of truth when visual assets conflict with implementation constraints.

---

## Related Shared-System References

Use these shared-system specs if they exist:

```text
/docs/skills-games/shared-systems/shared-game-shell-spec.md
/docs/skills-games/shared-systems/keyboard-coach-spec.md
/docs/skills-games/shared-systems/accessibility-assist-controls-spec.md
/docs/skills-games/shared-systems/xp-round-summary-system-spec.md
/docs/skills-games/shared-systems/supabase-progress-layer-spec.md
```

---

## Existing Original Prompt Reference

The original build prompt established these core requirements:

```text
/docs/skills-games/initial-build-prompts/Rhythm-Row-Typing.md
```

If this exact file path does not exist, use the available original Rhythm Row Typing prompt content in the repo or the current planning docs.

Preserve the original intent:

* K–5 educational rhythm typing mini-game
* `/gaming/rhythm-row-typing`
* Gaming Hub integration
* grade-scaled letters, words, home-row patterns, number-row patterns, symbols, phrases, and coding-style prompts
* calm rhythm lanes and timing target zone
* generous timing windows
* shared VisualKeyboard or Keyboard Coach integration
* XP/progression
* Supabase save behavior
* accessibility support
* sound toggle
* no coins/gems/cash
* no store/shop
* no public leaderboard
* no chat
* no harsh punishment
* no fast arcade rhythm pressure
* no concert battle or public performance pressure

---

## Core Product Concept

Students type highlighted letters, words, or typing patterns in rhythm with calm visual timing cues.

Students may type:

```text
single letters
home-row patterns
letter patterns
short words
sight words
short phrases
number-row patterns
symbol patterns
academic vocabulary
coding-style patterns
sentence fragments
```

Correct typing and timing can:

```text
light a rhythm lane
complete a beat target
grow a flow streak
fill a pattern progress path
build a soft glowing trail
activate a calm music visualizer
advance the pattern
complete a rhythm phrase
earn XP as skill progress
```

The game should feel:

```text
musical
smooth
satisfying
low-pressure
calming
educational
private-practice oriented
readable
confidence-building
supportive
```

It should not feel:

```text
fast arcade rhythm
concert battle
public performance competition
nightclub
combat
casino-like
loot-based
stressful
punishing
leaderboard-driven
```

---

## Core Gameplay Loop

Implement or refine this loop:

```text
Student enters /gaming/rhythm-row-typing
→ Shared Game Shell loads
→ user/profile/progress context loads
→ grade context is resolved
→ assist settings load
→ Keyboard Coach settings load
→ Rhythm Pattern dataset loads
→ Ready state appears
→ student starts rhythm round
→ grade-based rhythm pattern is selected
→ beat sequence is built
→ current beat index starts at 0
→ current target key / pattern token is determined
→ current target key is sent to Keyboard Coach
→ rhythm lanes and beat targets appear
→ student presses/types key during timing window
→ Rhythm Row Typing validates input and timing
→ Perfect / Good timing advances pattern progress
→ Early / Late timing gives supportive guidance
→ Missed / wrong key gives gentle retry
→ pattern completion awards XP/progress credit
→ next pattern appears or round ends
→ XP / Round Summary appears
→ Supabase Progress Layer saves round result
```

Important:

```text
Rhythm Row Typing validates timing and input.
Keyboard Coach only renders guidance.
The rhythm lanes show beat targets.
The bottom keyboard is the only Keyboard Coach.
Early/Late is timing guidance, not punishment.
```

---

## Shared-System Ownership

### Rhythm Row Typing owns

```text
rhythm lanes
beat targets
active key prompt token
timing windows
timing validation
pattern generation
pattern progress
Perfect / Good / Early / Late / Missed feedback
missed beat / retry behavior
pattern complete behavior
game-specific stats
```

### Shared Game Shell owns

```text
route wrapper
top bar
Back to Gaming
grade context display
XP / accuracy / streak placement
sound control
assist access
pause access
pause modal
summary placement where applicable
```

### Keyboard Coach owns

```text
bottom keyboard overlay
target key highlight
home-row guidance
finger/path guidance
Keyboard Coach display mode
Keyboard Coach reduced-motion behavior
Keyboard Coach high-contrast behavior
```

### Accessibility / Assist Controls owns

```text
Slower Beat
Larger Beat Targets
Larger Letters
Reduced Motion
High Contrast
Sound
Reduced Simultaneous Targets
Simplified Patterns
Extra Timing Hints
Practice Without Timer
Keyboard Coach settings access
preference saving if supported
```

### XP / Round Summary System owns

```text
Round Complete summary
XP Earned
Level Progress
Accuracy
Timing Accuracy
Best Streak
Correct / Attempts
game-specific stats display
Play Again
Return to Gaming
save status display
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
Rhythm Row Typing
Grade
XP
Accuracy
Streak / Flow Streak
Sound
Assist
Pause
```

Do not create duplicate top bars.

### Main Rhythm Area

Rhythm Row Typing owns this area.

Include:

```text
magical rhythm studio background
rhythm lanes
incoming beat targets or moving prompt targets
timing target zone
active key prompt token
current pattern display
typed pattern progress
flow/combo indicator
optional calm music visualizer
gentle feedback messages
pattern-complete visuals
```

### Typing Support Area

Use shared Keyboard Coach or existing VisualKeyboard if available.

Expected:

```text
one integrated bottom Keyboard Coach overlay
current target key highlighted
home row A S D F / J K L ; highlighted
left/right hand resting positions where supported
finger guidance where supported
Full / Compact / Minimal / Hidden modes if supported
keyboard guide toggle
```

Do not create a separate right-side keyboard.

Do not duplicate keyboard guidance.

Do not bake a full keyboard panel into the rhythm studio scene.

### End-of-Round Summary

Use XP / Round Summary System if available.

Include:

```text
XP earned
Patterns completed
Keys practiced
Accuracy
Timing accuracy
Best streak / longest rhythm streak
Correct / Attempts
Level Progress
Game-specific stats
Play Again
Return to Gaming
Progress saved.
Progress will sync when available.
```

---

## Visual Direction

Use the prepared Rhythm Row Typing visual direction:

```text
deep navy background
magical rhythm studio environment
twilight blue
sky blue
teal rhythm glow
soft cyan highlights
soft purple retry/assist states
lime perfect timing glow
sky blue good timing glow
warm gold beat accents
gentle lavender music accents
white/slate rounded panels
warm orange sync-later/fail-soft status only
calm rhythm lanes and beat-pad details
clear readable key prompt tokens
clear readable timing rings
```

Avoid:

```text
coins
gems
cash
wallet
store/shop visuals
loot chest
public leaderboard
ranking
chat
combat UI
weapons
enemies
scary stage lighting
concert crowd
public performance pressure
nightclub/club battle visuals
harsh red failure UI
Game Over screen
system-error style failure screens
full baked-in keyboard panel inside the rhythm studio
duplicate shared UI
readable song lyrics baked into the background
```

---

## Challenge / Task System

Create or refine a flexible rhythm challenge/task system.

Suggested task types:

```text
rhythm_letter
rhythm_pattern
rhythm_word
rhythm_phrase
rhythm_home_row
rhythm_number_row
rhythm_symbol_pattern
rhythm_sentence
rhythm_coding_pattern
single_key_beat
home_row_pattern
alternating_hands_pattern
short_key_sequence
letter_pattern
word_rhythm_pattern
phrase_rhythm_pattern
number_row_rhythm
timing_practice_pattern
```

Each task object should include:

```ts
type RhythmRowTypingTaskType =
  | "rhythm_letter"
  | "rhythm_pattern"
  | "rhythm_word"
  | "rhythm_phrase"
  | "rhythm_home_row"
  | "rhythm_number_row"
  | "rhythm_symbol_pattern"
  | "rhythm_sentence"
  | "rhythm_coding_pattern"
  | "single_key_beat"
  | "home_row_pattern"
  | "alternating_hands_pattern"
  | "short_key_sequence"
  | "letter_pattern"
  | "word_rhythm_pattern"
  | "phrase_rhythm_pattern"
  | "number_row_rhythm"
  | "timing_practice_pattern";

type RhythmRowTypingDifficulty = "easy" | "medium" | "hard";

type RhythmRowTypingTask = {
  grade_level: number;
  task_type: RhythmRowTypingTaskType;
  prompt_sequence: string[];
  bpm: number;
  timing_window: number;
  instruction: string;
  xp_value: number;
  difficulty: RhythmRowTypingDifficulty;
  highlighted_keys?: string[];
  pattern_label?: string;
};
```

Example:

```ts
const exampleTask: RhythmRowTypingTask = {
  grade_level: 2,
  task_type: "rhythm_word",
  prompt_sequence: ["cat", "run", "jump"],
  bpm: 70,
  timing_window: 450,
  instruction: "Type the words with the rhythm.",
  xp_value: 15,
  difficulty: "easy",
  highlighted_keys: ["c", "a", "t", "r", "u", "n", "j", "m", "p"]
};
```

Older-grade example:

```ts
const olderGradeTask: RhythmRowTypingTask = {
  grade_level: 5,
  task_type: "rhythm_coding_pattern",
  prompt_sequence: ["x", "=", "5"],
  bpm: 95,
  timing_window: 320,
  instruction: "Follow the coding rhythm pattern.",
  xp_value: 30,
  difficulty: "medium",
  highlighted_keys: ["x", "=", "5"],
  pattern_label: "coding rhythm"
};
```

---

## Rhythm System

Keep MVP rhythm system simple.

Recommended:

```text
predictable scrolling
fixed timing lane
simple animation loops
soft beat indicators
generous timing windows
requestAnimationFrame only where needed
timed state updates
reusable rhythm lane components
```

Do not build:

```text
advanced music synchronization engine
multiplayer rhythm systems
complex beat maps
strict music timing engine
public performance scoring system
```

Timing should prioritize:

```text
confidence building
rhythm familiarity
typing flow
generous acceptance
```

---

## Timing Ratings

Use supportive timing ratings.

Recommended internal timing results:

```text
perfect
good
early
late
missed
wrong_key
```

Student-facing copy can use:

```text
Perfect!
Nice timing!
Great rhythm!
A little early — try the next beat.
A little late — keep listening.
Keep going — try the highlighted key.
```

Original prompt suggested:

```text
Great
Good
Nice Try
```

These are acceptable, especially if the current app already uses those terms.

Avoid:

```text
Miss
Fail
Bad
Bad rhythm
Wrong
Too slow
Game Over
You Lost
```

Important:

```text
Early/Late is timing guidance, not punishment.
Good timing should still feel successful.
Missed Beat is a retry/support state, not failure.
```

---

## Timing Windows

Use generous timing windows.

Suggested baseline:

```text
K–1: 1200ms–1600ms beat interval; 450ms–650ms timing window
2nd–3rd: 900ms–1300ms beat interval; 350ms–550ms timing window
4th–5th: 700ms–1100ms beat interval; 280ms–450ms timing window
```

Assist settings may adjust:

```text
Slower Beat → beatIntervalMs = baseBeatIntervalMs * 1.35
Slower Beat → timingWindowMs = baseTimingWindowMs * 1.25
Practice Without Timer → removes round timer pressure
Simplified Patterns → reduces sequence length
Reduced Simultaneous Targets → reduces visible upcoming beats
```

Tune through playtesting.

Do not make K–2 feel timed or stressful.

---

## Grade-Based Difficulty

Use grade context to select challenge difficulty and content.

### Kindergarten

Use:

```text
single letters only
very slow rhythm
large timing windows
large text
home row guidance always visible
no timer pressure
Keyboard Coach visible by default
```

Examples:

```text
A
S
M
T
```

### 1st Grade

Use:

```text
single letters
simple repeating patterns
home row practice
slow rhythm
large readable prompts
```

Examples:

```text
A S A S
F J F J
```

### 2nd Grade

Use:

```text
short words
letter patterns
sight words
number row introduction
generous timing
```

Examples:

```text
cat
run
the
1 2 3
```

### 3rd Grade

Use:

```text
longer words
home row sequences
number row patterns
short phrases
moderate rhythm pace
```

Examples:

```text
planet
helper
A S D F
type fast
```

### 4th Grade

Use:

```text
vocabulary words
multi-row typing
symbol integration
short sentence fragments
coding-style simple patterns
```

Examples:

```text
fraction
keyboard
x = 5
type the clue
```

### 5th Grade

Use:

```text
academic vocabulary
number/symbol integration
coding-style patterns
sentence-level typing
longer phrase rhythm
```

Examples:

```text
evidence
variable
if x == 5
follow the pattern
```

---

## Input Behavior

Typing should:

```text
use focused keyboard input
support keyboard-first interaction
support Backspace if typed-buffer tasks require correction
support Enter submit for full-answer tasks if used
support single-key rhythm beats
support multi-character words/phrases
support symbols and number row where grade-appropriate
maintain typed pattern progress
not harshly clear progress after one mistake
highlight active target key when applicable
show timing target zone
transition smoothly between beat steps
```

Validation flow:

```text
Student presses key
→ normalize key input
→ capture input timestamp
→ total_attempts + 1
→ compare input key to current target key
→ correct key?
→ compare timestamp to beat timing window
→ determine timing result
```

Correct key + Perfect/Good timing:

```text
mark beat target complete
keys_practiced + 1
total_correct + 1
perfect_beats + 1 or good_beats + 1
current_streak + 1
update best_streak
update average timing offset
lock key into pattern progress
award small XP / progress credit
advance current beat index
send next target key to Keyboard Coach
```

Early/Late timing:

```text
detect correct key outside ideal window
show supportive timing guidance
record early_presses or late_presses
update average timing offset
do not deduct XP
count as partial / retry / continue based on grade rules
```

Missed/wrong key:

```text
show gentle retry feedback
missed_beats + 1 when applicable
keep or reset current beat based on grade rules
Keyboard Coach highlights needed key
typed progress does not harshly reset
do not deduct XP
allow retry / continue next beat
```

Friendly retry copy:

```text
Keep going — try the highlighted key.
```

---

## Grade-Based Missed Beat Behavior

Recommended MVP rule:

```text
K–2:
Replay same target slowly or keep the same key active.

3rd–5th:
Continue pattern but allow recovery.
```

No grade should show a harsh failure screen.

Do not heavily punish missed beats.

---

## Flow / Combo System

Combo should reward:

```text
consistency
smoothness
flow
typing confidence
rhythm familiarity
```

Recommended labels:

```text
Flow Streak
Smooth Combo
Rhythm Chain
Longest Rhythm Streak
```

Avoid:

```text
public rank
leaderboard position
punishment meter
failure meter
combo break shame
```

Do not punish combo breaks harshly.

Do not deduct XP for mistakes.

---

## XP and Progression

Use competency XP, not currency.

Award XP for:

```text
correct typing
Perfect timing
Good timing
rhythm consistency
completing patterns
completing rounds
smooth combo streaks
high accuracy
high timing accuracy
new personal best
mastered keys/patterns
improvement over previous rounds
```

Do not deduct XP.

Example XP values:

```text
correct key: 1 XP
correct word: 4 XP
Perfect timing: +1 bonus XP
Good timing: standard XP
smooth combo streak: 10 XP
complete pattern: 5 XP
complete round: 15 XP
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
```

XP is educational progress, not money or currency.

---

## Round Structure

Default round:

```text
60–90 seconds
```

Kindergarten:

```text
shorter challenge-count rounds
very slow rhythm
no timer pressure
large text and targets
Keyboard Coach visible by default
```

K–2:

```text
avoid harsh time pressure
prioritize confidence, rhythm familiarity, and home-row comfort
```

Older grades:

```text
optional faster patterns
longer prompts
symbol/coding-style patterns
Keyboard Coach optional / collapsible
```

Round supports:

```text
Start
Pause
Resume
Restart Pattern
End Round
Play Again
Return to Gaming
```

---

## Assist Settings Integration

Rhythm Row Typing should consume shared Accessibility / Assist Controls.

Relevant settings:

```text
soundEnabled
reducedMotion
highContrast
largerLetters
largerTargets
largerBeatTargets
slowerBeat
slowerMode
reducedSimultaneousTargets
simplifiedPatterns
extraTimingHints
practiceWithoutTimer
keyboardCoachEnabled
keyboardCoachMode
showHomeRow
showFingerGuidance
showPathHint
```

Setting effects:

```text
Slower Beat → slower beat interval and wider timing window
Larger Beat Targets → larger timing rings and beat pads
Larger Letters → larger key prompt labels and pattern text
Reduced Motion → static beat rings, no pulsing lanes, fewer particles
High Contrast → stronger beat target borders and clearer key tokens
Reduced Simultaneous Targets → fewer visible upcoming beats
Simplified Patterns → shorter key pattern
Extra Timing Hints → visible beat count / timing cue earlier
Practice Without Timer → removes timer pressure
Keyboard Coach Mode → shared Keyboard Coach display mode
Show Home Row → shared Keyboard Coach home-row guidance
Show Finger Guidance → shared Keyboard Coach finger guidance
Show Path Hint → shared Keyboard Coach path hint
Sound → mute/unmute Rhythm Row Typing sound hooks
```

Assist use should never reduce XP.

Do not show assist use publicly.

Do not call settings Easy Mode, Weak Mode, Bad at Typing, Bad Rhythm, Slow Learner, or Remedial Mode.

---

## Keyboard Coach / VisualKeyboard Integration

Use the shared Keyboard Coach overlay or shared VisualKeyboard component if that is what the app currently uses.

Requirements:

```text
standard QWERTY layout if keyboard is visible
highlight current target key
highlight number row when relevant
highlight symbol keys when relevant
highlight home row A S D F / J K L ;
show left/right hand resting positions where practical
support finger guidance where practical
support keyboard guide toggle
support Full / Compact / Minimal / Hidden modes if available
visible by default for K–2
optional/collapsible for older grades
support reduced motion
support high contrast
```

Important:

```text
Rhythm Row Typing validates timing and input.
Keyboard Coach only renders guidance.
The rhythm lanes show beat targets.
The bottom keyboard is the only Keyboard Coach.
```

Do not create duplicate keyboard panels.

Do not show a separate right-side Keyboard Coach.

Do not bake a full keyboard panel into the rhythm studio.

---

## Pause / Resume Behavior

Pause flow:

```text
User clicks Pause
→ Shared Game Shell sets isPaused = true
→ Rhythm Row Typing freezes beat lanes
→ pause timer
→ disable gameplay input
→ freeze beat target movement / timing windows
→ show shared pause modal
```

Resume flow:

```text
isPaused = false
→ resume timer
→ re-enable input
→ keep Keyboard Coach in correct state
→ keep current target key
→ resume beat timing safely
```

Restart:

```text
reset current pattern state
return to Ready or start new pattern
```

Exit:

```text
cleanup temporary game state
clear Keyboard Coach target
navigate to Gaming Hub
```

---

## End Round / Summary Flow

At round end:

```text
stop beat progression
freeze current rhythm state
calculate XP earned
calculate accuracy
calculate timing accuracy
calculate best streak
calculate average timing offset
build Rhythm Row Typing game_specific_stats
build SkillGameRoundResult
show XP / Round Summary System
attempt Supabase save
```

Recommended Rhythm Row Typing stats:

```ts
type RhythmRowTypingRoundStats = {
  patterns_completed: number;
  keys_practiced: number;
  perfect_beats?: number;
  good_beats?: number;
  early_presses?: number;
  late_presses?: number;
  missed_beats?: number;
  average_timing_accuracy?: number;
  timing_accuracy?: number;
  longest_combo?: number;
  longest_rhythm_streak?: number;
  bpm_completed?: number;
  mastered_keys?: string[];
  mastered_patterns?: string[];
  keyboard_guide_used?: boolean;
  average_response_time?: number;
  average_timing_offset?: number;
  total_correct: number;
  total_attempts: number;
  best_streak: number;
  current_streak: number;
  keyboard_coach_mode?: "full" | "compact" | "minimal" | "hidden";
  assist_settings_used?: boolean;
  grade_level?: string;
};
```

Recommended round result:

```ts
type RhythmRowTypingRoundResult = {
  game_key: "rhythm_row_typing";
  grade_level?: string;
  xp_earned: number;
  accuracy?: number;
  timing_accuracy?: number;
  total_correct: number;
  total_attempts: number;
  best_streak: number;
  game_specific_stats: RhythmRowTypingRoundStats;
};
```

---

## Supabase Integration

Use existing logged-in user profile and existing helper functions where possible.

Existing or expected helpers may include:

```text
getUserGameProgress(userId, "rhythm_row_typing")
saveUserGameProgress(userId, "rhythm_row_typing", progressData)
awardXP(userId, "rhythm_row_typing", amount, reason)
calculateLevelFromXP(xp)
```

Save after completed round:

```text
user_id
game_key: rhythm_row_typing
grade_level
xp
level
best_score
total_sessions
total_correct
total_attempts
accuracy
current_difficulty
best_combo
best_streak
mastered_keys
mastered_patterns
game_specific_stats
updated_at
```

Game-specific stats may include:

```text
average_timing_accuracy
timing_accuracy
longest_combo
longest_rhythm_streak
bpm_completed
patterns_completed
keys_practiced
keyboard_guide_used
average_response_time
average_timing_offset
perfect_beats
good_beats
early_presses
late_presses
missed_beats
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
soft beat
calm synth tone
gentle chime
light keyboard tap
soft musical pulse
calm completion tone
soft metronome tick
warm rhythm-pad tone
gentle timing cue
```

Avoid:

```text
coin sounds
cash register sounds
casino sounds
slot-machine sounds
loot chest sounds
leaderboard fanfare
crowd roar
public applause pressure
loud buzzer
failure/shame sounds
nightclub bass drop
combat sounds
weapon sounds
```

Sound should be optional and respect:

```text
soundEnabled
global mute
Shared Game Shell sound toggle
Accessibility / Assist Controls sound setting
```

No critical feedback should be audio-only.

Music should be:

```text
calm
light
supportive
low-pressure
```

Avoid:

```text
aggressive EDM
intense rhythm pressure
stressful pacing
```

---

## Animation Requirements

Use the Rhythm Row Typing animation notes.

Core expectations:

```text
beat targets are readable
active key prompt is obvious
timing ring is clear
pattern progress is clear
Perfect/Good feedback advances the pattern
Early/Late feedback is guidance, not punishment
Missed/Retry feedback is gentle and non-punitive
pattern completion feels rewarding without coins/gems/cash
pause freezes gameplay correctly
assist settings apply immediately where safe
reduced motion is respected
high contrast improves readability
```

Avoid:

```text
nightclub/strobe lighting
concert battle visuals
public performance pressure
combat effects
screen shake
rapid flashing
chaotic movement
coin/gem/cash reward effects
casino-style animation
loot chest effects
Game Over screens
failure explosions
system-error style screens
```

---

## Accessibility Requirements

Required:

```text
large readable text
high contrast mode
reduced motion support
sound toggle
mute option
keyboard navigable menus
clear instructions
no rapid flashing
avoid tiny UI elements
avoid time pressure for K–2
touch-friendly buttons
clear focus states
provide visual feedback without relying only on sound
```

Assist options:

```text
slower BPM / slower beat
larger timing windows
larger beat targets
larger letters
keyboard guide always visible
simplified prompts / simplified patterns
reduced motion
high contrast
extra timing hints
practice without timer
reduced visual intensity
```

Do not shame students for using assist modes.

Do not reduce XP because assist settings were used.

---

## Achievements

Use existing achievement helper if available.

Suggested achievements:

```text
first_rhythm_round
smooth_flow_10
home_row_rhythm
typing_conductor
rhythm_master_level_1
pattern_explorer
beat_builder
timing_helper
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

Do not build a complex rhythm engine.

Do not build advanced music synchronization, multiplayer rhythm systems, complex beat maps, or public performance scoring.

Keep code modular and easy to extend.

Recommended architecture:

```text
RhythmRowTypingGame
RhythmLane
TimingZone
RhythmPrompt
BeatTarget
KeyPromptToken
FlowStreakMeter
RhythmProgressPanel
useRhythmRowTypingEngine
```

Only create these components if they fit the existing repo structure.

If existing shared components already cover some responsibilities, reuse them.

Do not create a new `VisualKeyboard` if the shared Keyboard Coach or existing VisualKeyboard already covers keyboard guidance.

---

## MVP Scope

MVP should include:

```text
/gaming/rhythm-row-typing route
Gaming Hub card
grade-based rhythm task dataset
ready/start state
rhythm lane gameplay loop
one primary active target at a time
current key prompt token
timing target zone
typed pattern progress
pattern progress display
instruction/challenge panel
Keyboard Coach or shared VisualKeyboard integration
home-row guidance
correct input handling
Perfect / Good timing feedback
Early / Late timing guidance
missed beat / retry behavior
pattern completion handling
XP/streak/accuracy/timing accuracy tracking
round timer or challenge goal
pause/resume
assist settings consumption
reduced motion behavior
high contrast behavior
larger beat targets/letters where practical
slower beat where practical
simplified patterns where practical
extra timing hints where practical
practice without timer where practical
shared round summary
Supabase save attempt
fail-soft save copy
sound hooks or safe stubs
```

Do not overbuild complex beat maps, music syncing, AI-generated rhythm tracks, full music lessons, teacher dashboards, complex achievements, inventory systems, shops, or custom keyboard systems unless existing systems already support them.

---

## Guardrails

Do not add:

```text
duplicate Keyboard Coach
duplicate top bar
duplicate assist panel
duplicate round summary
full baked-in keyboard panel inside the rhythm studio
new auth/profile/progress systems
coins
gems
cash
wallet
store/shop
loot chest
public leaderboard
ranking
chat
combat UI
weapons
enemies
concert crowd
public performance pressure
scary stage lighting
nightclub/strobe visuals
harsh red failure UI
Game Over failure screen
XP deduction for mistakes
shame-based feedback
raw backend errors shown to students
cash register sounds
casino sounds
coin pickup sounds
loot chest sounds
leaderboard fanfare
crowd roar
public applause pressure
loud buzzer
failure/shame sounds
```

---

## Testing Checklist

After implementation, run the project’s existing lint/type/build/test commands if available.

Verify:

### Route / Hub

* [ ] `/gaming/rhythm-row-typing` loads.
* [ ] Rhythm Row Typing card appears on Gaming Hub.
* [ ] Back to Gaming works.
* [ ] Shared Game Shell is used where available.

### Grade Difficulty

* [ ] Grade selector changes rhythm difficulty/content.
* [ ] Kindergarten uses slow single-letter patterns.
* [ ] 1st grade uses simple repeating/home-row patterns.
* [ ] 2nd grade uses short words and number-row introduction.
* [ ] 3rd grade uses longer words, home-row sequences, and short phrases.
* [ ] 4th/5th grade uses vocabulary, symbols, sentence fragments, and coding-style patterns.
* [ ] Difficulty scaling remains gradual.
* [ ] Timing windows feel generous and encouraging.

### Gameplay

* [ ] Rhythm studio scene appears.
* [ ] Rhythm lanes render.
* [ ] Beat targets render.
* [ ] Active beat target is clear.
* [ ] Current key prompt token is readable.
* [ ] Timing target zone is clear.
* [ ] Pattern progress displays correctly.
* [ ] Instruction/challenge panel is clear.
* [ ] Correct typing progresses pattern.
* [ ] Perfect timing feedback appears.
* [ ] Good timing feedback appears.
* [ ] Early timing feedback is supportive.
* [ ] Late timing feedback is supportive.
* [ ] Missed/wrong key feedback is gentle.
* [ ] Pattern completion increments stats and XP.
* [ ] Round ends correctly.

### Keyboard Coach / VisualKeyboard

* [ ] Shared Keyboard Coach or VisualKeyboard is used.
* [ ] Active target key is highlighted.
* [ ] Home row guidance appears.
* [ ] Number row highlights when relevant.
* [ ] Symbol keys highlight when relevant.
* [ ] Finger/path guidance appears if supported.
* [ ] Keyboard Coach updates after correct input.
* [ ] Keyboard Coach keeps/updates correctly after Early/Late/Missed states.
* [ ] Keyboard Coach can be hidden/changed if supported.
* [ ] Visible by default for K–2 where relevant.
* [ ] Optional/collapsible for grades 3–5 where supported.
* [ ] No duplicate keyboard appears.
* [ ] No full baked-in keyboard panel appears inside the rhythm studio.

### XP / Summary / Save

* [ ] XP is awarded.
* [ ] XP is not deducted.
* [ ] Accuracy is calculated.
* [ ] Timing accuracy is calculated.
* [ ] Best streak / rhythm streak is tracked.
* [ ] Rhythm Row Typing stats are passed to summary.
* [ ] Shared round summary appears.
* [ ] Progress attempts to save to Supabase.
* [ ] Game continues if Supabase save fails.
* [ ] “Progress will sync when available.” appears if save fails.
* [ ] Raw backend errors are not shown.

### Accessibility

* [ ] Assist options work or are safely stubbed.
* [ ] Reduced Motion works or is safely stubbed.
* [ ] High Contrast works or is safely stubbed.
* [ ] Larger Letters works or is safely stubbed.
* [ ] Larger Beat Targets works or is safely stubbed.
* [ ] Slower Beat works or is safely stubbed.
* [ ] Reduced Simultaneous Targets works or is safely stubbed.
* [ ] Simplified Patterns works or is safely stubbed.
* [ ] Extra Timing Hints works or is safely stubbed.
* [ ] Practice Without Timer works or is safely stubbed.
* [ ] Sound toggle works or is safely stubbed.
* [ ] Layout works on desktop and tablet sizes.
* [ ] K–2 avoids harsh time pressure where practical.

### Sound

* [ ] Sounds are optional.
* [ ] Sound toggle mutes Rhythm Row Typing sounds.
* [ ] Beat cue is gentle if used.
* [ ] No coin sounds.
* [ ] No cash register sounds.
* [ ] No casino sounds.
* [ ] No slot-machine sounds.
* [ ] No loot chest sounds.
* [ ] No leaderboard/crowd applause sounds.
* [ ] No harsh buzzer sounds.
* [ ] No failure/shame sounds.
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
* [ ] No concert crowd/public performance pressure.
* [ ] No nightclub/strobe visuals.
* [ ] No harsh red failure UI.
* [ ] No Game Over failure screen.
* [ ] No shame-based feedback.
* [ ] No XP deduction for mistakes.
* [ ] No duplicate shared systems.

If any commands fail, summarize:

1. what failed
2. why it failed
3. what was fixed
4. what still needs human review

---

## Deliverable

Deliver a working or refined Rhythm Row Typing MVP that:

```text
loads at /gaming/rhythm-row-typing
appears in the Gaming Hub
uses the shared game architecture
uses shared Keyboard Coach or existing VisualKeyboard
uses shared assist controls
uses shared XP / Round Summary
uses Supabase save helpers if available
supports grade-scaled rhythm typing tasks
supports letters, home-row patterns, words, phrases, number-row practice, symbols, and coding-style prompts
supports generous timing windows
tracks XP, accuracy, timing accuracy, streak, and Rhythm Row Typing stats
handles Perfect / Good / Early / Late / Missed states supportively
uses Early/Late as timing guidance, not punishment
supports reduced motion/high contrast/larger letters/larger beat targets/slower beat where practical
supports simplified patterns, extra timing hints, and practice without timer where practical
saves progress fail-soft
avoids monetization/social/concert-pressure/combat/harsh failure patterns
```

Prioritize:

```text
keyboard confidence
home-row comfort
smooth typing flow
rhythm familiarity
generous timing
readability
calm rhythm studio flow
maintainability
accessibility
reusable architecture
```

Over:

```text
advanced rhythm engines
strict timing enforcement
public performance scoring
arcade pressure
chaotic visuals
loot mechanics
punishment mechanics
unnecessary new systems
```

```
```
