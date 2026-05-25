You are working inside an existing K–5 educational web application.

Goal:
Create a new “Gaming” module that will eventually contain educational mini-games for keyboarding, mouse control, drag-and-drop, clicking accuracy, and tracking skills.

Important context:
The app already uses Supabase for user profiles and authentication. Do not create a new authentication system. Use the existing logged-in user session/profile where available.

Build only the Gaming Hub foundation in this step. Do not build all games yet.

Create:
1. A Gaming Hub landing page
2. A reusable game card component
3. A shared XP/progression display component
4. A shared grade selector component
5. A placeholder route/page for each planned game

Planned games:
1. Typing Meteor Defense
2. Story Sort Drag-and-Drop
3. Target Tracker Adventure

Look and feel:
- Designed for K–5 students
- Clean, colorful, friendly, and modern
- Avoid babyish visuals so 4th and 5th graders still feel included
- Use soft gradients, rounded cards, large buttons, and playful but polished icons
- Avoid clutter
- Use bright but not overstimulating colors
- Recommended palette:
  - Deep navy or space blue for headers/background depth
  - Teal, sky blue, purple, orange, and lime as accent colors
  - White/light cards for readability
- No monetization visuals
- No coins
- No cash register sounds
- No store, shop, gems, purchases, or currency language

Gaming Hub sections:
- Header: “Gaming”
- Subtitle: “Build keyboard, mouse, and computer skills through fun learning games.”
- XP/level summary card
- Game cards for each game
- Grade selector: Kindergarten, 1st, 2nd, 3rd, 4th, 5th
- “Coming Soon” support for future games

Game card details:
Each card should show:
- Game title
- Short description
- Skills practiced
- Recommended grades
- Start button
- Progress indicator placeholder

Example card content:
Typing Meteor Defense:
“Practice keyboard skills by typing letters, words, and answers before the meteors land.”
Skills: Keyboarding, letter recognition, spelling, math facts

Story Sort Drag-and-Drop:
“Drag items into the correct order or category to build reading and math skills.”
Skills: Mouse control, comprehension, sequencing, grammar, math sorting

Target Tracker Adventure:
“Follow a moving character, collect learning items, and improve cursor control.”
Skills: Mouse tracking, clicking accuracy, focus, reaction timing

Backend/Supabase requirements:
Create or prepare a reusable structure for saving gaming progress.

Expected Supabase fields or table structure:
Use a table named user_game_progress if it does not already exist conceptually.

Recommended fields:
- id
- user_id
- game_key
- grade_level
- xp
- level
- best_score
- total_sessions
- total_correct
- total_attempts
- accuracy
- current_difficulty
- unlocked_badges
- settings
- created_at
- updated_at

Do not break existing Supabase logic.
Use safe upsert patterns.
If Supabase tables are not yet available, create placeholder functions with clear TODO comments.

Create reusable functions:
- getUserGameProgress(userId, gameKey)
- saveUserGameProgress(userId, gameKey, progressData)
- awardXP(userId, gameKey, amount, reason)
- calculateLevelFromXP(xp)

XP system:
Use XP as competency growth, not currency.
Do not call it money, coins, cash, gems, or tokens.

XP rules:
- Completing a round gives XP
- Accuracy bonus gives XP
- Improvement bonus gives XP
- No penalty XP loss
- No gambling-style reward loops

Level system:
Simple formula:
- Level 1: 0 XP
- Level 2: 100 XP
- Level 3: 250 XP
- Level 4: 500 XP
- Level 5: 850 XP
- Continue scaling gradually

Accessibility:
- Large buttons
- High contrast text
- Keyboard navigable
- Reduced-motion friendly
- No tiny clickable areas
- No harsh failure sounds
- Clear instructions
- Mobile/tablet responsive, but optimized for desktop/laptop use

Sound guidance:
Use placeholder sound hooks only.
Allowed sounds:
- soft chime
- gentle success tone
- page flip
- pop
- magical sparkle
- nature tone

Avoid:
- cash register
- coin sounds
- casino-like sounds
- loud buzzer
- failure shame sounds

Technical requirements:
- Use existing project structure and conventions
- Use React/Next.js components if this app is React/Next-based
- Use TypeScript if the project already uses TypeScript
- Use Tailwind or existing styling system if already present
- Keep components modular
- Add comments where future game logic will connect
- Do not introduce unnecessary dependencies
- Do not build a complex game engine yet

Deliverables:
1. Gaming Hub page
2. GameCard component
3. GradeSelector component
4. XPProgress component
5. Supabase progress helper functions
6. Placeholder pages/routes for:
   - /gaming/typing-meteor-defense
   - /gaming/story-sort
   - /gaming/target-tracker

Important:
Keep this first implementation simple, clean, testable, and easy to extend.