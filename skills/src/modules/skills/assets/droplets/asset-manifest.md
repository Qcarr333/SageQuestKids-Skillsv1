````markdown
# Droplets Asset Manifest

**Game:** Droplets  
**Module:** Sage Quest Kids – Skills  
**Asset Folder:** `/assets/skills/droplets/`  
**Purpose:** Define the visual assets used to guide Codex planning, game refinement, UI alignment, and future asset implementation for the Droplets game.

---

## 1. Asset Strategy

The assets in this folder are intended to support Codex and future design/development work.

They should be used as:

- visual direction
- implementation reference
- mood and style guidance
- UI layout reference
- animation state reference
- accessibility planning support

They should **not** be interpreted as requiring exact pixel-perfect recreation unless explicitly stated.

Codex should prioritize:

1. existing codebase structure
2. written markdown spec
3. visual one-pager
4. asset manifest
5. background visual
6. sprite sheet
7. UI state sheet
8. interaction state diagram
9. animation and sound notes

---

## 2. Folder Structure

Expected Droplets asset folder:

```text
/assets/skills/droplets/
  background.png
  sprite-sheet.png
  ui-state-sheet.png
  interaction-state-diagram.png
  asset-manifest.md
  animation-notes.md
  sound-notes.md
  /reference/
````

---

## 3. Asset Inventory

| Asset                           | Status               | Purpose                                                                               |
| ------------------------------- | -------------------- | ------------------------------------------------------------------------------------- |
| `background.png`                | Required             | Primary gameplay background visual reference                                          |
| `sprite-sheet.png`              | Required             | Concept/reference sheet for droplets, tiles, effects, helpers, and icons              |
| `ui-state-sheet.png`            | Required             | UI state reference showing key gameplay, feedback, pause, assist, and summary screens |
| `interaction-state-diagram.png` | Required             | Gameplay state-machine diagram for Codex planning                                     |
| `asset-manifest.md`             | Required             | Explains asset purpose, usage, and constraints                                        |
| `animation-notes.md`            | Required             | Defines motion behavior and reduced-motion rules                                      |
| `sound-notes.md`                | Required             | Defines sound rules, allowed audio, and sound guardrails                              |
| `/reference/`                   | Optional/Recommended | Stores supporting visual references or prior drafts                                   |

---

## 4. `background.png`

### File Path

```text
/assets/skills/droplets/background.png
```

### Purpose

Primary gameplay background reference for Droplets.

This asset establishes:

* environment
* color palette
* lighting
* visual mood
* background spacing
* readable play area
* calm educational tone

### Visual Description

A calm magical rain garden at dusk/night with:

* deep navy and blue-teal sky
* gentle clouds
* light vertical rain
* glowing puddles
* soft flowers and plants
* subtle warm lantern/light accents
* open central gameplay space
* calm magical atmosphere

### Intended Use

Codex may use this asset as:

* the default visual reference for the Droplets gameplay background
* a static background if implementation supports direct image use
* a design guide for recreating the background with CSS, canvas, SVG, or layered components
* a mood/palette reference for the Droplets route

### Implementation Notes

The central area should remain visually open enough for:

* falling droplets
* word formation tiles
* instruction panel
* integrated bottom Keyboard Coach overlay
* top navigation/game HUD

If used as an actual background image, apply overlays carefully so UI remains readable.

Recommended overlay treatment:

```text
dark translucent panels
soft blur where needed
high contrast text
subtle navy gradient behind UI controls
```

### Do Not Infer

Do not infer that the background requires:

* complex weather simulation
* animated water physics
* parallax layers for MVP
* dynamic lighting
* exact recreation of every plant or lantern
* heavy GPU animation

### Avoid

Do not add:

* scary storms
* lightning overload
* horror mood
* enemies
* coins
* gems
* cash icons
* combat objects
* excessive clutter
* bright flashing effects

---

## 5. `sprite-sheet.png`

### File Path

```text
/assets/skills/droplets/sprite-sheet.png
```

### Purpose

Concept/reference sprite sheet for key Droplets visual states.

This asset is primarily a **visual planning reference**, not necessarily a final production atlas.

It helps Codex understand:

* droplet states
* letter tile states
* feedback effects
* helper character options
* gameplay icons
* visual styling consistency

### Important Production Note

This file may be used as a concept sheet.

If assets are implemented directly, later production may split this sheet into:

```text
/assets/skills/droplets/sprites/droplet-states-sheet.png
/assets/skills/droplets/sprites/tile-states-sheet.png
/assets/skills/droplets/sprites/effects-sheet.png
/assets/skills/droplets/sprites/helper-character-sheet.png
/assets/skills/droplets/sprites/ui-icons-sheet.png
```

or individual PNG/SVG assets.

### Sprite Groups

#### Row 1 — Droplet States

Expected states:

```text
droplet_idle
droplet_active
droplet_target
droplet_correct
droplet_stabilized
droplet_missed
```

Usage:

* `droplet_idle`: neutral droplet state
* `droplet_active`: currently falling droplet
* `droplet_target`: droplet containing active letter
* `droplet_correct`: success state with lime glow
* `droplet_stabilized`: droplet/letter locked after correct input
* `droplet_missed`: gentle splash/soft landing state

Important:

The missed state should feel gentle, not punitive.

#### Row 2 — Letter / Word Tile States

Expected states:

```text
letter_tile_empty
letter_tile_active
letter_tile_filled
letter_tile_correct
letter_tile_word_complete
```

Usage:

* empty slots for word progress
* active tile highlighting
* filled letters after correct input
* lime glow for correct/completed letters
* connected tile group for complete word

#### Row 3 — Feedback Effects

Expected effects:

```text
soft_sparkle
success_glow
gentle_splash
rain_ripple
word_complete_burst
soft_error_cue
```

Usage:

* soft positive feedback
* gentle water feedback
* word completion celebration
* subtle retry cue

The soft error cue should not be red, harsh, or shame-like.

#### Row 4 — Helper Character States

Expected optional helper states:

```text
friendly_cloud_idle
friendly_cloud_encouraging
friendly_cloud_celebrating
droplet_mascot_idle
droplet_mascot_celebrating
```

Usage:

Optional visual helper for younger students.

Recommended:

* visible or more prominent for K–2
* minimized or hidden by default for 3rd–5th if the layout feels too young
* never distracting from gameplay

#### Row 5 — Gameplay Mini Icons

Expected icons:

```text
keyboard_coach_icon
sound_on_icon
sound_off_icon
pause_icon
xp_star_icon
accuracy_target_icon
streak_icon
assist_mode_icon
```

Usage:

These may inspire icon styling for the game UI.

Important:

Do not use the star icon as currency. It should represent XP/mastery/progress only.

### Avoid

The sprite sheet should not introduce:

* coins
* gems
* money symbols
* store/shop icons
* casino visuals
* harsh red failure symbols
* angry faces
* enemies
* combat UI

---

## 6. `ui-state-sheet.png`

### File Path

```text
/assets/skills/droplets/ui-state-sheet.png
```

### Purpose

Visual reference showing the main Droplets UI states.

This helps Codex understand:

* screen layout
* top bar placement
* instruction panel placement
* word formation placement
* bottom integrated Keyboard Coach layout
* feedback states
* pause modal
* assist settings
* round summary
* save status behavior

### Included States

The UI state sheet should show:

```text
start_ready_state
active_gameplay_state
correct_letter_state
incorrect_letter_state
missed_droplet_state
word_complete_state
pause_state
assist_settings_state
round_summary_save_state
```

### Important Keyboard Coach Rule

Droplets should use **one integrated bottom Keyboard Coach overlay**.

Do not render:

```text
a separate right-side keyboard
a duplicate keyboard coach panel
two simultaneous keyboard displays
```

The bottom keyboard is the Keyboard Coach.

It should show:

* active target key
* home-row reference
* optional finger/path hint
* word sequence progress support
* Full / Compact / Minimal / Hidden modes

### UI State Notes

#### Start / Ready State

Should show:

* grade selector
* Start Round button
* Keyboard Coach toggle
* Reduced Motion toggle
* calm rain garden background

#### Active Gameplay State

Should show:

* top game bar
* falling active droplet
* instruction panel
* word formation tiles
* bottom integrated Keyboard Coach

#### Correct Letter State

Should show:

* lime glow
* positive feedback
* updated word progress
* next key highlighted on bottom keyboard

#### Incorrect Letter State

Should show:

* same active letter retained
* gentle retry message
* no XP loss
* no harsh error UI

#### Missed Droplet State

Should show:

* gentle splash
* retry prompt
* word progress remains visible
* no failure screen

#### Word Complete State

Should show:

* completed glowing word
* optional pronunciation icon
* XP awarded
* next-word loading indicator
* bottom keyboard dimmed or minimized

#### Pause State

Should show:

* dimmed background
* frozen gameplay
* Resume
* Restart Round
* Exit to Gaming
* Sound
* Assist Settings

#### Assist Settings State

Should show:

* Slower Droplets
* Larger Letters
* Keyboard Coach Always Visible
* Keyboard Coach Mode
* Reduced Motion
* High Contrast
* Sound
* Reduced Simultaneous Targets

#### Round Summary / Save State

Should show:

* XP earned
* words completed
* accuracy
* best streak
* level progress
* Play Again
* Return to Gaming
* Progress saved
* Progress will sync when available

---

## 7. `interaction-state-diagram.png`

### File Path

```text
/assets/skills/droplets/interaction-state-diagram.png
```

### Purpose

Visual state-machine reference for Codex planning and refinement.

This asset explains:

* entry flow
* round setup
* active gameplay loop
* correct key behavior
* incorrect key behavior
* missed droplet behavior
* word completion flow
* end round flow
* Supabase save behavior
* support states

### Key Flow

```text
Enter Droplets Route
→ Load User Profile
→ Load Saved Game Progress
→ Select or Confirm Grade
→ Load Assist Settings
→ Load Word Dataset
→ Start Round
→ Choose Grade-Based Word
→ Split Word Into Letters
→ Spawn First Droplet
→ Student Types Key
→ Validate Key
```

### Important Branches

#### Correct Key

```text
Correct Key
→ Stabilize Droplet
→ Add Letter to Word Progress
→ Award Small XP / Update Streak
→ Advance Letter Index
→ More Letters?
```

#### Incorrect Key

```text
Incorrect Key
→ Show Gentle Feedback
→ No XP Loss
→ Keep Same Active Letter
→ Allow Retry
```

#### Missed Droplet

```text
Droplet Reaches Ground
→ Gentle Splash
→ Record Missed Droplet
→ No XP Deduction
→ Retry Same Letter or Spawn Next Attempt
```

#### Word Complete

```text
Word Complete
→ Letters Magnetize Into Word
→ Optional Pronunciation Hook
→ Award Word XP
→ Update Accuracy
→ Update Mastered Words
```

#### Save

```text
Attempt Supabase Save
→ Save Success
→ Show Saved Progress
```

or

```text
Attempt Supabase Save
→ Save Failed
→ Continue Locally
→ Show “Progress will sync when available.”
```

### Support States

Support states include:

* Pause
* Assist Settings Changed
* Reduced Motion Enabled
* Sound Toggle Changed

---

## 8. `/reference/`

### Folder Path

```text
/assets/skills/droplets/reference/
```

### Purpose

The reference folder stores supporting visual material that may help future iteration but should not be treated as production assets.

Use this folder for:

* earlier drafts
* alternate backgrounds
* alternate sprite sheets
* design inspiration
* Figma exports
* screenshots
* previous UI state sheets
* visual comparisons

### Suggested Contents

```text
/assets/skills/droplets/reference/background-4x3-concept.png
/assets/skills/droplets/reference/background-16x9-final-reference.png
/assets/skills/droplets/reference/sprite-sheet-draft.png
/assets/skills/droplets/reference/ui-state-sheet-draft.png
/assets/skills/droplets/reference/figma-one-pager-export.png
```

### Important

Reference assets are not final production assets unless promoted into the main `/assets/skills/droplets/` folder.

Codex should treat reference assets as supporting context only.

---

## 9. Asset Usage Rules for Codex

When using these assets, Codex should:

* preserve the existing project architecture
* reuse shared components where available
* use visuals as design direction
* avoid creating duplicate systems
* keep UI readable
* respect accessibility settings
* preserve game guardrails
* keep the bottom keyboard as the integrated Keyboard Coach

Codex should not:

* rebuild the app from scratch
* create a new auth system
* create a separate profile system
* create a duplicate keyboard coach
* add monetization
* add coins/gems
* add cash/casino sounds
* add public leaderboards
* add chat/messaging
* add harsh punishment
* add violent framing

---

## 10. Visual Consistency Rules

Droplets should visually use:

* deep navy backgrounds
* sky blue and teal primary UI colors
* soft purple assist/retry cues
* lime success glow
* warm yellow/orange only as subtle highlight
* rounded UI panels
* soft shadows
* large readable text
* calm sparkle effects
* gentle water/rain motifs

Avoid:

* cluttered UI
* tiny unreadable text
* excessive particle effects
* rapid flashing
* scary storm visuals
* aggressive red failure states
* combat styling

---

## 11. Accessibility Notes

All visual assets should support future implementation of:

* reduced motion
* high contrast
* larger letters
* slower droplets
* reduced simultaneous targets
* sound toggle
* Keyboard Coach always visible
* Keyboard Coach Full / Compact / Minimal / Hidden modes

Assist features should be framed positively.

Use labels like:

```text
Extra Guidance
Slower Droplets
Larger Letters
Keyboard Coach
Reduced Motion
```

Avoid labels like:

```text
Easy Mode
Weak Mode
Beginner Only
```

---

## 12. Final Implementation Note

The Droplets asset package is designed to help Codex refine the existing game implementation with strong product direction.

The final game should:

* load at `/gaming/droplets`
* use `game_key: droplets`
* use the calm magical rain garden visual language
* show falling letter droplets
* allow ordered typing
* form completed words visually
* use one integrated bottom Keyboard Coach
* support XP and round summary
* attempt Supabase progress save
* fail safely if save is unavailable
* avoid all monetization, cash, coin, gem, leaderboard, chat, and harsh punishment patterns

````


````
## Related Documentation

```text
/docs/skills-games/markdown-spec/droplets-markdown-spec.md
/docs/skills-games/markdown-spec/droplets-visual-markdown-spec.png
/docs/skills-games/visual-one-pagers/droplets-one-pager.md
/docs/skills-games/visual-one-pagers/droplets-visual-one-pager.png
````