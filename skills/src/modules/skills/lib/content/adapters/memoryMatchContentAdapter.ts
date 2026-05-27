import {
  shuffleCards,
  shuffleSeededCards,
  takeRandomItems,
  takeSeededItems,
} from '../selectors/randomization';
import type { SkillContentDisplayType, SkillContentItem } from '../types';

export type MemoryMatchPairType = 'equation_answer' | 'prompt_answer';

export type MemoryMatchGeneratedPair = {
  pairId: string;
  contentId: string;
  domain: SkillContentItem['domain'];
  skillCategory: string;
  matchType: MemoryMatchPairType;
  infoCard: string;
  answerCard: string;
  metadata?: SkillContentItem['metadata'];
};

export type MemoryMatchGeneratedCard = {
  id: string;
  pairId: string;
  contentId: string;
  side: 'prompt' | 'answer';
  content: string;
  displayType?: SkillContentDisplayType;
  altText?: string;
  revealed: false;
  matched: false;
};

export type MemoryMatchDeckOptions = {
  seed?: string | number;
  shuffleCardPositions?: boolean;
};

function getMatchType(item: SkillContentItem): MemoryMatchPairType {
  return item.domain === 'math' ? 'equation_answer' : 'prompt_answer';
}

export function convertSkillContentToMemoryMatchPairs(
  items: readonly SkillContentItem[],
): MemoryMatchGeneratedPair[] {
  return items.map((item) => ({
    pairId: item.contentId,
    contentId: item.contentId,
    domain: item.domain,
    skillCategory: item.skillCategory,
    matchType: getMatchType(item),
    infoCard: item.prompt,
    answerCard: item.answer,
    metadata: item.metadata,
  }));
}

export function convertMemoryMatchPairsToCards(
  pairs: readonly MemoryMatchGeneratedPair[],
  sourceItems: readonly SkillContentItem[] = [],
) {
  return pairs.flatMap((pair): MemoryMatchGeneratedCard[] => {
    const sourceItem = sourceItems.find((item) => item.contentId === pair.contentId);

    return [
      {
        id: `${pair.pairId}-prompt`,
        pairId: pair.pairId,
        contentId: pair.contentId,
        side: 'prompt',
        content: pair.infoCard,
        displayType: sourceItem?.display?.promptType,
        altText: sourceItem?.display?.promptAlt,
        revealed: false,
        matched: false,
      },
      {
        id: `${pair.pairId}-answer`,
        pairId: pair.pairId,
        contentId: pair.contentId,
        side: 'answer',
        content: pair.answerCard,
        displayType: sourceItem?.display?.answerType,
        altText: sourceItem?.display?.answerAlt,
        revealed: false,
        matched: false,
      },
    ];
  });
}

export function selectMemoryMatchContent(
  items: readonly SkillContentItem[],
  pairCount: number,
  seed?: string | number,
) {
  return seed === undefined
    ? takeRandomItems(items, pairCount)
    : takeSeededItems(items, pairCount, seed);
}

export function createMemoryMatchCardsFromPairs(
  pairs: readonly MemoryMatchGeneratedPair[],
  sourceItems: readonly SkillContentItem[] = [],
  options: MemoryMatchDeckOptions = {},
) {
  const cards = convertMemoryMatchPairsToCards(pairs, sourceItems);

  if (options.shuffleCardPositions === false) {
    return cards;
  }

  return options.seed === undefined
    ? shuffleCards(cards)
    : shuffleSeededCards(cards, options.seed);
}

export function createMemoryMatchDeck(
  items: readonly SkillContentItem[],
  pairCount: number,
  options: MemoryMatchDeckOptions = {},
) {
  const selectedItems = selectMemoryMatchContent(items, pairCount, options.seed);
  const pairs = convertSkillContentToMemoryMatchPairs(selectedItems);
  const cards = createMemoryMatchCardsFromPairs(pairs, selectedItems, options);

  return {
    selectedItems,
    pairs,
    cards,
  };
}
