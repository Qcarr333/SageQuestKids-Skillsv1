'use client';

import Image from 'next/image';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { GradeSelector } from '../../shared/GradeSelector';
import { GameTopBar } from '../../shared/GameTopBar';
import { HandPlacementGuide } from '../../keyboard/HandPlacementGuide';
import { VisualKeyboard } from '../../keyboard/VisualKeyboard';
import { KeyboardCoachDock } from '../../keyboard/KeyboardCoachDock';
import { SkillsGameRuntimeShell, useSkillsGameRuntime } from '../../runtime/SkillsGameRuntimeShell';
import { SkillsRuntimeDebugPanel } from '../../runtime/SkillsRuntimeDebugPanel';
import { calculateLevelFromXP, getUserGameProgress, saveUserGameProgress } from '../../../lib/adapters/progressAdapter';
import { playCompleteSound, playCorrectSound, playTryAgainSound } from '../../../lib/adapters/soundAdapter';
import { logSkillPayloadPreview } from '../../../lib/runtime/skillsPayloadPreview';
import type { SkillPayloadPreview } from '../../../lib/runtime/skillsRuntimeTypes';
import { getFarmTask, getInitialFarmTask, TASKS } from './tasks';
import { FarmGrade } from './types';
import { RoundSummary } from './RoundSummary';
import pianoChillMusic from '../../../assets/audio/Piano-chill.mp3';
import wordBuilderFarmBanner from '../../../assets/word-builder-farm/banner.png';
import wordBuilderFarmBackground from '../../../assets/word-builder-farm/background.png';
import bloomImage from '../../../assets/word-builder-farm/bloom.png';
import budImage from '../../../assets/word-builder-farm/bud.png';
import emptyPlotImage from '../../../assets/word-builder-farm/empty.png';
import leafImage from '../../../assets/word-builder-farm/leaf.png';
import seedImage from '../../../assets/word-builder-farm/seed.png';
import sproutImage from '../../../assets/word-builder-farm/sprout.png';

const GAME_KEY = 'word_builder_farm';
const TARGET_TASK_COUNT = 5;
const WORD_BUILDER_MUSIC_VOLUME = 0.18;
const DEFAULT_FEEDBACK = 'Find the next letter and return to home row.';
const CONTROL_BUTTON_STYLE = 'min-h-10 rounded-xl px-3 py-2 text-sm font-semibold text-white outline-none transition focus-visible:ring-4';

const GROWTH_STAGES = [
  { label: 'Seed', image: seedImage },
  { label: 'Sprout', image: sproutImage },
  { label: 'Leaf', image: leafImage },
  { label: 'Bud', image: budImage },
  { label: 'Bloom', image: bloomImage },
];

const farmBackgroundStyle = {
  backgroundImage: `linear-gradient(180deg, rgba(249, 255, 239, 0.25), rgba(203, 245, 221, 0.25)), url(${wordBuilderFarmBackground.src})`,
  backgroundPosition: 'center top',
  backgroundSize: 'cover',
} satisfies CSSProperties;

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
  const [task, setTask] = useState(() => getInitialFarmTask('2nd'));
  const [input, setInput] = useState('');
  const [feedbackMessage, setFeedbackMessage] = useState(DEFAULT_FEEDBACK);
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
  const answerInFlightRef = useRef(false);
  const backgroundMusicRef = useRef<HTMLAudioElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const soundOnRef = useRef(false);
  const statusRef = useRef(status);
  const usedTaskIdsRef = useRef<string[]>([]);

  const userId = 'local-user'; // TODO connect to auth profile id
  const accuracy = attempts ? Math.round((correct / attempts) * 100) : 0;
  const soundOn = runtime.soundEnabled;
  const reducedMotion = runtime.reducedMotion;

  const shouldHideKeyboardGuideForRoundStart = () => (
    typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches
  );

  useEffect(() => {
    soundOnRef.current = soundOn;
  }, [soundOn]);

  useEffect(() => {
    statusRef.current = status;
  }, [status]);

  const focusAnswerInput = useCallback(() => {
    if (typeof window === 'undefined') return;

    window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
  }, []);

  const normalizeAnswer = (value: string) => value.trim().toLowerCase();

  const getBackgroundMusic = useCallback(() => {
    if (typeof window === 'undefined') return null;

    if (!backgroundMusicRef.current) {
      const music = new Audio(pianoChillMusic);
      music.loop = true;
      music.volume = WORD_BUILDER_MUSIC_VOLUME;
      music.preload = 'auto';
      music.addEventListener('ended', () => {
        if (statusRef.current === 'running' && soundOnRef.current) {
          music.currentTime = 0;
          void music.play().catch(() => {});
        }
      });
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

    music.loop = true;
    music.volume = WORD_BUILDER_MUSIC_VOLUME;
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

  useEffect(() => {
    if (status === 'ready') {
      setShowKeyboard(true);
    }
  }, [grade, status]);
  useEffect(() => { (async()=>{ const p = await getUserGameProgress(userId, GAME_KEY); if (p) setTotalXP(p.xp); })(); }, []);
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
  useEffect(() => {
    if (status === 'running') {
      focusAnswerInput();
    }
  }, [focusAnswerInput, status, task.task_id]);

  const handleGradeChange = (nextGrade: FarmGrade) => {
    setGrade(nextGrade);
    if (status === 'ready') {
      setTask(getInitialFarmTask(nextGrade));
      setInput('');
      setFeedbackMessage(DEFAULT_FEEDBACK);
    }
  };

  const startRound = () => { const firstTask = getFarmTask(grade); usedTaskIdsRef.current = [firstTask.task_id]; completingRoundRef.current = false; answerInFlightRef.current = false; runtime.beginRound(); setStatus('running'); setTask(firstTask); setInput(''); setFeedbackMessage(DEFAULT_FEEDBACK); setAttempts(0); setCorrect(0); setStreak(0); setBestStreak(0); setXpEarned(0); setTasksDone(0); setSyncWarning(''); setLastPreview(null); if (shouldHideKeyboardGuideForRoundStart()) setShowKeyboard(false); playBackgroundMusic(); focusAnswerInput(); };
  const pauseRound = () => { runtime.pauseRound(); pauseBackgroundMusic(); setStatus('paused'); };
  const resumeRound = () => { runtime.resumeRound(); setStatus('running'); playBackgroundMusic(); focusAnswerInput(); };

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
    pauseBackgroundMusic(true);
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
        currentTaskId: task.task_id,
        skillCategory: task.skill_category ?? 'unknown',
        taskType: task.task_type,
        wordsCompleted: snapshot.tasksDone,
        targetTaskCount: TARGET_TASK_COUNT,
        uniqueTasksPresented: Math.min(usedTaskIdsRef.current.length, snapshot.tasksDone || usedTaskIdsRef.current.length),
        taskPoolCount: TASKS[grade].length,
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
  }, [attempts, bestStreak, correct, grade, pauseBackgroundMusic, runtime, soundOn, task.difficulty, task.skill_category, task.task_id, task.task_type, tasksDone, totalXP, userId, xpEarned]);

  const checkAnswer = (answerValue = input) => {
    if (status !== 'running' || completingRoundRef.current || answerInFlightRef.current) return;
    const submittedAnswer = answerValue.trim();
    if (!submittedAnswer) {
      setFeedbackMessage('Type the farm word when you are ready.');
      focusAnswerInput();
      return;
    }

    answerInFlightRef.current = true;
    const nextAttempts = attempts + 1;
    setAttempts(nextAttempts);
    if (normalizeAnswer(submittedAnswer) === normalizeAnswer(task.answer)) {
      const gain = task.xp_value;
      const nextStreak = streak + 1;
      const nextBestStreak = Math.max(bestStreak, nextStreak);
      const nextCorrect = correct + 1;
      const nextXpEarned = xpEarned + gain;
      const nextTasksDone = tasksDone + 1;
      setCorrect(nextCorrect); setStreak(nextStreak); setBestStreak(nextBestStreak); setXpEarned(nextXpEarned); setTasksDone(nextTasksDone);
      playCorrectSound(soundOn);
      setInput('');
      setFeedbackMessage(DEFAULT_FEEDBACK);
      if (nextTasksDone >= TARGET_TASK_COUNT) {
        void completeRound('auto_complete', {
          attempts: nextAttempts,
          correct: nextCorrect,
          bestStreak: nextBestStreak,
          xpEarned: nextXpEarned,
          tasksDone: nextTasksDone,
        });
      } else {
        const nextTask = getFarmTask(grade, usedTaskIdsRef.current);
        usedTaskIdsRef.current = [...usedTaskIdsRef.current, nextTask.task_id];
        setTask(nextTask);
        answerInFlightRef.current = false;
      }
    } else {
      setStreak(0);
      setFeedbackMessage('Try again - you are close. Check the clue and keep going.');
      playTryAgainSound(soundOn);
      answerInFlightRef.current = false;
      focusAnswerInput();
    }
  };

  const handleInputChange = (value: string) => {
    setInput(value);
    if (feedbackMessage !== DEFAULT_FEEDBACK) {
      setFeedbackMessage(DEFAULT_FEEDBACK);
    }
    if (status === 'running' && normalizeAnswer(value) === normalizeAnswer(task.answer)) {
      checkAnswer(value);
    }
  };

  const endRound = async () => {
    await completeRound('manual_end');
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

  const targetKey = useMemo(() => task.answer?.[Math.min(input.length, Math.max(0, task.answer.length - 1))] ?? '', [input.length, task.answer]);

  return (
    <main className="min-h-screen bg-emerald-50 px-3 py-3 text-slate-950 sm:px-4 sm:py-4" style={farmBackgroundStyle}>
      <div className="mx-auto space-y-3" style={{ maxWidth: '980px' }}>
        <GameTopBar title="Word Builder Farm" grade={grade} xpEarned={xpEarned} accuracyLabel={`Accuracy: ${accuracy}%`} streak={streak} />
        {status === 'ready' && <GradeSelector selectedGrade={grade} onChange={(g) => handleGradeChange(g as FarmGrade)} />}

        <section className="overflow-hidden rounded-[1.75rem] border border-emerald-900/10 bg-white/95 text-slate-900 shadow-2xl shadow-emerald-950/15 shadow-biggest">
          <div className="bg-green-100 border-b border-emerald-100 bg-gradient-to-r from-emerald-100 via-lime-50 to-amber-50 px-3 py-2.5 sm:px-4">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">


            </div>
            <div className="mt-3 rounded-2xl bg-white/75 p-2 shadow-sm ring-1 ring-emerald-100">
              <div className="flex flex-wrap gap-2" aria-label="Game controls">
                {status !== 'running' && status !== 'paused' ? (
                  <button type="button" onClick={startRound} className={`${CONTROL_BUTTON_STYLE} bg-teal-600 focus-visible:ring-teal-200`}>
                    Start
                  </button>
                ) : null}
                {status === 'running' && (
                  <button type="button" onClick={pauseRound} className={`${CONTROL_BUTTON_STYLE} bg-amber-500 focus-visible:ring-amber-200`}>
                    Pause
                  </button>
                )}
                {status === 'paused' && (
                  <button type="button" onClick={resumeRound} className={`${CONTROL_BUTTON_STYLE} bg-sky-600 focus-visible:ring-sky-200`}>
                    Resume
                  </button>
                )}
                {(status === 'running' || status === 'paused') && (
                  <button type="button" onClick={()=>void endRound()} className={`${CONTROL_BUTTON_STYLE} bg-rose-600 focus-visible:ring-rose-200`}>
                    End Round
                  </button>
                )}
                <button type="button" onClick={toggleSound} className={`${CONTROL_BUTTON_STYLE} bg-slate-700 focus-visible:ring-slate-300`}>
                  <span aria-hidden="true">{soundOn ? '\u{1F50A}' : '\u{1F507}'}</span> {soundOn ? 'Mute' : 'Unmute'}
                </button>
                <button type="button" onClick={()=>runtime.setReducedMotion(!reducedMotion)} className={`${CONTROL_BUTTON_STYLE} bg-slate-700 focus-visible:ring-slate-300`}>
                  <span aria-hidden="true">{reducedMotion ? '\u{2728}' : '\u{25D0}'}</span> {reducedMotion ? 'Enable Motion' : 'Reduce Motion'}
                </button>
                <button type="button" onClick={()=>setShowKeyboard((v)=>!v)} className={`${CONTROL_BUTTON_STYLE} bg-slate-700 focus-visible:ring-slate-300`}>
                  <span aria-hidden="true">{'\u{2328}'}</span> {showKeyboard ? 'Hide Keyboard' : 'Show Keyboard'}
                </button>
                <div className="rounded-2xl bg-white/80 px-3 py-2 text-sm font-bold text-emerald-900 shadow-sm ring-1 ring-emerald-100" aria-live="polite">
                {tasksDone}/{TARGET_TASK_COUNT} words grown
              </div>
              </div>
            </div>
          

              <div className="bg-green-100 relative mt-2 flex min-h-[140px] w-full items-center justify-start overflow-hidden rounded-2xl">
              <Image
                src={wordBuilderFarmBanner}
                alt="Word Clue Banner"
                priority
                fill
                className="z-0 object-cover object-center" 
              />
          <div className="relative z-10 w-full p-4 sm:p-6">
                          <p className="text-med font-bold text-emerald-900 px-3 py-2">Round goals - Type {TARGET_TASK_COUNT} words to grow the field.</p>
              <p className="text-sm font-bold text-emerald-900 px-3 py-1">
                Word Clue:</p>
              <p className="mt-1 break-words text-2xl font-black text-slate-950 px-5">
                {task.prompt} {task.image_clue ? task.image_clue : ''}
              </p>
              <p className="mt-2 text-sm font-medium text-slate-700 px-3">
                Clue: {task.clue ?? 'Build the word carefully.'}
              </p>
              </div>
            
          </div>

          <div className="bg-green-100 grid gap-3 p-3 sm:p-4 lg:grid-cols-[minmax(0,1fr)_220px]">
            <div>
              <p className="mt-2 block text-sm font-bold text-slate-800">{task.instruction}</p>

              <input
                id="word-builder-answer"
                ref={inputRef}
                value={input}
                onChange={(e)=>handleInputChange(e.target.value)}
                onKeyDown={(e)=>{ if (e.key==='Enter') checkAnswer(); }}
                placeholder="Type answer"
                className="mt-2 w-full rounded-2xl border-2 border-emerald-400 bg-white px-4 py-2.5 text-lg font-semibold shadow-sm outline-none focus:border-emerald-600 focus:ring-4 focus:ring-emerald-200 disabled:bg-slate-100 disabled:text-slate-500"
                disabled={status !== 'running'}
                autoComplete="off"
              />

              <div className="mt-2" aria-label="Letter slots">
                <p className="text-sm font-bold text-slate-800">Letter slots</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {task.answer.split('').map((c, i) => {
                    const typedLetter = input[i];
                    const hasTypedLetter = typeof typedLetter === 'string' && typedLetter.length > 0;
                    const isWrongLetter = hasTypedLetter && typedLetter.toLowerCase() !== c.toLowerCase();
                    const slotLabel = hasTypedLetter
                      ? isWrongLetter
                        ? `Letter ${i + 1}, typed ${typedLetter}, expected a different letter`
                        : `Letter ${i + 1}, typed ${typedLetter}`
                      : `Letter ${i + 1}, empty`;

                    return (
                      <span
                        key={`${c}-${i}`}
                        aria-label={slotLabel}
                        title={slotLabel}
                        className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-2xl border px-3 text-center text-lg font-black shadow-sm transition"
                        style={
                          isWrongLetter
                            ? {
                                borderColor: '#e11d48',
                                backgroundColor: '#ffe4e6',
                                color: '#9f1239',
                                boxShadow: '0 0 0 3px rgba(244, 63, 94, 0.25)',
                              }
                            : {
                                borderColor: '#a7f3d0',
                                backgroundColor: '#ecfdf5',
                                color: '#064e3b',
                              }
                        }
                      >
                        {typedLetter ?? '_'}
                      </span>
                    );
                  })}
                </div>
              </div>
              <div >
              <p className="mt-3 rounded-2xl bg-white/75 shadow-sm ring-1 ring-emerald-100 px-3 py-2 text-sm font-medium text-slate-700" aria-live="polite">
                {feedbackMessage}
              </p>
                <div
                  className="mt-2"
                  style={{
                    alignItems: 'stretch',
                    display: 'grid',
                    gap: '0.5rem',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(78px, 1fr))',
                  }}
                  aria-label={`${tasksDone} of ${TARGET_TASK_COUNT} word growth stages complete`}
                >
                  {GROWTH_STAGES.map((stage, index) => {
                    const completed = index < tasksDone;
                    const current = index === tasksDone && status === 'running';
                    const visibleAsset = completed ? stage.image : emptyPlotImage;
                    const visibleLabel = completed ? stage.label : current ? 'Next' : 'Ready';
                    return (
                      <span
                        key={index}
                        className={`relative flex min-h-24 flex-col items-center justify-between overflow-hidden rounded-2xl border bg-gradient-to-b px-2 py-2 text-center text-[0.68rem] font-black leading-tight shadow-sm ${
                          completed
                            ? 'border-emerald-600 from-lime-50 via-emerald-50 to-amber-100 text-emerald-950'
                            : current
                              ? 'border-amber-500 bg-gradient-to-b from-amber-50 to-lime-100 text-amber-950 ring-2 ring-amber-300'
                              : 'border-emerald-200 from-white via-lime-50 to-amber-50 text-emerald-700'
                        }`}
                        style={{
                          minWidth: 0,
                        }}
                      >
                        <span className="relative z-10 block uppercase tracking-wide">Stage {index + 1}</span>
                        <span
                          className={`relative z-10 block w-full ${reducedMotion ? '' : 'transition-transform duration-200'} ${current && !reducedMotion ? 'scale-105' : ''}`}
                          style={{ height: '54px' }}
                        >
                          <Image
                            src={visibleAsset}
                            alt=""
                            fill
                            sizes="120px"
                            style={{ objectFit: 'contain' }}
                          />
                        </span>
                        <span className="relative z-10 block text-xs">{visibleLabel}</span>
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>


          </div>
          </div>
        </section>

        <div className="grid gap-3 xl:grid-cols-[minmax(0,1fr)_280px]">
          <div className="mx-auto w-full max-w-[760px] space-y-3">
            <VisualKeyboard targetKey={targetKey} visible={showKeyboard} />
            <HandPlacementGuide targetKey={targetKey} />
          </div>
          <KeyboardCoachDock targets={task.answer.split('').map((k) => ({ key: k }))} paused={status === 'paused'} />
        </div>

        {status === 'ended' && (
          <div className="rounded-2xl bg-white/95 p-3 shadow-xl shadow-emerald-950/10 backdrop-blur">
            <RoundSummary xpEarned={xpEarned} wordsCompleted={tasksDone} accuracy={accuracy} bestStreak={bestStreak} level={calculateLevelFromXP(totalXP)} syncWarning={syncWarning} onPlayAgain={()=>setStatus('ready')} />
          </div>
        )}
        {process.env.NODE_ENV !== 'production' && status === 'ended' && lastPreview && (
          <SkillsRuntimeDebugPanel preview={lastPreview} />
        )}
      </div>
    </main>
  );
}
