Below are the **Discovery Trails Cloudy MVP animation notes**.

````markdown
# Discovery Trails — Animation Notes

Skill module: `Sage Quest Kids Skills`  
Game: `Discovery Trails`  
Mode: `Cloudy MVP`  
Primary mascot: Phoenix guide  
Primary player marker: expedition token / map marker  
Core loop: hidden trail → narrated prompt → highlighted lowercase target → typed answer → cloud reveal → token movement → progress update

---

## 1. Animation Philosophy

Discovery Trails should feel calm, magical, exploratory, and supportive.

Animation should help the student understand:

```text
Where am I?
What can I do next?
What did my answer change?
What path did I reveal?
What progress did I make?
````

Animation should **not** create stress, punishment, urgency, or arcade overload.

Core animation principles:

```text
soft
slow-to-moderate
readable
low-pressure
educational
supportive
accessible
not flashy
not casino-like
not failure-heavy
```

The Cloudy MVP progress system treats revealed trail progress, completed stops, support usage, save behavior, replay, and summaries as educational mastery rather than currency or ranking. 

---

## 2. Animation Priority Levels

### Required for Cloudy MVP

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

### Nice-to-have polish

```text
Phoenix guide idle breathing
Phoenix guide pointing gesture
Phoenix guide celebration gesture
trail sparkle after reveal
goal glow through cloud
milestone soft pulse
summary card entrance
Healthy Play calm breathing ring
```

### Avoid for MVP

```text
complex character walk cycles across the whole map
procedural fog physics
large particle bursts
screen shake
dramatic failure animation
fast flashing
confetti overload
reward explosions
physics-heavy cloud simulation
```

---

## 3. Cloud / Fog Animation

Cloud reveal is the most important animation layer for Cloudy MVP.

The cloud layer communicates hidden areas, current discoveries, available paths, wrong-path reroutes, and goal reveal.

### 3.1 Hidden Map Cloud Idle

Use for unrevealed map areas.

Animation:

```text
very slow cloud drift
subtle opacity shift
soft edge movement
low-contrast motion
```

Timing:

```text
duration: 6–12 seconds loop
easing: ease-in-out
movement: 2–8 px max
opacity shift: 3–8%
```

Avoid:

```text
storm clouds
dark fog
fast movement
lightning
ominous pulsing
```

Reduced Motion:

```text
static cloud overlay
no drift
clear boundary between revealed and hidden zones
```

High Contrast:

```text
patterned cloud overlay
thick cloud boundary
icon/pattern support for hidden areas
```

---

### 3.2 Node Reveal Animation

Triggered when a new map node becomes revealed.

Animation sequence:

```text
1. current answer accepted
2. cloud ring forms around hidden node
3. soft circular opening expands
4. node marker fades in
5. node receives gentle glow
6. cloud edges settle
```

Timing:

```text
cloud ring: 200–300 ms
opening expansion: 500–800 ms
node fade-in: 250–400 ms
settle glow: 400–700 ms
total: 900–1500 ms
```

Use:

```text
sprite-sheet-cloud-reveal-effects.png
node reveal ring
cloud clearing frames
discovered-node glow
current-node reveal circle
```

Reduced Motion:

```text
node appears with static outline
no expanding ring
no cloud sweep
```

High Contrast:

```text
thick revealed-node ring
patterned cloud boundary
node icon changes from hidden to revealed
```

---

### 3.3 Path Reveal Animation

Triggered after accepted typed response or solved event.

Animation sequence:

```text
1. accepted answer glow completes
2. cloud splits along the path
3. glowing route line appears
4. dotted path segments fade in
5. next node becomes available
6. expedition token prepares to move
```

Timing:

```text
accepted glow: 250–400 ms
cloud split: 600–900 ms
route line reveal: 500–900 ms
next node fade-in: 250–400 ms
total: 1200–1800 ms
```

Visual style:

```text
soft teal / green / sunrise gold route glow
small sparkles only where cloud opens
gentle map-discovery feeling
```

Avoid:

```text
explosive reveal
reward burst
jackpot animation
screen shake
fast flashing
```

Reduced Motion:

```text
path appears instantly or with simple fade
static outline shows newly revealed route
```

High Contrast:

```text
thick path outline
pattern-supported route edge
revealed path icon state
```

---

### 3.4 Branch Choice Reveal Animation

Triggered when the student arrives at a node with choices.

Animation sequence:

```text
1. token arrives at current node
2. cloud clears only around available nearby branches
3. 1–2 path options become visible
4. unavailable surroundings remain clouded
5. choice cards/prompt panel appears
```

Timing:

```text
token arrival settle: 200–300 ms
branch reveal: 600–1000 ms
choice cards entrance: 300–500 ms
```

Important:

```text
Do not reveal the full map.
Only reveal available next choices.
```

Reduced Motion:

```text
available paths appear with static border
choice cards fade in without movement
```

High Contrast:

```text
available branch uses thick outline + icon
unavailable branch remains patterned/clouded
```

---

### 3.5 Wrong Path / Reroute Cloud Animation

Triggered when a chosen path does not progress or the response is not useful.

Animation:

```text
soft lavender cloud nudge
blocked path remains clouded
current node stays clear
hint glow appears
Phoenix guide encourages
```

Timing:

```text
soft cloud nudge: 300–500 ms
hint glow: 600–900 ms
retry state settle: 300 ms
```

Tone:

```text
supportive
non-punitive
safe
calm
```

Do not use:

```text
red X
danger flash
fail stamp
screen shake
crash effect
Game Over
You Lost
buzzing alarm
```

---

### 3.6 Goal Reveal Animation

Triggered when the final route is complete.

Animation sequence:

```text
1. final path segment glows
2. final clouds part slowly around goal
3. goal node becomes fully visible
4. route-complete glow travels along revealed path
5. Phoenix guide celebrates calmly
6. handoff to round summary
```

Timing:

```text
final route glow: 500–700 ms
goal cloud clear: 900–1400 ms
route-complete glow: 800–1200 ms
summary handoff: 400–600 ms
```

Avoid:

```text
treasure reveal
coin shower
jackpot burst
loot chest
overwhelming confetti
```

---

## 4. Expedition Token Animation

The expedition token / map marker represents the student’s position.

The Phoenix guide is not the player marker.

### 4.1 Token Idle

Use when waiting at a node.

Animation:

```text
subtle bob or glow pulse
small shadow shift
current-node ring pulse
```

Timing:

```text
duration: 1800–2600 ms loop
opacity/scale change: very subtle
scale: 1.00 → 1.03 → 1.00
```

Reduced Motion:

```text
static token
static current-node outline
```

---

### 4.2 Token Movement Along Revealed Path

Triggered after route reveal.

Animation sequence:

```text
1. token lifts slightly or glows
2. token follows revealed path curve
3. token eases into next node
4. completed previous node marks as complete
5. current node updates
```

Timing:

```text
short path: 600–900 ms
medium path: 900–1300 ms
long path: 1200–1800 ms
```

Easing:

```text
ease-in-out
no sharp snapping
```

Avoid:

```text
fast racing
vehicle-like motion
screen shake
competitive speed feeling
```

Reduced Motion:

```text
token fades from old node to new node
or instantly relocates after short static transition
```

High Contrast:

```text
token movement accompanied by completed/current icon change
not color-only
```

---

### 4.3 Completed Node Update

After the token leaves a node:

```text
current node ring fades out
completed node check/badge appears
completed path becomes steady glow
progress tracker increments
```

Timing:

```text
completed icon fade-in: 200–350 ms
progress update: 300–500 ms
```

---

## 5. Prompt / Typing Animation

Typing animations should be helpful and readable, never distracting.

The choice/typing engine owns narration, highlighted lowercase targets, Keyboard Coach handoff, input normalization, validation, hints, and accepted-answer handoff. 

---

### 5.1 Story/Event Panel Entrance

Triggered when the current node requires a prompt.

Animation:

```text
panel fades/slides gently upward
clue image fades in
Phoenix guide enters or changes pose
read-aloud button becomes available
target placeholder appears
typing field becomes ready
```

Timing:

```text
panel entrance: 250–400 ms
clue image fade: 250–350 ms
Phoenix pose swap: 200–300 ms
typing field ready: 200 ms
```

Reduced Motion:

```text
panel appears with simple fade
no slide
```

---

### 5.2 Read-Aloud Active Animation

Triggered when narration plays.

Animation:

```text
speaker icon pulses slowly
sound-wave arcs animate softly
current prompt segment highlight glides or fades
target placeholder glows when spoken
Phoenix guide listening/pointing pose
```

Timing:

```text
speaker pulse: 1000–1400 ms loop
sound-wave arc: 1200–1800 ms loop
segment highlight: synchronized to narration if possible
```

Reduced Motion:

```text
static speaker active icon
static highlighted segment
no wave motion
```

High Contrast:

```text
speaker active icon changes shape/state
highlight uses pattern + border
```

---

### 5.3 Target Answer Highlight

Triggered after prompt render or narration.

Animation:

```text
target placeholder softly glows
lowercase answer boxes appear
target-to-input connection line appears
Keyboard Coach handoff icon activates
```

Timing:

```text
highlight glow: 300–500 ms
answer boxes stagger: 30–60 ms each
handoff line: 250–400 ms
```

Important:

```text
Target answer displays lowercase in real app.
Do not animate baked answer words in assets.
```

---

### 5.4 Typing Progress Blocks

Triggered as the student types.

Animation:

```text
each typed character fills one progress block
active block has soft outline
completed blocks turn accepted/filled
wrong/partial block uses gentle hint styling
```

Timing:

```text
block fill: 80–150 ms
active outline loop: 1000–1400 ms
```

Avoid:

```text
red flashing
buzzer shake
aggressive wrong animation
```

---

### 5.5 Keyboard Coach Handoff

Triggered when a target sequence is available.

Animation:

```text
subtle line/arrow from target placeholder to Keyboard Coach
next key highlights
finger guidance appears if enabled
key highlight advances as typed progress updates
```

Timing:

```text
handoff line: 250–400 ms
key highlight transition: 120–200 ms
finger guide: 150–250 ms
```

Rules:

```text
Use shared Keyboard Coach.
Do not create duplicate keyboard panels.
```

Reduced Motion:

```text
static key highlight
no moving hand/finger path
```

High Contrast:

```text
active key uses border + icon/pattern
not color alone
```

---

## 6. Validation Feedback Animation

### 6.1 Accepted Answer

Animation sequence:

```text
1. input field gets accepted glow
2. target placeholder completes
3. Keyboard Coach returns to neutral
4. Phoenix guide encourages
5. accepted chime plays if sound enabled
6. result handed back to Map Engine
7. cloud/path reveal begins
```

Timing:

```text
accepted input glow: 250–400 ms
target completion: 200–300 ms
Phoenix pose: 200–300 ms
handoff delay before map reveal: 150–300 ms
```

Visual style:

```text
green / teal / gold supportive glow
small calm sparkle
no jackpot burst
```

---

### 6.2 Partial / Incomplete Answer

Animation:

```text
missing block highlighted
input remains editable
Keyboard Coach highlights next needed key
clue object glows softly
hint button gently appears or pulses
Phoenix guide calm encouragement
```

Timing:

```text
missing block highlight: 300–500 ms
hint pulse: 1200–1800 ms loop
```

Avoid:

```text
wrong stamp
red X
shaking input field
failure language
```

---

### 6.3 Close / Typo-Supported Answer

Animation:

```text
soft correction nudge
near-match state glow
optional accepted-with-support transition
Keyboard Coach guides next attempt if not accepted
```

Timing:

```text
soft nudge: 200–300 ms
support glow: 400–600 ms
```

Tone:

```text
helpful
careful
grade-aware
not overcorrecting older students automatically
```

---

### 6.4 Wrong / Not Useful Answer

Animation:

```text
clouds remain unchanged
input may clear or stay editable
hint button pulses softly
Phoenix guide suggests trying again visually
read-aloud replay remains available
Keyboard Coach remains active
```

Timing:

```text
soft retry shimmer: 400–700 ms
hint pulse: 1200–1800 ms loop
```

Do not animate:

```text
screen shake
red flash
Game Over
danger signs
loss of progress
token moving backward
```

---

## 7. Hint Animation

### 7.1 Hint Level 1

Triggered by hint tap or support threshold.

Animation:

```text
hint icon glows
clue object highlights
target placeholder becomes more obvious
Phoenix guide shows hint card
read-aloud replay indicator appears
```

Timing:

```text
hint card entrance: 250–400 ms
clue glow: 500–800 ms
target strengthening: 300–500 ms
```

Tone:

```text
private
supportive
calm
non-punitive
```

---

### 7.2 Hint Level 2

Triggered if student needs more help.

Animation:

```text
same hint panel expands slightly
clue focus becomes clearer
Keyboard Coach target remains active
Phoenix guide points to relevant area
```

Timing:

```text
hint expansion: 250–350 ms
focus glow: 500–800 ms
```

Avoid:

```text
penalty animations
score reduction
public support indicator
```

---

## 8. Phoenix Guide Animation

The Phoenix guide is the canonical mascot and should support the learner emotionally and instructionally.

Use Phoenix animations sparingly.

### 8.1 Idle Support

```text
subtle breathing
tiny wing/feather settle
gentle blink
small head tilt
```

Timing:

```text
breathing loop: 2500–3500 ms
blink: random 3–6 seconds
```

Reduced Motion:

```text
static Phoenix pose
occasional non-moving expression change only
```

---

### 8.2 Prompt Support Pose

Triggered when prompt appears.

```text
Phoenix points to prompt panel
Phoenix points to target highlight
Phoenix listens during read-aloud
Phoenix looks toward Keyboard Coach
```

Timing:

```text
pose change: 150–250 ms
no constant motion required
```

---

### 8.3 Encouragement Pose

Triggered on partial/wrong answer support.

```text
soft nod
gentle wing gesture
calm smile
hint-card pose
```

Avoid:

```text
sad face
angry face
panic
disappointment
shame expression
```

---

### 8.4 Celebration Pose

Triggered on accepted answer, milestone, journey complete.

```text
small happy hop
wing raise
warm glow
small sparkle
```

Timing:

```text
short celebration: 500–900 ms
journey complete celebration: 900–1400 ms
```

Avoid:

```text
wild celebration
jackpot energy
explosive confetti
trophy-race framing
```

---

## 9. Progress / Summary Animation

The progress-summary engine owns progress tracking, educational mastery, save/sync, replay, continue, return, Healthy Play, and parent/teacher snapshot behavior. 

---

### 9.1 Progress Tracker Update

Triggered after each completed node/event.

Animation:

```text
completed stop marker fills
revealed trail percentage increments
environment badge appears
progress bar fills smoothly
current node indicator updates
```

Timing:

```text
marker fill: 200–350 ms
progress bar fill: 400–700 ms
badge appearance: 250–450 ms
```

Reduced Motion:

```text
progress values update statically
no bar sweep
```

High Contrast:

```text
completed/incomplete states use icons + patterns
not color alone
```

---

### 9.2 Milestone Feedback

Triggered on milestone node.

Animation:

```text
milestone badge appears
cloud clears around milestone
Phoenix guide celebrates calmly
progress card updates
```

Timing:

```text
badge pop: 250–400 ms
cloud clear: 600–900 ms
calm celebration: 700–1000 ms
```

Tone:

```text
learning progress
not prize payout
```

---

### 9.3 Round Summary Entrance

Triggered when journey completes.

Animation:

```text
map dims slightly
summary card fades in
completed stops populate
typing stats populate
support usage appears
vocabulary/comprehension progress appears
save status begins
```

Timing:

```text
summary panel fade: 300–500 ms
stat rows stagger: 60–120 ms each
save indicator: after summary rows complete
```

Reduced Motion:

```text
summary appears instantly or simple fade
no stagger
```

---

### 9.4 Parent / Teacher Snapshot

Animation:

```text
snapshot panel slides/fades softly
private progress chips appear
save status icon appears
```

Tone:

```text
adult-readable
private
supportive
no ranking
```

---

## 10. Save / Sync Animation

### 10.1 Save Success

Animation:

```text
save cloud/check icon appears
progress saved glow
Phoenix thumbs-up or calm nod
continue/replay/return button shells activate
```

Timing:

```text
save icon: 250–400 ms
progress saved glow: 500–700 ms
button activation: 150–250 ms
```

Avoid:

```text
currency reward
bonus payout
store unlock
```

---

### 10.2 Sync-Later / Offline-Safe

Animation:

```text
cloud sync icon appears
gentle rotating or dotted sync indicator
local progress protected badge appears
Phoenix calm reassurance
options remain available
```

Timing:

```text
sync indicator loop: 1800–2500 ms
status transition: 300–500 ms
```

Reduced Motion:

```text
static sync-later icon
no rotation
```

Do not show:

```text
raw backend error
database error
red alert
panic state
student-facing technical failure
```

---

## 11. Replay / Continue / Return Animation

### 11.1 Replay Journey

Animation:

```text
completed route remains visible
alternate clouded branches softly glow
replay route preview appears
Phoenix invites another journey
```

Timing:

```text
replay preview: 400–700 ms
route reset transition: 500–800 ms
```

Tone:

```text
exploratory
optional
not punitive
```

---

### 11.2 Continue Journey / Next Trail

Animation:

```text
new trail card appears
new cloud-covered route preview fades in
current progress handoff icon appears
Phoenix points forward
```

Timing:

```text
next trail card: 300–500 ms
cloud preview fade: 400–700 ms
```

---

### 11.3 Return to Gaming

Animation:

```text
progress saved icon confirms
summary card collapses to compact handoff
route unmounts
shared Gaming hub transition begins
```

Timing:

```text
handoff collapse: 300–500 ms
route exit: shared app transition timing
```

Rule:

```text
Do not duplicate the Gaming hub UI.
Use shared navigation.
```

---

## 12. Healthy Play Animation

Triggered by session threshold or post-journey reminder.

Animation:

```text
calm pause card appears
soft heart/leaf/rest icon glows
Phoenix rests or breathes calmly
progress protected indicator appears
resume / continue later / return options appear
```

Timing:

```text
pause card fade: 300–500 ms
breathing ring loop: 2500–4000 ms
option buttons: 200–300 ms
```

Tone:

```text
calm
optional
supportive
non-urgent
```

Avoid:

```text
alarm
countdown pressure
guilt
danger styling
punishment
```

---

## 13. Accessibility Animation Rules

### Reduced Motion Global Behavior

When Reduced Motion is enabled:

```text
disable cloud drift
disable sweeping path reveals
disable fast sparkles
disable repeated pulsing
disable Phoenix idle movement
disable staggered summary animations
use simple fades or instant state changes
show static outlines for revealed/current/completed states
```

Allowed:

```text
single fade-in
static outline
static icon change
static pattern boundary
```

---

### High Contrast Global Behavior

When High Contrast is enabled:

```text
use thick outlines
use pattern fills
use icons for state changes
use strong input borders
use high-contrast cloud boundaries
show completed/current/hidden states with shape differences
avoid color-only meaning
```

Animation should not reduce readability.

---

## 14. Timing Reference Table

```text
Cloud idle drift: 6–12s loop
Node reveal: 900–1500ms
Path reveal: 1200–1800ms
Branch reveal: 600–1000ms
Token short move: 600–900ms
Token medium move: 900–1300ms
Accepted answer glow: 250–400ms
Partial answer support: 300–500ms
Hint reveal: 250–800ms
Read-aloud pulse: 1000–1800ms loop
Progress bar fill: 400–700ms
Summary entrance: 300–500ms
Save success: 250–700ms
Sync-later loop: 1800–2500ms
Healthy Play breathing ring: 2500–4000ms loop
```

---

## 15. Animation Asset Mapping

```text
background.png
- static base world
- supports cloud overlay and route reveal

sprite-sheet-expedition-icons.png
- expedition token
- current/completed/start/goal/milestone markers
- compact progress icons

sprite-sheet-environment-events.png
- event object before/after states
- completed environment visuals

sprite-sheet-choice-prompts.png
- prompt frames
- target highlight strips
- answer boxes
- hint frames
- read-aloud prompt accents

sprite-sheet-feedback-effects.png
- accepted answer glow
- hint shimmer
- save glow
- Healthy Play calm effects
- soft retry effects

sprite-sheet-expedition-mascot-phoenix.png
- guide idle
- guide pointing
- guide listening
- guide hint
- guide encouragement
- guide celebration
- guide calm/rest

sprite-sheet-cloud-reveal-effects.png
- cloud cover
- cloud edges
- node reveal
- path reveal
- branch reveal
- goal reveal
- wrong-path cloud
- reduced-motion cloud states
- high-contrast cloud states
```

---

## 16. Animation Guardrails

Do not animate:

```text
coins
gems
cash
wallet
store
shop
loot
treasure chest
jackpot burst
public leaderboard
ranking race
combat effects
weapon effects
enemy attacks
damage states
injury states
starvation/disease/death imagery
Oregon Trail wagon imagery
pioneer/frontier survival hardship
raw backend errors
database errors
Game Over
You Lost
Wrong!
Failure!
shame feedback
support penalties
```

Do not use:

```text
screen shake for wrong answers
aggressive red flashes
buzzer shake
danger signs
panic animation
fast flashing
motion-heavy effects without Reduced Motion alternative
color-only state changes without High Contrast alternative
```

---

## 17. Final Animation Intent

Discovery Trails Cloudy MVP animation should make the student feel:

```text
I discovered something.
I understand what to do next.
My typing changed the world.
Hints help me keep going.
The Phoenix is cheering me on.
My progress is safe.
I can replay, continue, or come back later.
```

The final experience should be:

```text
soft clouds hide the unknown
current choices are clear
prompts are narrated when needed
target answers are highlighted
typing receives gentle guidance
correct answers open the trail
wrong/partial answers bring support
the token moves forward
progress updates privately
save is calm and safe
summary celebrates learning mastery
```

```
```
