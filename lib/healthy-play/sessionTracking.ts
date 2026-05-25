/**
 * /lib/healthy-play/sessionTracking.ts
 *
 * Shared Healthy Play session tracking helpers.
 *
 * Initial scope:
 * - /skills games only
 * - active-time tracking
 * - idle-time exclusion
 * - reminder timing helpers
 * - break state helpers
 * - XP efficiency helpers
 * - local persistence helpers
 *
 * This file is framework-safe and contains no React code.
 *
 * Asset root:
 * /assets/skills/shared/healthy-play/
 */

export type HealthyPlayModuleKey = 'skills';

export type HealthyPlayActivityType =
  | 'typing'
  | 'mouse_movement'
  | 'clicking'
  | 'tracking'
  | 'drag_drop'
  | 'puzzle_interaction'
  | 'game_navigation'
  | 'prompt_answer'
  | 'pause'
  | 'resume';

export type HealthyPlaySessionStatus =
  | 'idle'
  | 'active'
  | 'paused'
  | 'in_break'
  | 'summary'
  | 'exited';

export type HealthyPlayReminderStatus =
  | 'idle'
  | 'queued'
  | 'visible'
  | 'dismissed'
  | 'snoozed'
  | 'accepted_break';

export type HealthyPlayReminderType =
  | 'stretch'
  | 'hydration'
  | 'eye_rest'
  | 'breathing'
  | 'hands'
  | 'posture'
  | 'calm_focus'
  | 'xp_efficiency'
  | 'cooldown';

export type HealthyPlayReminderLevel =
  | 'soft'
  | 'break_suggestion'
  | 'cooldown';

export type HealthyPlayBreakStatus =
  | 'none'
  | 'suggested'
  | 'started'
  | 'in_progress'
  | 'complete'
  | 'resumed';

export type HealthyPlayCalmModeStatus = 'off' | 'suggested' | 'active';

export type HealthyPlayXPEfficiencyStatus =
  | 'normal'
  | 'gentle_slowdown'
  | 'long_session_slowdown'
  | 'extended_session'
  | 'restored_after_break';

export type HealthyPlayActivityEvent = {
  module: HealthyPlayModuleKey;
  gameKey?: string;
  activityType: HealthyPlayActivityType;
  occurredAt: string;
};

export type HealthyPlaySessionTrackingDefaults = {
  idleTimeoutSeconds: number;
  softReminderMinutes: number;
  breakSuggestionMinutes: number;
  cooldownSuggestionMinutesMin: number;
  cooldownSuggestionMinutesMax: number;
  snoozeMinutesByGradeBand: {
    K_1: number;
    GRADE_2_3: number;
    GRADE_4_5: number;
  };
  xpEfficiency: {
    healthyRhythm: {
      maxActiveMinutes: number;
      multiplier: number;
    };
    gentleSlowdown: {
      maxActiveMinutes: number;
      multiplier: number;
    };
    longSessionSlowdown: {
      maxActiveMinutes: number;
      multiplier: number;
    };
    extendedSession: {
      multiplierMin: number;
      multiplierMax: number;
    };
  };
};

export type HealthyPlaySessionSnapshot = {
  sessionId: string;
  currentModule: HealthyPlayModuleKey;
  currentGameKey?: string;

  activeTimeSeconds: number;
  idleTimeSeconds: number;
  dailyActiveSeconds: number;
  currentGameActiveSeconds: number;

  lastActiveAt?: string;
  lastActivityType?: HealthyPlayActivityType;

  sessionStatus: HealthyPlaySessionStatus;

  reminderStatus: HealthyPlayReminderStatus;
  reminderType?: HealthyPlayReminderType;
  reminderLevel?: HealthyPlayReminderLevel;
  reminderSnoozedUntil?: string;
  repeatedReminderCount: number;

  breakStatus: HealthyPlayBreakStatus;
  breakCount: number;
  lastBreakAt?: string;

  calmModeStatus: HealthyPlayCalmModeStatus;

  xpEfficiencyStatus: HealthyPlayXPEfficiencyStatus;
  xpEfficiencyMultiplier: number;

  createdAt: string;
  updatedAt: string;
};

export type HealthyPlayTickInput = {
  snapshot: HealthyPlaySessionSnapshot;
  now?: Date;
  lastActivityAt?: Date;
  defaults?: HealthyPlaySessionTrackingDefaults;
};

export type HealthyPlayTickResult = {
  snapshot: HealthyPlaySessionSnapshot;
  didBecomeIdle: boolean;
  didBecomeActive: boolean;
  didQueueReminder: boolean;
  didChangeXPEfficiency: boolean;
};

export type HealthyPlayReminderEvaluation = {
  shouldQueueReminder: boolean;
  reminderType?: HealthyPlayReminderType;
  reminderLevel?: HealthyPlayReminderLevel;
  reason:
    | 'none'
    | 'soft_reminder'
    | 'break_suggestion'
    | 'xp_efficiency'
    | 'cooldown'
    | 'snoozed'
    | 'already_visible'
    | 'in_break';
};

export type HealthyPlayXPEfficiencyEvaluation = {
  xpEfficiencyStatus: HealthyPlayXPEfficiencyStatus;
  xpEfficiencyMultiplier: number;
  finalXPAward: number;
  shouldSuggestBreak: boolean;
  shouldSuggestCooldown: boolean;
};

export const HEALTHY_PLAY_SESSION_TRACKING_DEFAULTS: HealthyPlaySessionTrackingDefaults = {
  idleTimeoutSeconds: 90,
  softReminderMinutes: 20,
  breakSuggestionMinutes: 30,
  cooldownSuggestionMinutesMin: 45,
  cooldownSuggestionMinutesMax: 60,
  snoozeMinutesByGradeBand: {
    K_1: 5,
    GRADE_2_3: 7,
    GRADE_4_5: 10,
  },
  xpEfficiency: {
    healthyRhythm: {
      maxActiveMinutes: 20,
      multiplier: 1,
    },
    gentleSlowdown: {
      maxActiveMinutes: 40,
      multiplier: 0.85,
    },
    longSessionSlowdown: {
      maxActiveMinutes: 60,
      multiplier: 0.7,
    },
    extendedSession: {
      multiplierMin: 0.5,
      multiplierMax: 0.6,
    },
  },
};

export const HEALTHY_PLAY_STORAGE_KEYS = {
  skillsSession: 'sage-quest-kids:healthy-play:skills-session',
  skillsSettings: 'sage-quest-kids:healthy-play:skills-settings',
} as const;

export function createHealthyPlaySessionId(prefix = 'healthy-play') {
  const randomPart =
    typeof crypto !== 'undefined' && 'randomUUID' in crypto
      ? crypto.randomUUID()
      : Math.random().toString(36).slice(2);

  return `${prefix}-${randomPart}`;
}

export function nowIso(now = new Date()) {
  return now.toISOString();
}

export function minutesToSeconds(minutes: number) {
  return Math.max(0, Math.round(minutes * 60));
}

export function secondsToMinutes(seconds: number) {
  return Math.max(0, seconds / 60);
}

export function clampNumber(value: number, min: number, max: number) {
  if (!Number.isFinite(value)) return min;
  return Math.max(min, Math.min(max, value));
}

export function buildInitialHealthyPlaySessionSnapshot(options?: {
  sessionId?: string;
  currentGameKey?: string;
  now?: Date;
}): HealthyPlaySessionSnapshot {
  const timestamp = nowIso(options?.now);

  return {
    sessionId: options?.sessionId ?? createHealthyPlaySessionId(),
    currentModule: 'skills',
    currentGameKey: options?.currentGameKey,

    activeTimeSeconds: 0,
    idleTimeSeconds: 0,
    dailyActiveSeconds: 0,
    currentGameActiveSeconds: 0,

    lastActiveAt: timestamp,
    lastActivityType: 'resume',

    sessionStatus: 'idle',

    reminderStatus: 'idle',
    repeatedReminderCount: 0,

    breakStatus: 'none',
    breakCount: 0,

    calmModeStatus: 'off',

    xpEfficiencyStatus: 'normal',
    xpEfficiencyMultiplier: 1,

    createdAt: timestamp,
    updatedAt: timestamp,
  };
}

export function isPauseActivity(activityType: HealthyPlayActivityType) {
  return activityType === 'pause';
}

export function isResumeActivity(activityType: HealthyPlayActivityType) {
  return activityType === 'resume';
}

export function isGameplayActivity(activityType: HealthyPlayActivityType) {
  return !isPauseActivity(activityType) && !isResumeActivity(activityType);
}

export function applyActivityToSessionSnapshot(
  snapshot: HealthyPlaySessionSnapshot,
  activity: HealthyPlayActivityEvent,
): HealthyPlaySessionSnapshot {
  const occurredAt = activity.occurredAt || nowIso();

  if (activity.module !== 'skills') {
    return {
      ...snapshot,
      updatedAt: occurredAt,
    };
  }

  if (isPauseActivity(activity.activityType)) {
    return {
      ...snapshot,
      currentGameKey: activity.gameKey ?? snapshot.currentGameKey,
      lastActivityType: activity.activityType,
      sessionStatus: 'paused',
      updatedAt: occurredAt,
    };
  }

  if (isResumeActivity(activity.activityType)) {
    return {
      ...snapshot,
      currentGameKey: activity.gameKey ?? snapshot.currentGameKey,
      lastActiveAt: occurredAt,
      lastActivityType: activity.activityType,
      sessionStatus:
        snapshot.breakStatus === 'started' || snapshot.breakStatus === 'in_progress'
          ? 'in_break'
          : 'active',
      updatedAt: occurredAt,
    };
  }

  return {
    ...snapshot,
    currentGameKey: activity.gameKey ?? snapshot.currentGameKey,
    lastActiveAt: occurredAt,
    lastActivityType: activity.activityType,
    sessionStatus: 'active',
    updatedAt: occurredAt,
  };
}

export function isSessionIdle(options: {
  now: Date;
  lastActivityAt?: Date;
  idleTimeoutSeconds?: number;
}) {
  const idleTimeoutSeconds =
    options.idleTimeoutSeconds ??
    HEALTHY_PLAY_SESSION_TRACKING_DEFAULTS.idleTimeoutSeconds;

  if (!options.lastActivityAt) return false;

  const elapsedSeconds =
    (options.now.getTime() - options.lastActivityAt.getTime()) / 1000;

  return elapsedSeconds >= idleTimeoutSeconds;
}

export function evaluateXPEfficiency(options: {
  activeTimeSeconds: number;
  baseXP?: number;
  breakStatus?: HealthyPlayBreakStatus;
  defaults?: HealthyPlaySessionTrackingDefaults;
}): HealthyPlayXPEfficiencyEvaluation {
  const defaults = options.defaults ?? HEALTHY_PLAY_SESSION_TRACKING_DEFAULTS;
  const baseXP = Math.max(0, Math.round(options.baseXP ?? 0));
  const activeMinutes = secondsToMinutes(options.activeTimeSeconds);

  let xpEfficiencyStatus: HealthyPlayXPEfficiencyStatus = 'normal';
  let xpEfficiencyMultiplier = defaults.xpEfficiency.healthyRhythm.multiplier;

  if (options.breakStatus === 'complete' || options.breakStatus === 'resumed') {
    xpEfficiencyStatus = 'restored_after_break';
    xpEfficiencyMultiplier = 1;
  } else if (activeMinutes >= defaults.xpEfficiency.longSessionSlowdown.maxActiveMinutes) {
    xpEfficiencyStatus = 'extended_session';
    xpEfficiencyMultiplier = defaults.xpEfficiency.extendedSession.multiplierMin;
  } else if (
    activeMinutes >= defaults.xpEfficiency.gentleSlowdown.maxActiveMinutes
  ) {
    xpEfficiencyStatus = 'long_session_slowdown';
    xpEfficiencyMultiplier = defaults.xpEfficiency.longSessionSlowdown.multiplier;
  } else if (
    activeMinutes >= defaults.xpEfficiency.healthyRhythm.maxActiveMinutes
  ) {
    xpEfficiencyStatus = 'gentle_slowdown';
    xpEfficiencyMultiplier = defaults.xpEfficiency.gentleSlowdown.multiplier;
  }

  return {
    xpEfficiencyStatus,
    xpEfficiencyMultiplier,
    finalXPAward: Math.max(0, Math.round(baseXP * xpEfficiencyMultiplier)),
    shouldSuggestBreak:
      xpEfficiencyStatus === 'gentle_slowdown' ||
      xpEfficiencyStatus === 'long_session_slowdown' ||
      xpEfficiencyStatus === 'extended_session',
    shouldSuggestCooldown:
      activeMinutes >= defaults.cooldownSuggestionMinutesMin ||
      xpEfficiencyStatus === 'extended_session',
  };
}

export function chooseReminderType(options: {
  activeTimeSeconds: number;
  repeatedReminderCount?: number;
  defaults?: HealthyPlaySessionTrackingDefaults;
}): HealthyPlayReminderType {
  const defaults = options.defaults ?? HEALTHY_PLAY_SESSION_TRACKING_DEFAULTS;
  const activeMinutes = secondsToMinutes(options.activeTimeSeconds);

  if (activeMinutes >= defaults.cooldownSuggestionMinutesMin) {
    return 'cooldown';
  }

  if (activeMinutes >= defaults.xpEfficiency.healthyRhythm.maxActiveMinutes) {
    return 'xp_efficiency';
  }

  const rotation: HealthyPlayReminderType[] = [
    'stretch',
    'hydration',
    'eye_rest',
    'breathing',
    'hands',
    'posture',
  ];

  const index = (options.repeatedReminderCount ?? 0) % rotation.length;
  return rotation[index];
}

export function evaluateReminder(options: {
  snapshot: HealthyPlaySessionSnapshot;
  now?: Date;
  defaults?: HealthyPlaySessionTrackingDefaults;
}): HealthyPlayReminderEvaluation {
  const snapshot = options.snapshot;
  const defaults = options.defaults ?? HEALTHY_PLAY_SESSION_TRACKING_DEFAULTS;
  const now = options.now ?? new Date();

  if (
    snapshot.sessionStatus === 'in_break' ||
    snapshot.breakStatus === 'started' ||
    snapshot.breakStatus === 'in_progress'
  ) {
    return {
      shouldQueueReminder: false,
      reason: 'in_break',
    };
  }

  if (snapshot.reminderStatus === 'visible' || snapshot.reminderStatus === 'queued') {
    return {
      shouldQueueReminder: false,
      reason: 'already_visible',
    };
  }

  if (snapshot.reminderSnoozedUntil) {
    const snoozedUntil = new Date(snapshot.reminderSnoozedUntil);
    if (snoozedUntil.getTime() > now.getTime()) {
      return {
        shouldQueueReminder: false,
        reason: 'snoozed',
      };
    }
  }

  const activeMinutes = secondsToMinutes(snapshot.activeTimeSeconds);

  if (activeMinutes >= defaults.cooldownSuggestionMinutesMin) {
    return {
      shouldQueueReminder: true,
      reminderType: 'cooldown',
      reminderLevel: 'cooldown',
      reason: 'cooldown',
    };
  }

  if (activeMinutes >= defaults.breakSuggestionMinutes) {
    return {
      shouldQueueReminder: true,
      reminderType: 'xp_efficiency',
      reminderLevel: 'break_suggestion',
      reason: 'break_suggestion',
    };
  }

  if (activeMinutes >= defaults.softReminderMinutes) {
    return {
      shouldQueueReminder: true,
      reminderType: chooseReminderType({
        activeTimeSeconds: snapshot.activeTimeSeconds,
        repeatedReminderCount: snapshot.repeatedReminderCount,
        defaults,
      }),
      reminderLevel: 'soft',
      reason: 'soft_reminder',
    };
  }

  return {
    shouldQueueReminder: false,
    reason: 'none',
  };
}

export function queueReminderOnSessionSnapshot(
  snapshot: HealthyPlaySessionSnapshot,
  reminder: HealthyPlayReminderEvaluation,
  now = new Date(),
): HealthyPlaySessionSnapshot {
  if (!reminder.shouldQueueReminder) return snapshot;

  return {
    ...snapshot,
    reminderStatus: 'queued',
    reminderType: reminder.reminderType,
    reminderLevel: reminder.reminderLevel,
    repeatedReminderCount: snapshot.repeatedReminderCount + 1,
    updatedAt: nowIso(now),
  };
}

export function showQueuedReminder(
  snapshot: HealthyPlaySessionSnapshot,
  now = new Date(),
): HealthyPlaySessionSnapshot {
  if (snapshot.reminderStatus !== 'queued') return snapshot;

  return {
    ...snapshot,
    reminderStatus: 'visible',
    updatedAt: nowIso(now),
  };
}

export function dismissReminder(
  snapshot: HealthyPlaySessionSnapshot,
  now = new Date(),
): HealthyPlaySessionSnapshot {
  return {
    ...snapshot,
    reminderStatus: 'dismissed',
    reminderType: undefined,
    reminderLevel: undefined,
    updatedAt: nowIso(now),
  };
}

export function snoozeReminder(options: {
  snapshot: HealthyPlaySessionSnapshot;
  snoozeMinutes: number;
  now?: Date;
}): HealthyPlaySessionSnapshot {
  const now = options.now ?? new Date();
  const snoozedUntil = new Date(
    now.getTime() + minutesToSeconds(options.snoozeMinutes) * 1000,
  );

  return {
    ...options.snapshot,
    reminderStatus: 'snoozed',
    reminderSnoozedUntil: nowIso(snoozedUntil),
    reminderType: undefined,
    reminderLevel: undefined,
    updatedAt: nowIso(now),
  };
}

export function startBreak(
  snapshot: HealthyPlaySessionSnapshot,
  now = new Date(),
): HealthyPlaySessionSnapshot {
  return {
    ...snapshot,
    sessionStatus: 'in_break',
    reminderStatus: 'accepted_break',
    reminderType: undefined,
    reminderLevel: undefined,
    reminderSnoozedUntil: undefined,
    breakStatus: 'started',
    breakCount: snapshot.breakCount + 1,
    lastBreakAt: nowIso(now),
    updatedAt: nowIso(now),
  };
}

export function markBreakInProgress(
  snapshot: HealthyPlaySessionSnapshot,
  now = new Date(),
): HealthyPlaySessionSnapshot {
  if (snapshot.breakStatus !== 'started') return snapshot;

  return {
    ...snapshot,
    breakStatus: 'in_progress',
    sessionStatus: 'in_break',
    updatedAt: nowIso(now),
  };
}

export function completeBreak(
  snapshot: HealthyPlaySessionSnapshot,
  now = new Date(),
): HealthyPlaySessionSnapshot {
  return {
    ...snapshot,
    breakStatus: 'complete',
    xpEfficiencyStatus: 'restored_after_break',
    xpEfficiencyMultiplier: 1,
    updatedAt: nowIso(now),
  };
}

export function resumeAfterBreak(
  snapshot: HealthyPlaySessionSnapshot,
  now = new Date(),
): HealthyPlaySessionSnapshot {
  return {
    ...snapshot,
    sessionStatus: 'active',
    breakStatus: 'resumed',
    lastActiveAt: nowIso(now),
    updatedAt: nowIso(now),
  };
}

export function applySessionTick({
  snapshot,
  now = new Date(),
  lastActivityAt,
  defaults = HEALTHY_PLAY_SESSION_TRACKING_DEFAULTS,
}: HealthyPlayTickInput): HealthyPlayTickResult {
  const wasIdle = snapshot.sessionStatus === 'idle';
  const becameIdle = isSessionIdle({
    now,
    lastActivityAt,
    idleTimeoutSeconds: defaults.idleTimeoutSeconds,
  });

  let next: HealthyPlaySessionSnapshot = {
    ...snapshot,
    updatedAt: nowIso(now),
  };

  if (
    next.sessionStatus !== 'paused' &&
    next.sessionStatus !== 'in_break' &&
    next.breakStatus !== 'started' &&
    next.breakStatus !== 'in_progress'
  ) {
    if (becameIdle) {
      next = {
        ...next,
        idleTimeSeconds: next.idleTimeSeconds + 1,
        sessionStatus: 'idle',
      };
    } else {
      next = {
        ...next,
        activeTimeSeconds: next.activeTimeSeconds + 1,
        dailyActiveSeconds: next.dailyActiveSeconds + 1,
        currentGameActiveSeconds: next.currentGameActiveSeconds + 1,
        sessionStatus: 'active',
      };
    }
  }

  const xp = evaluateXPEfficiency({
    activeTimeSeconds: next.activeTimeSeconds,
    breakStatus: next.breakStatus,
    defaults,
  });

  const didChangeXPEfficiency =
    xp.xpEfficiencyStatus !== next.xpEfficiencyStatus ||
    xp.xpEfficiencyMultiplier !== next.xpEfficiencyMultiplier;

  next = {
    ...next,
    xpEfficiencyStatus: xp.xpEfficiencyStatus,
    xpEfficiencyMultiplier: xp.xpEfficiencyMultiplier,
  };

  const reminder = evaluateReminder({
    snapshot: next,
    now,
    defaults,
  });

  const didQueueReminder = reminder.shouldQueueReminder;
  next = queueReminderOnSessionSnapshot(next, reminder, now);

  return {
    snapshot: next,
    didBecomeIdle: !wasIdle && next.sessionStatus === 'idle',
    didBecomeActive: wasIdle && next.sessionStatus === 'active',
    didQueueReminder,
    didChangeXPEfficiency,
  };
}

export function safeParseHealthyPlayJson<T>(value: string | null): T | null {
  if (!value) return null;

  try {
    return JSON.parse(value) as T;
  } catch {
    return null;
  }
}

export function safeStringifyHealthyPlayJson(value: unknown): string | null {
  try {
    return JSON.stringify(value);
  } catch {
    return null;
  }
}

export function readHealthyPlaySessionFromStorage(
  storage: Pick<Storage, 'getItem'> | undefined,
  key = HEALTHY_PLAY_STORAGE_KEYS.skillsSession,
): HealthyPlaySessionSnapshot | null {
  if (!storage) return null;

  return safeParseHealthyPlayJson<HealthyPlaySessionSnapshot>(
    storage.getItem(key),
  );
}

export function writeHealthyPlaySessionToStorage(
  storage: Pick<Storage, 'setItem'> | undefined,
  snapshot: HealthyPlaySessionSnapshot,
  key = HEALTHY_PLAY_STORAGE_KEYS.skillsSession,
): boolean {
  if (!storage) return false;

  const serialized = safeStringifyHealthyPlayJson(snapshot);
  if (!serialized) return false;

  try {
    storage.setItem(key, serialized);
    return true;
  } catch {
    return false;
  }
}

export function clearHealthyPlaySessionStorage(
  storage: Pick<Storage, 'removeItem'> | undefined,
  key = HEALTHY_PLAY_STORAGE_KEYS.skillsSession,
): boolean {
  if (!storage) return false;

  try {
    storage.removeItem(key);
    return true;
  } catch {
    return false;
  }
}

export function formatHealthyPlayDuration(totalSeconds: number) {
  const safeSeconds = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(safeSeconds / 60);
  const seconds = safeSeconds % 60;

  if (minutes <= 0) return `${seconds}s`;
  if (seconds === 0) return `${minutes}m`;

  return `${minutes}m ${seconds}s`;
}

export function getHealthyRhythmLabel(status: HealthyPlayXPEfficiencyStatus) {
  switch (status) {
    case 'gentle_slowdown':
      return 'Gentle slowdown';
    case 'long_session_slowdown':
      return 'Long-session slowdown';
    case 'extended_session':
      return 'Extended session';
    case 'restored_after_break':
      return 'Rhythm restored';
    case 'normal':
    default:
      return 'Healthy rhythm';
  }
}

export function getHealthyRhythmMessage(status: HealthyPlayXPEfficiencyStatus) {
  switch (status) {
    case 'gentle_slowdown':
      return 'XP gently slows during longer sessions. Breaks help your learning rhythm.';
    case 'long_session_slowdown':
      return 'You have practiced for a while. A short break can help restore your rhythm.';
    case 'extended_session':
      return 'Long sessions earn less future XP. Already-earned XP is safe.';
    case 'restored_after_break':
      return 'Nice reset. Your healthy rhythm is restored.';
    case 'normal':
    default:
      return 'Your learning rhythm is healthy.';
  }
}

export function getRecommendedSnoozeMinutes(options: {
  gradeBand?: keyof HealthyPlaySessionTrackingDefaults['snoozeMinutesByGradeBand'];
  defaults?: HealthyPlaySessionTrackingDefaults;
}) {
  const defaults = options.defaults ?? HEALTHY_PLAY_SESSION_TRACKING_DEFAULTS;
  const gradeBand = options.gradeBand ?? 'GRADE_2_3';

  return defaults.snoozeMinutesByGradeBand[gradeBand];
}
