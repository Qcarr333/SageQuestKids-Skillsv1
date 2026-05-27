'use client';

import { useEffect, useMemo, useState } from 'react';
import { GradeSelector } from '@/components/gaming/GradeSelector';
import { GameControlRow } from '@/components/gaming/shared/GameControlRow';
import { GameTopBar } from '@/components/gaming/shared/GameTopBar';
import { KeyboardCoachDock } from '@/components/gaming/keyboard-coach/KeyboardCoachDock';
import { VisualKeyboard } from '@/components/gaming/typing-meteor/VisualKeyboard';
import {
  SkillsGameRuntimeShell,
  useSkillsGameRuntime,
} from '@/components/skills/runtime/SkillsGameRuntimeShell';
import { SkillsRuntimeDebugPanel } from '@/components/skills/runtime/SkillsRuntimeDebugPanel';
import {
  calculateLevelFromXP,
  getUserGameProgress,
  saveUserGameProgress,
} from '@/lib/gaming/progress';
import {
  playCompleteSound,
  playCorrectSound,
  playTryAgainSound,
} from '@/lib/gaming/soundEffects';
import { logSkillPayloadPreview } from '@/lib/skills/runtime/skillsPayloadPreview';
import type { SkillPayloadPreview } from '@/lib/skills/runtime/skillsRuntimeTypes';
import { getMathTask } from './tasks';
import { RoundSummary } from './RoundSummary';
import { MathGrade } from './types';

const GAME_KEY = 'math_key_quest';

export function MathKeyQuestGame() {
  return (
    <SkillsGameRuntimeShell gameKey={GAME_KEY}>
      <MathKeyQuestGameContent />
    </SkillsGameRuntimeShell>
  );
}

function MathKeyQuestGameContent() {
  const runtime = useSkillsGameRuntime();
  const [grade, setGrade] = useState<MathGrade>('2nd');
  const [status, setStatus] = useState<'ready' | 'running' | 'paused' | 'ended'>(
    'ready',
  );
  const [task, setTask] = useState(() => getMathTask('2nd'));
  const [input, setInput] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [xpEarned, setXpEarned] = useState(0);
  const [problemsDone, setProblemsDone] = useState(0);
  const [wrongStreak, setWrongStreak] = useState(0);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [showKeyboard, setShowKeyboard] = useState(true);
  const [syncWarning, setSyncWarning] = useState('');
  const [totalXP, setTotalXP] = useState(0);
  const [lastPreview, setLastPreview] = useState<SkillPayloadPreview | null>(
    null,
  );
  const userId = 'local-user'; // TODO wire authenticated user profile id

  const accuracy = attempts ? Math.round((correct / attempts) * 100) : 0;
  const soundOn = runtime.soundEnabled;
  const reducedMotion = runtime.reducedMotion;
  const nextTargetKey = useMemo(
    () =>
      task.answer[
        Math.min(input.length, Math.max(0, task.answer.length - 1))
      ] ?? '',
    [input.length, task.answer],
  );

  useEffect(
    () => setShowKeyboard(['Kindergarten', '1st', '2nd', '3rd'].includes(grade)),
    [grade],
  );

  useEffect(() => {
    (async () => {
      const progress = await getUserGameProgress(userId, GAME_KEY);
      if (progress) setTotalXP(progress.xp);
    })();
  }, []);

  const startRound = () => {
    runtime.beginRound();
    setStatus('running');
    setTask(getMathTask(grade));
    setInput('');
    setAttempts(0);
    setCorrect(0);
    setStreak(0);
    setBestStreak(0);
    setXpEarned(0);
    setProblemsDone(0);
    setWrongStreak(0);
    setHintsUsed(0);
    setSyncWarning('');
    setLastPreview(null);
  };

  const pauseRound = () => {
    runtime.pauseRound();
    setStatus('paused');
  };

  const resumeRound = () => {
    runtime.resumeRound();
    setStatus('running');
  };

  const sanitize = (value: string) =>
    value
      .split('')
      .filter((character) => task.allowed_inputs.includes(character))
      .join('');

  const submit = () => {
    if (status !== 'running') return;
    setAttempts((currentAttempts) => currentAttempts + 1);
    if (input.trim() === task.answer) {
      const gain = task.xp_value;
      const nextStreak = streak + 1;
      setCorrect((currentCorrect) => currentCorrect + 1);
      setStreak(nextStreak);
      setBestStreak((currentBest) => Math.max(currentBest, nextStreak));
      setXpEarned((currentXP) => currentXP + gain);
      setProblemsDone((currentProblems) => currentProblems + 1);
      setWrongStreak(0);
      setInput('');
      setTask(getMathTask(grade));
      playCorrectSound(soundOn);
    } else {
      setStreak(0);
      setWrongStreak((currentWrongStreak) => currentWrongStreak + 1);
      playTryAgainSound(soundOn);
      if (wrongStreak >= 1) setHintsUsed((currentHints) => currentHints + 1);
    }
  };

  const endRound = async () => {
    let roundXP = xpEarned + 15;
    if (accuracy > 80) roundXP += 15;
    if (hintsUsed === 0) roundXP += 10;

    const previous = await getUserGameProgress(userId, GAME_KEY);
    if (problemsDone > (previous?.best_score ?? 0)) roundXP += 20;

    const updatedXP = (previous?.xp ?? totalXP) + roundXP;
    const mistakeCount = Math.max(0, attempts - correct);
    setXpEarned(roundXP);
    setTotalXP(updatedXP);

    runtime.endRound();
    const roundResult = runtime.createRoundResult({
      score: problemsDone,
      accuracy,
      accuracyFormat: 'percent',
      interactionAttempts: attempts,
      difficulty: task.difficulty,
      xpProposed: roundXP,
      baseXP: xpEarned,
      bestStreak,
      maxCombo: bestStreak,
      mistakeCount,
      gradeLevel: grade,
      metadata: runtime.createPreviewMetadata({
        taskType: task.task_type,
        problemsCompleted: problemsDone,
        correctAnswers: correct,
        attempts,
        mistakeCount,
        hintsUsed,
        bestStreak,
        gradeLevel: grade,
        difficulty: task.difficulty,
        mathOperation: task.task_type,
        skillCategory: 'math_facts_keyboarding',
        inputMode: 'keyboard',
        allowedKeys: task.allowed_inputs,
      }),
    });
    const preview = runtime.createPayloadPreview(roundResult);
    await runtime.preserveProgress('round_end', () => {
      setLastPreview(logSkillPayloadPreview(preview));
    });

    try {
      await saveUserGameProgress(userId, GAME_KEY, {
        grade_level: grade.toLowerCase() as any,
        xp: updatedXP,
        level: calculateLevelFromXP(updatedXP),
        best_score: Math.max(previous?.best_score ?? 0, problemsDone),
        total_sessions: (previous?.total_sessions ?? 0) + 1,
        total_correct: (previous?.total_correct ?? 0) + correct,
        total_attempts: (previous?.total_attempts ?? 0) + attempts,
        accuracy,
        current_difficulty: task.difficulty,
        settings: {
          best_streak: Math.max(
            bestStreak,
            Number(previous?.settings?.best_streak ?? 0),
          ),
        },
      });
    } catch {
      setSyncWarning('Progress will sync when available');
    }

    playCompleteSound(soundOn);
    setStatus('ended');
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-900 via-indigo-900 to-sky-950 px-4 py-6">
      <div className="mx-auto max-w-6xl space-y-4">
        <GameTopBar
          title="Math Key Quest"
          grade={grade}
          xpEarned={xpEarned}
          accuracyLabel={`Accuracy: ${accuracy}%`}
          streak={streak}
        />

        {status === 'ready' && (
          <GradeSelector
            selectedGrade={grade}
            onChange={(nextGrade) => setGrade(nextGrade as MathGrade)}
          />
        )}

        <section className="rounded-2xl bg-white/95 p-5 text-slate-900">
          <p className="text-sm font-bold text-indigo-700">
            Keyboarding, number row, math facts, symbols, accuracy
          </p>
          <p className="mt-2 text-lg font-semibold">{task.instruction}</p>
          <p className="mt-1 text-2xl font-black">{task.prompt}</p>
          <p className="mt-1 text-sm text-slate-700">
            Use the number row to type your answer.
          </p>
          <p className="mt-2 text-sm">
            Quest progress: {`${Math.min(10, problemsDone + 1)} / 10`}
          </p>
          <input
            value={input}
            onChange={(event) => setInput(sanitize(event.target.value))}
            onKeyDown={(event) => {
              if (event.key === 'Enter') submit();
            }}
            className="mt-3 w-full rounded-xl border-2 border-sky-500 px-4 py-3 text-lg"
            placeholder="Type your answer"
            disabled={status !== 'running'}
          />
          <p className="mt-2 text-sm text-slate-700">
            {wrongStreak === 0
              ? 'Find the next number key near the top row.'
              : wrongStreak === 1
                ? 'Try again - you are close.'
                : `Hint: ${task.hint}`}
          </p>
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
            onClick={() => setShowKeyboard((current) => !current)}
            className="min-h-11 rounded-xl bg-slate-700 px-4 py-2 font-semibold text-white"
          >
            {showKeyboard ? 'Hide Keyboard Guide' : 'Show Keyboard Guide'}
          </button>
        </GameControlRow>

        <VisualKeyboard targetKey={nextTargetKey} visible={showKeyboard} />
        <KeyboardCoachDock
          targets={task.answer.split('').map((key) => ({ key }))}
          paused={status === 'paused'}
        />

        {status === 'ended' && (
          <RoundSummary
            xpEarned={xpEarned}
            problemsCompleted={problemsDone}
            accuracy={accuracy}
            bestStreak={bestStreak}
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
