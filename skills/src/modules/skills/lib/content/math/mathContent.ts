import type { SkillContentDifficulty, SkillContentItem } from '../types';

function createAdditionContent({
  contentId,
  addendA,
  addendB,
  difficulty = 'easy',
  focusValue,
  tags,
}: {
  contentId: string;
  addendA: number;
  addendB: number;
  difficulty?: SkillContentDifficulty;
  focusValue?: number;
  tags: string[];
}): SkillContentItem {
  const sum = addendA + addendB;
  const prompt = `${addendA} + ${addendB}`;
  const answer = String(sum);

  return {
    contentId,
    domain: 'math',
    skillCategory: 'addition',
    gradeLevel: '2nd',
    locale: 'en',
    difficulty,
    prompt,
    answer,
    display: {
      promptType: 'equation',
      answerType: 'number',
      promptAlt: prompt,
      answerAlt: answer,
    },
    tags,
    metadata: {
      operation: 'addition',
      addendA,
      addendB,
      sum,
      ...(focusValue === undefined ? {} : { focusValue }),
    },
  };
}

const focusEightAdditionFacts = Array.from({ length: 13 }, (_, addendA) =>
  createAdditionContent({
    contentId: `math-2-add-8-${addendA}`,
    addendA,
    addendB: 8,
    difficulty: addendA <= 4 ? 'easy' : addendA <= 9 ? 'medium' : 'hard',
    focusValue: 8,
    tags: ['addition', 'within_20', 'focus_8'],
  }),
);

const nonEightAdditionFacts = [
  { contentId: 'math-2-add-non8-2', addendA: 1, addendB: 1 },
  { contentId: 'math-2-add-non8-3', addendA: 1, addendB: 2 },
  { contentId: 'math-2-add-non8-4', addendA: 2, addendB: 2 },
  { contentId: 'math-2-add-non8-5', addendA: 2, addendB: 3 },
  { contentId: 'math-2-add-non8-6', addendA: 3, addendB: 3 },
  { contentId: 'math-2-add-non8-7', addendA: 3, addendB: 4 },
  { contentId: 'math-2-add-mixed-4-4', addendA: 4, addendB: 4 },
  { contentId: 'math-2-add-mixed-4-5', addendA: 4, addendB: 5 },
  { contentId: 'math-2-add-mixed-4-6', addendA: 4, addendB: 6 },
  { contentId: 'math-2-add-mixed-5-5', addendA: 5, addendB: 5 },
  { contentId: 'math-2-add-mixed-5-6', addendA: 5, addendB: 6 },
  { contentId: 'math-2-add-mixed-5-7', addendA: 5, addendB: 7 },
  { contentId: 'math-2-add-mixed-6-6', addendA: 6, addendB: 6 },
  { contentId: 'math-2-add-mixed-6-7', addendA: 6, addendB: 7 },
  { contentId: 'math-2-add-mixed-7-7', addendA: 7, addendB: 7 },
  { contentId: 'math-2-add-mixed-9-1', addendA: 9, addendB: 1 },
  { contentId: 'math-2-add-mixed-9-2', addendA: 9, addendB: 2 },
  { contentId: 'math-2-add-mixed-9-3', addendA: 9, addendB: 3 },
  { contentId: 'math-2-add-mixed-9-4', addendA: 9, addendB: 4 },
  { contentId: 'math-2-add-mixed-9-5', addendA: 9, addendB: 5 },
  { contentId: 'math-2-add-mixed-10-1', addendA: 10, addendB: 1 },
  { contentId: 'math-2-add-mixed-10-2', addendA: 10, addendB: 2 },
  { contentId: 'math-2-add-mixed-10-3', addendA: 10, addendB: 3 },
  { contentId: 'math-2-add-mixed-10-4', addendA: 10, addendB: 4 },
  { contentId: 'math-2-add-mixed-10-5', addendA: 10, addendB: 5 },
  { contentId: 'math-2-add-mixed-6-9', addendA: 6, addendB: 9 },
  { contentId: 'math-2-add-mixed-7-9', addendA: 7, addendB: 9 },
].map((fact) =>
  createAdditionContent({
    ...fact,
    difficulty: 'easy',
    tags: ['addition', 'within_20', 'starter_facts'],
  }),
);

export const mathContent: SkillContentItem[] = [
  ...focusEightAdditionFacts,
  ...nonEightAdditionFacts,
];
