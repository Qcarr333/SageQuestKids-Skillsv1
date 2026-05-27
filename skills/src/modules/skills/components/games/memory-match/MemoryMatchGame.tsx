'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { GradeSelector } from '@/components/gaming/GradeSelector';
import { GameControlRow } from '@/components/gaming/shared/GameControlRow';
import { GameTopBar } from '@/components/gaming/shared/GameTopBar';
import { SkillsGameRuntimeShell, useSkillsGameRuntime } from '@/components/skills/runtime/SkillsGameRuntimeShell';
import { SkillsRuntimeDebugPanel } from '@/components/skills/runtime/SkillsRuntimeDebugPanel';
import { calculateLevelFromXP, getUserGameProgress, saveUserGameProgress } from '@/lib/gaming/progress';
import { playCompleteSound, playCorrectSound, playTryAgainSound } from '@/lib/gaming/soundEffects';
import { logSkillPayloadPreview } from '@/lib/skills/runtime/skillsPayloadPreview';
import memoryMatchBackground from '@/assets/skills/memory-match/background.png';
import pianoChillMusic from '@/skills/src/modules/skills/assets/audio/Piano-chill.mp3';
import type {
  SkillDifficulty,
  SkillPayloadPreview,
  SkillRoundResultMetadata,
} from '@/lib/skills/runtime/skillsRuntimeTypes';
import {
  createMemoryMatchDeckPreview,
  getMemoryMatchCategory,
  getStandardMemoryMatchCategories,
} from '@/lib/skills/content/memory-match';
import type { MemoryMatchCategoryConfig } from '@/lib/skills/content/memory-match';
import type { SkillContentItem, SkillGradeLevel } from '@/lib/skills/content';
import { MatchCard, MemoryGrade } from './types';
import { RoundSummary } from './RoundSummary';

const GAME_KEY = 'memory_match';
const DEFAULT_MEMORY_MATCH_CATEGORY_ID = '2nd-math-addition';
const STANDARD_MEMORY_MATCH_CATEGORIES = getStandardMemoryMatchCategories();
const CARD_BACK_SYMBOL = '\u2605';
const MATCHED_SYMBOL = '\u2713';
const MEMORY_MATCH_CARD_TRANSITION =
  'transition-[border-color,box-shadow,transform,background-color] duration-200';
const MEMORY_MATCH_MUSIC_VOLUME = 0.18;
const memoryMatchBackgroundStyle = {
  backgroundImage: `linear-gradient(180deg, rgba(255, 252, 240, 0.86), rgba(209, 248, 243, 0.72)), url(${memoryMatchBackground.src})`,
  backgroundSize: 'cover',
  backgroundPosition: 'center top',
} satisfies CSSProperties;

type MemoryMatchDeckMetadata = SkillRoundResultMetadata & {
  selectedCategoryId: string;
  selectedCategoryLabel: string;
  requestedCardCount: number;
  resolvedCardCount: number;
  selectedPairCount: number;
  availablePairCount: number;
  pairSelectionMode: 'seeded' | 'unseeded';
  cardShuffleMode: 'seeded' | 'unseeded' | 'disabled';
  contentIds: string[];
};

type MemoryMatchCompletionType = 'auto_complete' | 'manual_end';

type MemoryMatchCompletionSnapshot = {
  matches: number;
  attempts: number;
  bestStreak: number;
  xpEarned: number;
  cards: MatchCard[];
};

const PICTURE_CARD_SYMBOLS: Record<string, string> = {
  apple: '🍎',
  ball: '⚽',
  bed: '🛏️',
  bird: '🐦',
  boat: '⛵',
  book: '📘',
  bus: '🚌',
  cake: '🎂',
  car: '🚗',
  cat: '🐱',
  cow: '🐄',
  cup: '☕',
  dog: '🐶',
  door: '🚪',
  duck: '🦆',
  egg: '🥚',
  fan: '🌀',
  fish: '🐟',
  frog: '🐸',
  goat: '🐐',
  hand: '✋',
  hat: '🎩',
  house: '🏠',
  kite: '🪁',
  leaf: '🍃',
  milk: '🥛',
  moon: '🌙',
  nest: '🪹',
  pig: '🐷',
  rain: '🌧️',
  shoe: '👟',
  sock: '🧦',
  spoon: '🥄',
  star: '⭐',
  sun: '☀️',
  train: '🚂',
  tree: '🌳',
  web: '🕸️',
  yard: '🏡',
  zoo: '🏞️',
};

function toSkillGradeLevel(grade: MemoryGrade): SkillGradeLevel {
  return grade === 'Kindergarten' ? 'K' : grade;
}

function toMemoryGrade(gradeLevel: SkillGradeLevel): MemoryGrade {
  return gradeLevel === 'K' ? 'Kindergarten' : gradeLevel;
}

function getCategoryOrDefault(categoryId: string) {
  return (
    getMemoryMatchCategory(categoryId) ??
    getMemoryMatchCategory(DEFAULT_MEMORY_MATCH_CATEGORY_ID) ??
    STANDARD_MEMORY_MATCH_CATEGORIES[0]
  );
}

function getDefaultCategoryForGrade(grade: MemoryGrade) {
  const skillGrade = toSkillGradeLevel(grade);
  return (
    STANDARD_MEMORY_MATCH_CATEGORIES.find((category) =>
      category.gradeLevels.includes(skillGrade),
    ) ?? getCategoryOrDefault(DEFAULT_MEMORY_MATCH_CATEGORY_ID)
  );
}

function getContentDifficulty(items: SkillContentItem[]): SkillDifficulty {
  const difficulties = new Set(items.map((item) => item.difficulty).filter(Boolean));

  if (difficulties.size === 1) {
    return (items[0]?.difficulty ?? 'grade_based') as SkillDifficulty;
  }

  return 'grade_based';
}

function getCategoryMastery(category: MemoryMatchCategoryConfig) {
  if (category.categoryId === 'k-uppercase-lowercase') return 'Letter case recall';
  if (category.categoryId === 'k-picture-word') return 'Picture and word recall';
  if (category.domain === 'math') return 'Equation and answer matching';
  return 'Vocabulary and concept matching';
}

function getAccuracyPercent(matches: number, attempts: number) {
  return attempts ? Math.round((matches / attempts) * 100) : 0;
}

function getVisibleGradeLabel(grade: string) {
  return grade === 'Kindergarten' ? 'K' : grade;
}

function getPictureWordFromCard(card: MatchCard) {
  return card.content
    .toLowerCase()
    .replace(/\s+picture$/, '')
    .trim();
}

function getCardAccessibleLabel(card: MatchCard) {
  if (card.altText) return card.altText;
  if (card.displayType === 'image') return `Picture clue for ${getPictureWordFromCard(card)}`;
  return card.content;
}

function PictureCardFace({ card }: { card: MatchCard }) {
  const word = getPictureWordFromCard(card);
  const symbol = PICTURE_CARD_SYMBOLS[word] ?? '🖼️';

  return (
    <span className="relative flex items-center justify-center rounded-xl bg-white/10 px-2 py-1">
      <span aria-hidden="true" className="text-4xl leading-none drop-shadow-sm sm:text-5xl">
        {symbol}
      </span>
    </span>
  );
}

export function MemoryMatchGame() {
  return (
    <SkillsGameRuntimeShell gameKey={GAME_KEY}>
      <MemoryMatchGameContent />
    </SkillsGameRuntimeShell>
  );
}

function MemoryMatchGameContent() {
  const runtime = useSkillsGameRuntime();
  const completionInFlightRef = useRef(false);
  const hintTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const backgroundMusicRef = useRef<HTMLAudioElement | null>(null);
  const [grade, setGrade] = useState<MemoryGrade>('2nd');
  const [status, setStatus] = useState<'ready' | 'running' | 'paused' | 'ended'>(
    'ready',
  );
  const [cards, setCards] = useState<MatchCard[]>([]);
  const [selected, setSelected] = useState<string[]>([]);
  const [attempts, setAttempts] = useState(0);
  const [matches, setMatches] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [xpEarned, setXpEarned] = useState(0);
  const [syncWarning, setSyncWarning] = useState('');
  const [totalXP, setTotalXP] = useState(0);
  const [roundDifficulty, setRoundDifficulty] =
    useState<SkillDifficulty>('grade_based');
  const [roundCategories, setRoundCategories] = useState<string[]>([]);
  const [roundPairTypes, setRoundPairTypes] = useState<string[]>([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState(
    DEFAULT_MEMORY_MATCH_CATEGORY_ID,
  );
  const [requestedCardCount, setRequestedCardCount] = useState(10);
  const [roundDeckMetadata, setRoundDeckMetadata] =
    useState<MemoryMatchDeckMetadata | null>(null);
  const [lastPreview, setLastPreview] = useState<SkillPayloadPreview | null>(
    null,
  );
  const [hintActive, setHintActive] = useState(false);

  const soundOn = runtime.soundEnabled;
  const reducedMotion = runtime.reducedMotion;
  const accuracy = getAccuracyPercent(matches, attempts);
  const selectedCategory = getCategoryOrDefault(selectedCategoryId);
  const categoryOptions = STANDARD_MEMORY_MATCH_CATEGORIES;
  const cardCountOptions = selectedCategory.allowedCardCounts;
  const totalPairs = cards.length ? Math.floor(cards.length / 2) : requestedCardCount / 2;
  const completionPercent = totalPairs
    ? Math.min(100, Math.round((matches / totalPairs) * 100))
    : 0;

  const getBackgroundMusic = useCallback(() => {
    if (typeof window === 'undefined') return null;

    if (!backgroundMusicRef.current) {
      const music = new Audio(pianoChillMusic);
      music.loop = true;
      music.volume = MEMORY_MATCH_MUSIC_VOLUME;
      music.preload = 'auto';
      backgroundMusicRef.current = music;
    }

    return backgroundMusicRef.current;
  }, []);

  const pauseBackgroundMusic = useCallback((reset = false) => {
    const music = backgroundMusicRef.current;
    if (!music) return;

    music.pause();
    if (reset) {
      music.currentTime = 0;
    }
  }, []);

  const startBackgroundMusic = useCallback(() => {
    const music = getBackgroundMusic();
    if (!music) return;

    music.volume = MEMORY_MATCH_MUSIC_VOLUME;
    void music.play().catch(() => {
      pauseBackgroundMusic();
    });
  }, [getBackgroundMusic, pauseBackgroundMusic]);

  const playBackgroundMusic = useCallback(() => {
    if (!soundOn) {
      pauseBackgroundMusic();
      return;
    }

    startBackgroundMusic();
  }, [pauseBackgroundMusic, soundOn, startBackgroundMusic]);

  useEffect(
    () => {
      const stopMusicOnPageExit = () => {
        pauseBackgroundMusic(true);
      };

      window.addEventListener('pagehide', stopMusicOnPageExit);
      window.addEventListener('beforeunload', stopMusicOnPageExit);

      return () => {
        window.removeEventListener('pagehide', stopMusicOnPageExit);
        window.removeEventListener('beforeunload', stopMusicOnPageExit);

        if (hintTimerRef.current) {
          clearTimeout(hintTimerRef.current);
        }
        pauseBackgroundMusic(true);
      };
    },
    [pauseBackgroundMusic],
  );

  useEffect(() => {
    if (!soundOn) {
      pauseBackgroundMusic();
    }
  }, [pauseBackgroundMusic, soundOn]);

  const clearHintTimer = () => {
    if (hintTimerRef.current) {
      clearTimeout(hintTimerRef.current);
      hintTimerRef.current = null;
    }
  };

  const updateGrade = (nextGrade: MemoryGrade) => {
    const nextCategory = getDefaultCategoryForGrade(nextGrade);
    setGrade(nextCategory ? toMemoryGrade(nextCategory.gradeLevels[0]) : nextGrade);
    setSelectedCategoryId(nextCategory?.categoryId ?? selectedCategoryId);
    setRequestedCardCount(nextCategory?.defaultCardCount ?? requestedCardCount);
  };

  const updateCategory = (nextCategoryId: string) => {
    const nextCategory = getCategoryOrDefault(nextCategoryId);
    if (!nextCategory) return;

    setSelectedCategoryId(nextCategory.categoryId);
    setGrade(toMemoryGrade(nextCategory.gradeLevels[0]));
    setRequestedCardCount(nextCategory.defaultCardCount);
  };

  const startRound = () => {
    const category = getCategoryOrDefault(selectedCategoryId);
    if (!category) return;

    const deckPreview = createMemoryMatchDeckPreview({
      categoryId: category.categoryId,
      requestedCardCount,
    });
    const deck: MatchCard[] = deckPreview.cards.map((card) => ({
      id: card.id,
      pairId: card.pairId,
      contentId: card.contentId,
      side: card.side,
      content: card.content,
      displayType: card.displayType,
      altText: card.altText,
      revealed: false,
      matched: false,
    }));
    const deckMetadata: MemoryMatchDeckMetadata = {
      selectedCategoryId: category.categoryId,
      selectedCategoryLabel: category.label,
      requestedCardCount: deckPreview.requestedCardCount,
      resolvedCardCount: deckPreview.resolvedCardCount,
      selectedPairCount: deckPreview.selectedPairCount,
      availablePairCount: deckPreview.availablePairCount,
      pairSelectionMode: deckPreview.pairSelectionMode,
      cardShuffleMode: deckPreview.cardShuffleMode,
      contentIds: deckPreview.selectedItems.map((item) => item.contentId),
    };

    completionInFlightRef.current = false;
    clearHintTimer();
    runtime.beginRound();
    setCards(deck);
    setSelected([]);
    setAttempts(0);
    setMatches(0);
    setStreak(0);
    setBestStreak(0);
    setXpEarned(0);
    setSyncWarning('');
    setRoundDifficulty(getContentDifficulty(deckPreview.selectedItems));
    setRoundCategories([category.skillCategory]);
    setRoundPairTypes([category.matchType]);
    setRoundDeckMetadata(deckMetadata);
    setLastPreview(null);
    setHintActive(false);
    setStatus('running');
    playBackgroundMusic();
  };

  const pauseRound = () => {
    runtime.pauseRound();
    pauseBackgroundMusic();
    setStatus('paused');
  };

  const resumeRound = () => {
    runtime.resumeRound();
    setStatus('running');
    playBackgroundMusic();
  };

  const completeRound = async (
    completionType: MemoryMatchCompletionType,
    snapshot: MemoryMatchCompletionSnapshot = {
      matches,
      attempts,
      bestStreak,
      xpEarned,
      cards,
    },
  ) => {
    if (completionInFlightRef.current || status === 'ended') return;
    completionInFlightRef.current = true;

    const completionAccuracy = getAccuracyPercent(snapshot.matches, snapshot.attempts);
    let roundXP = snapshot.xpEarned + 20;
    if (completionAccuracy > 80) roundXP += 15;

    const previous = await getUserGameProgress('local-user', GAME_KEY);
    if (snapshot.matches > (previous?.best_score ?? 0)) roundXP += 20;

    const updatedXP = (previous?.xp ?? totalXP) + roundXP;
    setXpEarned(roundXP);
    setTotalXP(updatedXP);
    clearHintTimer();
    setHintActive(false);
    pauseBackgroundMusic(true);
    runtime.endRound();

    const mistakeCount = Math.max(0, snapshot.attempts - snapshot.matches);
    const roundResult = runtime.createRoundResult({
      score: snapshot.matches,
      accuracy: completionAccuracy,
      accuracyFormat: 'percent',
      interactionAttempts: snapshot.attempts,
      difficulty: roundDifficulty,
      xpProposed: roundXP,
      baseXP: snapshot.xpEarned,
      bestStreak: snapshot.bestStreak,
      maxCombo: snapshot.bestStreak,
      mistakeCount,
      gradeLevel: grade,
      metadata: runtime.createPreviewMetadata({
        taskType: 'puzzle_interaction',
        ...roundDeckMetadata,
        completionType,
        pairsCompleted: snapshot.matches,
        matchesCompleted: snapshot.matches,
        attempts: snapshot.attempts,
        mistakeCount,
        memoryStreak: snapshot.bestStreak,
        bestStreak: snapshot.bestStreak,
        gradeLevel: grade,
        difficulty: roundDifficulty,
        difficultySource:
          roundDifficulty === 'grade_based' ? 'mixed_or_grade_based' : 'pair_data',
        categories: roundCategories,
        pairTypes: roundPairTypes,
        totalCards: snapshot.cards.length,
      }),
    });
    const preview = runtime.createPayloadPreview(roundResult);
    await runtime.preserveProgress('round_end', () => {
      setLastPreview(logSkillPayloadPreview(preview));
    });

    try {
      await saveUserGameProgress('local-user', GAME_KEY, {
        grade_level: grade.toLowerCase() as any,
        xp: updatedXP,
        level: calculateLevelFromXP(updatedXP),
        best_score: Math.max(previous?.best_score ?? 0, snapshot.matches),
        total_sessions: (previous?.total_sessions ?? 0) + 1,
        total_correct: (previous?.total_correct ?? 0) + snapshot.matches,
        total_attempts: (previous?.total_attempts ?? 0) + snapshot.attempts,
        accuracy: completionAccuracy,
        current_difficulty: grade,
        settings: {
          best_streak: snapshot.bestStreak,
          mastered_categories: [
            ...new Set(snapshot.cards.map((card) => card.content)),
          ],
          mastered_pair_types: ['memory_match'],
          game_specific_stats: {
            memory_accuracy: completionAccuracy,
            combo_chain_length: snapshot.bestStreak,
            average_attempts_per_match: snapshot.matches
              ? snapshot.attempts / snapshot.matches
              : snapshot.attempts,
          },
        },
      });
    } catch {
      setSyncWarning('Progress will sync when available');
    }

    playCompleteSound(soundOn);
    setStatus('ended');
  };

  const flip = (id: string) => {
    if (status !== 'running') return;
    if (hintActive) return;

    const card = cards.find((currentCard) => currentCard.id === id);
    if (!card || card.revealed || card.matched || selected.length === 2) return;

    const nextSelected = [...selected, id];
    setCards((currentCards) =>
      currentCards.map((currentCard) =>
        currentCard.id === id ? { ...currentCard, revealed: true } : currentCard,
      ),
    );
    setSelected(nextSelected);

    if (nextSelected.length === 2) {
      const nextAttempts = attempts + 1;
      setAttempts(nextAttempts);
      const [firstCard, secondCard] = nextSelected
        .map((selectedId) => cards.find((currentCard) => currentCard.id === selectedId))
        .filter(Boolean) as MatchCard[];

      if (firstCard && secondCard && firstCard.pairId === secondCard.pairId) {
        const nextStreak = streak + 1;
        const nextMatches = matches + 1;
        const nextBestStreak = Math.max(bestStreak, nextStreak);
        const nextXpEarned = xpEarned + 8;
        const nextCards = cards.map((currentCard) =>
          currentCard.id === firstCard.id || currentCard.id === secondCard.id
            ? { ...currentCard, revealed: true, matched: true }
            : currentCard,
        );
        setStreak(nextStreak);
        setBestStreak(nextBestStreak);
        setMatches(nextMatches);
        setXpEarned(nextXpEarned);
        setCards(nextCards);
        setSelected([]);
        playCorrectSound(soundOn);
        if (nextMatches >= Math.floor(cards.length / 2)) {
          void completeRound('auto_complete', {
            matches: nextMatches,
            attempts: nextAttempts,
            bestStreak: nextBestStreak,
            xpEarned: nextXpEarned,
            cards: nextCards,
          });
        }
      } else {
        setStreak(0);
        playTryAgainSound(soundOn);
        setTimeout(
          () => {
            setCards((currentCards) =>
              currentCards.map((currentCard) =>
                nextSelected.includes(currentCard.id) && !currentCard.matched
                  ? { ...currentCard, revealed: false }
                  : currentCard,
              ),
            );
            setSelected([]);
          },
          reducedMotion ? 150 : 650,
        );
      }
    }
  };

  const endRound = async () => {
    await completeRound('manual_end');
  };

  const revealHint = () => {
    if (status !== 'running' || hintActive) return;

    clearHintTimer();
    setHintActive(true);
    setSelected([]);
    setCards((currentCards) =>
      currentCards.map((card) =>
        card.matched ? card : { ...card, revealed: true },
      ),
    );

    hintTimerRef.current = setTimeout(
      () => {
        setCards((currentCards) =>
          currentCards.map((card) =>
            card.matched ? card : { ...card, revealed: false },
          ),
        );
        setHintActive(false);
        hintTimerRef.current = null;
      },
      reducedMotion ? 900 : 1400,
    );
  };

  const toggleSound = () => {
    if (soundOn) {
      runtime.setSoundPreference('off');
      pauseBackgroundMusic();
      return;
    }

    runtime.setSoundPreference('on');
    if (status === 'running') {
      startBackgroundMusic();
    }
  };

  const mastery = useMemo(
    () => getCategoryMastery(selectedCategory),
    [selectedCategory],
  );
  const cardGridClass =
    cards.length <= 12
      ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4'
      : 'grid-cols-2 sm:grid-cols-4 lg:grid-cols-5';
  const displayGrade = getVisibleGradeLabel(grade);

  return (
    <main
      className="min-h-screen px-3 py-4 text-slate-950 sm:px-4 sm:py-6"
      style={memoryMatchBackgroundStyle}
    >
      <div className="mx-auto max-w-6xl space-y-4">
        <GameTopBar
          title="Memory Match"
          grade={displayGrade}
          xpEarned={xpEarned}
          accuracyLabel={`Matches: ${matches} - Accuracy: ${accuracy}%`}
          streak={streak}
        />
        {status === 'ready' && (
          <section className="rounded-[1.5rem] border border-white/80 bg-white/85 p-4 shadow-2xl shadow-sky-900/10 ring-1 ring-sky-100/80 backdrop-blur-sm sm:p-5">
            <div className="grid gap-4 lg:grid-cols-[1fr_1.1fr] lg:items-end">
              <div className="space-y-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-700">
                    Ready to play
                  </p>
                  <h1 className="mt-1 text-2xl font-black text-blue-900 sm:text-3xl">
                    Build a Memory Match board
                  </h1>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-700">
                    Pick a skill set, choose a board size, then match each clue with
                    its partner.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 text-xs font-bold text-slate-700">
                  <span className="rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-sky-800">
                    {requestedCardCount / 2} pairs
                  </span>
                  <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-emerald-800">
                    {mastery}
                  </span>
                  <span className="rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-violet-800">
                    Tap, click, or keyboard
                  </span>
                </div>
                <div
                  aria-hidden="true"
                  className="grid max-w-sm grid-cols-2 gap-3 rounded-2xl border border-dashed border-sky-200 bg-sky-50/80 p-3 sm:grid-cols-4"
                >
                  {[0, 1, 2, 3].map((previewCard) => (
                    <span
                      key={previewCard}
                      className="flex aspect-[5/4] items-center justify-center rounded-2xl border-2 border-white bg-sky-300 text-2xl font-black text-white shadow-md shadow-sky-900/10 ring-1 ring-sky-200"
                    >
                      {CARD_BACK_SYMBOL}
                    </span>
                  ))}
                </div>
              </div>
              <div className="grid gap-3 rounded-[1.35rem] border border-sky-100 bg-white/90 p-3 shadow-xl shadow-sky-900/10 sm:grid-cols-2 sm:p-4">
                <div className="sm:col-span-2">
                  <GradeSelector
                    selectedGrade={grade}
                    getGradeLabel={getVisibleGradeLabel}
                    onChange={(nextGrade) => updateGrade(nextGrade as MemoryGrade)}
                  />
                </div>
                <label className="space-y-2 text-sm font-bold text-blue-900">
                  <span>Category</span>
                  <select
                    value={selectedCategory.categoryId}
                    onChange={(event) => updateCategory(event.target.value)}
                    className="min-h-11 w-full rounded-xl border border-sky-200 bg-white px-3 py-2 text-slate-900 outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                  >
                    {categoryOptions.map((category) => (
                      <option key={category.categoryId} value={category.categoryId}>
                        {category.label}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="space-y-2 text-sm font-bold text-blue-900">
                  <span>Board size</span>
                  <select
                    value={requestedCardCount}
                    onChange={(event) =>
                      setRequestedCardCount(Number(event.target.value))
                    }
                    className="min-h-11 w-full rounded-xl border border-sky-200 bg-white px-3 py-2 text-slate-900 outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                  >
                    {cardCountOptions.map((cardCount) => (
                      <option key={cardCount} value={cardCount}>
                        {cardCount} cards
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </div>
          </section>
        )}
        <section className="rounded-[1.35rem] border border-white/80 bg-white/85 p-4 shadow-xl shadow-sky-900/10 ring-1 ring-sky-100/80 backdrop-blur-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-black text-blue-900">
                {selectedCategory.label}
              </p>
              <p className="text-sm text-slate-700">
                Match all pairs to complete the board. End Round is available as
                an early exit.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 text-xs font-bold">
              <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-emerald-800">
                {matches}/{totalPairs} pairs
              </span>
              <span className="rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-sky-800">
                {attempts} attempts
              </span>
              <span className="rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-violet-800">
                {accuracy}% accuracy
              </span>
            </div>
          </div>
          <div className="mt-4 h-3 overflow-hidden rounded-full border border-sky-100 bg-sky-50">
            <div
              className={`h-full rounded-full bg-gradient-to-r from-sky-400 via-emerald-300 to-lime-300 ${
                reducedMotion ? '' : 'transition-all duration-300'
              }`}
              style={{ width: `${completionPercent}%` }}
              aria-hidden="true"
            />
          </div>
        </section>
        <section
          aria-label="Memory Match board"
          className={`mx-auto grid w-full max-w-5xl gap-2 rounded-[1.75rem] border border-white/70 bg-white/55 p-2 shadow-2xl shadow-sky-900/10 ring-1 ring-sky-100/70 backdrop-blur-sm sm:gap-3 sm:p-4 ${cardGridClass}`}
        >
          {cards.map((card) => (
            <button
              key={card.id}
              onClick={() => flip(card.id)}
              disabled={card.matched || status !== 'running' || hintActive}
              aria-label={
                card.matched
                  ? `Matched card: ${getCardAccessibleLabel(card)}`
                  : card.revealed
                    ? `Revealed card: ${getCardAccessibleLabel(card)}`
                    : 'Face-down memory card'
              }
              aria-pressed={card.revealed || card.matched}
              data-memory-match-card-id={card.id}
              data-memory-match-pair-id={card.pairId}
              data-memory-match-card-content={card.content}
              data-memory-match-card-display-type={card.displayType ?? 'text'}
              className={`relative flex aspect-[5/4] min-h-24 items-center justify-center overflow-hidden rounded-[1.2rem] border-2 px-3 py-3 text-center font-black shadow-lg outline-none focus-visible:ring-4 focus-visible:ring-sky-500 focus-visible:ring-offset-2 focus-visible:ring-offset-amber-50 disabled:cursor-default sm:min-h-28 ${
                card.matched
                  ? 'border-lime-300 bg-lime-50 text-emerald-950 shadow-lime-300/30 ring-4 ring-lime-200/70'
                  : card.revealed
                    ? 'border-sky-300 bg-amber-50 text-blue-950 shadow-sky-200/50'
                    : 'border-white bg-sky-300 text-white shadow-sky-900/20 ring-1 ring-sky-400/30'
              } ${
                !card.matched && !reducedMotion
                  ? `${MEMORY_MATCH_CARD_TRANSITION} hover:-translate-y-0.5 hover:border-sky-200 hover:shadow-xl`
                  : ''
              } ${grade === 'Kindergarten' ? 'text-2xl' : 'text-lg sm:text-xl'}`}
            >
              {!card.revealed && !card.matched && (
                <>
                  <span className="absolute inset-2 rounded-[0.95rem] border border-dashed border-white/70" />
                  <span className="absolute left-3 top-2 text-sm text-white/65">
                    {CARD_BACK_SYMBOL}
                  </span>
                  <span className="absolute bottom-2 right-3 text-sm text-white/65">
                    {CARD_BACK_SYMBOL}
                  </span>
                  <span className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.45),transparent_18%),radial-gradient(circle_at_75%_30%,rgba(255,255,255,0.36),transparent_15%),radial-gradient(circle_at_45%_75%,rgba(255,255,255,0.32),transparent_16%)]" />
                </>
              )}
              {card.revealed || card.matched ? (
                <>
                  <span className="absolute inset-2 rounded-[0.95rem] border border-dashed border-sky-200/90" />
                  {card.matched && (
                    <span className="absolute right-2 top-2 flex size-7 items-center justify-center rounded-full bg-lime-500 text-sm font-black text-white shadow-md shadow-lime-300/50">
                      {MATCHED_SYMBOL}
                    </span>
                  )}
                  {card.displayType === 'image' ? (
                    <PictureCardFace card={card} />
                  ) : (
                    <span className="relative block max-w-full rounded-xl bg-white/25 px-2 py-1 shadow-sm [overflow-wrap:anywhere]">
                      {card.content}
                    </span>
                  )}
                </>
              ) : (
                <span className="relative text-3xl drop-shadow-sm">
                  {CARD_BACK_SYMBOL}
                </span>
              )}
            </button>
          ))}
        </section>
        <GameControlRow
          status={status}
          onStart={startRound}
          onPause={pauseRound}
          onResume={resumeRound}
          onEnd={() => void endRound()}
          soundOn={soundOn}
          onToggleSound={toggleSound}
          reducedMotion={reducedMotion}
          onToggleMotion={() => runtime.setReducedMotion(!reducedMotion)}
        >
          <button
            onClick={revealHint}
            disabled={status !== 'running' || hintActive}
            className="min-h-11 rounded-xl bg-slate-700 px-4 py-2 font-semibold text-white disabled:cursor-not-allowed disabled:bg-slate-400"
          >
            {hintActive ? 'Peeking...' : 'Hint Peek'}
          </button>
          <button
            onClick={startRound}
            className="min-h-11 rounded-xl bg-slate-700 px-4 py-2 font-semibold text-white"
          >
            Restart Board
          </button>
        </GameControlRow>
        {status === 'ended' && (
          <RoundSummary
            xpEarned={xpEarned}
            matchesCompleted={matches}
            accuracy={accuracy}
            memoryStreak={bestStreak}
            mastery={mastery}
            level={calculateLevelFromXP(totalXP)}
            syncWarning={syncWarning}
            onPlayAgain={() => setStatus('ready')}
          />
        )}
        {process.env.NODE_ENV !== 'production' && status === 'ended' && lastPreview && (
          <SkillsRuntimeDebugPanel preview={lastPreview} />
        )}
      </div>
    </main>
  );
}
