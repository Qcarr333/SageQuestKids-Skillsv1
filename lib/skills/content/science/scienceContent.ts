import type { SkillContentItem } from '../types';

export const scienceContent: SkillContentItem[] = [
  {
    contentId: 'sci-2-term-habitat',
    domain: 'science',
    skillCategory: 'term_definition',
    gradeLevel: '2nd',
    locale: 'en',
    difficulty: 'easy',
    prompt: 'habitat',
    answer: 'A place where a plant or animal lives',
    display: {
      promptType: 'text',
      answerType: 'text',
    },
    tags: ['life_science', 'vocabulary'],
  },
  {
    contentId: 'sci-2-term-evaporation',
    domain: 'science',
    skillCategory: 'term_definition',
    gradeLevel: '2nd',
    locale: 'en',
    difficulty: 'medium',
    prompt: 'evaporation',
    answer: 'Liquid water changing into water vapor',
    display: {
      promptType: 'text',
      answerType: 'text',
    },
    tags: ['earth_science', 'water_cycle', 'vocabulary'],
  },
  {
    contentId: 'sci-3-term-force',
    domain: 'science',
    skillCategory: 'term_definition',
    gradeLevel: '3rd',
    locale: 'en',
    difficulty: 'easy',
    prompt: 'force',
    answer: 'A push or pull',
    display: {
      promptType: 'text',
      answerType: 'text',
    },
    tags: ['physical_science', 'vocabulary'],
  },
];
