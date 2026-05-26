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
} from '@/lib/skills/runtime/skillsRuntimeTypes';
import { getPairs } from './pairs';
import { MatchCard, MemoryGrade, MemoryPair } from './types';
import { RoundSummary } from './RoundSummary';

const GAME_KEY = 'memory_match';

function getPairCountForGrade(grade: MemoryGrade) {
  if (grade === 'Kindergarten') return 2;
  if (grade === '1st' || grade === '2nd') return 4;
  return 6;
}

function getRoundDifficulty(pairs: MemoryPair[]): SkillDifficulty {
  const difficulties = new Set(pairs.map((pair) => pair.difficulty));

  if (difficulties.size === 1) {
    return pairs[0]?.difficulty ?? 'grade_based';
  }

  return 'grade_based';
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
  const [lastPreview, setLastPreview] = useState<SkillPayloadPreview | null>(
    null,
  );

  const soundOn = runtime.soundEnabled;
  const reducedMotion = runtime.reducedMotion;
  const accuracy = attempts ? Math.round((matches / attempts) * 100) : 0;

  const startRound = () => {
    const pairCount = getPairCountForGrade(grade);
    const pairs = getPairs(grade, pairCount);
    const deck = pairs
      .flatMap((pair, index) => [
        {
          id: `${index}-a`,
          pairId: `p${index}`,
          content: pair.card_a,
          revealed: false,
          matched: false,
        },
        {
          id: `${index}-b`,
          pairId: `p${index}`,
          content: pair.card_b,
          revealed: false,
          matched: false,
        },
      ])
      .sort(() => Math.random() - 0.5);

    runtime.beginRound();
    setCards(deck);
    setSelected([]);
    setAttempts(0);
    setMatches(0);
    setStreak(0);
    setBestStreak(0);
    setXpEarned(0);
    setSyncWarning('');
    setRoundDifficulty(getRoundDifficulty(pairs));
    setRoundCategories([...new Set(pairs.map((pair) => pair.category))]);
    setRoundPairTypes([...new Set(pairs.map((pair) => pair.pair_type))]);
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
    () =>
      grade === 'Kindergarten'
        ? 'Shape and letter recall'
        : grade === '4th' || grade === '5th'
          ? 'Advanced concept matching'
          : 'Vocabulary and concept matching',
    [grade],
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
            onChange={(nextGrade) => setGrade(nextGrade as MemoryGrade)}
          />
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
