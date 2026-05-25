```text
You are working inside the existing Sage Quest Kids application.

Goal:
Refine the existing Droplets game implementation using the attached/available Droplets markdown spec and the Droplets visual 1-pager.

Important:
Do not rebuild the entire app.
Do not create a new authentication system.
Do not create a new profile system.
Do not create a separate game framework unless required by the existing architecture.
Reuse existing shared systems wherever available.

Primary route:
/gaming/droplets

Game key:
droplets

Primary objective:
Make Droplets function as a calm K–5 typing/phonics game where students type falling raindrop letters in order to form complete words.

Use the implementation spec located at:
/docs/skills-games/droplets.md

Use the visual direction from:
Droplets – Visual 1-Pager

Core gameplay requirements:
1. Load the Droplets route.
2. Allow grade selection or read the selected grade from the Gaming Hub if already available.
3. Select a grade-appropriate target word.
4. Display letters inside falling raindrops.
5. Require the student to type the letters in order.
6. Correct letters should stabilize softly.
7. Incorrect keys should show gentle retry feedback.
8. Completed words should visually form by magnetizing/aliging the letters together.
9. Award XP for completed words and round progress.
10. Show a round summary.
11. Attempt to save progress to Supabase.
12. If Supabase save fails, continue locally and show a quiet sync message.

Visual direction:
- magical rain garden
- calm educational rainstorm
- soft clouds
- glowing puddles
- falling rain streaks
- subtle plants
- blue/teal/purple palette
- lime success glow
- friendly, polished K–5 edtech feel

Avoid:
- violent storms
- heavy lightning
- combat
- enemies
- coins
- gems
- cash sounds
- store/shop systems
- public leaderboard
- chat/messaging
- harsh failure language
- overstimulation

Shared systems to reuse:
- Gaming Hub game card
- GradeSelector
- GameTopBar
- XPProgress
- RoundSummary
- AssistControls
- SoundToggle
- KeyboardCoachOverlay
- Supabase progress helpers
- existing user profile/session helpers
- existing accessibility settings where available

Game-specific components to create or refine:
- DropletsGame
- RainEnvironment
- FallingDroplet
- WordFormationArea
- TypingInputPanel
- RainProgress
- DropletsInstructionPanel
- DropletsRoundSummary

Hooks/services to create or refine:
- useDropletsEngine
- useKeyboardCoach
- useGameProgress
- useSoundSettings
- useAssistSettings

Keyboard Coach integration:
When the active letter changes, send the active key to Keyboard Coach.

Expected behavior:
- highlight target key
- optionally show finger guidance
- show word sequence progress
- visible by default for K–2
- optional/collapsible for older grades
- respect reduced motion

Example conceptual API:
keyboardCoach.setTarget({
  key: activeLetter,
  mode: "single_key",
  hint: "Press the highlighted key."
});

Or for word sequence:
keyboardCoach.setSequence({
  sequence: word.split(""),
  currentIndex,
  mode: "word"
});

Grade scaling:
Kindergarten:
- single letters and 2–3 letter words
- very slow droplets
- one active droplet at a time
- large letters
- strong Keyboard Coach support

1st Grade:
- 3–4 letter words
- beginner sight words
- slow pacing

2nd Grade:
- 4–6 letter words
- simple vocabulary
- more variety
- occasional overlap

3rd Grade:
- larger vocabulary
- moderate pacing
- some overlapping droplets

4th Grade:
- academic vocabulary
- faster pacing

5th Grade:
- advanced vocabulary
- optional multi-word phrase mode
- stronger fluency expectations

Accessibility:
Implement or safely stub:
- reduced motion
- sound toggle
- larger letters
- slower droplets
- reduced simultaneous targets
- high contrast option
- Keyboard Coach always visible option

Sound:
Use placeholder hooks only if real audio assets do not exist.

Allowed sounds:
- soft chime
- gentle pop
- rain ambience
- calm completion tone
- quiet keyboard tap

Avoid:
- coins
- cash register sounds
- casino sounds
- harsh buzzers
- loud failure sounds
- intense thunder

Supabase/progress:
Use existing helper functions if available:
- getUserGameProgress(userId, "droplets")
- saveUserGameProgress(userId, "droplets", progressData)
- awardXP(userId, "droplets", amount, reason)
- calculateLevelFromXP(xp)

Save after completed round:
- user_id
- game_key: droplets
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
- mastered_words
- game_specific_stats
- updated_at

game_specific_stats may include:
- words_completed
- typing_speed
- phonics_accuracy
- combo_chain_length
- average_response_time
- keyboard_coach_used
- pronunciation_plays
- missed_droplets
- assist_mode_used

Fail-safe:
If save fails, do not crash. Continue locally and show:
“Progress will sync when available.”

MVP acceptance criteria:
- /gaming/droplets loads
- Droplets appears in Gaming Hub
- grade selector changes difficulty
- droplets fall at readable pace
- typing correct letter stabilizes droplet
- incorrect key gives gentle feedback
- completed word forms visually
- Keyboard Coach highlights active key
- XP awards correctly
- round summary appears
- Supabase save attempts after round
- save failure does not break gameplay
- reduced motion and sound toggle work or are safely stubbed
- no monetization, coin, gem, cash, leaderboard, chat, or harsh punishment language appears

Testing:
After implementation, run the project’s existing lint/type/build/test commands if available.
If any commands fail, summarize:
1. what failed
2. why it failed
3. what was fixed
4. what still needs human review

Deliverable:
Refined working MVP of Droplets aligned to the markdown spec and visual 1-pager, integrated into the existing Skills/Gaming module without duplicating shared systems.
```

````
## Related Documentation

```text
/docs/skills-games/initial-build-prompts/Game-16-Droplets.md
````