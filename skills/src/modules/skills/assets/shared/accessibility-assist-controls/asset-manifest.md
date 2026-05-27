````markdown
# Accessibility / Assist Controls Asset Manifest

**System:** Accessibility / Assist Controls  
**Module:** Sage Quest Kids – Skills  
**Asset Folder:** `/assets/skills/shared/accessibility-assist-controls/`  
**Purpose:** Define the shared visual/reference assets used to guide Codex planning, accessibility settings, assist controls, visual support, motion and pace support, Keyboard Coach settings, preference save behavior, game consumption patterns, grade defaults, and accessibility guardrails across all Skills Module games.

---

## 1. Asset Strategy

Accessibility / Assist Controls is a **shared support system**, not a standalone game.

The assets in this folder are intended to support:

- shared assist panel design
- reduced motion behavior
- high contrast behavior
- larger text behavior
- larger target behavior
- larger letter behavior
- slower mode behavior
- reduced simultaneous target behavior
- Keyboard Coach settings access
- preference save/sync behavior
- grade-based assist defaults
- accessibility QA
- Codex implementation/refinement
- future Figma and visual design iteration

These assets should be used as:

- visual direction
- UI state reference
- interaction/state reference
- implementation planning support
- accessibility behavior reference
- shared settings behavior reference
- guardrail reference

They should **not** be interpreted as requiring exact pixel-perfect recreation unless explicitly stated.

Codex should prioritize:

1. existing codebase structure
2. existing Shared Game Shell behavior
3. existing Keyboard Coach behavior
4. existing Supabase Progress Layer / settings behavior
5. written Accessibility / Assist Controls spec
6. refinement prompt
7. asset manifest
8. UI state sheet
9. interaction-state diagram
10. animation notes
11. related documentation
12. reference assets

---

## 2. Folder Structure

Expected Accessibility / Assist Controls shared asset folder:

```text
/assets/skills/shared/accessibility-assist-controls/
  ui-state-sheet.png
  interaction-state-diagram.png
  asset-manifest.md
  animation-notes.md
  /reference/
````

Recommended optional future files:

```text
/assets/skills/shared/accessibility-assist-controls/assist-panel-reference.png
/assets/skills/shared/accessibility-assist-controls/visual-support-reference.png
/assets/skills/shared/accessibility-assist-controls/motion-pace-reference.png
/assets/skills/shared/accessibility-assist-controls/keyboard-support-reference.png
/assets/skills/shared/accessibility-assist-controls/target-support-reference.png
/assets/skills/shared/accessibility-assist-controls/grade-defaults-reference.png
/assets/skills/shared/accessibility-assist-controls/accessibility-qa-reference.png
```

---

## 3. Asset Inventory

| Asset                            | Status      | Purpose                                                                                                                                                                               |
| -------------------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ui-state-sheet.png`             | Required    | Visual reference for assist panel layout, visual support, motion/pace, Keyboard Coach settings, target support, save behavior, grade defaults, game integration, and accessibility QA |
| `interaction-state-diagram.png`  | Required    | Shared-system lifecycle and state flow for settings load, local update, propagation, persistence, accessibility behavior, and cleanup                                                 |
| `asset-manifest.md`              | Required    | Explains asset purpose, usage, folder rules, and constraints                                                                                                                          |
| `animation-notes.md`             | Recommended | Defines assist panel motion, toggle transitions, save-status feedback, reduced-motion behavior, and high-contrast animation rules                                                     |
| `/reference/README.md`           | Recommended | Explains how to store drafts, alternate designs, screenshots, and supporting references                                                                                               |
| `assist-panel-reference.png`     | Optional    | Future focused visual reference for the reusable Assist Settings panel                                                                                                                |
| `visual-support-reference.png`   | Optional    | Future focused visual reference for high contrast, larger text, larger letters, and focus states                                                                                      |
| `motion-pace-reference.png`      | Optional    | Future focused visual reference for reduced motion, slower mode, and reduced simultaneous targets                                                                                     |
| `keyboard-support-reference.png` | Optional    | Future visual reference for Keyboard Coach settings inside Assist Controls                                                                                                            |
| `target-support-reference.png`   | Optional    | Future visual reference for larger targets/letters and fewer targets                                                                                                                  |
| `grade-defaults-reference.png`   | Optional    | Future visual reference for K–2 and 3rd–5th assist defaults                                                                                                                           |
| `accessibility-qa-reference.png` | Optional    | Future visual reference for accessibility QA and guardrails                                                                                                                           |

---

## 4. Related Documentation

The following files should stay in `/docs/skills-games/` and should not be moved into `/assets`.

```text
/docs/skills-games/shared-systems/accessibility-assist-controls-spec.md
/docs/skills-games/shared-systems/refinement-prompt/accessibility-assist-controls-refinement-prompt.md
/docs/skills-games/shared-systems/shared-game-shell-spec.md
/docs/skills-games/shared-systems/keyboard-coach-spec.md
/docs/skills-games/shared-systems/supabase-progress-layer-spec.md
/docs/skills-games/shared-systems/xp-round-summary-system-spec.md
/docs/skills-games/initial-build-prompts/Shared-Polish-Accessibility-Progression-and-QA-Pass.md
```

If visual documentation or Figma exports are later created for Accessibility / Assist Controls, store them in documentation folders, not this asset folder, unless they are specifically being used as implementation reference assets.

Recommended future documentation paths:

```text
/docs/skills-games/shared-systems/visual-one-pagers/accessibility-assist-controls-one-pager.md
/docs/skills-games/shared-systems/visual-one-pagers/accessibility-assist-controls-visual-one-pager.png
/docs/skills-games/shared-systems/markdown-spec/accessibility-assist-controls-visual-markdown-spec.png
```

The `/assets/skills/shared/accessibility-assist-controls/` folder should contain implementation-support assets, not general product documentation.

---

## 5. `ui-state-sheet.png`

### File Path

```text
/assets/skills/shared/accessibility-assist-controls/ui-state-sheet.png
```

### Purpose

Visual reference showing Accessibility / Assist Controls UI states and reusable assist patterns.

This asset helps Codex understand:

* Shared Assist Panel State
* Visual Support State
* Motion & Pace State
* Keyboard Support State
* Target Support State
* Sound & Preference Save State
* K–2 Assist Defaults State
* 3rd–5th Assist Defaults State
* Game Integration Examples State
* Accessibility QA / Guardrails State

### Important Design Rule

Accessibility / Assist Controls should be **one shared assist settings system** used across Skills games.

Do not render or create:

```text
separate assist panels per game
separate Keyboard Coach settings per game
duplicate Keyboard Coach logic
Easy Mode labels
Weak Mode labels
medicalized labels
public assist labels
XP penalties for assist usage
```

Shared Game Shell opens the panel.

Accessibility / Assist Controls owns the settings.

Games consume the settings.

Keyboard Coach renders keyboard guidance.

Supabase Progress Layer / settings helpers persist preferences where supported.

### Key Visual Concepts

The UI state sheet should establish:

* one shared Assist Settings panel
* positive “Extra Guidance” framing
* visual support controls
* motion and pace controls
* Keyboard Coach settings without duplicate keyboards
* target support controls
* sound and preference save states
* K–2 stronger guidance defaults
* 3rd–5th compact/optional support defaults
* game consumption examples
* accessibility QA and guardrails

### Expected Panels

```text
shared_assist_panel_state
visual_support_state
motion_pace_state
keyboard_support_state
target_support_state
sound_preference_save_state
k2_assist_defaults_state
grade_3_5_assist_defaults_state
game_integration_examples_state
accessibility_qa_guardrails_state
```

### Codex Usage

Codex should use this asset to understand:

* how the shared Assist Settings panel should look
* how settings should be grouped
* how settings should be labeled positively
* how settings should save or sync later
* how Keyboard Coach settings are exposed without duplicating Keyboard Coach logic
* how K–2 and 3rd–5th defaults differ
* how games consume assist settings without duplicating panels
* how accessibility QA and guardrails should be preserved

---

## 6. `interaction-state-diagram.png`

### File Path

```text
/assets/skills/shared/accessibility-assist-controls/interaction-state-diagram.png
```

### Purpose

Visual state-machine and shared-system flow reference for Accessibility / Assist Controls.

This asset explains:

* app/game entry settings load flow
* assist panel open/close flow
* setting change/local update flow
* game consumption flow
* Keyboard Coach integration flow
* preference save/sync flow
* reduced motion propagation flow
* high contrast/larger UI propagation flow
* grade defaults/reset flow
* guardrails/cleanup flow

### Key Flows

#### App / Game Entry Settings Load Flow

```text
Enter Skills Module / Game Route
→ Shared Game Shell initializes
→ Initialize AccessibilityAssistProvider
→ Identify user_id / student_id if available
→ Read grade level / game context
→ Load saved assist preferences if available
→ Apply grade-based defaults
→ Merge saved preferences over defaults
→ Provide settings to app tree
```

Important:

```text
Saved preferences override grade defaults.
Missing preferences are normal, not an error.
```

#### Assist Panel Open / Close Flow

```text
User selects Assist
→ Shared Game Shell opens Assist Settings panel
→ Focus moves to panel if supported
→ Show grouped settings
→ User changes settings or closes panel
→ Close / Done
→ Return focus to previous control
```

Access points:

```text
Top bar Assist button
Pause modal Assist Settings
Settings area if available
```

Important:

```text
The shell opens the panel.
Assist Controls own settings.
```

#### Setting Change / Local Update Flow

```text
User changes setting
→ updateSetting(key, value)
→ Update local assist state immediately
→ Update UI toggle state
→ Notify active game
→ Notify shared systems
→ Attempt preference save if supported
```

Important:

```text
Local setting updates should not wait for Supabase.
```

#### Game Consumption Flow

```text
Game calls useAccessibilityAssist()
→ Reads current settings
→ Applies relevant values
→ Ignores non-relevant values
```

Examples:

```text
Droplets → slowerMode, largerLetters, reducedSimultaneousTargets, reducedMotion
Memory Match → largerTargets, reducedMotion
Gravity Workshop → largerTargets, highContrast
Shakerz → reducedMotion, reducedSimultaneousTargets
```

Important:

```text
Games consume shared settings but do not duplicate the assist panel.
```

#### Keyboard Coach Integration Flow

```text
Keyboard setting changes
→ keyboardCoachEnabled?
→ keyboardCoachMode selected
→ showHomeRow / showFingerGuidance / showPathHint
→ Keyboard Coach Provider receives updated settings
→ Keyboard Coach overlay updates display mode
```

Important:

```text
Do not duplicate Keyboard Coach logic.
Do not create per-game Keyboard Coach systems.
Do not show duplicate keyboards.
```

#### Preference Save / Sync Flow

```text
Setting changed
→ Local state already updated
→ Attempt save preference
→ Save success?
```

If yes:

```text
status = saved
→ Show “Preference saved.”
```

If no:

```text
status = sync_later / error_soft
→ Keep local setting active
→ Show “Preference will sync when available.”
→ Quiet retry if supported
```

Important:

```text
Preference save failure never interrupts gameplay.
Do not show raw database errors.
```

#### Reduced Motion Propagation Flow

```text
Reduced Motion changed
→ Update local setting
→ Shared Game Shell reduces modal/panel motion
→ Keyboard Coach disables path animation/pulsing
→ XP Summary disables count-up/particles
→ Supabase status UI uses static indicators
→ Games reduce particles/screen shake/movement effects
```

Important:

```text
Reduced motion is a global comfort setting.
```

#### High Contrast / Larger UI Propagation Flow

```text
High Contrast / Larger Text / Larger Targets / Larger Letters changed
→ Update local setting
→ Apply CSS variables or props
→ Increase contrast / borders / focus rings
→ Increase labels / targets / letters where relevant
→ Preserve layout usability
```

Important:

```text
Visual assist settings improve readability and target usability without changing learning content.
```

#### Grade Defaults / Reset Flow

```text
Grade selected or changed
→ Read grade defaults
→ Saved preferences exist?
```

If yes:

```text
Use saved preferences
→ Do not override student choices
```

If no:

```text
Apply grade defaults
→ K–2 stronger guidance
→ 3rd–5th compact/optional guidance
```

Reset:

```text
User selects Reset Assist Settings
→ Restore grade-appropriate defaults
→ Save preference if supported
```

Important:

```text
Grade defaults guide first use.
Saved preferences remain in control.
```

#### Guardrails / Cleanup Flow

```text
Game exits / route changes
→ Preserve saved preferences
→ Keep provider state if app-level
→ Clear temporary panel state
→ Close assist panel
→ Preserve active settings for next game
```

Guardrails:

```text
No Easy Mode label
No Weak Mode label
No XP penalty
No public assist label
No medical labels
No coins/gems/cash
No leaderboard/chat
No raw backend errors
No duplicate assist panels
```

### Codex Usage

Codex should use this diagram to understand that Accessibility / Assist Controls is:

* shared
* reusable
* settings-driven
* accessed through Shared Game Shell
* consumed by games through a shared hook/provider
* connected to Keyboard Coach without duplicating Keyboard Coach logic
* preference-save aware
* fail-soft on save failure
* grade-default aware
* accessibility-propagation aware
* private and non-shaming
* not a separate assist system per game

---

## 7. `animation-notes.md`

### File Path

```text
/assets/skills/shared/accessibility-assist-controls/animation-notes.md
```

### Purpose

Defines Accessibility / Assist Controls motion and transition rules.

This file should explain:

* assist panel open/close animation
* setting toggle transitions
* preference save status animation
* sync-later/fail-soft preference behavior
* reduced-motion panel behavior
* high-contrast transition behavior
* Keyboard Coach mode transitions
* target/letter setting transitions
* grade-default/reset transitions
* accessibility requirements

### Expected Animation Concepts

Accessibility / Assist Controls animation should be:

* calm
* short
* readable
* optional
* low-distraction
* accessibility-aware
* consistent across games
* supportive

Allowed:

```text
assist panel fade/slide
toggle state transition
preference saved chip fade
sync-later chip fade
Keyboard Coach mode chip transition
focus ring transition
static reduced-motion variant
```

Avoid:

```text
screen shake
rapid flashing
dramatic bounce
medical warning effects
red alert banners
punitive failure animation
coin/gem/cash effects
casino reward effects
```

### Reduced Motion

Reduced motion should:

* disable or simplify panel slide
* remove pulsing toggles
* remove animated path previews
* use static preview states
* use short fades or instant changes
* keep setting state clear

---

## 8. `/reference/`

### Folder Path

```text
/assets/skills/shared/accessibility-assist-controls/reference/
```

### Purpose

Stores supporting visual references, earlier drafts, alternate designs, screenshots, and future assist-layout experiments.

This folder is for **reference material only**.

Assets in this folder should not automatically be treated as active implementation assets.

### Suggested Contents

```text
ui-state-sheet-draft.png
interaction-state-diagram-draft.png
assist-panel-reference.png
visual-support-reference.png
motion-pace-reference.png
keyboard-support-reference.png
target-support-reference.png
sound-preference-save-reference.png
k2-assist-defaults-reference.png
grade-3-5-assist-defaults-reference.png
game-integration-examples-reference.png
accessibility-qa-reference.png
```

### Important

Reference assets should support future iteration without overriding:

```text
/assets/skills/shared/accessibility-assist-controls/ui-state-sheet.png
/assets/skills/shared/accessibility-assist-controls/interaction-state-diagram.png
/docs/skills-games/shared-systems/accessibility-assist-controls-spec.md
/docs/skills-games/shared-systems/refinement-prompt/accessibility-assist-controls-refinement-prompt.md
```

---

## 9. Active Asset Summary

Current active Accessibility / Assist Controls asset package:

```text
/assets/skills/shared/accessibility-assist-controls/ui-state-sheet.png
/assets/skills/shared/accessibility-assist-controls/interaction-state-diagram.png
/assets/skills/shared/accessibility-assist-controls/asset-manifest.md
```

Recommended next shared asset files:

```text
/assets/skills/shared/accessibility-assist-controls/animation-notes.md
/assets/skills/shared/accessibility-assist-controls/reference/README.md
```

No `background.png` is needed because Accessibility / Assist Controls is not a game environment.

No `sprite-sheet.png` is required for MVP because Accessibility / Assist Controls can be implemented with UI components, icons, toggles, status chips, context/provider state, CSS variables, and shared layout definitions.

Optional future visual reference assets may be created if needed.

---

## 10. Asset Usage Rules for Codex

When using these assets, Codex should:

* preserve existing project architecture
* avoid duplicate per-game assist panels
* use Accessibility / Assist Controls as one shared system
* render assist access through Shared Game Shell
* expose settings through shared provider/hook
* allow games to consume only applicable settings
* integrate Keyboard Coach settings without duplicating Keyboard Coach
* preserve saved preferences over grade defaults
* update settings locally immediately
* persist preferences if helpers exist
* fail softly if preference save fails
* avoid raw backend errors in student UI
* use supportive, non-shaming labels
* respect reduced motion and high contrast
* preserve layout usability
* avoid XP penalties or public labels for assist use

Codex should not:

* rebuild the app
* create new auth/profile/progress systems
* create separate assist systems per game
* create duplicate Keyboard Coach systems
* create duplicate assist panels
* call settings Easy Mode, Weak Mode, or remedial mode
* create XP penalties for assist use
* label assist usage publicly
* create medical/diagnostic labels
* add coins/gems/cash
* add wallet/store/currency UI
* add public leaderboards
* add chat/messaging
* add scary backend errors
* show raw database errors to students

---

## 11. Visual Consistency Rules

Accessibility / Assist Controls UI states should visually use:

* deep navy/slate framing
* white/slate panels
* sky blue active states
* teal toggles
* lime saved/success states
* soft purple assist states
* warm orange sync-later/fail-soft states
* rounded panels
* readable labels
* large touch-friendly controls
* subtle shadows
* calm modern edtech styling

Avoid:

* red alert banners
* scary error screens
* medicalized UI
* warning-heavy UI
* shame labels
* coin/gem/cash visuals
* wallet/store/shop visuals
* leaderboard/ranking visuals
* chat/social visuals
* cluttered assist UI
* tiny controls
* hard-to-read labels

---

## 12. Shared System Ownership Rules

The game owns:

```text
game-specific difficulty behavior
game-specific target sizes
game-specific speed values
game-specific interaction rules
game-specific visual adjustments inside the game area
game-specific consumption of settings
```

The Accessibility / Assist Controls system owns:

```text
shared assist settings
shared assist panel layout
setting labels
setting descriptions
setting state shape
setting update behavior
positive assist language
reduced motion preference
high contrast preference
sound preference
larger target preference
larger letter preference
slower mode preference
Keyboard Coach preference access
assist setting propagation to games
```

The Shared Game Shell owns:

```text
assist panel placement
assist button
modal/panel wrapper
pause/assist access behavior
focus handling
```

The Keyboard Coach system owns:

```text
keyboard guidance rendering
keyboard overlay modes
home-row guidance
finger guidance
path hint behavior
keyboard-specific reduced motion behavior
```

The Supabase Progress Layer owns:

```text
preference persistence if supported
fail-soft preference save behavior
settings save status
```

Important:

```text
The shell opens the panel.
Assist Controls own settings.
Games consume settings.
Keyboard Coach renders keyboard guidance.
Progress Layer persists preferences if supported.
```

---

## 13. Assist Setting Rules

Core settings:

```ts
type KeyboardCoachMode = "full" | "compact" | "minimal" | "hidden";

type AssistSaveStatus = "idle" | "saving" | "saved" | "sync_later" | "error_soft";

type AccessibilityAssistSettings = {
  soundEnabled: boolean;
  reducedMotion: boolean;
  highContrast: boolean;
  largerText: boolean;
  largerTargets: boolean;
  largerLetters: boolean;
  slowerMode: boolean;
  reducedSimultaneousTargets: boolean;
  keyboardCoachEnabled: boolean;
  keyboardCoachMode: KeyboardCoachMode;
  showHomeRow: boolean;
  showFingerGuidance: boolean;
  showPathHint: boolean;
};
```

Not every game needs every setting.

Games should safely ignore settings that do not apply.

---

## 14. Setting Label Rules

Use supportive labels:

```text
Extra Guidance
Visual Support
Motion & Pace
Keyboard Support
Target Support
Sound
Reduced Motion
High Contrast
Larger Text
Larger Targets
Larger Letters
Slower Mode
Reduced Simultaneous Targets
Keyboard Coach
Show Home Row
Show Finger Guidance
Show Path Hint
Make letters bigger
Make targets easier to see
Slow things down
Show keyboard help
Show fewer targets
```

Avoid shame-based labels:

```text
Easy Mode
Weak Mode
Bad at Typing Help
Beginner Only
Low Skill
Slow Learner
Needs Help
Remedial Mode
Disabled Mode
```

---

## 15. Preference Save Rules

Supported save statuses:

```ts
type AssistSaveStatus = "idle" | "saving" | "saved" | "sync_later" | "error_soft";
```

Student-facing messages:

```text
Preference saved.
Preference will sync when available.
```

Avoid:

```text
Save failed!
Database error!
Settings lost!
```

If preference save fails:

```text
keep local setting active
continue gameplay
show sync-later message
quiet retry if supported
do not expose raw backend errors
do not block assist panel
```

---

## 16. Grade Default Rules

Grade defaults guide first use.

Saved preferences remain in control.

### K–2

Recommended default behavior:

```text
Keyboard Coach: Full when relevant
Larger Letters: On or easy to access
Larger Targets: On or easy to access
Show Fewer Targets: Available
Slower Mode: Available
Simple labels
Large buttons
```

### 3rd–5th

Recommended default behavior:

```text
Keyboard Coach: Compact / Optional when relevant
Larger Letters: Optional
Larger Targets: Optional
Slower Mode: Optional
Reduced Motion: Available
High Contrast: Available
More mature UI language
```

Rules:

```text
Saved preferences override grade defaults.
Changing grade should not wipe saved preferences.
Changing grade may reset only the current round if needed.
Older students should not be forced into babyish visuals.
```

---

## 17. Game Consumption Rules

Games should consume settings through shared provider/hook.

Example:

```ts
const { settings } = useAccessibilityAssist();
```

Games should:

```text
apply only relevant settings
ignore non-relevant settings
avoid duplicating the assist panel
avoid duplicating Keyboard Coach logic
avoid resetting saved preferences
avoid waiting for Supabase before applying local settings
```

Examples:

```text
Droplets → slowerMode, largerLetters, reducedSimultaneousTargets, reducedMotion
Word Storm → slowerMode, largerLetters, reducedSimultaneousTargets, reducedMotion
Typing Meteor Defense → slowerMode, reducedSimultaneousTargets, keyboardCoachEnabled
Memory Match → largerTargets, reducedMotion
Story Sort → largerTargets, click-to-place, reducedMotion
Target Tracker Adventure → largerTargets, slowerMode, reducedSimultaneousTargets
Gravity Workshop → largerTargets, highContrast
Shakerz → reducedMotion, reducedSimultaneousTargets
```

---

## 18. Reduced Motion Rules

Reduced Motion should impact:

```text
Shared Game Shell modal/panel motion
Keyboard Coach path animation/pulsing
XP / Round Summary count-up/particles
Supabase Progress Layer status indicators
game particles/screen shake/movement effects
assist panel transitions
```

Reduced Motion should:

```text
disable or simplify motion
use static indicators
use short fades or instant changes
avoid rapid flashing
avoid screen shake
avoid looping decorative motion
```

---

## 19. High Contrast / Larger UI Rules

High Contrast / Larger Text / Larger Targets / Larger Letters should:

```text
increase readability
increase borders/focus rings
increase text/label sizes where relevant
increase target sizes where relevant
increase letter sizes where relevant
preserve layout usability
avoid overlapping controls
avoid hiding gameplay controls
```

These settings should improve access without changing learning content.

---

## 20. Guardrails

Do not add:

* Easy Mode labels
* Weak Mode labels
* remedial labels
* medical/diagnostic labels
* XP penalties for assist usage
* public assist labels
* child-facing assist stigma
* duplicate assist panels
* duplicate Keyboard Coach logic
* coins
* gems
* cash
* wallet/store/shop
* leaderboards
* ranking
* chat/messaging
* social pressure
* scary alerts
* raw backend errors
* shame-based feedback

---

## 21. Promotion Rule

If a reference asset becomes the chosen active asset, copy or rename it into the parent folder.

Example:

From:

```text
/assets/skills/shared/accessibility-assist-controls/reference/ui-state-sheet-draft.png
```

Promote to:

```text
/assets/skills/shared/accessibility-assist-controls/ui-state-sheet.png
```

Then update this manifest to reflect the active asset.

---

## 22. Final Implementation Note

The Accessibility / Assist Controls asset package is designed to help Codex refine the existing Skills module with a reusable, supportive assist settings system.

The final system should:

* provide one shared assist settings pattern
* avoid duplicate per-game assist panels
* integrate with Shared Game Shell
* integrate with Keyboard Coach
* allow games to consume applicable settings
* update settings locally immediately
* persist preferences if helpers exist
* fail softly if preference save fails
* preserve saved preferences over grade defaults
* support reduced motion
* support high contrast
* support larger text, targets, and letters
* support slower mode
* support reduced simultaneous targets
* use supportive labels
* avoid XP penalties
* avoid public assist labels
* avoid medicalized labels
* avoid shame-based patterns
* avoid monetization, public social systems, leaderboards, chat, harsh punishment, and scary failure states

