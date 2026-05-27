'use client';

import { useEffect, useMemo, useState } from 'react';
import { GradeSelector } from '@/components/gaming/GradeSelector';
import { KeyboardCoachDock } from '@/components/gaming/keyboard-coach/KeyboardCoachDock';
import { GameControlRow } from '@/components/gaming/shared/GameControlRow';
import { GameTopBar } from '@/components/gaming/shared/GameTopBar';
import { HandPlacementGuide } from '@/components/gaming/typing-meteor/HandPlacementGuide';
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
import { getWorkshopTask } from './tasks';
import { RoundSummary } from './RoundSummary';
import { WorkshopGrade } from './types';

const GAME_KEY = 'code_keys_workshop';

export function CodeKeysWorkshopGame() {
  return (
    <SkillsGameRuntimeShell gameKey={GAME_KEY}>
      <CodeKeysWorkshopGameContent />
    </SkillsGameRuntimeShell>
  );
}

function CodeKeysWorkshopGameContent() {
  const runtime = useSkillsGameRuntime();
  const [grade, setGrade] = useState<WorkshopGrade>('2nd');
  const [status, setStatus] = useState<'ready' | 'running' | 'paused' | 'ended'>(
    'ready',
  );
  const [task, setTask] = useState(() => getWorkshopTask('2nd'));
  const [input, setInput] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [xpEarned, setXpEarned] = useState(0);
  const [completed, setCompleted] = useState(0);
  const [wrongStreak, setWrongStreak] = useState(0);
  const [showKeyboard, setShowKeyboard] = useState(true);
  const [slowMode, setSlowMode] = useState(false);
  const [syncWarning, setSyncWarning] = useState('');
  const [totalXP, setTotalXP] = useState(0);
  const [lastPreview, setLastPreview] = useState<SkillPayloadPreview | null>(
    null,
  );
  const userId = 'local-user'; // TODO wire existing profile user id

  const accuracy = attempts ? Math.round((correct / attempts) * 100) : 0;
  const soundOn = runtime.soundEnabled;
  const reducedMotion = runtime.reducedMotion;
  const targetKey = useMemo(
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
    setTask(getWorkshopTask(grade));
    setInput('');
    setAttempts(0);
    setCorrect(0);
    setStreak(0);
    setBestStreak(0);
    setXpEarned(0);
    setCompleted(0);
    setWrongStreak(0);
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

  const submit = () => {
    if (status !== 'running') return;
    setAttempts((currentAttempts) => currentAttempts + 1);

    if (input.trim().toLowerCase() === task.answer.toLowerCase()) {
      const gain = task.xp_value;
      const nextStreak = streak + 1;
      setCorrect((currentCorrect) => currentCorrect + 1);
      setStreak(nextStreak);
      setBestStreak((currentBest) => Math.max(currentBest, nextStreak));
      setXpEarned((currentXP) => currentXP + gain);
      setCompleted((currentCompleted) => currentCompleted + 1);
      setWrongStreak(0);
      setInput('');
      setTask(getWorkshopTask(grade));
      playCorrectSound(soundOn);
    } else {
      setStreak(0);
      setWrongStreak((currentWrongStreak) => currentWrongStreak + 1);
      playTryAgainSound(soundOn);
    }
  };

  const endRound = async () => {
    let roundXP = xpEarned + 15;
    if (accuracy > 80) roundXP += 15;

    const previous = await getUserGameProgress(userId, GAME_KEY);
    if (completed > (previous?.best_score ?? 0)) roundXP += 20;

    const updatedXP = (previous?.xp ?? totalXP) + roundXP;
    const mistakeCount = Math.max(0, attempts - correct);
    const symbolsMastered = task.highlighted_keys ?? [];

    setXpEarned(roundXP);
    setTotalXP(updatedXP);

    runtime.endRound();
    const roundResult = runtime.createRoundResult({
      score: completed,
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
        patternsCompleted: completed,
        correctInputs: correct,
        attempts,
        mistakeCount,
        bestStreak,
        gradeLevel: grade,
        difficulty: task.difficulty,
        symbolsMastered,
        codingSkillCategory: task.task_type,
        inputMode: 'keyboard',
        slowMode,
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
        best_score: Math.max(previous?.best_score ?? 0, completed),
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
          mastered_patterns: [task.task_type],
          mastered_symbols: symbolsMastered,
        },
      });
    } catch {
      setSyncWarning('Progress will sync when available');
    }

    playCompleteSound(soundOn);
    setStatus('ended');
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-cyan-950 to-slate-900 px-4 py-6">
      <div className="mx-auto max-w-6xl space-y-4">
        <GameTopBar
          title="Code Keys Workshop"
          grade={grade}
          xpEarned={xpEarned}
          accuracyLabel={`Accuracy: ${accuracy}%`}
          streak={streak}
        />

        {status === 'ready' && (
          <GradeSelector
            selectedGrade={grade}
            onChange={(nextGrade) => setGrade(nextGrade as WorkshopGrade)}
          />
        )}

        <section className="rounded-2xl bg-white/95 p-5 text-slate-900">
          <p className="text-sm font-bold text-cyan-700">
            Keyboarding, symbols, coding readiness, logic, typing confidence
          </p>
          <p className="mt-2 text-lg font-semibold">{task.instruction}</p>
          <p className="mt-1 text-2xl font-black">{task.prompt}</p>
          <p className="mt-2 text-sm text-slate-700">
            {wrongStreak >= 2
              ? task.clue
              : 'Type the repair pattern to activate the machine.'}
          </p>
          <p className="mt-2 text-sm">
            Workshop progress: {`${Math.min(10, completed + 1)} / 10`}
          </p>
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') submit();
            }}
            className="mt-3 w-full rounded-xl border-2 border-cyan-500 px-4 py-3 text-lg"
            placeholder="Type the command or pattern"
            disabled={status !== 'running'}
          />
          <p className="mt-2 text-sm text-slate-700">
            {wrongStreak === 0
              ? 'Find the next key and type smoothly.'
              : wrongStreak === 1
                ? 'Try again - you are close.'
                : 'Hint: the equals sign is near the number row.'}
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
            onClick={() => setSlowMode((current) => !current)}
            className="min-h-11 rounded-xl bg-slate-700 px-4 py-2 font-semibold text-white"
          >
            {slowMode ? 'Normal Typing Mode' : 'Slower Typing Mode'}
          </button>
          <button
            onClick={() => setShowKeyboard((current) => !current)}
            className="min-h-11 rounded-xl bg-slate-700 px-4 py-2 font-semibold text-white"
          >
            {showKeyboard ? 'Hide Keyboard Guide' : 'Show Keyboard Guide'}
          </button>
        </GameControlRow>

        <VisualKeyboard targetKey={targetKey} visible={showKeyboard} />
        <KeyboardCoachDock
          targets={task.answer.split('').map((key) => ({ key }))}
          paused={status === 'paused'}
        />
        <HandPlacementGuide targetKey={targetKey} />

        {status === 'ended' && (
          <RoundSummary
            xpEarned={xpEarned}
            accuracy={accuracy}
            patternsCompleted={completed}
            symbolsMastered={task.highlighted_keys?.length ?? 0}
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
