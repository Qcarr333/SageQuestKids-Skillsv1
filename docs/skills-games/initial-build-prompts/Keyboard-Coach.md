You are working inside an existing K–5 educational web application.

Goal:
Build a global shared educational overlay system called “Keyboard Coach.”

Keyboard Coach is NOT a standalone game.

It is:
# a reusable instructional support system
used across all keyboard-based games and future educational modules.

Primary purpose:
Teach:
- proper finger placement
- home row familiarity
- keyboard navigation
- finger transitions
- typing confidence
- keyboard muscle memory

Keyboard Coach should integrate into:
- Typing Meteor Defense
- Word Builder Farm
- Math Key Quest
- Keyboard Expedition
- Rhythm Row Typing
- Code Keys Workshop
- Discovery Trails
- Droplets
- Word Storm
- future Reading/Typing/Coding modules

Important:
Keyboard Coach should function as:
# a lightweight shared overlay system
that can be enabled, disabled, repositioned, minimized, or configured globally.

Do NOT create:
- a separate app
- a separate authentication system
- monetization
- ads
- public social systems
- chat/messaging

Core philosophy:
Keyboard Coach should:
- reduce typing anxiety
- scaffold learning
- visually teach movement
- reinforce correct habits
- remain calm and non-intrusive

The system should feel:
- supportive
- modern
- educational
- smooth
- approachable

NOT:
- robotic
- overwhelming
- visually noisy
- punitive

--------------------------------------------------
PRIMARY FUNCTIONALITY
--------------------------------------------------

Keyboard Coach should provide:
1. Animated keyboard visualization
2. Highlighted target key
3. Finger placement guidance
4. Home row visualization
5. Finger transition animations
6. Keyboard familiarity scaffolding
7. Optional typing hints
8. Accessibility support
9. Reusable APIs/hooks for all games

--------------------------------------------------
CORE UX REQUIREMENTS
--------------------------------------------------

Keyboard Coach must:
- stay out of the main gameplay area
- avoid obstructing educational content
- remain readable on desktop/tablet
- support responsive resizing
- support transparency/opacity options
- support minimized mode
- support hidden mode

Recommended default placement:
- bottom center
OR
- bottom right

Allow configurable placement.

--------------------------------------------------
LOOK AND FEEL
--------------------------------------------------

Visual style:
- modern
- soft neon highlights
- rounded keys
- clean keyboard layout
- calm animations
- subtle glows
- readable labels

Avoid:
- flashing
- rapid movement
- aggressive effects
- distracting particle overload

Suggested colors:
- soft blues
- teal highlights
- purple glow accents
- white/light gray keycaps
- warm home-row indicators

Accessibility:
- high contrast mode
- reduced motion mode
- scalable sizing

--------------------------------------------------
KEYBOARD LAYOUT
--------------------------------------------------

Support:
- standard QWERTY layout

Required visible rows:
- number row
- QWERTY row
- ASDF row
- ZXCV row
- spacebar

Optional later support:
- modifier keys
- enter
- tab
- shift
- punctuation overlays

For MVP:
focus on:
- letters
- numbers
- core punctuation/symbols

--------------------------------------------------
HOME ROW SUPPORT
--------------------------------------------------

Keyboard Coach should clearly visualize:
- A S D F
- J K L ;

These should:
- glow softly
- remain subtly highlighted
- indicate resting position

Show:
- left hand
- right hand
- finger starting locations

This is:
# one of the most important educational features.

--------------------------------------------------
FINGER GUIDANCE
--------------------------------------------------

Show simplified animated hands or finger indicators.

Required:
- show which finger should press the target key
- animate finger movement from home row to target key
- return finger to home row after press

Examples:
- press F → left index finger highlights
- press P → right pinky highlights
- press 5 → left index finger stretches upward

The animation should:
- be smooth
- be readable
- not be overly realistic
- not be creepy/human-like

Recommended:
- simplified hand silhouettes
OR
- floating finger indicators

--------------------------------------------------
KEY HIGHLIGHTING
--------------------------------------------------

When games provide target keys:
Keyboard Coach should:
- highlight the active target key
- optionally pulse gently
- optionally preview the next key

Support:
- single-key mode
- multi-key sequence mode
- word mode
- sentence mode

Examples:
- type “cat”
- highlight C → A → T progressively

--------------------------------------------------
TRANSITION GUIDANCE
--------------------------------------------------

One of the MOST important systems.

Keyboard Coach should visually show:
- movement from home row to target key
- movement between keys
- return-to-home-row guidance

Examples:
- F → J
- D → K
- A → P
- typing full words

This helps:
# muscle memory development.

Most typing systems fail to teach this properly.

--------------------------------------------------
GAME INTEGRATION API
--------------------------------------------------

Create a reusable API/hook system.

Example:
setKeyboardTargets([
  {
    key: "A",
    finger: "left_pinky"
  }
])

Support:
- single key
- multiple key sequences
- word sequences
- custom hints
- timing synchronization

Games should be able to:
- start overlay
- pause overlay
- hide overlay
- feed next target keys
- change modes dynamically

--------------------------------------------------
DISPLAY MODES
--------------------------------------------------

Support multiple modes.

1. Full Coach Mode
- full keyboard
- hands/fingers
- transitions
- active key highlighting

2. Simplified Mode
- keyboard only
- no hands

3. Compact Mode
- smaller docked keyboard
- active key only

4. Hidden Mode
- fully disabled

--------------------------------------------------
GRADE-BASED DEFAULTS
--------------------------------------------------

Kindergarten–1st:
- Full Coach Mode default
- large keys
- slower transitions
- strong home-row visibility

2nd–3rd:
- Full or Simplified default
- moderate guidance

4th–5th:
- Simplified or Compact default
- optional advanced symbol support

Allow user override.

--------------------------------------------------
ADVANCED SYMBOL SUPPORT
--------------------------------------------------

Support later integration for:
- numbers
- punctuation
- coding symbols

Examples:
- =
- +
- (
- )
- ;
- _
- <
- >

Important for:
- Math Key Quest
- Code Keys Workshop
- future Coding module

--------------------------------------------------
ANIMATION REQUIREMENTS
--------------------------------------------------

Animations should be:
- smooth
- calm
- low-motion friendly
- educational
- readable

Avoid:
- flashy transitions
- dramatic bouncing
- excessive pulsing

Reduced motion mode:
- minimal animations
- static highlights only

--------------------------------------------------
AUDIO SUPPORT
--------------------------------------------------

Use optional soft audio cues only.

Allowed:
- gentle tap
- soft key sound
- subtle confirmation tone

Avoid:
- mechanical keyboard spam
- loud clicks
- typewriter noise overload
- buzzer sounds

Audio must respect:
- mute setting
- global sound setting

--------------------------------------------------
ACCESSIBILITY REQUIREMENTS
--------------------------------------------------

Required:
- reduced motion support
- scalable size
- high contrast mode
- colorblind-safe highlights
- keyboard navigable settings
- touch-friendly settings
- low-vision readability

Avoid:
- relying solely on color
- tiny labels
- flashing indicators

--------------------------------------------------
SETTINGS SYSTEM
--------------------------------------------------

Create persistent user settings.

Recommended settings:
- keyboard_coach_enabled
- keyboard_coach_mode
- keyboard_coach_position
- keyboard_coach_opacity
- keyboard_coach_size
- keyboard_coach_show_hands
- keyboard_coach_show_home_row
- keyboard_coach_reduced_motion

Use existing user settings infrastructure if available.

Persist settings via Supabase.

--------------------------------------------------
SUPABASE INTEGRATION
--------------------------------------------------

Use existing user profile/settings system.

Save:
- overlay preferences
- accessibility settings
- coach mode preferences

Do NOT:
- store unnecessary personal information

Use safe upsert patterns.

If save fails:
- continue locally
- retry quietly
- do not interrupt gameplay

--------------------------------------------------
PERFORMANCE REQUIREMENTS
--------------------------------------------------

Keyboard Coach must:
- render efficiently
- avoid heavy re-renders
- avoid blocking gameplay
- support multiple games cleanly

Recommended:
- memoized components
- lightweight animation system
- shared context/provider
- reusable hooks

Avoid:
- game-specific hardcoding
- duplicated keyboard logic
- excessive animation libraries

--------------------------------------------------
TECHNICAL ARCHITECTURE
--------------------------------------------------

Recommended structure:
- KeyboardCoachProvider
- KeyboardCoachOverlay
- VisualKeyboard
- FingerGuideLayer
- HomeRowGuide
- KeyboardCoachSettings
- useKeyboardCoach hook

Games should:
- consume shared APIs
- not duplicate keyboard logic

--------------------------------------------------
COMPONENT REQUIREMENTS
--------------------------------------------------

Create reusable components:
- KeyboardCoachOverlay
- VisualKeyboard
- FingerGuideLayer
- HomeRowGuide
- ActiveKeyHighlight
- TransitionPathVisualizer
- KeyboardCoachSettingsPanel
- CompactKeyboardCoach
- useKeyboardCoach hook

--------------------------------------------------
TESTING CHECKLIST
--------------------------------------------------

Verify:
1. Keyboard Coach can appear globally across games
2. Overlay does not obstruct gameplay
3. Target keys highlight correctly
4. Finger guidance works
5. Home row guidance works
6. Transition guidance works
7. Multi-key word guidance works
8. Reduced motion works
9. Compact mode works
10. Hidden mode works
11. Settings persist
12. Overlay resizes correctly
13. Desktop/tablet responsiveness works
14. Overlay performance remains smooth
15. Sound toggle works or is safely stubbed
16. Color contrast remains accessible
17. Games can dynamically update target keys
18. Overlay can be paused/resumed
19. Overlay integrates cleanly across all typing games
20. Supabase preference persistence works safely

--------------------------------------------------
DELIVERABLE
--------------------------------------------------

Deliver:
1. Global Keyboard Coach overlay system
2. Shared provider/context architecture
3. Reusable keyboard guidance components
4. Finger transition visualization
5. Home-row guidance system
6. Accessibility support
7. Persistent settings integration
8. Integration-ready hooks/APIs for all typing games

Important:
Prioritize:
- educational clarity
- calm UX
- maintainability
- accessibility
- reusable architecture
- smooth integration across the entire platform
over visual complexity.