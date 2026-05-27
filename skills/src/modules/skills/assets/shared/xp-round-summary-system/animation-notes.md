````markdown
# XP / Round Summary System Animation Notes

**System:** XP / Round Summary System  
**Module:** Sage Quest Kids – Skills  
**File:** `/assets/skills/shared/xp-round-summary-system/animation-notes.md`  
**Related Assets:**

```text
/assets/skills/shared/xp-round-summary-system/ui-state-sheet.png
/assets/skills/shared/xp-round-summary-system/interaction-state-diagram.png
/assets/skills/shared/xp-round-summary-system/asset-manifest.md
````

**Related Documentation:**

```text
/docs/skills-games/shared-systems/xp-round-summary-system-spec.md
/docs/skills-games/shared-systems/refinement-prompt/xp-round-summary-system-refinement-prompt.md
/docs/skills-games/shared-systems/shared-game-shell-spec.md
/docs/skills-games/shared-systems/supabase-progress-layer-spec.md
```

---

## 1. Purpose

This file defines animation and motion behavior for the shared XP / Round Summary System.

XP / Round Summary System is not a standalone game. It is the reusable round-completion and progress-feedback system used across Sage Quest Kids Skills games.

The animation goal is to help students understand:

* the round is complete
* XP was earned through practice
* level progress moved forward
* stats were updated
* progress is saving
* progress saved successfully
* progress will sync later if needed
* they can play again or return to the Gaming Hub

Animation should support confidence, clarity, and learning growth.

---

## 2. Animation Philosophy

XP / Round Summary System animation should feel:

* calm
* rewarding
* clear
* supportive
* age-appropriate
* accessible
* lightweight
* consistent across games
* non-punitive
* non-addictive

XP / Round Summary System animation should not feel:

* casino-like
* monetary
* competitive against other students
* overwhelming
* flashy
* urgent
* shaming
* punishing
* like a leaderboard reveal
* like a store or reward shop

The system should reinforce:

```text
XP is learning progress.
Round summaries are for reflection and encouragement.
Students should feel proud, not pressured.
```

---

## 3. Core Motion Rule

Animation should only clarify progress, completion, save status, or next actions.

Every animation should help answer one of these questions:

```text
Did I finish the round?
How much XP did I earn?
Did my skill progress move forward?
What stats improved?
Did progress save?
Will progress sync later?
What can I do next?
```

If an animation does not support one of these questions, it should be removed or kept very subtle.

---

## 4. System Ownership Rule

The XP / Round Summary System owns animation for shared summary UI.

The game owns animation inside gameplay.

The Supabase Progress Layer owns persistence behavior.

The Shared Game Shell owns placement/navigation context.

### Summary system owns

```text
summary card appearance
XP earned reveal
level progress display
stat card reveal
game-specific stat display
save-status chip transitions
action-button area
mastery highlight reveal
accessibility summary state
```

### Game owns

```text
gameplay ending animation
game-specific character reactions
game-specific object animations
game-specific round-completion triggers
```

### Supabase Progress Layer owns

```text
save result
save status
sync-later status
progress persistence
```

### Shared Game Shell owns

```text
summary placement
navigation buttons context
Return to Gaming route behavior
shell-level save/status container if present
```

Important:

```text
Game owns round logic.
Summary owns shared display.
Progress Layer owns persistence.
Shared Game Shell owns placement/navigation.
```

---

## 5. Motion Priority

Animation priority should be:

1. readability
2. student reassurance
3. save-status clarity
4. XP/level progress clarity
5. accessibility
6. cross-game consistency
7. visual polish

Do not prioritize decorative celebration over learning clarity or performance.

---

## 6. Recommended Timing Guidelines

### Summary Card Appearance

```text
250ms–450ms
```

Use for:

* round summary card fade in
* summary modal/card appearance
* transition from gameplay to summary

### XP Earned Reveal

```text
250ms–500ms
```

Use for:

* XP earned number appearing
* XP value gently counting up if allowed
* skill progress label appearing

### Level Progress Bar

```text
500ms–900ms
```

Use for:

* progress bar fill
* level progress update
* next-level indicator

### Stat Card Reveal

```text
250ms–600ms
```

Use for:

* accuracy card
* best streak card
* correct / attempts card
* duration or score card
* game-specific stats panel

### Save Status Transition

```text
200ms–400ms
```

Use for:

* saving progress
* progress saved
* progress will sync when available

### Action Buttons Appearance

```text
150ms–300ms
```

Use for:

* Play Again button
* Return to Gaming button
* optional Continue / Review Practice buttons

### Mastery Highlight Reveal

```text
300ms–600ms
```

Use for:

* new skill practiced
* mastery progress
* new word practiced
* skill growth callouts

Avoid long animations that delay the student from continuing.

---

## 7. Preferred Easing

Use soft easing.

Recommended:

```text
ease-out
ease-in-out
cubic-bezier(0.22, 1, 0.36, 1)
cubic-bezier(0.16, 1, 0.3, 1)
```

Avoid:

```text
hard bounce
elastic bounce
slot-machine easing
jarring snap
aggressive overshoot
rapid spring loops
```

Subtle scale is acceptable for summary cards, but it should not feel like a pop-up reward machine.

---

## 8. Core Visual States

XP / Round Summary System should support or safely stub these visual states:

```ts
type XPRoundSummaryVisualState =
  | "idle"
  | "summary_enter"
  | "xp_reveal"
  | "level_progress"
  | "stats_reveal"
  | "saving"
  | "saved"
  | "sync_later"
  | "mastery_highlight"
  | "actions_ready"
  | "k2_friendly"
  | "grade_3_5_detail"
  | "reduced_motion"
  | "high_contrast"
  | "exiting";
```

---

## 9. Summary Card Appearance

### Purpose

The summary card communicates that a round has ended and progress is being displayed.

### Default Behavior

When a round ends:

1. Game finishes or freezes active play.
2. Summary data is prepared.
3. Shared summary card appears.
4. XP and stats reveal.
5. Save status displays.
6. Actions become available.

### Visual Treatment

Use:

* soft fade in
* subtle upward slide
* rounded card
* clear “Round Complete” title
* calm background dim if displayed as modal
* no sudden flashing

### Suggested Text

```text
Round Complete
Great effort!
Skill Progress Updated
```

### Avoid

Do not use:

```text
Game Over
You Lost
Failed
Too Slow
Bad Score
```

Do not use:

* scary failure modal
* screen shake
* red flash
* loud full-screen effect

---

## 10. XP Earned Animation

### Purpose

XP earned animation shows the student that effort and completion created learning progress.

### Default Behavior

When XP appears:

1. Show “+XP” value.
2. Label it as Skill Progress or XP Earned.
3. Optionally count up briefly.
4. Avoid money-like visuals.

### Visual Treatment

Use:

* blue/teal XP text
* gentle fade or small scale
* progress icon such as star, sprout, book, or skill badge
* no coin icon
* no wallet icon

### Suggested Text

```text
+25 XP
XP Earned
Skill Progress
```

### Optional Count-Up

A short count-up is acceptable:

```text
0 → 25 XP
```

Only use if:

* it finishes quickly
* reduced motion is off
* it does not delay action buttons
* it does not feel like a slot machine

### Avoid

Do not use:

```text
+25 coins
cash earned
wallet balance
store credit
redeem reward
```

Do not use:

* coin showers
* gem bursts
* cash sounds
* jackpot animation
* slot-machine number roll

---

## 11. Level Progress Animation

### Purpose

Level progress animation shows personal growth over time.

### Default Behavior

When level progress appears:

1. Show current level.
2. Show current XP toward next level.
3. Fill progress bar.
4. Show “Next Level” if available.

### Visual Treatment

Use:

* teal progress bar
* calm fill motion
* clear labels
* level badge
* no ranking language

### Suggested Text

```text
Level Progress
Level 3
420 / 600 XP
Next Level
```

### Avoid

Do not use:

```text
Rank
Leaderboard
Top player
Beat other students
Public score
```

Level is personal progress, not competition.

---

## 12. Performance Stat Animation

### Purpose

Performance stat animation reveals useful information without shaming the student.

### Default Behavior

Common stats may include:

* accuracy
* correct / attempts
* best streak
* score
* duration

### Visual Treatment

Use:

* small stat cards
* gentle fade-in
* readable labels
* friendly icons
* neutral tone

### Suggested Labels

```text
Accuracy
Best Streak
Correct / Attempts
Time Practiced
Score
```

### Avoid

Do not use:

```text
Failure Rate
Wrong Count
Bad Accuracy
Mistakes Made
Too Many Errors
```

Stats should be framed as practice feedback.

---

## 13. Game-Specific Stats Animation

### Purpose

Game-specific stats show unique learning outcomes without requiring a custom summary screen for each game.

### Default Behavior

When game-specific stats are available:

1. Filter null / undefined values.
2. Filter internal/developer-only fields.
3. Convert labels to readable text.
4. Reveal the stats panel.
5. Hide panel if no safe stats exist.

### Visual Treatment

Use:

* grouped stat rows
* game-specific icons if available
* small cards
* minimal motion
* no raw JSON display

### Example Labels

```text
Words Completed
Missed Droplets
Matches Found
Turns Used
Objects Placed
Goal Reached
Targets Clicked
Scenario Completed
```

### Avoid

Do not display:

* raw JSON
* developer-only fields
* database IDs
* raw errors
* private personal data
* shame-based labels

---

## 14. Save Status Animation

### Purpose

Save status animation communicates whether progress is saving, saved, or will sync later.

### Save Statuses

```ts
type SaveStatus = "idle" | "saving" | "saved" | "sync_later" | "error_soft";
```

### Saving

Use:

```text
Saving progress...
```

Visual treatment:

* sky blue / teal
* small spinner or static dot
* calm chip
* no blocking overlay

### Saved

Use:

```text
Progress saved.
```

Visual treatment:

* lime / green
* soft checkmark
* short fade
* no large reward burst

### Sync Later / Error Soft

Use:

```text
Progress will sync when available.
```

Visual treatment:

* warm orange
* cloud-sync icon
* calm chip
* summary remains visible

### Avoid

Do not use:

```text
Save failed!
Error!
Progress lost!
Database error!
```

Do not show raw backend errors.

---

## 15. Sync-Later / Fail-Soft Animation

### Purpose

Sync-later animation should reassure the student that learning can continue.

### Default Behavior

When save status is `sync_later` or `error_soft`:

1. Keep round summary visible.
2. Keep XP and stats visible.
3. Keep Play Again available.
4. Keep Return to Gaming available.
5. Show warm sync-later status.
6. Quiet retry may happen if supported.

### Visual Treatment

Use:

* warm orange status chip
* soft cloud-sync icon
* calm text
* no blocking modal

### Suggested Text

```text
Progress will sync when available.
You can keep playing.
```

### Avoid

Do not:

* hide the summary
* erase XP/stats
* block Play Again
* block Return to Gaming
* show red alert banners
* use scary error copy

Save failure is fail-soft and never hides the summary.

---

## 16. Mastery Highlight Animation

### Purpose

Mastery highlights call attention to growth and skill practice.

### Default Behavior

Mastery highlights are optional and may be hidden for MVP.

If shown:

1. Display growth title.
2. Reveal one or more mastery items.
3. Keep copy supportive.
4. Avoid remediation/shame language.

### Visual Treatment

Use:

* soft purple accents
* small icon cards
* gentle fade-in
* no dramatic reward explosion

### Suggested Text

```text
New skill practiced: Home Row
Mastery progress: Letter sequencing
New word practiced: rain
Skill growth: Mouse tracking
```

### Avoid

Do not use:

```text
Weak skill
Bad at typing
Below average
Needs remediation
```

---

## 17. Action Button Animation

### Purpose

Action buttons help the student continue learning.

### Primary Actions

```text
Play Again
Return to Gaming
```

### Optional Future Actions

```text
Continue
Review Practice
Review Mistakes
Next Challenge
Practice Again
```

### Default Behavior

Action buttons should appear once the summary is usable.

They should remain available during sync-later state.

### Visual Treatment

Use:

* clear button focus
* soft hover/press transitions
* touch-friendly sizing
* no monetization language

### Avoid

Do not use:

```text
Buy Boost
Spend Coins
Unlock with Gems
Share Leaderboard
Challenge Classmate
```

Actions should support learning continuation, not social pressure or monetization.

---

## 18. K–2 Summary Animation

### Purpose

K–2 summary should feel warm, simple, and encouraging.

### Default Behavior

For younger students:

* emphasize completion
* use simpler words
* show fewer detailed stats
* use larger labels
* use gentle celebration

### Visual Treatment

Use:

* soft sparkles
* friendly icons
* larger buttons
* simple XP display
* simple skill progress bar

### Suggested Text

```text
Great job!
You finished the round.
You earned XP for practicing.
Ready to play again?
```

### Avoid

Do not overload with:

* dense stats
* too many numbers
* harsh accuracy comparisons
* competitive language

Decorative sparkles are acceptable only as celebration, not currency.

---

## 19. 3rd–5th Grade Summary Animation

### Purpose

3rd–5th grade summary can include more detail while staying supportive.

### Default Behavior

For older students:

* show accuracy
* show best streak
* show correct / attempts
* show game-specific stats
* use more mature copy

### Visual Treatment

Use:

* cleaner stat layout
* less childish decoration
* more compact info hierarchy
* skill-focused language

### Suggested Text

```text
Round Complete
Skill Progress Updated
Accuracy: 88%
Best Streak: 8
```

### Avoid

Do not make the UI feel babyish or overly competitive.

---

## 20. Reduced Motion Rules

Reduced motion is required.

When reduced motion is enabled:

### Disable or Reduce

* progress bar animated fill
* XP count-up
* card slide/scale
* particles/sparkles
* checkmark scaling
* button motion
* repeated pulses
* mastery item stagger

### Replace With

* static progress bar
* simple fade
* instant stat display
* static save-status chip
* clear text

### Examples

Default:

```text
summary card fades and slides in
```

Reduced motion:

```text
summary card appears with short fade only
```

Default:

```text
progress bar fills smoothly
```

Reduced motion:

```text
progress bar appears at final value
```

---

## 21. High Contrast Rules

High contrast mode should improve readability.

When high contrast is enabled:

* increase card borders
* increase text contrast
* reduce decorative glow
* use stronger status outlines
* make buttons more clearly separated
* keep icon labels readable
* avoid relying only on color

State should be readable through:

```text
text
icon
border
label
layout
```

Color alone is not enough.

---

## 22. Sound Relationship

XP / Round Summary animation should not depend on sound.

All states must be understandable visually.

If sound exists, it should be optional and routed through the shared sound system.

Allowed:

```text
soft success chime
quiet saved confirmation
gentle summary reveal sound
```

Avoid:

```text
cash register
coin pickup
jackpot sound
casino reward
harsh buzzer
failure sound
crowd cheering
```

Sound must respect global sound/mute settings.

---

## 23. Performance Rules

XP / Round Summary animation should be lightweight.

Prioritize:

1. summary readability
2. navigation availability
3. save-status clarity
4. accessibility
5. gameplay transition smoothness
6. visual polish

Avoid:

* heavy animation dependencies
* expensive particle systems
* complex canvas animation
* blocking summary animations
* rerendering entire game unnecessarily
* long number roll animations

Recommended implementation approaches:

```text
CSS transitions
opacity fades
progress bar width transition
small inline status chips
memoized stat cards
shared XPRoundSummary component
```

Do not add a heavy animation library only for the summary system.

---

## 24. Accessibility Requirements

XP / Round Summary states should support:

* reduced motion
* high contrast
* larger labels
* readable status text
* keyboard-navigable actions
* touch-friendly buttons
* non-color-only status cues
* screen-reader-friendly save status text
* non-audio-only feedback

Important text should remain visible:

```text
Round Complete
XP Earned
Skill Progress
Saving progress...
Progress saved.
Progress will sync when available.
Play Again
Return to Gaming
```

---

## 25. Error / Fail-Soft Rules

If progress saving fails:

```text
keep round summary visible
keep XP and stats visible
keep Play Again available
keep Return to Gaming available
show “Progress will sync when available.”
do not show raw backend errors
do not use red alert banners
do not say Progress lost
do not scare the student
```

This system should reinforce continuity.

---

## 26. Guardrails

Do not animate or introduce:

* coins
* gems
* cash
* wallet
* store/shop
* loot boxes
* leaderboards
* public rankings
* chat/messaging
* student comparison
* harsh failure language
* XP deduction for mistakes
* shame-based feedback
* raw database errors
* scary failure UI
* casino reward effects
* jackpot animations
* slot-machine motion
* full-screen confetti overload
* aggressive flashing
* screen shake

XP / Round Summary System should stay calm, educational, reusable, and supportive.

---

## 27. Suggested Animation Config Types

Codex may use or adapt these types if helpful.

```ts
type XPRoundSummaryAnimationConfig = {
  reducedMotion: boolean;
  highContrast: boolean;
  enableSummaryCardMotion: boolean;
  enableXPCountUp: boolean;
  enableProgressBarAnimation: boolean;
  enableStatCardStagger: boolean;
  enableCelebrationParticles: boolean;
  enableSaveStatusTransition: boolean;
  summaryTransitionMs: number;
  xpRevealMs: number;
  progressBarTransitionMs: number;
  statRevealMs: number;
  saveStatusTransitionMs: number;
};
```

Recommended defaults:

```ts
const xpRoundSummaryAnimationDefaults: XPRoundSummaryAnimationConfig = {
  reducedMotion: false,
  highContrast: false,
  enableSummaryCardMotion: true,
  enableXPCountUp: true,
  enableProgressBarAnimation: true,
  enableStatCardStagger: true,
  enableCelebrationParticles: true,
  enableSaveStatusTransition: true,
  summaryTransitionMs: 350,
  xpRevealMs: 350,
  progressBarTransitionMs: 700,
  statRevealMs: 400,
  saveStatusTransitionMs: 250
};
```

Reduced motion defaults:

```ts
const xpRoundSummaryReducedMotionAnimation: XPRoundSummaryAnimationConfig = {
  reducedMotion: true,
  highContrast: false,
  enableSummaryCardMotion: false,
  enableXPCountUp: false,
  enableProgressBarAnimation: false,
  enableStatCardStagger: false,
  enableCelebrationParticles: false,
  enableSaveStatusTransition: true,
  summaryTransitionMs: 100,
  xpRevealMs: 100,
  progressBarTransitionMs: 0,
  statRevealMs: 100,
  saveStatusTransitionMs: 100
};
```

---

## 28. Suggested Status Message Types

```ts
type SaveStatus = "idle" | "saving" | "saved" | "sync_later" | "error_soft";

type XPRoundSummaryStatusTone =
  | "neutral"
  | "saving"
  | "success"
  | "sync_later";

type SaveStatusMessage = {
  status: SaveStatus;
  label: string;
  tone: XPRoundSummaryStatusTone;
  icon?: "spinner" | "check" | "cloud_sync" | "none";
};
```

Suggested message map:

```ts
const xpRoundSummarySaveStatusMessages: Record<SaveStatus, SaveStatusMessage> = {
  idle: {
    status: "idle",
    label: "",
    tone: "neutral",
    icon: "none"
  },
  saving: {
    status: "saving",
    label: "Saving progress...",
    tone: "saving",
    icon: "spinner"
  },
  saved: {
    status: "saved",
    label: "Progress saved.",
    tone: "success",
    icon: "check"
  },
  sync_later: {
    status: "sync_later",
    label: "Progress will sync when available.",
    tone: "sync_later",
    icon: "cloud_sync"
  },
  error_soft: {
    status: "error_soft",
    label: "Progress will sync when available.",
    tone: "sync_later",
    icon: "cloud_sync"
  }
};
```

---

## 29. Suggested Visual State Types

```ts
type XPRoundSummaryState =
  | "hidden"
  | "entering"
  | "visible"
  | "saving"
  | "saved"
  | "sync_later"
  | "actions_ready"
  | "exiting";
```

---

## 30. Codex Implementation Notes

When refining XP / Round Summary System, Codex should:

* use existing project animation patterns if available
* avoid adding heavy animation dependencies
* keep summary animation reusable across games
* keep gameplay animation inside the games
* avoid duplicate per-game summary screens
* integrate with Shared Game Shell
* consume save status from Supabase Progress Layer
* support sync-later fail-soft behavior
* keep Play Again and Return to Gaming available
* respect reduced motion
* respect high contrast
* respect sound/mute settings
* hide missing optional fields gracefully
* format game-specific stats safely
* avoid raw JSON in child-facing UI
* avoid monetization/currency visuals
* keep XP framed as learning progress

If a game already has a temporary summary screen, refactor toward the shared XP / Round Summary System rather than rendering both.

---

## 31. Testing Checklist

### Summary Appearance

* [ ] Summary card appears after round completion.
* [ ] Summary title is readable.
* [ ] Summary does not use “Game Over” or harsh failure language.
* [ ] Summary card animation is calm.
* [ ] Reduced motion simplifies or disables card motion.

### XP / Level Progress

* [ ] XP earned displays.
* [ ] XP is framed as skill progress.
* [ ] Level progress displays when provided.
* [ ] Progress bar is readable.
* [ ] No coins/gems/cash visuals appear.
* [ ] No wallet/store/currency language appears.
* [ ] Reduced motion shows static progress if needed.

### Performance Stats

* [ ] Accuracy displays if provided.
* [ ] Best streak displays if provided.
* [ ] Correct / attempts displays if provided.
* [ ] Missing optional stats are hidden.
* [ ] Stats use supportive labels.
* [ ] No shame-based labels appear.

### Game-Specific Stats

* [ ] Game-specific stats panel renders when stats exist.
* [ ] Null/undefined values are hidden.
* [ ] Internal values are filtered.
* [ ] Snake_case labels become friendly labels.
* [ ] Boolean values display as Yes / No.
* [ ] Raw JSON is not shown.

### Save Status

* [ ] Saving displays “Saving progress...”
* [ ] Saved displays “Progress saved.”
* [ ] Sync-later displays “Progress will sync when available.”
* [ ] Error-soft maps to sync-later.
* [ ] Raw backend errors are hidden.
* [ ] Summary remains visible on sync-later.

### Actions

* [ ] Play Again appears.
* [ ] Return to Gaming appears.
* [ ] Buttons remain available during sync-later.
* [ ] Buttons are touch-friendly.
* [ ] Keyboard focus states are clear.
* [ ] Actions do not include monetization/social prompts.

### Grade Adaptation

* [ ] K–2 copy is simple and warm.
* [ ] 3rd–5th copy is more mature and clear.
* [ ] Older student layout does not feel too babyish.
* [ ] Younger student layout is not overloaded.

### Accessibility

* [ ] Reduced motion disables count-up/progress animation/particles.
* [ ] High contrast increases readability.
* [ ] Status is not color-only.
* [ ] Text is readable.
* [ ] Sound is not required.
* [ ] Buttons are keyboard navigable where practical.

### Guardrails

* [ ] No coins/gems/cash.
* [ ] No wallet/store.
* [ ] No leaderboard/ranking.
* [ ] No chat/social pressure.
* [ ] No XP deduction for mistakes.
* [ ] No shame-based feedback.
* [ ] No raw backend errors.
* [ ] No scary failure UI.
* [ ] No casino reward effects.
* [ ] No jackpot animations.

---

## 32. Acceptance Criteria

XP / Round Summary System animation/status behavior is acceptable when:

* summary appears clearly after a round
* XP is shown as learning progress
* level progress feels like personal growth
* stats are useful without being punitive
* game-specific stats are formatted safely
* save-status transitions are calm
* sync-later state preserves summary and actions
* Play Again and Return to Gaming remain available
* K–2 and 3rd–5th tone can be supported
* reduced motion is respected
* high contrast remains readable
* no duplicate per-game summary screens appear
* no forbidden reward, social, monetization, or punishment patterns appear

---

## 33. Final Direction

XP / Round Summary System animation should feel like:

```text
a calm, encouraging learning-progress reflection that helps students understand what they practiced and what they can do next.
```

It should not feel like:

```text
a casino reward loop, public ranking reveal, punishment screen, or store/currency system.
```

Use motion and status messaging to support learning growth, confidence, accessibility, and reusable product consistency.

````

With that, the **XP / Round Summary System shared asset package** is complete:

```text
/docs/skills-games/shared-systems/xp-round-summary-system-spec.md
/docs/skills-games/shared-systems/refinement-prompt/xp-round-summary-system-refinement-prompt.md

/assets/skills/shared/xp-round-summary-system/ui-state-sheet.png
/assets/skills/shared/xp-round-summary-system/interaction-state-diagram.png
/assets/skills/shared/xp-round-summary-system/asset-manifest.md
/assets/skills/shared/xp-round-summary-system/animation-notes.md
````
