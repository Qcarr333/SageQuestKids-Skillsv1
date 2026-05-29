'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { GradeSelector } from '@/components/gaming/GradeSelector';
import { GameControlRow } from '@/components/gaming/shared/GameControlRow';
import { GameTopBar } from '@/components/gaming/shared/GameTopBar';
import { HandPlacementGuide } from '@/components/gaming/typing-meteor/HandPlacementGuide';
import { VisualKeyboard } from '@/components/gaming/typing-meteor/VisualKeyboard';
import { KeyboardCoachDock } from '@/components/gaming/keyboard-coach/KeyboardCoachDock';
import { SkillsGameRuntimeShell, useSkillsGameRuntime } from '@/components/skills/runtime/SkillsGameRuntimeShell';
import { SkillsRuntimeDebugPanel } from '@/components/skills/runtime/SkillsRuntimeDebugPanel';
import { calculateLevelFromXP, getUserGameProgress, saveUserGameProgress } from '@/lib/gaming/progress';
import { playCompleteSound, playCorrectSound, playTryAgainSound } from '@/lib/gaming/soundEffects';
import { logSkillPayloadPreview } from '@/lib/skills/runtime/skillsPayloadPreview';
import type { SkillPayloadPreview } from '@/lib/skills/runtime/skillsRuntimeTypes';
import { getFarmTask } from './tasks';
import { FarmGrade } from './types';
import { RoundSummary } from './RoundSummary';

const GAME_KEY = 'word_builder_farm';
const TARGET_TASK_COUNT = 5;

type WordBuilderCompletionType = 'auto_complete' | 'manual_end';

type WordBuilderCompletionSnapshot = {
  attempts: number;
  correct: number;
  bestStreak: number;
  xpEarned: number;
  tasksDone: number;
};

export function WordBuilderFarmGame() {
  return (
    <SkillsGameRuntimeShell gameKey={GAME_KEY}>
      <WordBuilderFarmGameContent />
    </SkillsGameRuntimeShell>
  );
}

function WordBuilderFarmGameContent() {
  const runtime = useSkillsGameRuntime();
  const [grade, setGrade] = useState<FarmGrade>('2nd');
  const [status, setStatus] = useState<'ready'|'running'|'paused'|'ended'>('ready');
  const [task, setTask] = useState(() => getFarmTask('2nd'));
  const [input, setInput] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [xpEarned, setXpEarned] = useState(0);
  const [tasksDone, setTasksDone] = useState(0);
  const [showKeyboard, setShowKeyboard] = useState(true);
  const [syncWarning, setSyncWarning] = useState('');
  const [totalXP, setTotalXP] = useState(0);
  const [lastPreview, setLastPreview] = useState<SkillPayloadPreview | null>(null);
  const completingRoundRef = useRef(false);

  const userId = 'local-user'; // TODO connect to auth profile id
  const accuracy = attempts ? Math.round((correct / attempts) * 100) : 0;
  const soundOn = runtime.soundEnabled;
  const reducedMotion = runtime.reducedMotion;

  useEffect(() => { setShowKeyboard(grade === 'Kindergarten' || grade === '1st' || grade === '2nd'); }, [grade]);
  useEffect(() => { (async()=>{ const p = await getUserGameProgress(userId, GAME_KEY); if (p) setTotalXP(p.xp); })(); }, []);

  const startRound = () => { completingRoundRef.current = false; runtime.beginRound(); setStatus('running'); setTask(getFarmTask(grade)); setInput(''); setAttempts(0); setCorrect(0); setStreak(0); setBestStreak(0); setXpEarned(0); setTasksDone(0); setSyncWarning(''); setLastPreview(null); };
  const pauseRound = () => { runtime.pauseRound(); setStatus('paused'); };
  const resumeRound = () => { runtime.resumeRound(); setStatus('running'); };

  const completeRound = useCallback(async (
    completionType: WordBuilderCompletionType,
    snapshot: WordBuilderCompletionSnapshot = {
      attempts,
      correct,
      bestStreak,
      xpEarned,
      tasksDone,
    },
  ) => {
    if (completingRoundRef.current) return;
    completingRoundRef.current = true;
    const snapshotAccuracy = snapshot.attempts ? Math.round((snapshot.correct / snapshot.attempts) * 100) : 0;
    let roundXP = snapshot.xpEarned + 15;
    if (snapshotAccuracy > 80) roundXP += 15;
    const previous = await getUserGameProgress(userId, GAME_KEY);
    if (snapshot.tasksDone > (previous?.best_score ?? 0)) roundXP += 20;
    const updatedXP = (previous?.xp ?? totalXP) + roundXP;
    setXpEarned(roundXP); setTotalXP(updatedXP);
    runtime.endRound();
    const roundResult = runtime.createRoundResult({
      score: snapshot.tasksDone,
      accuracy: snapshotAccuracy,
      accuracyFormat: 'percent',
      interactionAttempts: snapshot.attempts,
      difficulty: task.difficulty,
      xpProposed: roundXP,
      baseXP: snapshot.xpEarned,
      bestStreak: snapshot.bestStreak,
      maxCombo: snapshot.bestStreak,
      mistakeCount: Math.max(0, snapshot.attempts - snapshot.correct),
      gradeLevel: grade,
      metadata: runtime.createPreviewMetadata({
        completionType,
        taskType: task.task_type,
        wordsCompleted: snapshot.tasksDone,
        targetTaskCount: TARGET_TASK_COUNT,
        correctAnswers: snapshot.correct,
        attempts: snapshot.attempts,
        mistakeCount: Math.max(0, snapshot.attempts - snapshot.correct),
        bestStreak: snapshot.bestStreak,
        gradeLevel: grade,
        difficulty: task.difficulty,
      }),
    });
    const preview = runtime.createPayloadPreview(roundResult);
    await runtime.preserveProgress('round_end', () => {
      setLastPreview(logSkillPayloadPreview(preview));
    });
    try {
      await saveUserGameProgress(userId, GAME_KEY, {
        grade_level: grade.toLowerCase() as any, xp: updatedXP, level: calculateLevelFromXP(updatedXP), best_score: Math.max(previous?.best_score ?? 0, snapshot.tasksDone),
        total_sessions: (previous?.total_sessions ?? 0) + 1, total_correct: (previous?.total_correct ?? 0) + snapshot.correct, total_attempts: (previous?.total_attempts ?? 0) + snapshot.attempts,
        accuracy: snapshotAccuracy, current_difficulty: task.difficulty, settings: { best_streak: Math.max(snapshot.bestStreak, Number(previous?.settings?.best_streak ?? 0)) },
      });
    } catch { setSyncWarning('Progress will sync when available'); }
    playCompleteSound(soundOn);
    setStatus('ended');
  }, [attempts, bestStreak, correct, grade, runtime, soundOn, task.difficulty, task.task_type, tasksDone, totalXP, userId, xpEarned]);

  const checkAnswer = () => {
    if (status !== 'running' || completingRoundRef.current) return;
    const nextAttempts = attempts + 1;
    setAttempts(nextAttempts);
    if (input.trim().toLowerCase() === task.answer.toLowerCase()) {
      const gain = task.xp_value;
      const nextStreak = streak + 1;
      const nextBestStreak = Math.max(bestStreak, nextStreak);
      const nextCorrect = correct + 1;
      const nextXpEarned = xpEarned + gain;
      const nextTasksDone = tasksDone + 1;
      setCorrect(nextCorrect); setStreak(nextStreak); setBestStreak(nextBestStreak); setXpEarned(nextXpEarned); setTasksDone(nextTasksDone);
      playCorrectSound(soundOn);
      setInput('');
      if (nextTasksDone >= TARGET_TASK_COUNT) {
        void completeRound('auto_complete', {
          attempts: nextAttempts,
          correct: nextCorrect,
          bestStreak: nextBestStreak,
          xpEarned: nextXpEarned,
          tasksDone: nextTasksDone,
        });
      } else {
        setTask(getFarmTask(grade));
      }
    } else {
      setStreak(0);
      playTryAgainSound(soundOn);
    }
  };

  const endRound = async () => {
    await completeRound('manual_end');
  };

  const targetKey = useMemo(() => task.answer?.[Math.min(input.length, Math.max(0, task.answer.length - 1))] ?? '', [input.length, task.answer]);

  return (
    <main className="min-h-screen bg-gradient-to-b from-sky-200 via-green-100 to-lime-100 px-4 py-6">
      <div className="mx-auto max-w-6xl space-y-4">
        <GameTopBar title="Word Builder Farm" grade={grade} xpEarned={xpEarned} accuracyLabel={`Accuracy: ${accuracy}%`} streak={streak} />
        {status === 'ready' && <GradeSelector selectedGrade={grade} onChange={(g) => setGrade(g as FarmGrade)} />}

        <section className="rounded-2xl bg-white/95 p-5 text-slate-900 shadow">
          <p className="text-sm font-bold text-green-700">Typing, spelling, phonics, sight words, vocabulary</p>
          <p className="mt-2 text-lg font-semibold">{task.instruction}</p>
          <p className="mt-1 text-base">Prompt: <span className="font-bold">{task.prompt}</span> {task.image_clue ? task.image_clue : ''}</p>
          <p className="mt-1 text-sm text-slate-700">Clue: {task.clue ?? 'Build the word carefully.'}</p>
          <p className="mt-3 text-sm">Farm progress: {tasksDone}/{TARGET_TASK_COUNT} words grown</p>
          <input value={input} onChange={(e)=>setInput(e.target.value)} onKeyDown={(e)=>{ if (e.key==='Enter') checkAnswer(); }} placeholder="Type answer" className="mt-3 w-full rounded-xl border-2 border-green-400 px-4 py-3 text-lg" disabled={status !== 'running'} />
          <div className="mt-2 text-sm">Letter slots: {task.answer.split('').map((c, i) => <span key={`${c}-${i}`} className="mx-1 inline-block min-w-8 rounded bg-green-100 px-2 py-1 text-center">{input[i] ?? '_'}</span>)}</div>
          <p className="mt-2 text-sm text-slate-700">{attempts > 0 && input && input.toLowerCase() !== task.answer.toLowerCase() ? "Try again - you are getting closer." : 'Find the next letter and return to home row.'}</p>
        </section>

        <GameControlRow status={status} onStart={startRound} onPause={pauseRound} onResume={resumeRound} onEnd={()=>void endRound()} soundOn={soundOn} onToggleSound={()=>runtime.setSoundPreference(soundOn ? 'off' : 'on')} reducedMotion={reducedMotion} onToggleMotion={()=>runtime.setReducedMotion(!reducedMotion)}>
          <button onClick={()=>setShowKeyboard((v)=>!v)} className="min-h-11 rounded-xl bg-slate-700 px-4 py-2 font-semibold text-white">{showKeyboard ? 'Hide Keyboard Guide' : 'Show Keyboard Guide'}</button>
        </GameControlRow>

        <VisualKeyboard targetKey={targetKey} visible={showKeyboard} />
        <HandPlacementGuide targetKey={targetKey} />
        <KeyboardCoachDock targets={task.answer.split('').map((k) => ({ key: k }))} paused={status === 'paused'} />

        {status === 'ended' && <RoundSummary xpEarned={xpEarned} wordsCompleted={tasksDone} accuracy={accuracy} bestStreak={bestStreak} level={calculateLevelFromXP(totalXP)} syncWarning={syncWarning} onPlayAgain={()=>setStatus('ready')} />}
        {process.env.NODE_ENV !== 'production' && status === 'ended' && lastPreview && (
          <SkillsRuntimeDebugPanel preview={lastPreview} />
        )}
      </div>
    </main>
  );
}
