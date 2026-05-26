'use client';

import { useEffect, useMemo, useState } from 'react';
import { GradeSelector } from '@/components/gaming/GradeSelector';
import { GameControlRow } from '@/components/gaming/shared/GameControlRow';
import { GameTopBar } from '@/components/gaming/shared/GameTopBar';
import { SkillsGameRuntimeShell, useSkillsGameRuntime } from '@/components/skills/runtime/SkillsGameRuntimeShell';
import { SkillsRuntimeDebugPanel } from '@/components/skills/runtime/SkillsRuntimeDebugPanel';
import { calculateLevelFromXP, getUserGameProgress, saveUserGameProgress } from '@/lib/gaming/progress';
import { playCompleteSound, playCorrectSound, playTryAgainSound } from '@/lib/gaming/soundEffects';
import { logSkillPayloadPreview } from '@/lib/skills/runtime/skillsPayloadPreview';
import type { SkillPayloadPreview } from '@/lib/skills/runtime/skillsRuntimeTypes';
import { getGalaxyTask } from './tasks';
import { GalaxyGrade, GalaxyTarget } from './types';
import { RoundSummary } from './RoundSummary';

const GAME_KEY = 'galaxy_click_command';

export function GalaxyClickCommandGame() {
  return (
    <SkillsGameRuntimeShell gameKey={GAME_KEY}>
      <GalaxyClickCommandGameContent />
    </SkillsGameRuntimeShell>
  );
}

function GalaxyClickCommandGameContent() {
  const runtime = useSkillsGameRuntime();
  const [grade, setGrade] = useState<GalaxyGrade>('2nd');
  const [status, setStatus] = useState<'ready' | 'running' | 'paused' | 'ended'>(
    'ready',
  );
  const [task, setTask] = useState(() => getGalaxyTask('2nd'));
  const [targets, setTargets] = useState<GalaxyTarget[]>([]);
  const [attempts, setAttempts] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [xpEarned, setXpEarned] = useState(0);
  const [slowMode, setSlowMode] = useState(false);
  const [largeTargets, setLargeTargets] = useState(false);
  const [syncWarning, setSyncWarning] = useState('');
  const [totalXP, setTotalXP] = useState(0);
  const [lastPreview, setLastPreview] = useState<SkillPayloadPreview | null>(
    null,
  );
  const userId = 'local-user';

  const soundOn = runtime.soundEnabled;
  const reducedMotion = runtime.reducedMotion;

  useEffect(() => {
    (async () => {
      const progress = await getUserGameProgress(userId, GAME_KEY);
      if (progress) setTotalXP(progress.xp);
    })();
  }, []);

  const accuracy = attempts ? Math.round((correct / attempts) * 100) : 0;
  const missionProgress = Math.min(
    100,
    Math.round((correct / Math.max(1, task.correct_targets.length)) * 100),
  );

  const startRound = () => {
    const nextTask = getGalaxyTask(grade);
    runtime.beginRound();
    setStatus('running');
    setTask(nextTask);
    setTargets([...nextTask.correct_targets, ...nextTask.distractor_targets]);
    setAttempts(0);
    setCorrect(0);
    setStreak(0);
    setBestStreak(0);
    setXpEarned(0);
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

  const clickTarget = (target: GalaxyTarget) => {
    if (status !== 'running') return;

    setAttempts((currentAttempts) => currentAttempts + 1);
    setTargets((currentTargets) =>
      currentTargets.filter((currentTarget) => currentTarget.id !== target.id),
    );

    if (target.correct) {
      const nextStreak = streak + 1;
      setCorrect((currentCorrect) => currentCorrect + 1);
      setStreak(nextStreak);
      setBestStreak((currentBest) => Math.max(currentBest, nextStreak));
      setXpEarned((currentXP) => currentXP + 3);
      playCorrectSound(soundOn);
    } else {
      setStreak(0);
      playTryAgainSound(soundOn);
    }
  };

  useEffect(() => {
    if (status === 'running' && targets.filter((target) => target.correct).length === 0) {
      void endRound();
    }
  }, [status, targets]);

  const endRound = async () => {
    let roundXP = xpEarned + 15;
    if (accuracy > 80) roundXP += 15;

    const previous = await getUserGameProgress(userId, GAME_KEY);
    if (correct > (previous?.best_score ?? 0)) roundXP += 20;

    const updatedXP = (previous?.xp ?? totalXP) + roundXP;
    const missedClicks = Math.max(0, attempts - correct);
    const targetSize = largeTargets ? task.target_size + 18 : task.target_size;
    const effectiveTargetSpeed = slowMode ? task.target_speed * 0.5 : task.target_speed;

    setXpEarned(roundXP);
    setTotalXP(updatedXP);
    runtime.endRound();

    const roundResult = runtime.createRoundResult({
      score: correct,
      accuracy,
      accuracyFormat: 'percent',
      interactionAttempts: attempts,
      difficulty: task.difficulty,
      xpProposed: roundXP,
      baseXP: xpEarned,
      bestStreak,
      maxCombo: bestStreak,
      mistakeCount: missedClicks,
      gradeLevel: grade,
      metadata: runtime.createPreviewMetadata({
        taskType: task.task_type,
        targetsCompleted: correct,
        correctClicks: correct,
        missedClicks,
        attempts,
        mistakeCount: missedClicks,
        bestStreak,
        missionProgress,
        gradeLevel: grade,
        difficulty: task.difficulty,
        targetSize,
        baseTargetSize: task.target_size,
        targetSpeed: effectiveTargetSpeed,
        baseTargetSpeed: task.target_speed,
        targetLifetime: task.target_lifetime,
        largerTarget: largeTargets,
        assistMode: largeTargets || slowMode,
        slowMode,
        totalCorrectTargets: task.correct_targets.length,
        totalDistractorTargets: task.distractor_targets.length,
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
        best_score: Math.max(previous?.best_score ?? 0, correct),
        total_sessions: (previous?.total_sessions ?? 0) + 1,
        total_correct: (previous?.total_correct ?? 0) + correct,
        total_attempts: (previous?.total_attempts ?? 0) + attempts,
        accuracy,
        current_difficulty: task.difficulty,
        settings: {
          mastered_task_types: [task.task_type],
          targets_clicked: correct,
          targets_missed: attempts - correct,
        },
      });
    } catch {
      setSyncWarning('Progress will sync when available');
    }

    playCompleteSound(soundOn);
    setStatus('ended');
  };

  const targetSize = useMemo(
    () => (largeTargets ? task.target_size + 18 : task.target_size),
    [largeTargets, task.target_size],
  );

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-indigo-950 to-sky-900 px-4 py-6">
      <div className="mx-auto max-w-6xl space-y-4">
        <GameTopBar
          title="Galaxy Click Command"
          grade={grade}
          xpEarned={xpEarned}
          accuracyLabel={`Accuracy: ${accuracy}%`}
          streak={streak}
        />
        {status === 'ready' && (
          <GradeSelector
            selectedGrade={grade}
            onChange={(nextGrade) => setGrade(nextGrade as GalaxyGrade)}
          />
        )}
        <section className="rounded-2xl bg-white/95 p-4 text-slate-900">
          <p className="text-sm font-semibold text-indigo-700">
            {task.instruction}
          </p>
          <p className="text-sm text-slate-700">
            Mission progress: {missionProgress}%
          </p>
        </section>
        <section className="rounded-2xl bg-slate-900/70 p-3 ring-1 ring-sky-300/30">
          <div className="relative h-[420px] overflow-hidden rounded-xl bg-[radial-gradient(circle_at_20%_20%,rgba(56,189,248,.25),transparent_40%),radial-gradient(circle_at_80%_30%,rgba(168,85,247,.2),transparent_45%),#020617]">
            {targets.map((target, index) => (
              <button
                key={target.id}
                onClick={() => clickTarget(target)}
                className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full px-2 py-1 font-semibold ${
                  target.correct ? 'bg-cyan-300' : 'bg-purple-200'
                }`}
                style={{
                  left: `${15 + (index * 14) % 78}%`,
                  top: `${25 + (index * 19) % 60}%`,
                  minWidth: targetSize,
                  minHeight: targetSize,
                }}
              >
                {target.label}
              </button>
            ))}
          </div>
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
            {slowMode ? 'Normal Speed' : 'Slower Mode'}
          </button>
          <button
            onClick={() => setLargeTargets((current) => !current)}
            className="min-h-11 rounded-xl bg-slate-700 px-4 py-2 font-semibold text-white"
          >
            {largeTargets ? 'Normal Targets' : 'Larger Targets'}
          </button>
        </GameControlRow>
        {status === 'ended' && (
          <RoundSummary
            xpEarned={xpEarned}
            accuracy={accuracy}
            targetsCompleted={correct}
            bestStreak={bestStreak}
            missionProgress={missionProgress}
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
