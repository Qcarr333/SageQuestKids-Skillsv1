You are working inside an existing K–5 educational web application.

Goal:
Build a new Gaming module mini-game: “Discovery Trails.”

This game helps K–5 students improve:
- typing fluency
- reading comprehension
- vocabulary
- decision-making
- instruction-following
- directional understanding
- sequencing
- critical thinking

Important:
Discovery Trails is inspired by classic educational journey/adventure games, but it must be:
# completely original.

Do NOT:
- reference Oregon Trail branding
- copy Oregon Trail visuals
- copy Oregon Trail mechanics directly
- imitate copyrighted UI/audio/art
- use historical Oregon Trail themes directly

Instead:
Create:
# a modern educational exploration adventure.

Use the existing:
- Gaming Hub
- grade selector
- XP/progression system
- user profile
- Supabase helper functions
- accessibility settings
- shared game components
- Keyboard Coach overlay integration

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
 /gaming/discovery-trails

--------------------------------------------------
GAMING HUB INTEGRATION
--------------------------------------------------

Add Discovery Trails as an additional game card in the Gaming Hub.

Game card:
Title: Discovery Trails
Description: Explore forests, caves, deserts, oceans, and hidden lands through typing, choices, and educational challenges.
Skills: Typing, reading comprehension, vocabulary, sequencing, decision-making
Recommended grades: K–5

--------------------------------------------------
CORE GAME CONCEPT
--------------------------------------------------

Students travel through a branching adventure world.

The player explores:
- forests
- caves
- rivers
- deserts
- snowy mountains
- oceans
- hidden ruins
- jungle paths
- science stations
- mysterious worlds

At each stop:
students encounter:
- educational decisions
- environmental problems
- typing prompts
- reading comprehension events
- directional choices
- resource logic challenges
- vocabulary interactions

Typing becomes:
# meaningful interaction.

Examples:
- type “east”
- type “boat”
- type “water”
- type “bridge”
- type “camp”
- type “signal”

The game should feel:
- adventurous
- exploratory
- story-driven
- rewarding
- educational
- calm

NOT:
- stressful
- punishing
- survival horror
- hyper-realistic hardship simulation

--------------------------------------------------
CORE GAMEPLAY LOOP
--------------------------------------------------

1. Student selects grade level or uses Gaming Hub selected grade.
2. Expedition map appears.
3. The group travels to a new location.
4. A situation or challenge appears.
5. Student reads the scenario.
6. Student types a response or chooses an educational action.
7. Correct/valid responses progress the journey.
8. XP is awarded.
9. Progress saves to Supabase after the round.

--------------------------------------------------
LOOK AND FEEL
--------------------------------------------------

Visual style:
- stylized illustrated adventure world
- storybook exploration aesthetic
- calm environmental animations
- modern educational adventure style
- colorful but readable
- polished and welcoming
- fun for K–5 without feeling babyish

Environment themes:
- forest trails
- glowing caves
- ocean islands
- snowy paths
- desert ruins
- crystal caverns
- jungle camps
- hidden observatories

Avoid:
- realism-heavy survival themes
- violence
- combat systems
- death mechanics
- starvation mechanics
- disease simulations
- disturbing imagery

No:
- coins
- gems
- stores
- purchases
- cash visuals
- cash register sounds

--------------------------------------------------
SCREEN LAYOUT
--------------------------------------------------

1. Top bar:
   - Back to Gaming button
   - Game title
   - Grade level
   - XP earned this round
   - Journey progress
   - Current streak
   - Sound toggle
   - Pause button

2. Main journey scene:
   - Current environment
   - Character caravan/group
   - Visual event illustration
   - Environmental animations

3. Story/decision panel:
   - Scenario text
   - Typing prompt
   - Optional educational clue
   - Choice buttons if needed

4. Keyboard Coach integration area:
   - Use shared Keyboard Coach overlay
   - Highlight required keys/words
   - Support typing guidance

5. End-of-round summary:
   - XP earned
   - Journey progress
   - Challenges completed
   - Accuracy
   - Vocabulary mastered
   - Typing progress
   - Level progress
   - Play again
   - Return to Gaming

--------------------------------------------------
IMPORTANT DESIGN PHILOSOPHY
--------------------------------------------------

The focus is:
# educational exploration and decision-making.

NOT:
# punishment.

Failure should:
- teach
- redirect
- encourage retry

Avoid:
- “You died”
- harsh game-over systems
- punishment loops
- excessive resource micromanagement

--------------------------------------------------
TYPING + CHOICE SYSTEM
--------------------------------------------------

Students interact through:
- typing words
- typing directions
- typing commands
- simple decisions
- educational prompts
- contextual reading clues

Examples:
“The river is too wide to walk across.”
Prompt:
Type: BOAT

“The group needs water.”
Prompt:
Type: WATER

“You see paths leading north and east.”
Prompt:
Type: EAST

--------------------------------------------------
GRADE-BASED DIFFICULTY
--------------------------------------------------

Kindergarten:
- single words
- simple directions
- image-supported prompts
- large readable text
- no timer pressure

Examples:
LEFT
MAP
TREE
WATER

1st Grade:
- short commands
- simple vocabulary
- directional understanding

Examples:
GO EAST
CAMP
BRIDGE
BOAT

2nd Grade:
- short sentences
- sequencing choices
- simple comprehension

Examples:
BUILD A BRIDGE
FOLLOW THE MAP
LOOK FOR WATER

3rd Grade:
- reading comprehension events
- multi-step instructions
- vocabulary/context clues

Examples:
SEARCH THE CAVE FOR SUPPLIES
FOLLOW THE RIVER SOUTH
ACTIVATE THE SIGNAL FIRE

4th Grade:
- larger story events
- inference decisions
- paragraph reading
- environmental problem solving

Examples:
THE GROUP NEEDS A SAFE PATH THROUGH THE MOUNTAINS
TYPE THE BEST SOLUTION

5th Grade:
- advanced reading comprehension
- evidence/context clues
- multi-step reasoning
- larger expedition events

Examples:
THE MAP INDICATES THE FASTEST ROUTE MAY ALSO BE THE MOST DANGEROUS
TYPE THE BEST CHOICE

--------------------------------------------------
WORLD THEMES
--------------------------------------------------

Create reusable environment themes:
- forest
- cave
- mountain
- desert
- ocean
- jungle
- snow
- ruins
- observatory
- science station

Each environment may include:
- hazards
- educational prompts
- environmental logic
- exploration events

--------------------------------------------------
EVENT TYPES
--------------------------------------------------

Create a flexible event system.

Suggested event types:
- directional_choice
- resource_problem
- vocabulary_prompt
- typing_command
- comprehension_event
- environmental_obstacle
- map_navigation
- clue_decoding
- bridge_building
- camp_setup
- path_selection

Each event object should include:
- grade_level
- event_type
- environment
- story_text
- prompt
- valid_answers
- optional_hint
- xp_value
- difficulty

Example event:
{
  grade_level: 1,
  event_type: "directional_choice",
  environment: "forest",
  story_text: "You reach a fork in the trail. The river sounds are louder to the east.",
  prompt: "Type the direction to continue.",
  valid_answers: ["EAST"],
  optional_hint: "The river is on the right side of the map.",
  xp_value: 15,
  difficulty: "easy"
}

Example older-grade event:
{
  grade_level: 5,
  event_type: "comprehension_event",
  environment: "mountain",
  story_text: "The expedition notices falling rocks near the shortest path.",
  prompt: "Type the safest choice for the group.",
  valid_answers: ["TAKE THE LONGER PATH", "USE THE SAFE ROUTE"],
  optional_hint: "Safety is more important than speed.",
  xp_value: 35,
  difficulty: "medium"
}

--------------------------------------------------
MAP/JOURNEY SYSTEM
--------------------------------------------------

Use a lightweight progression map.

Suggested structure:
- nodes
- connected trails
- branching paths
- journey milestones

Do NOT build:
- giant open worlds
- MMORPG systems
- complex survival simulators

Keep:
- progression readable
- visually rewarding
- educationally focused

--------------------------------------------------
KEYBOARD COACH INTEGRATION
--------------------------------------------------

Use shared Keyboard Coach overlay.

Requirements:
- highlight target keys
- support word guidance
- support finger movement visualization
- allow hide/show
- support reduced motion mode

Especially useful for:
- K–2 students
- struggling typists
- accessibility support

--------------------------------------------------
ROUND STRUCTURE
--------------------------------------------------

Default round:
- 5–10 events
OR
- 5–8 minutes

Include:
- Start
- Pause
- Resume
- End Journey

--------------------------------------------------
FEEDBACK DESIGN
--------------------------------------------------

Correct:
- caravan progresses
- environment unlocks
- map reveals
- campfire lights
- XP awarded
- soft chime

Incorrect:
- gentle retry
- optional hint
- subtle visual cue
- no harsh punishment
- no shame language

Avoid:
- buzzer sounds
- “wrong”
- “failure”
- “you lost”

--------------------------------------------------
XP AND PROGRESSION
--------------------------------------------------

Use competency XP, not currency.

Award XP for:
- correct typing
- reading comprehension
- completing events
- vocabulary mastery
- journey progression
- low hint usage
- improvement over previous sessions

Do not deduct XP.

Example XP:
- completed event: 10 XP
- correct comprehension response: 15 XP
- complete journey: 25 XP
- high typing accuracy: 15 XP bonus
- new personal best: 20 XP bonus

--------------------------------------------------
SUPABASE INTEGRATION
--------------------------------------------------

Use existing logged-in user profile.
Use existing helper functions where possible:
- getUserGameProgress(userId, "discovery_trails")
- saveUserGameProgress(userId, "discovery_trails", progressData)
- awardXP(userId, "discovery_trails", amount, reason)
- calculateLevelFromXP(xp)

Save after each completed round:
- user_id
- game_key: discovery_trails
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
- mastered_vocabulary
- mastered_event_types
- game_specific_stats
- updated_at

Game-specific stats may include:
- journeys_completed
- events_completed
- typing_accuracy
- comprehension_accuracy
- vocabulary_mastered
- environments_visited
- average_response_time
- keyboard_coach_used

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
- first_journey_completed
- forest_explorer
- cave_pathfinder
- vocabulary_adventurer
- trail_master_level_1
- map_reader

--------------------------------------------------
ACCESSIBILITY
--------------------------------------------------

Required:
- large readable text
- high contrast mode
- reduced motion support
- sound toggle
- mute option
- keyboard navigable menus
- touch-friendly buttons
- avoid rapid flashing
- avoid time pressure for K–2

Assist options:
- simplified prompts
- larger text
- extra hints
- slower pacing
- Keyboard Coach always visible
- narrated text support placeholder

Do not shame students for using assist modes.

--------------------------------------------------
SOUND DESIGN
--------------------------------------------------

Use placeholder sound hooks only.

Allowed:
- soft footsteps
- campfire ambience
- gentle wind
- soft chime
- calm environmental sounds
- page turn sounds

Avoid:
- combat music
- aggressive tension music
- realistic danger audio
- coin sounds
- cash register sounds
- casino sounds

Audio should feel:
- adventurous
- calm
- exploratory
- story-driven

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
- DiscoveryTrailsGame
- JourneyMap
- EnvironmentScene
- StoryEventPanel
- TypingPrompt
- ExpeditionProgress
- JourneySummary
- useDiscoveryTrailEngine

--------------------------------------------------
TESTING CHECKLIST
--------------------------------------------------

Verify:
1. Game loads from /gaming/discovery-trails
2. Game card appears on Gaming Hub
3. Grade selector changes story complexity
4. Kindergarten uses simple word prompts
5. 4th/5th grade uses comprehension/inference events
6. Keyboard Coach integration works
7. Typing input works reliably
8. Journey progression works
9. XP is awarded
10. Round summary appears
11. Progress attempts to save to Supabase
12. Game continues if Supabase save fails
13. No monetization language or coin/cash sounds exist
14. Layout works on desktop and tablet sizes
15. Assist options work or are safely stubbed
16. Reduced motion works or is safely stubbed
17. Sound toggle works or is safely stubbed
18. Environment transitions work smoothly

--------------------------------------------------
DELIVERABLE
--------------------------------------------------

Deliver:
1. Working Discovery Trails MVP
2. Lightweight branching journey system
3. Educational event architecture
4. Typing + decision interaction system
5. Environment progression system
6. Keyboard Coach integration
7. Accessibility support
8. Supabase persistence integration

Important:
Prioritize:
- educational exploration
- typing meaningfully tied to decisions
- calm adventure atmosphere
- maintainability
- accessibility
- reusable architecture

Over:
- complex survival mechanics
- realism
- punishment systems.