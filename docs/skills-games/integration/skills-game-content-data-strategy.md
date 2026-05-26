# Skills Game Content/Data Strategy

Purpose: guide future game redesign agents so Skills games can grow beyond
small hardcoded prototypes and later move to Supabase or another internal
content database. This is strategy only; no backend tables or content loading
are being implemented now.

## 1. Problem Statement

Several current games are functional prototypes but have limited content depth.
For example, Memory Match may only have one or very small card sets for some
grades. Other games may have limited word, puzzle, target, or prompt banks.

Future redesign should avoid hardcoding tiny content sets directly into game
components. Content should be rich enough for repeat play, grade progression,
QA coverage, and future localization.

## 2. Local-First, Database-Ready Approach

- Local TypeScript content banks are acceptable during build/redesign.
- Content should be separated from UI and game loop logic.
- Content should be structured so it can later move to Supabase or another
  internal content database.
- No Supabase tables are being created now.
- No backend content loading is being implemented now.

## 3. Recommended Content Bank Shape

Conceptual fields for future content banks:

- `contentId`
- `moduleId`
- `gameKey`
- `gradeLevel`
- `difficulty`
- `skillCategory`
- `locale`
- `prompt`
- `answer`
- `options`
- `pairs`
- `tags`
- `contentType`
- `estimatedDuration`
- `isActive`
- `metadata`

Do not implement this shape in code until a content architecture checkpoint is
explicitly scoped.

## 4. Game-Specific Content Examples

- Memory Match: card/pair banks by grade, difficulty, category, and locale.
- Word Builder Farm: word banks, spelling patterns, and vocabulary categories.
- Galaxy Click Command: grammar/category target banks and distractors.
- Math Key Quest: math problem banks and generated variants.
- Cipher Quest: puzzle banks and hint banks.
- Story Sort: sequence/story event banks.
- Drag/drop games: sortable item banks and placement rules.
- Pointer/click games: target/distractor banks.
- Typing games: prompt banks and keyboard skill categories.

## 5. Randomization Rules

Future games should support:

- randomized selection from approved content pools
- grade/difficulty filters
- avoiding immediate repeats
- deterministic test seeds for QA
- safe fallback content
- no randomization that breaks educational alignment

## 6. Translation/Localization Readiness

- Keep display text separate from game logic.
- Support `locale` fields, even if only English exists now.
- Avoid embedding labels inside scoring logic.
- Content should eventually support Spanish or other language expansion if
  product scope requires.

## 7. Future Supabase/Internal Database Readiness

Future, not current, needs:

- content tables or an internal content repository
- versioned content
- active/inactive content flags
- grade/difficulty indexes
- locale indexes
- teacher/parent assignability later
- privacy-safe analytics connected to content IDs, not raw child input

## 8. Game Build Packet Impact

Every future game build packet must include:

- current content files
- content expansion requirements
- minimum content volume by grade/difficulty
- randomization rules
- localization notes
- future Supabase/internal DB mapping notes
- whether the content can be authored by admins or teachers later
