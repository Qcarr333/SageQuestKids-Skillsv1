````markdown
# Circuit Builder Lab Sound Notes

**Game:** Circuit Builder Lab  
**Module:** Sage Quest Kids – Skills  
**File:** `/assets/skills/circuit-builder-lab/sound-notes.md`

**Related Assets:**

```text
/assets/skills/circuit-builder-lab/background.png
/assets/skills/circuit-builder-lab/sprite-sheet.png
/assets/skills/circuit-builder-lab/ui-state-sheet.png
/assets/skills/circuit-builder-lab/interaction-state-diagram.png
/assets/skills/circuit-builder-lab/asset-manifest.md
/assets/skills/circuit-builder-lab/animation-notes.md
````

---

## 1. Purpose

This file defines sound and audio behavior for **Circuit Builder Lab**.

Circuit Builder Lab is a K–5 educational **circuit-building and troubleshooting game** where students:

```text
receive a limited or semi-randomized component inventory
drag wires, connector nodes, switches, bulbs, batteries, and power components onto a circuit board
snap components to compatible connector nodes or ports
build safe circuit paths
test power flow
observe which parts activate
troubleshoot open circuits
revise their circuit after gentle retry feedback
complete circuit goals
```

Sound should support the core loop:

```text
Build
→ Connect
→ Test Power
→ Observe Power Flow
→ Troubleshoot
→ Adjust
→ Solve
```

Sound must be optional. All critical feedback must also be visible.

---

## 2. Sound Philosophy

Circuit Builder Lab audio should feel:

```text
curious
inventive
scientific
safe
hands-on
organized
gentle
polished
playful
K–5 appropriate
```

It should not feel:

```text
dangerous
high-voltage
punishing
cyberpunk
hacker-like
combat-like
scary
chaotic
adult-engineering-heavy
failure-focused
casino-like
```

The sound identity should be:

```text
soft component clicks, friendly wire snaps, gentle connector chimes, safe power-flow hums, warm bulb glow tones, supportive open-circuit shimmers, and calm circuit-complete chimes.
```

---

## 3. Core Audio Rule

Every sound should clarify one of these moments:

```text
a component was selected
a component was picked up
a connector is compatible
a component snapped into place
a placement was blocked gently
the circuit is ready to test
power testing started
power is flowing
a node, switch, or bulb activated
power stopped at an open connector
the circuit was completed
the student should adjust and try again
a hint is active
the round completed
progress saved or will sync later
```

If a sound does not support understanding, keep it subtle or omit it.

---

## 4. Sound Must Be Optional

Circuit Builder Lab must respect:

```text
soundEnabled
global mute
Shared Game Shell sound toggle
Accessibility / Assist Controls sound setting
browser/device mute behavior
```

If sound is off:

```text
do not play gameplay sounds
do not play placement sounds
do not play connector sounds
do not play power-flow sounds
do not play success sounds
do not play retry sounds
do not play ambience
keep all visual feedback available
```

No important information should be audio-only.

---

## 5. System Ownership Rule

### Circuit Builder Lab owns

```text
component select sound
component drag start sound
connector highlight sound
connector snap sound
valid placement sound
blocked placement sound
inventory count update sound
Test Power start sound
power-flow sound
node powered sound
switch activation sound
bulb lit sound
open-circuit detected sound
circuit-complete sound
gentle retry sound
hint / guide sound
reset circuit sound
replay test sound
adjust circuit sound
optional electronics lab ambience
```

### Shared Game Shell owns

```text
pause sound if any
resume sound if any
navigation/back sound if any
sound toggle behavior
```

### Accessibility / Assist Controls owns

```text
assist toggle sound if any
preference saved sound if any
sound on/off setting
```

### XP / Round Summary System owns

```text
round summary reveal sound
XP progress sound
level progress sound
Play Again / Return to Gaming button sounds
save-status sound where applicable
```

### Supabase Progress Layer owns

```text
save result status
sync-later status
fail-soft save behavior
```

Important:

```text
Do not create duplicate shared sounds.
Do not show Keyboard Coach.
Do not show a keyboard panel.
Do not use harsh failure audio.
Do not use electric shock audio.
Do not use danger, fire, explosion, hacker, or combat audio.
```

---

## 6. Recommended Sound Palette

Use a light magical electronics maker-lab sound palette.

Recommended sound families:

```text
soft component click
gentle wire snap
friendly connector chime
quiet inventory tick
safe power-on hum
soft cyan current shimmer
warm bulb glow tone
light switch click
gentle open-circuit shimmer
calm circuit-complete chime
warm hint bell
soft reset tap
quiet replay sweep
safe electronics workshop ambience
```

Avoid:

```text
electric shock sounds
high-voltage buzz
danger alarms
sirens
warning buzzers
harsh failure stings
sad trombone
scary sparks
explosions
fire sounds
burning sounds
crash sounds
weapon sounds
laser weapon sounds
missile sounds
combat hits
hacker glitch sounds
cyber alarm sounds
cash register
coin pickup
gem sparkle
casino jackpot
slot machine
loot chest open
leaderboard fanfare
crowd roar
shame-based sounds
```

Circuit Builder Lab should not sound like a dangerous electrical simulator, casino, combat game, hacker room, or punishment-based test.

---

## 7. Volume Guidelines

All sounds should be soft and secondary to gameplay.

Recommended relative volumes:

```text
Background ambience: 4%–8%
Component select: 8%–14%
Drag start: 6%–12%
Connector highlight: 6%–10%
Connector snap: 12%–18%
Valid placement: 12%–18%
Blocked placement: 10%–16%
Inventory update: 6%–12%
Test Power start: 16%–24%
Power flow: 5%–10%
Node powered: 6%–12%
Switch activation: 10%–16%
Bulb lit: 16%–24%
Open circuit detected: 10%–16%
Circuit complete: 20%–30%
Gentle retry: 12%–18%
Hint / guide: 14%–22%
Reset / replay / adjust circuit: 10%–18%
Round complete: handled by shared XP / Round Summary System
Save status: handled by shared summary/save UI
```

Avoid sudden loud sounds.

No sound should startle the student.

---

## 8. Optional Background Ambience

### Purpose

Ambience can support the friendly electronics maker-lab setting.

### Suggested ambience

```text
very soft electronics workshop room tone
gentle safe power hum
quiet magical circuit shimmer
soft tabletop activity ambience
warm desk-lab tone
```

### Rules

Background ambience should:

```text
be optional
respect soundEnabled
loop smoothly if used
stay very quiet
not compete with feedback sounds
not imply danger, shock, high voltage, fire, explosions, cyberpunk hacking, or combat
```

### MVP Recommendation

Ambience can be omitted for MVP.

If used, keep it extremely subtle.

---

## 9. Component Selection Sound

### Purpose

Confirms that the student selected a component from the inventory.

### Suggested sound

```text
soft component click
gentle plastic tap
quiet inventory tick
```

Suggested hook:

```ts
playCircuitBuilderLabSound("component_select");
```

### Rules

Component selection should sound clear but not like success or failure.

Avoid:

```text
weapon pickup
power-up fanfare
loot pickup
coin/gem sound
```

---

## 10. Drag Start Sound

### Purpose

Confirms that a draggable component has been picked up.

### Suggested sound

```text
soft lift tap
tiny maker-lab click
gentle grab sound
```

Suggested hook:

```ts
playCircuitBuilderLabSound("drag_start");
```

### MVP Recommendation

Optional. Visual feedback may be enough.

### Avoid

```text
mechanical claw sound
heavy machinery sound
alarm or warning tone
electric shock sound
```

---

## 11. Connector Highlight Sound

### Purpose

Optionally confirms that a compatible connector is nearby.

### Suggested sound

```text
very soft connector ping
tiny cyan node chime
quiet magnetic cue
```

Suggested hook:

```ts
playCircuitBuilderLabSound("connector_highlight");
```

### Rules

Use sparingly. This sound should not spam while dragging.

### Avoid

```text
radar lock-on
combat targeting
danger ping
high-voltage buzz
```

---

## 12. Connector Snap Sound

### Purpose

Confirms that a wire endpoint or component port snapped to a compatible connector.

### Suggested sound

```text
friendly wire snap
soft magnetic click
gentle connector chime
```

Suggested hook:

```ts
playCircuitBuilderLabSound("connector_snap");
```

### Rules

This should be satisfying but small.

It confirms the connection, not final puzzle success.

### Avoid

```text
electric shock zap
laser connect sound
danger spark
jackpot sound
```

---

## 13. Valid Placement Sound

### Purpose

Confirms that a component was placed successfully on the board.

### Suggested sound

```text
soft placement tap
gentle board click
small component settle
```

Suggested hook:

```ts
playCircuitBuilderLabSound("placement_valid");
```

### Rules

This confirms placement, not circuit completion.

### Avoid

```text
coin pickup
major fanfare
leaderboard sound
combat lock-on
```

---

## 14. Blocked Placement Sound

### Purpose

Gently explains that the component cannot be placed there.

### Suggested sound

```text
soft lavender nudge
gentle blocked-placement shimmer
quiet “try elsewhere” tone
```

Suggested hook:

```ts
playCircuitBuilderLabSound("placement_blocked");
```

### Student-facing copy may say

```text
Try placing it on the circuit board.
Connect the wire to a glowing node.
That part needs a matching connector.
Leave the power and goal nodes open so the circuit can work.
```

### Rules

Blocked placement should not sound punitive.

### Avoid

```text
buzzer
alarm
red alert
failure sting
wrong-answer sound
shame cue
electric shock sound
```

Do not use audio that implies the student did something bad.

---

## 15. Inventory Count Update Sound

### Purpose

Confirms that a component count changed after placement, removal, or reset.

### Suggested sound

```text
quiet counter tick
soft tray click
tiny inventory tap
```

Suggested hook:

```ts
playCircuitBuilderLabSound("inventory_update");
```

### Rules

Use sparingly.

Do not play repeatedly if several counts update at once.

### Avoid

```text
cash register
coin counter
shop inventory sound
loot bag sound
```

---

## 16. Test Power Start Sound

### Purpose

Signals transition from building to testing.

### Suggested sound

```text
short safe power-on chime
soft cyan activation tone
gentle experiment begin tone
```

Suggested hook:

```ts
playCircuitBuilderLabSound("test_power_start");
```

### Rules

Test Power should feel exciting but calm.

Avoid:

```text
electric shock
danger alarm
high-voltage charge
combat start sound
weapon laser charging
explosion wind-up
```

---

## 17. Power Flow Sound

### Purpose

Optionally reinforces that power is moving through the circuit.

### Suggested sound

```text
soft cyan current shimmer
quiet flowing energy hum
gentle circuit pulse
```

Suggested hook:

```ts
playCircuitBuilderLabSound("power_flow");
```

### Rules

Keep it very soft and rate-limited.

For long paths, avoid looping loudly.

### Avoid

```text
high-voltage buzzing
scary electric crackle
dangerous arc sounds
laser beam sound
```

---

## 18. Node Powered Sound

### Purpose

Optional cue when power reaches a node.

### Suggested sound

```text
tiny node ping
soft connector chime
small activation tick
```

Suggested hook:

```ts
playCircuitBuilderLabSound("node_powered");
```

### Rules

Rate-limit heavily on larger circuits.

Consider only playing for important nodes or the first few nodes.

### Avoid

```text
rapid beeping
alarm pings
combat targeting
shock zaps
```

---

## 19. Switch Activation Sound

### Purpose

Confirms that a switch changed state or allowed power through.

### Suggested sound

```text
soft switch click
friendly lever tap
gentle circuit-open/circuit-close chime
```

Suggested hook:

```ts
playCircuitBuilderLabSound("switch_activation");
```

### Rules

Switches should sound safe and tactile.

### Avoid

```text
industrial breaker slam
high-voltage switch arc
danger crackle
weapon toggle sound
```

---

## 20. Bulb Lit Sound

### Purpose

Confirms that a bulb or output activated.

### Suggested sound

```text
warm bulb glow tone
soft golden chime
gentle light-on sparkle
```

Suggested hook:

```ts
playCircuitBuilderLabSound("bulb_lit");
```

### Rules

This may be slightly more rewarding than placement, but it should not sound like currency or a jackpot.

### Avoid

```text
bulb burst
glass break
fire ignition
coin sound
casino win
```

---

## 21. Open Circuit Detected Sound

### Purpose

Supports troubleshooting when power cannot reach the goal.

### Suggested sound

```text
soft open-circuit shimmer
gentle purple “pause here” tone
quiet incomplete-path cue
```

Suggested hook:

```ts
playCircuitBuilderLabSound("open_circuit_detected");
```

### Visual copy

```text
Almost — the circuit is still open.
Try connecting the glowing node.
Power stopped here. Add a wire to complete the path.
Check the switch and test again.
```

### Rules

Open circuit should sound like a helpful discovery, not a failure.

### Avoid

```text
wrong-answer buzzer
failure sting
Game Over sound
alarm
danger shock
sad trombone
```

Open circuits are troubleshooting opportunities, not failure moments.

---

## 22. Circuit Complete Sound

### Purpose

Confirms that the circuit solved the puzzle goal.

### Suggested sound

```text
calm circuit-complete chime
warm STEM success chord
soft bulb-and-connector sparkle
```

Suggested hook:

```ts
playCircuitBuilderLabSound("circuit_complete");
```

### Visual copy

```text
Circuit complete!
Your power path worked!
You lit the goal!
Great troubleshooting!
```

### Avoid

```text
jackpot
coin burst
cash register
loot reward
leaderboard fanfare
crowd roar
```

This is learning progress, not currency.

---

## 23. Gentle Retry Sound

### Purpose

Supports revision after an incomplete circuit.

### Suggested sound

```text
soft retry shimmer
gentle purple nudge
quiet “try again” tone
```

Suggested hook:

```ts
playCircuitBuilderLabSound("gentle_retry");
```

### Visual copy

```text
Almost — the circuit is still open.
Try connecting the glowing node.
Power stopped here. Add a wire to complete the path.
Check the switch and test again.
```

### Rules

Retry should be calm, non-punitive, and encouraging.

### Avoid

```text
wrong-answer buzzer
failure sting
Game Over sound
sad trombone
alarm
danger tone
electric shock
```

Retries should not deduct XP.

---

## 24. Hint / Guide Sound

### Purpose

Indicates private support.

### Suggested sound

```text
warm hint bell
soft guide chime
gentle gold sparkle
```

Suggested hook:

```ts
playCircuitBuilderLabSound("hint_guide");
```

### Hint examples

```text
Try connecting the glowing node.
Add a wire here to complete the path.
Check the switch and test again.
The goal lights when power reaches this node.
```

### Rules

Hint sound should be supportive and private.

### Avoid

```text
Easy Mode sound
Weak Mode cue
penalty sound
lower-score warning
public assist fanfare
```

---

## 25. Reset Circuit Sound

### Purpose

Confirms that the circuit was reset.

### Suggested sound

```text
soft reset tap
gentle tray refresh
quiet board clear tone
```

Suggested hook:

```ts
playCircuitBuilderLabSound("reset_circuit");
```

### Avoid

```text
failure reset sound
erasing-progress warning
alarm
destructive clear sound
```

Reset is part of experimentation.

---

## 26. Replay Test Sound

### Purpose

Confirms that the previous power test will replay.

### Suggested sound

```text
soft replay sweep
gentle current restart tap
quiet loopback chime
```

Suggested hook:

```ts
playCircuitBuilderLabSound("replay_test");
```

### Avoid

```text
loud rewind tape
glitch effect
hacker rewind
danger rewind
```

---

## 27. Adjust Circuit Sound

### Purpose

Confirms transition from Test Power back to editable Build Mode.

### Suggested sound

```text
soft return-to-build chime
gentle edit-ready tone
quiet adjust tap
```

Suggested hook:

```ts
playCircuitBuilderLabSound("adjust_circuit");
```

### Meaning

```text
Power test stops.
Power-flow animation clears.
Components become editable again.
```

---

## 28. Pause / Resume Sounds

Pause and resume should be owned by Shared Game Shell if already implemented.

### If Circuit Builder Lab needs local fallback

Pause sound:

```text
soft pause tap
quiet stillness tone
```

Resume sound:

```text
soft resume chime
gentle motion-ready tone
```

Suggested hooks:

```ts
playCircuitBuilderLabSound("pause");
playCircuitBuilderLabSound("resume");
```

Avoid duplicating Shared Game Shell sounds.

---

## 29. Round Complete Sound

Round completion should be handled by XP / Round Summary System if available.

If no shared sound exists, use:

```text
warm STEM success chime
soft circuit-complete chord
gentle maker-lab celebration tone
```

Suggested hook:

```ts
playCircuitBuilderLabSound("round_complete");
```

Avoid:

```text
jackpot
coin shower
loot chest
leaderboard fanfare
crowd applause pressure
```

---

## 30. Supabase Save / Sync Sounds

Save-status sounds should be handled by shared summary/save UI where possible.

Student-facing statuses:

```text
Progress saved.
Progress will sync when available.
```

### Progress saved

Suggested sound:

```text
soft confirmation chime
quiet check tone
```

### Sync later

Suggested sound:

```text
neutral cloud-sync tone
gentle soft notification
```

Avoid:

```text
database error sound
failure alarm
critical error alert
progress lost cue
```

Save failure is fail-soft and should not sound scary.

---

## 31. Sound Event Map

Recommended game-specific sound events:

```ts
type CircuitBuilderLabSoundEvent =
  | "component_select"
  | "drag_start"
  | "connector_highlight"
  | "connector_snap"
  | "placement_valid"
  | "placement_blocked"
  | "inventory_update"
  | "test_power_start"
  | "power_flow"
  | "node_powered"
  | "switch_activation"
  | "bulb_lit"
  | "open_circuit_detected"
  | "circuit_complete"
  | "gentle_retry"
  | "hint_guide"
  | "reset_circuit"
  | "replay_test"
  | "adjust_circuit"
  | "pause"
  | "resume"
  | "round_complete";
```

Optional future events:

```ts
type CircuitBuilderLabOptionalSoundEvent =
  | "target_highlight"
  | "valid_board_area_highlight"
  | "open_connector_highlight"
  | "missing_wire_gap_highlight"
  | "logic_gate_activated"
  | "sequence_step_complete"
  | "all_bulbs_lit"
  | "color_output_matched"
  | "shortest_path_bonus"
  | "extra_wire_added"
  | "component_removed"
  | "piece_returned_to_inventory";
```

---

## 32. Suggested Sound Config

```ts
type CircuitBuilderLabSoundConfig = {
  soundEnabled: boolean;
  ambienceEnabled: boolean;
  placementCueEnabled: boolean;
  connectorCueEnabled: boolean;
  powerFlowCueEnabled: boolean;
  successCueEnabled: boolean;
  retryCueEnabled: boolean;
  hintCueEnabled: boolean;

  volume: number;
  ambienceVolume: number;
  placementVolume: number;
  connectorVolume: number;
  powerFlowVolume: number;
  feedbackVolume: number;
  uiVolume: number;
};
```

Recommended default:

```ts
const circuitBuilderLabSoundDefaults: CircuitBuilderLabSoundConfig = {
  soundEnabled: true,
  ambienceEnabled: false,
  placementCueEnabled: true,
  connectorCueEnabled: true,
  powerFlowCueEnabled: true,
  successCueEnabled: true,
  retryCueEnabled: true,
  hintCueEnabled: true,

  volume: 0.45,
  ambienceVolume: 0.05,
  placementVolume: 0.16,
  connectorVolume: 0.15,
  powerFlowVolume: 0.08,
  feedbackVolume: 0.26,
  uiVolume: 0.18
};
```

---

## 33. Suggested Sound Definitions

```ts
type CircuitBuilderLabSoundDefinition = {
  id: CircuitBuilderLabSoundEvent;
  description: string;
  category: "placement" | "connector" | "power" | "feedback" | "ui" | "ambient";
  volume: number;
  maxDurationMs: number;
  canOverlap: boolean;
  respectsMute: boolean;
};
```

Example:

```ts
const circuitBuilderLabSoundDefinitions: CircuitBuilderLabSoundDefinition[] = [
  {
    id: "component_select",
    description: "Soft inventory tap confirming a component was selected.",
    category: "placement",
    volume: 0.12,
    maxDurationMs: 220,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "connector_snap",
    description: "Friendly magnetic snap confirming a component connected to a compatible node.",
    category: "connector",
    volume: 0.16,
    maxDurationMs: 280,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "placement_valid",
    description: "Gentle placement tap confirming a component was placed successfully.",
    category: "placement",
    volume: 0.16,
    maxDurationMs: 280,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "placement_blocked",
    description: "Soft nudge for blocked placement or incompatible connector placement.",
    category: "placement",
    volume: 0.14,
    maxDurationMs: 350,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "test_power_start",
    description: "Short safe power-on chime when the power test begins.",
    category: "power",
    volume: 0.2,
    maxDurationMs: 500,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "bulb_lit",
    description: "Warm glow tone when a bulb or output activates.",
    category: "feedback",
    volume: 0.22,
    maxDurationMs: 500,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "open_circuit_detected",
    description: "Soft troubleshooting shimmer indicating where power stopped.",
    category: "feedback",
    volume: 0.15,
    maxDurationMs: 450,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "circuit_complete",
    description: "Calm circuit-complete chime when the puzzle goal is solved.",
    category: "feedback",
    volume: 0.28,
    maxDurationMs: 750,
    canOverlap: false,
    respectsMute: true
  },
  {
    id: "gentle_retry",
    description: "Supportive retry shimmer for incomplete circuits.",
    category: "feedback",
    volume: 0.16,
    maxDurationMs: 450,
    canOverlap: false,
    respectsMute: true
  }
];
```

---

## 34. Overlap / Spam Prevention

Circuit-building games can create too many small sounds.

Rules:

```text
component_select should not spam when tapping the same item repeatedly
drag_start should play once per drag
connector_highlight should be very limited or silent by default
connector_snap should play once per committed snap
placement_valid should play once per committed placement
placement_blocked should be cooldown-limited
inventory_update should not play for every visual count frame
test_power_start should play once per test
power_flow should be soft, optional, and loop-limited
node_powered should be heavily rate-limited
switch_activation should play once per switch change
bulb_lit should play once per output activation
open_circuit_detected should play once per failed test
circuit_complete should not overlap with round_complete if too close
gentle_retry should play once per failed attempt
hint_guide should not spam if hint is tapped repeatedly
pause/resume should not duplicate shared shell sounds
round_complete should not duplicate shared summary sounds
```

Recommended cooldowns:

```ts
const circuitBuilderLabSoundCooldowns = {
  component_select: 160,
  drag_start: 250,
  connector_highlight: 700,
  connector_snap: 250,
  placement_valid: 250,
  placement_blocked: 700,
  inventory_update: 300,
  test_power_start: 800,
  power_flow: 1200,
  node_powered: 350,
  switch_activation: 350,
  bulb_lit: 700,
  open_circuit_detected: 1000,
  circuit_complete: 1000,
  gentle_retry: 1000,
  hint_guide: 900,
  reset_circuit: 600,
  replay_test: 700,
  adjust_circuit: 600,
  pause: 300,
  resume: 300,
  round_complete: 1200
};
```

---

## 35. Accessibility Rules

Sound must support accessibility.

Requirements:

```text
sound is optional
visual feedback mirrors sound feedback
mute state is respected
no critical state is audio-only
no harsh failure sounds
no shame-based sounds
no scary sounds
no electric shock sounds
no high-voltage sounds
no fire/explosion sounds
no combat sounds
no casino sounds
no rapid repeated audio
```

For students with sound off:

```text
component selection must still be visually clear
connector snapping must still be visually clear
placement validation must still be visually clear
Test Power must still be visually clear
power flow must still be visually clear
open-circuit troubleshooting must still be visually clear
hints must still be visually clear
round completion must still show visual summary
save status must still show text
```

---

## 36. Reduced Motion and Sound

Reduced Motion primarily affects visuals, but sound should also avoid implying intense movement.

When Reduced Motion is on:

```text
avoid rapid repeated node sounds
avoid looping power-flow sounds
avoid connector highlight spam
avoid long shimmer loops
avoid audio tied to removed particles
keep sounds short and clean
```

Reduced Motion should not automatically mute sound.

Sound On/Off remains controlled separately.

---

## 37. High Contrast and Sound

High Contrast does not require a different sound set.

However:

```text
all high-contrast feedback must remain visible without sound
sound may reinforce but never replace visual state
```

---

## 38. Grade-Level Audio Behavior

### K–2

Sounds may be:

```text
slightly warmer
slightly clearer
more playful but still calm
more obvious placement confirmation
gentler retry cue
```

Avoid too many sounds.

### 3rd–5th

Sounds should be:

```text
cleaner
less babyish
less frequent
more polished
more focused on state confirmation
```

Older students should not feel like the audio is made only for very young children.

---

## 39. Sound Behavior by Game Mode

### Build Mode

Sound is mostly:

```text
component selection
drag start
connector highlight
connector snap
placement valid
placement blocked
inventory update
reset/adjust controls
```

Avoid power-flow sounds because power testing is not active.

### Test Power Mode

Sound may include:

```text
test power start
soft power-flow shimmer
node powered cue
switch activation
bulb lit
open circuit detected
circuit complete
```

Avoid dangerous shock, high-voltage, scary spark, or combat laser sounds.

### Adjust Circuit Mode

Sound may include:

```text
adjust circuit chime
component removal sound
connector snap
placement validation
hint/guide
```

Adjusting should feel like helpful troubleshooting, not a penalty.

---

## 40. Open Circuit Sound Behavior

When power cannot reach the goal:

```text
play open_circuit_detected or gentle_retry
show where power stopped
highlight open connector
show supportive copy
offer Hint / Adjust Circuit / Reset / Replay
return to Build Mode or Adjust Circuit mode
```

Do not play:

```text
alarm
buzzer
wrong sound
danger sound
electric shock
failure sting
```

This is a troubleshooting moment, not a punishment.

---

## 41. Implementation Notes for Codex

Codex should:

```text
reuse existing shared sound/mute helper if available
avoid creating a separate sound architecture
route sound through shared settings
keep sounds short and optional
prevent node/power-flow sound spam
coordinate with Shared Game Shell
avoid duplicate pause/summary/save sounds
respect Accessibility / Assist Controls
hide raw save errors
avoid harsh error sounds
```

Suggested helper shape:

```ts
function playCircuitBuilderLabSound(event: CircuitBuilderLabSoundEvent): void {
  if (!soundEnabled) return;
  // Use shared sound helper if available.
}
```

Do not block circuit validation or power-flow animation on audio playback.

---

## 42. Testing Checklist

### Sound Toggle

* [ ] Sound toggle disables Circuit Builder Lab sounds.
* [ ] Global mute disables Circuit Builder Lab sounds.
* [ ] Visual feedback still works with sound off.
* [ ] No sound plays while muted.

### Build / Placement

* [ ] Component select sound is soft.
* [ ] Drag start sound does not spam.
* [ ] Connector highlight sound is subtle or disabled by default.
* [ ] Connector snap sound is friendly.
* [ ] Valid placement sound is small and satisfying.
* [ ] Blocked placement sound is gentle.
* [ ] Inventory count update does not sound like currency.

### Test Power

* [ ] Test Power start sound is calm.
* [ ] Power-flow sound is optional and soft.
* [ ] Node powered sounds are rate-limited.
* [ ] Switch activation sound is safe.
* [ ] Bulb lit sound is warm and non-explosive.
* [ ] Open-circuit sound is supportive, not punitive.
* [ ] No electric shock sounds play.
* [ ] No high-voltage sounds play.

### Success / Retry

* [ ] Circuit complete sound is positive but not jackpot-like.
* [ ] Gentle retry sound is supportive, not punitive.
* [ ] Hint sound feels private and supportive.
* [ ] Reset/replay/adjust circuit sounds support experimentation.

### Shared Systems

* [ ] Shared Game Shell owns pause/resume if available.
* [ ] XP / Round Summary System owns round complete if available.
* [ ] Supabase/summary UI owns save-status sounds if available.
* [ ] Circuit Builder Lab does not duplicate shared sounds.

### Accessibility

* [ ] No critical feedback is audio-only.
* [ ] Reduced Motion does not create sound conflicts.
* [ ] High Contrast does not depend on sound.
* [ ] Sound off mode remains fully playable.
* [ ] Assist settings do not trigger penalty sounds.

### Guardrails

* [ ] No electric shock sounds.
* [ ] No high-voltage buzz.
* [ ] No danger alarms.
* [ ] No sirens.
* [ ] No scary sparks.
* [ ] No explosions.
* [ ] No fire sounds.
* [ ] No burning sounds.
* [ ] No crash sounds.
* [ ] No harsh buzzers.
* [ ] No failure stings.
* [ ] No sad trombone.
* [ ] No weapon sounds.
* [ ] No laser weapon sounds.
* [ ] No missile sounds.
* [ ] No combat sounds.
* [ ] No hacker glitch sounds.
* [ ] No cyber alarm sounds.
* [ ] No cash register.
* [ ] No coin sounds.
* [ ] No gem sounds.
* [ ] No casino sounds.
* [ ] No jackpot sounds.
* [ ] No slot-machine sounds.
* [ ] No loot chest sounds.
* [ ] No leaderboard fanfare.
* [ ] No crowd pressure.
* [ ] No shame-based audio.

---

## 43. Acceptance Criteria

Circuit Builder Lab sound design is acceptable when:

```text
sound is optional
sound respects mute and soundEnabled
component selection is gently confirmed
connector snapping is gently confirmed
placement is gently confirmed
blocked placement is supportive
Test Power has a calm activation cue
power-flow sounds are soft and rate-limited
open-circuit sounds feel like troubleshooting, not failure
bulb/output activation is warm and safe
circuit-complete sounds positive but not casino-like
retry sounds supportive and non-punitive
hints sound private and helpful
shared systems are not duplicated
no electric shock/high-voltage/fire/explosion sounds are used
no combat/scary/casino/shame sounds are used
game remains fully playable without sound
```

---

## 44. Final Direction

Circuit Builder Lab sound should feel like:

```text
soft component clicks, friendly wire snaps, gentle connector chimes, safe power-flow hums, warm bulb glow tones, supportive open-circuit shimmers, and calm circuit-complete chimes.
```

It should not feel like:

```text
a high-voltage simulator, hacker terminal, combat laser puzzle, scary electricity scene, adult electrical dashboard, casino reward loop, or punishment-based failure test.
```

Use sound to support **component placement, connector snapping, power-flow clarity, open-circuit troubleshooting, circuit-complete success, gentle retry, accessibility, and the build-connect-test-revise loop**.

```
```
