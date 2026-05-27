````markdown
# Keyboard Expedition Reference Folder

**Game:** Keyboard Expedition  
**Module:** Sage Quest Kids – Skills  
**Folder:** `/assets/skills/keyboard-expedition/reference/`  
**Purpose:** Store supporting reference material, earlier drafts, alternate designs, screenshots, and future visual experiments for Keyboard Expedition.

---

## 1. Purpose

This folder is for **reference material only**.

Files placed here may support future iteration, Figma refinement, Codex planning, visual comparison, or implementation discussion.

Reference files in this folder should not automatically be treated as active implementation assets.

The active Keyboard Expedition assets live one level above this folder:

```text
/assets/skills/keyboard-expedition/background.png
/assets/skills/keyboard-expedition/sprite-sheet.png
/assets/skills/keyboard-expedition/ui-state-sheet.png
/assets/skills/keyboard-expedition/interaction-state-diagram.png
/assets/skills/keyboard-expedition/asset-manifest.md
/assets/skills/keyboard-expedition/animation-notes.md
/assets/skills/keyboard-expedition/sound-notes.md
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
specific route-marker references
key-target token references
home-row/base-camp references
checkpoint references
route-complete references
keyboard-coach integration references
assist-settings references
round-summary references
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

route-marker-reference.png
active-route-marker-reference.png
key-target-token-reference.png
home-row-base-camp-reference.png
resting-position-reference.png
finger-path-reference.png
path-connection-reference.png
checkpoint-reference.png
route-complete-reference.png
correct-key-feedback-reference.png
retry-feedback-reference.png

keyboard-coach-integration-reference.png
assist-settings-reference.png
round-summary-reference.png
save-status-reference.png
reduced-motion-reference.png
high-contrast-reference.png
larger-key-targets-reference.png
```

---

## 4. Naming Rules

Use clear, lowercase, hyphenated filenames.

Preferred:

```text
route-marker-reference.png
key-target-token-reference.png
keyboard-coach-integration-reference.png
checkpoint-reference.png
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
/assets/skills/keyboard-expedition/ui-state-sheet.png
```

Reference:

```text
/assets/skills/keyboard-expedition/reference/ui-state-sheet-draft.png
/assets/skills/keyboard-expedition/reference/ui-state-sheet-alt-01.png
```

Codex should prioritize active assets over reference assets.

---

## 6. Promotion Rule

If a reference asset becomes the chosen active asset, copy or rename it into the parent folder.

Example:

From:

```text
/assets/skills/keyboard-expedition/reference/ui-state-sheet-alt-01.png
```

Promote to:

```text
/assets/skills/keyboard-expedition/ui-state-sheet.png
```

Then update:

```text
/assets/skills/keyboard-expedition/asset-manifest.md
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

Reference assets should continue supporting the established Keyboard Expedition direction:

```text
magical keyboard-path adventure
friendly expedition map
home-row base camp concept
route markers as key-path steps
key target tokens rendered dynamically
one active route target for MVP
one integrated bottom Keyboard Coach
supportive retry states
checkpoint as learning progress, not loot
route completion as skill growth
shared assist controls
shared XP / Round Summary System
Supabase fail-soft save behavior
```

---

## 9. What Reference Assets Should Avoid

Do not promote or rely on reference assets that introduce:

```text
duplicate Keyboard Coach panels
duplicate top bars
duplicate assist panels
duplicate round summaries
full baked-in keyboard panel inside the map
coins
gems
cash
wallet
store/shop
treasure reward pile
public leaderboard
ranking
chat
combat UI
weapons
enemies
scary cave/failure screen
harsh red failure UI
XP deduction for mistakes
shame-based feedback
raw backend errors shown to students
```

---

## 10. Keyboard Expedition Visual Direction Reminder

Keyboard Expedition should feel like:

```text
a friendly magical keyboard trail where each correct key press lights the next step and helps students build confidence through home-row movement and key-path practice.
```

It should not feel like:

```text
a treasure hunt, combat challenge, casino reward loop, failure screen, or pressure-heavy typing test.
```

Use the reference folder to explore visuals, but keep the active game direction calm, readable, supportive, and child-safe.

---

## 11. Suggested Reference Notes Format

When adding a major reference file, consider adding a brief note in this README or a nearby `.md` note.

Example:

```markdown
## ui-state-sheet-alt-01.png

- Created for: alternate UI layout comparison
- Useful parts: cleaner route marker spacing and improved checkpoint card
- Do not use: duplicate right-side keyboard concept
- Status: reference only
```

Another example:

```markdown
## sprite-sheet-alt-02.png

- Created for: alternate key-target token style
- Useful parts: stronger high-contrast route marker borders
- Do not use: treasure chest icon or reward-pile motif
- Status: reference only
```

This helps Codex and future reviewers understand what should or should not be carried forward.

---

## 12. Active Gameplay Rules to Preserve

Keyboard Expedition owns:

```text
expedition path
route marker states
current key target token
route step progression
sequence progress
correct / retry / checkpoint / route-complete states
game-specific stats
```

Shared systems own:

```text
Shared Game Shell:
top bar, pause, assist access, shell placement, summary placement

Keyboard Coach:
bottom keyboard overlay, active key highlight, home-row guidance, finger/path guidance

Accessibility / Assist Controls:
slower mode, larger key targets, larger letters, reduced motion, high contrast, reduced simultaneous targets, sound, Keyboard Coach settings

XP / Round Summary System:
round summary, XP earned, accuracy, best streak, level progress, actions, save status

Supabase Progress Layer:
progress loading, round-result saving, sync-later fail-soft behavior
```

Reference files should respect these boundaries.

---

## 13. Current Active Keyboard Expedition Package

Current active implementation-support package:

```text
/assets/skills/keyboard-expedition/background.png
/assets/skills/keyboard-expedition/sprite-sheet.png
/assets/skills/keyboard-expedition/ui-state-sheet.png
/assets/skills/keyboard-expedition/interaction-state-diagram.png
/assets/skills/keyboard-expedition/asset-manifest.md
/assets/skills/keyboard-expedition/animation-notes.md
/assets/skills/keyboard-expedition/sound-notes.md
/assets/skills/keyboard-expedition/reference/README.md
```

---

## 14. Final Note

This folder exists so Keyboard Expedition can keep evolving without confusing active implementation assets with drafts.

Keep reference files organized, clearly named, and aligned to the established Keyboard Expedition gameplay rules, shared-system boundaries, accessibility expectations, save behavior, and guardrails.

```

With that, the **Keyboard Expedition implementation-support asset package** is complete.
```
