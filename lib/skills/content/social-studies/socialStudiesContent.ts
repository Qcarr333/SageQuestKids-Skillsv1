import type { SkillContentItem } from '../types';

export const socialStudiesContent: SkillContentItem[] = [
  {
    contentId: 'ss-2-term-map',
    domain: 'social_studies',
    skillCategory: 'term_definition',
    gradeLevel: '2nd',
    locale: 'en',
    difficulty: 'easy',
    prompt: 'map',
    answer: 'A drawing that shows where places are',
    display: {
      promptType: 'text',
      answerType: 'text',
    },
    tags: ['geography', 'vocabulary'],
  },
  {
    contentId: 'ss-2-term-community',
    domain: 'social_studies',
    skillCategory: 'term_definition',
    gradeLevel: '2nd',
    locale: 'en',
    difficulty: 'easy',
    prompt: 'community',
    answer: 'A group of people who live or work near each other',
    display: {
      promptType: 'text',
      answerType: 'text',
    },
    tags: ['civics', 'vocabulary'],
  },
  {
    contentId: 'ss-3-term-landmark',
    domain: 'social_studies',
    skillCategory: 'term_definition',
    gradeLevel: '3rd',
    locale: 'en',
    difficulty: 'easy',
    prompt: 'landmark',
    answer: 'An important place or object that helps identify a location',
    display: {
      promptType: 'text',
      answerType: 'text',
    },
    tags: ['geography', 'vocabulary'],
  },
];
