import { createMemoryMatchDeck } from '../adapters/memoryMatchContentAdapter';
import { literacyContent } from '../literacy/literacyContent';
import { mathContent } from '../math/mathContent';
import { scienceContent } from '../science/scienceContent';
import { socialStudiesContent } from '../social-studies/socialStudiesContent';
import { filterByMetadataValue, filterSkillContent } from './contentFilters';
import { shuffleCards, takeRandomItems, takeSeededItems } from './randomization';

export type SkillContentSelectionValidationResult = {
  check: string;
  passed: boolean;
  details: string;
};

function ids(items: readonly { contentId: string }[]) {
  return items.map((item) => item.contentId).join(',');
}

export function runSkillContentSelectionValidation() {
  const previewContent = [
    ...mathContent,
    ...literacyContent,
    ...scienceContent,
    ...socialStudiesContent,
  ];
  const mathAdditionSecondGrade = filterSkillContent(previewContent, {
    domain: 'math',
    gradeLevel: '2nd',
    skillCategory: 'addition',
    locale: 'en',
  });
  const focusValueEight = filterByMetadataValue(mathAdditionSecondGrade, 'focusValue', 8);
  const seededA = takeSeededItems(focusValueEight, 3, 'qa-seed-8s');
  const seededB = takeSeededItems(focusValueEight, 3, 'qa-seed-8s');
  const seededC = takeSeededItems(focusValueEight, 3, 'qa-seed-other');
  const unseeded = takeRandomItems(focusValueEight, 3);
  const selectedPairDeck = createMemoryMatchDeck(focusValueEight, 2, {
    seed: 'qa-pair-seed',
    shuffleCardPositions: false,
  });
  const shuffledDeckA = createMemoryMatchDeck(focusValueEight, 2);
  const unseededCardOrders = Array.from({ length: 8 }, () =>
    createMemoryMatchDeck(focusValueEight, 2)
      .cards.map((card) => card.id)
      .join(','),
  );
  const pairIdsBeforeCardShuffle = selectedPairDeck.pairs.map((pair) => pair.pairId);
  const shuffledCards = shuffleCards(selectedPairDeck.cards);
  const allExportedIds = new Set(previewContent.map((item) => item.contentId));

  const results: SkillContentSelectionValidationResult[] = [
    {
      check: '2nd grade math addition filter',
      passed: mathAdditionSecondGrade.every(
        (item) =>
          item.domain === 'math' &&
          item.gradeLevel === '2nd' &&
          item.skillCategory === 'addition',
      ),
      details: ids(mathAdditionSecondGrade),
    },
    {
      check: 'metadata focusValue 8 filter',
      passed:
        focusValueEight.length > 0 &&
        focusValueEight.every((item) => item.metadata?.focusValue === 8),
      details: ids(focusValueEight),
    },
    {
      check: 'same seed returns same order',
      passed: ids(seededA) === ids(seededB),
      details: ids(seededA),
    },
    {
      check: 'different seed can return different order',
      passed: ids(seededA) !== ids(seededC) || focusValueEight.length < 2,
      details: `${ids(seededA)} vs ${ids(seededC)}`,
    },
    {
      check: 'unseeded selection is available for normal gameplay',
      passed: unseeded.length > 0,
      details: ids(unseeded),
    },
    {
      check: 'card shuffling is separate from pair selection',
      passed:
        pairIdsBeforeCardShuffle.join(',') ===
        selectedPairDeck.pairs.map((pair) => pair.pairId).join(','),
      details: `pairs=${pairIdsBeforeCardShuffle.join(',')} cards=${shuffledCards
        .map((card) => card.id)
        .join(',')}`,
    },
    {
      check: 'unseeded card positions can vary for normal gameplay',
      passed: new Set(unseededCardOrders).size > 1 || shuffledDeckA.cards.length < 3,
      details: unseededCardOrders.join(' | '),
    },
    {
      check: 'content index exports seed records',
      passed:
        allExportedIds.has('math-2-add-8-0') &&
        allExportedIds.has('lit-k-case-a') &&
        allExportedIds.has('sci-2-term-habitat') &&
        allExportedIds.has('ss-2-term-map'),
      details: `${allExportedIds.size} indexed records`,
    },
  ];

  return {
    passed: results.every((result) => result.passed),
    results,
  };
}
