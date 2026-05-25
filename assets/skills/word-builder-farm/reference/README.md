````markdown
# Word Builder Farm Reference Folder

**Game:** Word Builder Farm  
**Module:** Sage Quest Kids – Skills  
**Folder:** `/assets/skills/word-builder-farm/reference/`  
**Purpose:** Store supporting reference material, earlier drafts, alternate designs, screenshots, visual experiments, and future implementation-support assets for Word Builder Farm.

---

## 1. Purpose

This folder is for **reference material only**.

Files placed here may support:

```text
future visual iteration
Figma refinement
Codex planning
implementation comparison
animation planning
sound planning
growth-system planning
accessibility planning
alternate UI exploration
````

Reference files in this folder should **not automatically be treated as active implementation assets**.

The active Word Builder Farm assets live one level above this folder:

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
```

---

## 2. Game Direction Reminder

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
```

Core identity:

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

Word Builder Farm should feel like:

```text
a cozy farm-literacy word-building game
a warm literacy garden
a safe letter-planting activity
a phonics and vocabulary growth game
a polished K–5 edtech spelling and word-family workspace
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

## 3. Two-System Methodology Reminder

Word Builder Farm uses two connected systems.

---

### 3.1 Main Gameplay System

The Main Gameplay System handles:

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

Primary active assets:

```text
/assets/skills/word-builder-farm/sprite-sheet.png
/assets/skills/word-builder-farm/ui-state-sheet.png
/assets/skills/word-builder-farm/interaction-state-diagram.png
```

The Main Gameplay System sends growth events to the Growth System when a correct word, correct sort, or correct phonics action is completed.

---

### 3.2 Growth System

The Growth System handles:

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

Primary active assets:

```text
/assets/skills/word-builder-farm/sprite-sheet-growth.png
/assets/skills/word-builder-farm/ui-state-sheet-growth.png
/assets/skills/word-builder-farm/interaction-state-diagram-growth.png
```

---

## 4. When to Use This Folder

Use this folder for:

```text
draft background images
alternate background images
older sprite sheets
alternate sprite sheets
older growth sprite sheets
alternate growth sprite sheets
Figma exports
visual experiments
implementation screenshots
style comparisons
letter tile references
word slot references
phonics marker references
word-family basket references
sorting container references
growth-stage references
planted-word references
sprout/bloom references
retry/replant references
reduced-motion references
high-contrast references
round-summary references
save-status references
```

Do not use this folder for:

```text
active production asset references
current source-of-truth specs
current implementation docs
shared system documentation
final Codex prompts
general product documentation
```

---

## 5. Suggested Reference Files

Recommended optional files:

```text
background-draft.png
background-alt-01.png
background-alt-02.png

sprite-sheet-draft.png
sprite-sheet-alt-01.png
sprite-sheet-alt-02.png

sprite-sheet-growth-draft.png
sprite-sheet-growth-alt-01.png
sprite-sheet-growth-alt-02.png

ui-state-sheet-draft.png
ui-state-sheet-alt-01.png
ui-state-sheet-alt-02.png

ui-state-sheet-growth-draft.png
ui-state-sheet-growth-alt-01.png
ui-state-sheet-growth-alt-02.png

interaction-state-diagram-draft.png
interaction-state-diagram-alt-01.png

interaction-state-diagram-growth-draft.png
interaction-state-diagram-growth-alt-01.png

letter-tile-reference.png
word-slot-reference.png
word-row-reference.png
phonics-reference.png
sound-marker-reference.png
word-family-reference.png
sorting-container-reference.png
click-to-place-reference.png
drag-and-drop-reference.png
correct-retry-reference.png

growth-reference.png
letter-planting-reference.png
word-planting-reference.png
sprout-progression-reference.png
bloom-reference.png
word-family-growth-reference.png
vocabulary-growth-reference.png
phonics-growth-reference.png
retry-replant-reference.png
mastery-bloom-reference.png

assist-controls-reference.png
reduced-motion-reference.png
high-contrast-reference.png
touch-friendly-reference.png
practice-without-timer-reference.png

round-summary-reference.png
save-status-reference.png
sync-later-reference.png
```

---

## 6. Naming Rules

Use clear, lowercase, hyphenated filenames.

Preferred:

```text
letter-tile-reference.png
word-slot-reference.png
phonics-reference.png
word-family-reference.png
sprite-sheet-growth-alt-01.png
ui-state-sheet-growth-alt-01.png
interaction-state-diagram-growth-alt-01.png
reduced-motion-reference.png
high-contrast-reference.png
round-summary-reference.png
save-status-reference.png
```

Avoid:

```text
final-final.png
new-version.png
test.png
image1.png
copy-of-copy.png
farmstuff.png
wordthings.png
sprites2.png
growthnew.png
random-items.png
```

If multiple versions exist, use numbered suffixes:

```text
sprite-sheet-alt-01.png
sprite-sheet-alt-02.png
sprite-sheet-growth-alt-01.png
sprite-sheet-growth-alt-02.png
ui-state-sheet-growth-alt-01.png
interaction-state-diagram-growth-alt-01.png
```

---

## 7. Active vs Reference Asset Rule

The parent folder contains active implementation-support assets.

The `/reference/` folder contains supporting material.

Active:

```text
/assets/skills/word-builder-farm/sprite-sheet-growth.png
```

Reference:

```text
/assets/skills/word-builder-farm/reference/sprite-sheet-growth-draft.png
/assets/skills/word-builder-farm/reference/sprite-sheet-growth-alt-01.png
```

Codex should prioritize active parent-folder assets over reference-folder assets.

---

## 8. Promotion Rule

If a reference asset becomes the chosen active asset, copy or rename it into the parent folder.

Example:

From:

```text
/assets/skills/word-builder-farm/reference/sprite-sheet-growth-alt-01.png
```

Promote to:

```text
/assets/skills/word-builder-farm/sprite-sheet-growth.png
```

Then update:

```text
/assets/skills/word-builder-farm/asset-manifest.md
```

Do not leave the chosen active version only inside `/reference/`.

---

## 9. Reference Priority

When Codex or a human reviewer sees multiple reference files, use this priority order:

```text
1. active parent-folder assets
2. asset-manifest.md
3. interaction-state-diagram.png
4. interaction-state-diagram-growth.png
5. ui-state-sheet.png
6. ui-state-sheet-growth.png
7. sprite-sheet.png
8. sprite-sheet-growth.png
9. animation-notes.md
10. sound-notes.md
11. current markdown spec
12. current refinement prompt
13. reference folder assets
14. older drafts
```

Reference assets can inspire implementation, but they should not override the active source of truth.

---

## 10. What Reference Assets Should Preserve

Reference assets should continue supporting the Word Builder Farm direction:

```text
cozy farm-literacy word building
dynamic letters and words
dynamic phonics prompts
dynamic word-family labels
letter tile tray
word-building slots
click-to-place behavior
drag-and-drop behavior
phonics matching
word-family sorting
gentle validation feedback
correct completed words sending growth events
planted word states
seed-to-sprout-to-bloom progression
word-family garden growth
vocabulary garden progress
phonics growth progress
mastery milestones
gentle retry / replant behavior
reduced motion support
high contrast support
touch-friendly support
shared game shell
shared XP / Round Summary System
Supabase fail-soft save behavior
```

---

## 11. What Reference Assets Should Avoid

Do not promote or rely on reference assets that introduce:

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

## 12. Main Gameplay Reference Rules

Reference files for the Main Gameplay System should preserve:

```text
blank letter tile containers
dynamic UI-rendered letters
word slots
word rows
garden beds
phonics markers
word-family baskets
sorting containers
letter tray
click-to-place feedback
drag-and-drop feedback
correct placement glow
soft retry shimmer
hint-highlighted slot
assist states
summary handoff
save-status handoff
```

Reference files should not bake in:

```text
fixed letters
fixed words
fixed spelling answers
fixed word-family endings
fixed phonics answers
fixed UI panels that duplicate shared systems
```

---

## 13. Growth System Reference Rules

Reference files for the Growth System should preserve:

```text
growth event receiving
planted word state
seed state
tiny sprout
two-leaf sprout
small stem
leafy stem
flower bud
small bloom
full bloom
sparkle bloom
mastery bloom
word-family vine growth
vocabulary garden progress
phonics growth markers
gentle replant cue
reduced-motion static growth states
high-contrast growth states
growth stats
summary integration
```

Reference files should avoid:

```text
dead plants
withered crops
sad flowers
failure plants
pest damage
storm damage
cash harvest
crop sale visuals
loot reward visuals
casino celebration
paid unlock visuals
```

---

## 14. Dynamic Content Rules to Preserve

The following must be rendered dynamically by code:

```text
letters
words
phonics prompts
word-family endings
spelling answers
vocabulary words
sight words
grammar labels
category labels
instructions
feedback copy
summary stats
save status
```

Static art may provide:

```text
blank tile containers
blank word slots
blank garden tags
blank seed packets
blank word cards
blank baskets
blank signs
symbolic markers
decorative props
growth-stage visuals
```

---

## 15. Input Rules to Preserve

Word Builder Farm should support:

```text
drag-and-drop
click-to-select / click-to-place
touch tap-to-place where feasible
```

Reference assets should preserve:

```text
large readable tiles
large drop targets
touch-friendly spacing
trackpad-friendly controls
clear selected state
clear valid drop state
clear retry state
```

Avoid references that require:

```text
right-click
double-click
drag-only interaction
tiny target precision
fast reaction-only input
```

---

## 16. Grade-Based Direction to Preserve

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

The visual style should remain polished and should not feel babyish for older students.

---

## 17. Assist Settings to Preserve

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

Assist settings should:

```text
apply locally where safe
apply next task when mid-task changes are unsafe
not restart the round unless technically necessary
not shame the student
not appear publicly
not use “Easy Mode” labels
not reduce XP unless an existing product policy explicitly requires it
```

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

## 18. Reduced Motion Rules to Preserve

Reduced Motion should reduce or disable:

```text
tile bounce
large drag trails
continuous pulsing
growth burst
moving particles
large bloom animation
petal bursts
sparkle loops
vine extension animation
rapid slot flashing
```

Reduced Motion should replace heavy motion with:

```text
static selected border
static drop-ready outline
simple snap state
static success border
static retry shimmer
state-change-only growth
static sprout
static bloom
simple before/after plant state
```

Reduced Motion should not make the game harder.

Reduced Motion should not reduce reward clarity.

---

## 19. High Contrast Rules to Preserve

High Contrast should improve:

```text
letter tile outlines
word slot outlines
tile/slot separation
text contrast
soil/slot separation
growth stage outlines
correct/retry distinction
object-background separation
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

Do not rely on color alone.

---

## 20. Feedback Language Rules to Preserve

Use supportive language:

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

Important:

```text
Misses are retry opportunities, not failure moments.
Retries should not deduct XP.
Assist settings are private and never shame the student.
Save failure is fail-soft and never hides the summary.
```

---

## 21. Save Behavior to Preserve

Reference assets should preserve fail-soft save behavior.

Student-facing statuses:

```text
Progress saved.
Progress will sync when available.
```

If save fails:

```text
preserve the round summary
keep Play Again available
keep Return to Gaming available
do not show raw backend error
do not hide XP/stats
do not block gameplay
```

Avoid:

```text
Save failed.
Database error.
Progress lost.
Critical error.
```

---

## 22. Visual Guardrails to Preserve

Do not promote references that show:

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

## 23. Sound Guardrails to Preserve

Future audio references should avoid:

```text
cash register sounds
coin sounds
casino sounds
slot-machine sounds
loot chest sounds
harvest-sale sounds
store purchase sounds
combat sounds
weapon sounds
trap sounds
monster sounds
danger alarms
loud buzzers
failure stings
sad trombone
crying sounds
angry sounds
shame-based audio
```

Preferred sound direction:

```text
soft garden chimes
gentle letter clicks
planting pops
water droplet sparkles
sprout tones
bloom chimes
supportive retry shimmers
calm round complete chimes
quiet outdoor ambience
```

---

## 24. Current Active Word Builder Farm Package

Current active implementation-support package:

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

---

## 25. Suggested Reference Notes Format

When adding a major reference file, consider adding a brief note in this README or a nearby `.md` note.

Example:

```markdown
## sprite-sheet-growth-alt-01.png

- Created for: alternate sprout/bloom progression
- Useful parts: clearer reduced-motion static bloom and high-contrast growth outlines
- Do not use: dead plants, withered crops, sad flowers, cash harvest, or fixed word-family endings
- Status: reference only
```

Another example:

```markdown
## word-slot-alt-01.png

- Created for: alternate word slot readability
- Useful parts: better touch-friendly spacing and stronger high-contrast borders
- Do not use: fixed letters, fixed spelling answers, or worksheet-only layout
- Status: reference only
```

Another example:

```markdown
## phonics-growth-reference.png

- Created for: phonics growth variants
- Useful parts: symbolic beginning/middle/ending sound sprouts and rhyme flower pairs
- Do not use: readable phonics labels baked into the image
- Status: reference only
```

---

## 26. Final Note

This folder exists so Word Builder Farm can keep evolving without confusing active implementation assets with drafts.

Keep reference files organized, clearly named, and aligned to the Word Builder Farm methodology:

```text
cozy farm-literacy word building
dynamic letters and words
dynamic phonics and word-family labels
letter planting
word-building slots
phonics matching
word-family sorting
growth events
planted words
sprout-to-bloom progression
gentle retry / replant behavior
mastery milestones
accessibility support
shared-system boundaries
fail-soft save behavior
child-safe edtech design
```

```
```
