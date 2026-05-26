/**
 * /lib/healthy-play/healthyPlayPersistence.ts
 *
 * Shared Healthy Play persistence helpers.
 *
 * Initial scope:
 * - /skills games only
 * - fail-soft local persistence
 * - optional remote sync adapter shape
 * - sync queue helpers
 * - safe JSON parsing/stringifying
 * - session preference persistence
 * - session stats persistence
 *
 * This file is framework-safe and contains no React code.
 *
 * Asset root:
 * /assets/skills/shared/healthy-play/
 */

export type HealthyPlayModuleKey = 'skills';

export type HealthyPlaySaveStatus =
  | 'idle'
  | 'saving'
  | 'saved'
  | 'sync_later'
  | 'retrying'
  | 'failed_soft';

export type HealthyPlaySyncQueueStatus =
  | 'empty'
  | 'queued'
  | 'retrying'
  | 'synced';

export type HealthyPlayStorageArea = Pick<
  Storage,
  'getItem' | 'setItem' | 'removeItem'
>;

export type HealthyPlayPersistableSession = {
  sessionId: string;
  currentModule: HealthyPlayModuleKey;
  currentGameKey?: string;

  activeTimeSeconds: number;
  idleTimeSeconds: number;
  dailyActiveSeconds: number;
  currentGameActiveSeconds: number;

  breakCount: number;
  lastBreakAt?: string;

  calmModeStatus?: string;
  xpEfficiencyStatus?: string;
  xpEfficiencyMultiplier?: number;

  createdAt?: string;
  updatedAt: string;
};

export type HealthyPlayPersistablePreferences = {
  userId?: string;
  currentModule: HealthyPlayModuleKey;

  reducedMotion?: boolean;
  highContrast?: boolean;
  soundPreference?: 'on' | 'quiet' | 'off';
  largerText?: boolean;
  quietBreaks?: boolean;
  touchFriendlyControls?: boolean;

  softReminderMinutes?: number;
  breakSuggestionMinutes?: number;
  cooldownSuggestionMinutesMin?: number;
  idleTimeoutSeconds?: number;

  updatedAt: string;
};

export type HealthyPlaySessionStats = {
  userId?: string;
  currentModule: HealthyPlayModuleKey;

  dailyActiveSeconds: number;
  weeklyActiveSeconds?: number;
  totalBreakCount: number;
  lastSessionAt?: string;

  gameStats?: Record<
    string,
    {
      activeSeconds: number;
      breakCount: number;
      lastPlayedAt?: string;
    }
  >;

  updatedAt: string;
};

export type HealthyPlaySyncQueueItemKind =
  | 'session'
  | 'preferences'
  | 'stats'
  | 'xp_award'
  | 'activity_summary';

export type HealthyPlaySyncQueueItem<TPayload = unknown> = {
  id: string;
  kind: HealthyPlaySyncQueueItemKind;
  module: HealthyPlayModuleKey;
  payload: TPayload;
  createdAt: string;
  updatedAt: string;
  attempts: number;
  lastError?: string;
};

export type HealthyPlayPersistenceResult<TData = unknown> = {
  ok: boolean;
  data?: TData;
  error?: string;
  saveStatus: HealthyPlaySaveStatus;
  syncQueueStatus: HealthyPlaySyncQueueStatus;
};

export type HealthyPlayRemotePersistenceAdapter = {
  /**
   * Optional future Supabase/account settings integration.
   *
   * Suggested app-level implementations can map to:
   * - getUserSessionPreferences(userId)
   * - saveUserSessionPreferences(userId, settings)
   * - getUserSessionStats(userId)
   * - saveUserSessionStats(userId, sessionData)
   */
  getUserSessionPreferences?: (
    userId: string,
  ) => Promise<HealthyPlayPersistablePreferences | null>;

  saveUserSessionPreferences?: (
    userId: string,
    preferences: HealthyPlayPersistablePreferences,
  ) => Promise<void>;

  getUserSessionStats?: (
    userId: string,
  ) => Promise<HealthyPlaySessionStats | null>;

  saveUserSessionStats?: (
    userId: string,
    stats: HealthyPlaySessionStats,
  ) => Promise<void>;

  saveSession?: (
    session: HealthyPlayPersistableSession,
  ) => Promise<void>;
};

export const HEALTHY_PLAY_PERSISTENCE_KEYS = {
  skillsSession: 'sage-quest-kids:healthy-play:skills-session',
  skillsPreferences: 'sage-quest-kids:healthy-play:skills-preferences',
  skillsStats: 'sage-quest-kids:healthy-play:skills-stats',
  syncQueue: 'sage-quest-kids:healthy-play:sync-queue',
} as const;

type HealthyPlaySyncQueueStorageKey =
  typeof HEALTHY_PLAY_PERSISTENCE_KEYS.syncQueue;

export const HEALTHY_PLAY_PERSISTENCE_GUARDRAILS = {
  failSoft: true,
  localFirst: true,
  noHardBlockOnSaveFailure: true,
  noSensitiveBehaviorLog: true,
  noLeaderboardPayload: true,
  noRankingPayload: true,
  noClassroomRosterPayload: true,
  childProgressProtected: true,
} as const;

function nowIso(now = new Date()) {
  return now.toISOString();
}

function createPersistenceId(prefix = 'healthy-play') {
  const randomPart =
    typeof crypto !== 'undefined' && 'randomUUID' in crypto
      ? crypto.randomUUID()
      : Math.random().toString(36).slice(2);

  return `${prefix}-${randomPart}`;
}

function getErrorMessage(error: unknown) {
  if (error instanceof Error) return error.message;
  if (typeof error === 'string') return error;

  return 'Unknown persistence error';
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

export function readHealthyPlayStorageValue<T>(
  storage: HealthyPlayStorageArea | undefined,
  key: string,
): HealthyPlayPersistenceResult<T | null> {
  if (!storage) {
    return {
      ok: false,
      data: null,
      error: 'Storage is unavailable.',
      saveStatus: 'failed_soft',
      syncQueueStatus: 'empty',
    };
  }

  try {
    const parsed = safeParseHealthyPlayJson<T>(storage.getItem(key));

    return {
      ok: true,
      data: parsed,
      saveStatus: 'idle',
      syncQueueStatus: 'empty',
    };
  } catch (error) {
    return {
      ok: false,
      data: null,
      error: getErrorMessage(error),
      saveStatus: 'failed_soft',
      syncQueueStatus: 'empty',
    };
  }
}

export function writeHealthyPlayStorageValue<T>(
  storage: HealthyPlayStorageArea | undefined,
  key: string,
  value: T,
): HealthyPlayPersistenceResult<T> {
  if (!storage) {
    return {
      ok: false,
      data: value,
      error: 'Storage is unavailable.',
      saveStatus: 'failed_soft',
      syncQueueStatus: 'queued',
    };
  }

  const serialized = safeStringifyHealthyPlayJson(value);

  if (!serialized) {
    return {
      ok: false,
      data: value,
      error: 'Unable to serialize Healthy Play data.',
      saveStatus: 'failed_soft',
      syncQueueStatus: 'queued',
    };
  }

  try {
    storage.setItem(key, serialized);

    return {
      ok: true,
      data: value,
      saveStatus: 'saved',
      syncQueueStatus: 'empty',
    };
  } catch (error) {
    return {
      ok: false,
      data: value,
      error: getErrorMessage(error),
      saveStatus: 'failed_soft',
      syncQueueStatus: 'queued',
    };
  }
}

export function removeHealthyPlayStorageValue(
  storage: HealthyPlayStorageArea | undefined,
  key: string,
): HealthyPlayPersistenceResult<null> {
  if (!storage) {
    return {
      ok: false,
      data: null,
      error: 'Storage is unavailable.',
      saveStatus: 'failed_soft',
      syncQueueStatus: 'empty',
    };
  }

  try {
    storage.removeItem(key);

    return {
      ok: true,
      data: null,
      saveStatus: 'saved',
      syncQueueStatus: 'empty',
    };
  } catch (error) {
    return {
      ok: false,
      data: null,
      error: getErrorMessage(error),
      saveStatus: 'failed_soft',
      syncQueueStatus: 'empty',
    };
  }
}

export function normalizePersistableSession(
  session: Partial<HealthyPlayPersistableSession>,
): HealthyPlayPersistableSession {
  const timestamp = session.updatedAt ?? nowIso();

  return {
    sessionId: session.sessionId ?? createPersistenceId('healthy-session'),
    currentModule: 'skills',
    currentGameKey: session.currentGameKey,

    activeTimeSeconds: Math.max(0, Math.round(session.activeTimeSeconds ?? 0)),
    idleTimeSeconds: Math.max(0, Math.round(session.idleTimeSeconds ?? 0)),
    dailyActiveSeconds: Math.max(0, Math.round(session.dailyActiveSeconds ?? 0)),
    currentGameActiveSeconds: Math.max(
      0,
      Math.round(session.currentGameActiveSeconds ?? 0),
    ),

    breakCount: Math.max(0, Math.round(session.breakCount ?? 0)),
    lastBreakAt: session.lastBreakAt,

    calmModeStatus: session.calmModeStatus,
    xpEfficiencyStatus: session.xpEfficiencyStatus,
    xpEfficiencyMultiplier: session.xpEfficiencyMultiplier,

    createdAt: session.createdAt ?? timestamp,
    updatedAt: timestamp,
  };
}

export function normalizePersistablePreferences(
  preferences: Partial<HealthyPlayPersistablePreferences>,
): HealthyPlayPersistablePreferences {
  return {
    userId: preferences.userId,
    currentModule: 'skills',

    reducedMotion: Boolean(preferences.reducedMotion),
    highContrast: Boolean(preferences.highContrast),
    soundPreference: preferences.soundPreference ?? 'on',
    largerText: Boolean(preferences.largerText),
    quietBreaks: Boolean(preferences.quietBreaks),
    touchFriendlyControls: Boolean(preferences.touchFriendlyControls),

    softReminderMinutes: preferences.softReminderMinutes,
    breakSuggestionMinutes: preferences.breakSuggestionMinutes,
    cooldownSuggestionMinutesMin: preferences.cooldownSuggestionMinutesMin,
    idleTimeoutSeconds: preferences.idleTimeoutSeconds,

    updatedAt: preferences.updatedAt ?? nowIso(),
  };
}

export function normalizeSessionStats(
  stats: Partial<HealthyPlaySessionStats>,
): HealthyPlaySessionStats {
  return {
    userId: stats.userId,
    currentModule: 'skills',

    dailyActiveSeconds: Math.max(0, Math.round(stats.dailyActiveSeconds ?? 0)),
    weeklyActiveSeconds:
      stats.weeklyActiveSeconds === undefined
        ? undefined
        : Math.max(0, Math.round(stats.weeklyActiveSeconds)),
    totalBreakCount: Math.max(0, Math.round(stats.totalBreakCount ?? 0)),
    lastSessionAt: stats.lastSessionAt,

    gameStats: stats.gameStats ?? {},

    updatedAt: stats.updatedAt ?? nowIso(),
  };
}

export function readHealthyPlaySession(
  storage: HealthyPlayStorageArea | undefined,
  key = HEALTHY_PLAY_PERSISTENCE_KEYS.skillsSession,
) {
  return readHealthyPlayStorageValue<HealthyPlayPersistableSession>(storage, key);
}

export function writeHealthyPlaySession(
  storage: HealthyPlayStorageArea | undefined,
  session: Partial<HealthyPlayPersistableSession>,
  key = HEALTHY_PLAY_PERSISTENCE_KEYS.skillsSession,
) {
  const normalized = normalizePersistableSession({
    ...session,
    updatedAt: nowIso(),
  });

  return writeHealthyPlayStorageValue(storage, key, normalized);
}

export function readHealthyPlayPreferences(
  storage: HealthyPlayStorageArea | undefined,
  key = HEALTHY_PLAY_PERSISTENCE_KEYS.skillsPreferences,
) {
  return readHealthyPlayStorageValue<HealthyPlayPersistablePreferences>(
    storage,
    key,
  );
}

export function writeHealthyPlayPreferences(
  storage: HealthyPlayStorageArea | undefined,
  preferences: Partial<HealthyPlayPersistablePreferences>,
  key = HEALTHY_PLAY_PERSISTENCE_KEYS.skillsPreferences,
) {
  const normalized = normalizePersistablePreferences({
    ...preferences,
    updatedAt: nowIso(),
  });

  return writeHealthyPlayStorageValue(storage, key, normalized);
}

export function readHealthyPlayStats(
  storage: HealthyPlayStorageArea | undefined,
  key = HEALTHY_PLAY_PERSISTENCE_KEYS.skillsStats,
) {
  return readHealthyPlayStorageValue<HealthyPlaySessionStats>(storage, key);
}

export function writeHealthyPlayStats(
  storage: HealthyPlayStorageArea | undefined,
  stats: Partial<HealthyPlaySessionStats>,
  key = HEALTHY_PLAY_PERSISTENCE_KEYS.skillsStats,
) {
  const normalized = normalizeSessionStats({
    ...stats,
    updatedAt: nowIso(),
  });

  return writeHealthyPlayStorageValue(storage, key, normalized);
}

export function mergeSessionIntoStats(options: {
  existingStats?: HealthyPlaySessionStats | null;
  session: HealthyPlayPersistableSession;
  userId?: string;
}): HealthyPlaySessionStats {
  const existing = normalizeSessionStats(options.existingStats ?? {});
  const session = normalizePersistableSession(options.session);
  const gameKey = session.currentGameKey ?? 'skills';

  return {
    ...existing,
    userId: options.userId ?? existing.userId,
    currentModule: 'skills',
    dailyActiveSeconds:
      Math.max(0, existing.dailyActiveSeconds ?? 0) +
      Math.max(0, session.activeTimeSeconds),
    weeklyActiveSeconds:
      (existing.weeklyActiveSeconds ?? 0) + Math.max(0, session.activeTimeSeconds),
    totalBreakCount:
      Math.max(0, existing.totalBreakCount ?? 0) +
      Math.max(0, session.breakCount),
    lastSessionAt: session.updatedAt,
    gameStats: {
      ...(existing.gameStats ?? {}),
      [gameKey]: {
        activeSeconds:
          (existing.gameStats?.[gameKey]?.activeSeconds ?? 0) +
          session.activeTimeSeconds,
        breakCount:
          (existing.gameStats?.[gameKey]?.breakCount ?? 0) + session.breakCount,
        lastPlayedAt: session.updatedAt,
      },
    },
    updatedAt: nowIso(),
  };
}

export function readHealthyPlaySyncQueue(
  storage: HealthyPlayStorageArea | undefined,
  key: HealthyPlaySyncQueueStorageKey = HEALTHY_PLAY_PERSISTENCE_KEYS.syncQueue,
): HealthyPlayPersistenceResult<HealthyPlaySyncQueueItem[]> {
  const result = readHealthyPlayStorageValue<HealthyPlaySyncQueueItem[]>(
    storage,
    key,
  );

  return {
    ...result,
    data: Array.isArray(result.data) ? result.data : [],
  };
}

export function writeHealthyPlaySyncQueue(
  storage: HealthyPlayStorageArea | undefined,
  queue: HealthyPlaySyncQueueItem[],
  key: HealthyPlaySyncQueueStorageKey = HEALTHY_PLAY_PERSISTENCE_KEYS.syncQueue,
) {
  return writeHealthyPlayStorageValue(storage, key, queue);
}

export function createHealthyPlaySyncQueueItem<TPayload>(options: {
  kind: HealthyPlaySyncQueueItemKind;
  payload: TPayload;
  id?: string;
  now?: Date;
}): HealthyPlaySyncQueueItem<TPayload> {
  const timestamp = nowIso(options.now);

  return {
    id: options.id ?? createPersistenceId(`healthy-${options.kind}`),
    kind: options.kind,
    module: 'skills',
    payload: options.payload,
    createdAt: timestamp,
    updatedAt: timestamp,
    attempts: 0,
  };
}

export function enqueueHealthyPlaySyncItem<TPayload>(
  storage: HealthyPlayStorageArea | undefined,
  item: HealthyPlaySyncQueueItem<TPayload>,
  key: HealthyPlaySyncQueueStorageKey = HEALTHY_PLAY_PERSISTENCE_KEYS.syncQueue,
): HealthyPlayPersistenceResult<HealthyPlaySyncQueueItem[]> {
  const current = readHealthyPlaySyncQueue(storage, key);
  const queue = [...(current.data ?? []), item];

  return writeHealthyPlaySyncQueue(storage, queue, key);
}

export function removeHealthyPlaySyncItem(
  storage: HealthyPlayStorageArea | undefined,
  itemId: string,
  key: HealthyPlaySyncQueueStorageKey = HEALTHY_PLAY_PERSISTENCE_KEYS.syncQueue,
): HealthyPlayPersistenceResult<HealthyPlaySyncQueueItem[]> {
  const current = readHealthyPlaySyncQueue(storage, key);
  const queue = (current.data ?? []).filter((item) => item.id !== itemId);

  return writeHealthyPlaySyncQueue(storage, queue, key);
}

export function updateHealthyPlaySyncItemFailure(
  storage: HealthyPlayStorageArea | undefined,
  itemId: string,
  error: unknown,
  key: HealthyPlaySyncQueueStorageKey = HEALTHY_PLAY_PERSISTENCE_KEYS.syncQueue,
): HealthyPlayPersistenceResult<HealthyPlaySyncQueueItem[]> {
  const current = readHealthyPlaySyncQueue(storage, key);

  const queue = (current.data ?? []).map((item) => {
    if (item.id !== itemId) return item;

    return {
      ...item,
      attempts: item.attempts + 1,
      lastError: getErrorMessage(error),
      updatedAt: nowIso(),
    };
  });

  return writeHealthyPlaySyncQueue(storage, queue, key);
}

export async function saveHealthyPlaySessionFailSoft(options: {
  storage?: HealthyPlayStorageArea;
  session: Partial<HealthyPlayPersistableSession>;
  remoteAdapter?: HealthyPlayRemotePersistenceAdapter;
  enqueueRemoteSync?: boolean;
}): Promise<HealthyPlayPersistenceResult<HealthyPlayPersistableSession>> {
  const normalized = normalizePersistableSession({
    ...options.session,
    updatedAt: nowIso(),
  });

  const localResult = writeHealthyPlaySession(options.storage, normalized);

  try {
    await options.remoteAdapter?.saveSession?.(normalized);

    return {
      ok: localResult.ok,
      data: normalized,
      error: localResult.error,
      saveStatus: localResult.ok ? 'saved' : 'failed_soft',
      syncQueueStatus: 'synced',
    };
  } catch (error) {
    if (options.enqueueRemoteSync !== false) {
      enqueueHealthyPlaySyncItem(options.storage, createHealthyPlaySyncQueueItem({
        kind: 'session',
        payload: normalized,
      }));
    }

    return {
      ok: localResult.ok,
      data: normalized,
      error: getErrorMessage(error),
      saveStatus: localResult.ok ? 'sync_later' : 'failed_soft',
      syncQueueStatus: 'queued',
    };
  }
}

export async function saveHealthyPlayPreferencesFailSoft(options: {
  storage?: HealthyPlayStorageArea;
  preferences: Partial<HealthyPlayPersistablePreferences>;
  userId?: string;
  remoteAdapter?: HealthyPlayRemotePersistenceAdapter;
  enqueueRemoteSync?: boolean;
}): Promise<HealthyPlayPersistenceResult<HealthyPlayPersistablePreferences>> {
  const normalized = normalizePersistablePreferences({
    ...options.preferences,
    userId: options.userId ?? options.preferences.userId,
    updatedAt: nowIso(),
  });

  const localResult = writeHealthyPlayPreferences(options.storage, normalized);

  try {
    if (normalized.userId) {
      await options.remoteAdapter?.saveUserSessionPreferences?.(
        normalized.userId,
        normalized,
      );
    }

    return {
      ok: localResult.ok,
      data: normalized,
      error: localResult.error,
      saveStatus: localResult.ok ? 'saved' : 'failed_soft',
      syncQueueStatus: 'synced',
    };
  } catch (error) {
    if (options.enqueueRemoteSync !== false) {
      enqueueHealthyPlaySyncItem(options.storage, createHealthyPlaySyncQueueItem({
        kind: 'preferences',
        payload: normalized,
      }));
    }

    return {
      ok: localResult.ok,
      data: normalized,
      error: getErrorMessage(error),
      saveStatus: localResult.ok ? 'sync_later' : 'failed_soft',
      syncQueueStatus: 'queued',
    };
  }
}

export async function saveHealthyPlayStatsFailSoft(options: {
  storage?: HealthyPlayStorageArea;
  stats: Partial<HealthyPlaySessionStats>;
  userId?: string;
  remoteAdapter?: HealthyPlayRemotePersistenceAdapter;
  enqueueRemoteSync?: boolean;
}): Promise<HealthyPlayPersistenceResult<HealthyPlaySessionStats>> {
  const normalized = normalizeSessionStats({
    ...options.stats,
    userId: options.userId ?? options.stats.userId,
    updatedAt: nowIso(),
  });

  const localResult = writeHealthyPlayStats(options.storage, normalized);

  try {
    if (normalized.userId) {
      await options.remoteAdapter?.saveUserSessionStats?.(
        normalized.userId,
        normalized,
      );
    }

    return {
      ok: localResult.ok,
      data: normalized,
      error: localResult.error,
      saveStatus: localResult.ok ? 'saved' : 'failed_soft',
      syncQueueStatus: 'synced',
    };
  } catch (error) {
    if (options.enqueueRemoteSync !== false) {
      enqueueHealthyPlaySyncItem(options.storage, createHealthyPlaySyncQueueItem({
        kind: 'stats',
        payload: normalized,
      }));
    }

    return {
      ok: localResult.ok,
      data: normalized,
      error: getErrorMessage(error),
      saveStatus: localResult.ok ? 'sync_later' : 'failed_soft',
      syncQueueStatus: 'queued',
    };
  }
}

export async function flushHealthyPlaySyncQueue(options: {
  storage?: HealthyPlayStorageArea;
  remoteAdapter?: HealthyPlayRemotePersistenceAdapter;
  key?: HealthyPlaySyncQueueStorageKey;
}): Promise<HealthyPlayPersistenceResult<HealthyPlaySyncQueueItem[]>> {
  const key = options.key ?? HEALTHY_PLAY_PERSISTENCE_KEYS.syncQueue;
  const queueResult = readHealthyPlaySyncQueue(options.storage, key);
  const queue = queueResult.data ?? [];

  if (queue.length === 0) {
    return {
      ok: true,
      data: [],
      saveStatus: 'saved',
      syncQueueStatus: 'empty',
    };
  }

  const remaining: HealthyPlaySyncQueueItem[] = [];

  for (const item of queue) {
    try {
      if (item.kind === 'session') {
        await options.remoteAdapter?.saveSession?.(
          item.payload as HealthyPlayPersistableSession,
        );
      } else if (item.kind === 'preferences') {
        const preferences = item.payload as HealthyPlayPersistablePreferences;
        if (preferences.userId) {
          await options.remoteAdapter?.saveUserSessionPreferences?.(
            preferences.userId,
            preferences,
          );
        }
      } else if (item.kind === 'stats') {
        const stats = item.payload as HealthyPlaySessionStats;
        if (stats.userId) {
          await options.remoteAdapter?.saveUserSessionStats?.(stats.userId, stats);
        }
      }
    } catch (error) {
      remaining.push({
        ...item,
        attempts: item.attempts + 1,
        lastError: getErrorMessage(error),
        updatedAt: nowIso(),
      });
    }
  }

  writeHealthyPlaySyncQueue(options.storage, remaining, key);

  return {
    ok: remaining.length === 0,
    data: remaining,
    error: remaining.length > 0 ? 'Some Healthy Play sync items remain queued.' : undefined,
    saveStatus: remaining.length === 0 ? 'saved' : 'sync_later',
    syncQueueStatus: remaining.length === 0 ? 'synced' : 'queued',
  };
}

export function clearHealthyPlayPersistence(
  storage: HealthyPlayStorageArea | undefined,
): HealthyPlayPersistenceResult<null> {
  const keys = [
    HEALTHY_PLAY_PERSISTENCE_KEYS.skillsSession,
    HEALTHY_PLAY_PERSISTENCE_KEYS.skillsPreferences,
    HEALTHY_PLAY_PERSISTENCE_KEYS.skillsStats,
    HEALTHY_PLAY_PERSISTENCE_KEYS.syncQueue,
  ];

  let ok = true;
  let error: string | undefined;

  keys.forEach((key) => {
    const result = removeHealthyPlayStorageValue(storage, key);
    if (!result.ok) {
      ok = false;
      error = result.error;
    }
  });

  return {
    ok,
    data: null,
    error,
    saveStatus: ok ? 'saved' : 'failed_soft',
    syncQueueStatus: 'empty',
  };
}
