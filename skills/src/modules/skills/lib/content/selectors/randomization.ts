export type RandomSource = () => number;

function hashSeed(seed: string | number) {
  const seedString = String(seed);
  let hash = 2166136261;

  for (let index = 0; index < seedString.length; index += 1) {
    hash ^= seedString.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }

  return hash >>> 0;
}

export function createSeededRandom(seed: string | number): RandomSource {
  let state = hashSeed(seed);

  return () => {
    state += 0x6d2b79f5;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffleItems<T>(
  items: readonly T[],
  randomSource: RandomSource = Math.random,
) {
  const shuffled = [...items];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(randomSource() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }

  return shuffled;
}

export function takeRandomItems<T>(items: readonly T[], count: number) {
  return shuffleItems(items).slice(0, Math.max(0, count));
}

export function takeSeededItems<T>(
  items: readonly T[],
  count: number,
  seed: string | number,
) {
  return shuffleItems(items, createSeededRandom(seed)).slice(0, Math.max(0, count));
}

export function shuffleCards<T>(cards: readonly T[]) {
  return shuffleItems(cards);
}

export function shuffleSeededCards<T>(cards: readonly T[], seed: string | number) {
  return shuffleItems(cards, createSeededRandom(seed));
}
