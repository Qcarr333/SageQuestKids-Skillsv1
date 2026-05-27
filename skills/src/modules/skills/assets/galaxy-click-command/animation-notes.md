````markdown
# Galaxy Click Command Animation Notes

**Game:** Galaxy Click Command  
**Module:** Sage Quest Kids – Skills  
**File:** `/assets/skills/galaxy-click-command/animation-notes.md`

**Related Assets:**

```text
/assets/skills/galaxy-click-command/background.png
/assets/skills/galaxy-click-command/sprite-sheet.png
/assets/skills/galaxy-click-command/ui-state-sheet.png
/assets/skills/galaxy-click-command/interaction-state-diagram.png
/assets/skills/galaxy-click-command/asset-manifest.md
````

---

## 1. Purpose

This file defines animation and motion behavior for **Galaxy Click Command**.

Galaxy Click Command is a K–5 educational **mouse-click precision, reaction timing, target acquisition, visual scanning, focus, sequencing, and educational recognition game** where students:

```text
read a grade-based educational mission objective
watch dynamic mission targets appear
click correct mission targets
select planets, stars, symbols, or answer nodes
activate safe scan effects
follow command sequences
complete navigation routes
build accuracy, streaks, navigation chains, and mission progress
receive gentle retry feedback
complete safe space-exploration missions
```

Animation should support the core loop:

```text
Scan
→ Recognize
→ Click
→ Activate
→ Navigate
→ Progress
```

---

## 2. Animation Philosophy

Galaxy Click Command animation should feel:

```text
exploratory
futuristic
friendly
safe
organized
readable
playful but polished
premium K–5 edtech
mission-focused
space-navigation oriented
```

It should not feel:

```text
combat-based
military
weaponized
scary
high-pressure
surveillance-themed
dark tactical
punishment-based
```

The animation identity should be:

```text
a friendly galaxy navigation click-training game where correct educational clicks activate safe mission systems, scan planets and stars, and progress exploration routes.
```

Not:

```text
a space combat game where students lock onto enemies, fire weapons, or destroy targets.
```

---

## 3. Core Animation Rule

Every animation should help answer one of these questions:

```text
Which mission target is active?
Which target is hovered or focused?
Did I click the correct mission target?
Did I miss or click the wrong target?
What educational mission objective am I following?
Which planet, star, or node was selected?
Did a scan or safe activation occur?
Which navigation node activates next?
Did the command sequence progress?
Did my streak or navigation chain grow?
How can I try again?
Is the mission complete?
```

If animation does not improve clarity, reduce it or remove it.

---

## 4. System Ownership

### Galaxy Click Command owns

```text
galaxy command scene animation
mission target spawn animation
mission target hover / focus animation
planet / star marker animation
navigation node animation
scan ring animation
safe activation effects
correct-click animation
missed-click animation
target timeout animation
navigation route highlighting
command sequence slot animation
combo / navigation-chain update animation
mission progress animation
hint animation
assist-state visual behavior
reduced-motion scan replacement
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
slower targets
simplified mission
reduced motion
target highlight
fewer targets
high contrast
sound
visual support
touch-friendly targets
practice without timer
path guidance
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
type GalaxyClickCommandAnimationState =
  | "idle"
  | "ready"
  | "mission_setup"
  | "objective_reveal"
  | "target_spawning"
  | "target_active"
  | "target_hover"
  | "target_focus"
  | "target_clicked_correct"
  | "target_clicked_incorrect"
  | "target_timeout"
  | "safe_activation_start"
  | "scan_ring"
  | "planet_selected"
  | "star_selected"
  | "navigation_node_active"
  | "navigation_path_update"
  | "command_sequence_update"
  | "combo_update"
  | "mission_progress_update"
  | "gentle_retry"
  | "hint_active"
  | "assist_active"
  | "reduced_motion_scan"
  | "paused"
  | "resetting"
  | "replaying"
  | "mission_complete"
  | "summary_transition"
  | "cleanup";
```

Recommended target visual states:

```ts
type GalaxyClickCommandTargetVisualState =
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

Recommended navigation visual states:

```ts
type GalaxyClickCommandNavigationVisualState =
  | "inactive"
  | "available"
  | "active"
  | "current_step"
  | "completed"
  | "retry"
  | "path_guided"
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
ready panel reveal
mission preview reveal
Start Mission button hover / press
soft command deck glow
```

### Mission Setup

```text
350ms–700ms
```

Use for:

```text
galaxy command scene loading
objective panel appearing
mission progress appearing
planet/star map settling
command queue appearing
```

### Objective Reveal

```text
250ms–500ms
```

Use for:

```text
objective card reveal
mission category indicator reveal
target instructions appearing
```

### Target Spawn

```text
180ms–450ms
```

Use for:

```text
mission target ring appearing
planet/star marker appearing
navigation node appearing
scan ring appearing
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
lime confirmation glow
warm gold command burst
small XP tick
```

### Safe Scan / Activation

```text
250ms–650ms
```

Use for:

```text
scan ring expansion
safe activation pulse
planet selected glow
star selected sparkle
holographic shimmer
navigation ping
```

### Navigation Path Update

```text
300ms–750ms
```

Use for:

```text
route node activation
safe path highlight
command sequence slot completion
navigation chain update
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

### Mission Complete

```text
600ms–1000ms
```

Use for:

```text
safe mission-complete glow
route complete pulse
final scan shimmer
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

Use light futuristic easing for scan and navigation effects:

```text
smooth pulse
soft glow ramp
gentle orbit sweep
controlled ripple expansion
```

Avoid:

```text
weapon recoil
explosive burst motion
combat lock-on snapping
rapid flashing
alarm pulses
missile trail acceleration
screen impact effects
camera trauma effects
```

---

## 8. Ready / Start State Animation

### Purpose

Introduce Galaxy Click Command as a safe space-exploration click-training game.

### Behavior

On ready screen:

```text
show bright friendly galaxy command deck
show game title
show grade selector
show Start Mission button
show preview mission targets
show planet markers, star nodes, scan rings, and command tokens
```

Allowed:

```text
gentle star twinkle
soft command deck glow
small scan ring pulse
planet marker shimmer
button hover glow
```

Avoid:

```text
enemy ships
weapon targeting
danger alarms
red alert effects
laser charging
battle animations
```

---

## 9. Mission Setup Animation

### Purpose

Clearly establish the mission and educational objective.

### Behavior

When a mission loads:

```text
render galaxy command scene
place mission markers
place planet/star nodes
render objective panel
render progress and accuracy state
prepare target spawn zones
prepare command sequence slots where needed
```

Visual treatment:

```text
scene fades in softly
planet/star markers settle
objective panel slides in gently
mission progress indicator appears
command queue appears if needed
```

Avoid:

```text
emergency countdowns
danger warnings
battle setup
weapon system boot-up
enemy threat screens
```

---

## 10. Objective Reveal Animation

### Purpose

Help students understand what to click.

### Behavior

When objective appears:

```text
objective panel highlights briefly
mission category indicator appears
correct target pool is prepared
distractor pool is prepared
```

Examples:

```text
Click all the even-numbered stars.
Select the planet with the matching fraction.
Click the science term.
Follow the command sequence.
Click claim → evidence → reasoning.
```

Important:

```text
Educational labels are rendered dynamically by code, not baked into background art or static sprite assets.
```

Animation should be clear and not rushed.

---

## 11. Mission Target Spawn Animation

### Purpose

Make mission click opportunities clear.

### Behavior

When a target appears:

```text
select safe spawn location
avoid covering critical UI
render mission click target
render planet / star marker or navigation node
render scan ring or mission ring
render dynamic label container
begin gentle pulse / focus glow
start lifetime timer if used
```

Visual treatment:

```text
target fades or pops in softly
warm gold ring indicates click opportunity
cyan glow indicates hover / focus / active tracking
label container appears cleanly
```

Avoid:

```text
military crosshairs
weapon reticles
danger lock-on visuals
harsh red warning rings
targets that look like enemies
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

Confirm educational recognition and successful mission target selection.

### Behavior

When correct target is clicked:

```text
target complete ring appears
lime confirmation glow plays
warm gold command burst appears
target label marks complete
small XP tick may appear if supported
current streak and navigation chain update
safe mission activation is triggered
```

Suggested copy:

```text
Target confirmed!
Mission target selected!
Scan complete!
Great focus!
Keep the chain going!
```

Visual treatment:

```text
lime success glow
warm gold command burst
small sparkle
target complete ring
```

Avoid:

```text
laser fire
missile launch
explosion
enemy damage
coin burst
gem reward
cash animation
jackpot effect
loot-style reward
public rank animation
```

---

## 14. Safe Scan / Activation Animation

### Purpose

Connect correct clicks to exploration and discovery.

### Behavior

When a correct click triggers mission activation:

```text
start safe scan / activation event
show scan ring if reduced motion is off
show target reveal glow
show planet selected glow or star selected sparkle
show holographic shimmer
show navigation ping
update planet/star/node status
```

Visual treatment:

```text
soft expanding scan ring
cyan command ripple
warm gold confirmation glow
small star sparkle
holographic shimmer
```

Allowed copy:

```text
Scan complete!
Planet selected.
Star confirmed.
Route updated.
```

Avoid:

```text
combat scanning
surveillance sweep
enemy lock-on
weapon charging
laser beams
missile trails
explosions
impact blasts
danger pulses
```

---

## 15. Scan Ring Rules

Scan rings should feel like discovery tools.

Recommended scan levels:

```text
Level 1: small scan ring for single target confirmation
Level 2: wider scan ring for planet/star selection
Level 3: route scan shimmer for mission milestone
```

Maximum guidance:

```text
short duration
low visual intensity
no rapid flashing
no red-alert styling
no weapon lock-on look
```

Reduced Motion:

```text
no expanding scan animation
use static scan marker
use object glow
use static target complete ring
```

Important:

```text
Scan effects are exploration effects, not combat, surveillance, or targeting effects.
```

---

## 16. Planet / Star Selection Animation

### Purpose

Show that a planet, star, or space marker has been selected.

### Behavior

Allowed:

```text
planet selected glow
star selected sparkle
soft orbit highlight
constellation node shimmer
destination marker pulse
completed marker glow
```

Visual treatment:

```text
cyan or lime glow
warm gold completion ring
small sparkle
gentle fade
```

Avoid:

```text
planet damage
planet destruction
black hole danger
enemy ship hit
laser impact
explosion
```

---

## 17. Navigation Node / Path Animation

### Purpose

Show route and sequence progress.

### Behavior

When a correct navigation step is completed:

```text
activate current route node
highlight safe navigation path
advance command queue
show completed sequence slot
update navigation chain
check if sequence is complete
```

Visual treatment:

```text
node glow
dotted route brightens
safe path highlight travels slowly
sequence slot fills
command token settles into place
```

Avoid:

```text
missile trajectory
attack path
enemy tracking line
military targeting line
surveillance grid
```

Important:

```text
Navigation routes are exploration paths, not attack paths.
```

---

## 18. Command Sequence Animation

### Purpose

Help students follow ordered mission steps.

### Behavior

Command sequence UI may show:

```text
current command slot
completed command slot
next expected command
retry command state
sequence complete glow
```

Correct command step:

```text
slot fills
node activates
route path advances
navigation chain increments
```

Incorrect command step:

```text
soft purple retry shimmer
slot remains available
supportive copy appears
student can continue
```

Avoid:

```text
failure stamp
red X
Mission Failed
alarm flash
Game Over
```

---

## 19. Combo / Navigation Chain Animation

### Purpose

Reward focus, accuracy, and sequencing.

### Behavior

After correct clicks:

```text
navigation chain counter pulses
streak value updates
mission progress increments
XP earned this round updates
route becomes slightly more complete
```

Suggested copy:

```text
Navigation Chain x3!
Great scan streak!
Mission progress 6 / 10.
No-hint streak!
Target mastery!
```

Visual treatment:

```text
small lime or gold pulse
safe celebration sparkle
brief chain badge lift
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

## 20. Missed Target / Gentle Retry Animation

### Purpose

Keep misses recoverable and non-punitive.

### Behavior

When incorrect target, empty space, wrong sequence, or timeout occurs:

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
Try the next mission target.
Almost — scan for the matching target.
New signal — keep going!
Look for the target that matches the mission.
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
Mission Failed
Game Over
You Lost
red X
buzzer visuals
danger warning
shame-based feedback
harsh red flash
```

Important:

```text
No XP deduction for retries.
Misses are retry opportunities, not failure moments.
```

---

## 21. Timeout / Soft Fade Animation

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
Mission Failed cue
Game Over cue
```

---

## 22. Hint Animation

### Purpose

Help the student locate the next correct mission target.

### Hint types:

```text
highlight correct mission category
enlarge next target
slow target spawn
reduce distractors
show objective reminder
reveal target briefly
highlight navigation path
show next sequence slot
reduce simultaneous targets
```

Visual treatment:

```text
warm gold hint glow
target ring highlight
brief objective reminder pulse
gentle guide sparkle
safe route highlight
```

Suggested copy:

```text
Look for the target that matches the mission.
Try this category.
Watch for the glowing target.
Follow the highlighted route.
```

Avoid:

```text
Easy Mode label
Bad Clicker Help
penalty warning
public assist label
remedial cue
```

Hints are private support tools.

---

## 23. Assist Setting Animation

Assist settings should never shame the student.

### Larger Targets

```text
increase target size
increase hit area
increase label container size
```

### Slower Targets

```text
increase target lifetime
increase spawn interval
reduce time pressure
```

### Simplified Mission

```text
reduce distractor complexity
show fewer categories
use simpler objective language
```

### Reduced Motion

```text
remove expanding scan rings
replace scan motion with static scan marker
replace pulses with object glow
reduce command burst motion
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

### Path Guidance

```text
highlight current route node
show next sequence slot
clarify safe navigation path
```

---

## 24. Reduced Motion Rules

Reduced Motion is required.

When enabled, disable or simplify:

```text
expanding scan rings
continuous target pulsing
large command bursts
animated route sweeps
holographic shimmer loops
particle-heavy star sparkles
large combo bursts
rapid navigation path animation
```

Replace with:

```text
static target ring
static scan marker
object glow
simple route highlight
small opacity change
static success border
static retry shimmer
clear icon states
```

Reduced Motion should not make the game harder.

---

## 25. High Contrast Rules

High Contrast should improve readability.

When enabled:

```text
increase mission target outlines
increase scan marker contrast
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

## 26. Pause / Resume Animation

### Pause

When paused:

```text
Shared Game Shell sets isPaused = true
pause spawn timers
pause target lifetimes
pause scan animations
pause navigation effects
freeze current target states
show shared pause modal
```

Visual treatment:

```text
scene dims slightly
targets freeze
navigation path pauses
shared pause modal appears
```

### Resume

When resumed:

```text
resume timers and animations safely
preserve current mission state
preserve active targets where appropriate
continue gameplay
```

Avoid:

```text
clearing active targets unexpectedly
resetting the mission
changing objective state unexpectedly
```

---

## 27. Reset / Replay / Next Mission Animation

### Reset Mission

```text
clear active targets
reset current mission stats
reset scan and navigation states
reload mission setup
```

Visual treatment:

```text
targets fade out
navigation path clears
scan markers return to neutral
objective panel remains or refreshes
```

### Replay Mission

```text
replay same educational objective and target set if product supports it
reset progress for that mission
preserve grade context
```

### Next Mission

```text
clear current mission state
load next grade-appropriate mission
show new objective reveal
```

---

## 28. Mission Complete Animation

### Purpose

Celebrate educational mission completion safely.

### Behavior

When mission objective is complete:

```text
stop target spawning
clear active targets
show safe mission-complete glow
show route complete pulse
show XP/streak update
transition to next mission or round summary
```

Visual treatment:

```text
small star sparkle
soft route completion glow
planet/star map brightens slightly
progress bar completes
```

Avoid:

```text
explosions
weapon victory blast
enemy defeat animation
fireworks overload
casino jackpot
coin/gem burst
public ranking jump
```

---

## 29. Summary Transition Animation

Summary display should be handled by XP / Round Summary System if available.

Before summary:

```text
stop spawn timers
finish or cancel scan/navigation animations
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

## 30. Performance Rules

Galaxy Click Command animation should remain lightweight.

Prioritize:

```text
responsive click feedback
clear target spawning
smooth target hover/focus
simple scan ring animation
simple planet/star selection state
simple navigation path highlighting
short command sequence updates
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
complex physics simulation
weapon systems
projectile systems
enemy AI
real orbital simulation
advanced procedural galaxy generation
expensive per-frame layout recalculation
```

Recommended implementation:

```text
state-driven visual classes
CSS transitions for UI states
small sprite/state swaps for target and node states
single lightweight scan ring transform if allowed
requestAnimationFrame only where necessary
clear timers on pause/unmount
reduced-motion conditional branch
high-contrast conditional branch
```

---

## 31. Suggested Animation Config

```ts
type GalaxyClickCommandAnimationConfig = {
  reducedMotion: boolean;
  highContrast: boolean;
  largerTargets: boolean;
  slowerTargets: boolean;
  simplifiedMission: boolean;
  targetHighlight: boolean;
  fewerTargets: boolean;
  touchFriendlyTargets: boolean;
  pathGuidance: boolean;

  enableTargetPulse: boolean;
  enableHoverGlow: boolean;
  enableClickBurst: boolean;
  enableSuccessPulse: boolean;
  enableRetryShimmer: boolean;
  enableScanRing: boolean;
  enablePlanetGlow: boolean;
  enableStarSparkle: boolean;
  enableNavigationPathAnimation: boolean;
  enableCommandSequenceAnimation: boolean;
  enableComboSparkle: boolean;

  readyRevealMs: number;
  missionSetupMs: number;
  objectiveRevealMs: number;
  targetSpawnMs: number;
  targetHoverMs: number;
  correctClickMs: number;
  scanActivationMs: number;
  navigationPathMs: number;
  commandSequenceMs: number;
  retryFeedbackMs: number;
  comboUpdateMs: number;
  missionCompleteMs: number;
  summaryTransitionMs: number;
};
```

Recommended default:

```ts
const galaxyClickCommandAnimationDefaults: GalaxyClickCommandAnimationConfig = {
  reducedMotion: false,
  highContrast: false,
  largerTargets: false,
  slowerTargets: false,
  simplifiedMission: false,
  targetHighlight: true,
  fewerTargets: false,
  touchFriendlyTargets: false,
  pathGuidance: false,

  enableTargetPulse: true,
  enableHoverGlow: true,
  enableClickBurst: true,
  enableSuccessPulse: true,
  enableRetryShimmer: true,
  enableScanRing: true,
  enablePlanetGlow: true,
  enableStarSparkle: true,
  enableNavigationPathAnimation: true,
  enableCommandSequenceAnimation: true,
  enableComboSparkle: true,

  readyRevealMs: 400,
  missionSetupMs: 500,
  objectiveRevealMs: 350,
  targetSpawnMs: 260,
  targetHoverMs: 120,
  correctClickMs: 250,
  scanActivationMs: 500,
  navigationPathMs: 600,
  commandSequenceMs: 450,
  retryFeedbackMs: 550,
  comboUpdateMs: 450,
  missionCompleteMs: 850,
  summaryTransitionMs: 700
};
```

Reduced-motion default:

```ts
const galaxyClickCommandReducedMotionConfig: GalaxyClickCommandAnimationConfig = {
  reducedMotion: true,
  highContrast: false,
  largerTargets: false,
  slowerTargets: false,
  simplifiedMission: false,
  targetHighlight: true,
  fewerTargets: false,
  touchFriendlyTargets: false,
  pathGuidance: false,

  enableTargetPulse: false,
  enableHoverGlow: true,
  enableClickBurst: false,
  enableSuccessPulse: true,
  enableRetryShimmer: false,
  enableScanRing: false,
  enablePlanetGlow: true,
  enableStarSparkle: false,
  enableNavigationPathAnimation: false,
  enableCommandSequenceAnimation: true,
  enableComboSparkle: false,

  readyRevealMs: 120,
  missionSetupMs: 160,
  objectiveRevealMs: 140,
  targetSpawnMs: 140,
  targetHoverMs: 80,
  correctClickMs: 150,
  scanActivationMs: 160,
  navigationPathMs: 180,
  commandSequenceMs: 180,
  retryFeedbackMs: 180,
  comboUpdateMs: 180,
  missionCompleteMs: 250,
  summaryTransitionMs: 180
};
```

---

## 32. Testing Checklist

### Ready / Setup

* [ ] Ready state appears calmly.
* [ ] Start Mission works.
* [ ] Mission setup renders galaxy command scene.
* [ ] Objective panel appears.
* [ ] Planet/star markers appear safely.
* [ ] Command sequence area appears when needed.
* [ ] No Keyboard Coach appears.
* [ ] No keyboard panel appears.

### Target Spawn

* [ ] Targets spawn dynamically.
* [ ] Target labels are rendered by code.
* [ ] Targets avoid critical UI.
* [ ] Mission rings are clear.
* [ ] Hover/focus state is visible.
* [ ] Target lifetime behavior works if enabled.
* [ ] Targets do not look like weapons, enemies, coins, or gems.

### Click Validation

* [ ] Correct clicks show success feedback.
* [ ] Incorrect clicks show gentle retry feedback.
* [ ] Empty clicks are handled safely.
* [ ] Wrong sequence order is handled gently.
* [ ] Timeout uses soft fade.
* [ ] Accuracy updates.
* [ ] Reaction time updates.
* [ ] Streak updates.
* [ ] Navigation chain updates.
* [ ] No XP is deducted for retries.

### Scan / Activation

* [ ] Correct click triggers safe scan or activation.
* [ ] Scan ring feels exploratory.
* [ ] Planet selection glow is clear.
* [ ] Star selection sparkle is clear.
* [ ] No laser beams appear.
* [ ] No missile trails appear.
* [ ] No explosions appear.
* [ ] No surveillance or combat scanning appears.

### Navigation / Sequence

* [ ] Correct route node activates.
* [ ] Navigation path highlights safely.
* [ ] Command sequence updates.
* [ ] Wrong sequence routes to gentle retry.
* [ ] Path guidance works or is safely stubbed.
* [ ] Routes look like exploration paths, not attack paths.

### Combo / Progress

* [ ] Navigation chain feedback appears after correct clicks.
* [ ] Mission progress updates.
* [ ] XP earned this round updates.
* [ ] Mission complete animation appears when objective is complete.
* [ ] Celebration does not use coins/gems/cash/loot.

### Assist / Accessibility

* [ ] Larger Targets works or is safely stubbed.
* [ ] Slower Targets works or is safely stubbed.
* [ ] Simplified Mission works or is safely stubbed.
* [ ] Reduced Motion works.
* [ ] Target Highlight works or is safely stubbed.
* [ ] Fewer Targets works or is safely stubbed.
* [ ] High Contrast works.
* [ ] Touch-Friendly Targets works or is safely stubbed.
* [ ] Practice Without Timer works or is safely stubbed.
* [ ] Path Guidance works or is safely stubbed.
* [ ] Assist settings do not shame the student.

### Pause / Reset / Replay

* [ ] Pause freezes target timers.
* [ ] Pause freezes scan animations.
* [ ] Pause freezes navigation animations.
* [ ] Resume restores gameplay safely.
* [ ] Reset clears active targets and restores neutral mission state.
* [ ] Replay mission works if supported.
* [ ] Next mission loads grade-appropriate objective.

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
* [ ] No laser weapons.
* [ ] No missiles.
* [ ] No explosions.
* [ ] No space battle.
* [ ] No enemy ships.
* [ ] No alien attacks.
* [ ] No crashing rockets.
* [ ] No danger signs.
* [ ] No harsh red failure UI.
* [ ] No scary black holes.
* [ ] No destructive planets.
* [ ] No military targeting reticles.
* [ ] No surveillance visuals.
* [ ] No hacker screens.
* [ ] No dark tactical war room.
* [ ] No Game Over failure screen.
* [ ] No shame-based feedback.
* [ ] No XP deduction for retries.
* [ ] No fixed educational answers baked into art.
* [ ] No fixed click targets baked into background.

---

## 33. Acceptance Criteria

Galaxy Click Command animation is acceptable when:

```text
dynamic mission targets are clear
click opportunities are readable
hover/focus states are visible
correct clicks feel satisfying
missed clicks feel recoverable
scan effects feel exploratory
planet/star selection is clear
navigation routes feel like exploration paths
sequence progress is understandable
combo/navigation-chain feedback is rewarding but not currency-like
mission progress is clear
reduced motion replaces scan expansion with static support
high contrast improves readability
pause/reset/replay behave predictably
shared systems are not duplicated
guardrails are preserved
```

---

## 34. Final Direction

Galaxy Click Command animation should feel like:

```text
a friendly galaxy navigation click-training game where correct educational clicks activate safe mission systems, scan planets and stars, and complete exploration routes.
```

It should not feel like:

```text
a space combat game, missile defense game, alien attack game, weapon targeting simulator, surveillance scanning tool, dark tactical war room, or punishment-based failure test.
```

Use animation to support **target recognition, click precision, reaction timing, visual scanning, safe mission activation, navigation sequencing, gentle retry, accessibility, and educational progress**.

```
```
