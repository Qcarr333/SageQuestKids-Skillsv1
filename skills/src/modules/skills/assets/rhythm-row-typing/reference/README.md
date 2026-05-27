````markdown
# Rhythm Row Typing Reference Folder

**Game:** Rhythm Row Typing  
**Module:** Sage Quest Kids – Skills  
**Folder:** `/assets/skills/rhythm-row-typing/reference/`  
**Purpose:** Store supporting reference material, earlier drafts, alternate designs, screenshots, and future visual experiments for Rhythm Row Typing.

---

## 1. Purpose

This folder is for **reference material only**.

Files placed here may support future iteration, Figma refinement, Codex planning, visual comparison, or implementation discussion.

Reference files in this folder should not automatically be treated as active implementation assets.

The active Rhythm Row Typing assets live one level above this folder:

```text
/assets/skills/rhythm-row-typing/background.png
/assets/skills/rhythm-row-typing/sprite-sheet.png
/assets/skills/rhythm-row-typing/ui-state-sheet.png
/assets/skills/rhythm-row-typing/interaction-state-diagram.png
/assets/skills/rhythm-row-typing/asset-manifest.md
/assets/skills/rhythm-row-typing/animation-notes.md
/assets/skills/rhythm-row-typing/sound-notes.md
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
specific beat target references
rhythm lane references
key prompt token references
timing ring references
perfect / good feedback references
early / late timing guidance references
missed beat / retry references
pattern complete references
Keyboard Coach integration references
assist settings references
round summary references
save status references
reduced motion references
high contrast references
larger beat target references
slower beat references
simplified pattern references
extra timing hint references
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

beat-target-reference.png
active-beat-target-reference.png
perfect-beat-reference.png
good-beat-reference.png
early-late-feedback-reference.png
missed-beat-retry-reference.png

rhythm-lane-reference.png
timing-ring-reference.png
key-prompt-token-reference.png
pattern-progress-reference.png
pattern-complete-reference.png
sequence-connector-reference.png

keyboard-coach-integration-reference.png
assist-settings-reference.png
round-summary-reference.png
save-status-reference.png

reduced-motion-reference.png
high-contrast-reference.png
larger-beat-targets-reference.png
larger-letters-reference.png
slower-beat-reference.png
simplified-patterns-reference.png
extra-timing-hints-reference.png
practice-without-timer-reference.png
```

---

## 4. Naming Rules

Use clear, lowercase, hyphenated filenames.

Preferred:

```text
beat-target-reference.png
rhythm-lane-reference.png
key-prompt-token-reference.png
timing-ring-reference.png
pattern-complete-reference.png
keyboard-coach-integration-reference.png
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
```

---

## 5. Active vs Reference Asset Rule

The parent folder contains active assets.

The `/reference/` folder contains supporting material.

Active:

```text
/assets/skills/rhythm-row-typing/ui-state-sheet.png
```

Reference:

```text
/assets/skills/rhythm-row-typing/reference/ui-state-sheet-draft.png
/assets/skills/rhythm-row-typing/reference/ui-state-sheet-alt-01.png
```

Codex should prioritize active assets over reference assets.

---

## 6. Promotion Rule

If a reference asset becomes the chosen active asset, copy or rename it into the parent folder.

Example:

From:

```text
/assets/skills/rhythm-row-typing/reference/ui-state-sheet-alt-01.png
```

Promote to:

```text
/assets/skills/rhythm-row-typing/ui-state-sheet.png
```

Then update:

```text
/assets/skills/rhythm-row-typing/asset-manifest.md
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

Reference assets should continue supporting the established Rhythm Row Typing direction:

```text
friendly magical rhythm studio
private practice feeling
rhythm typing and keyboarding practice
beat targets rendered dynamically
rhythm lanes rendered dynamically
key prompt tokens rendered dynamically
timing ring / target zone
pattern progress
Perfect / Good / Early / Late / Missed feedback
Early / Late as timing guidance, not punishment
supportive missed beat / retry state
one integrated bottom Keyboard Coach
shared assist controls
shared XP / Round Summary System
Supabase fail-soft save behavior
reduced motion support
high contrast support
larger beat targets
larger letters
slower beat
simplified patterns
extra timing hints
practice without timer
```

---

## 9. What Reference Assets Should Avoid

Do not promote or rely on reference assets that introduce:

```text
duplicate Keyboard Coach panels
duplicate top bars
duplicate assist panels
duplicate round summaries
full baked-in keyboard panel inside the rhythm studio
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
harsh red failure UI
Game Over failure screen
XP deduction for mistakes
shame-based feedback
raw backend errors shown to students
readable song lyrics
nightclub / club battle mood
casino reward styling
jackpot effects
```

---

## 10. Rhythm Row Typing Visual Direction Reminder

Rhythm Row Typing should feel like:

```text
a calm magical rhythm studio where each beat target, timing ring, and typed key helps students build keyboard rhythm, accuracy, and confidence.
```

It should not feel like:

```text
a nightclub, concert battle, public performance contest, arcade punishment loop, casino reward system, leaderboard challenge, or pressure-heavy typing test.
```

Use the reference folder to explore visuals, but keep the active game direction calm, readable, supportive, private-practice oriented, and child-safe.

---

## 11. Suggested Reference Notes Format

When adding a major reference file, consider adding a brief note in this README or a nearby `.md` note.

Example:

```markdown
## ui-state-sheet-alt-01.png

- Created for: alternate UI layout comparison
- Useful parts: clearer timing ring placement and stronger pattern progress area
- Do not use: duplicate right-side keyboard concept
- Status: reference only
```

Another example:

```markdown
## sprite-sheet-alt-02.png

- Created for: alternate beat target and rhythm lane styling
- Useful parts: stronger high-contrast target borders and cleaner missed-beat shimmer
- Do not use: trophy/ranking icon, jackpot-style starburst, or concert crowd motif
- Status: reference only
```

This helps Codex and future reviewers understand what should or should not be carried forward.

---

## 12. Active Gameplay Rules to Preserve

Rhythm Row Typing owns:

```text
rhythm lanes
beat targets
active key prompt token
timing windows
timing validation
pattern progress
Perfect / Good / Early / Late / Missed feedback
missed beat / retry behavior
pattern complete behavior
game-specific stats
```

Shared systems own:

```text
Shared Game Shell:
top bar, pause, assist access, shell placement, summary placement

Keyboard Coach:
bottom keyboard overlay, active key highlight, home-row guidance, finger/path guidance

Accessibility / Assist Controls:
slower beat, larger beat targets, larger letters, reduced motion, high contrast, reduced simultaneous targets, simplified patterns, extra timing hints, practice without timer, sound, Keyboard Coach settings

XP / Round Summary System:
round summary, XP earned, accuracy, timing accuracy, best streak, level progress, actions, save status

Supabase Progress Layer:
progress loading, round-result saving, sync-later fail-soft behavior
```

Reference files should respect these boundaries.

---

## 13. Timing Feedback Rules to Preserve

Use supportive timing language:

```text
Perfect!
Nice timing!
Great rhythm!
A little early — try the next beat.
A little late — keep listening.
Keep going — try the highlighted key.
Pattern complete!
Great job!
You found the rhythm.
```

Avoid:

```text
Wrong
Failed
Bad typing
Too slow
Bad rhythm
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
Early/Late is timing guidance, not punishment.
Missed Beat is a retry/support state, not failure.
Good timing should still feel successful.
Perfect timing is learning progress, not a jackpot.
```

---

## 14. Current Active Rhythm Row Typing Package

Current active implementation-support package:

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

---

## 15. Final Note

This folder exists so Rhythm Row Typing can keep evolving without confusing active implementation assets with drafts.

Keep reference files organized, clearly named, and aligned to the established Rhythm Row Typing gameplay rules, shared-system boundaries, accessibility expectations, save behavior, timing feedback model, and guardrails.

