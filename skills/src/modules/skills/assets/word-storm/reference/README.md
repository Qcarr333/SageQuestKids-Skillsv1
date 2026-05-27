````markdown
# Word Storm Reference Folder

**Game:** Word Storm  
**Module:** Sage Quest Kids – Skills  
**Folder:** `/assets/skills/word-storm/reference/`  
**Purpose:** Store supporting reference material, earlier drafts, alternate designs, screenshots, and future visual experiments for Word Storm.

---

## 1. Purpose

This folder is for **reference material only**.

Files placed here may support future iteration, Figma refinement, Codex planning, visual comparison, or implementation discussion.

Reference files in this folder should not automatically be treated as active implementation assets.

The active Word Storm assets live one level above this folder:

```text
/assets/skills/word-storm/background.png
/assets/skills/word-storm/sprite-sheet.png
/assets/skills/word-storm/ui-state-sheet.png
/assets/skills/word-storm/interaction-state-diagram.png
/assets/skills/word-storm/asset-manifest.md
/assets/skills/word-storm/animation-notes.md
/assets/skills/word-storm/sound-notes.md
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
specific mechanic references
feedback-state references
keyboard-coach integration references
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

falling-word-container-reference.png
active-word-highlight-reference.png
typed-progress-reference.png
correct-feedback-reference.png
retry-feedback-reference.png
missed-word-reference.png
word-complete-reference.png

keyboard-coach-integration-reference.png
assist-settings-reference.png
round-summary-reference.png
save-status-reference.png
reduced-motion-reference.png
high-contrast-reference.png
```

---

## 4. Naming Rules

Use clear, lowercase, hyphenated filenames.

Preferred:

```text
word-complete-reference.png
retry-feedback-reference.png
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
```

---

## 5. Active vs Reference Asset Rule

The parent folder contains active assets.

The `/reference/` folder contains supporting material.

Active:

```text
/assets/skills/word-storm/ui-state-sheet.png
```

Reference:

```text
/assets/skills/word-storm/reference/ui-state-sheet-draft.png
/assets/skills/word-storm/reference/ui-state-sheet-alt-01.png
```

Codex should prioritize active assets over reference assets.

---

## 6. Promotion Rule

If a reference asset becomes the chosen active asset, copy or rename it into the parent folder.

Example:

From:

```text
/assets/skills/word-storm/reference/ui-state-sheet-alt-01.png
```

Promote to:

```text
/assets/skills/word-storm/ui-state-sheet.png
```

Then update:

```text
/assets/skills/word-storm/asset-manifest.md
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

Reference assets should continue supporting the established Word Storm direction:

```text
magical word-weather sky
falling-word typing
friendly wind/cloud theme
readable word containers
one active target word for MVP
one integrated bottom Keyboard Coach
supportive retry states
non-scary missed-word states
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
coins
gems
cash
wallet
store/shop
public leaderboard
ranking
chat
combat UI
scary storm failure screen
angry clouds
tornado disaster
harsh red failure UI
XP deduction for mistakes
shame-based feedback
raw backend errors shown to students
```

---

## 10. Word Storm Visual Direction Reminder

Word Storm should feel like:

```text
a friendly magical literacy storm where words drift through the sky and students build confidence by typing them clearly and calmly.
```

It should not feel like:

```text
a dangerous storm, combat challenge, casino reward loop, failure screen, or pressure-heavy typing test.
```

Use the reference folder to explore visuals, but keep the active game direction calm, readable, supportive, and child-safe.

---

## 11. Suggested Reference Notes Format

When adding a major reference file, consider adding a brief note in this README or a nearby `.md` note.

Example:

```markdown
## ui-state-sheet-alt-01.png

- Created for: alternate UI layout comparison
- Useful parts: improved active word highlight and cleaner summary area
- Do not use: duplicate right-side keyboard concept
- Status: reference only
```

This helps Codex and future reviewers understand what should or should not be carried forward.

---

## 12. Current Active Word Storm Package

Current active implementation-support package:

```text
/assets/skills/word-storm/background.png
/assets/skills/word-storm/sprite-sheet.png
/assets/skills/word-storm/ui-state-sheet.png
/assets/skills/word-storm/interaction-state-diagram.png
/assets/skills/word-storm/asset-manifest.md
/assets/skills/word-storm/animation-notes.md
/assets/skills/word-storm/sound-notes.md
/assets/skills/word-storm/reference/README.md
```

---

## 13. Final Note

This folder exists so Word Storm can keep evolving without confusing active implementation assets with drafts.

Keep reference files organized, clearly named, and aligned to the established Word Storm gameplay rules, shared-system boundaries, accessibility expectations, and guardrails.

```

