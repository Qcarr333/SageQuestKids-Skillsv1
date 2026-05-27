````markdown
# Cipher Quest Reference Folder

**Game:** Cipher Quest  
**Module:** Sage Quest Kids – Skills  
**Folder:** `/assets/skills/cipher-quest/reference/`  
**Purpose:** Store supporting reference material, earlier drafts, alternate designs, screenshots, and future visual experiments for Cipher Quest.

---

## 1. Purpose

This folder is for **reference material only**.

Files placed here may support future iteration, Figma refinement, Codex planning, visual comparison, or implementation discussion.

Reference files in this folder should not automatically be treated as active implementation assets.

The active Cipher Quest assets live one level above this folder:

```text
/assets/skills/cipher-quest/background.png
/assets/skills/cipher-quest/sprite-sheet.png
/assets/skills/cipher-quest/ui-state-sheet.png
/assets/skills/cipher-quest/interaction-state-diagram.png
/assets/skills/cipher-quest/asset-manifest.md
/assets/skills/cipher-quest/animation-notes.md
/assets/skills/cipher-quest/sound-notes.md
````

---

## 2. When to Use This Folder

Use this folder for:

```text
draft background images
alternate sprite sheets
older UI state sheet versions
older interaction-state diagrams
Figma exports
visual experiments
reference screenshots
style comparisons
cipher tile references
glyph token references
decode slot references
answer token references
clue card references
pattern path references
sequence connector references
decoder ring references
symbol match references
correct decode references
gentle retry references
hint reveal references
assist settings references
round summary references
save status references
reduced motion references
high contrast references
larger tiles references
fewer symbols references
simplified cipher references
touch-friendly controls references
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

## 3. Suggested Reference Files

Recommended optional files:

```text
background-draft.png
background-alt-01.png
background-alt-02.png

sprite-sheet-draft.png
sprite-sheet-alt-01.png
sprite-sheet-alt-02.png

ui-state-sheet-draft.png
ui-state-sheet-alt-01.png
ui-state-sheet-alt-02.png

interaction-state-diagram-draft.png
interaction-state-diagram-alt-01.png

cipher-tile-reference.png
default-cipher-tile-reference.png
active-cipher-tile-reference.png
selected-cipher-tile-reference.png
decoded-tile-reference.png
retry-cipher-tile-reference.png
hint-highlight-tile-reference.png
locked-cipher-tile-reference.png
high-contrast-cipher-tile-reference.png

glyph-token-reference.png
abstract-symbol-reference.png
symbol-family-reference.png
symbol-match-reference.png

decode-slot-reference.png
blank-decode-slot-reference.png
active-decode-slot-reference.png
filled-decode-slot-reference.png
correct-decode-slot-reference.png
retry-decode-slot-reference.png
hinted-decode-slot-reference.png

answer-token-reference.png
sequence-answer-token-reference.png
word-part-answer-token-reference.png

clue-card-reference.png
active-clue-card-reference.png
hint-clue-card-reference.png
completed-clue-card-reference.png
vocabulary-clue-card-reference.png
logic-clue-card-reference.png

pattern-path-reference.png
straight-pattern-path-reference.png
curved-pattern-path-reference.png
dotted-clue-path-reference.png
sequence-connector-reference.png
symbol-to-slot-connector-reference.png

decoder-ring-reference.png
blank-decoder-ring-reference.png
decoder-alignment-reference.png
decoder-unlock-reference.png
decoder-ring-alt-01.png

correct-decode-reference.png
gentle-retry-reference.png
hint-reveal-reference.png
clue-glow-reference.png
sequence-complete-reference.png
pattern-unlock-reference.png

assist-settings-reference.png
larger-tiles-reference.png
fewer-symbols-reference.png
show-hints-reference.png
extra-clue-reference.png
slower-sequence-reference.png
simplified-cipher-reference.png

round-summary-reference.png
save-status-reference.png
sync-later-reference.png

reduced-motion-reference.png
high-contrast-reference.png
touch-friendly-controls-reference.png
```

---

## 4. Naming Rules

Use clear, lowercase, hyphenated filenames.

Preferred:

```text
cipher-tile-reference.png
glyph-token-reference.png
decode-slot-reference.png
clue-card-reference.png
pattern-path-reference.png
decoder-ring-reference.png
correct-decode-reference.png
gentle-retry-reference.png
hint-reveal-reference.png
larger-tiles-reference.png
round-summary-reference.png
```

Avoid:

```text
final-final.png
new-version.png
test.png
image1.png
copy-of-copy.png
cipherthing.png
mysteryscreen.png
```

If multiple versions exist, use numbered suffixes:

```text
ui-state-sheet-alt-01.png
ui-state-sheet-alt-02.png
background-alt-01.png
background-alt-02.png
sprite-sheet-alt-01.png
sprite-sheet-alt-02.png
decoder-ring-alt-01.png
decoder-ring-alt-02.png
```

---

## 5. Active vs Reference Asset Rule

The parent folder contains active assets.

The `/reference/` folder contains supporting material.

Active:

```text
/assets/skills/cipher-quest/ui-state-sheet.png
```

Reference:

```text
/assets/skills/cipher-quest/reference/ui-state-sheet-draft.png
/assets/skills/cipher-quest/reference/ui-state-sheet-alt-01.png
```

Codex should prioritize active assets over reference assets.

---

## 6. Promotion Rule

If a reference asset becomes the chosen active asset, copy or rename it into the parent folder.

Example:

From:

```text
/assets/skills/cipher-quest/reference/ui-state-sheet-alt-01.png
```

Promote to:

```text
/assets/skills/cipher-quest/ui-state-sheet.png
```

Then update:

```text
/assets/skills/cipher-quest/asset-manifest.md
```

Do not leave the chosen active version only inside `/reference/`.

---

## 7. Reference Priority

When Codex or a human reviewer sees multiple reference files, use this priority order:

```text
1. active parent-folder assets
2. asset-manifest.md
3. animation-notes.md
4. sound-notes.md
5. current markdown spec
6. current refinement prompt
7. reference folder assets
8. older drafts
```

Reference assets can inspire implementation, but they should not override the active source of truth.

---

## 8. What Reference Assets Should Preserve

Reference assets should continue supporting the established Cipher Quest direction:

```text
magical decoder archive aesthetic
cozy puzzle-library quest mood
warm parchment center workspace
soft cream readable puzzle surfaces
twilight navy edge accents
teal active puzzle glow
lime success glow
soft purple retry shimmer
warm gold clue highlights
abstract glyph tokens
cipher tile states
decode slots
answer tokens
clue cards
pattern paths
sequence connectors
decoder-ring puzzle pieces
symbol selection logic
decode validation
hint / clue reveal behavior
gentle retry behavior
puzzle progress feedback
shared game shell
shared assist controls
shared XP / Round Summary System
Supabase fail-soft save behavior
reduced motion support
high contrast support
larger tiles support
fewer symbols support
show hints support
extra clue support
slower sequence support
simplified cipher support
practice without timer support
visual support
touch-friendly controls support
```

---

## 9. What Reference Assets Should Avoid

Do not promote or rely on reference assets that introduce:

```text
Keyboard Coach
keyboard panel
duplicate top bars
duplicate assist panels
duplicate round summaries
readable cipher alphabet
readable secret message
readable code string
fixed puzzle answer
fixed cipher wheel with letters
hacker screens
spy surveillance
crime board
police evidence board
scary locked dungeon
ominous cave
weapons
enemies
combat UI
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
harsh red failure UI
Game Over failure screen
XP deduction for retries
shame-based feedback
dark/scary mood
raw backend errors shown to students
```

---

## 10. Cipher Quest Visual Direction Reminder

Cipher Quest should feel like:

```text
a magical puzzle-library decoding experience where students calmly select symbols, follow clues, solve patterns, and build reasoning confidence.
```

It should not feel like:

```text
a hacker terminal, spy-surveillance mission, crime board, scary dungeon puzzle, casino reward system, public competition, or shame-based logic test.
```

Use the reference folder to explore visuals, but keep the active game direction readable, safe, clue-focused, puzzle-based, accessible, and child-friendly.

---

## 11. Suggested Reference Notes Format

When adding a major reference file, consider adding a brief note in this README or a nearby `.md` note.

Example:

```markdown
## ui-state-sheet-alt-01.png

- Created for: alternate UI layout comparison
- Useful parts: clearer clue reveal panel and stronger decode-slot focus state
- Do not use: readable fixed cipher alphabet, hacker terminal styling, red failure state, duplicate top bar, or fixed answer board
- Status: reference only
```

Another example:

```markdown
## sprite-sheet-alt-02.png

- Created for: alternate glyph token and decoder-ring styling
- Useful parts: friendlier abstract symbols and clearer high-contrast decode slots
- Do not use: readable alphabet wheel, spy lock, crime-safe styling, occult-heavy symbols, coin icon, treasure icon, or harsh red retry state
- Status: reference only
```

This helps Codex and future reviewers understand what should or should not be carried forward.

---

## 12. Active Gameplay Rules to Preserve

Cipher Quest owns:

```text
dynamic puzzle workspace
cipher tile states
symbol / glyph tokens
decode slots
answer tokens
clue cards
pattern paths
sequence connectors
decoder-ring pieces
symbol selection logic
decode validation
clue logic
pattern reasoning
hint / clue reveal
correct decode feedback
gentle retry feedback
game-specific stats
```

Shared systems own:

```text
Shared Game Shell:
top bar, pause, assist access, shell placement, summary placement

Accessibility / Assist Controls:
larger tiles, fewer symbols, show hints, extra clue, slower sequence, simplified cipher, reduced motion, high contrast, sound, practice without timer, visual support, touch-friendly controls

XP / Round Summary System:
round summary, XP earned, accuracy, puzzles solved, symbols matched, clues used, best decode streak, level progress, actions, save status

Supabase Progress Layer:
progress loading, round-result saving, sync-later fail-soft behavior
```

Reference files should respect these boundaries.

---

## 13. Keyboard / Logic-Game Rule

Cipher Quest is a **logic and decoding game**.

Preserve this rule:

```text
No Keyboard Coach.
No keyboard panel.
No typing overlay.
No duplicate keyboard guidance.
```

The game should focus on:

```text
symbol matching
simple cipher decoding
letter-pattern reasoning
clue solving
sequencing
vocabulary decoding
classification
logic-based problem solving
reading focus
pattern recognition
calm persistence
```

---

## 14. Cipher Content Rule

Cipher Quest uses dynamic, grade-controlled puzzle content.

Preserve this rule:

```text
No readable cipher alphabet baked into assets.
No readable secret message baked into assets.
No readable code string baked into assets.
No fixed puzzle answer baked into assets.
No fixed cipher wheel with letters.
No fixed alphabet mapping.
```

Acceptable visual direction:

```text
abstract glyph token
blank cipher tile
blank decode slot
dynamic answer token container
blank decoder ring
alignment marker without readable letters
clue card container without readable text
pattern connector
dotted clue path
```

Avoid:

```text
A=1 mappings
substitution alphabets baked into art
readable secret notes
hidden messages embedded in background
fixed answer cards
readable code strings
hacker terminal text
```

---

## 15. Decoder Ring Rule

Decoder-ring assets should feel magical and puzzle-like.

Preserve this rule:

```text
No readable letters.
No readable numbers.
No fixed alphabets.
No spy locks.
No crime-safe styling.
No vault cracking.
No hacker imagery.
No surveillance interface.
```

Acceptable decoder direction:

```text
blank ring
inner ring piece
outer ring piece
alignment marker
soft teal active glow
warm gold clue marker
lime unlock glow
abstract non-readable glyph accents
```

---

## 16. Mystery Theme Rule

Cipher Quest should use safe mystery, not scary or surveillance-based mystery.

Preserve this rule:

```text
No hacker screens.
No spy surveillance.
No crime board.
No police evidence board.
No scary locked dungeon.
No ominous cave.
No harsh red warning visuals.
No dark/scary mood.
```

Acceptable mystery direction:

```text
cozy decoder archive
puzzle-library study
warm parchment desk
soft bookshelf silhouettes
gentle clue glow
constellation-like puzzle paths
friendly abstract glyph particles
```

---

## 17. Feedback Language Rules to Preserve

Use supportive language:

```text
Ready to crack the pattern?
Match the symbols, follow the clues, and decode the answer.
Match each symbol to its clue.
Choose the matching slot.
Look for the pattern clue.
Pattern solved!
Great decoding!
Decoded!
Not yet — check the clue again.
Try another pattern.
Look for the shape family.
Keep going.
Here’s a clue.
Look for symbols with the same shape family.
Next puzzle loading...
Round Complete!
Great work — you solved patterns with focus and logic!
Progress saved.
Progress will sync when available.
```

Avoid harsh, shame-based, hacker-like, or system-error language:

```text
Wrong
Failed
Bad decoder
Bad logic
You lost
Game Over
Hack failed
System error
Critical error
Save failed
Progress lost
Database error
```

Important:

```text
Incorrect decode behavior is recoverable and fail-soft.
Retries should not deduct XP.
Hints are private support tools.
Correct decoding is skill growth, not currency or competition.
```

---

## 18. Assist Settings to Preserve

Cipher Quest should support or safely stub:

```text
Larger Tiles
Fewer Symbols
Show Hints
Extra Clue
Slower Sequence
Simplified Cipher
Reduced Motion
High Contrast
Sound
Practice Without Timer
Visual Support
Touch-Friendly Controls
```

Assist settings should:

```text
apply locally where safe
apply next puzzle or next round when mid-puzzle changes are unsafe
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
Bad Decoder
Bad Logic
Slow Learner
Remedial Mode
Disabled Mode
```

---

## 19. Save Behavior to Preserve

Reference assets should preserve the established fail-soft save behavior:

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

## 20. Visual Guardrails to Preserve

Do not promote references that show:

```text
Keyboard Coach
keyboard panel
duplicate top bar
duplicate assist panel
duplicate round summary
readable cipher alphabet
readable secret message
readable code string
fixed puzzle answer
fixed cipher wheel with letters
hacker screens
spy surveillance
crime board
police evidence board
scary locked dungeon
ominous cave
weapons
enemies
combat UI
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
harsh red failure UI
Game Over
You Lost
Failed
Wrong
dark/scary mood
public competition
```

---

## 21. Sound Guardrails to Preserve

Future audio references should avoid:

```text
hacker terminal beeps
spy radio static
surveillance scan sounds
vault cracking sounds
crime-drama stings
dark dungeon ambience
ominous cave rumble
coin sounds
gem sounds
cash register sounds
casino sounds
jackpot sounds
slot-machine sounds
loot chest sounds
shop unlock sounds
leaderboard fanfare
crowd applause pressure
harsh buzzer
failure sting
alarm/siren
combat sounds
weapon sounds
scary sounds
shame-based audio
```

Preferred audio direction:

```text
soft parchment taps
gentle puzzle clicks
warm clue bells
magical decode sparkles
calm success tones
supportive retry shimmers
```

---

## 22. Current Active Cipher Quest Package

Current active implementation-support package:

```text
/assets/skills/cipher-quest/background.png
/assets/skills/cipher-quest/sprite-sheet.png
/assets/skills/cipher-quest/ui-state-sheet.png
/assets/skills/cipher-quest/interaction-state-diagram.png
/assets/skills/cipher-quest/asset-manifest.md
/assets/skills/cipher-quest/animation-notes.md
/assets/skills/cipher-quest/sound-notes.md
/assets/skills/cipher-quest/reference/README.md
```

---

## 23. Final Note

This folder exists so Cipher Quest can keep evolving without confusing active implementation assets with drafts.

Keep reference files organized, clearly named, and aligned to the established Cipher Quest gameplay rules, shared-system boundaries, accessibility expectations, save behavior, logic-and-decoding model, feedback language, visual direction, sound direction, and guardrails.


