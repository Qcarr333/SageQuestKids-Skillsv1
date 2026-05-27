import {
  convertMemoryMatchPairsToCards,
  convertSkillContentToMemoryMatchPairs,
  selectMemoryMatchContent,
} from '../adapters/memoryMatchContentAdapter';
import { literacyContent } from '../literacy/literacyContent';
import { mathContent } from '../math/mathContent';
import { scienceContent } from '../science/scienceContent';
import { getEligibleSkillContent } from '../selectors/contentFilters';
import { shuffleCards, shuffleSeededCards } from '../selectors/randomization';
import { socialStudiesContent } from '../social-studies/socialStudiesContent';
import type {
  MemoryMatchGeneratedCard,
  MemoryMatchGeneratedPair,
} from '../adapters/memoryMatchContentAdapter';
import type { SkillContentItem } from '../types';
import {
  getMemoryMatchCategory,
  memoryMatchCategories,
  type MemoryMatchCategoryConfig,
} from './memoryMatchCategories';

const memoryMatchPreviewContent = [
  ...mathContent,
  ...literacyContent,
  ...scienceContent,
  ...socialStudiesContent,
];

export type MemoryMatchDeckPreviewOptions = {
  categoryId: string;
  requestedCardCount?: number;
  seed?: string | number;
  shuffleCardPositions?: boolean;
};

export type MemoryMatchDeckPreview = {
  category: MemoryMatchCategoryConfig;
  requestedCardCount: number;
  resolvedCardCount: number;
  requestedPairCount: number;
  availablePairCount: number;
  selectedPairCount: number;
  eligibleItems: SkillContentItem[];
  selectedItems: SkillContentItem[];
  pairs: MemoryMatchGeneratedPair[];
  cards: MemoryMatchGeneratedCard[];
  seed?: string | number;
  seeded: boolean;
  pairSelectionMode: 'seeded' | 'unseeded';
  cardShuffleMode: 'seeded' | 'unseeded' | 'disabled';
};

export type MemoryMatchDeckPreviewValidationResult = {
  check: string;
  passed: boolean;
  details: string;
};

export function mapCardCountToPairCount(cardCount: number) {
  return Math.floor(cardCount / 2);
}

function resolveCardCount(
  category: MemoryMatchCategoryConfig,
  requestedCardCount?: number,
) {
  if (
    requestedCardCount &&
    category.allowedCardCounts.includes(requestedCardCount)
  ) {
    return requestedCardCount;
  }

  return category.defaultCardCount;
}

export function createMemoryMatchDeckPreview(
  options: MemoryMatchDeckPreviewOptions,
): MemoryMatchDeckPreview {
  const category = getMemoryMatchCategory(options.categoryId);

  if (!category) {
    throw new Error(`Unknown Memory Match category: ${options.categoryId}`);
  }

  const resolvedCardCount = resolveCardCount(category, options.requestedCardCount);
  const requestedPairCount = mapCardCountToPairCount(resolvedCardCount);
  const eligibleItems = getEligibleSkillContent(
    memoryMatchPreviewContent,
    category.filters,
  );
  const selectedItems = selectMemoryMatchContent(
    eligibleItems,
    requestedPairCount,
    options.seed,
  );
  const pairs = convertSkillContentToMemoryMatchPairs(selectedItems);
  const unshuffledCards = convertMemoryMatchPairsToCards(pairs, selectedItems);
  const shouldShuffleCards = options.shuffleCardPositions !== false;
  const cards = shouldShuffleCards
    ? options.seed === undefined
      ? shuffleCards(unshuffledCards)
      : shuffleSeededCards(unshuffledCards, `${options.seed}:cards`)
    : unshuffledCards;

  return {
    category,
    requestedCardCount: options.requestedCardCount ?? category.defaultCardCount,
    resolvedCardCount,
    requestedPairCount,
    availablePairCount: eligibleItems.length,
    selectedPairCount: selectedItems.length,
    eligibleItems,
    selectedItems,
    pairs,
    cards,
    seed: options.seed,
    seeded: options.seed !== undefined,
    pairSelectionMode: options.seed === undefined ? 'unseeded' : 'seeded',
    cardShuffleMode: shouldShuffleCards
      ? options.seed === undefined
        ? 'unseeded'
        : 'seeded'
      : 'disabled',
  };
}

function contentIds(items: readonly SkillContentItem[]) {
  return items.map((item) => item.contentId).join(',');
}

function cardIds(cards: readonly MemoryMatchGeneratedCard[]) {
  return cards.map((card) => card.id).join(',');
}

export function runMemoryMatchDeckPreviewValidation() {
  const uppercaseLowercasePreview = createMemoryMatchDeckPreview({
    categoryId: 'k-uppercase-lowercase',
    requestedCardCount: 10,
    shuffleCardPositions: false,
  });
  const mathAdditionPreview = createMemoryMatchDeckPreview({
    categoryId: '2nd-math-addition',
    requestedCardCount: 10,
    shuffleCardPositions: false,
  });
  const mathAdditionEightsPreview = createMemoryMatchDeckPreview({
    categoryId: '2nd-math-addition-8s',
    requestedCardCount: 10,
    shuffleCardPositions: false,
  });
  const seededA = createMemoryMatchDeckPreview({
    categoryId: '2nd-math-addition-8s',
    requestedCardCount: 10,
    seed: 'memory-match-qa',
  });
  const seededB = createMemoryMatchDeckPreview({
    categoryId: '2nd-math-addition-8s',
    requestedCardCount: 10,
    seed: 'memory-match-qa',
  });
  const unseededOrders = Array.from({ length: 8 }, () =>
    createMemoryMatchDeckPreview({
      categoryId: '2nd-math-addition-8s',
      requestedCardCount: 10,
    }),
  ).map((preview) => cardIds(preview.cards));
  const pairSelectionPreview = createMemoryMatchDeckPreview({
    categoryId: '2nd-math-addition-8s',
    requestedCardCount: 10,
    seed: 'pair-seed',
    shuffleCardPositions: false,
  });
  const cardShufflePreview = createMemoryMatchDeckPreview({
    categoryId: '2nd-math-addition-8s',
    requestedCardCount: 10,
    seed: 'pair-seed',
  });
  const cardCountMappings = [10, 12, 16, 20].map((cardCount) => ({
    cardCount,
    pairCount: mapCardCountToPairCount(cardCount),
  }));

  const results: MemoryMatchDeckPreviewValidationResult[] = [
    {
      check: 'categoryId lookup works',
      passed: memoryMatchCategories.every((category) =>
        Boolean(getMemoryMatchCategory(category.categoryId)),
      ),
      details: memoryMatchCategories.map((category) => category.categoryId).join(','),
    },
    {
      check: 'K uppercase/lowercase pulls matching literacy records',
      passed: uppercaseLowercasePreview.eligibleItems.every(
        (item) =>
          item.domain === 'literacy' &&
          item.gradeLevel === 'K' &&
          item.skillCategory === 'uppercase_lowercase',
      ),
      details: contentIds(uppercaseLowercasePreview.eligibleItems),
    },
    {
      check: '2nd grade math addition pulls matching records',
      passed: mathAdditionPreview.eligibleItems.every(
        (item) =>
          item.domain === 'math' &&
          item.gradeLevel === '2nd' &&
          item.skillCategory === 'addition',
      ),
      details: contentIds(mathAdditionPreview.eligibleItems),
    },
    {
      check: '2nd grade math addition 8s pulls focusValue 8 records',
      passed:
        mathAdditionEightsPreview.eligibleItems.length > 0 &&
        mathAdditionEightsPreview.eligibleItems.every(
          (item) => item.metadata?.focusValue === 8,
        ),
      details: contentIds(mathAdditionEightsPreview.eligibleItems),
    },
    {
      check: 'requested card counts map to pair counts',
      passed:
        mapCardCountToPairCount(10) === 5 &&
        mapCardCountToPairCount(12) === 6 &&
        mapCardCountToPairCount(16) === 8 &&
        mapCardCountToPairCount(20) === 10,
      details: cardCountMappings
        .map((mapping) => `${mapping.cardCount} cards=${mapping.pairCount} pairs`)
        .join(', '),
    },
    {
      check: 'card positions shuffle separately from pair selection',
      passed:
        pairSelectionPreview.pairs.map((pair) => pair.pairId).join(',') ===
          cardShufflePreview.pairs.map((pair) => pair.pairId).join(',') &&
        cardIds(pairSelectionPreview.cards) !== cardIds(cardShufflePreview.cards),
      details: `${cardIds(pairSelectionPreview.cards)} vs ${cardIds(
        cardShufflePreview.cards,
      )}`,
    },
    {
      check: 'seeded preview is stable for QA',
      passed:
        contentIds(seededA.selectedItems) === contentIds(seededB.selectedItems) &&
        cardIds(seededA.cards) === cardIds(seededB.cards),
      details: `${contentIds(seededA.selectedItems)} / ${cardIds(seededA.cards)}`,
    },
    {
      check: 'unseeded preview is available for normal gameplay',
      passed: new Set(unseededOrders).size > 1 || unseededOrders.length < 2,
      details: unseededOrders.join(' | '),
    },
  ];

  return {
    passed: results.every((result) => result.passed),
    results,
  };
}
