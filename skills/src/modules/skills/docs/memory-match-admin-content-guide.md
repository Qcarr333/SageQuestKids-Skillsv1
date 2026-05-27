# Memory Match Admin Content Guide

This guide explains how to add or update local Memory Match content and
categories inside the portable Skills package. It is for local-first,
database-ready content work only; it does not create dashboards, API routes, or
Supabase tables.

## Where Content Lives

Subject content banks live under:

- `skills/src/modules/skills/lib/content/literacy`
- `skills/src/modules/skills/lib/content/math`
- `skills/src/modules/skills/lib/content/science`
- `skills/src/modules/skills/lib/content/social-studies`

The current live development copies also exist under:

- `lib/skills/content/literacy`
- `lib/skills/content/math`
- `lib/skills/content/science`
- `lib/skills/content/social-studies`

Until the module is fully migrated, keep the live and portable copies mirrored.

## Where Categories Live

Memory Match category config lives at:

```text
skills/src/modules/skills/lib/content/memory-match/memoryMatchCategories.ts
```

The current live development copy is:

```text
lib/skills/content/memory-match/memoryMatchCategories.ts
```

## Add A Content Item

For each new content item:

1. Choose the domain: `math`, `literacy`, `science`, or `social_studies`.
2. Choose the `gradeLevel`: `K`, `1st`, `2nd`, `3rd`, `4th`, or `5th`.
3. Choose a clear `skillCategory`, such as `term_definition`,
   `vocabulary_definition`, `addition`, or `picture_word`.
4. Create a unique `contentId`.
5. Set `prompt` and `answer`.
6. Set display metadata:
   - `promptType`
   - `answerType`
   - optional `promptAlt`
   - optional `answerAlt`
7. Add helpful `tags`.
8. Add `metadata` only when it is useful for filtering or future analytics.

Example:

```ts
{
  contentId: 'sci-3-term-motion',
  domain: 'science',
  skillCategory: 'term_definition',
  gradeLevel: '3rd',
  locale: 'en',
  difficulty: 'easy',
  prompt: 'motion',
  answer: 'A change in where something is',
  display: { promptType: 'text', answerType: 'text' },
  tags: ['physical_science', 'vocabulary'],
}
```

## Add A Category

For each new Memory Match category, add a config with:

- `categoryId`
- `label`
- `description`
- `domain`
- `skillCategory`
- `gradeLevels`
- `defaultCardCount`
- `allowedCardCounts`
- `matchType`
- `mode`
- `ambiguityRisk`
- `filters`
- `safetyNotes`

Only expose categories with enough eligible pairs for every allowed card count.
For example, a 20-card board needs 10 eligible pairs.

## Update A Category

When updating an existing category:

- Keep labels and descriptions learner-friendly.
- Change filters only when the filtered content still matches the category.
- Re-check allowed card counts after any filter change.
- Do not introduce ambiguous matching.
- Do not expose categories with duplicate answers that could confuse matching.

Categories with `mode: 'assignment_future'` are preserved for future assignment
flows and should not appear in the normal player-facing selector. For example,
`2nd-math-addition-8s` keeps the focus-8 content and filters for future assigned
practice, but it is hidden from standard Memory Match play.

## Quality Rules

- No duplicate `contentId` values.
- No duplicate exact equations inside the same math category.
- Avoid duplicate answers when they make matching ambiguous.
- Keep definitions short enough for cards.
- Keep K-2 content concrete and simple.
- Keep every matching relationship one-to-one.
- Do not use user-generated content in local content banks.
- Do not add backend loading from this guide.

## Testing Checklist

After changing content or categories:

- `/skills/memory-match` loads.
- `/gaming/memory-match` loads while compatibility is active.
- The category appears in the selector.
- The card-count selector only shows supported counts.
- A 10-card board starts.
- Cards flip.
- Matching works.
- Hint Peek temporarily reveals unmatched cards and then hides them.
- Auto-complete works when all pairs are matched.
- Manual End Round works.
- No `/api/skills`, Supabase, or `/rest/v1` calls occur.
- `cmd /c npm run lint` passes with existing warnings.
- `cmd /c npm run build` passes.
- `cmd /c npx tsc --noEmit --pretty false` passes.

## Audio Guidance

Memory Match uses the provided `Piano-chill.mp3` file as optional looping
background music. It starts only after learner interaction, respects the
Mute/Unmute state, pauses on Pause, and stops when a round ends or the component
unmounts.

Future per-event sound effects remain future-only. A future audio checkpoint
should use real provided files, not invented assets.

Recommended future asset locations:

- `skills/src/modules/skills/assets/shared/audio`
- `skills/src/modules/skills/assets/memory-match/audio`

Recommended event names:

- `cardFlip`
- `correctMatch`
- `incorrectMatch`
- `roundComplete`
- `buttonClick`

Future audio must respect mute state, reduced motion, and Healthy Play
preferences.
