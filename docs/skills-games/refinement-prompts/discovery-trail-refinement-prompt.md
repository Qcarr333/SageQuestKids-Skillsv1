Below is the **Discovery Trails Cloudy MVP `refinement-prompt.md`**.

````markdown
# Discovery Trails — Refinement Prompt

Skill module: `Sage Quest Kids Skills`  
Game route: `/gaming/discovery-trails`  
Game key: `discovery_trails`  
Mode: `Cloudy MVP`  
Primary mascot: Phoenix guide  
Primary player marker: expedition token / map marker  
Primary interaction: narrated prompt → highlighted lowercase target → typed response → cloud/path reveal → progress update

---

## 1. Purpose

You are refining and implementing **Discovery Trails**, a K–5 educational adventure typing game inside the existing Sage Quest Kids Skills / Gaming module.

Discovery Trails helps students practice:

- typing fluency
- reading comprehension
- vocabulary
- decision-making
- instruction-following
- directional understanding
- sequencing
- critical thinking

The original build prompt describes Discovery Trails as a modern educational exploration adventure inspired by classic journey/adventure learning games, but it must remain completely original and avoid Oregon Trail branding, visuals, direct mechanics, historical frontier themes, wagons, oxen, survival hardship, or copyrighted presentation. :contentReference[oaicite:0]{index=0}

This refinement updates the initial MVP into the **Cloudy MVP** direction.

---

## 2. Cloudy MVP Definition

Cloudy MVP means Discovery Trails uses:

```text
fixed branching trail map
cloud/fog coverage over unknown areas
start point visible
goal visible or softly clouded
current node revealed
only available next choices revealed
typed answers reveal new paths
environment event solutions open routes
wrong/partial answers trigger support
Phoenix guide as support mascot
expedition token as player marker
read-aloud narration
highlighted lowercase target answers
case-insensitive input validation
private educational progress
fail-soft save/sync behavior
````

Cloudy MVP is **not**:

```text
procedural map generation
random open-world exploration
survival simulation
inventory/resource micromanagement
Oregon Trail clone
wagon/caravan simulation
punishment loop
combat game
currency/reward economy
```

Build this as a fixed-map reveal game with a cloud layer, not a complex procedural world.

---

## 3. Existing App Integration

Use existing app systems wherever available.

Use existing:

```text
Gaming Hub
grade selector
XP/progression system
user profile
Supabase helper functions
shared game components
accessibility settings
Shared Game Shell
Keyboard Coach overlay
sound/pause/assist controls
```

Do not create:

```text
new authentication system
new profile system
new progress system
new Gaming Hub
new Keyboard Coach clone
new assist panel clone
monetization
coins
gems
cash
wallet
store/shop
loot
public leaderboard
chat/messaging
```

---

## 4. Required Route

Create or complete:

```text
/gaming/discovery-trails
```

Add Discovery Trails as a game card in the Gaming Hub.

Game card:

```text
Title: Discovery Trails
Description: Explore forests, caves, deserts, oceans, and hidden lands through typing, choices, and educational challenges.
Skills: Typing, reading comprehension, vocabulary, sequencing, decision-making
Recommended grades: K–5
```

---

## 5. Canonical Assets

Use these generated/reference assets:

```text
/assets/skills/discovery-trails/background.png
/assets/skills/discovery-trails/sprite-sheet-expedition-icons.png
/assets/skills/discovery-trails/sprite-sheet-environment-events.png
/assets/skills/discovery-trails/sprite-sheet-choice-prompts.png
/assets/skills/discovery-trails/sprite-sheet-feedback-effects.png
/assets/skills/discovery-trails/sprite-sheet-expedition-mascot-phoenix.png
/assets/skills/discovery-trails/sprite-sheet-cloud-reveal-effects.png
/assets/skills/discovery-trails/ui-state-sheet.png
/assets/skills/discovery-trails/ui-state-sheet-choice-typing.png
/assets/skills/discovery-trails/ui-state-sheet-progress-summary.png
/assets/skills/discovery-trails/interaction-state-diagram.png
/assets/skills/discovery-trails/interaction-state-diagram-choice-typing.png
/assets/skills/discovery-trails/interaction-state-diagram-progress-summary.png
/assets/skills/discovery-trails/asset-manifest.md
/assets/skills/discovery-trails/animation-notes.md
/assets/skills/discovery-trails/sound-notes.md
/assets/skills/discovery-trails/reference/README.md
```

Primary mascot:

```text
/assets/skills/discovery-trails/sprite-sheet-expedition-mascot-phoenix.png
```

The Phoenix guide is used for support, hints, narration, encouragement, celebration, save confirmation, replay, and Healthy Play.

Important:

```text
The Phoenix is not the player marker.
```

The player’s position is shown with an expedition token / map marker.

---

## 6. Core Gameplay Loop

The refined Cloudy MVP loop:

```text
1. Student enters Discovery Trails.
2. Fixed map configuration loads.
3. Start node is visible.
4. Goal is visible or softly clouded.
5. Unknown paths remain hidden under clouds.
6. Expedition token appears at current node.
7. Student sees only the current revealed choice/event.
8. Story/event prompt appears.
9. Prompt may be read aloud.
10. Target answer is highlighted in lowercase.
11. Student types the answer.
12. Keyboard Coach supports typing if enabled.
13. Input is normalized and validated case-insensitively.
14. Accepted answer resolves event or route.
15. Cloud clears from next path/node.
16. Token moves forward.
17. Progress updates privately.
18. Repeat until goal is reached.
19. Journey summary appears.
20. Save succeeds or sync-later state is shown calmly.
21. Student can replay, continue, or return to Gaming.
```

---

## 7. Map / Cloud Reveal Engine

Use a fixed branching map with nodes and paths.

Node types:

```ts
type DiscoveryNodeType =
  | "start"
  | "road"
  | "branch_choice"
  | "environment_event"
  | "milestone"
  | "goal";
```

Map environments:

```ts
type DiscoveryEnvironment =
  | "forest"
  | "river"
  | "cave"
  | "desert"
  | "mountain"
  | "ocean"
  | "jungle"
  | "ruins"
  | "observatory"
  | "science_station";
```

Map rules:

```text
start node revealed
goal node visible or softly clouded
current node revealed
only available next choices revealed
unvisited nodes clouded
unavailable paths clouded
wrong/partial responses do not reveal new clouds
accepted responses reveal next path/node
event solutions open routes
goal reveal happens only after final path is complete
```

Cloud reveal should communicate progress clearly. It is part of gameplay communication, not just decoration.

---

## 8. Prompt / Typing Engine

Prompt types:

```ts
type DiscoveryPromptType =
  | "direction_choice"
  | "visual_choice"
  | "environment_event"
  | "tool_resource"
  | "vocabulary_prompt"
  | "comprehension_prompt"
  | "multi_word_phrase";
```

Prompt examples should be dynamic, not hardcoded into art.

Example event behavior:

```text
Prompt: "Uh oh — the bridge is out at the river. Looks like the only way to pass is to build a bridge. Type bridge."
Target answer display: bridge
Student types: bridge
Accepted: route opens / bridge completes / cloud clears
```

The UI should display the target answer in lowercase.

Do not bake actual answer words into background art, sprite sheets, or static UI images.

---

## 9. Lowercase Display + Case-Insensitive Validation

All target answers should visually display in lowercase.

Expected behavior:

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

User input should validate case-insensitively.

Implement normalization:

```ts
function normalizeDiscoveryInput(input: string): string {
  return input.trim().replace(/\s+/g, " ").toLowerCase();
}
```

Examples:

```text
Bridge
BRIDGE
bridge
```

all normalize to:

```text
bridge
```

For multi-word answers:

```text
"  Build   A   Bridge "
```

normalizes to:

```text
build a bridge
```

---

## 10. Validation Outcomes

Validation statuses:

```ts
type DiscoveryValidationStatus =
  | "idle"
  | "typing"
  | "partial"
  | "close"
  | "accepted"
  | "needsHint"
  | "wrong"
  | "blank";
```

Accepted answer:

```text
input accepted glow
target placeholder completes
Keyboard Coach returns neutral
Phoenix encourages
event/path handoff to Map Engine
cloud clears
token moves
progress updates
```

Partial/incomplete answer:

```text
input remains editable
missing block highlighted
Keyboard Coach highlights next key
clue glows softly
hint may appear
read-aloud replay available
no penalty
```

Wrong/not useful answer:

```text
current node remains revealed
clouds do not clear
prompt remains active
hint available
read-aloud replay available
Keyboard Coach remains active
Phoenix encourages retry
no progress penalty
```

Do not use:

```text
Wrong!
Failure!
Game Over
You Lost
red X as primary feedback
buzzer
shame feedback
lost points
```

---

## 11. Read-Aloud / Narration

Read-aloud is required as a support path.

Read-aloud should:

```text
narrate the scenario/prompt
support younger students
highlight the target area visually
allow replay
preserve typed input when replayed
increment private support usage metadata
not reduce score
not be labeled Easy Mode
```

Narration states:

```ts
type NarrationStatus =
  | "idle"
  | "playing"
  | "paused"
  | "complete";
```

Read-aloud should duck ambient/environment audio.

---

## 12. Keyboard Coach Integration

Use the shared Keyboard Coach overlay.

Requirements:

```text
highlight target keys
support word guidance
support finger movement visualization if enabled
allow hide/show
support reduced motion
support high contrast
return to neutral after prompt completion
```

Do not create a second keyboard panel inside Discovery Trails.

The Choice/Typing Engine should send the active key sequence to the shared Keyboard Coach.

---

## 13. Phoenix Guide Behavior

Use the Phoenix guide sparingly and supportively.

Phoenix states:

```text
idle
listening
pointing to prompt
pointing to target answer
pointing to Keyboard Coach
holding hint card
encouraging retry
celebrating accepted answer
celebrating milestone
celebrating journey complete
save success thumbs-up
sync-later reassurance
Healthy Play calm/rest pose
```

Avoid:

```text
angry expression
disappointed expression
panic
sad failure pose
overexcited jackpot celebration
constant distracting motion
```

---

## 14. Progress / Summary Engine

Track educational mastery, not currency.

Progress includes:

```text
revealed trail percentage
completed stops
completed environment events
typed responses completed
attempts
first-try accepted count
partial/wrong support count
lowercase consistency
Keyboard Coach usage
hint usage
read-aloud usage
vocabulary progress
comprehension progress
milestones reached
journey completion
save status
```

Progress should be private and student-supportive.

Do not use:

```text
coins
gems
cash
wallet
store currency
loot
public leaderboard
public ranking
shame scores
```

XP may exist only as shared competency/progression, not currency.

---

## 15. Save / Sync Behavior

Use existing Supabase helpers where available:

```ts
getUserGameProgress(userId, "discovery_trails")
saveUserGameProgress(userId, "discovery_trails", progressData)
awardXP(userId, "discovery_trails", amount, reason)
calculateLevelFromXP(xp)
```

Save after completed rounds and preserve state if exiting mid-journey.

Save statuses:

```ts
type DiscoverySaveStatus =
  | "idle"
  | "saving"
  | "saved"
  | "sync_later"
  | "retrying"
  | "failed_soft";
```

If save fails:

```text
preserve local progress
queue sync-later
show calm sync-later state
allow replay/continue/return
do not crash
do not show raw backend/database errors
```

Student-facing copy should be calm, such as:

```text
Progress will sync when available.
```

---

## 16. Replay / Continue / Return

Replay Journey:

```text
preserve completed journey summary
reset current run state
keep learned progress in shared system
optionally keep alternate branches clouded
start replay route
```

Replay should feel exploratory, not punitive.

Continue Journey:

```text
select next fixed trail configuration
prepare new start node
prepare new cloud-covered route preview
carry forward shared progress context
initialize next journey state
```

Return to Gaming:

```text
ensure save or sync-later queue is handled
preserve progress
unmount Discovery Trails route
return to shared Gaming Hub
```

Do not duplicate the Gaming Hub UI.

---

## 17. Healthy Play

Healthy Play reminder may appear after a session threshold or after journey completion.

Healthy Play should:

```text
feel calm
feel optional
protect progress
offer resume / continue later / return
use Phoenix calm/rest pose
avoid urgency
```

Do not use:

```text
alarm
countdown pressure
guilt language
danger styling
punishment
```

---

## 18. Grade-Based Difficulty

Kindergarten:

```text
single lowercase words
image-supported prompts
large readable text
no timer pressure
read-aloud encouraged
Keyboard Coach visible
```

1st Grade:

```text
short commands
simple vocabulary
directional choices
visual choice support
```

2nd Grade:

```text
short sentences
simple sequencing
basic comprehension
typed tool/resource answers
```

3rd Grade:

```text
multi-step instructions
reading comprehension events
vocabulary/context clues
longer commands
```

4th Grade:

```text
paragraph-based clues
inference decisions
environmental problem solving
short reasoning responses
```

5th Grade:

```text
advanced comprehension
evidence/context clues
multi-step reasoning
route-choice justification
larger expedition events
```

---

## 19. Suggested Data Models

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
    | "observatory"
    | "science_station";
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

### DiscoveryTrailEvent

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

### DiscoveryProgressState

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

## 20. Component Architecture

Recommended modular architecture:

```text
DiscoveryTrailsGame
JourneyMap
CloudRevealLayer
JourneyNode
JourneyPath
ExpeditionToken
PhoenixGuide
EnvironmentScene
StoryEventPanel
TypingPrompt
ReadAloudControl
TargetAnswerHighlight
VisualChoiceCards
KeyboardCoachBridge
HintPanel
ExpeditionProgress
JourneySummary
SaveSyncStatus
HealthyPlayReminder
useDiscoveryTrailEngine
useDiscoveryPromptEngine
useDiscoveryProgressEngine
```

Engine boundaries:

```text
Map Engine:
fixed map, nodes, paths, cloud reveal, token movement

Choice/Typing Engine:
prompt data, narration, target highlight, typing input, validation, hints

Progress/Summary Engine:
progress tracking, support usage, XP handoff, save/sync, replay/continue/return
```

---

## 21. Animation Requirements

Required animations:

```text
soft cloud drift
node reveal
path reveal
branch reveal
goal reveal
current node highlight
expedition token movement
event completion transition
accepted answer glow
partial/wrong support nudge
hint reveal
read-aloud active indicator
Keyboard Coach handoff
progress update
save success
sync-later
Healthy Play calm reminder
```

Reduced Motion must replace motion-heavy effects with:

```text
static cloud boundaries
static node/path outlines
simple fades
static accepted/hint/save icons
no rapid shimmer
no sweeping path reveal
```

High Contrast must use:

```text
thick outlines
pattern overlays
icon-supported state changes
not color-only meaning
```

---

## 22. Sound Requirements

Use placeholder sound hooks initially.

Allowed sound style:

```text
soft chime
gentle wind
page turn
soft key tick
cloud reveal shimmer
route reveal chime
Phoenix support chirp
save success chime
Healthy Play soft tone
```

Avoid:

```text
buzzer
alarm
danger sound
combat sound
coin sound
cash register
casino sound
failure sting
leaderboard fanfare
survival hardship audio
```

Recommended sound events:

```ts
const discoverySoundTriggers = {
  promptOpen: "panel-open",
  readAloudStart: "read-aloud-start",
  readAloudComplete: "read-aloud-complete",
  targetHighlight: "target-highlight",
  typedKey: "typing-key-soft",
  keyboardCoachNextKey: "keyboard-coach-next-key",
  answerAccepted: "answer-accepted",
  answerPartial: "answer-partial-support",
  hintAvailable: "hint-available",
  hintReveal: "hint-reveal",
  nodeReveal: "cloud-node-reveal",
  pathReveal: "cloud-path-reveal",
  branchReveal: "cloud-branch-reveal",
  rerouteSoft: "cloud-reroute-soft",
  goalReveal: "goal-reveal",
  tokenMove: "token-move",
  tokenArrive: "token-arrive",
  progressUpdate: "progress-update",
  milestoneReached: "milestone-reached",
  roundSummaryOpen: "round-summary-open",
  saveSuccess: "save-success",
  syncLater: "sync-later",
  replayJourney: "replay-journey",
  continueJourney: "continue-journey",
  returnToGaming: "return-to-gaming",
  healthyPlayReminder: "healthy-play-reminder",
};
```

---

## 23. Accessibility Requirements

Required:

```text
large readable text
high contrast mode
reduced motion support
sound toggle
ambient toggle if ambient exists
narration toggle
keyboard navigable menus
touch-friendly buttons
no rapid flashing
no timer pressure for K–2
Keyboard Coach always-visible option
extra hints option
larger prompts option
slower pacing option
```

Accessibility should not:

```text
reduce progress
reduce XP
label a mode as Easy Mode
create public support indicators
penalize hint usage
penalize read-aloud usage
penalize Keyboard Coach usage
```

---

## 24. Supabase / Persistence Requirements

Use existing safe upsert patterns.

Save:

```text
user_id
game_key: discovery_trails
grade_level
xp
level
best_score
total_sessions
total_correct
total_attempts
accuracy
current_difficulty
best_streak
mastered_vocabulary
mastered_event_types
game_specific_stats
updated_at
```

Game-specific stats:

```text
journeys_completed
events_completed
revealed_trail_percent
typing_accuracy
comprehension_accuracy
vocabulary_mastered
environments_visited
average_response_time
keyboard_coach_used
hint_usage_count
read_aloud_usage_count
cloud_reveals_completed
milestones_completed
```

If Supabase save fails:

```text
continue locally
set saveStatus = sync_later
show calm sync-later message
do not crash
do not expose raw error
```

---

## 25. Testing Checklist

Verify:

```text
1. /gaming/discovery-trails loads.
2. Discovery Trails appears on Gaming Hub.
3. Grade selector affects prompt complexity.
4. Start node is visible.
5. Goal is visible or softly clouded.
6. Unknown paths are clouded.
7. Only current available choices are revealed.
8. Expedition token starts at start node.
9. Phoenix guide appears as support, not player marker.
10. Event prompt renders.
11. Read-aloud starts and replays.
12. Target answer area is highlighted.
13. Target answer displays lowercase.
14. Typed input normalizes case-insensitively.
15. Keyboard Coach receives target sequence.
16. Correct response reveals path/cloud.
17. Environment event solution opens route.
18. Partial answer keeps prompt active and offers support.
19. Wrong answer does not punish or reveal path.
20. Hint reveals supportively.
21. Token moves after reveal.
22. Progress updates after completed node/event.
23. Journey complete shows summary.
24. Summary shows educational mastery, not currency.
25. Save succeeds when Supabase is available.
26. Save fail shows sync-later state without crashing.
27. Replay starts a new run without erasing learned progress.
28. Continue loads next trail.
29. Return to Gaming uses shared navigation.
30. Healthy Play reminder is calm and optional.
31. Reduced Motion replaces sweeping cloud animation.
32. High Contrast does not rely on color alone.
33. No coins/gems/cash/store/loot exist.
34. No public leaderboard/ranking/chat exist.
35. No Oregon Trail wagon/pioneer/frontier visuals exist.
36. No starvation/disease/injury/death imagery exists.
37. No harsh Wrong/Failure/Game Over language exists.
38. Tablet and desktop layouts are readable.
```

---

## 26. Implementation Priority

Build in this order:

```text
1. Route and Gaming Hub card
2. Fixed map data model
3. Cloud visibility state
4. Current node routing
5. Story/event prompt rendering
6. Lowercase target display
7. Input normalization and validation
8. Read-aloud controls
9. Keyboard Coach handoff
10. Accepted answer → route reveal
11. Wrong/partial → hint support
12. Expedition token movement
13. Progress tracking
14. Save/sync-later
15. Journey summary
16. Replay / continue / return
17. Reduced Motion / High Contrast
18. Phoenix guide polish
19. Sound hooks
20. Final responsive/accessibility pass
```

---

## 27. Hard Guardrails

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
Gaming Hub
```

---

## 28. Final Delivery Goal

Deliver a working Discovery Trails Cloudy MVP where:

```text
student opens the game
start and goal are visible
unknown routes are clouded
student reads/hears an event
target answer is highlighted lowercase
student types the answer
Keyboard Coach supports typing
accepted answer reveals the next path
Phoenix guide encourages
token moves forward
progress updates privately
journey completes
summary saves safely
student can replay, continue, or return
```

The experience should feel like:

```text
a calm hidden-trail educational adventure where students reveal a cloud-covered map by listening, reading, typing lowercase answers, solving safe environment events, receiving supportive hints, and building private educational mastery.
```

```
```
