import type {
  SkillContentDomain,
  SkillContentFilters,
  SkillContentMetadata,
  SkillGradeLevel,
} from '../types';
import type { MemoryMatchPairType } from '../adapters/memoryMatchContentAdapter';

export type MemoryMatchCategoryMode =
  | 'standard_game'
  | 'guided_only'
  | 'assignment_future'
  | 'standard_game_preview';

export type MemoryMatchAmbiguityRisk = 'low' | 'medium' | 'high';

export type MemoryMatchCategoryConfig = {
  categoryId: string;
  label: string;
  description: string;
  domain: SkillContentDomain;
  skillCategory: string;
  gradeLevels: SkillGradeLevel[];
  defaultCardCount: number;
  allowedCardCounts: number[];
  matchType: MemoryMatchPairType;
  mode: MemoryMatchCategoryMode;
  ambiguityRisk: MemoryMatchAmbiguityRisk;
  filters: SkillContentFilters;
  metadataFilters?: SkillContentMetadata;
  safetyNotes: string[];
};

export const memoryMatchCategories: MemoryMatchCategoryConfig[] = [
  {
    categoryId: 'k-uppercase-lowercase',
    label: 'Kindergarten Uppercase/Lowercase',
    description: 'Match uppercase letters to lowercase letters.',
    domain: 'literacy',
    skillCategory: 'uppercase_lowercase',
    gradeLevels: ['K'],
    defaultCardCount: 10,
    allowedCardCounts: [10, 12, 16, 20],
    matchType: 'prompt_answer',
    mode: 'standard_game',
    ambiguityRisk: 'low',
    filters: {
      domain: 'literacy',
      gradeLevel: 'K',
      skillCategory: 'uppercase_lowercase',
      locale: 'en',
    },
    safetyNotes: [
      'Keep one uppercase and one lowercase version of the same letter per pair.',
      'Avoid duplicate prompt or answer letters in a single round.',
    ],
  },
  {
    categoryId: 'k-picture-word',
    label: 'Kindergarten Picture/Word',
    description: 'Match simple picture prompts to words.',
    domain: 'literacy',
    skillCategory: 'picture_word',
    gradeLevels: ['K'],
    defaultCardCount: 10,
    allowedCardCounts: [10, 12, 16, 20],
    matchType: 'prompt_answer',
    mode: 'standard_game',
    ambiguityRisk: 'low',
    filters: {
      domain: 'literacy',
      gradeLevel: 'K',
      skillCategory: 'picture_word',
      locale: 'en',
    },
    safetyNotes: [
      'Use clear prompt alt text for picture cards.',
      'Avoid near-duplicate vocabulary in the same early-reading round.',
    ],
  },
  {
    categoryId: 'k-beginning-sound',
    label: 'Kindergarten Beginning Sound',
    description: 'Match simple words to their beginning sounds.',
    domain: 'literacy',
    skillCategory: 'beginning_sound',
    gradeLevels: ['K'],
    defaultCardCount: 10,
    allowedCardCounts: [10, 12, 16, 20],
    matchType: 'prompt_answer',
    mode: 'guided_only',
    ambiguityRisk: 'medium',
    filters: {
      domain: 'literacy',
      gradeLevel: 'K',
      skillCategory: 'beginning_sound',
      locale: 'en',
    },
    safetyNotes: [
      'Avoid duplicate beginning sounds in the same round later.',
      'Prefer guided or assigned practice until duplicate-sound collision rules exist.',
    ],
  },
  {
    categoryId: '1st-literacy-vocabulary',
    label: '1st Grade Vocabulary Words',
    description: 'Match early reading words to clear definitions.',
    domain: 'literacy',
    skillCategory: 'vocabulary_definition',
    gradeLevels: ['1st'],
    defaultCardCount: 10,
    allowedCardCounts: [10, 12, 16, 20],
    matchType: 'prompt_answer',
    mode: 'standard_game_preview',
    ambiguityRisk: 'low',
    filters: {
      domain: 'literacy',
      gradeLevel: '1st',
      skillCategory: 'vocabulary_definition',
      locale: 'en',
    },
    safetyNotes: [
      'Use one-to-one word and definition matches only.',
      'Keep definitions concrete and short for early readers.',
    ],
  },
  {
    categoryId: '2nd-math-addition',
    label: '2nd Grade Math Addition',
    description: 'Match addition equations to sums.',
    domain: 'math',
    skillCategory: 'addition',
    gradeLevels: ['2nd'],
    defaultCardCount: 10,
    allowedCardCounts: [10, 12, 16, 20],
    matchType: 'equation_answer',
    mode: 'standard_game',
    ambiguityRisk: 'low',
    filters: {
      domain: 'math',
      gradeLevel: '2nd',
      skillCategory: 'addition',
      locale: 'en',
    },
    safetyNotes: [
      'Avoid duplicate sums in the same round when the content pool grows.',
      'Keep equation cards and answer cards visually distinct in future UI work.',
    ],
  },
  {
    categoryId: '2nd-math-addition-8s',
    label: '2nd Grade Math Addition - 8s',
    description: 'Preview or future assignment practice for addition facts focused on 8.',
    domain: 'math',
    skillCategory: 'addition',
    gradeLevels: ['2nd'],
    defaultCardCount: 10,
    allowedCardCounts: [10, 12, 16, 20],
    matchType: 'equation_answer',
    mode: 'assignment_future',
    ambiguityRisk: 'low',
    filters: {
      domain: 'math',
      gradeLevel: '2nd',
      skillCategory: 'addition',
      locale: 'en',
      metadata: {
        focusValue: 8,
      },
    },
    metadataFilters: {
      focusValue: 8,
    },
    safetyNotes: [
      'This category is reserved for future assignment mode and hidden from normal player-facing category selection.',
      'Future assignment mode may use a stable seed and card-count config.',
    ],
  },
  {
    categoryId: '2nd-science-terms',
    label: '2nd Grade Science Terms',
    description: 'Match early science terms to clear definitions.',
    domain: 'science',
    skillCategory: 'term_definition',
    gradeLevels: ['2nd'],
    defaultCardCount: 10,
    allowedCardCounts: [10, 12, 16, 20],
    matchType: 'prompt_answer',
    mode: 'standard_game_preview',
    ambiguityRisk: 'low',
    filters: {
      domain: 'science',
      gradeLevel: '2nd',
      skillCategory: 'term_definition',
      locale: 'en',
    },
    safetyNotes: [
      'Use one-to-one term and definition matches only.',
      'Keep definitions short enough to read on cards.',
    ],
  },
  {
    categoryId: '2nd-social-studies-terms',
    label: '2nd Grade Social Studies Terms',
    description: 'Match early social studies terms to clear definitions.',
    domain: 'social_studies',
    skillCategory: 'term_definition',
    gradeLevels: ['2nd'],
    defaultCardCount: 10,
    allowedCardCounts: [10, 12, 16, 20],
    matchType: 'prompt_answer',
    mode: 'standard_game_preview',
    ambiguityRisk: 'low',
    filters: {
      domain: 'social_studies',
      gradeLevel: '2nd',
      skillCategory: 'term_definition',
      locale: 'en',
    },
    safetyNotes: [
      'Use one-to-one term and definition matches only.',
      'Keep definitions short enough to read on cards.',
    ],
  },
  {
    categoryId: '3rd-science-terms',
    label: '3rd Grade Science Terms',
    description: 'Match grade 3 science terms to clear definitions.',
    domain: 'science',
    skillCategory: 'term_definition',
    gradeLevels: ['3rd'],
    defaultCardCount: 10,
    allowedCardCounts: [10, 12, 16, 20],
    matchType: 'prompt_answer',
    mode: 'standard_game_preview',
    ambiguityRisk: 'low',
    filters: {
      domain: 'science',
      gradeLevel: '3rd',
      skillCategory: 'term_definition',
      locale: 'en',
    },
    safetyNotes: [
      'Use one-to-one term and definition matches only.',
      'Keep definitions short enough to read on cards.',
    ],
  },
  {
    categoryId: '4th-social-studies-terms',
    label: '4th Grade Social Studies Terms',
    description: 'Match grade 4 social studies terms to clear definitions.',
    domain: 'social_studies',
    skillCategory: 'term_definition',
    gradeLevels: ['4th'],
    defaultCardCount: 10,
    allowedCardCounts: [10, 12, 16, 20],
    matchType: 'prompt_answer',
    mode: 'standard_game_preview',
    ambiguityRisk: 'low',
    filters: {
      domain: 'social_studies',
      gradeLevel: '4th',
      skillCategory: 'term_definition',
      locale: 'en',
    },
    safetyNotes: [
      'Use one-to-one term and definition matches only.',
      'Avoid broad civic or history prompts that could match multiple answers.',
    ],
  },
  {
    categoryId: '5th-science-terms',
    label: '5th Grade Science Terms',
    description: 'Match grade 5 science terms to clear definitions.',
    domain: 'science',
    skillCategory: 'term_definition',
    gradeLevels: ['5th'],
    defaultCardCount: 10,
    allowedCardCounts: [10, 12, 16, 20],
    matchType: 'prompt_answer',
    mode: 'standard_game_preview',
    ambiguityRisk: 'low',
    filters: {
      domain: 'science',
      gradeLevel: '5th',
      skillCategory: 'term_definition',
      locale: 'en',
    },
    safetyNotes: [
      'Use one-to-one term and definition matches only.',
      'Keep definitions concise enough for responsive card layouts.',
    ],
  },
];

export function getMemoryMatchCategory(categoryId: string) {
  return memoryMatchCategories.find((category) => category.categoryId === categoryId);
}

export function getStandardMemoryMatchCategories() {
  return memoryMatchCategories.filter((category) =>
    ['standard_game', 'standard_game_preview', 'guided_only'].includes(
      category.mode,
    ),
  );
}
