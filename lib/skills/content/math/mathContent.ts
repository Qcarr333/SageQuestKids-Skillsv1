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
