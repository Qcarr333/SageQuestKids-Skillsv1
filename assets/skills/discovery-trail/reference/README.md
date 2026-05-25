Below is the **Discovery Trails Cloudy MVP `/reference/README.md`**.

````markdown
# Discovery Trails — Reference README

Skill module: `Sage Quest Kids Skills`  
Game: `Discovery Trails`  
Mode: `Cloudy MVP`  
Primary mascot: Phoenix guide  
Primary player marker: expedition token / map marker  
Core loop: hidden trail → narrated prompt → highlighted lowercase target → typed answer → cloud reveal → progress update

---

## 1. Purpose

This `/reference/README.md` documents the visual, interaction, animation, sound, and implementation reference files for **Discovery Trails**.

Discovery Trails is a K–5 educational adventure typing game where students explore a fixed branching trail map hidden under soft clouds. Students reveal the trail by reading story events, hearing narrated prompts, typing lowercase responses, and solving safe environment challenges.

Cloudy MVP is built around a fixed map and cloud reveal layer, not procedural generation. The main map diagram defines the fixed-map reveal loop, current node behavior, route reveal, token movement, and safe reroute handling. :contentReference[oaicite:0]{index=0}

---

## 2. Cloudy MVP Product Definition

Cloudy MVP means:

```text
start point is visible
goal is visible or softly clouded
unknown paths are hidden by clouds
current node is revealed
only available next choices are revealed
correct typed responses clear clouds
event solutions open routes
wrong/partial responses trigger support, not punishment
read-aloud is supported
target answers display lowercase
input validates case-insensitively
progress is educational mastery, not currency
````

The student should feel like they are safely discovering the trail one step at a time.

---

## 3. Canonical File List

### Visual Assets

```text
/assets/skills/discovery-trails/background.png
/assets/skills/discovery-trails/sprite-sheet-expedition-icons.png
/assets/skills/discovery-trails/sprite-sheet-environment-events.png
/assets/skills/discovery-trails/sprite-sheet-choice-prompts.png
/assets/skills/discovery-trails/sprite-sheet-feedback-effects.png
/assets/skills/discovery-trails/sprite-sheet-expedition-mascot-phoenix.png
/assets/skills/discovery-trails/sprite-sheet-cloud-reveal-effects.png
```

### UI-State Sheets

```text
/assets/skills/discovery-trails/ui-state-sheet.png
/assets/skills/discovery-trails/ui-state-sheet-choice-typing.png
/assets/skills/discovery-trails/ui-state-sheet-progress-summary.png
```

### Interaction-State Diagrams

```text
/assets/skills/discovery-trails/interaction-state-diagram.png
/assets/skills/discovery-trails/interaction-state-diagram-choice-typing.png
/assets/skills/discovery-trails/interaction-state-diagram-progress-summary.png
```

### Documentation

```text
/assets/skills/discovery-trails/asset-manifest.md
/assets/skills/discovery-trails/animation-notes.md
/assets/skills/discovery-trails/sound-notes.md
/assets/skills/discovery-trails/reference/README.md
```

---

## 4. Primary Gameplay Flow

The expected student flow is:

```text
1. Student enters Discovery Trails.
2. Start node is visible.
3. Goal is visible or softly clouded.
4. Unknown paths remain covered by clouds.
5. Student sees the current revealed node.
6. A narrated event or choice prompt appears.
7. Target answer is highlighted in lowercase.
8. Student types the response.
9. Keyboard Coach supports typing if enabled.
10. Input is normalized internally.
11. Accepted answer resolves event or route.
12. Cloud clears.
13. New path or node is revealed.
14. Expedition token moves forward.
15. Progress updates privately.
16. Student continues until reaching the goal.
17. Summary, save, replay, continue, or return options appear.
```

The choice/typing engine owns prompt loading, read-aloud, target highlight, Keyboard Coach handoff, validation, hints, wrong/partial support, and accepted-answer handoff to the Map Engine. 

---

## 5. Canonical Mascot

Primary mascot:

```text
/assets/skills/discovery-trails/sprite-sheet-expedition-mascot-phoenix.png
```

The Phoenix guide is used for:

```text
onboarding
prompt support
read-aloud support
hint support
accepted-answer encouragement
milestone celebration
journey-complete celebration
save confirmation
sync-later reassurance
replay/continue prompts
Healthy Play reminder
```

Important rule:

```text
The Phoenix is a guide, not the player marker.
```

The player position is represented by an expedition token / map marker.

Archived alternate mascot sheets may exist for reference only:

```text
/assets/skills/discovery-trails/sprite-sheet-expedition-mascot.png
/assets/skills/discovery-trails/sprite-sheet-expedition-mascot-fox.png
/assets/skills/discovery-trails/sprite-sheet-expedition-mascot-turtle.png
/assets/skills/discovery-trails/sprite-sheet-expedition-mascot-kid-safe.png
```

---

## 6. Map + Reveal Rules

Discovery Trails uses a fixed branching map.

The map should include:

```text
nodes
paths
event stops
branch choices
milestones
goal node
clouded areas
revealed areas
completed areas
```

Each map state should know:

```text
currentNodeId
revealedNodeIds
revealedPathIds
completedNodeIds
completedEventIds
availableChoiceIds
cloudedNodeIds
cloudedPathIds
journeyStatus
saveStatus
```

Do not build the MVP as:

```text
procedural map generation
random world generator
inventory survival simulation
open-world route planner
Oregon Trail clone
```

---

## 7. Choice + Typing Rules

All visible target answers should display lowercase.

Examples of dynamic target answers:

```text
bridge
water
boat
camp
signal
map
follow the river
build a bridge
take the safe path
```

Do not bake these words into art assets.

Input should normalize internally:

```ts
function normalizeDiscoveryInput(input: string): string {
  return input.trim().replace(/\s+/g, " ").toLowerCase();
}
```

So:

```text
Bridge
BRIDGE
bridge
```

all compare as:

```text
bridge
```

Validation outcomes:

```text
accepted
partial
close
wrong
blank
needsHint
```

Wrong and partial answers should:

```text
keep the current node revealed
keep the prompt active
not reveal new paths
offer hint support
keep read-aloud replay available
keep Keyboard Coach support available
avoid shame/failure language
```

---

## 8. Read-Aloud Rules

Read-aloud is a valid learning support.

Read-aloud should:

```text
narrate prompt text
support younger students
highlight the target area visually
preserve typed input if replayed
be tracked privately
never reduce score
never be called Easy Mode
```

Read-aloud states:

```text
idle
playing
replay
hint_read_aloud
complete
```

Narration should duck ambient audio so speech remains clear.

---

## 9. Keyboard Coach Rules

Keyboard Coach supports typing and should be treated as valid learning support.

Use the shared Keyboard Coach system.

Do not create:

```text
duplicate keyboard panels
separate keyboard overlays
custom keyboard clones inside Discovery Trails
```

Keyboard Coach should receive a target key sequence from the Choice/Typing Engine and return to neutral after prompt completion.

---

## 10. Progress + Summary Rules

Progress represents educational mastery, not currency.

Progress includes:

```text
revealed trail percentage
completed stops
completed environment events
typing growth
vocabulary progress
comprehension progress
hint usage
read-aloud usage
Keyboard Coach usage
journey completion
```

Progress does not include:

```text
coins
gems
cash
wallet balance
store currency
loot
treasure
leaderboard ranking
public comparison
```

The progress-summary engine owns progress updates, support usage tracking, XP/shared progress handoff, save success, sync-later, replay, continue, return, Healthy Play, and parent/teacher snapshot behavior. 

---

## 11. Save + Sync Rules

Save states:

```text
idle
saving
saved
sync_later
retrying
failed_soft
```

If save fails:

```text
preserve local progress
queue sync-later
show calm sync-later state
allow replay / continue / return
do not show raw backend errors
do not show database errors
do not scare the student
```

Save behavior should always be fail-soft.

---

## 12. Replay / Continue / Return Rules

### Replay Journey

Replay should feel exploratory.

Use replay for:

```text
same trail replay
alternate path exploration
typing performance practice
fewer-hint practice
```

Do not frame replay as punishment.

### Continue Journey / Next Trail

Continue should:

```text
select next fixed trail configuration
prepare new cloud-covered route preview
carry forward shared progress context
send new start state to Map Engine
```

### Return to Gaming

Return should:

```text
ensure save or sync-later queue is complete
preserve progress
unmount Discovery Trails route
return to shared Gaming hub
```

Do not duplicate the global Gaming hub UI.

---

## 13. Healthy Play Rules

Healthy Play should be calm, optional, and supportive.

Use for:

```text
session threshold
post-journey reminder
student break prompt
continue-later option
```

Avoid:

```text
alarms
countdowns
guilt language
danger styling
punishment
urgency
```

---

## 14. Animation Reference

Primary animation goals:

```text
clouds hide the unknown
current choices are clear
accepted answers reveal the trail
token moves forward
progress updates privately
hints feel supportive
save feels safe
summary celebrates mastery
```

Required Cloudy MVP animation categories:

```text
cloud cover / cloud reveal
current node highlight
available path reveal
expedition token movement
event completion transition
accepted answer glow
hint reveal
wrong/partial support nudge
read-aloud active indicator
Keyboard Coach handoff motion
save success / sync-later state
reduced-motion alternatives
high-contrast static equivalents
```

Reduced Motion should use:

```text
static cloud reveal boundary
static node outline
static path outline
static target highlight
static accepted outline
static hint glow
static save/progress icon
```

High Contrast should use:

```text
thick outlines
pattern-supported cloud overlays
icon-supported active states
high-contrast typing field
high-contrast target highlight
high-contrast completed/incomplete nodes
```

---

## 15. Sound Reference

Discovery Trails should sound like:

```text
gentle educational adventure map
safe storybook expedition
supportive typing coach
magical cloud-reveal journey
calm progress celebration
```

Required sound categories:

```text
ambient loop
UI tap sounds
read-aloud start/end
target highlight cue
typing input sounds
Keyboard Coach support sounds
accepted answer feedback
partial/wrong support feedback
hint reveal sounds
cloud reveal sounds
route reveal sounds
token movement sounds
environment event resolution sounds
milestone sounds
journey complete sounds
progress summary sounds
save success sounds
sync-later sounds
replay/continue/return sounds
Healthy Play sounds
```

Avoid:

```text
buzzers
alarms
danger sounds
combat sounds
casino sounds
cash register sounds
failure stingers
leaderboard fanfare
survival hardship audio
```

---

## 16. Accessibility Requirements

Discovery Trails should support:

```text
Reduced Motion
High Contrast
larger prompts
read-aloud
read-aloud replay
Keyboard Coach always visible
extra hints
slower pacing
sound effects toggle
ambient toggle
narration toggle
```

Accessibility must not:

```text
reduce progress
label the student as needing Easy Mode
create public support indicators
penalize hint usage
penalize read-aloud usage
penalize Keyboard Coach usage
```

---

## 17. Suggested Data Models

### DiscoveryTrailSession

```ts
type DiscoveryTrailSession = {
  sessionId: string;
  journeyId: string;
  currentNodeId: string;
  revealedNodeIds: string[];
  revealedPathIds: string[];
  completedNodeIds: string[];
  completedEventIds: string[];
  availableChoiceIds: string[];
  cloudedNodeIds: string[];
  cloudedPathIds: string[];
  journeyStatus: "not_started" | "in_progress" | "complete" | "exited";
  supportSettings: DiscoverySupportSettings;
  hintUsageCount: number;
  readAloudUsageCount: number;
  keyboardCoachUsageCount: number;
  typedResponsesCompleted: number;
  saveStatus: "idle" | "saving" | "saved" | "sync_later" | "retrying" | "failed_soft";
};
```

### DiscoveryTrailNode

```ts
type DiscoveryTrailNode = {
  id: string;
  type: "start" | "road" | "branch_choice" | "environment_event" | "milestone" | "goal";
  environment?:
    | "forest"
    | "river"
    | "cave"
    | "desert"
    | "mountain"
    | "ocean"
    | "jungle"
    | "ruins"
    | "observatory";
  position: { x: number; y: number };
  eventId?: string;
  revealed: boolean;
  available: boolean;
  completed: boolean;
};
```

### DiscoveryTrailPath

```ts
type DiscoveryTrailPath = {
  id: string;
  fromNodeId: string;
  toNodeId: string;
  revealed: boolean;
  available: boolean;
  completed: boolean;
  clouded: boolean;
};
```

### DiscoveryPromptState

```ts
type DiscoveryPromptState = {
  promptId: string;
  promptType:
    | "direction_choice"
    | "visual_choice"
    | "environment_event"
    | "tool_resource"
    | "vocabulary_prompt"
    | "comprehension_prompt"
    | "multi_word_phrase";
  nodeId: string;
  eventId?: string;
  selectedChoiceId?: string;
  targetAnswerId: string;
  displayTargetLowercase: string;
  rawInput: string;
  normalizedInput: string;
  typedProgress: number;
  validationStatus:
    | "idle"
    | "typing"
    | "partial"
    | "close"
    | "accepted"
    | "needsHint"
    | "wrong"
    | "blank";
  hintLevel: number;
  narrationStatus: "idle" | "playing" | "paused" | "complete";
  keyboardCoachStatus: "hidden" | "idle" | "active" | "complete";
  supportSettings: DiscoverySupportSettings;
};
```

---

## 18. Implementation Notes

### MVP Build Priority

Build in this order:

```text
1. Fixed map data model
2. Cloud visibility state
3. Current node routing
4. Story/event prompt rendering
5. Lowercase target display
6. Input normalization and validation
7. Read-aloud support
8. Keyboard Coach handoff
9. Accepted answer → route reveal
10. Wrong/partial → hint support
11. Expedition token movement
12. Progress update
13. Save/sync-later
14. Round summary
15. Replay / continue / return
16. Reduced Motion / High Contrast variants
```

### Core Engine Boundaries

```text
Map Engine:
fixed map, nodes, paths, cloud reveal, token movement

Choice/Typing Engine:
prompt, narration, target highlight, typing input, validation, hints

Progress/Summary Engine:
progress, support usage, summary, XP handoff, save/sync, replay/continue/return
```

---

## 19. Guardrails

Do not include:

```text
coins
gems
cash
wallet
store
shop
loot
treasure chest
leaderboard
ranking
public comparison
chat
messaging
combat
weapons
enemies
harsh red failure
Wrong!/Failure!/Game Over language
shame feedback
support penalties
read-aloud penalties
hint penalties
Keyboard Coach penalties
raw backend errors
database errors
Oregon Trail wagon imagery
pioneer/frontier historical setting
oxen
covered wagons
starvation/disease/injury/death imagery
survival horror
```

Do not duplicate:

```text
Shared Game Shell top bar
Keyboard Coach system
assist panel
round summary system
progress/profile/auth system
Gaming hub
```

---

## 20. Final Experience Target

Discovery Trails Cloudy MVP should feel like:

```text
A calm hidden-trail educational adventure where students reveal a cloud-covered map by listening, reading, typing lowercase answers, solving safe environment events, receiving supportive hints, and building private educational mastery.
```

The student should experience:

```text
I can see where I am.
I know what to do next.
I can listen if I need help.
The target answer is clear.
Keyboard Coach helps me type.
My answer opens the trail.
Hints help me keep going.
The Phoenix is cheering me on.
My progress is safe.
I can replay, continue, or return later.
```

```
```
