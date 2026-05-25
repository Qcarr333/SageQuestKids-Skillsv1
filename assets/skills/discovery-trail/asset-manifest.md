Below is the **Discovery Trails Cloudy MVP asset manifest**.

````markdown
# Discovery Trails — Asset Manifest

Skill module: `Sage Quest Kids Skills`  
Game: `Discovery Trails`  
Mode: `Cloudy MVP`  
Primary mascot: Phoenix guide  
Primary interaction: narrated prompt → highlighted lowercase target → typing response → cloud/path reveal  
Primary player marker: expedition token / map marker, not the mascot

---

## 1. Core Visual Identity

Discovery Trails is a calm educational adventure typing game where students reveal a fixed hidden trail map by reading, listening, typing lowercase responses, and solving safe environment events.

The game uses:
- soft cloud/fog reveal visuals
- fixed map progression
- route nodes and event stops
- Phoenix guide support
- lowercase typed responses
- read-aloud narration
- Keyboard Coach support
- private progress and mastery feedback

Cloudy MVP should remain a fixed-map reveal system, not a procedural map generator. The main interaction diagrams define the fixed map/reveal engine, choice/typing/narration engine, and progress/summary/save engine. :contentReference[oaicite:0]{index=0} :contentReference[oaicite:1]{index=1} :contentReference[oaicite:2]{index=2}

---

## 2. Background Asset

### Main Background

```text
/assets/skills/discovery-trails/background.png
````

Purpose:

* Main reusable Discovery Trails world background.
* Hybrid view between illustrated expedition map and active adventure scene.
* Supports Cloudy MVP cloud overlay and route reveal.

Use for:

* main map play state
* current node view
* revealed path areas
* cloud-covered map states
* goal reveal states
* replay/continue journey previews

Requirements:

* no readable baked text
* no Oregon Trail wagon imagery
* no pioneer/frontier historical setting
* no baked answer words
* leaves room for top Shared Game Shell, story panel, Keyboard Coach, and progress UI

---

## 3. Sprite Sheets

### 3.1 Expedition Icons

```text
/assets/skills/discovery-trails/sprite-sheet-expedition-icons.png
```

Purpose:
Reusable map, route, node, progress, and journey-marker icons.

Contains:

* expedition token / player marker
* current node marker
* completed node marker
* start marker
* goal marker
* milestone marker
* revealed path icon
* clouded path icon
* route branch icon
* environment badge icons
* hint/read-aloud/Keyboard Coach compact icons

Use for:

* main map UI
* progress tracker
* round summary
* interaction diagrams
* route reveal states

Notes:

* This is where the player-position marker should come from.
* Phoenix mascot should not be used as the player marker.

---

### 3.2 Environment Events

```text
/assets/skills/discovery-trails/sprite-sheet-environment-events.png
```

Purpose:
Reusable event-stop objects and environment challenge visuals.

Contains:

* river crossing
* broken bridge / repaired bridge concept
* cave clue
* desert route marker
* snowy path
* ocean/island route
* jungle path
* hidden ruins
* observatory/science station
* camp/rest event
* clue objects
* safe path / route-open visuals

Use for:

* environment event node
* event prompt panel clue image
* event completion state
* route reveal after solving event

Notes:

* Event objects should visually support typed solutions.
* Actual answer words must be dynamic in code.

---

### 3.3 Choice Prompts

```text
/assets/skills/discovery-trails/sprite-sheet-choice-prompts.png
```

Purpose:
Reusable prompt, card, typing, hint, and choice UI pieces.

Contains:

* story/event card frames
* prompt containers
* lowercase answer blocks
* highlighted target placeholder strips
* blank choice cards
* route-choice cards
* vocabulary prompt cards
* comprehension prompt cards
* hint reveal frames
* read-aloud prompt accents
* Keyboard Coach handoff chips
* accepted/retry prompt states
* reduced-motion/high-contrast prompt variants

Use for:

* narrated event prompt state
* target word highlight state
* lowercase typing state
* direction choice typing
* vocabulary prompts
* comprehension prompts
* hint reveal
* accepted answer state

Notes:

* No readable answer text should be baked into any prompt asset.
* Prompt copy, target words, answer words, and button text are dynamic.

---

### 3.4 Feedback Effects

```text
/assets/skills/discovery-trails/sprite-sheet-feedback-effects.png
```

Purpose:
General supportive feedback effects for accepted answers, hints, route progress, save feedback, and calm retry states.

Contains:

* accepted answer glow
* soft success sparkle
* clue discovered shimmer
* route opened effect
* supportive retry shimmer
* hint available glow
* save success glow
* sync-later shimmer
* Healthy Play calm glow
* typing-flow glow
* reduced-motion/static variants
* high-contrast variants

Use for:

* accepted typed response
* event completion
* clue discovery
* route reveal
* hint reveal
* save/sync feedback
* Healthy Play reminder

Notes:

* No jackpot/casino reward effects.
* No harsh failure effects.
* No coins, gems, cash, loot, or treasure styling.

---

### 3.5 Phoenix Mascot

```text
/assets/skills/discovery-trails/sprite-sheet-expedition-mascot-phoenix.png
```

Purpose:
Canonical Discovery Trails guide mascot.

Use for:

* onboarding support
* narrated prompt support
* hint support
* accepted answer encouragement
* milestone celebration
* journey complete celebration
* save success
* sync-later reassurance
* replay/continue prompts
* Healthy Play reminder

Rules:

* Phoenix is a support guide, not the player marker.
* Use sparingly in UI states.
* Avoid over-animating the mascot in progress/summary screens.
* The expedition token remains the player-position object.

Alternate mascot concepts archived for reference only:

```text
/assets/skills/discovery-trails/sprite-sheet-expedition-mascot.png
/assets/skills/discovery-trails/sprite-sheet-expedition-mascot-fox.png
/assets/skills/discovery-trails/sprite-sheet-expedition-mascot-turtle.png
/assets/skills/discovery-trails/sprite-sheet-expedition-mascot-kid-safe.png
```

Canonical choice:

```text
/assets/skills/discovery-trails/sprite-sheet-expedition-mascot-phoenix.png
```

---

### 3.6 Cloud Reveal Effects

```text
/assets/skills/discovery-trails/sprite-sheet-cloud-reveal-effects.png
```

Purpose:
Cloudy MVP-specific reveal and hidden-map asset set.

Contains:

* basic cloud cover tiles
* cloud edge pieces
* fog overlays
* node reveal rings
* path reveal effects
* branch reveal effects
* goal-through-cloud effects
* wrong-path reroute cloud effects
* hint/support cloud accents
* read-aloud cloud accents
* lowercase target highlight effects
* cloud animation frame concepts
* reduced-motion cloud variants
* high-contrast cloud variants
* mask/reference cloud pieces

Use for:

* hidden map areas
* cloud-covered paths
* current node reveal
* branch choice reveal
* event solution route opening
* goal reveal
* wrong-path reroute
* reduced-motion/static reveal
* high-contrast cloud boundaries

Notes:

* Current sheet is production-safe and intentionally unlabeled.
* Grouping should be documented in code comments or this manifest, not baked into the sprite image.
* Cloud reveal is part of gameplay communication, not just decoration. 

---

## 4. UI-State Sheets

### 4.1 Main Cloudy MVP UI

```text
/assets/skills/discovery-trails/ui-state-sheet.png
```

Purpose:
Primary player-facing Cloudy MVP interface.

Covers:

* cloudy game entry
* start node visible
* goal softly clouded
* current node state
* cloud reveal state
* branch choice reveal
* environment event state
* typing response state
* correct answer path opens
* try-again/hint support
* pause/assist
* reduced-motion/high-contrast cloud preview
* goal reveal/final path cleared

Use as:

* main UI implementation reference
* Cloudy MVP map behavior reference
* product/design source for screen layout

---

### 4.2 Choice + Typing UI

```text
/assets/skills/discovery-trails/ui-state-sheet-choice-typing.png
```

Purpose:
Student input layer reference.

Covers:

* narrated event prompt
* read-aloud active state
* target word highlight
* lowercase typing field
* Keyboard Coach handoff
* direction choice typing
* visual choice + typing support
* environment tool/resource typing
* vocabulary prompt
* reading comprehension prompt
* partial answer support
* wrong answer/try another path
* hint reveal
* accepted answer
* route reveal after answer
* read-aloud replay/accessibility
* reduced-motion typing
* high-contrast typing
* multi-word phrase response
* typing complete/continue

Use as:

* prompt/input UX implementation reference
* Keyboard Coach handoff reference
* lowercase typing/validation visual reference

The choice/typing interaction-state diagram expands this same layer into engine logic, including prompt loading, narration, target highlighting, input normalization, validation, hints, and accepted-answer handoff. 

---

### 4.3 Progress + Summary UI

```text
/assets/skills/discovery-trails/ui-state-sheet-progress-summary.png
```

Purpose:
Progress, summary, save, replay, and support recap reference.

Covers:

* journey progress tracker
* cloud-cleared map progress
* environment stop completed
* trail milestone
* hint usage recap
* read-aloud usage recap
* Keyboard Coach support recap
* typing performance summary
* vocabulary progress summary
* reading/comprehension progress summary
* journey complete
* round summary
* XP/progress handoff
* save success
* sync-later/offline-safe
* replay journey
* continue journey/next trail
* return to Gaming
* Healthy Play reminder
* reduced-motion summary
* high-contrast summary
* parent/teacher-friendly snapshot

Use as:

* summary screen reference
* shared progress handoff reference
* save/sync fallback reference
* replay/continue/return flow reference

The progress-summary interaction-state diagram expands this same layer into engine logic, including progress updates, support usage tracking, XP/shared progress handoff, save success, sync-later, replay, continue, return, Healthy Play, and parent/teacher snapshot behavior. 

---

## 5. Interaction-State Diagrams

### 5.1 Main Cloudy Map / Reveal Engine

```text
/assets/skills/discovery-trails/interaction-state-diagram.png
```

Purpose:
Implementation blueprint for fixed map, cloud reveal, route nodes, token movement, and current-node routing.

Covers:

* route entry/shared shell setup
* fixed map loading
* initial cloudy map state
* current node routing
* road node flow
* branch choice node flow
* environment event node flow
* cloud reveal flow
* expedition token movement
* wrong path/reroute flow
* milestone node flow
* goal node flow
* pause/assist flow
* route exit/cleanup
* state data fields
* guardrails

Core rule:

```text
Fixed map + cloud reveal layer.
Student sees only current revealed choices.
Correct typed responses reveal the trail.
```

---

### 5.2 Choice / Typing / Narration Engine

```text
/assets/skills/discovery-trails/interaction-state-diagram-choice-typing.png
```

Purpose:
Implementation blueprint for prompt loading, narration, target highlighting, lowercase typing, validation, hints, and accepted-answer handoff.

Covers:

* prompt request from Map Engine
* prompt data load
* render narrated prompt
* read-aloud/narration
* target highlight
* visual choice support
* Keyboard Coach handoff
* typing input
* single-word validation
* multi-word/phrase validation
* accepted answer
* partial/incomplete answer
* close/typo-supported answer
* wrong/not useful answer
* hint reveal
* read-aloud replay during hint
* assist/accessibility during typing
* reduced-motion typing branch
* high-contrast typing branch
* prompt completion/return handoff
* input state data
* guardrails

Core rule:

```text
Target display is lowercase.
Input validates case-insensitively.
Accepted answers hand back to the Map Engine to reveal trail.
```

---

### 5.3 Progress / Summary / Save / Replay Engine

```text
/assets/skills/discovery-trails/interaction-state-diagram-progress-summary.png
```

Purpose:
Implementation blueprint for educational progress, save/sync behavior, summary, replay, continue, and return flows.

Covers:

* progress event received from Map/Typing engines
* progress state update
* journey progress tracker
* environment completion tracking
* typing performance tracking
* vocabulary/comprehension progress
* support usage tracking
* milestone progress
* journey complete
* round summary preparation
* XP/shared progress handoff
* save success
* fail-soft sync-later
* replay journey
* continue journey/next trail
* return to Gaming
* Healthy Play reminder
* parent/teacher snapshot
* reduced-motion summary branch
* high-contrast summary branch
* progress state data
* guardrails

Core rule:

```text
Progress is mastery, not currency.
Save behavior is fail-soft.
Replay is exploratory, not punitive.
```

---

## 6. Required Data Models

### 6.1 DiscoveryTrailSession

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

### 6.2 DiscoveryTrailNode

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

### 6.3 DiscoveryTrailPath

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

### 6.4 DiscoveryTrailEvent

```ts
type DiscoveryTrailEvent = {
  id: string;
  nodeId: string;
  promptId: string;
  targetAnswerId: string;
  clueAssetId?: string;
  completionEffectId?: string;
  nextRevealIds: string[];
};
```

### 6.5 DiscoveryPromptState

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

### 6.6 DiscoveryProgressState

```ts
type DiscoveryProgressState = {
  sessionId: string;
  journeyId: string;
  currentNodeId: string;
  journeyStatus: "not_started" | "in_progress" | "complete" | "exited";
  completedNodeIds: string[];
  completedEventIds: string[];
  revealedNodeIds: string[];
  revealedPathIds: string[];
  completedMilestones: string[];
  revealedTrailPercent: number;
  completedStopsCount: number;
  totalStopsCount: number;
  environmentBadges: string[];
  typingStats: DiscoveryTypingStats;
  vocabularyStats: DiscoveryVocabularyStats;
  comprehensionStats: DiscoveryComprehensionStats;
  supportUsage: DiscoverySupportUsage;
  saveStatus: "idle" | "saving" | "saved" | "sync_later" | "retrying" | "failed_soft";
  syncQueueStatus: "empty" | "queued" | "retrying" | "synced";
  lastSavedAt?: string;
};
```

---

## 7. Input + Validation Rules

### Lowercase Display

All target answers should visually display in lowercase.

Examples are dynamic only:

```text
bridge
water
camp
signal
follow the river
build a bridge
take the safe path
```

Do not bake these into art.

### Case-Insensitive Validation

The system should normalize input internally:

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

### Prompt Types

```text
direction_choice
visual_choice
environment_event
tool_resource
vocabulary_prompt
comprehension_prompt
multi_word_phrase
```

### Validation Outcomes

```text
accepted
partial
close
wrong
blank
needsHint
```

### Wrong / Partial Answer Rule

Wrong and partial answers should:

* keep the current node revealed
* keep the prompt active
* not reveal new cloud/path segments
* show hint support
* keep Keyboard Coach support available
* allow read-aloud replay
* avoid shame/failure language

---

## 8. Audio / Narration Asset Requirements

No fixed audio files are required in the manifest yet, but the system needs support for generated or dynamic narration.

### Required audio states

```text
read_aloud_idle
read_aloud_playing
read_aloud_replay
hint_read_aloud
accepted_chime
soft_retry_nudge
route_reveal_chime
save_success_chime
healthy_play_soft_tone
```

### Narration rules

* Narration supports younger students.
* Read-aloud is valid support.
* Read-aloud usage is tracked privately.
* Read-aloud should not reduce score.
* Read-aloud should not be called Easy Mode.
* Narration should preserve typed input when replayed.

---

## 9. Accessibility Asset Requirements

### Reduced Motion

Use:

```text
static cloud reveal boundary
static node outline
static path outline
static target highlight
static accepted outline
static hint glow
static save/progress icon
```

Avoid:

```text
sweeping cloud animation
rapid shimmer
pulsing flashes
confetti-heavy celebration
motion-heavy route reveal
```

### High Contrast

Use:

```text
thick outlines
pattern-supported cloud overlays
icon-supported active states
high-contrast typing field
high-contrast target highlight
high-contrast completed/incomplete nodes
```

Do not rely on color alone.

---

## 10. Progress + Save Rules

### Progress is mastery

Discovery Trails progress represents:

* revealed trail progress
* completed stops
* typing growth
* vocabulary growth
* comprehension growth
* support usage
* journey completion

It does **not** represent:

* coins
* gems
* cash
* wallet balance
* store currency
* loot
* public ranking

### Save behavior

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

* preserve local progress
* queue sync-later
* do not show raw backend errors
* do not scare the student
* allow replay, continue, or return

---

## 11. Guardrails

### Do not include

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

### Do not duplicate

```text
Shared Game Shell top bar
Keyboard Coach system
assist panel
round summary system
progress/profile/auth system
Gaming hub
```

---

## 12. Implementation Priority

### Required for Cloudy MVP initial delivery

```text
background.png
sprite-sheet-expedition-icons.png
sprite-sheet-environment-events.png
sprite-sheet-choice-prompts.png
sprite-sheet-feedback-effects.png
sprite-sheet-expedition-mascot-phoenix.png
sprite-sheet-cloud-reveal-effects.png
ui-state-sheet.png
ui-state-sheet-choice-typing.png
ui-state-sheet-progress-summary.png
interaction-state-diagram.png
interaction-state-diagram-choice-typing.png
interaction-state-diagram-progress-summary.png
```

### Optional / reference only

```text
sprite-sheet-expedition-mascot.png
sprite-sheet-expedition-mascot-fox.png
sprite-sheet-expedition-mascot-turtle.png
sprite-sheet-expedition-mascot-kid-safe.png
```

---

## 13. Final Build Intent

Discovery Trails Cloudy MVP should feel like:

```text
A calm hidden-trail educational adventure where students reveal a cloud-covered map by listening, reading, typing lowercase answers, solving safe environment events, receiving supportive hints, and building private educational mastery.
```

The student should experience:

```text
start visible
goal softly clouded
current path revealed
event prompt appears
prompt can be read aloud
target answer is highlighted
student types lowercase response
Keyboard Coach supports typing
accepted answer opens route
cloud clears
token moves forward
progress updates
summary saves safely
student can replay, continue, or return
```

```
```
