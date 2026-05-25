````markdown
# Code Keys Workshop Reference Folder

**Game:** Code Keys Workshop  
**Module:** Sage Quest Kids – Skills  
**Folder:** `/assets/skills/code-keys-workshop/reference/`  
**Purpose:** Store supporting reference material, earlier drafts, alternate designs, screenshots, and future visual experiments for Code Keys Workshop.

---

## 1. Purpose

This folder is for **reference material only**.

Files placed here may support future iteration, Figma refinement, Codex planning, visual comparison, or implementation discussion.

Reference files in this folder should not automatically be treated as active implementation assets.

The active Code Keys Workshop assets live one level above this folder:

```text
/assets/skills/code-keys-workshop/background.png
/assets/skills/code-keys-workshop/sprite-sheet.png
/assets/skills/code-keys-workshop/ui-state-sheet.png
/assets/skills/code-keys-workshop/interaction-state-diagram.png
/assets/skills/code-keys-workshop/asset-manifest.md
/assets/skills/code-keys-workshop/animation-notes.md
/assets/skills/code-keys-workshop/sound-notes.md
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
specific command tile references
symbol/key target token references
sequence connector references
machine activation references
sequence complete references
retry feedback references
hint card references
keyboard-coach integration references
assist-settings references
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

command-tile-reference.png
active-command-tile-reference.png
symbol-token-reference.png
key-target-token-reference.png
sequence-connector-reference.png
logic-flow-reference.png
machine-port-reference.png
machine-activation-reference.png
sequence-complete-reference.png
correct-command-feedback-reference.png
retry-feedback-reference.png
hint-card-reference.png

keyboard-coach-integration-reference.png
assist-settings-reference.png
round-summary-reference.png
save-status-reference.png
reduced-motion-reference.png
high-contrast-reference.png
larger-command-tiles-reference.png
simplified-commands-reference.png
extra-hints-reference.png
```

---

## 4. Naming Rules

Use clear, lowercase, hyphenated filenames.

Preferred:

```text
command-tile-reference.png
symbol-token-reference.png
sequence-connector-reference.png
machine-activation-reference.png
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
/assets/skills/code-keys-workshop/ui-state-sheet.png
```

Reference:

```text
/assets/skills/code-keys-workshop/reference/ui-state-sheet-draft.png
/assets/skills/code-keys-workshop/reference/ui-state-sheet-alt-01.png
```

Codex should prioritize active assets over reference assets.

---

## 6. Promotion Rule

If a reference asset becomes the chosen active asset, copy or rename it into the parent folder.

Example:

From:

```text
/assets/skills/code-keys-workshop/reference/ui-state-sheet-alt-01.png
```

Promote to:

```text
/assets/skills/code-keys-workshop/ui-state-sheet.png
```

Then update:

```text
/assets/skills/code-keys-workshop/asset-manifest.md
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

Reference assets should continue supporting the established Code Keys Workshop direction:

```text
friendly magical maker-lab environment
beginner coding and keyboarding practice
command tiles rendered dynamically
symbol/key target tokens rendered dynamically
typed input buffer
sequence progress
machine activation as learning progress
sequence completion as skill growth
one active command target for MVP
one integrated bottom Keyboard Coach
supportive retry states
private hint support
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
full baked-in keyboard panel inside the workbench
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
scary robots
hacker/surveillance imagery
harsh red failure UI
system-error style failure screen
XP deduction for mistakes
shame-based feedback
raw backend errors shown to students
readable code baked into the background
```

---

## 10. Code Keys Workshop Visual Direction Reminder

Code Keys Workshop should feel like:

```text
a friendly magical coding workbench where each correct key press lights a command tile, powers a safe machine, and helps students build confidence with keyboard-to-code thinking.
```

It should not feel like:

```text
a hacker terminal, combat robot game, loot reward loop, casino system, surveillance dashboard, failure screen, or pressure-heavy typing test.
```

Use the reference folder to explore visuals, but keep the active game direction calm, readable, supportive, and child-safe.

---

## 11. Suggested Reference Notes Format

When adding a major reference file, consider adding a brief note in this README or a nearby `.md` note.

Example:

```markdown
## ui-state-sheet-alt-01.png

- Created for: alternate UI layout comparison
- Useful parts: cleaner command tile spacing and stronger machine activation card
- Do not use: duplicate right-side keyboard concept
- Status: reference only
```

Another example:

```markdown
## sprite-sheet-alt-02.png

- Created for: alternate symbol token style
- Useful parts: stronger high-contrast token borders and clearer retry shimmer
- Do not use: hacker mask icon, warning triangle, or red system-error motif
- Status: reference only
```

This helps Codex and future reviewers understand what should or should not be carried forward.

---

## 12. Active Gameplay Rules to Preserve

Code Keys Workshop owns:

```text
command tiles
active challenge
typed input buffer
symbol/key target tokens
sequence progress
machine activation
correct / retry / hint / sequence-complete states
game-specific stats
```

Shared systems own:

```text
Shared Game Shell:
top bar, pause, assist access, shell placement, summary placement

Keyboard Coach:
bottom keyboard overlay, active key highlight, home-row guidance, finger/path guidance

Accessibility / Assist Controls:
slower mode, larger command tiles, larger letters, reduced motion, high contrast, reduced simultaneous targets, simplified commands, extra hints, sound, Keyboard Coach settings

XP / Round Summary System:
round summary, XP earned, accuracy, best streak, level progress, actions, save status

Supabase Progress Layer:
progress loading, round-result saving, sync-later fail-soft behavior
```

Reference files should respect these boundaries.

---

## 13. Current Active Code Keys Workshop Package

Current active implementation-support package:

```text
/assets/skills/code-keys-workshop/background.png
/assets/skills/code-keys-workshop/sprite-sheet.png
/assets/skills/code-keys-workshop/ui-state-sheet.png
/assets/skills/code-keys-workshop/interaction-state-diagram.png
/assets/skills/code-keys-workshop/asset-manifest.md
/assets/skills/code-keys-workshop/animation-notes.md
/assets/skills/code-keys-workshop/sound-notes.md
/assets/skills/code-keys-workshop/reference/README.md
```

---

## 14. Final Note

This folder exists so Code Keys Workshop can keep evolving without confusing active implementation assets with drafts.

Keep reference files organized, clearly named, and aligned to the established Code Keys Workshop gameplay rules, shared-system boundaries, accessibility expectations, save behavior, and guardrails.

