````markdown
# Droplets Reference Assets

**Game:** Droplets  
**Module:** Sage Quest Kids – Skills  
**Folder:** `/assets/skills/droplets/reference/`  
**Purpose:** Store supporting visual references, earlier drafts, alternate designs, exported Figma concepts, and comparison assets for the Droplets game.

---

## 1. Purpose of This Folder

This folder is for **reference material only**.

Assets in this folder may help with:

- visual comparison
- future design iteration
- Codex planning
- Figma alignment
- style exploration
- preserving earlier drafts
- documenting visual decisions

Assets in this folder should **not** automatically be treated as final production assets.

Final or active game assets should live directly in:

```text
/assets/skills/droplets/
````

Example:

```text
/assets/skills/droplets/background.png
/assets/skills/droplets/sprite-sheet.png
/assets/skills/droplets/ui-state-sheet.png
/assets/skills/droplets/interaction-state-diagram.png
```

---

## 2. How Codex Should Use This Folder

Codex may use this folder for visual context only.

Codex should treat reference assets as:

* inspiration
* supporting examples
* alternative explorations
* draft history
* style notes

Codex should **not** assume that every file in this folder should be implemented directly.

When there is a conflict, priority should be:

```text
1. Existing codebase
2. Written markdown spec
3. Asset manifest
4. Active assets in /assets/skills/droplets/
5. Reference assets in /assets/skills/droplets/reference/
```

---

## 3. Recommended Contents

This folder may include:

```text
background-4x3-concept.png
background-16x9-reference.png
sprite-sheet-draft.png
ui-state-sheet-draft.png
ui-state-sheet-v2-keyboardcoach-integrated.png
interaction-state-diagram-draft.png
figma-one-pager-export.png
visual-markdown-spec-export.png
style-exploration.png
```

---

## 4. Suggested Naming Convention

Use clear names that explain the file’s purpose.

Recommended patterns:

```text
[type]-[version]-[description].png
[type]-[aspect-ratio]-[description].png
[type]-draft-[number].png
[type]-final-reference.png
```

Examples:

```text
background-4x3-concept.png
background-16x9-final-reference.png
sprite-sheet-draft-01.png
sprite-sheet-square-final-reference.png
ui-state-sheet-draft-01.png
ui-state-sheet-v2-integrated-keyboard.png
interaction-diagram-16x9-reference.png
figma-one-pager-droplets-export.png
```

Avoid vague names like:

```text
image1.png
new.png
finalfinal.png
test.png
copy.png
```

---

## 5. Recommended Reference Files for Current Droplets Work

Based on the Droplets planning work, this folder should contain or may later contain:

### Background Drafts

```text
background-4x3-concept.png
background-16x9-final-reference.png
```

Use these to compare early concept background direction against the active `background.png`.

### Sprite Sheet Drafts

```text
sprite-sheet-draft-01.png
sprite-sheet-square-final-reference.png
```

Use these to compare asset state design, including droplets, tiles, helper characters, effects, and icons.

### UI State Sheet Drafts

```text
ui-state-sheet-draft-01.png
ui-state-sheet-v2-integrated-keyboard.png
```

Important note:

The preferred UI state sheet is the version with **one integrated bottom Keyboard Coach overlay**.

Avoid using older references that show:

```text
a separate right-side Keyboard Coach keyboard
duplicate keyboards
```

### Interaction Diagram

```text
interaction-state-diagram-16x9-reference.png
```

Use this to understand the state machine and branch logic.

### Figma Exports

```text
figma-one-pager-droplets-export.png
visual-markdown-spec-droplets-export.png
```

Use these for product/design alignment.

---

## 6. Current Active Asset Summary

Active assets should live outside this reference folder:

```text
/assets/skills/droplets/background.png
/assets/skills/droplets/sprite-sheet.png
/assets/skills/droplets/ui-state-sheet.png
/assets/skills/droplets/interaction-state-diagram.png
/assets/skills/droplets/asset-manifest.md
/assets/skills/droplets/animation-notes.md
/assets/skills/droplets/sound-notes.md
```

The `/reference/` folder stores older or supporting materials only.

---

## 7. Visual Decision Notes

### Background

Preferred direction:

* 16:9 gameplay background
* calm magical rain garden
* deep navy / sky blue / teal palette
* open central play area
* subtle rain and glowing puddles
* no scary storm imagery

### Sprite Sheet

Preferred direction:

* square 1:1 concept/reference sheet
* transparent background if possible
* droplet states
* letter tile states
* feedback effects
* helper characters
* gameplay icons

### UI State Sheet

Preferred direction:

* 16:9 planning board
* 3x3 grid
* one keyboard only
* bottom integrated Keyboard Coach overlay
* no separate side keyboard coach
* no duplicate keyboards

### Interaction Diagram

Preferred direction:

* 16:9
* readable state machine
* main flow + correct/incorrect/missed branches
* word completion
* save success/fail-soft
* support states

---

## 8. Keyboard Coach Reference Rule

This is a major design decision.

Droplets should use:

```text
one integrated bottom Keyboard Coach overlay
```

Droplets should not use:

```text
a separate right-side keyboard panel
two simultaneous keyboards
duplicate Keyboard Coach components
```

The bottom keyboard should support:

* active key highlight
* home-row reference
* finger/path guidance
* Full mode
* Compact mode
* Minimal mode
* Hidden mode

---

## 9. Guardrails for Reference Assets

Even in reference material, avoid using or promoting:

* coins
* gems
* cash icons
* cash register sounds
* casino-style rewards
* public leaderboard concepts
* chat/messaging UI
* harsh failure screens
* scary storm imagery
* combat UI
* “Game Over” screens
* shame-based feedback

Reference assets should continue supporting the same child-safe, educational product philosophy.

---

## 10. Promotion Rule

If a reference asset becomes the chosen active asset, copy or rename it into the parent folder.

Example:

From:

```text
/assets/skills/droplets/reference/ui-state-sheet-v2-integrated-keyboard.png
```

Promote to:

```text
/assets/skills/droplets/ui-state-sheet.png
```

Then update:

```text
/assets/skills/droplets/asset-manifest.md
```

to reflect the active asset.

---

## 11. Notes for Future Iteration

Future designers or Codex sessions may add:

* alternate helper character concepts
* different background moods
* reduced-motion UI examples
* high-contrast UI examples
* compact Keyboard Coach examples
* mobile/tablet responsive mockups
* teacher-assigned vocabulary examples
* pronunciation/TTS UI examples

These should first go into `/reference/` until approved as active design direction.

---

## 12. Final Direction

The `/reference/` folder exists to preserve design exploration without confusing production implementation.

Use it to support thoughtful iteration.

Do not let it override the active Droplets spec, manifest, or final selected assets.

````

At this point, the Droplets asset/document package is complete:

```text
/assets/skills/droplets/background.png
/assets/skills/droplets/sprite-sheet.png
/assets/skills/droplets/ui-state-sheet.png
/assets/skills/droplets/interaction-state-diagram.png
/assets/skills/droplets/asset-manifest.md
/assets/skills/droplets/animation-notes.md
/assets/skills/droplets/sound-notes.md
/assets/skills/droplets/reference/README.md
````
