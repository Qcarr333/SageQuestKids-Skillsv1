/**
 * /lib/healthy-play/reminderRules.ts
 *
 * Shared Healthy Play reminder rule helpers.
 *
 * Initial scope:
 * - /skills games only
 * - soft wellness reminders
 * - break suggestions
 * - cooldown / variety suggestions
 * - snooze handling
 * - Calm Mode suggestions
 * - non-punitive child-facing copy
 *
 * This file is framework-safe and contains no React code.
 *
 * Asset root:
 * /assets/skills/shared/healthy-play/
 */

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

export type HealthyPlayGradeBand = 'K_1' | 'GRADE_2_3' | 'GRADE_4_5';

export type HealthyPlayReminderRulesDefaults = {
  softReminderMinutes: number;
  breakSuggestionMinutes: number;
  cooldownSuggestionMinutesMin: number;
  cooldownSuggestionMinutesMax: number;
  calmModeSuggestionMinutes: number;
  repeatedReminderCooldownMinutes: number;
  snoozeMinutesByGradeBand: Record<HealthyPlayGradeBand, number>;
};

export type HealthyPlayReminderRuleInput = {
  activeTimeSeconds: number;
  idleTimeSeconds?: number;

  reminderStatus?: HealthyPlayReminderStatus;
  reminderType?: HealthyPlayReminderType;
  reminderLevel?: HealthyPlayReminderLevel;
  reminderSnoozedUntil?: string;
  repeatedReminderCount?: number;
  lastReminderShownAt?: string;

  breakStatus?: HealthyPlayBreakStatus;
  breakCount?: number;

  calmModeStatus?: HealthyPlayCalmModeStatus;
  xpEfficiencyStatus?: HealthyPlayXPEfficiencyStatus;

  gradeBand?: HealthyPlayGradeBand;
  now?: Date;
  defaults?: Partial<HealthyPlayReminderRulesDefaults>;
};

export type HealthyPlayReminderRuleReason =
  | 'none'
  | 'soft_reminder'
  | 'break_suggestion'
  | 'cooldown'
  | 'calm_mode'
  | 'xp_efficiency'
  | 'already_visible'
  | 'snoozed'
  | 'in_break'
  | 'recently_shown'
  | 'not_enough_active_time';

export type HealthyPlayReminderRuleResult = {
  shouldShowReminder: boolean;
  shouldQueueReminder: boolean;

  reminderType?: HealthyPlayReminderType;
  reminderLevel?: HealthyPlayReminderLevel;
  reason: HealthyPlayReminderRuleReason;

  title: string;
  message: string;
  childSafeMessage: string;
  icon: string;

  primaryAction: HealthyPlayReminderAction;
  secondaryAction: HealthyPlayReminderAction;
  optionalAction?: HealthyPlayReminderAction;

  snoozeMinutes: number;
  activeMinutes: number;
  cooldownWindowMinutes: number;

  isSnoozed: boolean;
  snoozeRemainingMinutes: number;

  shouldSuggestBreak: boolean;
  shouldSuggestCooldown: boolean;
  shouldSuggestCalmMode: boolean;
};

export type HealthyPlayReminderAction =
  | 'take_break'
  | 'keep_playing'
  | 'remind_me_later'
  | 'try_something_else'
  | 'return_to_skills'
  | 'enable_calm_mode'
  | 'dismiss';

export type HealthyPlayReminderCopy = {
  title: string;
  message: string;
  childSafeMessage: string;
  icon: string;
};

export const HEALTHY_PLAY_REMINDER_RULE_DEFAULTS: HealthyPlayReminderRulesDefaults = {
  softReminderMinutes: 20,
  breakSuggestionMinutes: 30,
  cooldownSuggestionMinutesMin: 45,
  cooldownSuggestionMinutesMax: 60,
  calmModeSuggestionMinutes: 30,
  repeatedReminderCooldownMinutes: 7,
  snoozeMinutesByGradeBand: {
    K_1: 5,
    GRADE_2_3: 7,
    GRADE_4_5: 10,
  },
};

export const HEALTHY_PLAY_REMINDER_GUARDRAILS = {
  noHardLockout: true,
  noShameLanguage: true,
  noPunitiveCopy: true,
  noLeaderboard: true,
  noRanking: true,
  noPublicComparison: true,
  noCurrency: true,
  noSurveillanceTone: true,
  preserveGameState: true,
  failSoftSave: true,
} as const;

export const HEALTHY_PLAY_REMINDER_COPY: Record<
  HealthyPlayReminderType,
  HealthyPlayReminderCopy
> = {
  stretch: {
    title: 'Quick stretch?',
    message: 'Great work. Want a short stretch before you keep going?',
    childSafeMessage: 'Stretch your arms, shoulders, or back for a moment.',
    icon: '🌿',
  },
  hydration: {
    title: 'Water break?',
    message: 'Nice focus. A sip of water can help you keep learning.',
    childSafeMessage: 'Take a sip of water if you have some nearby.',
    icon: '💧',
  },
  eye_rest: {
    title: 'Rest your eyes',
    message: 'Look away from the screen for a moment.',
    childSafeMessage: 'Look at something far away, then blink slowly.',
    icon: '☁️',
  },
  breathing: {
    title: 'Take a calm breath',
    message: 'Try one slow breath before you continue.',
    childSafeMessage: 'Breathe in slowly, then breathe out slowly.',
    icon: '🫧',
  },
  hands: {
    title: 'Relax your hands',
    message: 'Stretch your fingers and wrists for a moment.',
    childSafeMessage: 'Open and close your hands gently.',
    icon: '🖐️',
  },
  posture: {
    title: 'Posture check',
    message: 'Sit tall and check your screen distance.',
    childSafeMessage: 'Sit comfortably and relax your shoulders.',
    icon: '🪴',
  },
  calm_focus: {
    title: 'Want a calmer screen?',
    message: 'Calm Mode can soften colors and reduce extra motion.',
    childSafeMessage: 'Make the screen feel calmer while you learn.',
    icon: '🌙',
  },
  xp_efficiency: {
    title: 'Healthy learning rhythm',
    message: 'XP slows during long sessions. Breaks help your learning rhythm.',
    childSafeMessage: 'You are doing great. A short break can help your brain stay ready.',
    icon: '🌱',
  },
  cooldown: {
    title: 'Try something different?',
    message: 'You have practiced for a while. Variety can help.',
    childSafeMessage: 'You can keep playing, take a break, or try another Skills activity.',
    icon: '🧭',
  },
};

function mergeDefaults(
  defaults?: Partial<HealthyPlayReminderRulesDefaults>,
): HealthyPlayReminderRulesDefaults {
  if (!defaults) return HEALTHY_PLAY_REMINDER_RULE_DEFAULTS;

  return {
    ...HEALTHY_PLAY_REMINDER_RULE_DEFAULTS,
    ...defaults,
    snoozeMinutesByGradeBand: {
      ...HEALTHY_PLAY_REMINDER_RULE_DEFAULTS.snoozeMinutesByGradeBand,
      ...defaults.snoozeMinutesByGradeBand,
    },
  };
}

export function secondsToReminderMinutes(seconds: number) {
  return Math.max(0, seconds / 60);
}

export function minutesToReminderMs(minutes: number) {
  return Math.max(0, minutes * 60 * 1000);
}

export function getReminderCopy(
  reminderType: HealthyPlayReminderType | undefined,
): HealthyPlayReminderCopy {
  if (!reminderType) {
    return {
      title: 'Healthy Play',
      message: 'Want to take a quick healthy break?',
      childSafeMessage: 'Take care of your brain and body while you learn.',
      icon: '🌿',
    };
  }

  return HEALTHY_PLAY_REMINDER_COPY[reminderType];
}

export function getRecommendedSnoozeMinutes(options?: {
  gradeBand?: HealthyPlayGradeBand;
  defaults?: Partial<HealthyPlayReminderRulesDefaults>;
}) {
  const defaults = mergeDefaults(options?.defaults);
  const gradeBand = options?.gradeBand ?? 'GRADE_2_3';

  return defaults.snoozeMinutesByGradeBand[gradeBand];
}

export function getSnoozeRemainingMinutes(options: {
  snoozedUntil?: string;
  now?: Date;
}) {
  if (!options.snoozedUntil) return 0;

  const now = options.now ?? new Date();
  const snoozedUntil = new Date(options.snoozedUntil).getTime();

  if (!Number.isFinite(snoozedUntil)) return 0;

  const remainingMs = snoozedUntil - now.getTime();
  if (remainingMs <= 0) return 0;

  return Math.ceil(remainingMs / 1000 / 60);
}

export function isReminderSnoozed(options: {
  snoozedUntil?: string;
  now?: Date;
}) {
  return getSnoozeRemainingMinutes(options) > 0;
}

export function buildSnoozedUntil(options?: {
  snoozeMinutes?: number;
  gradeBand?: HealthyPlayGradeBand;
  now?: Date;
  defaults?: Partial<HealthyPlayReminderRulesDefaults>;
}) {
  const now = options?.now ?? new Date();
  const snoozeMinutes =
    options?.snoozeMinutes ??
    getRecommendedSnoozeMinutes({
      gradeBand: options?.gradeBand,
      defaults: options?.defaults,
    });

  return new Date(now.getTime() + minutesToReminderMs(snoozeMinutes)).toISOString();
}

export function isInBreakState(status?: HealthyPlayBreakStatus) {
  return (
    status === 'started' ||
    status === 'in_progress' ||
    status === 'complete'
  );
}

export function isReminderAlreadyVisible(status?: HealthyPlayReminderStatus) {
  return status === 'visible' || status === 'queued';
}

export function wasReminderRecentlyShown(options: {
  lastReminderShownAt?: string;
  now?: Date;
  defaults?: Partial<HealthyPlayReminderRulesDefaults>;
}) {
  if (!options.lastReminderShownAt) return false;

  const defaults = mergeDefaults(options.defaults);
  const now = options.now ?? new Date();
  const lastShown = new Date(options.lastReminderShownAt).getTime();

  if (!Number.isFinite(lastShown)) return false;

  const elapsedMs = now.getTime() - lastShown;
  return elapsedMs < minutesToReminderMs(defaults.repeatedReminderCooldownMinutes);
}

export function chooseReminderType(options: {
  activeTimeSeconds: number;
  repeatedReminderCount?: number;
  xpEfficiencyStatus?: HealthyPlayXPEfficiencyStatus;
  calmModeStatus?: HealthyPlayCalmModeStatus;
  defaults?: Partial<HealthyPlayReminderRulesDefaults>;
}): HealthyPlayReminderType {
  const defaults = mergeDefaults(options.defaults);
  const activeMinutes = secondsToReminderMinutes(options.activeTimeSeconds);

  if (activeMinutes >= defaults.cooldownSuggestionMinutesMin) {
    return 'cooldown';
  }

  if (
    options.xpEfficiencyStatus === 'gentle_slowdown' ||
    options.xpEfficiencyStatus === 'long_session_slowdown' ||
    options.xpEfficiencyStatus === 'extended_session'
  ) {
    return 'xp_efficiency';
  }

  if (
    activeMinutes >= defaults.calmModeSuggestionMinutes &&
    options.calmModeStatus !== 'active'
  ) {
    return 'calm_focus';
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

export function getReminderLevel(options: {
  activeTimeSeconds: number;
  reminderType?: HealthyPlayReminderType;
  xpEfficiencyStatus?: HealthyPlayXPEfficiencyStatus;
  defaults?: Partial<HealthyPlayReminderRulesDefaults>;
}): HealthyPlayReminderLevel {
  const defaults = mergeDefaults(options.defaults);
  const activeMinutes = secondsToReminderMinutes(options.activeTimeSeconds);

  if (
    activeMinutes >= defaults.cooldownSuggestionMinutesMin ||
    options.reminderType === 'cooldown'
  ) {
    return 'cooldown';
  }

  if (
    activeMinutes >= defaults.breakSuggestionMinutes ||
    options.reminderType === 'xp_efficiency' ||
    options.xpEfficiencyStatus === 'long_session_slowdown' ||
    options.xpEfficiencyStatus === 'extended_session'
  ) {
    return 'break_suggestion';
  }

  return 'soft';
}

export function buildReminderActions(options: {
  reminderLevel?: HealthyPlayReminderLevel;
  reminderType?: HealthyPlayReminderType;
}): {
  primaryAction: HealthyPlayReminderAction;
  secondaryAction: HealthyPlayReminderAction;
  optionalAction?: HealthyPlayReminderAction;
} {
  if (options.reminderType === 'calm_focus') {
    return {
      primaryAction: 'enable_calm_mode',
      secondaryAction: 'keep_playing',
      optionalAction: 'remind_me_later',
    };
  }

  if (options.reminderLevel === 'cooldown' || options.reminderType === 'cooldown') {
    return {
      primaryAction: 'try_something_else',
      secondaryAction: 'return_to_skills',
      optionalAction: 'keep_playing',
    };
  }

  if (
    options.reminderLevel === 'break_suggestion' ||
    options.reminderType === 'xp_efficiency'
  ) {
    return {
      primaryAction: 'take_break',
      secondaryAction: 'keep_playing',
      optionalAction: 'try_something_else',
    };
  }

  return {
    primaryAction: 'take_break',
    secondaryAction: 'keep_playing',
    optionalAction: 'remind_me_later',
  };
}

export function evaluateReminderRules(
  input: HealthyPlayReminderRuleInput,
): HealthyPlayReminderRuleResult {
  const defaults = mergeDefaults(input.defaults);
  const now = input.now ?? new Date();
  const activeMinutes = secondsToReminderMinutes(input.activeTimeSeconds);
  const snoozeMinutes = getRecommendedSnoozeMinutes({
    gradeBand: input.gradeBand,
    defaults,
  });

  const snoozeRemainingMinutes = getSnoozeRemainingMinutes({
    snoozedUntil: input.reminderSnoozedUntil,
    now,
  });

  const baseCopy = getReminderCopy(input.reminderType);

  const baseResult = (
    reason: HealthyPlayReminderRuleReason,
  ): HealthyPlayReminderRuleResult => ({
    shouldShowReminder: false,
    shouldQueueReminder: false,
    reminderType: input.reminderType,
    reminderLevel: input.reminderLevel,
    reason,
    title: baseCopy.title,
    message: baseCopy.message,
    childSafeMessage: baseCopy.childSafeMessage,
    icon: baseCopy.icon,
    primaryAction: 'take_break',
    secondaryAction: 'keep_playing',
    optionalAction: 'remind_me_later',
    snoozeMinutes,
    activeMinutes,
    cooldownWindowMinutes: defaults.cooldownSuggestionMinutesMin,
    isSnoozed: snoozeRemainingMinutes > 0,
    snoozeRemainingMinutes,
    shouldSuggestBreak: false,
    shouldSuggestCooldown: false,
    shouldSuggestCalmMode: false,
  });

  if (isInBreakState(input.breakStatus)) {
    return baseResult('in_break');
  }

  if (isReminderAlreadyVisible(input.reminderStatus)) {
    return baseResult('already_visible');
  }

  if (snoozeRemainingMinutes > 0) {
    return baseResult('snoozed');
  }

  if (
    wasReminderRecentlyShown({
      lastReminderShownAt: input.lastReminderShownAt,
      now,
      defaults,
    })
  ) {
    return baseResult('recently_shown');
  }

  if (activeMinutes < defaults.softReminderMinutes) {
    return baseResult('not_enough_active_time');
  }

  const reminderType = chooseReminderType({
    activeTimeSeconds: input.activeTimeSeconds,
    repeatedReminderCount: input.repeatedReminderCount,
    xpEfficiencyStatus: input.xpEfficiencyStatus,
    calmModeStatus: input.calmModeStatus,
    defaults,
  });

  const reminderLevel = getReminderLevel({
    activeTimeSeconds: input.activeTimeSeconds,
    reminderType,
    xpEfficiencyStatus: input.xpEfficiencyStatus,
    defaults,
  });

  let reason: HealthyPlayReminderRuleReason = 'soft_reminder';

  if (reminderLevel === 'cooldown') {
    reason = 'cooldown';
  } else if (reminderType === 'calm_focus') {
    reason = 'calm_mode';
  } else if (reminderType === 'xp_efficiency') {
    reason = 'xp_efficiency';
  } else if (reminderLevel === 'break_suggestion') {
    reason = 'break_suggestion';
  }

  const copy = getReminderCopy(reminderType);
  const actions = buildReminderActions({
    reminderType,
    reminderLevel,
  });

  return {
    shouldShowReminder: true,
    shouldQueueReminder: true,

    reminderType,
    reminderLevel,
    reason,

    title:
      reminderLevel === 'break_suggestion'
        ? 'Good time for a break'
        : reminderLevel === 'cooldown'
          ? 'Try something different?'
          : copy.title,
    message:
      reminderLevel === 'break_suggestion'
        ? 'You have been learning for a while. A quick break can help your rhythm.'
        : reminderLevel === 'cooldown'
          ? 'You can keep playing, return to Skills, or try something else later.'
          : copy.message,
    childSafeMessage:
      reminderLevel === 'break_suggestion'
        ? 'Stretch, sip water, or rest your eyes before you keep going.'
        : reminderLevel === 'cooldown'
          ? 'You practiced a lot. You can choose another activity or take a break.'
          : copy.childSafeMessage,
    icon:
      reminderLevel === 'break_suggestion'
        ? '🌿'
        : reminderLevel === 'cooldown'
          ? '🧭'
          : copy.icon,

    primaryAction: actions.primaryAction,
    secondaryAction: actions.secondaryAction,
    optionalAction: actions.optionalAction,

    snoozeMinutes,
    activeMinutes,
    cooldownWindowMinutes: defaults.cooldownSuggestionMinutesMin,

    isSnoozed: false,
    snoozeRemainingMinutes: 0,

    shouldSuggestBreak:
      reminderLevel === 'break_suggestion' ||
      reminderType === 'xp_efficiency' ||
      input.xpEfficiencyStatus === 'gentle_slowdown' ||
      input.xpEfficiencyStatus === 'long_session_slowdown' ||
      input.xpEfficiencyStatus === 'extended_session',

    shouldSuggestCooldown: reminderLevel === 'cooldown' || reminderType === 'cooldown',

    shouldSuggestCalmMode:
      reminderType === 'calm_focus' ||
      (input.calmModeStatus !== 'active' &&
        activeMinutes >= defaults.calmModeSuggestionMinutes),
  };
}

export function buildQueuedReminderState<TState extends object>(
  state: TState,
  reminder: HealthyPlayReminderRuleResult,
  now = new Date(),
): TState & {
  reminderStatus: HealthyPlayReminderStatus;
  reminderType?: HealthyPlayReminderType;
  reminderLevel?: HealthyPlayReminderLevel;
  repeatedReminderCount: number;
  updatedAt: string;
} {
  const repeatedReminderCount =
    typeof (state as { repeatedReminderCount?: unknown }).repeatedReminderCount ===
    'number'
      ? ((state as { repeatedReminderCount: number }).repeatedReminderCount ?? 0)
      : 0;

  return {
    ...state,
    reminderStatus: reminder.shouldQueueReminder ? 'queued' : 'idle',
    reminderType: reminder.reminderType,
    reminderLevel: reminder.reminderLevel,
    repeatedReminderCount: reminder.shouldQueueReminder
      ? repeatedReminderCount + 1
      : repeatedReminderCount,
    updatedAt: now.toISOString(),
  };
}

export function buildVisibleReminderState<TState extends object>(
  state: TState,
  now = new Date(),
): TState & {
  reminderStatus: HealthyPlayReminderStatus;
  lastReminderShownAt: string;
  updatedAt: string;
} {
  return {
    ...state,
    reminderStatus: 'visible',
    lastReminderShownAt: now.toISOString(),
    updatedAt: now.toISOString(),
  };
}

export function buildDismissedReminderState<TState extends object>(
  state: TState,
  now = new Date(),
): TState & {
  reminderStatus: HealthyPlayReminderStatus;
  reminderType: undefined;
  reminderLevel: undefined;
  updatedAt: string;
} {
  return {
    ...state,
    reminderStatus: 'dismissed',
    reminderType: undefined,
    reminderLevel: undefined,
    updatedAt: now.toISOString(),
  };
}

export function buildSnoozedReminderState<TState extends object>(
  state: TState,
  options?: {
    snoozeMinutes?: number;
    gradeBand?: HealthyPlayGradeBand;
    now?: Date;
    defaults?: Partial<HealthyPlayReminderRulesDefaults>;
  },
): TState & {
  reminderStatus: HealthyPlayReminderStatus;
  reminderSnoozedUntil: string;
  reminderType: undefined;
  reminderLevel: undefined;
  updatedAt: string;
} {
  const now = options?.now ?? new Date();

  return {
    ...state,
    reminderStatus: 'snoozed',
    reminderSnoozedUntil: buildSnoozedUntil({
      snoozeMinutes: options?.snoozeMinutes,
      gradeBand: options?.gradeBand,
      now,
      defaults: options?.defaults,
    }),
    reminderType: undefined,
    reminderLevel: undefined,
    updatedAt: now.toISOString(),
  };
}

export function validateReminderRulesDefaults(
  defaults: HealthyPlayReminderRulesDefaults,
): {
  valid: boolean;
  issues: string[];
} {
  const issues: string[] = [];

  if (defaults.softReminderMinutes <= 0) {
    issues.push('softReminderMinutes must be greater than 0.');
  }

  if (defaults.breakSuggestionMinutes <= defaults.softReminderMinutes) {
    issues.push('breakSuggestionMinutes must be greater than softReminderMinutes.');
  }

  if (defaults.cooldownSuggestionMinutesMin <= defaults.breakSuggestionMinutes) {
    issues.push(
      'cooldownSuggestionMinutesMin must be greater than breakSuggestionMinutes.',
    );
  }

  if (
    defaults.cooldownSuggestionMinutesMax < defaults.cooldownSuggestionMinutesMin
  ) {
    issues.push(
      'cooldownSuggestionMinutesMax must be greater than or equal to cooldownSuggestionMinutesMin.',
    );
  }

  if (defaults.calmModeSuggestionMinutes <= 0) {
    issues.push('calmModeSuggestionMinutes must be greater than 0.');
  }

  if (defaults.repeatedReminderCooldownMinutes < 0) {
    issues.push('repeatedReminderCooldownMinutes must be 0 or greater.');
  }

  Object.entries(defaults.snoozeMinutesByGradeBand).forEach(([gradeBand, value]) => {
    if (value <= 0) {
      issues.push(`snoozeMinutesByGradeBand.${gradeBand} must be greater than 0.`);
    }
  });

  return {
    valid: issues.length === 0,
    issues,
  };
}
