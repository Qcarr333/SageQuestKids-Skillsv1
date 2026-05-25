Below are the **Discovery Trails Cloudy MVP sound notes**.

````markdown
# Discovery Trails — Sound Notes

Skill module: `Sage Quest Kids Skills`  
Game: `Discovery Trails`  
Mode: `Cloudy MVP`  
Primary mascot: Phoenix guide  
Primary player marker: expedition token / map marker  
Core loop: clouded trail → narrated prompt → highlighted lowercase target → typed answer → supportive validation → cloud reveal → progress update

---

## 1. Sound Philosophy

Discovery Trails should sound calm, curious, magical, and supportive.

The audio should help students understand:

```text
I am exploring.
I heard the prompt.
I know what to type.
My typing was accepted.
The trail opened.
My progress saved.
I can keep going.
````

Sound should **not** create stress, urgency, shame, or arcade pressure.

Sound style:

```text
soft adventure
storybook discovery
light magical sparkle
gentle map exploration
friendly educational UI
warm Phoenix guide support
calm progress feedback
```

Avoid:

```text
buzzers
alarms
harsh wrong-answer tones
danger sounds
combat sounds
casino reward sounds
jackpot sounds
cash/register sounds
failure stingers
public competition fanfare
survival hardship audio
```

The choice/typing system should support narration, lowercase target display, Keyboard Coach support, case-insensitive validation, private hints, and supportive wrong/partial answer handling.  Progress and summary audio should reinforce mastery, save safety, replay, Healthy Play, and shared progress handoff without currency or penalty framing. 

---

## 2. Required Sound Categories

```text
ambient loop
UI tap sounds
read-aloud narration states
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
accessibility-safe variants
```

---

## 3. Ambient Sound Bed

### 3.1 Main Map Ambient Loop

Use during the Cloudy MVP map screen.

Sound:

```text
soft breeze
gentle distant birds
light magical shimmer
soft map-paper rustle
very subtle discovery ambience
```

Mood:

```text
bright
safe
calm
curious
outdoor adventure
```

Loop length:

```text
30–60 seconds
seamless loop
low volume
non-distracting
```

Volume:

```text
default: 15–25%
duck under narration: 5–10%
mute if sound disabled
```

Avoid:

```text
storm ambience
ominous cave drones
animal danger sounds
dramatic survival music
fast percussion
timer pressure
```

---

### 3.2 Environment Accent Layers

Optional subtle layers depending on current node.

```text
forest: soft leaves, distant birds
river: gentle water trickle
cave: soft airy echo, small sparkle drip
desert: warm breeze, soft sand movement
mountain: light wind, distant chime
ocean: gentle wave wash
jungle: soft leaves, distant friendly nature
ruins: quiet stone ambience, light mystery shimmer
observatory: soft telescope/space chime, gentle hum
```

Rules:

```text
environment accents should be quiet
do not overpower narration
do not imply danger
fade in/out smoothly when node changes
```

Timing:

```text
fade in: 700–1200 ms
fade out: 700–1200 ms
```

---

## 4. UI Sound Effects

### 4.1 General UI Tap

Use for safe navigation buttons, prompt controls, replay, continue, return, assist open.

Sound:

```text
soft wooden tap
light parchment click
gentle rounded button pop
```

Duration:

```text
60–120 ms
```

Tone:

```text
clean
small
friendly
not sharp
```

---

### 4.2 Panel Open / Close

Use for story panels, hint panels, assist panels, summaries.

Open sound:

```text
soft paper unfold
gentle card whoosh
small chime tail
```

Close sound:

```text
soft card tuck
quiet whoosh
```

Duration:

```text
open: 200–350 ms
close: 150–250 ms
```

Avoid:

```text
heavy modal slam
alert tone
dramatic whoosh
```

---

## 5. Read-Aloud / Narration Sounds

Read-aloud is a valid learning support and should never sound like “easy mode” or a penalty.

### 5.1 Read-Aloud Start

Triggered when narration begins.

Sound:

```text
soft speaker-on chime
gentle rising two-note cue
```

Duration:

```text
200–350 ms
```

Purpose:

```text
student knows narration started
```

---

### 5.2 Read-Aloud Active Loop / Pulse

Use very subtly while narration is active.

Sound:

```text
optional barely audible warm shimmer
or no loop at all, relying on visual speaker state
```

Recommendation:

```text
avoid continuous audio loops during narration
use visual state instead
```

---

### 5.3 Read-Aloud Replay

Triggered when student replays the prompt or hint.

Sound:

```text
soft rewind sparkle
small replay chime
```

Duration:

```text
150–250 ms
```

Rules:

```text
preserve typed input
do not restart the whole event harshly
do not play an error tone
```

---

### 5.4 Narration Completion

Triggered when narration ends.

Sound:

```text
gentle settle chime
small “ready” tone
```

Duration:

```text
150–250 ms
```

Purpose:

```text
student knows it is safe to type
```

---

## 6. Target Highlight Sounds

### 6.1 Target Word / Phrase Highlight

Triggered when the target answer placeholder becomes visually emphasized.

Sound:

```text
soft glow chime
gentle bell-like highlight
small magic dust cue
```

Duration:

```text
200–400 ms
```

Tone:

```text
helpful
clear
not reward-heavy
```

Rules:

```text
target answer displays lowercase in app
audio should cue attention, not announce correctness yet
```

---

### 6.2 Target-to-Keyboard Coach Handoff

Triggered when target answer connects to Keyboard Coach.

Sound:

```text
soft connection blip
gentle guide tone
small “follow this” chime
```

Duration:

```text
120–250 ms
```

Use sparingly.

---

## 7. Typing Sounds

Typing sounds should be soft and optional.

### 7.1 Correct Key / Typed Character

Triggered on typed key input when input is still valid or progressing.

Sound:

```text
soft key tick
light wooden tap
tiny rounded click
```

Duration:

```text
30–70 ms
```

Volume:

```text
very low
```

Avoid:

```text
mechanical harsh keyboard clack
loud clicks
arcade bleeps
```

---

### 7.2 Progress Block Fill

Triggered when a typed character fills a progress block.

Sound:

```text
tiny fill pop
soft bubble tick
```

Duration:

```text
50–100 ms
```

Optional:
Can be disabled if key sounds are already active.

---

### 7.3 Keyboard Coach Key Highlight

Triggered when Keyboard Coach advances to the next key.

Sound:

```text
soft guidance blip
light focus tick
```

Duration:

```text
50–100 ms
```

Rules:

```text
Keyboard Coach is valid support
no penalty sound
do not make it feel remedial
```

---

### 7.4 Multi-Word / Phrase Segment Completion

Triggered when a word group or phrase block completes.

Sound:

```text
soft phrase-complete chime
small connected-note tone
```

Duration:

```text
150–250 ms
```

Use for older-grade multi-word responses.

---

## 8. Validation Feedback Sounds

### 8.1 Accepted Answer

Triggered when validation result is accepted.

Sound:

```text
warm accepted chime
soft two-note success
light sparkle tail
```

Duration:

```text
350–700 ms
```

Tone:

```text
encouraging
not overexcited
not casino-like
```

Layering:

```text
accepted chime
then route/cloud reveal sound
```

Avoid:

```text
jackpot
coin collect
cash register
big fanfare
crowd cheer
trophy-race sound
```

---

### 8.2 Accepted With Support

Triggered when a close/typo-supported response is accepted with support.

Sound:

```text
gentle accepted chime
slightly softer than normal accepted answer
```

Duration:

```text
300–500 ms
```

Tone:

```text
supportive
non-judgmental
```

---

### 8.3 Partial / Incomplete Answer

Triggered when answer is incomplete or partially matching.

Sound:

```text
soft nudge tone
gentle “try next” chime
quiet clue ping
```

Duration:

```text
150–300 ms
```

Rules:

```text
do not sound like failure
do not buzz
do not punish
```

Avoid:

```text
buzzer
low error horn
negative beep
red-alert tone
input shake sound
```

---

### 8.4 Wrong / Not Useful Answer

Triggered when answer is wrong or does not help progress.

Sound:

```text
soft lavender retry shimmer
gentle cloud puff
quiet hint-available cue
```

Duration:

```text
250–500 ms
```

Tone:

```text
safe
calm
try-again
supportive
```

Rules:

```text
current node remains revealed
clouds do not reveal
hint remains available
no progress penalty
```

Do not use:

```text
Wrong!
Failure!
Game Over!
You Lost!
buzzers
alarms
danger stingers
```

---

## 9. Hint Sounds

Hints are private, supportive, and non-punitive.

### 9.1 Hint Available

Triggered after partial/wrong response or support threshold.

Sound:

```text
soft lightbulb ping
gentle clue shimmer
```

Duration:

```text
200–350 ms
```

Volume:

```text
low-medium
```

---

### 9.2 Hint Reveal Level 1

Triggered when student taps hint.

Sound:

```text
lantern glow
soft paper reveal
small sparkle
```

Duration:

```text
300–600 ms
```

Tone:

```text
helpful
curious
private
```

---

### 9.3 Hint Reveal Level 2

Triggered for more direct support.

Sound:

```text
slightly clearer clue chime
soft focus tone
```

Duration:

```text
300–500 ms
```

Rules:

```text
do not escalate like warning
do not imply the student failed
```

---

### 9.4 Hint Read-Aloud

Triggered when hint narration plays.

Sound:

```text
same as read-aloud start
slightly softer
```

Duration:

```text
200–300 ms
```

---

## 10. Cloud Reveal Sounds

Cloud reveal is a core gameplay communication layer for Cloudy MVP.

### 10.1 Cloud Idle

Sound:

```text
no constant cloud sound recommended
```

Optional:

```text
very soft airy loop within ambient track
```

Avoid separate cloud idle sound loops to prevent clutter.

---

### 10.2 Node Reveal

Triggered when a new node appears.

Sound:

```text
soft cloud part
gentle sparkle rise
small discovery chime
```

Duration:

```text
500–900 ms
```

Layering:

```text
cloud puff + light chime
```

Reduced Sound option:

```text
single gentle chime only
```

---

### 10.3 Path Reveal

Triggered after accepted answer or event solution.

Sound:

```text
soft whoosh through clouds
map-line shimmer
gentle trail chime
```

Duration:

```text
700–1200 ms
```

Tone:

```text
discovery
progress
safe adventure
```

Avoid:

```text
explosion
power-up blast
slot-machine line
coin trail
```

---

### 10.4 Branch Choice Reveal

Triggered when 1–2 next route options appear.

Sound:

```text
two soft cloud puffs
small fork-path chime
```

Duration:

```text
500–900 ms
```

Purpose:

```text
student understands new choices are available
```

---

### 10.5 Wrong Path / Reroute Cloud

Triggered when path does not progress.

Sound:

```text
soft cloud cover
gentle “not this way yet” puff
lavender support shimmer
```

Duration:

```text
300–600 ms
```

Tone:

```text
safe
non-punitive
calm
```

Do not use:

```text
blocked alarm
wall hit
danger tone
loss sound
```

---

### 10.6 Goal Reveal

Triggered at journey completion.

Sound:

```text
warm sunrise swell
soft cloud part
gentle completion chime
Phoenix small happy chirp optional
```

Duration:

```text
1000–1800 ms
```

Avoid:

```text
huge fanfare
jackpot
treasure chest
cash reward
```

---

## 11. Expedition Token Sounds

### 11.1 Token Idle

Recommendation:

```text
no continuous idle sound
```

The token can pulse visually without audio.

---

### 11.2 Token Movement

Triggered when token moves along revealed path.

Sound:

```text
soft footstep/map tap sequence
light compass tick
small travel whoosh
```

Duration:

```text
matches movement duration
600–1800 ms depending on path length
```

Tone:

```text
gentle movement
not racing
not vehicle-like
```

Avoid:

```text
engine sounds
wagon sounds
horse/ox sounds
racing whoosh
competitive countdown
```

---

### 11.3 Token Arrival

Triggered when token reaches new node.

Sound:

```text
soft landing tap
small location ping
```

Duration:

```text
120–250 ms
```

---

### 11.4 Completed Node Marker

Triggered when previous node becomes completed.

Sound:

```text
soft check chime
tiny badge tap
```

Duration:

```text
150–250 ms
```

---

## 12. Environment Event Resolution Sounds

Each environment event can have a small completion sound.

Rules:

```text
safe
non-threatening
not survivalist
not destructive
no injury/death/disaster tone
```

### River / Bridge Resolved

```text
gentle water sparkle
wooden plank soft tap
route-open chime
```

### Cave Clue Solved

```text
soft echo sparkle
lantern glow
tiny discovery chime
```

### Desert Route Revealed

```text
warm breeze
sand shimmer
sunrise chime
```

### Snowy Mountain Path Cleared

```text
soft snow puff
clear bell
light wind settle
```

### Ocean / Island Route Opened

```text
gentle wave
shell chime
soft map sparkle
```

### Jungle Path Discovered

```text
soft leaf rustle
friendly bird chirp
green path chime
```

### Observatory / Signal Activated

```text
soft telescope click
gentle beacon tone
star chime
```

### Camp / Rest Event Completed

```text
soft campfire crackle
warm cozy chime
calm rest tone
```

Avoid:

```text
thunder
monster sounds
combat impacts
danger alarms
hard crash sounds
```

---

## 13. Phoenix Guide Sounds

The Phoenix should sound friendly and light, not loud or distracting.

### 13.1 Phoenix Idle

Recommendation:

```text
no constant idle sound
```

Optional rare sound:

```text
tiny warm chirp every 20–45 seconds max
```

Only if not annoying.

---

### 13.2 Phoenix Prompt Support

Triggered when Phoenix points to prompt or target.

Sound:

```text
soft friendly chirp
tiny feather flutter
```

Duration:

```text
100–250 ms
```

---

### 13.3 Phoenix Encouragement

Triggered on partial/wrong support.

Sound:

```text
gentle reassuring chirp
soft wing flutter
```

Duration:

```text
150–300 ms
```

Tone:

```text
you can try again
not disappointed
```

Avoid:

```text
sad chirp
scolding tone
panic sound
```

---

### 13.4 Phoenix Celebration

Triggered on accepted answer, milestone, journey complete.

Sound:

```text
happy but small chirp
warm sparkle
soft wing flutter
```

Duration:

```text
250–700 ms
```

Journey complete can be slightly fuller but still calm.

---

### 13.5 Phoenix Healthy Play

Triggered during Healthy Play reminder.

Sound:

```text
soft sleepy chirp
gentle breath tone
warm rest chime
```

Duration:

```text
400–800 ms
```

Tone:

```text
calm
restful
optional
```

---

## 14. Progress / Summary Sounds

### 14.1 Progress Tracker Update

Triggered after completed node/event.

Sound:

```text
soft progress tick
small badge fill chime
```

Duration:

```text
150–300 ms
```

If multiple stats update:

```text
stagger sounds lightly
avoid rapid repeated ticks
```

---

### 14.2 Milestone Reached

Sound:

```text
warm star chime
soft route milestone tone
Phoenix happy chirp optional
```

Duration:

```text
500–900 ms
```

Tone:

```text
learning progress
not prize payout
```

---

### 14.3 Round Summary Entrance

Sound:

```text
soft card reveal
gentle completion chord
```

Duration:

```text
500–900 ms
```

Avoid:

```text
victory fanfare
leaderboard reveal
scoreboard drumroll
```

---

### 14.4 Typing Performance Summary

Sound:

```text
soft progress meter fill
gentle skill-growth tone
```

Duration:

```text
300–600 ms
```

---

### 14.5 Vocabulary / Comprehension Summary

Sound:

```text
page turn
small knowledge chime
soft sparkle
```

Duration:

```text
300–600 ms
```

---

### 14.6 Parent / Teacher Snapshot

Sound:

```text
soft paper slide
quiet confirmation tone
```

Duration:

```text
250–500 ms
```

Tone:

```text
private
adult-readable
calm
not evaluative
```

---

## 15. Save / Sync Sounds

### 15.1 Save Started

Sound:

```text
soft cloud upload tick
quiet sync start tone
```

Duration:

```text
150–250 ms
```

Optional; avoid too many save sounds.

---

### 15.2 Save Success

Sound:

```text
cloud check chime
soft confirmation tone
```

Duration:

```text
400–700 ms
```

Tone:

```text
safe
complete
calm
```

---

### 15.3 Sync-Later / Offline-Safe

Sound:

```text
soft cloud hold tone
gentle pending chime
```

Duration:

```text
300–500 ms
```

Tone:

```text
reassuring
not alarming
```

Do not use:

```text
error buzzer
system alert
red warning beep
computer crash sound
```

---

### 15.4 Retry Sync

Sound:

```text
very subtle sync tick
```

Duration:

```text
100–200 ms
```

Only if user-visible.

---

## 16. Replay / Continue / Return Sounds

### 16.1 Replay Journey

Sound:

```text
soft circular whoosh
map reset shimmer
```

Duration:

```text
400–700 ms
```

Tone:

```text
explore again
not redo punishment
```

---

### 16.2 Continue Journey / Next Trail

Sound:

```text
forward path chime
gentle trail-opening tone
```

Duration:

```text
400–700 ms
```

---

### 16.3 Return to Gaming

Sound:

```text
soft page close
gentle navigation tone
```

Duration:

```text
250–500 ms
```

Rule:

```text
use shared app navigation sound if one exists
do not create conflicting global navigation audio
```

---

## 17. Healthy Play Sounds

Healthy Play should feel calm and optional.

### 17.1 Healthy Play Reminder

Sound:

```text
soft breath bell
gentle leaf chime
warm rest tone
```

Duration:

```text
700–1200 ms
```

Tone:

```text
calm
kind
not urgent
not disciplinary
```

Avoid:

```text
alarm clock
countdown
warning beep
guilt tone
danger cue
```

---

### 17.2 Resume After Healthy Play

Sound:

```text
soft welcome-back chime
gentle trail-ready tone
```

Duration:

```text
300–500 ms
```

---

## 18. Accessibility Sound Rules

### 18.1 Sound Toggle

If sound is off:

```text
mute all non-essential sounds
keep visual feedback complete
read-aloud should follow separate narration setting if available
```

Recommended separation:

```text
sound effects toggle
read-aloud/narration toggle
ambient music toggle
```

---

### 18.2 Reduced Motion + Audio

Reduced Motion does not necessarily mean reduced sound, but avoid audio that implies fast visual motion.

When Reduced Motion is enabled:

```text
use shorter simpler cues
avoid sweeping whooshes
avoid rapid repeated sparkles
avoid strong motion-linked panning
```

---

### 18.3 High Contrast + Audio

High Contrast does not require different audio, but audio can help reinforce state.

Use:

```text
distinct but gentle cues for accepted, hint, save, and route reveal
```

Avoid:

```text
color-dependent language in narration
```

---

### 18.4 Sensory-Safe Mode

Potential future setting.

Use:

```text
lower volume
fewer sounds
no ambient loop
single confirmation cue only
no mascot chirps
no repeated pulse sounds
```

---

## 19. Suggested Audio Mix Levels

Relative volume guide:

```text
ambient loop: 15–25%
environment accents: 10–20%
UI taps: 25–35%
typing taps: 15–25%
read-aloud narration: 80–100%
read-aloud start/end cues: 30–45%
accepted answer chime: 40–55%
hint cue: 30–45%
wrong/partial support cue: 25–40%
cloud reveal: 35–50%
route reveal: 35–50%
Phoenix chirps: 25–40%
save success: 35–50%
Healthy Play: 30–45%
```

Narration should always be the clearest audio layer.

Ducking rules:

```text
when narration plays:
  ambient drops to 5–10%
  environment accents drop to 0–5%
  nonessential UI sounds reduce by 30–50%
```

---

## 20. File Naming Recommendations

Potential audio asset paths:

```text
/assets/skills/discovery-trails/audio/ambient-map-loop.mp3
/assets/skills/discovery-trails/audio/ui-tap-soft.wav
/assets/skills/discovery-trails/audio/panel-open.wav
/assets/skills/discovery-trails/audio/panel-close.wav
/assets/skills/discovery-trails/audio/read-aloud-start.wav
/assets/skills/discovery-trails/audio/read-aloud-complete.wav
/assets/skills/discovery-trails/audio/target-highlight.wav
/assets/skills/discovery-trails/audio/typing-key-soft.wav
/assets/skills/discovery-trails/audio/keyboard-coach-next-key.wav
/assets/skills/discovery-trails/audio/answer-accepted.wav
/assets/skills/discovery-trails/audio/answer-partial-support.wav
/assets/skills/discovery-trails/audio/hint-available.wav
/assets/skills/discovery-trails/audio/hint-reveal.wav
/assets/skills/discovery-trails/audio/cloud-node-reveal.wav
/assets/skills/discovery-trails/audio/cloud-path-reveal.wav
/assets/skills/discovery-trails/audio/cloud-branch-reveal.wav
/assets/skills/discovery-trails/audio/cloud-reroute-soft.wav
/assets/skills/discovery-trails/audio/goal-reveal.wav
/assets/skills/discovery-trails/audio/token-move.wav
/assets/skills/discovery-trails/audio/token-arrive.wav
/assets/skills/discovery-trails/audio/event-river-resolved.wav
/assets/skills/discovery-trails/audio/event-cave-clue.wav
/assets/skills/discovery-trails/audio/event-observatory-signal.wav
/assets/skills/discovery-trails/audio/phoenix-support-chirp.wav
/assets/skills/discovery-trails/audio/phoenix-celebrate-soft.wav
/assets/skills/discovery-trails/audio/progress-update.wav
/assets/skills/discovery-trails/audio/milestone-reached.wav
/assets/skills/discovery-trails/audio/round-summary-open.wav
/assets/skills/discovery-trails/audio/save-success.wav
/assets/skills/discovery-trails/audio/sync-later.wav
/assets/skills/discovery-trails/audio/replay-journey.wav
/assets/skills/discovery-trails/audio/continue-journey.wav
/assets/skills/discovery-trails/audio/return-to-gaming.wav
/assets/skills/discovery-trails/audio/healthy-play-reminder.wav
/assets/skills/discovery-trails/audio/healthy-play-resume.wav
```

---

## 21. Sound Implementation Notes

### Shared audio manager

Discovery Trails should use the shared app audio manager if available.

Do not create duplicate global sound systems.

Recommended channels:

```ts
type DiscoveryAudioChannel =
  | "ambient"
  | "environment"
  | "ui"
  | "typing"
  | "narration"
  | "feedback"
  | "cloudReveal"
  | "mascot"
  | "save"
  | "healthyPlay";
```

### Sound event object

```ts
type DiscoverySoundEvent = {
  id: string;
  channel: DiscoveryAudioChannel;
  assetPath: string;
  volume?: number;
  duckDuringNarration?: boolean;
  respectSoundToggle: boolean;
  respectNarrationToggle?: boolean;
  reducedMotionVariant?: string;
  sensorySafeVariant?: string;
};
```

### Example trigger map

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

## 22. Sound Guardrails

Do not include sounds that imply:

```text
money reward
coin collection
jackpot
slot machine
store purchase
loot drop
weapon impact
enemy attack
damage
injury
death
starvation
disease
danger alarm
public ranking
failure punishment
student shame
technical crash
raw backend failure
```

Do not use:

```text
cash register
coin shower
casino chime
buzzer
siren
alarm clock
combat hit
explosion
monster growl
screaming
dramatic fail horn
game over sting
leaderboard fanfare
```

---

## 23. Final Sound Intent

Discovery Trails Cloudy MVP should sound like:

```text
a gentle educational adventure map
a safe storybook expedition
a supportive typing coach
a magical cloud-reveal journey
a calm progress celebration
```

The student should feel:

```text
I can listen.
I know what to type.
Hints help me.
My answer opened the trail.
The Phoenix is cheering me on.
My progress is safe.
I can keep exploring.
```

```
```
