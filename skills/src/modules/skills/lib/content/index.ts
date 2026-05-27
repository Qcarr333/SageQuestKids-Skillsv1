import { literacyContent } from './literacy/literacyContent';
import { mathContent } from './math/mathContent';
import { scienceContent } from './science/scienceContent';
import { socialStudiesContent } from './social-studies/socialStudiesContent';

export * from './adapters/memoryMatchContentAdapter';
export * from './literacy/literacyContent';
export * from './math/mathContent';
export * from './memory-match';
export * from './science/scienceContent';
export * from './selectors/contentFilters';
export * from './selectors/contentSelectionPreview';
export * from './selectors/randomization';
export * from './social-studies/socialStudiesContent';
export * from './types';

export const allSkillContent = [
  ...mathContent,
  ...literacyContent,
  ...scienceContent,
  ...socialStudiesContent,
];
