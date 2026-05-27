import type {
  SkillContentFilters,
  SkillContentItem,
  SkillContentMetadataValue,
} from '../types';

function matchesOne<T extends string>(
  actual: T | undefined,
  expected: T | readonly T[] | undefined,
) {
  if (!expected) return true;
  if (!actual) return false;
  return Array.isArray(expected) ? expected.includes(actual) : actual === expected;
}

function matchesTags(itemTags: readonly string[], expectedTags?: readonly string[]) {
  if (!expectedTags || expectedTags.length === 0) return true;
  return expectedTags.every((tag) => itemTags.includes(tag));
}

function matchesMetadata(
  item: SkillContentItem,
  expectedMetadata?: Record<string, SkillContentMetadataValue>,
) {
  if (!expectedMetadata) return true;

  return Object.entries(expectedMetadata).every(
    ([key, value]) => item.metadata?.[key] === value,
  );
}

export function filterSkillContent(
  items: readonly SkillContentItem[],
  filters: SkillContentFilters = {},
) {
  return items.filter(
    (item) =>
      matchesOne(item.domain, filters.domain) &&
      matchesOne(item.gradeLevel, filters.gradeLevel) &&
      matchesOne(item.skillCategory, filters.skillCategory) &&
      matchesOne(item.locale, filters.locale) &&
      matchesOne(item.difficulty, filters.difficulty) &&
      matchesTags(item.tags, filters.tags) &&
      matchesMetadata(item, filters.metadata),
  );
}

export function filterByMetadataValue(
  items: readonly SkillContentItem[],
  key: string,
  value: SkillContentMetadataValue,
) {
  return items.filter((item) => item.metadata?.[key] === value);
}

export function getEligibleSkillContent(
  items: readonly SkillContentItem[],
  filters: SkillContentFilters = {},
) {
  return filterSkillContent(items, filters);
}
