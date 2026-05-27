````markdown
# Precision Painter Studio Reference Folder

**Game:** Precision Painter Studio  
**Module:** Sage Quest Kids – Skills  
**Folder:** `/assets/skills/precision-painter-studio/reference/`  
**Purpose:** Store supporting reference material, earlier drafts, alternate designs, screenshots, and future visual experiments for Precision Painter Studio.

---

## 1. Purpose

This folder is for **reference material only**.

Files placed here may support future iteration, Figma refinement, Codex planning, visual comparison, or implementation discussion.

Reference files in this folder should not automatically be treated as active implementation assets.

The active Precision Painter Studio assets live one level above this folder:

```text
/assets/skills/precision-painter-studio/background.png
/assets/skills/precision-painter-studio/sprite-sheet.png
/assets/skills/precision-painter-studio/ui-state-sheet.png
/assets/skills/precision-painter-studio/interaction-state-diagram.png
/assets/skills/precision-painter-studio/asset-manifest.md
/assets/skills/precision-painter-studio/animation-notes.md
/assets/skills/precision-painter-studio/sound-notes.md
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
brush state references
trace path references
shape fill references
precision target references
color token references
boundary success references
boundary retry references
guide path references
snap assist references
assist settings references
round summary references
save status references
reduced motion references
high contrast references
larger target references
wider path references
slower guide references
touch-friendly control references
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

brush-state-reference.png
default-brush-reference.png
active-brush-reference.png
hover-brush-reference.png
dragging-brush-reference.png
precision-brush-reference.png
wide-brush-reference.png
retry-brush-reference.png
reduced-motion-brush-reference.png

trace-path-reference.png
default-trace-path-reference.png
active-trace-path-reference.png
completed-trace-path-reference.png
retry-trace-path-reference.png
wide-path-reference.png
narrow-path-reference.png
dotted-guide-path-reference.png
curved-trace-reference.png
s-curve-trace-reference.png

shape-fill-reference.png
blank-fill-zone-reference.png
active-fill-zone-reference.png
completed-fill-zone-reference.png
partial-fill-reference.png
retry-fill-zone-reference.png
high-contrast-fill-zone-reference.png

precision-target-reference.png
paint-here-target-reference.png
target-success-reference.png
target-retry-reference.png
large-target-reference.png
small-target-reference.png
focus-target-reference.png

color-token-reference.png
selected-color-reference.png
color-match-reference.png
color-mismatch-reference.png
paint-dab-reference.png
palette-chip-reference.png

inside-boundary-reference.png
outside-boundary-reference.png
boundary-success-reference.png
boundary-retry-reference.png
guide-path-reference.png
snap-assist-reference.png

assist-settings-reference.png
larger-targets-reference.png
wider-paths-reference.png
slower-guide-reference.png
show-guide-path-reference.png
snap-assist-setting-reference.png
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
brush-state-reference.png
trace-path-reference.png
shape-fill-reference.png
precision-target-reference.png
boundary-retry-reference.png
guide-path-reference.png
snap-assist-reference.png
larger-targets-reference.png
round-summary-reference.png
```

Avoid:

```text
final-final.png
new-version.png
test.png
image1.png
copy-of-copy.png
paintthing.png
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
/assets/skills/precision-painter-studio/ui-state-sheet.png
```

Reference:

```text
/assets/skills/precision-painter-studio/reference/ui-state-sheet-draft.png
/assets/skills/precision-painter-studio/reference/ui-state-sheet-alt-01.png
```

Codex should prioritize active assets over reference assets.

---

## 6. Promotion Rule

If a reference asset becomes the chosen active asset, copy or rename it into the parent folder.

Example:

From:

```text
/assets/skills/precision-painter-studio/reference/ui-state-sheet-alt-01.png
```

Promote to:

```text
/assets/skills/precision-painter-studio/ui-state-sheet.png
```

Then update:

```text
/assets/skills/precision-painter-studio/asset-manifest.md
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

Reference assets should continue supporting the established Precision Painter Studio direction:

```text
bright polished art-studio aesthetic
warm cream and soft white canvas surfaces
clean modern K–5 creative workspace
dynamic canvas/play area
brush cursor states
trace path overlays
shape fill zones
precision targets
color tokens
inside-boundary success feedback
outside-boundary gentle retry feedback
guide path support
snap assist support
stroke progress feedback
fill progress feedback
target completion feedback
accuracy tracking
boundary exit tracking
stroke streak tracking
shared game shell
shared assist controls
shared XP / Round Summary System
Supabase fail-soft save behavior
reduced motion support
high contrast support
larger targets support
wider paths support
slower guide support
show guide path support
snap assist support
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
fixed toolbar
fixed color picker
fixed baked-in canvas task
professional adult software interface
overly childish finger-paint look
messy paint explosion
military crosshairs
weapon targeting
combat UI
weapons
enemies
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
harsh red failure UI
Game Over failure screen
XP deduction for boundary exits
shame-based feedback
dark/scary mood
raw backend errors shown to students
```

---

## 10. Precision Painter Studio Visual Direction Reminder

Precision Painter Studio should feel like:

```text
a bright modern creative art-studio practice space where students calmly guide a brush, follow paths, fill shapes, target colors, and build fine motor control.
```

It should not feel like:

```text
a toddler finger-paint toy, adult design software suite, messy splatter app, combat target game, casino reward system, public competition, or shame-based precision test.
```

Use the reference folder to explore visuals, but keep the active game direction bright, readable, supportive, skill-building, and child-safe.

---

## 11. Suggested Reference Notes Format

When adding a major reference file, consider adding a brief note in this README or a nearby `.md` note.

Example:

```markdown
## ui-state-sheet-alt-01.png

- Created for: alternate UI layout comparison
- Useful parts: clearer trace progress panel and stronger boundary recovery state
- Do not use: fixed toolbar, fixed color picker, adult software side panels, red failure states, or duplicate top bar
- Status: reference only
```

Another example:

```markdown
## sprite-sheet-alt-02.png

- Created for: alternate brush cursor and trace-path styling
- Useful parts: clearer high-contrast path borders and friendlier paint-here targets
- Do not use: military crosshair target, messy paint explosion, readable labels, chat icon, coin icon, or weapon-like targeting effects
- Status: reference only
```

This helps Codex and future reviewers understand what should or should not be carried forward.

---

## 12. Active Gameplay Rules to Preserve

Precision Painter Studio owns:

```text
dynamic canvas/play area
brush cursor states
trace paths
shape fill zones
color target tokens
precision targets
stroke accuracy
fill accuracy
target accuracy
inside-boundary success feedback
outside-boundary recovery feedback
guide path behavior
game-specific stats
```

Shared systems own:

```text
Shared Game Shell:
top bar, pause, assist access, shell placement, summary placement

Accessibility / Assist Controls:
larger targets, wider paths, slower guide, show guide path, snap assist, reduced motion, high contrast, sound, practice without timer, visual support, touch-friendly controls

XP / Round Summary System:
round summary, XP earned, accuracy, strokes completed, shapes filled, targets completed, best stroke streak, level progress, actions, save status

Supabase Progress Layer:
progress loading, round-result saving, sync-later fail-soft behavior
```

Reference files should respect these boundaries.

---

## 13. Keyboard / Mouse-Control Rule

Precision Painter Studio is a **mouse-control and pointer-precision game**.

Preserve this rule:

```text
No Keyboard Coach.
No keyboard panel.
No typing overlay.
No duplicate keyboard guidance.
```

The game should focus on:

```text
fine motor control
click accuracy
drag control
tracing
shape filling
color targeting
controlled brush movement
staying inside boundaries
hand-eye coordination
visual focus
calm persistence
```

---

## 14. Art-Studio Interface Rule

Precision Painter Studio uses a **dynamic game canvas**, not a professional adult software interface.

Preserve this rule:

```text
No fixed toolbar.
No fixed color picker.
No fixed baked-in canvas task.
No adult design software interface.
No complex layer panels.
No professional editing suite controls.
```

Acceptable visual direction:

```text
dynamic canvas/play task
rounded brush cursor
soft trace path
friendly fill zone
paint-here target
color token
paint dab
guide path
success ring
soft retry shimmer
simple instruction panel
shared shell controls
```

Avoid:

```text
Photoshop-like toolbar
Illustrator-like anchor tools
complex layer stack
professional color picker
fixed software menu bar
adult creative-suite UI
```

---

## 15. Target Styling Rule

Precision Painter Studio targets should feel like **friendly paint-here markers**, not weapon or military targeting.

Preserve this rule:

```text
No military crosshairs.
No weapon targets.
No combat reticles.
No hit markers.
No lock-on visuals.
No shooting-game target styling.
```

Acceptable target direction:

```text
paint dot
color ring
soft halo
tap sparkle
rounded target marker
friendly guide circle
gentle focus ring
```

---

## 16. Paint Styling Rule

Precision Painter Studio should feel clean, controlled, and polished.

Preserve this rule:

```text
No messy paint explosion.
No giant splatter blast.
No chaotic paint flood.
No gross splat or squish styling.
No toddler finger-paint look.
```

Acceptable paint direction:

```text
clean brush stroke
controlled paint dab
soft fill glow
smooth color fill
gentle paint sparkle
organized palette chip
polished art-studio accents
```

---

## 17. Feedback Language Rules to Preserve

Use supportive language:

```text
Ready to paint with control?
Follow the guide path and fill the shapes carefully.
Trace the glowing path.
Nice steady brush.
Great control!
You stayed inside the guide.
Almost — guide the brush back to the path.
Keep going.
Try the glowing guide.
Shape complete!
Clean fill!
Next shape loading...
Round Complete!
Great work — you painted with control and focus!
Progress saved.
Progress will sync when available.
```

Avoid harsh, shame-based, or system-error language:

```text
Wrong
Failed
Bad control
Bad at painting
Messy
You lost
Game Over
System error
Critical error
Save failed
Progress lost
Database error
```

Important:

```text
Outside-boundary behavior is recoverable and fail-soft.
Boundary exits should not deduct XP.
Hints are private support tools.
Trace/fill/target completion is skill growth, not currency or competition.
```

---

## 18. Assist Settings to Preserve

Precision Painter Studio should support or safely stub:

```text
Larger Targets
Wider Paths
Slower Guide
Show Guide Path
Snap Assist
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
apply next task or next round when mid-task changes are unsafe
not restart the round unless technically necessary
not shame the student
not appear publicly
not use “Easy Mode” labels
```

Avoid labels such as:

```text
Easy Mode
Weak Mode
Bad at Painting
Bad Control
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
fixed toolbar
fixed color picker
fixed baked-in canvas task
professional adult software interface
overly childish finger-paint look
messy paint explosion
military crosshairs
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
military target sounds
scary sounds
shame-based audio
messy paint explosion sounds
adult software alert sounds
```

Preferred audio direction:

```text
soft brush taps
gentle paper swishes
clean paint dabs
warm guide bells
calm success tones
supportive art-studio feedback
```

---

## 22. Current Active Precision Painter Studio Package

Current active implementation-support package:

```text
/assets/skills/precision-painter-studio/background.png
/assets/skills/precision-painter-studio/sprite-sheet.png
/assets/skills/precision-painter-studio/ui-state-sheet.png
/assets/skills/precision-painter-studio/interaction-state-diagram.png
/assets/skills/precision-painter-studio/asset-manifest.md
/assets/skills/precision-painter-studio/animation-notes.md
/assets/skills/precision-painter-studio/sound-notes.md
/assets/skills/precision-painter-studio/reference/README.md
```

---

## 23. Final Note

This folder exists so Precision Painter Studio can keep evolving without confusing active implementation assets with drafts.

Keep reference files organized, clearly named, and aligned to the established Precision Painter Studio gameplay rules, shared-system boundaries, accessibility expectations, save behavior, pointer-control model, feedback language, visual direction, sound direction, and guardrails.

