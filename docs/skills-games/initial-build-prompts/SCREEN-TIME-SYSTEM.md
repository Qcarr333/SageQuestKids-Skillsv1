You are working inside an existing K–5 educational web application.

Goal:
Build a platform-wide “Healthy Play & Screen Time System.”

This is NOT a standalone game.

This is:
# a shared wellness and session-management system
used across:
- Gaming Hub
- Reading module
- Math module
- Coding module
- Typing games
- Mouse skill games
- future educational modules

Primary purpose:
Encourage:
- healthy screen habits
- balanced learning sessions
- movement breaks
- hydration reminders
- eye-rest reminders
- consistent practice over binge usage

The system should:
- support children
- support parents
- support teachers
- reinforce healthy educational usage

The tone should feel:
- supportive
- calm
- positive
- encouraging
- non-punitive

NOT:
- controlling
- shame-based
- stressful
- aggressive

--------------------------------------------------
IMPORTANT DESIGN PHILOSOPHY
--------------------------------------------------

This system should:
# create healthy friction,
NOT:
# hard punishment.

Avoid:
- harsh lockouts
- guilt messaging
- manipulative engagement loops
- addictive reward cycles

The goal is:
# sustainable educational engagement.

--------------------------------------------------
CORE SYSTEM PURPOSE
--------------------------------------------------

The Healthy Play System should:
- monitor educational session duration
- encourage breaks
- support parent-configurable limits
- reduce binge behavior
- reward consistency over marathon sessions
- promote healthy technology habits

--------------------------------------------------
SYSTEM SCOPE
--------------------------------------------------

The system should integrate across:
- Reading
- Math
- Coding
- Gaming
- Typing
- Mouse training
- future learning modules

The system should:
- track active engagement time
- support configurable limits
- allow educational exceptions
- provide wellness prompts

--------------------------------------------------
IMPORTANT UX REQUIREMENTS
--------------------------------------------------

The system should:
- remain lightweight
- avoid interrupting learning aggressively
- use soft reminders first
- avoid excessive modal popups
- support accessibility
- support parent/teacher customization

--------------------------------------------------
PRIMARY FEATURES
--------------------------------------------------

Build:
1. Session tracking system
2. Wellness reminder system
3. Healthy break prompts
4. Parent/teacher controls
5. XP balancing system
6. Session cooldown/recommendation system
7. Activity summary system
8. Focus/engagement tracking
9. Persistent settings system

--------------------------------------------------
SESSION TRACKING SYSTEM
--------------------------------------------------

Track:
- active learning time
- idle time
- module usage
- gameplay duration
- educational activity categories

Do NOT:
- track invasive behavioral data
- use surveillance-style analytics
- collect unnecessary personal data

--------------------------------------------------
ACTIVE TIME DETECTION
--------------------------------------------------

Only count:
# active engagement time.

Examples of active engagement:
- typing
- clicking
- reading interactions
- drag/drop actions
- solving puzzles
- navigating educational content

Do NOT count:
- inactive tabs
- idle screen time
- minimized browser time
- extended inactivity

Suggested idle timeout:
- 60–120 seconds

--------------------------------------------------
SOFT WELLNESS REMINDERS
--------------------------------------------------

Create calm wellness prompts.

Suggested intervals:
- 20 minutes
- 30 minutes
- 45 minutes

Examples:
“Great work! Time for a quick stretch?”
“You’ve been learning for a while. Consider resting your eyes.”
“Awesome progress today! Maybe grab some water.”

Tone:
- encouraging
- gentle
- supportive

NOT:
- guilt-based
- authoritarian
- alarming

--------------------------------------------------
BREAK ACTIVITY SUGGESTIONS
--------------------------------------------------

Suggested break prompts:
- stretch
- blink reminder
- hydration
- look away from screen
- stand up
- deep breath
- short walk
- hand/finger stretch

Optional:
- tiny animated mascot guidance
- soft breathing animation
- calming ambient transition

Keep:
- simple
- lightweight
- optional

--------------------------------------------------
PARENT/TEACHER CONTROLS
--------------------------------------------------

Create configurable controls.

Suggested settings:
- daily play limit
- session length limit
- required break intervals
- allowed module categories
- educational priority weighting
- bedtime quiet mode
- reduced stimulation mode

Support:
- parent override
- teacher override
- accessibility exceptions

--------------------------------------------------
IMPORTANT:
--------------------------------------------------

Do NOT:
- aggressively lock children out
- punish learning engagement
- create emotional frustration

Instead:
prefer:
# soft gating and recommendations.

--------------------------------------------------
HEALTHY XP SYSTEM
--------------------------------------------------

VERY IMPORTANT FEATURE.

Shift reward psychology away from:
# endless grinding.

Instead:
reward:
# consistency and healthy usage.

--------------------------------------------------
XP EFFICIENCY SYSTEM
--------------------------------------------------

Implement:
# diminishing XP efficiency over excessively long sessions.

Example:
First 20 minutes:
- 100% XP gain

Next 20 minutes:
- 85% XP gain

Beyond 60+ minutes:
- 50–60% XP gain

Messaging:
“XP gain slows during long sessions. Taking breaks helps your learning!”

Tone:
- educational
- supportive
- not punitive

--------------------------------------------------
CONSISTENCY REWARDS
--------------------------------------------------

Reward:
- daily healthy usage
- short productive sessions
- multi-day consistency
- balanced learning habits

Examples:
- 20-minute daily streak
- 3-day learning streak
- balanced module explorer
- healthy learner achievement

Avoid:
- binge marathon rewards

--------------------------------------------------
SESSION COOLDOWN SYSTEM
--------------------------------------------------

Optional soft cooldown system.

Examples:
- “You’ve completed several games in a row.”
- “Maybe try a different activity next.”
- “Want to switch to Reading or Math?”

The system should:
- encourage educational variety
- reduce repetitive grinding

--------------------------------------------------
MODULE BALANCING
--------------------------------------------------

Encourage balanced learning.

Examples:
- reading + typing
- math + logic
- coding + keyboarding

Suggested achievements:
- Balanced Explorer
- Multi-Skill Learner
- Learning Pathfinder

--------------------------------------------------
SCREEN DIMMING / REDUCED STIMULATION
--------------------------------------------------

Optional support:
- softer colors after long sessions
- reduced animation intensity
- calmer ambient audio
- lower visual stimulation

This should:
- gently encourage winding down

NOT:
- frustrate the student

--------------------------------------------------
ACTIVITY SUMMARY SYSTEM
--------------------------------------------------

Create healthy educational summaries.

Examples:
“You practiced typing for 18 minutes.”
“You improved your vocabulary accuracy.”
“You completed 4 educational games today.”

Optional wellness metrics:
- breaks taken
- balanced learning categories
- consistency streaks

Avoid:
- addictive engagement statistics
- manipulative retention systems

--------------------------------------------------
GRADE-BASED BEHAVIOR
--------------------------------------------------

Kindergarten–1st:
- shorter recommended sessions
- more frequent gentle reminders
- simplified messaging

2nd–3rd:
- moderate session guidance
- optional stretch suggestions

4th–5th:
- greater autonomy
- healthy habit reinforcement
- productivity-focused reminders

--------------------------------------------------
ACCESSIBILITY REQUIREMENTS
--------------------------------------------------

Required:
- reduced motion support
- high contrast support
- sound toggle support
- calm low-stimulation modes
- touch-friendly controls
- readable typography

Assist modes:
- reduced reminders
- reminder frequency customization
- accessibility exception profiles
- sensory-friendly mode

Do not shame students for:
- accessibility accommodations
- extended learning needs

--------------------------------------------------
WELLNESS PROMPT DESIGN
--------------------------------------------------

Prompts should:
- slide in gently
- remain dismissible
- avoid blocking gameplay aggressively

Recommended:
- toast notifications
- side-panel prompts
- pause-screen suggestions

Avoid:
- forced disruptive popups
- alarm-style warnings

--------------------------------------------------
AUDIO DESIGN
--------------------------------------------------

Use placeholder sound hooks only.

Allowed:
- soft chime
- gentle ambient cue
- calming tone
- soft wind-down sound

Avoid:
- alarms
- harsh interruptions
- guilt-inducing sounds
- casino sounds
- coin sounds
- cash register sounds

--------------------------------------------------
SUPABASE INTEGRATION
--------------------------------------------------

Use existing logged-in user profile.

Use existing helper functions where possible:
- getUserSessionPreferences(userId)
- saveUserSessionPreferences(userId, settings)
- getUserSessionStats(userId)
- saveUserSessionStats(userId, sessionData)

Persist:
- screen time preferences
- accessibility settings
- reminder settings
- wellness configuration
- session summaries
- healthy streaks

--------------------------------------------------
SAVE STRUCTURE
--------------------------------------------------

Suggested saved settings:
- session_limit_minutes
- break_interval_minutes
- reduced_stimulation_mode
- reminder_frequency
- xp_efficiency_enabled
- bedtime_mode_enabled
- accessibility_override
- low_motion_mode

Suggested saved stats:
- total_active_minutes
- average_session_length
- breaks_taken
- balanced_learning_days
- healthy_streak_count
- module_usage_distribution

Use safe upsert patterns.

If save fails:
- continue locally
- retry quietly
- do not interrupt learning

--------------------------------------------------
ACHIEVEMENTS
--------------------------------------------------

Suggested healthy achievements:
- healthy_learner
- balanced_explorer
- stretch_break_champion
- focused_session_master
- multi_skill_pathfinder
- consistency_streak_7

IMPORTANT:
Achievements should reinforce:
# healthy habits,
NOT:
# addiction loops.

--------------------------------------------------
DATA/PRIVACY
--------------------------------------------------

IMPORTANT:
Do NOT:
- collect unnecessary behavioral profiling
- create surveillance analytics
- share usage publicly
- expose child activity publicly

No:
- public leaderboards
- social pressure systems
- engagement manipulation

Follow:
- child-safe educational design principles

--------------------------------------------------
TECHNICAL REQUIREMENTS
--------------------------------------------------

- use existing project structure
- use React/Next.js patterns if app uses React/Next
- use TypeScript if app uses TypeScript
- use Tailwind or existing styling system if used
- reuse shared system components where practical
- avoid unnecessary dependencies
- keep architecture modular and reusable

Recommended architecture:
- HealthyPlayProvider
- SessionTracker
- WellnessPromptSystem
- ActivitySummaryPanel
- ParentControlsPanel
- XPBalanceController
- BreakReminderManager
- HealthySessionAnalytics
- useHealthyPlay hook

--------------------------------------------------
IMPORTANT IMPLEMENTATION NOTES
--------------------------------------------------

The system should:
- feel invisible most of the time
- support learning naturally
- avoid frustrating interruptions
- support long-term educational trust

Parents and teachers should feel:
# this platform respects healthy technology usage.

--------------------------------------------------
TESTING CHECKLIST
--------------------------------------------------

Verify:
1. Active session tracking works
2. Idle time is excluded correctly
3. Wellness reminders appear gently
4. Reminders remain dismissible
5. Parent settings persist
6. XP efficiency scaling works correctly
7. Accessibility settings work
8. Reduced stimulation mode works
9. Break prompts remain non-intrusive
10. Activity summaries generate correctly
11. Supabase persistence works safely
12. No monetization/gambling systems exist
13. System works across all modules
14. Reminder timing behaves consistently
15. No harsh lockouts occur
16. Tone remains positive/supportive
17. Reduced motion mode functions correctly
18. Desktop/tablet responsiveness works

--------------------------------------------------
DELIVERABLE
--------------------------------------------------

Deliver:
1. Platform-wide Healthy Play System
2. Session tracking architecture
3. Wellness reminder framework
4. Parent/teacher control system
5. Healthy XP balancing system
6. Accessibility-aware reminder system
7. Supabase persistence integration
8. Reusable session analytics architecture

Important:
Prioritize:
- healthy educational habits
- calm supportive UX
- child-safe design
- maintainability
- accessibility
- reusable architecture

Over:
- engagement addiction loops
- harsh restrictions
- manipulative retention mechanics.