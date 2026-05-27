'use client';

import { useMemo, useState } from 'react';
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

export function MemoryMatchGame() {
  return (
    <SkillsGameRuntimeShell gameKey={GAME_KEY}>
      <MemoryMatchGameContent />
    </SkillsGameRuntimeShell>
  );
}

function MemoryMatchGameContent() {
  const runtime = useSkillsGameRuntime();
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
  const accuracy = attempts ? Math.round((matches / attempts) * 100) : 0;
  const selectedCategory = getCategoryOrDefault(selectedCategoryId);
  const categoryOptions = STANDARD_MEMORY_MATCH_CATEGORIES;
  const cardCountOptions = selectedCategory.allowedCardCounts;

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
      setAttempts((currentAttempts) => currentAttempts + 1);
      const [firstCard, secondCard] = nextSelected
        .map((selectedId) => cards.find((currentCard) => currentCard.id === selectedId))
        .filter(Boolean) as MatchCard[];

      if (firstCard && secondCard && firstCard.pairId === secondCard.pairId) {
        const nextStreak = streak + 1;
        setStreak(nextStreak);
        setBestStreak((currentBest) => Math.max(currentBest, nextStreak));
        setMatches((currentMatches) => currentMatches + 1);
        setXpEarned((currentXP) => currentXP + 8);
        setCards((currentCards) =>
          currentCards.map((currentCard) =>
            currentCard.id === firstCard.id || currentCard.id === secondCard.id
              ? { ...currentCard, matched: true }
              : currentCard,
          ),
        );
        setSelected([]);
        playCorrectSound(soundOn);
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
    let roundXP = xpEarned + 20;
    if (accuracy > 80) roundXP += 15;

    const previous = await getUserGameProgress('local-user', GAME_KEY);
    if (matches > (previous?.best_score ?? 0)) roundXP += 20;

    const updatedXP = (previous?.xp ?? totalXP) + roundXP;
    setXpEarned(roundXP);
    setTotalXP(updatedXP);
    runtime.endRound();

    const mistakeCount = Math.max(0, attempts - matches);
    const roundResult = runtime.createRoundResult({
      score: matches,
      accuracy,
      accuracyFormat: 'percent',
      interactionAttempts: attempts,
      difficulty: roundDifficulty,
      xpProposed: roundXP,
      baseXP: xpEarned,
      bestStreak,
      maxCombo: bestStreak,
      mistakeCount,
      gradeLevel: grade,
      metadata: runtime.createPreviewMetadata({
        taskType: 'puzzle_interaction',
        ...roundDeckMetadata,
        pairsCompleted: matches,
        matchesCompleted: matches,
        attempts,
        mistakeCount,
        memoryStreak: bestStreak,
        bestStreak,
        gradeLevel: grade,
        difficulty: roundDifficulty,
        difficultySource:
          roundDifficulty === 'grade_based' ? 'mixed_or_grade_based' : 'pair_data',
        categories: roundCategories,
        pairTypes: roundPairTypes,
        totalCards: cards.length,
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
        best_score: Math.max(previous?.best_score ?? 0, matches),
        total_sessions: (previous?.total_sessions ?? 0) + 1,
        total_correct: (previous?.total_correct ?? 0) + matches,
        total_attempts: (previous?.total_attempts ?? 0) + attempts,
        accuracy,
        current_difficulty: grade,
        settings: {
          best_streak: bestStreak,
          mastered_categories: [...new Set(cards.map((card) => card.content))],
          mastered_pair_types: ['memory_match'],
          game_specific_stats: {
            memory_accuracy: accuracy,
            combo_chain_length: bestStreak,
            average_attempts_per_match: matches ? attempts / matches : attempts,
          },
        },
      });
    } catch {
      setSyncWarning('Progress will sync when available');
    }

    playCompleteSound(soundOn);
    setStatus('ended');
  };

  const mastery = useMemo(
    () => getCategoryMastery(selectedCategory),
    [selectedCategory],
  );

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-indigo-950 to-sky-900 px-4 py-6 text-white">
      <div className="mx-auto max-w-6xl space-y-4">
        <GameTopBar
          title="Memory Match"
          grade={grade}
          xpEarned={xpEarned}
          accuracyLabel={`Matches: ${matches} • Accuracy: ${accuracy}%`}
          streak={streak}
        />
        {status === 'ready' && (
          <GradeSelector
            selectedGrade={grade}
            onChange={(nextGrade) => updateGrade(nextGrade as MemoryGrade)}
          />
        )}
        {status === 'ready' && (
          <section className="grid gap-3 rounded-2xl bg-white/10 p-4 ring-1 ring-sky-300/20 sm:grid-cols-2">
            <label className="space-y-2 text-sm font-semibold text-sky-100">
              <span>Category</span>
              <select
                value={selectedCategory.categoryId}
                onChange={(event) => updateCategory(event.target.value)}
                className="min-h-11 w-full rounded-xl border border-sky-300/30 bg-slate-950 px-3 py-2 text-white"
              >
                {categoryOptions.map((category) => (
                  <option key={category.categoryId} value={category.categoryId}>
                    {category.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="space-y-2 text-sm font-semibold text-sky-100">
              <span>Cards</span>
              <select
                value={requestedCardCount}
                onChange={(event) => setRequestedCardCount(Number(event.target.value))}
                className="min-h-11 w-full rounded-xl border border-sky-300/30 bg-slate-950 px-3 py-2 text-white"
              >
                {cardCountOptions.map((cardCount) => (
                  <option key={cardCount} value={cardCount}>
                    {cardCount} cards
                  </option>
                ))}
              </select>
            </label>
          </section>
        )}
        <section className="rounded-2xl bg-white/10 p-4 ring-1 ring-sky-300/20">
          <p className="text-sm text-sky-100">
            Match the educational pairs. Build a calm recall streak.
          </p>
        </section>
        <section
          className={`grid gap-3 ${
            cards.length <= 6 ? 'grid-cols-3' : 'grid-cols-4 sm:grid-cols-4'
          }`}
        >
          {cards.map((card) => (
            <button
              key={card.id}
              onClick={() => flip(card.id)}
              className={`min-h-20 rounded-xl border px-2 py-3 text-center font-semibold ${
                card.matched
                  ? 'border-emerald-300 bg-emerald-300/30'
                  : card.revealed
                    ? 'border-cyan-300 bg-cyan-300/20'
                    : 'border-slate-600 bg-slate-800'
              } ${grade === 'Kindergarten' ? 'text-xl' : 'text-sm sm:text-base'}`}
            >
              {card.revealed || card.matched ? card.content : '?'}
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
