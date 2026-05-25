You are working inside an existing K–5 educational web application.

Goal:
Build a new Gaming module mini-game: “Shakerz.”

This game helps K–5 students improve:
- mouse click precision
- reaction timing
- target acquisition
- visual tracking
- focus and concentration
- educational recognition speed
- hand-eye coordination

Important:
Shakerz should combine:
# click-training + environmental humor + educational interaction.

The tone should be:
- playful
- silly
- reactive
- animated
- educational

NOT:
- cruel
- destructive
- violent
- stressful

Use the existing:
- Gaming Hub
- grade selector
- XP/progression system
- user profile
- Supabase helper functions
- accessibility settings
- shared game components

Do not create:
- a new authentication system
- a new profile system
- monetization
- coins
- gems
- cash sounds
- store/shop systems
- public leaderboards
- chat/messaging

--------------------------------------------------
GAME ROUTE
--------------------------------------------------

Create or complete the page:
 /gaming/shakerz

--------------------------------------------------
GAMING HUB INTEGRATION
--------------------------------------------------

Add Shakerz as an additional game card in the Gaming Hub.

Game card:
Title: Shakerz
Description: Trigger silly tremors, complete educational click challenges, and watch tiny worlds react in playful ways.
Skills: Mouse clicking, focus, visual tracking, educational recognition
Recommended grades: K–5

--------------------------------------------------
CORE GAME CONCEPT
--------------------------------------------------

The player watches tiny animated environments where characters go about daily life.

Clickable “shake zones” appear.

When students click them:
- the ground wobbles
- objects shake
- characters react humorously
- the environment changes slightly
- educational goals progress

The gameplay is:
# playful interaction,
NOT:
# harming characters.

The characters should:
- react with surprise
- improvise
- adapt
- continue their day

Avoid:
- pain
- fear
- crying
- injury
- destruction humor

--------------------------------------------------
CORE GAMEPLAY LOOP
--------------------------------------------------

1. Student selects grade level or uses Gaming Hub selected grade.
2. Tiny environment appears.
3. Educational click targets begin spawning.
4. Student clicks correct targets.
5. Tremor/environment reaction occurs.
6. Characters react humorously.
7. XP and combo progress are awarded.
8. Scenario advances.
9. Progress saves to Supabase after the round.

--------------------------------------------------
LOOK AND FEEL
--------------------------------------------------

Visual style:
- playful miniature-world aesthetic
- slightly isometric/top-down perspective
- animated tiny environments
- soft exaggerated cartoon reactions
- modern polished educational style
- colorful but readable
- fun for K–5 without feeling babyish

Environment themes:
- campsite
- tiny town
- science lab
- park
- beach
- observatory
- backyard
- jungle camp
- tiny space station

Avoid:
- realistic disasters
- destruction-heavy visuals
- fear themes
- violent chaos
- dark humor

No:
- coins
- gems
- stores
- purchases
- cash visuals
- cash register sounds

--------------------------------------------------
IMPORTANT CAMERA STYLE
--------------------------------------------------

Use:
# slight angled/isometric 2D perspective.

NOT:
- pure top-down
- full side-scroller
- fully realistic 3D

This improves:
- readability
- humor visibility
- click clarity
- environmental depth

--------------------------------------------------
SCREEN LAYOUT
--------------------------------------------------

1. Top bar:
   - Back to Gaming button
   - Game title
   - Grade level
   - XP earned this round
   - Accuracy
   - Current streak/combo
   - Scenario progress
   - Sound toggle
   - Pause button

2. Main environment area:
   - Tiny world scene
   - Animated character(s)
   - Clickable shake zones
   - Environmental objects

3. Educational objective panel:
   - Current click challenge
   - Example:
     “Click all the nouns.”
     “Click the even numbers.”
     “Click the science words.”

4. Optional assist panel:
   - Simplified mode
   - Larger click targets
   - Hint mode

5. End-of-round summary:
   - XP earned
   - Accuracy
   - Targets completed
   - Best streak
   - Educational mastery
   - Scenario progress
   - Level progress
   - Play again
   - Return to Gaming

--------------------------------------------------
IMPORTANT DESIGN PHILOSOPHY
--------------------------------------------------

The fun comes from:
# environmental reactions and silly situations.

NOT:
# harming the characters.

Examples of safe humor:
- tent falls over
- picnic items bounce
- dog runs in circles
- books slide
- campfire flickers
- character drops map
- dishes wobble
- birds scatter
- signs tilt
- chair tips gently

The character should:
- recover
- adapt
- continue interacting

Avoid:
- injury
- panic
- cruelty
- emotional distress

--------------------------------------------------
EDUCATIONAL CLICK SYSTEM
--------------------------------------------------

The click zones should NOT always be generic circles.

They can contain:
- letters
- words
- numbers
- symbols
- shapes
- fractions
- grammar concepts
- science vocabulary

This transforms:
# clicking into educational targeting.

--------------------------------------------------
GRADE-BASED DIFFICULTY
--------------------------------------------------

Kindergarten:
- large targets
- simple shapes/colors
- very slow spawning
- very soft tremors

Examples:
Click all red circles
Click the letter A
Click the number 3

1st Grade:
- simple words
- sight words
- beginning sounds
- easy number recognition

Examples:
Click the word “cat”
Click all vowels

2nd Grade:
- nouns/verbs
- simple equations
- vocabulary
- sequencing clicks

Examples:
Click all nouns
Click the answer to 4 + 3

3rd Grade:
- multiplication
- grammar categories
- science vocabulary
- moderate speed

Examples:
Click all adjectives
Click all multiples of 5

4th Grade:
- fractions/decimals
- advanced vocabulary
- inference clues
- faster reactions

Examples:
Click equivalent fractions
Click the strongest evidence clue

5th Grade:
- advanced educational targeting
- coding/math/science terms
- multi-step click sequences
- faster challenge pacing

Examples:
Click variable → equation → answer
Click claim → evidence → reasoning

--------------------------------------------------
SCENARIO SYSTEM
--------------------------------------------------

Create reusable scenario architecture.

Suggested scenarios:
- setting up camp
- building tent
- cooking soup
- painting signs
- science experiment
- beach picnic
- repairing observatory
- planting garden
- reading map
- training robot helper

Each scenario should:
- contain environmental reactions
- support educational target overlays
- include humor safely

--------------------------------------------------
SCENARIO DATA STRUCTURE
--------------------------------------------------

Each scenario object should include:
- grade_level
- scenario_type
- educational_category
- objective
- clickable_targets
- environment_reactions
- xp_value
- difficulty

Example:
{
  grade_level: 2,
  scenario_type: "campsite",
  educational_category: "grammar",
  objective: "Click all the nouns.",
  clickable_targets: [
    { label: "tent", correct: true },
    { label: "run", correct: false },
    { label: "dog", correct: true }
  ],
  environment_reactions: [
    "tent_wobble",
    "campfire_flicker"
  ],
  xp_value: 20,
  difficulty: "easy"
}

Example advanced:
{
  grade_level: 5,
  scenario_type: "science_lab",
  educational_category: "fractions",
  objective: "Click all equivalent values.",
  clickable_targets: [
    { label: "0.5", correct: true },
    { label: "1/2", correct: true },
    { label: "1/3", correct: false }
  ],
  environment_reactions: [
    "books_slide",
    "robot_reacts"
  ],
  xp_value: 35,
  difficulty: "medium"
}

--------------------------------------------------
CLICK TARGET SYSTEM
--------------------------------------------------

Targets should:
- appear naturally in the environment
- remain readable
- support touch and mouse
- gently pulse or highlight

Avoid:
- flashing targets
- tiny click zones
- overwhelming clutter

Movement should:
- remain predictable
- stay accessible

--------------------------------------------------
TREMOR SYSTEM
--------------------------------------------------

IMPORTANT:
The “earthquake” effect should be:
# playful and controlled.

Use:
- gentle wobble
- object bounce
- environmental sway
- dust puff
- tiny camera shake

Avoid:
- violent screen shaking
- seizure-risk flashing
- aggressive movement

Reduced motion mode:
- minimal wobble
- object glow instead

--------------------------------------------------
CHARACTER REACTION SYSTEM
--------------------------------------------------

Characters should react:
- humorously
- safely
- expressively

Examples:
- looks around confused
- catches falling object
- runs after rolling item
- shrugs
- fixes tilted sign
- adjusts tent
- waves arms dramatically

Characters should NEVER:
- appear injured
- cry
- panic severely
- be harmed

--------------------------------------------------
COMBO/STREAK SYSTEM
--------------------------------------------------

Reward:
- accurate clicks
- educational mastery
- rhythm
- consistent focus

Examples:
- Tremor Chain
- Stability Combo
- Reaction Streak

Combo visuals:
- environment livens up
- stars sparkle
- environment becomes more colorful
- tiny world reacts positively

Avoid:
- arcade overload
- aggressive flashing

--------------------------------------------------
ROUND STRUCTURE
--------------------------------------------------

Default round:
- 60–90 seconds
OR
- complete scenario objectives

Include:
- Start
- Pause
- Resume
- End Scenario

--------------------------------------------------
FEEDBACK DESIGN
--------------------------------------------------

Correct:
- target reacts
- environment wobbles
- character reacts humorously
- XP awarded
- soft sparkle/chime

Incorrect:
- subtle cue
- allow retry
- no buzzer
- no harsh punishment

Missed targets:
- fade softly
- new opportunities appear

Avoid:
- game-over punishment
- harsh reset loops

--------------------------------------------------
XP AND PROGRESSION
--------------------------------------------------

Use competency XP, not currency.

Award XP for:
- correct clicks
- educational accuracy
- combo streaks
- scenario completion
- low mistake count
- improvement over previous sessions

Do not deduct XP.

Example XP:
- correct target: 5 XP
- combo bonus: 10 XP
- scenario completion: 20 XP
- high accuracy bonus: 15 XP
- new personal best: 20 XP bonus

--------------------------------------------------
SUPABASE INTEGRATION
--------------------------------------------------

Use existing logged-in user profile.
Use existing helper functions where possible:
- getUserGameProgress(userId, "shakerz")
- saveUserGameProgress(userId, "shakerz", progressData)
- awardXP(userId, "shakerz", amount, reason)
- calculateLevelFromXP(xp)

Save after each completed round:
- user_id
- game_key: shakerz
- grade_level
- xp
- level
- best_score
- total_sessions
- total_correct
- total_attempts
- accuracy
- current_difficulty
- best_streak
- mastered_categories
- game_specific_stats
- updated_at

Game-specific stats may include:
- click_accuracy
- combo_chain_length
- reaction_speed
- scenarios_completed
- educational_mastery
- assist_mode_used
- average_response_time

Use safe Supabase upsert patterns.
If Supabase save fails:
- continue locally
- show quiet message:
“Progress will sync when available”
- do not crash

--------------------------------------------------
ACHIEVEMENTS
--------------------------------------------------

Use existing achievement helper if available.

Suggested achievements:
- first_scenario_completed
- tremor_master
- tiny_world_helper
- reaction_specialist
- educational_explorer
- shakerz_master_level_1

--------------------------------------------------
ACCESSIBILITY
--------------------------------------------------

Required:
- large readable targets
- high contrast mode
- reduced motion support
- sound toggle
- mute option
- touch-friendly targets
- avoid rapid flashing
- avoid violent shaking
- avoid time pressure for K–1

Assist options:
- larger targets
- slower spawning
- simplified educational categories
- reduced motion
- target highlighting
- reduced simultaneous targets

Do not shame students for using assist modes.

--------------------------------------------------
SOUND DESIGN
--------------------------------------------------

Use placeholder sound hooks only.

Allowed:
- soft wobble sounds
- light bounce sounds
- gentle environmental reactions
- playful cartoon ambience
- subtle sparkle tone
- calm completion tone

Avoid:
- disaster sounds
- destruction sounds
- screaming
- harsh alarms
- buzzer sounds
- coin sounds
- cash register sounds

Audio should feel:
- playful
- silly
- calm
- educational

--------------------------------------------------
DATA/PRIVACY
--------------------------------------------------

Do not add:
- public leaderboards
- chat
- messaging
- ads
- monetization
- unnecessary personal data collection

--------------------------------------------------
TECHNICAL REQUIREMENTS
--------------------------------------------------

- use existing project structure
- use React/Next.js patterns if app uses React/Next
- use TypeScript if app uses TypeScript
- use Tailwind or existing styling system if used
- reuse shared Gaming components where practical
- avoid unnecessary dependencies
- keep code modular and easy to extend

Recommended architecture:
- ShakerzGame
- TinyWorldEnvironment
- ScenarioEngine
- ClickTarget
- TremorEffectSystem
- CharacterReactionController
- ComboTracker
- RoundSummary
- useShakerzEngine

--------------------------------------------------
TESTING CHECKLIST
--------------------------------------------------

Verify:
1. Game loads from /gaming/shakerz
2. Game card appears on Gaming Hub
3. Grade selector changes educational complexity
4. Kindergarten uses simple large targets
5. 4th/5th grade uses advanced educational click chains
6. Click targeting works reliably
7. Tremor effects remain gentle and readable
8. Character reactions feel playful and safe
9. Combo system functions smoothly
10. XP is awarded
11. Round summary appears
12. Progress attempts to save to Supabase
13. Game continues if Supabase save fails
14. No monetization language or coin/cash sounds exist
15. Layout works on desktop and tablet sizes
16. Assist options work or are safely stubbed
17. Reduced motion works or is safely stubbed
18. Sound toggle works or is safely stubbed
19. Educational overlays integrate correctly
20. Environmental reactions remain non-destructive

--------------------------------------------------
DELIVERABLE
--------------------------------------------------

Deliver:
1. Working Shakerz MVP
2. Reusable scenario/reaction engine
3. Educational click-target system
4. Gentle tremor/reaction system
5. Character reaction architecture
6. Accessibility support
7. Supabase persistence integration
8. Grade-scaled educational progression

Important:
Prioritize:
- playful educational interaction
- safe humor
- readability
- maintainability
- accessibility
- reusable architecture

Over:
- destruction humor
- punishment mechanics
- violent effects
- chaotic screen shaking.