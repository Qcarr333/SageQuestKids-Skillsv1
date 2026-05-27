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
    mode: 'standard_game_preview',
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
      'This category is preview-ready but also designed for future assignment mode.',
      'Future assignment mode may use a stable seed and card-count config.',
    ],
  },
];

export function getMemoryMatchCategory(categoryId: string) {
  return memoryMatchCategories.find((category) => category.categoryId === categoryId);
}

export function getStandardMemoryMatchCategories() {
  return memoryMatchCategories.filter((category) => category.mode === 'standard_game');
}
