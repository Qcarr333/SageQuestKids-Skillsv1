```

This manifest should reflect the **two-layer structure** we established for Word Builder Farm:

```text
Main Gameplay System:
letter tiles, word slots, phonics matching, word-family sorting, validation, assist, summary, save

Growth System:
planted words, sprout/bloom progression, word-family growth, vocabulary garden progress, phonics growth, mastery, reduced motion, high contrast, save
```

The first interaction diagram confirms the main gameplay system boundaries and says the full growth animation belongs in the second diagram.  The growth interaction diagram then defines the Growth System: receiving growth events, planted word states, sprout-to-bloom progression, word-family/vocabulary/phonics growth, retry/replant behavior, mastery, accessibility variants, stats, summary, save behavior, and guardrails. 

````markdown
# Word Builder Farm Asset Manifest

**Game:** Word Builder Farm  
**Module:** Sage Quest Kids – Skills  
**Asset Folder:** `/assets/skills/word-builder-farm/`  
**Purpose:** Define the Word Builder Farm visual/reference assets used to guide Codex planning, implementation, gameplay refinement, UI behavior, interaction logic, animation, sound, accessibility, and guardrails.

---

## 1. Game Direction

Word Builder Farm is a **K–5 educational word-building, spelling, phonics, vocabulary, sight-word, word-family, and literacy recognition game**.

Students practice:

```text
building words from letters
arranging letter tiles
matching beginning / middle / ending sounds
sorting word families
spelling vocabulary words
growing word crops
completing safe word-construction challenges
````

The game should feel like:

```text
a cozy farm-literacy word-building game
a warm literacy garden
a safe letter-planting activity
a phonics and vocabulary growth game
a polished K–5 edtech spelling and word-family workspace
```

It should **not** feel like:

```text
a farming economy game
a harvest-selling game
a combat game
a survival game
a complex farming simulator
a worksheet-only interface
a punishment-based spelling test
```

Core gameplay identity:

```text
build
→ plant
→ match
→ sort
→ grow
→ improve
```

Not:

```text
buy
→ sell
→ harvest for money
→ fight pests
→ punish mistakes
```

---

## 2. Active Folder Structure

Expected Word Builder Farm asset folder:

```text
/assets/skills/word-builder-farm/
  background.png
  sprite-sheet.png
  sprite-sheet-growth.png
  ui-state-sheet.png
  ui-state-sheet-growth.png
  interaction-state-diagram.png
  interaction-state-diagram-growth.png
  asset-manifest.md
  animation-notes.md
  sound-notes.md
  /reference/
```

Recommended optional future files:

```text
/assets/skills/word-builder-farm/reference/README.md
/assets/skills/word-builder-farm/reference/background-draft.png
/assets/skills/word-builder-farm/reference/sprite-sheet-draft.png
/assets/skills/word-builder-farm/reference/sprite-sheet-growth-draft.png
/assets/skills/word-builder-farm/reference/ui-state-sheet-draft.png
/assets/skills/word-builder-farm/reference/ui-state-sheet-growth-draft.png
/assets/skills/word-builder-farm/reference/interaction-state-diagram-draft.png
/assets/skills/word-builder-farm/reference/interaction-state-diagram-growth-draft.png
/assets/skills/word-builder-farm/reference/letter-tile-reference.png
/assets/skills/word-builder-farm/reference/word-slot-reference.png
/assets/skills/word-builder-farm/reference/phonics-reference.png
/assets/skills/word-builder-farm/reference/word-family-reference.png
/assets/skills/word-builder-farm/reference/growth-reference.png
/assets/skills/word-builder-farm/reference/reduced-motion-reference.png
/assets/skills/word-builder-farm/reference/high-contrast-reference.png
```

---

## 3. Active Asset Inventory

| Asset                                  | Status      | Purpose                                                                                                          |
| -------------------------------------- | ----------- | ---------------------------------------------------------------------------------------------------------------- |
| `background.png`                       | Required    | Cozy farm-literacy background with open readable center                                                          |
| `sprite-sheet.png`                     | Required    | Core gameplay sprites: letter tiles, slots, phonics markers, sorting containers, feedback, assist icons, props   |
| `sprite-sheet-growth.png`              | Required    | Growth/reward sprites: planting, sprout, bloom, mastery, retry/regrowth, accessibility variants                  |
| `ui-state-sheet.png`                   | Required    | Main gameplay UI states for ready, objective, tiles, word-building, phonics, sorting, retry, assist, summary     |
| `ui-state-sheet-growth.png`            | Required    | Growth UI states for planted words, sprout/bloom, word-family rows, vocabulary progress, regrowth, mastery       |
| `interaction-state-diagram.png`        | Required    | Main gameplay state machine for task generation, tile input, validation, assist, summary, save                   |
| `interaction-state-diagram-growth.png` | Required    | Growth state machine for growth events, planted/bloom states, mastery, accessibility, stats, save                |
| `asset-manifest.md`                    | Required    | Source-of-truth asset usage, system boundaries, rules, and constraints                                           |
| `animation-notes.md`                   | Required    | Defines word-building, tile, slot, planting, growth, bloom, retry, assist, and reduced-motion animation behavior |
| `sound-notes.md`                       | Required    | Defines safe farm-literacy audio hooks and mute behavior                                                         |
| `/reference/README.md`                 | Recommended | Explains drafts, alternate designs, and supporting references                                                    |

---

## 4. Source-of-Truth Priority

Codex should prioritize:

```text
1. existing codebase structure
2. existing Shared Game Shell behavior
3. existing Accessibility / Assist Controls behavior
4. existing XP / Round Summary System behavior
5. existing Supabase Progress Layer behavior
6. initial build prompt / markdown spec
7. Word Builder Farm asset manifest
8. interaction-state-diagram.png
9. interaction-state-diagram-growth.png
10. ui-state-sheet.png
11. ui-state-sheet-growth.png
12. sprite-sheet.png
13. sprite-sheet-growth.png
14. background.png
15. animation-notes.md
16. sound-notes.md
17. reference folder
```

If there is conflict between older visual assets and the current methodology, prioritize:

```text
dynamic letters / words / phonics prompts
word-building from letter tiles
click-to-place and drag-and-drop support
phonics and sound matching
word-family sorting
gentle validation feedback
correct completed words sending growth events
growth system showing planted / sprout / bloom states
retry/replant states that are supportive
reduced motion and high contrast support
shared summary and Supabase fail-soft save behavior
```

---

## 5. Two-System Architecture

Word Builder Farm should be interpreted as two connected systems.

### Main Gameplay System

Defined primarily by:

```text
/assets/skills/word-builder-farm/interaction-state-diagram.png
/assets/skills/word-builder-farm/ui-state-sheet.png
/assets/skills/word-builder-farm/sprite-sheet.png
```

Owns:

```text
route entry
ready/start
grade-based task generation
dynamic educational content
letter tile tray
word-building slots
phonics matching
word-family sorting
click-to-place input
drag-and-drop input
placement validation
correct/retry feedback
assist controls
round summary handoff
Supabase save handoff
```

### Growth System

Defined primarily by:

```text
/assets/skills/word-builder-farm/interaction-state-diagram-growth.png
/assets/skills/word-builder-farm/ui-state-sheet-growth.png
/assets/skills/word-builder-farm/sprite-sheet-growth.png
```

Owns:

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

The Main Gameplay System sends growth events to the Growth System when a correct word, correct sort, or correct phonics action is completed.

---

## 6. `background.png`

### File Path

```text
/assets/skills/word-builder-farm/background.png
```

### Purpose

The background establishes the cozy farm-literacy world and provides a readable playfield.

### Visual Direction

The background should feel like:

```text
a friendly word-building farm garden
a literacy-focused planting workspace
a safe phonics and spelling garden
a warm K–5 edtech learning space
```

### Required Background Qualities

The background should support:

```text
dynamic letter tiles
word-building slots
phonics prompts
word-family rows
spelling targets
vocabulary prompts
crop-growth feedback
correct-word sparkles
retry hints
assist prompts
progress overlays
round summary transitions
```

### Background May Include

```text
soft dirt garden rows
letter-tile planting spaces without fixed letters
wooden learning table
blank seed packets
small baskets
soft hay bales
friendly barn in the distance
round trees
sunny sky
soft clouds
tiny windmill
garden signs with no readable text
flower patches
watering can
wooden crates with no readable labels
```

### Background Should Avoid

```text
baked-in UI
title text
readable labels
readable words
fixed letters
fixed spelling answers
fixed educational answers
full gameplay panel
characters blocking the main gameplay area
coins
gems
cash
wallet/store/shop imagery
loot chest
treasure pile
public leaderboard
ranking
chat
combat UI
weapons
traps
enemies
monsters
predators
scary farm animals
danger signs
harsh red warning visuals
injury
fire
explosions
storm disaster
withered/dead crops
sad animal scenes
surveillance visuals
military visuals
```

### Gameplay Zones

Recommended layout zones:

```text
Top 15–20%:
Shared Game Shell top bar placement

Middle 60%:
main word-building garden area for dynamic letter tiles, word slots, phonics prompts, word-family rows, growth feedback, and interaction effects

Bottom 20–25%:
letter tray, word bank, objective panel, assist prompts, progress strip, or instructions
```

---

## 7. `sprite-sheet.png`

### File Path

```text
/assets/skills/word-builder-farm/sprite-sheet.png
```

### Purpose

The main sprite sheet provides core gameplay assets on a transparent background.

It should support:

```text
letter tile interaction
word-slot placement
phonics and sound matching
word-family sorting
spelling target containers
drag/click states
correct/incorrect feedback
assist controls
farm-literacy props
```

It should **not** include the full crop-growth animation lifecycle. Growth progression belongs in `sprite-sheet-growth.png`.

### Main Sprite Sheet Asset Groups

#### 7.1 Letter Tile Assets

Include:

```text
blank letter tile
active letter tile
hover letter tile
selected letter tile
dragging letter tile
placed letter tile
correct letter tile
incorrect letter tile
hint-highlighted letter tile
disabled letter tile
large beginner letter tile
small advanced letter tile
high-contrast letter tile
```

Rules:

```text
Tiles are blank containers only.
Actual letters render dynamically in code.
Do not bake readable letters or words into sprite assets.
```

#### 7.2 Word-Building Slot Assets

Include:

```text
empty word slot
active word slot
drop-ready word slot
filled word slot
correct slot
incorrect slot
hint slot
locked slot
high-contrast slot
touch-friendly slot
beginning sound slot
middle sound slot
ending sound slot
sequence slot
```

#### 7.3 Word Row / Garden Bed Assets

Include:

```text
short word row container
medium word row container
long word row container
word-family garden bed
phonics garden bed
sight-word garden bed
vocabulary garden bed
beginning-middle-ending sound bed
sequence planting row
```

#### 7.4 Phonics / Sound Marker Assets

Include symbolic markers for:

```text
beginning sound marker
middle sound marker
ending sound marker
vowel sound marker
consonant sound marker
blend marker
digraph marker
silent letter marker
word-family marker
syllable marker
rhyme marker
```

Use:

```text
seeds
sprouts
leaves
flower buds
soft sound waves
blank garden tags
```

No readable labels.

#### 7.5 Seed Packet / Prompt Card Assets

Include:

```text
blank seed packet
active seed packet
selected seed packet
correct seed packet
retry seed packet
hint seed packet
large beginner prompt card
advanced prompt card
high-contrast prompt card
```

Seed packets may represent:

```text
target word prompt
word family prompt
phonics clue
vocabulary clue
sound category
```

No readable prompt text baked into images.

#### 7.6 Drag / Click Interaction Assets

Include:

```text
grab cue
drag shadow
drop target glow
valid drop glow
invalid drop soft shimmer
snap-to-slot sparkle
click-to-place cue
tap ring
touch-friendly target ring
cursor hover glow
```

Support:

```text
drag-and-drop
click-to-select / click-to-place
touch tap-to-place where feasible
```

#### 7.7 Correct / Retry Feedback Assets

Include:

```text
correct word sparkle
correct letter glow
word complete ring
soft success bloom-prep glow
gentle retry shimmer
incorrect placement soft pulse
missed prompt fade
try-again glow
hint glow
target reveal glow
```

Avoid:

```text
red X
failure stamp
buzzer icon
Game Over badge
withered crop
dead plant
sad plant
```

#### 7.8 Word-Family / Sorting Assets

Include:

```text
word family basket
rhyming basket
same beginning sound basket
same ending sound basket
vowel sound basket
noun/verb basket
category basket
matching pair basket
sequence basket
```

These should be blank or symbolic containers where dynamic labels render in code.

#### 7.9 Literacy Tool Assets

Include:

```text
blank garden tag
blank mini chalkboard with no writing
blank wooden sign
blank notebook card
blank phonics card
blank word card
blank vocabulary card
pencil icon
watering can icon
seed scoop icon
letter tray icon
```

#### 7.10 Assist / Accessibility Assets

Include:

```text
larger tiles icon
larger word slots icon
slower challenge icon
fewer letters icon
phonics hint icon
word hint icon
show first letter icon
highlight correct slot icon
reduced motion icon
high contrast icon
sound icon
visual support icon
touch-friendly mode icon
practice without timer icon
```

Assist should feel like gardening support, not “easy mode.”

#### 7.11 Progress / Mastery Icons

Include:

```text
words built icon
letters placed icon
phonics matched icon
word families sorted icon
spelling accuracy icon
vocabulary growth icon
best streak icon
personal best sparkle
round complete badge
safe celebration burst
```

Reward literacy growth, not currency.

#### 7.12 Farm-Literacy Prop Assets

Include:

```text
blank seed packet stack
small basket
wooden crate with no label
flower pot
watering can
garden trowel without danger emphasis
soft hay bale
blank garden sign
small sprout marker
leaf cluster
flower cluster
soft dirt patch
wooden plank
friendly scarecrow silhouette without text
```

---

## 8. `sprite-sheet-growth.png`

### File Path

```text
/assets/skills/word-builder-farm/sprite-sheet-growth.png
```

### Purpose

The growth sprite sheet provides the visual reward and progression system.

It should support:

```text
planting letter tiles
planting completed word rows
seed-to-sprout-to-bloom progression
phonics growth variants
word-family growth effects
watering and nurture effects
correct-word bloom effects
gentle retry/regrowth effects
mastery/progress growth icons
reduced-motion growth alternatives
high-contrast growth alternatives
```

### Growth Sprite Sheet Asset Groups

#### 8.1 Letter Planting Sequence

Include:

```text
empty soil slot
blank letter tile planted in soil
blank letter tile partly tucked into soil
letter seed glow
planted letter sparkle
letter-root hint lines
correct letter planted state
incorrect letter gently lifts back out
```

Actual letters render dynamically.

#### 8.2 Word Planting Sequence

Include:

```text
empty word row soil
one planted slot active
partial word planted row
full word planted row
word row ready-to-grow glow
correct word planted row
incorrect word row soft retry pulse
hint-highlighted word row
```

No fixed words or spelling answers.

#### 8.3 Core Growth Stage Sequence

Include:

```text
seed
tiny sprout
two-leaf sprout
small stem
leafy stem
flower bud
small bloom
full bloom
sparkle bloom
mastery bloom
```

#### 8.4 Phonics Growth Variants

Include:

```text
beginning sound sprout
middle sound sprout
ending sound sprout
vowel bloom
consonant leaf
blend vine
digraph double-leaf sprout
silent-letter soft sparkle
rhyme flower pair
word-family vine
syllable stepping sprouts
```

#### 8.5 Word-Family Growth Assets

Include:

```text
word-family vine base
rhyming flower pair
same-ending-sound flower cluster
same-beginning-sound sprout row
vowel-sound flower bed
category garden patch
matching-pair bloom
sequence vine path
```

No fixed word-family text like `-at`, `-ain`, or `-ing`.

#### 8.6 Watering / Nurture Effects

Include:

```text
small water droplets
watering sparkle
soft rain arc
gentle water splash
growth shimmer
sunbeam glow
warm garden light
magic literacy sparkle
```

Avoid storm rain, flooding, fire, explosions, chemical spray, or pesticide visuals.

#### 8.7 Correct Word Bloom Effects

Include:

```text
correct word bloom glow
flower burst
leaf sparkle
gold success shimmer
aqua literacy glow
word complete garden ring
soft bloom halo
safe celebration petals
```

Avoid currency-like reward bursts.

#### 8.8 Gentle Retry / Regrowth Effects

Include:

```text
soft purple retry shimmer
seed reset glow
letter returns to tray cue
gentle soil wiggle
try-again sprout hint
soft clue glow
neutral fade
```

Retry should be recovery, not failure.

#### 8.9 Mastery / Progress Growth Icons

Include:

```text
word garden complete badge
phonics bloom badge
spelling sprout badge
vocabulary flower badge
word-family vine badge
sight-word bloom badge
personal best bloom
round complete garden glow
literacy growth medal
safe celebration garden burst
```

#### 8.10 Reduced Motion Growth Alternatives

Include:

```text
static sprout state
static bloom state
static success border
static word-complete glow
static growth marker
reduced-motion sparkle dot
simple before/after plant state
```

#### 8.11 High Contrast Growth Alternatives

Include:

```text
high-contrast sprout
high-contrast bloom
high-contrast correct word glow
high-contrast retry shimmer
high-contrast planted slot outline
high-contrast growth stage marker
```

Use shape, outline, border, pattern, and contrast. Do not rely on color alone.

#### 8.12 Optional Seasonal / Level Variation Blooms

Include:

```text
spring bloom
summer sunflower-style bloom
autumn leaf bloom
rainbow garden sparkle
golden mastery blossom
blue vocabulary blossom
purple phonics blossom
green spelling blossom
```

These are learning progression visuals, not store skins or premium cosmetics.

---

## 9. `ui-state-sheet.png`

### File Path

```text
/assets/skills/word-builder-farm/ui-state-sheet.png
```

### Purpose

The main UI state sheet shows the core Word Builder Farm gameplay screens.

### Expected Panels

```text
Start / Ready State
Objective / Task Setup State
Letter Tile Tray State
Word-Building / Planting State
Phonics / Sound Match State
Word-Family / Sorting State
Correct Word / Ready-to-Grow State
Gentle Retry / Hint State
Assist / Round Summary / Save State
```

### Core UI Elements

Main round UI should include:

```text
Shared Game Shell top bar
grade context
objective prompt
dynamic letter tile tray
word slots
phonics markers
word-family baskets
sorting garden beds
drag/drop feedback
click-to-place feedback
correct letter glow
soft retry shimmer
hint-highlighted slot
XP/streak/progress indicators
assist access
summary/save status
```

### Core UI Rule

Word Builder Farm should present:

```text
Ready
→ Objective
→ Letter Tray
→ Word Build / Phonics / Sorting
→ Validation
→ Correct Ready-to-Grow or Gentle Retry
→ Growth Event
→ Summary
→ Save
```

Not:

```text
static worksheet only
harvest sales
farm shop
combat against pests
punishment-based spelling test
```

---

## 10. `ui-state-sheet-growth.png`

### File Path

```text
/assets/skills/word-builder-farm/ui-state-sheet-growth.png
```

### Purpose

The growth UI sheet shows how correct literacy work becomes visual growth.

### Expected Panels

```text
Seed Planted State
Sprout Growth State
Blooming Word State
Full Word Bloom / Success State
Word-Family Row Growth State
Vocabulary Garden Progress State
Gentle Retry / Replant State
Reduced Motion / High Contrast Growth State
Growth Summary / Mastery Save State
```

### Growth UI Rule

The Growth System should present:

```text
correct action
→ planted word
→ sprout
→ bloom
→ progress/milestone
→ summary/save
```

Retry should present:

```text
incorrect/incomplete action
→ soft replant cue
→ hint support
→ new attempt
```

Not:

```text
dead plant
withered crop
sad flower
punishment
cash harvest
loot reward
```

---

## 11. `interaction-state-diagram.png`

### File Path

```text
/assets/skills/word-builder-farm/interaction-state-diagram.png
```

### Purpose

The main interaction-state diagram defines the gameplay state machine.

### Required Flow Sections

```text
Route Entry / Setup Flow
Ready / Start Building Flow
Grade-Based Task Generation Flow
Task Type Selection Flow
Letter Tile Tray Flow
Word-Building / Planting Flow
Phonics / Sound Match Flow
Word-Family / Sorting Flow
Click / Drag Input Flow
Placement / Sorting Validation Flow
Correct Word / Ready-to-Grow Branch
Incorrect Placement / Gentle Retry Branch
Hint / Assist Flow
Difficulty / Grade Adjustment Flow
Pause / Resume / Reset Flow
Round Complete / Summary Flow
Supabase Save / Fail-Soft Flow
Cleanup / Route Exit Flow
Guardrails Panel
```

### Required Output to Growth System

When a correct completion happens, the main system should send a growth event:

```ts
type WordBuilderGrowthEvent =
  | "word_completed"
  | "letter_sequence_completed"
  | "phonics_match_completed"
  | "word_family_item_completed"
  | "word_family_set_completed"
  | "vocabulary_word_completed"
  | "sight_word_completed"
  | "spelling_set_completed"
  | "replant_attempt_completed";
```

---

## 12. `interaction-state-diagram-growth.png`

### File Path

```text
/assets/skills/word-builder-farm/interaction-state-diagram-growth.png
```

### Purpose

The growth interaction-state diagram defines the reward/progression state machine.

### Required Flow Sections

```text
Growth Event Entry Flow
Growth Type Resolver Flow
Planted Word State Flow
Sprout Progression Flow
Bloom / Word Complete Flow
Word-Family Growth Flow
Vocabulary Garden Progress Flow
Phonics Growth Flow
Gentle Retry / Replant Flow
Growth Assist / Accessibility Flow
Reduced Motion Growth Flow
High Contrast Growth Flow
Mastery / Milestone Flow
Growth Stats Flow
Round Summary Integration Flow
Supabase Save / Fail-Soft Flow
Cleanup / Exit Flow
Guardrails Panel
```

### Growth Tracks

```ts
type WordBuilderGrowthTrack =
  | "single_word_growth"
  | "word_family_growth"
  | "phonics_growth"
  | "vocabulary_growth"
  | "sight_word_growth"
  | "spelling_set_growth"
  | "mastery_growth"
  | "retry_replant_growth";
```

### Growth Stages

```ts
type WordBuilderGrowthStage =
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

---

## 13. Task System

### Recommended Task Types

```ts
type WordBuilderTaskType =
  | "build_word_from_letters"
  | "complete_missing_letter"
  | "match_beginning_sound"
  | "match_middle_sound"
  | "match_ending_sound"
  | "sort_word_family"
  | "sort_rhyming_words"
  | "sort_same_sound"
  | "spell_vocabulary_word"
  | "sequence_word_parts"
  | "sight_word_practice";
```

### Recommended Task Object

```ts
type WordBuilderTask = {
  grade_level: number;
  task_type: WordBuilderTaskType;
  literacy_domain:
    | "letters"
    | "phonics"
    | "spelling"
    | "sight_words"
    | "vocabulary"
    | "word_families"
    | "grammar"
    | "sequence";
  instruction: string;
  prompt_label?: string;
  correct_answer: string | string[];
  distractors?: string[];
  letter_tiles: string[];
  slot_count: number;
  tile_size: "large" | "medium" | "small";
  hint_available: boolean;
  timer_enabled: boolean;
  xp_value: number;
};
```

### Example Task

```ts
const gradeTwoWordBuilderTask: WordBuilderTask = {
  grade_level: 2,
  task_type: "build_word_from_letters",
  literacy_domain: "sight_words",
  instruction: "Plant the letters in order to build the word.",
  prompt_label: "rain",
  correct_answer: "rain",
  distractors: ["ran", "train"],
  letter_tiles: ["r", "a", "i", "n"],
  slot_count: 4,
  tile_size: "large",
  hint_available: true,
  timer_enabled: false,
  xp_value: 20
};
```

---

## 14. Grade-Based Difficulty

### Kindergarten – 1st Grade

Use:

```text
large tiles
large word slots
simple letters
simple CVC words
beginning sounds
few or no distractors
strong visual support
show first letter available
slow challenge
practice without timer by default or available
```

Examples:

```text
Build cat.
Click the beginning sound.
Plant letter A.
Match the rhyming word.
```

### 2nd – 3rd Grade

Use:

```text
sight words
nouns / verbs
basic spelling
word families
blends
digraphs
moderate distractors
shorter hint delay
more independent task flow
```

Examples:

```text
Build rain.
Sort rhyming words.
Choose the digraph.
Complete the missing vowel.
```

### 4th – 5th Grade

Use:

```text
vocabulary
prefixes / suffixes
grammar categories
multi-step sorting
longer word sequences
more precise placement
more distractors
smaller but readable tiles
assist-aware difficulty caps
```

Examples:

```text
Build the vocabulary word.
Sort prefixes and suffixes.
Match the grammar category.
Complete the spelling set.
```

---

## 15. Input Model

Word Builder Farm should support:

```text
drag-and-drop
click-to-select / click-to-place
touch tap-to-place where feasible
```

### Input Rules

```text
No right-click required.
No double-click required.
Trackpad-friendly controls are required.
Click-to-place should exist as an alternative to drag-only interaction.
Touch-friendly spacing should be supported where feasible.
```

### Recommended Input State

```ts
type WordBuilderInputState = {
  activeItemId?: string;
  activeItemType?: "letter_tile" | "word_card" | "sound_tile";
  selectedItemId?: string;
  isDragging: boolean;
  pointerPosition?: { x: number; y: number };
  hoveredTargetId?: string;
  inputMode: "drag" | "click_to_place" | "touch";
};
```

---

## 16. Validation Rules

### Correct Placement

If correct:

```text
show correct letter glow
snap tile to slot or basket
increment correct count
update streak
if word or set complete, show ready-to-grow state
send growth event to Growth System
```

Success copy:

```text
Nice letter!
Great word!
Correct match!
Ready to grow!
Your word is planted!
```

### Incorrect Placement

If incorrect:

```text
show soft purple retry shimmer
return letter/card to tray if needed
keep round going
optionally offer hint after repeated attempts
quietly update accuracy
```

Supportive copy:

```text
Almost — try a different letter.
Look for the sound that matches.
Try the next word part.
Let’s replant that one.
```

Avoid:

```text
Wrong
Failed
Bad Spelling
Game Over
red X
dead plant
withered crop
sad flower
shame-based feedback
```

Important:

```text
No XP deduction for retries.
Misses are retry opportunities, not failure moments.
```

---

## 17. Growth System

### Growth Event Payload

```ts
type WordBuilderGrowthEventPayload = {
  event_type: WordBuilderGrowthEvent;
  student_id?: string;
  grade_level?: number;
  task_type: WordBuilderTaskType;
  word_id?: string;
  word_label?: string;
  phonics_type?:
    | "beginning_sound"
    | "middle_sound"
    | "ending_sound"
    | "vowel_sound"
    | "consonant_sound"
    | "blend"
    | "digraph"
    | "silent_letter"
    | "rhyme"
    | "syllable";
  word_family_id?: string;
  vocabulary_set_id?: string;
  spelling_set_id?: string;
  assist_used?: boolean;
  reduced_motion?: boolean;
  high_contrast?: boolean;
  timestamp_ms: number;
};
```

### Growth State

```ts
type WordBuilderGrowthState = {
  active_growth_track: WordBuilderGrowthTrack;
  growth_stage: WordBuilderGrowthStage;
  words_grown: number;
  garden_beds_completed: number;
  word_families_completed: number;
  phonics_patterns_practiced: number;
  sight_words_practiced: number;
  vocabulary_words_grown: number;
  spelling_sets_grown: number;
  replant_attempts: number;
  mastery_milestones: string[];
  reduced_motion_used?: boolean;
  high_contrast_used?: boolean;
  assist_mode_used?: boolean;
};
```

---

## 18. Assist / Accessibility

Word Builder Farm should support or safely stub:

```text
Larger Tiles
Larger Word Slots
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
Touch-Friendly Mode
Practice Without Timer
```

### Assist Rules

```text
Assist settings are private.
Assist should not shame the student.
Assist should not use “Easy Mode” labels.
Assist may cap or reduce difficulty.
Assist should preserve positive reward feedback.
```

### Reduced Motion

Reduced Motion should:

```text
reduce bloom/growth movement
disable moving particles
disable large bloom animation
use static stage changes
show static success border
show simple before/after plant states
preserve growth completion clarity
```

Reduced Motion should not reduce reward clarity.

### High Contrast

High Contrast should:

```text
increase growth stage outlines
increase soil/slot separation
increase text contrast
use pattern, shape, border, and icon differences
show high-contrast growth state
avoid relying only on color
```

---

## 19. XP and Progression

Use competency XP, not currency.

Award XP for:

```text
correct letter placements
completed words
phonics matches
word-family sorting
vocabulary completion
growth milestones
round completion
accuracy improvement
personal best streak
```

Example XP:

```text
Correct letter placement: 1 XP
Correct word completed: 5 XP
Phonics match completed: 5 XP
Word-family item sorted: 3 XP
Word-family set completed: 15 XP
Vocabulary word grown: 8 XP
Round completion: 15 XP
Personal best: 20 XP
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
treasure reward economy
jackpot
crop sales
harvest money
```

XP is educational progress, not money or currency.

---

## 20. Game-Specific Stats

Recommended stats:

```ts
type WordBuilderFarmStats = {
  words_built: number;
  letters_placed: number;
  phonics_matched: number;
  word_families_sorted: number;
  spelling_accuracy: number;
  vocabulary_growth: number;
  total_attempts: number;
  correct_placements: number;
  incorrect_placements: number;
  best_streak: number;

  words_grown: number;
  garden_beds_completed: number;
  word_families_completed: number;
  phonics_patterns_practiced: number;
  sight_words_practiced: number;
  vocabulary_words_grown: number;
  spelling_sets_grown: number;
  growth_stage_reached?: WordBuilderGrowthStage;
  replant_attempts: number;
  mastery_milestones: string[];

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

## 21. Shared-System Integration

### Shared Game Shell Owns

```text
route wrapper
top bar
Back to Gaming
game title placement
grade context
XP display
accuracy
current streak
time remaining if used
sound control
assist access
pause control
pause modal
summary placement
save status placement where applicable
```

Do not create duplicate top bars.

### Word Builder Farm Main Gameplay Owns

```text
farm-literacy play area
letter tile tray
word-building slots
phonics prompts
sound markers
word-family baskets
dynamic word cards
click-to-place interaction
drag-and-drop interaction
placement validation
sorting validation
task generation
game-specific stats
growth event dispatch
```

### Word Builder Farm Growth System Owns

```text
growth event receiving
planted word state
sprout progression
bloom animation/state
word-family growth
vocabulary garden progress
phonics growth markers
mastery milestones
growth-specific stats
reduced-motion growth variant
high-contrast growth variant
```

### Accessibility / Assist Controls Owns

```text
Larger Tiles
Larger Word Slots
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
Touch-Friendly Mode
Practice Without Timer
```

### XP / Round Summary System Owns

```text
Round Complete
XP Earned
Words Built
Letters Placed
Phonics Matched
Word Families Sorted
Spelling Accuracy
Vocabulary Growth
Words Grown
Garden Beds Completed
Word Families Completed
Phonics Patterns Practiced
Best Streak
Level Progress
Assist Used
Play Again
Return to Gaming
Save Status
```

### Supabase Progress Layer Owns

```text
progress loading
round result saving
game_specific_stats persistence
sync-later fail-soft behavior
```

---

## 22. Feedback Language Rules

Use supportive copy:

```text
Ready to grow some words?
Build words, plant letters, and grow your literacy garden.
Choose a letter to plant.
Plant the letters in order.
Choose the beginning sound.
Pick the vowel sound.
Sort the words into the matching garden bed.
Nice letter!
Great word!
Correct match!
Ready to grow!
Your word is planted!
Great word! Your garden is growing.
Your word has started to sprout.
Your word is blooming.
Beautiful work — your word has bloomed!
Your word family garden is growing.
You’re growing your vocabulary garden.
Almost — try a different letter.
Look for the sound that matches.
Try the next word part.
Almost — let’s replant that word.
Try again and help it grow.
Your literacy garden grew today.
Progress saved.
Progress will sync when available.
```

Avoid:

```text
Wrong
Failed
Bad Spelling
Game Over
You Lost
Dead plant
Withered crop
Sad flower
Bad gardener
Sell crops
Harvest money
Store
Shop
Buy
Cash
Database error
Progress lost
```

---

## 23. Sound Direction

Sound should feel like:

```text
soft garden chime
gentle tile click
letter snap sparkle
soft planting pop
water droplet sparkle
sprout chime
bloom chime
warm success tone
soft retry shimmer
calm round complete chime
```

Avoid:

```text
cash register sounds
coin sounds
casino sounds
slot-machine sounds
loot chest sounds
harvest-sale sounds
combat sounds
weapon sounds
trap sounds
monster sounds
danger alarms
loud buzzers
failure stings
sad trombone
shame sounds
```

Sound must be optional and never required to understand gameplay.

---

## 24. Animation Direction

Animation should clarify:

```text
which tile is selected
which slot is active
where the tile can be dropped
whether a placement is correct
whether a placement needs retry
when a word is ready to grow
when a growth event is triggered
which growth stage is active
when a word blooms
when a word-family row progresses
when vocabulary garden progress updates
when assist or hint is active
when reduced motion or high contrast changes visual behavior
when the round is complete
```

Recommended animation states:

```text
ready
objective_setup
tile_default
tile_hover
tile_selected
tile_dragging
tile_placed
slot_empty
slot_active
slot_drop_ready
slot_filled
placement_correct
placement_retry
word_ready_to_grow
growth_event_received
planted_word
seed
tiny_sprout
two_leaf_sprout
small_stem
leafy_stem
flower_bud
small_bloom
full_bloom
sparkle_bloom
mastery_bloom
word_family_progress
vocabulary_progress
phonics_growth
replant_retry
hint_active
assist_active
reduced_motion_static
high_contrast_active
round_complete
summary_transition
cleanup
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

## 25. Performance / Technical Notes

Word Builder Farm should remain MVP-friendly.

Recommended MVP support:

```text
2D farm-literacy scene layer
dynamic task generator
dynamic letter tile rendering
dynamic word slot rendering
click-to-place support
drag-and-drop support
touch tap-to-place where feasible
phonics task mode
word-family sorting task mode
placement validation
sorting validation
gentle retry handling
growth event dispatch
basic growth state machine
static or simple animated growth stages
summary stats
assist settings
reduced-motion branch
high-contrast branch
fail-soft save behavior
```

Avoid for MVP:

```text
complex physics engine
advanced farm simulation
resource management
economy systems
pest systems
combat systems
procedural garden generation
public leaderboards
custom auth/profile/progress systems
```

Recommended architecture:

```text
WordBuilderFarmGame
WordBuilderTaskEngine
WordBuilderTileTray
WordBuilderLetterTile
WordBuilderWordSlots
WordBuilderPhonicsTask
WordBuilderSortingTask
WordBuilderValidation
WordBuilderGrowthSystem
WordBuilderGrowthStage
WordBuilderRoundSummaryAdapter
WordBuilderAssistAdapter
GradeWordBuilderTasks
useWordBuilderTask
useWordBuilderInput
useWordBuilderValidation
useWordBuilderGrowth
useWordBuilderStats
```

Use existing project patterns and shared systems wherever possible.

---

## 26. Guardrails

Do not add:

```text
Keyboard Coach
keyboard panel
duplicate top bar
duplicate assist panel
duplicate round summary
new auth/profile/progress systems
coins
gems
cash
wallet
store
shop
loot chest
treasure pile
public leaderboard
ranking
chat
messaging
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
shame-based feedback
XP deduction for retries
fixed educational answers baked into art
fixed letters baked into art
fixed spelling answers baked into background
fixed word-family endings baked into art
raw backend errors shown to students
```

---

## 27. Active Asset Summary

Current active Word Builder Farm asset package:

```text
/assets/skills/word-builder-farm/background.png
/assets/skills/word-builder-farm/sprite-sheet.png
/assets/skills/word-builder-farm/sprite-sheet-growth.png
/assets/skills/word-builder-farm/ui-state-sheet.png
/assets/skills/word-builder-farm/ui-state-sheet-growth.png
/assets/skills/word-builder-farm/interaction-state-diagram.png
/assets/skills/word-builder-farm/interaction-state-diagram-growth.png
/assets/skills/word-builder-farm/asset-manifest.md
```

Recommended next files:

```text
/assets/skills/word-builder-farm/animation-notes.md
/assets/skills/word-builder-farm/sound-notes.md
/assets/skills/word-builder-farm/reference/README.md
```

---

## 28. Final Implementation Note

The Word Builder Farm asset package is designed to guide Codex toward a clear, child-safe, accessible, reusable **Cozy Farm-Literacy Word-Building and Growth System**.

The final implementation should:

```text
use Shared Game Shell
use Accessibility / Assist Controls
use XP / Round Summary System
use Supabase Progress Layer
use existing Gaming Hub integration
not use Keyboard Coach
not show a keyboard panel
render letters, words, phonics prompts, word families, and answers dynamically
generate grade-based literacy tasks
support click-to-place and drag-and-drop
support mouse, trackpad, and touch where feasible
validate letter placement and word sorting
send growth events after correct completions
show planted words, sprouts, blooms, and mastery growth
support reduced motion
support high contrast
treat misses as retry opportunities
avoid XP deduction for retries
support hints and assist controls privately
save progress fail-soft
avoid duplicate shared UI
avoid monetization, farming economy, combat, weapons, enemies, pests, scary danger framing, dead crops, withered plants, sad plants, and shame-based feedback
```

```
```
