'use client';

import { useMemo, useRef, useState } from 'react';
import { GradeSelector } from '@/components/gaming/GradeSelector';
import { GameControlRow } from '@/components/gaming/shared/GameControlRow';
import { GameTopBar } from '@/components/gaming/shared/GameTopBar';
import { SkillsGameRuntimeShell, useSkillsGameRuntime } from '@/components/skills/runtime/SkillsGameRuntimeShell';
import { SkillsRuntimeDebugPanel } from '@/components/skills/runtime/SkillsRuntimeDebugPanel';
import { calculateLevelFromXP, getUserGameProgress, saveUserGameProgress } from '@/lib/gaming/progress';
import { playCompleteSound, playCorrectSound, playTryAgainSound } from '@/lib/gaming/soundEffects';
import { logSkillPayloadPreview } from '@/lib/skills/runtime/skillsPayloadPreview';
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
      content: card.content,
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
    setStatus('running');
  };

  const pauseRound = () => {
    runtime.pauseRound();
    setStatus('paused');
  };

  const resumeRound = () => {
    runtime.resumeRound();
    setStatus('running');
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

  const mastery = useMemo(
    () => getCategoryMastery(selectedCategory),
    [selectedCategory],
  );
  const cardGridClass =
    cards.length <= 12
      ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4'
      : 'grid-cols-2 sm:grid-cols-4 lg:grid-cols-5';

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-indigo-950 to-sky-900 px-3 py-4 text-white sm:px-4 sm:py-6">
      <div className="mx-auto max-w-6xl space-y-4">
        <GameTopBar
          title="Memory Match"
          grade={grade}
          xpEarned={xpEarned}
          accuracyLabel={`Matches: ${matches} - Accuracy: ${accuracy}%`}
          streak={streak}
        />
        {status === 'ready' && (
          <section className="rounded-2xl border border-sky-300/20 bg-white/10 p-4 shadow-2xl shadow-slate-950/20 sm:p-5">
            <div className="grid gap-4 lg:grid-cols-[1fr_1.1fr] lg:items-end">
              <div className="space-y-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200">
                    Ready to play
                  </p>
                  <h1 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
                    Build a Memory Match board
                  </h1>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-sky-100">
                    Pick a skill set, choose a board size, then match each clue with
                    its partner.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 text-xs font-semibold text-sky-50">
                  <span className="rounded-full border border-cyan-200/30 bg-cyan-200/10 px-3 py-1">
                    {requestedCardCount / 2} pairs
                  </span>
                  <span className="rounded-full border border-emerald-200/30 bg-emerald-200/10 px-3 py-1">
                    {mastery}
                  </span>
                  <span className="rounded-full border border-violet-200/30 bg-violet-200/10 px-3 py-1">
                    Tap, click, or keyboard
                  </span>
                </div>
              </div>
              <div className="grid gap-3 rounded-2xl border border-white/10 bg-slate-950/45 p-3 sm:grid-cols-2 sm:p-4">
                <div className="sm:col-span-2">
                  <GradeSelector
                    selectedGrade={grade}
                    onChange={(nextGrade) => updateGrade(nextGrade as MemoryGrade)}
                  />
                </div>
                <label className="space-y-2 text-sm font-semibold text-sky-100">
                  <span>Category</span>
                  <select
                    value={selectedCategory.categoryId}
                    onChange={(event) => updateCategory(event.target.value)}
                    className="min-h-11 w-full rounded-xl border border-sky-300/30 bg-slate-950 px-3 py-2 text-white outline-none focus-visible:ring-2 focus-visible:ring-cyan-200"
                  >
                    {categoryOptions.map((category) => (
                      <option key={category.categoryId} value={category.categoryId}>
                        {category.label}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="space-y-2 text-sm font-semibold text-sky-100">
                  <span>Board size</span>
                  <select
                    value={requestedCardCount}
                    onChange={(event) =>
                      setRequestedCardCount(Number(event.target.value))
                    }
                    className="min-h-11 w-full rounded-xl border border-sky-300/30 bg-slate-950 px-3 py-2 text-white outline-none focus-visible:ring-2 focus-visible:ring-cyan-200"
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
        <section className="rounded-2xl border border-sky-300/20 bg-white/10 p-4 ring-1 ring-sky-300/10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-white">
                {selectedCategory.label}
              </p>
              <p className="text-sm text-sky-100">
                Match all pairs to complete the board. End Round is available as
                an early exit.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 text-xs font-semibold text-sky-50">
              <span className="rounded-full bg-slate-950/55 px-3 py-1">
                {matches}/{totalPairs} pairs
              </span>
              <span className="rounded-full bg-slate-950/55 px-3 py-1">
                {attempts} attempts
              </span>
              <span className="rounded-full bg-slate-950/55 px-3 py-1">
                {accuracy}% accuracy
              </span>
            </div>
          </div>
          <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-950/55">
            <div
              className={`h-full rounded-full bg-gradient-to-r from-cyan-300 to-emerald-300 ${
                reducedMotion ? '' : 'transition-all duration-300'
              }`}
              style={{ width: `${completionPercent}%` }}
              aria-hidden="true"
            />
          </div>
        </section>
        <section
          aria-label="Memory Match board"
          className={`mx-auto grid w-full max-w-5xl gap-2 sm:gap-3 ${cardGridClass}`}
        >
          {cards.map((card) => (
            <button
              key={card.id}
              onClick={() => flip(card.id)}
              disabled={card.matched || status !== 'running'}
              aria-label={
                card.matched
                  ? `Matched card: ${card.content}`
                  : card.revealed
                    ? `Revealed card: ${card.content}`
                    : 'Face-down memory card'
              }
              aria-pressed={card.revealed || card.matched}
              data-memory-match-card-id={card.id}
              data-memory-match-pair-id={card.pairId}
              data-memory-match-card-content={card.content}
              className={`flex aspect-[5/4] min-h-24 items-center justify-center rounded-2xl border px-3 py-3 text-center font-bold shadow-lg shadow-slate-950/20 outline-none focus-visible:ring-4 focus-visible:ring-cyan-200 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 disabled:cursor-default sm:min-h-28 ${
                card.matched
                  ? 'border-emerald-200 bg-emerald-300/25 text-emerald-50'
                  : card.revealed
                    ? 'border-cyan-200 bg-cyan-100 text-slate-950'
                    : 'border-indigo-300/30 bg-slate-900 text-cyan-100'
              } ${
                !card.matched && !reducedMotion
                  ? 'transition duration-200 hover:-translate-y-0.5 hover:border-cyan-200'
                  : ''
              } ${grade === 'Kindergarten' ? 'text-2xl' : 'text-lg sm:text-xl'}`}
            >
              <span className="block max-w-full [overflow-wrap:anywhere]">
                {card.revealed || card.matched ? card.content : '?'}
              </span>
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
          onToggleSound={() => runtime.setSoundPreference(soundOn ? 'off' : 'on')}
          reducedMotion={reducedMotion}
          onToggleMotion={() => runtime.setReducedMotion(!reducedMotion)}
        >
          <button
            onClick={() =>
              setCards((currentCards) =>
                currentCards.map((card) => ({ ...card, revealed: true })),
              )
            }
            className="min-h-11 rounded-xl bg-slate-700 px-4 py-2 font-semibold text-white"
          >
            Hint Reveal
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
