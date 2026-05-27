````markdown id="tx4r6w"
# Memory Match Reference Folder

**Game:** Memory Match  
**Module:** Sage Quest Kids – Skills  
**Folder:** `/assets/skills/memory-match/reference/`  
**Purpose:** Store supporting reference material, earlier drafts, alternate designs, screenshots, and future visual experiments for Memory Match.

---

## 1. Purpose

This folder is for **reference material only**.

Files placed here may support future iteration, Figma refinement, Codex planning, visual comparison, or implementation discussion.

Reference files in this folder should not automatically be treated as active implementation assets.

The active Memory Match assets live one level above this folder:

```text
/assets/skills/memory-match/background.png
/assets/skills/memory-match/sprite-sheet.png
/assets/skills/memory-match/ui-state-sheet.png
/assets/skills/memory-match/interaction-state-diagram.png
/assets/skills/memory-match/asset-manifest.md
/assets/skills/memory-match/animation-notes.md
/assets/skills/memory-match/sound-notes.md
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
card state references
card back pattern references
card face icon references
card flip references
selected card references
matched pair references
mismatch retry references
hint preview references
assist settings references
round summary references
save status references
reduced motion references
high contrast references
larger cards references
fewer cards references
longer preview references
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

card-state-reference.png
face-down-card-reference.png
selected-card-reference.png
flipped-card-reference.png
matched-card-reference.png
mismatch-card-reference.png
disabled-card-reference.png

card-back-pattern-reference.png
star-card-back-reference.png
shape-card-back-reference.png
cloud-card-back-reference.png
high-contrast-card-back-reference.png

card-face-icon-reference.png
educational-icon-reference.png
picture-card-reference.png
category-card-reference.png
number-card-reference.png
letter-card-reference.png
word-card-reference.png

card-flip-reference.png
card-reveal-reference.png
reduced-motion-reveal-reference.png
card-settle-reference.png

match-success-reference.png
matched-pair-glow-reference.png
pair-progress-reference.png

mismatch-retry-reference.png
flip-back-reference.png
gentle-retry-copy-reference.png

hint-preview-reference.png
hint-glow-reference.png
hint-fade-reference.png
hint-unavailable-reference.png

assist-settings-reference.png
larger-cards-reference.png
fewer-cards-reference.png
show-hints-reference.png
longer-preview-reference.png
practice-without-timer-reference.png
visual-support-reference.png
touch-friendly-controls-reference.png

round-summary-reference.png
save-status-reference.png
sync-later-reference.png

reduced-motion-reference.png
high-contrast-reference.png
```

---

## 4. Naming Rules

Use clear, lowercase, hyphenated filenames.

Preferred:

```text
card-state-reference.png
selected-card-reference.png
matched-card-reference.png
mismatch-retry-reference.png
hint-preview-reference.png
larger-cards-reference.png
round-summary-reference.png
```

Avoid:

```text
final-final.png
new-version.png
test.png
image1.png
copy-of-copy.png
memorything.png
```

If multiple versions exist, use numbered suffixes:

```text
ui-state-sheet-alt-01.png
ui-state-sheet-alt-02.png
background-alt-01.png
background-alt-02.png
sprite-sheet-alt-01.png
sprite-sheet-alt-02.png
```

---

## 5. Active vs Reference Asset Rule

The parent folder contains active assets.

The `/reference/` folder contains supporting material.

Active:

```text
/assets/skills/memory-match/ui-state-sheet.png
```

Reference:

```text
/assets/skills/memory-match/reference/ui-state-sheet-draft.png
/assets/skills/memory-match/reference/ui-state-sheet-alt-01.png
```

Codex should prioritize active assets over reference assets.

---

## 6. Promotion Rule

If a reference asset becomes the chosen active asset, copy or rename it into the parent folder.

Example:

From:

```text
/assets/skills/memory-match/reference/ui-state-sheet-alt-01.png
```

Promote to:

```text
/assets/skills/memory-match/ui-state-sheet.png
```

Then update:

```text
/assets/skills/memory-match/asset-manifest.md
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

Reference assets should continue supporting the established Memory Match direction:

```text
bright classroom tabletop memory-play aesthetic
warm cream and pastel visual language
educational memory cards
card grid gameplay
card flip / reveal states
selected card state
matched pair state
mismatch retry state
hint preview state
pair progress feedback
attempt tracking
accuracy tracking
memory streak tracking
shared game shell
shared assist controls
shared XP / Round Summary System
Supabase fail-soft save behavior
reduced motion support
high contrast support
larger cards support
fewer cards support
show hints support
longer preview support
practice without timer support
visual support
touch-friendly controls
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
casino card-table styling
poker cards
playing-card suits
gambling imagery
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
jackpot effects
slot machine visuals
harsh red failure UI
Game Over failure screen
XP deduction for mismatches
shame-based feedback
dark/scary mood
raw backend errors shown to students
```

---

## 10. Memory Match Visual Direction Reminder

Memory Match should feel like:

```text
a bright classroom tabletop card-matching activity where students calmly flip educational memory cards, notice patterns, remember positions, and celebrate pair discovery.
```

It should not feel like:

```text
a casino card game, poker game, gambling table, competitive card battle, slot-machine reward system, dark fantasy challenge, or shame-based memory test.
```

Use the reference folder to explore visuals, but keep the active game direction bright, readable, supportive, private-practice oriented, and child-safe.

---

## 11. Suggested Reference Notes Format

When adding a major reference file, consider adding a brief note in this README or a nearby `.md` note.

Example:

```markdown
## ui-state-sheet-alt-01.png

- Created for: alternate UI layout comparison
- Useful parts: clearer card grid spacing and stronger hint preview panel
- Do not use: duplicate top bar, casino-like cards, poker suits, or public ranking elements
- Status: reference only
```

Another example:

```markdown
## sprite-sheet-alt-02.png

- Created for: alternate card state and card-back pattern styling
- Useful parts: stronger high-contrast card borders and clearer mismatch shimmer
- Do not use: playing-card suits, readable baked-in text, chat icon, coin icon, or jackpot burst
- Status: reference only
```

This helps Codex and future reviewers understand what should or should not be carried forward.

---

## 12. Active Gameplay Rules to Preserve

Memory Match owns:

```text
card grid
card flip state
selected cards
matched pairs
not-a-match retry state
hint preview
pair progress
attempt tracking
match validation
game-specific stats
```

Shared systems own:

```text
Shared Game Shell:
top bar, pause, assist access, shell placement, summary placement

Accessibility / Assist Controls:
larger cards, fewer cards, show hints, longer preview, reduced motion, high contrast, sound, practice without timer, visual support, touch-friendly controls

XP / Round Summary System:
round summary, XP earned, pairs found, attempts, accuracy, best memory streak, level progress, actions, save status

Supabase Progress Layer:
progress loading, round-result saving, sync-later fail-soft behavior
```

Reference files should respect these boundaries.

---

## 13. Keyboard / Card Game Rule

Memory Match is a card matching game.

Preserve this rule:

```text
No Keyboard Coach.
No keyboard panel.
No typing overlay.
No duplicate keyboard guidance.
```

The game should focus on:

```text
visual memory
card flipping
pair matching
position recall
classification
vocabulary recognition
number/shape matching
calm focus
```

---

## 14. Card Styling Rule

Memory Match uses **educational memory cards**, not gambling or casino cards.

Preserve this rule:

```text
No casino card-table styling.
No poker cards.
No playing-card suits.
No gambling imagery.
No jackpot effects.
No slot-machine visuals.
```

Acceptable visual direction:

```text
rounded educational memory cards
pastel card backs
soft classroom-card patterns
picture icons
shape icons
category icons
concept icons
friendly card states
clear selected / matched / mismatch / hint states
```

Avoid:

```text
spades
hearts as playing-card suits
clubs
diamonds as playing-card suits
poker-chip motifs
black/red casino-card styling
card-dealer table layout
betting table layout
```

A heart shape can be used only as a simple educational/kid-friendly icon, not as part of playing-card suit styling.

---

## 15. Feedback Language Rules to Preserve

Use supportive language:

```text
Ready to find the matching pairs?
Flip two cards and look for a match.
Find the matching pairs.
Pick one more card.
Remember where this card is.
Match found!
Great memory!
Not a match yet — try to remember them.
Keep going.
Here’s a small clue.
Look for the matching shape.
Round Complete!
Great work — you used your memory and focus!
Progress saved.
Progress will sync when available.
```

Avoid harsh, shame-based, or casino language:

```text
Wrong
Failed
Bad memory
You lost
Game Over
Bet
Wager
Pot
Jackpot
Winner
Loser
System error
Critical error
Save failed
Progress lost
Database error
```

Important:

```text
Mismatch is feedback and memory practice, not failure.
Hints are private support tools.
Match success is skill growth, not currency or competition.
```

---

## 16. Assist Settings to Preserve

Memory Match should support or safely stub:

```text
Larger Cards
Fewer Cards
Show Hints
Longer Preview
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
apply next round when mid-round changes are unsafe
not restart the round unless technically necessary
not shame the student
not appear publicly
not use “Easy Mode” labels
```

Avoid labels such as:

```text
Easy Mode
Weak Mode
Bad Memory
Slow Learner
Remedial Mode
Disabled Mode
```

---

## 17. Save Behavior to Preserve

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

## 18. Visual Guardrails to Preserve

Do not promote references that show:

```text
Keyboard Coach
keyboard panel
duplicate top bar
duplicate assist panel
duplicate round summary
casino card-table styling
poker cards
playing-card suits
gambling imagery
coins
gems
cash
wallet
store
shop
loot chest
public leaderboard
ranking
chat
combat UI
weapons
enemies
jackpot effects
slot machine visuals
harsh red failure UI
Game Over
You Lost
Failed
Wrong
dark/scary mood
public competition
```

---

## 19. Sound Guardrails to Preserve

Future audio references should avoid:

```text
coin sounds
gem sounds
cash register sounds
casino sounds
poker chip sounds
gambling-table shuffle sounds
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
soft classroom chimes
gentle paper-card taps
light reveal sounds
warm hint bells
calm success tones
supportive memory-progress feedback
```

---

## 20. Current Active Memory Match Package

Current active implementation-support package:

```text
/assets/skills/memory-match/background.png
/assets/skills/memory-match/sprite-sheet.png
/assets/skills/memory-match/ui-state-sheet.png
/assets/skills/memory-match/interaction-state-diagram.png
/assets/skills/memory-match/asset-manifest.md
/assets/skills/memory-match/animation-notes.md
/assets/skills/memory-match/sound-notes.md
/assets/skills/memory-match/reference/README.md
```

---

## 21. Final Note

This folder exists so Memory Match can keep evolving without confusing active implementation assets with drafts.

Keep reference files organized, clearly named, and aligned to the established Memory Match gameplay rules, shared-system boundaries, accessibility expectations, save behavior, card-state model, feedback language, visual direction, sound direction, and guardrails.

```

With that, the **Memory Match implementation-support asset package** is complete.
```
