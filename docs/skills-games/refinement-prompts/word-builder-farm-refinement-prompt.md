

Important alignment note: the attached initial build prompt defines Word Builder Farm as a **typing/keyboarding-forward literacy game** with an on-screen keyboard, target key highlighting, home-row guidance, typed input, and grade-based spelling/vocabulary tasks.  The visual documentation we created adds the **farm-literacy growth system** and visual word-building layer. So this refinement prompt should preserve both:

```text
Primary input:
typed letters / typed words / keyboard guidance

Visual reward layer:
letters plant, words grow, farm scene improves, vocabulary garden blooms
```

````markdown
# Word Builder Farm Refinement Prompt

**File:** `/docs/skills-games/refinement-prompts/word-builder-farm-refinement-prompt.md`  
**Game:** Word Builder Farm  
**Module:** Sage Quest Kids – Skills  
**Prompt Type:** Codex refinement prompt  
**Purpose:** Refine or complete the Word Builder Farm game using the existing Sage Quest Kids codebase, shared systems, prepared visual assets, keyboard guidance, literacy task logic, growth system, accessibility controls, XP/progression, and Supabase save behavior.

---

## Codex Prompt

You are working inside the existing Sage Quest Kids application.

Goal:

Refine or complete the **Word Builder Farm** Skills Module game.

Word Builder Farm is a K–5 educational **keyboarding, spelling, phonics, vocabulary, sight-word, word-family, morphology, and typed word-construction** game.

Students help a friendly farm grow by typing correct letters, missing letters, sounds, word parts, full words, vocabulary answers, or context-clue responses.

The game should combine:

```text
typed literacy input
+ on-screen keyboard guidance
+ farm word-building visual feedback
+ literacy growth progression
````

The game should feel like:

```text
a cozy typing-and-literacy farm
a calm word-building garden
a keyboarding practice game with spelling and phonics
a vocabulary growth game
a polished K–5 edtech literacy workspace
```

It should not feel like:

```text
a farming economy game
a harvest-selling game
a combat game
a survival game
a complex farming simulator
a worksheet-only interface
a punishment-based spelling test
```

---

## Important Architecture Rules

Do not rebuild the entire app.

Do not create:

```text
new authentication system
new profile system
new progress backend
monetization
coins
gems
cash sounds
store/shop features
public leaderboards
chat/messaging
ads
external child-facing links
```

Use existing shared systems wherever available:

```text
Shared Game Shell
Gaming Hub
grade selector
existing user profile
existing Supabase helpers
existing XP/progression helpers
existing achievement helper
Accessibility / Assist Controls
XP / Round Summary System
Supabase Progress Layer
existing shared game components
existing styling/design system
shared VisualKeyboard component if available
shared HandPlacementGuide component if available
```

---

## Primary Route

Create, complete, or refine:

```text
/gaming/word-builder-farm
```

The game should be reachable from the existing Gaming Hub.

---

## Gaming Hub Integration

Add or verify the Word Builder Farm card in the Gaming Hub.

Game card:

```text
Title: Word Builder Farm
Description: Build words by typing letters in the right order and helping the farm grow.
Skills: Keyboarding, spelling, phonics, sight words, vocabulary
Recommended grades: K–5
```

Do not create a separate hub or route system.

---

## Primary Asset References

Use these implementation-support assets:

```text
/assets/skills/word-builder-farm/background.png
/assets/skills/word-builder-farm/sprite-sheet.png
/assets/skills/word-builder-farm/sprite-sheet-growth.png
/assets/skills/word-builder-farm/ui-state-sheet.png
/assets/skills/word-builder-farm/ui-state-sheet-growth.png
/assets/skills/word-builder-farm/interaction-state-diagram.png
/assets/skills/word-builder-farm/interaction-state-diagram-growth.png
/assets/skills/word-builder-farm/asset-manifest.md
/assets/skills/word-builder-farm/animation-notes.md
/assets/skills/word-builder-farm/sound-notes.md
/assets/skills/word-builder-farm/reference/README.md
```

These assets are planning/reference materials.

Do not force exact pixel-perfect recreation if the current project architecture does not support it.

Use written documentation as the stronger source of truth when visual assets conflict with implementation constraints.

---

## Existing Original Prompt Reference

The original build prompt established these core requirements:

```text
/docs/skills-games/initial-build-prompts/WordBuilderFarm.md
```

If this exact file path does not exist, use the available original Word Builder Farm prompt content in the repo or current planning docs.

Preserve the original intent:

```text
K–5 educational typing and word-building game
/gaming/word-builder-farm route
Gaming Hub integration
existing grade selector
existing XP/progression system
existing user profile
existing Supabase helper functions
accessibility settings
shared game components
shared VisualKeyboard if available
typed input field
letter slots
on-screen QWERTY keyboard
target key highlighting
home row highlighting
hand placement guidance
show/hide keyboard guide
grade-based literacy difficulty
gentle retry
no XP deduction
round summary
Supabase save
no monetization
no coins/gems/cash/shop/store
no public leaderboard
no chat
```

---

## Current Source-of-Truth Methodology

Word Builder Farm now has a **two-system structure**:

```text
1. Main Gameplay System
2. Growth System
```

### Main Gameplay System

The Main Gameplay System owns:

```text
route entry
ready/start
grade-based task generation
dynamic educational content
typed input
letter slots
visual keyboard guidance
target key highlighting
home row highlighting
optional animal helper
word task panel
phonics prompts
word-family/morphology prompts
keyboard validation
correct/retry feedback
assist controls
round summary handoff
Supabase save handoff
```

### Growth System

The Growth System owns:

```text
growth events
planted word state
seed-to-sprout-to-bloom progression
correct word bloom
word-family garden growth
vocabulary garden progress
phonics growth progress
gentle retry / replant behavior
mastery and milestone states
reduced motion growth behavior
high contrast growth behavior
growth stats
summary integration
save handoff
```

Primary input should be **typing/keyboarding**.

The farm visuals should make typing feel like:

```text
typing letters
→ planting letters
→ completing words
→ growing plants / farm objects
→ building literacy progress
```

---

## Core Gameplay Loop

Implement or refine this loop:

```text
Student enters /gaming/word-builder-farm
→ Shared Game Shell loads
→ user/profile/progress context loads
→ grade context is resolved
→ assist settings load
→ Word Builder Farm task dataset loads
→ Ready state appears
→ student starts round
→ grade-based literacy task is selected
→ animal helper or prompt brings a letter, sound, word, word part, or clue
→ typed input receives focus
→ visual keyboard highlights target key or home row
→ student types the answer
→ typed answer validates by letter, word, sound, or task type
→ correct answer fills letter slots and updates farm progress
→ completed word sends growth event
→ growth system plants/sprouts/blooms literacy progress
→ incorrect input gives gentle retry and keyboard guidance
→ XP, accuracy, streak, mastered words/keys, and stats update
→ round ends by task count or timer
→ shared round summary appears
→ Supabase Progress Layer saves result fail-soft
```

---

## Game Concept

Students help a friendly farm grow by typing correct letters and words.

Animals may bring:

```text
letter tiles
word parts
vocabulary prompts
phonics clues
sight words
context clues
definition clues
prefix/root/suffix pieces
```

Correct typing should visually add progress to the farm:

```text
correct letters plant seeds
correct words grow plants
completed words build farm objects
completed sets improve farm areas
completed round grows the literacy garden
```

Farm items may include:

```text
garden rows
barns
fences
apple trees
flower beds
animal homes
greenhouse
orchard
workshop
reading garden
word garden
```

Older grades may unlock or progress toward more mature-looking farm areas, but without money, sales, shops, stores, or market-economy framing.

Avoid:

```text
cash register
selling crops
buying seeds
shopping
farm market sales
farm money
resource economy
combat with pests
punishment for mistakes
```

---

## Screen Layout

Use existing Shared Game Shell pattern where possible.

### Top Bar

Should come from Shared Game Shell if available.

Include or support:

```text
Back to Gaming
Word Builder Farm
Grade level
XP earned this round
Streak
Accuracy
Sound toggle
Assist
Pause
```

Do not create duplicate top bars.

### Main Farm Scene

Word Builder Farm owns this area.

Include:

```text
farm progress area
animal helper
current word/task display
visual progress as word is built
garden rows or word beds
growth feedback
farm object progress
```

### Typing Area

Include:

```text
focused typed input field
letter slots
current prompt
optional word clue
optional picture clue for younger grades
current typed answer
correct/incorrect state
retry guidance
```

### Keyboard Support Area

Use shared VisualKeyboard if available.

Include:

```text
standard QWERTY layout
highlight current target key
highlight home row A S D F J K L ;
basic finger guidance where available
show/hide keyboard guide
keyboard guide visible by default for K–2
keyboard guide optional/collapsible for grades 3–5
```

Do not create a duplicate keyboard component if a shared VisualKeyboard already exists.

---

## On-Screen Keyboard Requirements

Use the shared `VisualKeyboard` component if available.

Requirements:

```text
standard QWERTY layout
highlight current target key
highlight home row
show basic finger guidance where available
support show/hide keyboard guide
default visible for K–2
optional/collapsible for grades 3–5
keyboard navigable menus
large readable key labels
high contrast support
reduced motion support
```

Keyboarding guidance examples:

```text
Use your left index finger for F.
Return to home row.
Find the next letter.
Use your right index finger for J.
Press Enter when you are done.
Try Backspace to fix a letter.
```

Do not overload the child with too much text.

---

## Task System

Create a flexible task system so new word-building activities can be added later.

Recommended task types:

```ts
type WordBuilderFarmTaskType =
  | "type_letter"
  | "type_missing_letter"
  | "type_full_word"
  | "match_sound_to_letter"
  | "build_cvc_word"
  | "build_sight_word"
  | "type_from_definition"
  | "type_from_context_clue"
  | "build_prefix_root_suffix";
```

Each task object should include:

```ts
type WordBuilderFarmTask = {
  grade_level: number;
  task_type: WordBuilderFarmTaskType;
  instruction: string;
  prompt: string;
  answer: string;
  clue?: string;
  image_clue?: string;
  letter_sequence?: string[];
  xp_value: number;
  difficulty: "easy" | "medium" | "hard";
};
```

Example 2nd grade task:

```ts
const gradeTwoTask: WordBuilderFarmTask = {
  grade_level: 2,
  task_type: "type_full_word",
  instruction: "Type the word the sheep brought to the garden.",
  prompt: "friend",
  answer: "friend",
  clue: "A person you like and spend time with.",
  xp_value: 15,
  difficulty: "easy"
};
```

Example 5th grade task:

```ts
const gradeFiveTask: WordBuilderFarmTask = {
  grade_level: 5,
  task_type: "type_from_context_clue",
  instruction: "Type the vocabulary word that best completes the sentence.",
  prompt: "The detective used the clue as _____ to support her idea.",
  answer: "evidence",
  clue: "Information that supports a claim.",
  xp_value: 25,
  difficulty: "medium"
};
```

---

## Grade-Based Difficulty

Use grade context to select literacy complexity, typing challenge, clue support, keyboard guidance, and timer behavior.

### Kindergarten

Use:

```text
single letters
uppercase/lowercase matching
beginning sounds
very short CVC words with support
picture clues
large letters
no timer by default
keyboard guide always visible
large slots
strong visual support
```

Examples:

```text
A
M
S
cat
sun
```

### 1st Grade

Use:

```text
CVC words
simple sight words
beginning sounds
ending sounds
type missing letter
type full short word
picture clues still available
keyboard guide visible by default
```

Examples:

```text
dog
map
run
the
and
```

### 2nd Grade

Use:

```text
sight words
simple spelling words
word families
nouns / verbs
short vocabulary definitions
keyboard guide available
moderate visual support
```

Examples:

```text
friend
jump
because
playful
garden
```

### 3rd Grade

Use:

```text
vocabulary words
prefix / suffix introduction
compound words
short definition clues
optional time challenge
keyboard guide optional
```

Examples:

```text
planet
helper
replay
sunlight
multiply
```

### 4th Grade

Use:

```text
longer vocabulary words
academic vocabulary
grammar-linked word building
prefix, suffix, root word work
spelling from definition/context clue
keyboard guide collapsible
```

Examples:

```text
estimate
fraction
adjective
compare
evidence
```

### 5th Grade

Use:

```text
academic vocabulary
morphology: prefix/root/suffix
context clue typing
domain vocabulary from reading/math/coding
longer words and phrases
keyboard guide optional/collapsible
```

Examples:

```text
inference
variable
decimal
conclusion
responsibility
```

Older-grade UI should be polished and not babyish.

---

## Round Structure

Default round:

```text
8 tasks or 60 seconds, whichever is easier to implement cleanly
```

Kindergarten should use:

```text
task-count rounds
no timer by default
```

Older grades may optionally use:

```text
timed challenge mode
```

Include:

```text
Start
Pause
Resume
End Round
Round Summary
Play Again
Return to Gaming
```

---

## Input Behavior

The student types into a focused input area.

Support:

```text
keyboard input
Backspace
Enter to submit full word
letter-by-letter validation
full-word validation
case-insensitive comparison where appropriate
accent/spacing policy according to existing project conventions
```

For letter-by-letter mode:

```text
correct letters can fill slots automatically
next target key highlights on the visual keyboard
target slot advances after correct input
incorrect keypress gently highlights or shakes current slot
do not clear the full word harshly after one mistake
allow retry
```

For full-word mode:

```text
student types complete word
Enter submits
correct answer completes task
incorrect answer gives gentle retry
Backspace works normally
partial input remains editable
```

For context clue / definition tasks:

```text
prompt or clue remains visible
student types answer
Enter submits
correct answer sends growth event
incorrect answer gives hint or retry
```

---

## Main Gameplay Validation

### Correct

If correct:

```text
fill letter slot
highlight target key success
plant seed or letter visually
update farm progress
award XP
update streak
update accuracy
if task complete, send growth event
```

Student-facing copy:

```text
Nice letter!
Great word!
Correct match!
Ready to grow!
Your word is planted!
```

### Incorrect

If incorrect:

```text
gentle “Try again”
soft slot highlight
optional light shake
highlight correct keyboard area if appropriate
do not clear full word harshly
do not deduct XP
allow retry
```

Supportive copy:

```text
Almost — try again.
Look for the sound that matches.
Try the next letter.
Return to home row.
```

Avoid:

```text
Wrong
Failed
Bad Spelling
Game Over
You Lost
red X
buzzer
dead plant
withered crop
sad flower
shame-based feedback
```

---

## Growth System

When a task is completed correctly, send a growth event.

Recommended event types:

```ts
type WordBuilderFarmGrowthEvent =
  | "letter_completed"
  | "word_completed"
  | "word_family_completed"
  | "phonics_match_completed"
  | "vocabulary_word_completed"
  | "sight_word_completed"
  | "prefix_root_suffix_completed"
  | "round_growth_completed";
```

Growth stages:

```ts
type WordBuilderFarmGrowthStage =
  | "planted"
  | "seed"
  | "tiny_sprout"
  | "two_leaf_sprout"
  | "small_stem"
  | "leafy_stem"
  | "flower_bud"
  | "small_bloom"
  | "full_bloom"
  | "sparkle_bloom"
  | "mastery_bloom";
```

Growth behavior:

```text
correct letters plant seeds
correct words grow plants
completed word families grow grouped rows
completed vocabulary tasks grow vocabulary garden areas
completed morphology tasks grow stronger/root-themed plant visuals
completed rounds improve the farm scene
```

Avoid:

```text
harvest money
crop sales
cash rewards
shop unlocks
dead plants
withered plants
sad plant failure
```

---

## Visual Progression

Suggested visual progression:

```text
Correct letters plant seeds.
Correct words grow plants.
Completed word builds a farm object.
Completed round improves the farm scene.
Older grades can progress into greenhouse, orchard, workshop, or reading garden areas without sales/money themes.
```

Farm objects may include:

```text
garden rows
barn pieces
fence sections
apple trees
flower beds
animal homes
greenhouse progress
orchard progress
workshop progress
reading garden progress
word-family vines
vocabulary flower beds
```

Do not use:

```text
farm market sales
cash crop sales
shopping board
store signs
purchase prompts
```

---

## XP and Progression

Use competency XP, not currency.

Award XP for:

```text
correct letter
correct missing letter
correct full word
definition/context clue
completing a task
completing a round
high accuracy
new personal best
mastering a word
mastering a key
improvement over previous score
word-family completion
vocabulary growth milestone
```

Example XP:

```text
Correct letter: 1 XP
Correct missing letter: 2 XP
Correct full word: 5 XP
Definition/context clue: 8 XP
Complete round: 15 XP
Accuracy above 80%: 15 XP bonus
New personal best: 20 XP bonus
```

Do not deduct XP.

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
treasure reward economy
jackpot
crop sales
harvest money
```

XP is educational progress, not money or currency.

---

## Game-Specific Stats

Track stats for shared XP / Round Summary System and Supabase Progress Layer.

Recommended stats:

```ts
type WordBuilderFarmStats = {
  words_completed: number;
  letters_typed_correctly: number;
  missed_letters: number;
  mastered_word_families: string[];
  vocabulary_words_practiced: string[];
  mastered_words: string[];
  mastered_keys: string[];
  keyboard_guide_used: boolean;
  average_response_time: number;

  total_attempts: number;
  total_correct: number;
  accuracy: number;
  best_streak: number;
  current_difficulty?: string;

  words_grown?: number;
  garden_beds_completed?: number;
  word_families_completed?: number;
  phonics_patterns_practiced?: number;
  sight_words_practiced?: number;
  vocabulary_words_grown?: number;
  spelling_sets_grown?: number;
  growth_stage_reached?: string;
  replant_attempts?: number;
  mastery_milestones?: string[];

  assist_mode_used?: boolean;
  grade_level?: string;
  reduced_motion_used?: boolean;
  high_contrast_used?: boolean;
};
```

Recommended round result:

```ts
type WordBuilderFarmRoundResult = {
  game_key: "word_builder_farm";
  grade_level?: string;
  xp_earned: number;
  accuracy?: number;
  total_correct: number;
  total_attempts: number;
  best_streak: number;
  game_specific_stats: WordBuilderFarmStats;
};
```

---

## Supabase Integration

Use existing logged-in user profile and existing helper functions where possible.

Existing or expected helpers may include:

```text
getUserGameProgress(userId, "word_builder_farm")
saveUserGameProgress(userId, "word_builder_farm", progressData)
awardXP(userId, "word_builder_farm", amount, reason)
calculateLevelFromXP(xp)
```

Save after each completed round:

```text
user_id
game_key: word_builder_farm
grade_level
xp
level
best_score
total_sessions
total_correct
total_attempts
accuracy
current_difficulty
best_streak
mastered_words
mastered_keys
game_specific_stats
updated_at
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

## Achievements

Use existing achievement helper if available.

Suggested achievements:

```text
first_word_built
five_words_in_a_row
home_row_helper
farm_builder_level_1
vocabulary_grower
```

Do not create public rankings or leaderboards.

---

## Accessibility and Assist Controls

Required:

```text
large readable text
high contrast
reduced motion support
sound toggle
mute option
keyboard navigable menus
clear instructions
no rapid flashing
no tiny targets
avoid time pressure for K–1
allow keyboard guide to stay visible
visual feedback without relying only on sound
```

Assist options:

```text
Larger Text
Larger Letter Slots
Keyboard Guide Always On
Show Target Key
Show Home Row
Show Finger Guidance
Slower Challenge
Fewer Letters
Phonics Hint
Word Hint
Show First Letter
Highlight Correct Slot
Reduced Motion
High Contrast
Sound
Visual Support
Practice Without Timer
```

Assist should not shame the student.

Avoid labels such as:

```text
Easy Mode
Weak Mode
Bad Speller
Slow Learner
Remedial Mode
Penalty Help
```

---

## Reduced Motion

Reduced Motion should:

```text
reduce tile bounce
reduce keyboard pulse animations
reduce growth bursts
disable moving particles
disable large bloom animations
use static stage changes
show static success border
show simple before/after plant states
preserve reward clarity
```

Reduced Motion should not make the game harder.

---

## High Contrast

High Contrast should:

```text
increase text contrast
increase letter slot outlines
increase keyboard key outlines
increase target key visibility
increase tile/slot separation
increase growth stage outlines
increase correct/retry distinction
avoid relying only on color
```

State should be readable through:

```text
shape
outline
icon
border
position
copy
pattern
contrast
```

---

## Animation Requirements

Use the Word Builder Farm animation notes.

Core expectations:

```text
typed input feels responsive
letter slots clearly fill
target key highlight is clear
home row guidance is visible
correct letters plant seeds or progress farm visuals
completed words trigger growth events
sprout and bloom states feel rewarding but calm
word-family and vocabulary progress are understandable
retry/replant feels supportive and non-punitive
reduced motion meaningfully reduces movement
high contrast improves readability
shared systems are not duplicated
guardrails are preserved
```

Avoid:

```text
dead plant
withered crop
sad flower
cash harvest
coin burst
loot animation
shop unlock
combat hit
trap trigger
danger flash
red failure flash
shame animation
```

---

## Sound Design

Use placeholder sound hooks only if actual audio assets are unavailable.

Allowed sounds:

```text
soft chime
gentle pop
page flip
soft nature tone
calm completion tone
light whoosh
soft tile tap
letter snap sparkle
soft planting pop
water droplet sparkle
sprout chime
bloom chime
supportive retry shimmer
```

Avoid:

```text
coin sounds
cash register sounds
casino sounds
slot-machine sounds
loot chest sounds
harvest-sale sounds
loud buzzer
failure/shame sounds
danger alarms
weapon sounds
combat sounds
monster sounds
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

Do not build a complex game engine.

Do not build a farming simulator.

Do not build economy/resource management.

Do not build combat or pest systems.

Keep code modular and easy to extend.

Recommended components:

```text
WordBuilderFarmGame
FarmScene
AnimalHelper
WordTaskPanel
LetterSlots
VisualKeyboard if not already shared
HandPlacementGuide if not already shared
WordBuilderGrowthSystem
WordBuilderGrowthStage
WordBuilderAssistAdapter
WordBuilderRoundSummaryAdapter
GradeWordBuilderTasks
```

Recommended hooks/utilities:

```text
useWordBuilderTask
useWordBuilderTyping
useWordBuilderValidation
useWordBuilderKeyboardGuide
useWordBuilderGrowth
useWordBuilderStats
```

Only create these components if they fit the existing repo structure.

If existing shared components already cover some responsibilities, reuse them.

---

## MVP Scope

MVP should include:

```text
/gaming/word-builder-farm route
Gaming Hub card
grade-based task dataset
typed input field
letter slots
visual keyboard or shared VisualKeyboard integration
target key highlighting
home row highlighting
show/hide keyboard guide
basic finger guidance if available
animal helper or farm prompt visual
farm progress scene
correct letter/word validation
gentle retry behavior
XP awarding
round summary
Supabase save attempt
fail-soft save copy
reduced motion support
high contrast support
sound hooks or safe stubs
```

Recommended first task types:

```text
type_letter
type_missing_letter
type_full_word
match_sound_to_letter
build_cvc_word
build_sight_word
type_from_definition
type_from_context_clue
build_prefix_root_suffix
```

Do not overbuild:

```text
complex game engine
advanced farm simulation
resource economy
market system
cash/coin rewards
pest combat
public leaderboards
chat systems
custom auth/profile/progress systems
monetization systems
```

---

## Guardrails

Do not add:

```text
duplicate top bar
duplicate assist panel
duplicate round summary
new auth/profile/progress systems
monetization
coins
gems
cash
cash sounds
wallet
store
shop
loot chest
treasure pile
public leaderboard
ranking
chat
messaging
ads
combat UI
weapons
traps
enemies
monsters
predators
scary farm animals
danger signs
harsh red failure UI
injury
fire
explosions
storm disaster
withered crops
dead plants
sad plant faces
harvest money system
selling crops
farming economy loop
Game Over failure screen
Mission Failed failure screen
shame-based feedback
XP deduction for retries
fixed educational answers baked into art
fixed letters baked into art
fixed spelling answers baked into background
fixed word-family endings baked into art
raw backend errors shown to students
```

---

## Testing Checklist

After implementation, run the project’s existing lint/type/build/test commands if available.

Verify:

### Route / Hub

* [ ] `/gaming/word-builder-farm` loads.
* [ ] Word Builder Farm card appears on Gaming Hub.
* [ ] Back to Gaming works.
* [ ] Shared Game Shell is used where available.
* [ ] No duplicate shared UI appears.

### Grade Difficulty

* [ ] Grade selector changes word/task difficulty.
* [ ] Kindergarten uses letters/simple words with strong support.
* [ ] 1st grade uses CVC words, sight words, and beginning/ending sounds.
* [ ] 2nd grade supports sight words, word families, nouns/verbs, and short definitions.
* [ ] 3rd grade supports vocabulary, prefix/suffix intro, and compound words.
* [ ] 4th grade supports academic vocabulary, grammar, prefix/suffix/root work.
* [ ] 5th grade supports context clues, morphology, academic/domain vocabulary.
* [ ] Older-grade UI feels polished and not babyish.
* [ ] Younger-grade UI remains friendly and accessible.

### Keyboard / Typing

* [ ] Student can type into focused input.
* [ ] Backspace works.
* [ ] Enter submits full word where applicable.
* [ ] Letter-by-letter mode fills slots correctly.
* [ ] Incorrect keypress gives gentle feedback.
* [ ] Full word is not harshly cleared after one mistake.
* [ ] Visual keyboard highlights target key.
* [ ] Home row guidance appears.
* [ ] Keyboard guide is visible by default for K–2.
* [ ] Keyboard guide is optional/collapsible for grades 3–5.
* [ ] Shared VisualKeyboard is reused if available.

### Gameplay / Growth

* [ ] Correct answers build farm progress.
* [ ] Correct letters plant seeds.
* [ ] Correct words grow plants or farm objects.
* [ ] Completed word triggers growth event.
* [ ] Growth stages appear clearly.
* [ ] Word-family or vocabulary progress can update.
* [ ] Incorrect answers allow retry gently.
* [ ] No XP is deducted for mistakes.

### XP / Summary / Save

* [ ] Correct letters award XP.
* [ ] Correct words award XP.
* [ ] Completed round awards XP.
* [ ] Accuracy bonus can award XP if implemented.
* [ ] Personal best bonus can award XP if implemented.
* [ ] Round summary appears.
* [ ] Game-specific stats are passed to summary.
* [ ] Progress attempts to save to Supabase.
* [ ] Game continues if Supabase save fails.
* [ ] “Progress will sync when available.” appears if save fails.
* [ ] Raw backend errors are not shown.

### Accessibility

* [ ] Large readable text is used.
* [ ] High Contrast works or is safely stubbed.
* [ ] Reduced Motion works or is safely stubbed.
* [ ] Sound toggle works or is safely stubbed.
* [ ] Keyboard navigable menus work.
* [ ] No rapid flashing appears.
* [ ] No tiny targets are required.
* [ ] Time pressure is avoided for K–1.
* [ ] Keyboard guide can stay visible.
* [ ] Visual feedback does not rely only on sound.
* [ ] Assist options do not shame the student.

### Sound

* [ ] Sounds are optional.
* [ ] Sound toggle mutes Word Builder Farm sounds.
* [ ] No coin sounds.
* [ ] No cash register sounds.
* [ ] No casino sounds.
* [ ] No slot-machine sounds.
* [ ] No loot chest sounds.
* [ ] No harvest-sale sounds.
* [ ] No loud buzzer.
* [ ] No failure/shame sounds.
* [ ] Visual feedback still works with sound off.

### Guardrails

* [ ] No monetization language.
* [ ] No coins/gems/cash.
* [ ] No store/shop.
* [ ] No loot chest.
* [ ] No public leaderboard/ranking.
* [ ] No chat/messaging.
* [ ] No combat UI.
* [ ] No weapons.
* [ ] No traps.
* [ ] No enemies/monsters/predators.
* [ ] No scary farm animals.
* [ ] No danger signs.
* [ ] No harsh red failure UI.
* [ ] No withered crops.
* [ ] No dead plants.
* [ ] No sad plant faces.
* [ ] No harvest money system.
* [ ] No selling crops.
* [ ] No farming economy loop.
* [ ] No Game Over failure screen.
* [ ] No Mission Failed failure screen.
* [ ] No shame-based feedback.
* [ ] No XP deduction for retries.
* [ ] No fixed educational answers baked into art.
* [ ] No fixed letters baked into art.
* [ ] No fixed spelling answers baked into background.
* [ ] No fixed word-family endings baked into art.
* [ ] No raw backend errors shown to students.

If any commands fail, summarize:

1. what failed
2. why it failed
3. what was fixed
4. what still needs human review

---

## Deliverable

Deliver a working or refined Word Builder Farm MVP that:

```text
loads at /gaming/word-builder-farm
appears in the Gaming Hub
uses the shared game architecture
uses shared assist controls
uses shared XP / Round Summary
uses Supabase save helpers if available
supports grade-adjusted typing, spelling, phonics, sight-word, vocabulary, and morphology tasks
includes typed input and letter slots
uses or integrates shared VisualKeyboard if available
highlights target keys
highlights home row
shows hand placement guidance where available
lets students show/hide keyboard guide
uses farm growth visuals for correct answers
sends growth events for completed words/tasks
supports correct/retry validation
awards XP as educational progress
tracks words completed, letters typed correctly, missed letters, mastered word families, vocabulary words practiced, mastered words, mastered keys, keyboard guide use, average response time, accuracy, and best streak
supports reduced motion, high contrast, sound toggle, visual support, keyboard guide support, and practice without timer where practical
saves progress fail-soft
avoids monetization, farm economy, harvest money, public ranking, combat, weapons, enemies, pests, scary danger framing, dead crops, withered plants, sad plants, and shame-based feedback
```

Prioritize:

```text
typing-first literacy interaction
keyboard guidance
grade-based task quality
readable letter slots
gentle validation
farm growth feedback
accessibility
maintainability
shared-system integration
```

Over:

```text
complex farm simulation
economy systems
market/sales loops
cash/coin rewards
chaotic animation
unnecessary new systems
```

```
```
