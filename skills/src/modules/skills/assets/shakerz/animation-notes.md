````markdown
# Shakerz Animation Notes

**Game:** Shakerz  
**Module:** Sage Quest Kids – Skills  
**File:** `/assets/skills/shakerz/animation-notes.md`

**Related Assets:**

```text
/assets/skills/shakerz/background.png
/assets/skills/shakerz/sprite-sheet.png
/assets/skills/shakerz/ui-state-sheet.png
/assets/skills/shakerz/interaction-state-diagram.png
/assets/skills/shakerz/asset-manifest.md
````

---

## 1. Purpose

This file defines animation and motion behavior for **Shakerz**.

Shakerz is a K–5 educational **mouse-click precision, reaction timing, target acquisition, visual tracking, focus, and educational recognition game** where students:

```text
read a grade-based educational objective
watch dynamic click targets appear
click correct shake-zone targets
trigger harmless tiny-world tremor reactions
watch props wobble, bounce, tilt, roll, or recover
see characters and pets react safely and humorously
build accuracy, streaks, combos, and scenario progress
receive gentle retry feedback
complete scenario objectives
```

Animation should make the core loop clear:

```text
Look
→ Recognize
→ Click
→ Shake
→ React
→ Progress
```

---

## 2. Animation Philosophy

Shakerz animation should feel:

```text
playful
silly
reactive
safe
bright
miniature-world
educational
readable
polished
K–5 appropriate
```

It should not feel:

```text
destructive
disaster-like
violent
scary
chaotic
cruel
panic-based
dark-humor based
punishment-based
```

The animation identity should be:

```text
a playful tiny-world click-training game where correct educational clicks trigger harmless environmental comedy.
```

---

## 3. Core Animation Rule

Every animation should help answer one of these questions:

```text
Which target is active?
Which target is hovered or focused?
Did I click the correct target?
Did I miss the target?
What educational objective am I working on?
What changed in the tiny world?
Which prop reacted?
Which character or pet reacted?
Did my streak or combo grow?
How can I try again?
Is the scenario complete?
```

If an animation does not improve gameplay clarity, reduce it or remove it.

---

## 4. System Ownership

### Shakerz owns

```text
tiny-world scene animation
target spawn animation
target hover / focus animation
shake-zone ring animation
click validation feedback
correct-click animation
missed-click animation
target timeout animation
safe tremor animation
ground ripple animation
dust puff animation
prop reaction animation
character reaction animation
pet/helper reaction animation
combo / streak update animation
scenario progress animation
hint animation
assist-state visual behavior
reduced-motion tremor replacement
game-specific progress feedback
```

### Shared Game Shell owns

```text
top bar animation
Back to Gaming behavior
pause modal
shared sound / assist / pause access
shell layout transitions
```

### Accessibility / Assist Controls owns

```text
assist panel animation
larger targets
slower spawning
simplified categories
reduced motion
target highlight
fewer targets
high contrast
sound
visual support
touch-friendly targets
practice without timer
```

### XP / Round Summary System owns

```text
round summary reveal
XP earned display
level progress display
stat reveal
Play Again / Return to Gaming buttons
save-status display
```

### Supabase Progress Layer owns

```text
save result
sync-later state
fail-soft save behavior
```

Important:

```text
Do not show Keyboard Coach.
Do not show a keyboard panel.
Do not duplicate shared top bar, assist panel, pause modal, or round summary.
```

---

## 5. Core Animation States

Recommended state names:

```ts
type ShakerzAnimationState =
  | "idle"
  | "ready"
  | "scenario_setup"
  | "objective_reveal"
  | "target_spawning"
  | "target_active"
  | "target_hover"
  | "target_clicked_correct"
  | "target_clicked_incorrect"
  | "target_timeout"
  | "safe_tremor_start"
  | "screen_wobble"
  | "ground_ripple"
  | "dust_puff"
  | "prop_reaction"
  | "character_reaction"
  | "pet_reaction"
  | "combo_update"
  | "scenario_progress_update"
  | "gentle_retry"
  | "hint_active"
  | "assist_active"
  | "reduced_motion_tremor"
  | "paused"
  | "resetting"
  | "replaying"
  | "scenario_complete"
  | "summary_transition"
  | "cleanup";
```

Recommended target visual states:

```ts
type ShakerzTargetVisualState =
  | "hidden"
  | "spawning"
  | "active"
  | "hover"
  | "focus"
  | "clicked_correct"
  | "clicked_incorrect"
  | "missed"
  | "timeout"
  | "complete"
  | "hint"
  | "disabled"
  | "high_contrast";
```

Recommended reaction visual states:

```ts
type ShakerzReactionVisualState =
  | "idle"
  | "tremor_pending"
  | "tremor_active"
  | "wobbling"
  | "tilting"
  | "bouncing"
  | "rolling"
  | "fluttering"
  | "recovering"
  | "reduced_motion_static";
```

---

## 6. Timing Guidelines

### Ready / Start

```text
250ms–500ms
```

Use for:

```text
start panel reveal
tiny-world preview reveal
Start Scenario button hover / press
soft scene glow
```

### Scenario Setup

```text
350ms–700ms
```

Use for:

```text
tiny-world scene loading
character entering
objective panel appearing
scenario progress appearing
initial prop idle animation
```

### Objective Reveal

```text
250ms–500ms
```

Use for:

```text
objective card reveal
educational category indicator reveal
target instructions appearing
```

### Target Spawn

```text
180ms–450ms
```

Use for:

```text
target ring appearing
shake-zone pulse
label container appearing
focus glow beginning
```

### Target Hover / Focus

```text
80ms–160ms
```

Use for:

```text
hover glow
focus outline
target scale lift
ring highlight
```

### Correct Click

```text
150ms–350ms
```

Use for:

```text
target complete ring
lime success pulse
warm gold click burst
small XP tick
```

### Safe Tremor Start

```text
250ms–600ms
```

Use for:

```text
soft ground ripple
tiny dust puff
gentle screen wobble
prop reaction trigger
character / pet reaction trigger
```

### Prop Reaction

```text
400ms–1200ms
```

Use for:

```text
tent wobble
signpost tilt
cup bounce
ball roll
map flutter
books slide
plant wiggle
lantern sway
```

### Character / Pet Reaction

```text
600ms–1600ms
```

Use for:

```text
character looks around
character shrugs
camper adjusts tent
dog runs in circles
bird flutters
robot helper stabilizes object
```

### Miss / Gentle Retry

```text
300ms–700ms
```

Use for:

```text
soft purple retry shimmer
missed target fade
new opportunity cue
hint option reveal
```

### Combo / Progress

```text
300ms–700ms
```

Use for:

```text
combo badge pulse
streak update
progress bar update
scenario target count update
```

### Scenario Complete

```text
600ms–1000ms
```

Use for:

```text
safe mini celebration
scene livens-up glow
completion pulse
summary transition
```

---

## 7. Easing Guidelines

Use calm, readable easing.

Recommended:

```text
ease-out
ease-in-out
cubic-bezier(0.22, 1, 0.36, 1)
cubic-bezier(0.16, 1, 0.3, 1)
```

Use playful easing sparingly for safe prop reactions:

```text
soft elastic
gentle squash-and-stretch
small bounce-out
```

Avoid:

```text
violent shake
aggressive bounce
rapid flashing
alarm pulses
trauma-like camera shake
explosive burst motion
panic motion
screen impact effects
```

---

## 8. Ready / Start State Animation

### Purpose

Introduce Shakerz as a safe tiny-world click-training game.

### Behavior

On ready screen:

```text
show bright miniature-world background
show Shakerz title
show grade selector
show Start Scenario button
show preview click targets
show tiny character, dog, tent, and wobble props
```

Allowed:

```text
gentle target ring pulse
soft tiny-world sparkle
small prop idle sway
dog tail wag
button hover glow
```

Avoid:

```text
violent screen shake
earthquake disaster visuals
panic reactions
danger flashes
destruction previews
```

---

## 9. Scenario Setup Animation

### Purpose

Clearly establish the tiny-world scenario and educational objective.

### Behavior

When a scenario loads:

```text
render scene background
place character or helper in safe location
place scenario props
render objective panel
render progress and accuracy state
prepare target spawn zones
```

Visual treatment:

```text
scene fades in softly
character enters from edge or appears calmly
props settle into idle positions
objective panel slides in gently
progress indicator appears
```

Avoid:

```text
characters entering in fear
panic running
danger warnings
disaster setup
```

---

## 10. Objective Reveal Animation

### Purpose

Help students understand what they are clicking for.

### Behavior

When objective appears:

```text
objective panel highlights briefly
category or target type indicator appears
correct target pool is prepared
distractor pool is prepared
```

Examples:

```text
Click all the nouns.
Click the even numbers.
Click the letter A.
Click the matching fraction.
Click claim → evidence → reasoning.
```

Important:

```text
Educational labels are rendered dynamically by code, not baked into background art or static sprite assets.
```

Animation should be readable and not rushed.

---

## 11. Target Spawn Animation

### Purpose

Make target opportunities clear.

### Behavior

When a target appears:

```text
select safe spawn location
avoid covering critical UI
avoid fully covering key character if possible
render click target
render shake-zone ring
render dynamic label container
begin gentle pulse / focus glow
start lifetime timer if used
```

Visual treatment:

```text
target fades or pops in softly
warm gold ring indicates click opportunity
cyan glow indicates focus / active tracking
label container appears cleanly
```

Avoid:

```text
targets appearing as danger symbols
harsh red warning rings
strobe-like flashing
visual clutter
targets that look like coins or rewards
```

---

## 12. Target Hover / Focus Animation

### Purpose

Show which target is currently selectable.

### Behavior

On pointer hover, keyboard focus, or touch press:

```text
increase target ring clarity
show cyan focus glow
slightly scale target up
show stronger outline
```

Visual treatment:

```text
cyan focus glow
soft target lift
clear outline
optional tiny pulse
```

High Contrast should strengthen outline and shape.

Reduced Motion should use static focus outline.

---

## 13. Correct Click Animation

### Purpose

Confirm educational recognition and successful click precision.

### Behavior

When correct target is clicked:

```text
target complete ring appears
lime success pulse plays
warm gold click burst appears
target label marks complete
small XP tick may appear if supported
current streak and combo update
safe tremor event is triggered
```

Suggested copy:

```text
Nice click!
Correct target!
Great focus!
Keep the chain going!
```

Visual treatment:

```text
lime success glow
warm gold click burst
small sparkle
target complete ring
```

Avoid:

```text
coin burst
gem reward
cash animation
jackpot effect
loot-style reward
public rank animation
```

---

## 14. Safe Tremor Start Animation

### Purpose

Connect correct clicks to playful tiny-world reactions.

### Behavior

When a correct click triggers a tremor:

```text
start safe tremor event
show soft ground ripple
show tiny dust puff
apply gentle screen wobble only if reduced motion is off
trigger one or more prop reactions
trigger one character or pet reaction
```

Visual treatment:

```text
soft ripple from clicked target or scene center
tiny dust puff
very small camera wobble
environmental motion lines
```

Allowed copy:

```text
The tiny world wobbled!
That was silly — keep going!
```

Avoid:

```text
realistic earthquake shaking
violent camera trauma
cracked ground
danger sirens
damage markers
collapsed structures
panic cues
```

---

## 15. Screen Wobble Rules

Screen wobble should be gentle and optional.

Recommended wobble levels:

```text
Level 1: tiny wobble for single correct click
Level 2: slightly stronger wobble for combo chain
Level 3: brief playful wobble for scenario milestone
```

Maximum guidance:

```text
short duration
low amplitude
no nausea-inducing motion
no aggressive rotation
no repeated violent shaking
```

Reduced Motion:

```text
no screen wobble
use static tremor marker
use object glow
use small ripple instead
```

Important:

```text
Screen wobble is a playful feedback cue, not a disaster simulation.
```

---

## 16. Ground Ripple / Dust Puff Animation

### Purpose

Show that the tiny world reacted.

### Behavior

Ground ripple:

```text
small circular ripple expands
fades quickly
uses soft cyan, warm gold, or pale slate
stays subtle
```

Dust puff:

```text
small cartoon dust puff appears near prop or target
fades gently
does not look like explosion smoke
```

Avoid:

```text
cracked ground
explosion clouds
fire smoke
danger debris
destruction particles
```

---

## 17. Prop Reaction Animation

### Purpose

Create safe environmental humor.

### Allowed prop reactions:

```text
tent wobbles
tent tilts and recovers
signpost tilts and springs back
cup bounces gently
ball rolls a short distance
map flutters
books slide slightly
plant wiggles
lantern sways
table wobbles
chair tilts and recovers
```

Visual treatment:

```text
short wobble loops
small squash-and-stretch
soft motion lines
brief bounce
safe recover state
```

Avoid:

```text
breaking
shattering
burning
exploding
dangerous collapse
flying debris
falling onto character
```

Every prop reaction should recover or remain harmless.

---

## 18. Character Reaction Animation

### Purpose

Make the tiny world feel alive without cruelty or harm.

### Allowed character reactions:

```text
tiny walker pauses and looks around
tiny walker shrugs
tiny helper waves arms dramatically
tiny camper adjusts tent
tiny scientist steadies table
tiny gardener steadies pot
tiny explorer checks map
tiny character chases rolling item
tiny character continues walking
```

Allowed emotional tones:

```text
surprised
curious
confused
silly
improvising
recovering
continuing their day
```

Avoid:

```text
injury
crying
panic
terror
harm
cruelty
angry revenge
character blaming the player
```

Character reactions should feel like cartoon slapstick-lite, not torment.

---

## 19. Pet / Helper Reaction Animation

### Purpose

Add playful tiny-world life.

### Allowed pet/helper reactions:

```text
small dog barks playfully
small dog runs in circles
small dog chases ball
small dog looks surprised
bird hops
bird flutters
tiny robot helper steadies object
tiny robot helper looks startled and recovers
```

Avoid:

```text
pet injury
pet fear
pet crying
animal distress
panic behavior
danger behavior
```

Pets and helpers should remain cheerful and safe.

---

## 20. Combo / Streak Animation

### Purpose

Reward focus, accuracy, and reaction timing.

### Behavior

After correct clicks:

```text
combo counter pulses
streak value updates
scenario progress increments
XP earned this round updates
tiny world may become slightly more lively
```

Suggested copy:

```text
Tremor Chain x3!
Great focus streak!
Scenario progress 10 / 12.
No-hint streak!
Target mastery!
```

Visual treatment:

```text
small lime or gold pulse
safe celebration sparkle
brief combo badge lift
progress bar smooth update
```

Avoid:

```text
jackpot animation
coin shower
loot chest reveal
public leaderboard jump
ranking badge
casino-style effects
```

---

## 21. Missed Target / Gentle Retry Animation

### Purpose

Keep misses recoverable and non-punitive.

### Behavior

When incorrect target, empty space, or timeout occurs:

```text
show soft purple retry shimmer
missed target fades softly
quietly update accuracy / attempts
reset or reduce streak according to product policy
offer next target opportunity
optional hint after repeated misses
continue target spawning
```

Suggested copy:

```text
Try the next target.
Almost — look for the correct one.
New opportunity — keep going!
Look for the target that matches the objective.
```

Visual treatment:

```text
soft purple shimmer
gentle fade
no dramatic penalty
new target glow
```

Avoid:

```text
Wrong
Failed
Bad Click
Game Over
You Lost
red X
buzzer visuals
shame-based feedback
harsh red flash
```

Important:

```text
No XP deduction for retries.
Misses are retry opportunities, not failure moments.
```

---

## 22. Timeout / Soft Fade Animation

### Purpose

Gracefully remove expired targets.

### Behavior

If a target times out:

```text
target fades softly
ring shrinks or dissolves
optional new target appears
accuracy may update according to product policy
```

Visual treatment:

```text
neutral fade
soft purple or slate cue
no punishment stamp
```

Avoid:

```text
failure stamp
red warning flash
alarm visual
Game Over cue
```

---

## 23. Hint Animation

### Purpose

Help the student locate the next correct target.

### Hint types:

```text
highlight correct target category
enlarge next target
slow target spawn
reduce distractors
show objective reminder
reveal target briefly
highlight target ring
reduce simultaneous targets
```

Visual treatment:

```text
warm gold hint glow
target ring highlight
brief objective reminder pulse
gentle guide sparkle
```

Suggested copy:

```text
Look for the target that matches the objective.
Try this category.
Watch for the glowing target.
```

Avoid:

```text
Easy Mode label
Bad Clicker Help
penalty warning
public assist label
```

Hints are private support tools.

---

## 24. Assist Setting Animation

Assist settings should never shame the student.

### Larger Targets

```text
increase target size
increase hit area
increase label container size
```

### Slower Spawning

```text
increase target lifetime
increase spawn interval
reduce target pressure
```

### Simplified Categories

```text
reduce distractor complexity
show fewer categories
use simpler objective language
```

### Reduced Motion

```text
remove screen wobble
replace prop wobble with static glow
replace tremor with static marker
reduce dust puffs and motion trails
```

### Target Highlight

```text
strengthen correct target outline or category cue
use glow rather than aggressive flashing
```

### Fewer Targets

```text
reduce simultaneous target limit
space targets farther apart
```

### High Contrast

```text
increase target outline contrast
increase ring visibility
increase text container contrast
avoid color-only feedback
```

### Touch-Friendly Targets

```text
increase hit radius
increase target spacing
reduce tiny targets
```

### Practice Without Timer

```text
disable or soften target lifetime pressure
avoid timeout penalty language
```

---

## 25. Reduced Motion Rules

Reduced Motion is required.

When enabled, disable or simplify:

```text
screen wobble
repeated prop wobble
continuous target pulsing
dust puff loops
motion trails
bounce-heavy animations
large combo bursts
scene-wide liveliness animations
```

Replace with:

```text
static target ring
static tremor marker
object glow
small ripple
simple opacity change
static success border
static retry shimmer
clear icon states
```

Reduced Motion should not make the game harder.

---

## 26. High Contrast Rules

High Contrast should improve readability.

When enabled:

```text
increase click target outlines
increase shake-zone ring contrast
increase hover/focus contrast
increase correct/retry distinction
increase objective panel readability
increase labels rendered by code
increase target-background separation
avoid color-only feedback
```

State should be readable through:

```text
shape
outline
icon
position
copy
border
pattern
```

---

## 27. Pause / Resume Animation

### Pause

When paused:

```text
Shared Game Shell sets isPaused = true
pause spawn timers
pause target lifetimes
pause reaction animations
freeze current target states
show shared pause modal
```

Visual treatment:

```text
scene dims slightly
targets freeze
reaction animation pauses
shared pause modal appears
```

### Resume

When resumed:

```text
resume timers and animations safely
preserve current scenario state
preserve active targets where appropriate
continue gameplay
```

Avoid:

```text
clearing active targets unexpectedly
resetting the scenario
changing objective state unexpectedly
```

---

## 28. Reset / Replay / Next Scenario Animation

### Reset Scenario

```text
clear active targets
reset current scenario stats
reset character and prop states
reload scenario setup
```

Visual treatment:

```text
targets fade out
props return to neutral
character returns to safe idle
objective panel remains or refreshes
```

### Replay Scenario

```text
replay same educational objective and target set if product supports it
reset progress for that scenario
preserve grade context
```

### Next Scenario

```text
clear current scene state
load next grade-appropriate scenario
show new objective reveal
```

---

## 29. Scenario Complete Animation

### Purpose

Celebrate educational completion safely.

### Behavior

When scenario objective is complete:

```text
stop target spawning
clear active targets
show safe mini celebration
show scenario progress complete
show XP/streak update
transition to next scenario or round summary
```

Visual treatment:

```text
small confetti-like sparkle
tiny world livens-up glow
happy character / pet reaction
progress bar completes
```

Avoid:

```text
explosions
fireworks overload
casino jackpot
coin/gem burst
public ranking jump
```

---

## 30. Summary Transition Animation

Summary display should be handled by XP / Round Summary System if available.

Before summary:

```text
stop spawn timers
finish or cancel reaction animations
clear active targets
settle scene
build game-specific stats
```

Then:

```text
show shared summary
show save status
keep Play Again available
keep Return to Gaming available
```

If save fails:

```text
do not show error animation
do not show raw backend error
show fail-soft sync-later state
```

Student-facing status:

```text
Progress saved.
Progress will sync when available.
```

---

## 31. Performance Rules

Shakerz animation should remain lightweight.

Prioritize:

```text
responsive click feedback
clear target spawning
smooth target hover/focus
simple safe tremor animation
short prop reaction clips
short character/pet reactions
rate-limited particles
timer cleanup
reduced-motion branch
high-contrast branch
touch-friendly hit targets
```

Avoid:

```text
large particle systems
continuous full-scene animations
expensive per-frame layout recalculation
complex physics simulation
real earthquake simulation
ragdoll character behavior
destruction mechanics
camera trauma effects
```

Recommended implementation:

```text
state-driven visual classes
CSS transitions for UI states
small sprite/state swaps for prop reactions
single lightweight scene wobble transform if allowed
requestAnimationFrame only where necessary
clear timers on pause/unmount
reduced-motion conditional branch
high-contrast conditional branch
```

---

## 32. Suggested Animation Config

```ts
type ShakerzAnimationConfig = {
  reducedMotion: boolean;
  highContrast: boolean;
  largerTargets: boolean;
  slowerSpawning: boolean;
  simplifiedCategories: boolean;
  targetHighlight: boolean;
  fewerTargets: boolean;
  touchFriendlyTargets: boolean;

  enableTargetPulse: boolean;
  enableHoverGlow: boolean;
  enableClickBurst: boolean;
  enableSuccessPulse: boolean;
  enableRetryShimmer: boolean;
  enableScreenWobble: boolean;
  enableGroundRipple: boolean;
  enableDustPuff: boolean;
  enablePropReactions: boolean;
  enableCharacterReactions: boolean;
  enablePetReactions: boolean;
  enableComboSparkle: boolean;

  readyRevealMs: number;
  scenarioSetupMs: number;
  objectiveRevealMs: number;
  targetSpawnMs: number;
  targetHoverMs: number;
  correctClickMs: number;
  tremorStartMs: number;
  propReactionMs: number;
  characterReactionMs: number;
  retryFeedbackMs: number;
  comboUpdateMs: number;
  scenarioCompleteMs: number;
  summaryTransitionMs: number;
};
```

Recommended default:

```ts
const shakerzAnimationDefaults: ShakerzAnimationConfig = {
  reducedMotion: false,
  highContrast: false,
  largerTargets: false,
  slowerSpawning: false,
  simplifiedCategories: false,
  targetHighlight: true,
  fewerTargets: false,
  touchFriendlyTargets: false,

  enableTargetPulse: true,
  enableHoverGlow: true,
  enableClickBurst: true,
  enableSuccessPulse: true,
  enableRetryShimmer: true,
  enableScreenWobble: true,
  enableGroundRipple: true,
  enableDustPuff: true,
  enablePropReactions: true,
  enableCharacterReactions: true,
  enablePetReactions: true,
  enableComboSparkle: true,

  readyRevealMs: 400,
  scenarioSetupMs: 500,
  objectiveRevealMs: 350,
  targetSpawnMs: 260,
  targetHoverMs: 120,
  correctClickMs: 250,
  tremorStartMs: 450,
  propReactionMs: 850,
  characterReactionMs: 1100,
  retryFeedbackMs: 550,
  comboUpdateMs: 450,
  scenarioCompleteMs: 850,
  summaryTransitionMs: 700
};
```

Reduced-motion default:

```ts
const shakerzReducedMotionConfig: ShakerzAnimationConfig = {
  reducedMotion: true,
  highContrast: false,
  largerTargets: false,
  slowerSpawning: false,
  simplifiedCategories: false,
  targetHighlight: true,
  fewerTargets: false,
  touchFriendlyTargets: false,

  enableTargetPulse: false,
  enableHoverGlow: true,
  enableClickBurst: false,
  enableSuccessPulse: true,
  enableRetryShimmer: false,
  enableScreenWobble: false,
  enableGroundRipple: true,
  enableDustPuff: false,
  enablePropReactions: false,
  enableCharacterReactions: true,
  enablePetReactions: true,
  enableComboSparkle: false,

  readyRevealMs: 120,
  scenarioSetupMs: 160,
  objectiveRevealMs: 140,
  targetSpawnMs: 140,
  targetHoverMs: 80,
  correctClickMs: 150,
  tremorStartMs: 160,
  propReactionMs: 180,
  characterReactionMs: 300,
  retryFeedbackMs: 180,
  comboUpdateMs: 180,
  scenarioCompleteMs: 250,
  summaryTransitionMs: 180
};
```

---

## 33. Testing Checklist

### Ready / Setup

* [ ] Ready state appears calmly.
* [ ] Start Scenario works.
* [ ] Scenario setup renders tiny-world scene.
* [ ] Objective panel appears.
* [ ] Character appears safely.
* [ ] Props appear in neutral states.
* [ ] No Keyboard Coach appears.
* [ ] No keyboard panel appears.

### Target Spawn

* [ ] Targets spawn dynamically.
* [ ] Target labels are rendered by code.
* [ ] Targets avoid critical UI.
* [ ] Targets do not fully obscure main character when avoidable.
* [ ] Shake-zone rings are clear.
* [ ] Hover/focus state is visible.
* [ ] Target lifetime behavior works if enabled.

### Click Validation

* [ ] Correct clicks show success feedback.
* [ ] Incorrect clicks show gentle retry feedback.
* [ ] Empty clicks are handled safely.
* [ ] Timeout uses soft fade.
* [ ] Accuracy updates.
* [ ] Reaction time updates.
* [ ] Streak updates.
* [ ] Combo updates.
* [ ] No XP is deducted for retries.

### Tremor / Reaction

* [ ] Correct click triggers safe tremor.
* [ ] Ground ripple appears.
* [ ] Dust puff appears only as harmless cartoon dust.
* [ ] Screen wobble is gentle.
* [ ] Props wobble, tilt, bounce, or recover safely.
* [ ] Character reacts with safe emotion.
* [ ] Pet/helper reacts safely.
* [ ] No injury appears.
* [ ] No panic appears.
* [ ] No destruction appears.
* [ ] No realistic disaster appears.

### Combo / Progress

* [ ] Combo feedback appears after correct clicks.
* [ ] Scenario progress updates.
* [ ] XP earned this round updates.
* [ ] Scenario complete animation appears when objective is complete.
* [ ] Celebration does not use coins/gems/cash/loot.

### Assist / Accessibility

* [ ] Larger Targets works or is safely stubbed.
* [ ] Slower Spawning works or is safely stubbed.
* [ ] Simplified Categories works or is safely stubbed.
* [ ] Reduced Motion works.
* [ ] Target Highlight works or is safely stubbed.
* [ ] Fewer Targets works or is safely stubbed.
* [ ] High Contrast works.
* [ ] Touch-Friendly Targets works or is safely stubbed.
* [ ] Practice Without Timer works or is safely stubbed.
* [ ] Assist settings do not shame the student.

### Pause / Reset / Replay

* [ ] Pause freezes target timers.
* [ ] Pause freezes reaction animations.
* [ ] Resume restores gameplay safely.
* [ ] Reset clears active targets and restores neutral scene.
* [ ] Replay scenario works if supported.
* [ ] Next scenario loads grade-appropriate objective.

### Summary / Save

* [ ] Active targets clear before summary.
* [ ] Shared summary appears.
* [ ] Save status appears.
* [ ] Save failure is fail-soft.
* [ ] Raw backend errors are not shown.

### Guardrails

* [ ] No Keyboard Coach.
* [ ] No keyboard panel.
* [ ] No duplicate shared UI.
* [ ] No coins/gems/cash.
* [ ] No wallet/store/shop.
* [ ] No loot chest.
* [ ] No public leaderboard/ranking.
* [ ] No chat/messaging.
* [ ] No combat UI.
* [ ] No weapons/enemies.
* [ ] No realistic earthquake disaster.
* [ ] No collapsed buildings.
* [ ] No broken homes.
* [ ] No injury.
* [ ] No crying.
* [ ] No panic.
* [ ] No fear-based reactions.
* [ ] No destruction-heavy visuals.
* [ ] No fire.
* [ ] No explosions.
* [ ] No danger signs.
* [ ] No harsh red failure UI.
* [ ] No violent screen-shake visuals.
* [ ] No scary disaster lighting.
* [ ] No dark humor.
* [ ] No Game Over failure screen.
* [ ] No shame-based feedback.
* [ ] No XP deduction for retries.
* [ ] No fixed educational answers baked into art.
* [ ] No fixed click targets baked into background.

---

## 34. Acceptance Criteria

Shakerz animation is acceptable when:

```text
dynamic targets are clear
click opportunities are readable
hover/focus states are visible
correct clicks feel satisfying
missed clicks feel recoverable
safe tremor reactions are playful
props react without destruction
characters and pets are never harmed
combo/streak feedback is rewarding but not currency-like
scenario progress is clear
reduced motion replaces wobble with static support
high contrast improves readability
pause/reset/replay behave predictably
shared systems are not duplicated
guardrails are preserved
```

---

## 35. Final Direction

Shakerz animation should feel like:

```text
a playful miniature-world click-training game where correct educational clicks trigger harmless tremor comedy, silly prop reactions, and safe character/pet responses.
```

It should not feel like:

```text
a realistic earthquake disaster simulator, harm simulator, destruction game, combat game, dark humor game, music/rhythm studio, or punishment-based failure test.
```

Use animation to support **target recognition, click precision, reaction timing, visual tracking, safe tremor feedback, tiny-world humor, gentle retry, accessibility, and educational progress**.

```
```
