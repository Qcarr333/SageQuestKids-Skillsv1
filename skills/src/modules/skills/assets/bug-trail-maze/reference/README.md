````markdown
# Bug Trail Maze Reference Folder

**Game:** Bug Trail Maze  
**Module:** Sage Quest Kids – Skills  
**Folder:** `/assets/skills/bug-trail-maze/reference/`  
**Purpose:** Store supporting reference material, earlier drafts, alternate designs, screenshots, and future visual experiments for Bug Trail Maze.

---

## 1. Purpose

This folder is for **reference material only**.

Files placed here may support future iteration, Figma refinement, Codex planning, visual comparison, or implementation discussion.

Reference files in this folder should not automatically be treated as active implementation assets.

The active Bug Trail Maze assets live one level above this folder:

```text
/assets/skills/bug-trail-maze/background.png
/assets/skills/bug-trail-maze/sprite-sheet.png
/assets/skills/bug-trail-maze/ui-state-sheet.png
/assets/skills/bug-trail-maze/interaction-state-diagram.png
/assets/skills/bug-trail-maze/asset-manifest.md
/assets/skills/bug-trail-maze/animation-notes.md
/assets/skills/bug-trail-maze/sound-notes.md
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
path / trail references
active path references
checkpoint references
hover target references
click target references
friendly bug references
off-path retry references
goal reached references
assist settings references
round summary references
save status references
reduced motion references
high contrast references
wider trail references
larger target references
extra path glow references
checkpoint hint references
practice without timer references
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

path-trail-reference.png
active-path-reference.png
completed-path-reference.png
retry-path-reference.png
guide-light-path-reference.png

checkpoint-reference.png
active-checkpoint-reference.png
completed-checkpoint-reference.png
goal-checkpoint-reference.png

hover-target-reference.png
hover-progress-reference.png
hover-retry-reference.png

click-target-reference.png
click-success-reference.png
click-retry-reference.png

friendly-bug-reference.png
bug-idle-reference.png
bug-moving-reference.png
bug-hover-reference.png
bug-goal-reference.png
bug-retry-reference.png

off-path-retry-reference.png
return-to-path-reference.png
goal-reached-reference.png
trail-complete-reference.png

assist-settings-reference.png
round-summary-reference.png
save-status-reference.png

reduced-motion-reference.png
high-contrast-reference.png
wider-trail-reference.png
larger-targets-reference.png
slower-guide-reference.png
extra-path-glow-reference.png
checkpoint-hints-reference.png
practice-without-timer-reference.png
```

---

## 4. Naming Rules

Use clear, lowercase, hyphenated filenames.

Preferred:

```text
path-trail-reference.png
checkpoint-reference.png
hover-target-reference.png
click-target-reference.png
friendly-bug-reference.png
off-path-retry-reference.png
goal-reached-reference.png
```

Avoid:

```text
final-final.png
new-version.png
test.png
image1.png
copy-of-copy.png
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
/assets/skills/bug-trail-maze/ui-state-sheet.png
```

Reference:

```text
/assets/skills/bug-trail-maze/reference/ui-state-sheet-draft.png
/assets/skills/bug-trail-maze/reference/ui-state-sheet-alt-01.png
```

Codex should prioritize active assets over reference assets.

---

## 6. Promotion Rule

If a reference asset becomes the chosen active asset, copy or rename it into the parent folder.

Example:

From:

```text
/assets/skills/bug-trail-maze/reference/ui-state-sheet-alt-01.png
```

Promote to:

```text
/assets/skills/bug-trail-maze/ui-state-sheet.png
```

Then update:

```text
/assets/skills/bug-trail-maze/asset-manifest.md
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

Reference assets should continue supporting the established Bug Trail Maze direction:

```text
friendly magical bug garden
calm pointer-control practice
trail-following gameplay
smooth mouse movement
hover checkpoints
click targets
path accuracy feedback
trail flow feedback
off-path recovery
goal reached / trail complete feedback
shared game shell
shared assist controls
shared XP / Round Summary System
Supabase fail-soft save behavior
reduced motion support
high contrast support
wider trail support
larger target support
slower guide support
extra path glow support
checkpoint hint support
practice without timer support
reduced simultaneous target support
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
bug-smashing imagery
traps
spikes
danger signs
scary maze visuals
scary bug faces
harsh red failure UI
Game Over failure screen
XP deduction for mistakes
shame-based feedback
raw backend errors shown to students
race finish line
countdown pressure
scary insect mood
casino reward styling
jackpot effects
```

---

## 10. Bug Trail Maze Visual Direction Reminder

Bug Trail Maze should feel like:

```text
a calm magical bug garden where the student carefully guides a friendly bug along glowing trails, practices steady hovering, clicks friendly garden targets, and builds fine motor confidence.
```

It should not feel like:

```text
a scary maze, trap course, bug-smashing game, combat game, racing game, public competition, casino reward system, or pressure-heavy pointer test.
```

Use the reference folder to explore visuals, but keep the active game direction calm, readable, supportive, private-practice oriented, and child-safe.

---

## 11. Suggested Reference Notes Format

When adding a major reference file, consider adding a brief note in this README or a nearby `.md` note.

Example:

```markdown
## ui-state-sheet-alt-01.png

- Created for: alternate UI layout comparison
- Useful parts: clearer hover checkpoint panel and stronger path accuracy meter
- Do not use: duplicate keyboard concept, scary maze walls, or race countdown
- Status: reference only
```

Another example:

```markdown
## sprite-sheet-alt-02.png

- Created for: alternate trail, checkpoint, and hover target styling
- Useful parts: stronger high-contrast path borders and cleaner off-path shimmer
- Do not use: weapon-like reticle, red danger icon, bug-smashing effect, or coin/starburst reward
- Status: reference only
```

This helps Codex and future reviewers understand what should or should not be carried forward.

---

## 12. Active Gameplay Rules to Preserve

Bug Trail Maze owns:

```text
bug movement
trail path overlays
hover targets
checkpoint states
click targets
pointer tracking
path accuracy
trail flow / smoothness feedback
off-path retry feedback
goal reached feedback
game-specific stats
```

Shared systems own:

```text
Shared Game Shell:
top bar, pause, assist access, shell placement, summary placement

Accessibility / Assist Controls:
wider trail, larger targets, slower guide, extra path glow, checkpoint hints, reduced motion, high contrast, practice without timer, sound, reduced simultaneous targets

XP / Round Summary System:
round summary, XP earned, path accuracy, hover accuracy, click accuracy, best trail streak, level progress, actions, save status

Supabase Progress Layer:
progress loading, round-result saving, sync-later fail-soft behavior
```

Reference files should respect these boundaries.

---

## 13. Keyboard / Pointer Rule

Bug Trail Maze is a mouse-control and pointer-tracking game.

Preserve this rule:

```text
No Keyboard Coach.
No keyboard panel.
No typing overlay.
No duplicate keyboard guidance.
```

The game should focus on:

```text
pointer movement
path following
hover control
click accuracy
checkpoint navigation
fine motor confidence
```

---

## 14. Feedback Language Rules to Preserve

Use supportive language:

```text
Ready to guide the bug?
Follow the glowing trail.
Hold steady.
Nice control!
Checkpoint reached.
Click the glowing leaf.
Great click!
Almost — guide the bug back to the trail.
Keep going.
Try the glowing path.
Trail complete!
Great guiding!
You helped the bug reach the garden.
Progress saved.
Progress will sync when available.
```

Avoid harsh or system-error language:

```text
Wrong
Failed
Bad mouse
Bad control
Off track
Mistake
Game Over
You Lost
System error
Critical error
Save failed
Progress lost
Database error
```

Important:

```text
Off-path behavior is recoverable and fail-soft.
Missed clicks allow retry.
Hover target slip-outs allow retry.
Good pointer control should feel successful.
Trail completion is learning progress, not a race or jackpot.
```

---

## 15. Assist Settings to Preserve

Bug Trail Maze should support or safely stub:

```text
Wider Trail
Larger Targets
Slower Guide
Extra Path Glow
Show Checkpoint Hints
Reduced Motion
High Contrast
Practice Without Timer
Sound
Reduced Simultaneous Targets
```

Assist settings should:

```text
apply locally where safe
not restart the round unless technically necessary
not reduce XP
not appear publicly
not use shame-based language
not use “Easy Mode” labels
```

Avoid labels such as:

```text
Easy Mode
Weak Mode
Bad at Mouse
Poor Control
Slow Learner
Remedial Mode
Disabled Mode
```

---

## 16. Save Behavior to Preserve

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

## 17. Visual Guardrails to Preserve

Do not promote references that show:

```text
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
bug-smashing
traps
spikes
danger signs
scary maze
scary bug faces
harsh red failure UI
Game Over
You Lost
Failed
Wrong
keyboard panel
race finish line
countdown pressure
public competition
```

---

## 18. Sound Guardrails to Preserve

Future audio references should avoid:

```text
coin sounds
gem sounds
cash register sounds
casino sounds
jackpot sounds
loot chest sounds
shop unlock sounds
leaderboard fanfare
race finish horn
public applause pressure
crowd roar
harsh buzzer
failure sting
alarm/siren
combat sounds
weapon sounds
bug-squash sounds
scary insect sounds
trap sounds
maze-horror ambience
shame-based audio
```

Preferred audio direction:

```text
soft garden chimes
gentle leaf taps
friendly bug movement cues
calm hover tones
guide-light sparkles
supportive trail-completion feedback
```

---

## 19. Current Active Bug Trail Maze Package

Current active implementation-support package:

```text
/assets/skills/bug-trail-maze/background.png
/assets/skills/bug-trail-maze/sprite-sheet.png
/assets/skills/bug-trail-maze/ui-state-sheet.png
/assets/skills/bug-trail-maze/interaction-state-diagram.png
/assets/skills/bug-trail-maze/asset-manifest.md
/assets/skills/bug-trail-maze/animation-notes.md
/assets/skills/bug-trail-maze/sound-notes.md
/assets/skills/bug-trail-maze/reference/README.md
```

---

## 20. Final Note

This folder exists so Bug Trail Maze can keep evolving without confusing active implementation assets with drafts.

Keep reference files organized, clearly named, and aligned to the established Bug Trail Maze gameplay rules, shared-system boundaries, accessibility expectations, save behavior, pointer-feedback model, and guardrails.

```

With that, the **Bug Trail Maze implementation-support asset package** is complete.
```
