You are working inside an existing K–5 educational web application that already uses Supabase for authentication and user profiles.

Goal:
Create or refine the backend database structure, migrations, reusable services, and Row Level Security (RLS) policies needed for the Gaming module and future educational modules.

Important:
Do NOT create a new authentication system.
Do NOT replace the existing user profile structure.
Integrate safely with the current Supabase auth/session architecture.

Primary objectives:
1. Create scalable game progress persistence
2. Support XP and level progression
3. Support future Reading, Math, Coding, and Gaming modules
4. Keep data privacy-safe for children
5. Support parent/teacher assignment integration later
6. Keep schema simple and maintainable

Modules in the platform:
1. Reading
2. Math
3. Coding
4. Gaming

Current Gaming MVP includes:
- Typing Meteor Defense
- Story Sort Drag-and-Drop
- Target Tracker Adventure

Technology assumptions:
- Supabase Postgres
- Existing auth.users integration
- Existing frontend uses React/Next.js
- Existing project may use TypeScript
- Existing profile table may already exist

Important constraints:
- Do not duplicate profile systems
- Do not store unnecessary child personal information
- No public leaderboards
- No student-to-student messaging
- No monetization systems
- No store/shop schema
- No currency systems

Goal:
Create reusable educational progress infrastructure rather than game-only infrastructure.

Database architecture goals:
- Simple
- Scalable
- Easy to query
- Safe for children
- Friendly for analytics later
- Compatible with future AI tutor systems
- Compatible with parent/teacher dashboards later

Required tables:
1. user_game_progress
2. user_game_sessions
3. user_achievements
4. user_settings

Optional future-ready support:
5. assignment_progress
6. learning_skill_mastery

IMPORTANT:
Before creating tables, first inspect existing schema patterns if available and avoid duplicating concepts that already exist.

--------------------------------------------------
TABLE 1: user_game_progress
--------------------------------------------------

Purpose:
Stores persistent cumulative progress per user per game.

Recommended columns:
- id (uuid primary key)
- user_id (uuid references auth.users)
- game_key (text)
- grade_level (text)
- xp (integer default 0)
- level (integer default 1)
- best_score (integer default 0)
- total_sessions (integer default 0)
- total_correct (integer default 0)
- total_attempts (integer default 0)
- accuracy (numeric default 0)
- current_difficulty (text nullable)
- best_streak (integer default 0)
- unlocked_badges (jsonb default [])
- mastered_skills (jsonb default [])
- game_specific_stats (jsonb default {})
- created_at (timestamp with timezone default now())
- updated_at (timestamp with timezone default now())

Recommended constraints:
- unique(user_id, game_key)

Recommended indexes:
- index on user_id
- index on game_key

--------------------------------------------------
TABLE 2: user_game_sessions
--------------------------------------------------

Purpose:
Stores individual gameplay sessions for analytics and progress history.

Recommended columns:
- id (uuid primary key)
- user_id
- game_key
- grade_level
- score
- xp_earned
- accuracy
- duration_seconds
- session_data (jsonb)
- created_at

Session data examples:
- streaks
- typed_words
- tracking_accuracy
- puzzle_completion_time
- mistakes
- settings_used

Important:
Do not store unnecessary child personal information.

--------------------------------------------------
TABLE 3: user_achievements
--------------------------------------------------

Purpose:
Stores unlocked milestones and badges.

Recommended columns:
- id
- user_id
- achievement_key
- achievement_name
- description
- unlocked_at
- metadata (jsonb)

Examples:
- first_game_completed
- typing_streak_10
- dragdrop_master
- tracking_accuracy_90

--------------------------------------------------
TABLE 4: user_settings
--------------------------------------------------

Purpose:
Stores accessibility and gameplay preferences.

Recommended columns:
- id
- user_id
- sound_enabled
- reduced_motion
- show_keyboard_guide
- preferred_grade
- accessibility_settings (jsonb)
- created_at
- updated_at

--------------------------------------------------
OPTIONAL FUTURE TABLE: assignment_progress
--------------------------------------------------

Purpose:
Supports future parent/teacher assignments.

Recommended columns:
- id
- user_id
- assignment_id
- module_key
- progress_percent
- completed
- score
- submitted_at

--------------------------------------------------
OPTIONAL FUTURE TABLE: learning_skill_mastery
--------------------------------------------------

Purpose:
Tracks educational mastery by skill category.

Recommended columns:
- id
- user_id
- skill_key
- mastery_score
- last_practiced_at
- metadata

Examples:
- keyboard_home_row
- mouse_drag_control
- vocabulary_context_clues
- multiplication_facts

--------------------------------------------------
RLS POLICIES
--------------------------------------------------

Implement safe Row Level Security policies.

Requirements:
- Users can only read/write their own progress
- No public access
- No anonymous access unless already supported intentionally
- Parents/teachers are NOT implemented yet
- Future expansion should be possible

Recommended policies:
Authenticated users can:
- SELECT their own rows
- INSERT their own rows
- UPDATE their own rows

Use auth.uid() checks.

Do NOT:
- create open public policies
- expose child data publicly

--------------------------------------------------
SUPABASE SERVICE LAYER
--------------------------------------------------

Create reusable service/helper files.

Suggested services:
- gameProgressService
- achievementService
- xpService
- userSettingsService

Recommended functions:
- getUserGameProgress(userId, gameKey)
- saveUserGameProgress(userId, gameKey, progressData)
- createGameSession(sessionData)
- awardXP(userId, gameKey, amount, reason)
- calculateLevelFromXP(xp)
- unlockAchievement(userId, achievementKey)
- getUserSettings(userId)
- saveUserSettings(userId, settings)

--------------------------------------------------
XP SYSTEM
--------------------------------------------------

XP is competency/progress, NOT currency.

Allowed language:
- XP
- Level
- Mastery
- Progress
- Achievement
- Skill growth

Avoid:
- Coins
- Money
- Gems
- Store
- Wallet
- Purchase

Recommended level thresholds:
- Level 1: 0 XP
- Level 2: 100 XP
- Level 3: 250 XP
- Level 4: 500 XP
- Level 5: 850 XP
- Level 6: 1300 XP
- Level 7: 1850 XP
- Level 8: 2500 XP
- Level 9: 3250 XP
- Level 10: 4100 XP

Create reusable helper:
calculateLevelFromXP(xp)

--------------------------------------------------
ACCESSIBILITY SUPPORT
--------------------------------------------------

Ensure settings support:
- reduced motion
- sound toggle
- keyboard guide visibility
- future accessibility options

Recommended defaults:
- sound_enabled = true
- reduced_motion = false
- show_keyboard_guide = true for younger users

--------------------------------------------------
ERROR HANDLING
--------------------------------------------------

Requirements:
- Gracefully handle failed saves
- Do not crash gameplay
- Return typed error responses
- Allow local gameplay continuation if backend fails

Example:
“Progress will sync when available”

--------------------------------------------------
MIGRATIONS
--------------------------------------------------

Create:
1. SQL migration files
OR
2. Supabase migration-compatible files

Include:
- table creation
- indexes
- constraints
- RLS enablement
- policies
- updated_at triggers if appropriate

Avoid destructive migrations.

--------------------------------------------------
FRONTEND INTEGRATION NOTES
--------------------------------------------------

Add clear comments/TODOs for:
- future parent dashboard integration
- future teacher assignment integration
- future AI tutor analytics integration
- future Reading/Math/Coding module integration

Do not implement those systems yet.

--------------------------------------------------
CODE QUALITY
--------------------------------------------------

Requirements:
- Keep schema clean and maintainable
- Avoid overengineering
- Use TypeScript types/interfaces if project uses TypeScript
- Add comments where future systems may connect
- Keep naming conventions consistent
- Avoid unnecessary dependencies

--------------------------------------------------
TESTING CHECKLIST
--------------------------------------------------

Verify:
1. Tables create successfully
2. RLS policies work
3. Users cannot access other users’ data
4. Progress saves correctly
5. Progress loads correctly
6. Upsert behavior works
7. XP calculation works
8. Achievements save correctly
9. User settings persist
10. Failed saves do not crash frontend
11. Migration can run safely on existing project
12. Existing auth/profile logic is not broken

--------------------------------------------------
DELIVERABLE
--------------------------------------------------

Deliver:
1. Database migration files
2. RLS policies
3. Reusable Supabase service layer
4. Type definitions/interfaces if applicable
5. XP helper utilities
6. Achievement helper utilities
7. Settings helper utilities
8. Safe integration with existing authentication/profile system
9. Clear TODO comments for future expansion

Important:
Prioritize maintainability, simplicity, child privacy, and future educational scalability over unnecessary complexity.