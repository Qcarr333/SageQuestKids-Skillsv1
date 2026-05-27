export type SkillContentDomain =
  | 'math'
  | 'literacy'
  | 'science'
  | 'social_studies'
  | 'life_skills';

export type SkillGradeLevel = 'K' | '1st' | '2nd' | '3rd' | '4th' | '5th';

export type SkillContentDifficulty = 'easy' | 'medium' | 'hard';

export type SkillContentDisplayType =
  | 'text'
  | 'number'
  | 'equation'
  | 'icon'
  | 'image'
  | 'color'
  | 'quantity';

export type SkillContentLocale = 'en';

export type SkillContentMetadataValue = string | number | boolean;

export type SkillContentMetadata = Record<string, SkillContentMetadataValue>;

export type SkillContentDisplay = {
  promptType?: SkillContentDisplayType;
  answerType?: SkillContentDisplayType;
  promptAlt?: string;
  answerAlt?: string;
};

export type SkillContentItem = {
  contentId: string;
  domain: SkillContentDomain;
  skillCategory: string;
  gradeLevel: SkillGradeLevel;
  locale: SkillContentLocale;
  difficulty?: SkillContentDifficulty;
  prompt: string;
  answer: string;
  display?: SkillContentDisplay;
  tags: string[];
  metadata?: SkillContentMetadata;
};

export type SkillContentFilters = {
  domain?: SkillContentDomain | readonly SkillContentDomain[];
  gradeLevel?: SkillGradeLevel | readonly SkillGradeLevel[];
  skillCategory?: string | readonly string[];
  locale?: SkillContentLocale | readonly SkillContentLocale[];
  difficulty?: SkillContentDifficulty | readonly SkillContentDifficulty[];
  tags?: readonly string[];
  metadata?: SkillContentMetadata;
};
