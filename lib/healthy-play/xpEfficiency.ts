/**
 * /lib/healthy-play/xpEfficiency.ts
 *
 * Shared Healthy Play XP efficiency helpers.
 *
 * Initial scope:
 * - /skills games only
 * - future-XP-only efficiency calculation
 * - break restoration support
 * - long-session slowdown messaging
 * - no removal of earned XP
 * - no currency / shop / wallet / leaderboard framing
 *
 * This file is framework-safe and contains no React code.
 *
 * Asset root:
 * /assets/skills/shared/healthy-play/
 */

export type HealthyPlayXPEfficiencyStatus =
  | 'normal'
  | 'gentle_slowdown'
  | 'long_session_slowdown'
  | 'extended_session'
  | 'restored_after_break';

export type HealthyPlayXPTier =
  | 'healthy_rhythm'
  | 'gentle_slowdown'
  | 'long_session_slowdown'
  | 'extended_session'
  | 'restored_after_break';

export type HealthyPlayXPEfficiencyDefaults = {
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
  breakRestore: {
    enabled: boolean;
    multiplier: number;
  };
};

export type HealthyPlayXPEfficiencyInput = {
  baseXP: number;
  activeTimeSeconds: number;
  breakRecentlyCompleted?: boolean;
  enabled?: boolean;
  defaults?: HealthyPlayXPEfficiencyDefaults;
};

export type HealthyPlayXPEfficiencyResult = {
  baseXP: number;
  finalXPAward: number;
  activeMinutes: number;

  xpTier: HealthyPlayXPTier;
  xpEfficiencyStatus: HealthyPlayXPEfficiencyStatus;
  xpEfficiencyMultiplier: number;

  alreadyEarnedXPSafe: true;
  appliesToFutureXPOnly: true;

  shouldSuggestBreak: boolean;
  shouldSuggestCooldown: boolean;
  shouldRestoreAfterBreak: boolean;

  label: string;
  message: string;
  childSafeMessage: string;
  developerReason: string;
};

export type HealthyPlayXPAwardLedgerEntry = {
  id: string;
  gameKey?: string;
  baseXP: number;
  finalXPAward: number;
  xpEfficiencyMultiplier: number;
  xpEfficiencyStatus: HealthyPlayXPEfficiencyStatus;
  awardedAt: string;
  reason?: string;
};

export const HEALTHY_PLAY_XP_EFFICIENCY_DEFAULTS: HealthyPlayXPEfficiencyDefaults = {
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
  breakRestore: {
    enabled: true,
    multiplier: 1,
  },
};

export const HEALTHY_PLAY_XP_GUARDRAILS = {
  noCurrency: true,
  noCoins: true,
  noGems: true,
  noWallet: true,
  noShop: true,
  noLeaderboard: true,
  noRanking: true,
  noPublicComparison: true,
  doNotRemoveEarnedXP: true,
  futureXPOnly: true,
} as const;

function clampNumber(value: number, min: number, max: number) {
  if (!Number.isFinite(value)) return min;
  return Math.max(min, Math.min(max, value));
}

function normalizeBaseXP(baseXP: number) {
  return Math.max(0, Math.round(baseXP));
}

export function secondsToActiveMinutes(activeTimeSeconds: number) {
  return Math.max(0, activeTimeSeconds / 60);
}

export function roundXPAward(value: number) {
  return Math.max(0, Math.round(value));
}

export function getXPTierFromStatus(
  status: HealthyPlayXPEfficiencyStatus,
): HealthyPlayXPTier {
  switch (status) {
    case 'gentle_slowdown':
      return 'gentle_slowdown';
    case 'long_session_slowdown':
      return 'long_session_slowdown';
    case 'extended_session':
      return 'extended_session';
    case 'restored_after_break':
      return 'restored_after_break';
    case 'normal':
    default:
      return 'healthy_rhythm';
  }
}

export function getXPStatusFromTier(
  tier: HealthyPlayXPTier,
): HealthyPlayXPEfficiencyStatus {
  switch (tier) {
    case 'gentle_slowdown':
      return 'gentle_slowdown';
    case 'long_session_slowdown':
      return 'long_session_slowdown';
    case 'extended_session':
      return 'extended_session';
    case 'restored_after_break':
      return 'restored_after_break';
    case 'healthy_rhythm':
    default:
      return 'normal';
  }
}

export function getXPEfficiencyLabel(status: HealthyPlayXPEfficiencyStatus) {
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

export function getXPEfficiencyMessage(status: HealthyPlayXPEfficiencyStatus) {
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

export function getChildSafeXPEfficiencyMessage(
  status: HealthyPlayXPEfficiencyStatus,
) {
  switch (status) {
    case 'gentle_slowdown':
      return 'You are doing great. A quick break can help your brain stay ready.';
    case 'long_session_slowdown':
      return 'You have been learning for a while. Want to stretch or rest your eyes?';
    case 'extended_session':
      return 'You practiced a lot today. Trying something different can help.';
    case 'restored_after_break':
      return 'Nice break. You are ready to keep learning.';
    case 'normal':
    default:
      return 'Nice work. Keep learning at your pace.';
  }
}

export function getDeveloperReason(status: HealthyPlayXPEfficiencyStatus) {
  switch (status) {
    case 'gentle_slowdown':
      return 'Active time crossed the healthy-rhythm threshold; apply first gentle multiplier to future XP.';
    case 'long_session_slowdown':
      return 'Active time crossed long-session threshold; apply stronger future XP efficiency slowdown.';
    case 'extended_session':
      return 'Active time crossed extended-session threshold; apply minimum future XP efficiency multiplier.';
    case 'restored_after_break':
      return 'Break restoration is active; restore future XP efficiency multiplier.';
    case 'normal':
    default:
      return 'Active time is within healthy-rhythm tier; award full future XP.';
  }
}

export function evaluateXPEfficiencyTier(options: {
  activeTimeSeconds: number;
  breakRecentlyCompleted?: boolean;
  enabled?: boolean;
  defaults?: HealthyPlayXPEfficiencyDefaults;
}): {
  xpTier: HealthyPlayXPTier;
  xpEfficiencyStatus: HealthyPlayXPEfficiencyStatus;
  xpEfficiencyMultiplier: number;
} {
  const defaults = options.defaults ?? HEALTHY_PLAY_XP_EFFICIENCY_DEFAULTS;
  const enabled = options.enabled ?? true;

  if (!enabled) {
    return {
      xpTier: 'healthy_rhythm',
      xpEfficiencyStatus: 'normal',
      xpEfficiencyMultiplier: 1,
    };
  }

  if (options.breakRecentlyCompleted && defaults.breakRestore.enabled) {
    return {
      xpTier: 'restored_after_break',
      xpEfficiencyStatus: 'restored_after_break',
      xpEfficiencyMultiplier: defaults.breakRestore.multiplier,
    };
  }

  const activeMinutes = secondsToActiveMinutes(options.activeTimeSeconds);

  if (activeMinutes >= defaults.longSessionSlowdown.maxActiveMinutes) {
    return {
      xpTier: 'extended_session',
      xpEfficiencyStatus: 'extended_session',
      xpEfficiencyMultiplier: defaults.extendedSession.multiplierMin,
    };
  }

  if (activeMinutes >= defaults.gentleSlowdown.maxActiveMinutes) {
    return {
      xpTier: 'long_session_slowdown',
      xpEfficiencyStatus: 'long_session_slowdown',
      xpEfficiencyMultiplier: defaults.longSessionSlowdown.multiplier,
    };
  }

  if (activeMinutes >= defaults.healthyRhythm.maxActiveMinutes) {
    return {
      xpTier: 'gentle_slowdown',
      xpEfficiencyStatus: 'gentle_slowdown',
      xpEfficiencyMultiplier: defaults.gentleSlowdown.multiplier,
    };
  }

  return {
    xpTier: 'healthy_rhythm',
    xpEfficiencyStatus: 'normal',
    xpEfficiencyMultiplier: defaults.healthyRhythm.multiplier,
  };
}

export function calculateXPEfficiency(
  input: HealthyPlayXPEfficiencyInput,
): HealthyPlayXPEfficiencyResult {
  const defaults = input.defaults ?? HEALTHY_PLAY_XP_EFFICIENCY_DEFAULTS;
  const enabled = input.enabled ?? true;
  const baseXP = normalizeBaseXP(input.baseXP);
  const activeMinutes = secondsToActiveMinutes(input.activeTimeSeconds);

  const tier = evaluateXPEfficiencyTier({
    activeTimeSeconds: input.activeTimeSeconds,
    breakRecentlyCompleted: input.breakRecentlyCompleted,
    enabled,
    defaults,
  });

  const multiplier = clampNumber(tier.xpEfficiencyMultiplier, 0, 1);
  const finalXPAward = roundXPAward(baseXP * multiplier);

  const shouldSuggestBreak =
    tier.xpEfficiencyStatus === 'gentle_slowdown' ||
    tier.xpEfficiencyStatus === 'long_session_slowdown' ||
    tier.xpEfficiencyStatus === 'extended_session';

  const shouldSuggestCooldown =
    tier.xpEfficiencyStatus === 'extended_session' ||
    activeMinutes >= defaults.longSessionSlowdown.maxActiveMinutes;

  const shouldRestoreAfterBreak = shouldSuggestBreak && defaults.breakRestore.enabled;

  return {
    baseXP,
    finalXPAward,
    activeMinutes,

    xpTier: tier.xpTier,
    xpEfficiencyStatus: tier.xpEfficiencyStatus,
    xpEfficiencyMultiplier: multiplier,

    alreadyEarnedXPSafe: true,
    appliesToFutureXPOnly: true,

    shouldSuggestBreak,
    shouldSuggestCooldown,
    shouldRestoreAfterBreak,

    label: getXPEfficiencyLabel(tier.xpEfficiencyStatus),
    message: getXPEfficiencyMessage(tier.xpEfficiencyStatus),
    childSafeMessage: getChildSafeXPEfficiencyMessage(tier.xpEfficiencyStatus),
    developerReason: getDeveloperReason(tier.xpEfficiencyStatus),
  };
}

export function calculateBatchXPEfficiency(
  inputs: HealthyPlayXPEfficiencyInput[],
): HealthyPlayXPEfficiencyResult[] {
  return inputs.map((input) => calculateXPEfficiency(input));
}

export function calculateFinalXPAward(input: HealthyPlayXPEfficiencyInput) {
  return calculateXPEfficiency(input).finalXPAward;
}

export function formatXPEfficiencyPercent(multiplier: number) {
  return `${Math.round(clampNumber(multiplier, 0, 1) * 100)}%`;
}

export function getXPEfficiencyTierRangeLabel(
  tier: HealthyPlayXPTier,
  defaults: HealthyPlayXPEfficiencyDefaults = HEALTHY_PLAY_XP_EFFICIENCY_DEFAULTS,
) {
  switch (tier) {
    case 'healthy_rhythm':
      return `0-${defaults.healthyRhythm.maxActiveMinutes} minutes`;
    case 'gentle_slowdown':
      return `${defaults.healthyRhythm.maxActiveMinutes}-${defaults.gentleSlowdown.maxActiveMinutes} minutes`;
    case 'long_session_slowdown':
      return `${defaults.gentleSlowdown.maxActiveMinutes}-${defaults.longSessionSlowdown.maxActiveMinutes} minutes`;
    case 'extended_session':
      return `${defaults.longSessionSlowdown.maxActiveMinutes}+ minutes`;
    case 'restored_after_break':
      return 'After a healthy break';
    default:
      return 'Healthy Play';
  }
}

export function shouldShowBreakSuggestionForXP(
  result: Pick<HealthyPlayXPEfficiencyResult, 'shouldSuggestBreak'>,
) {
  return result.shouldSuggestBreak;
}

export function shouldShowCooldownSuggestionForXP(
  result: Pick<HealthyPlayXPEfficiencyResult, 'shouldSuggestCooldown'>,
) {
  return result.shouldSuggestCooldown;
}

export function buildXPAwardLedgerEntry(options: {
  gameKey?: string;
  baseXP: number;
  finalXPAward: number;
  xpEfficiencyMultiplier: number;
  xpEfficiencyStatus: HealthyPlayXPEfficiencyStatus;
  reason?: string;
  awardedAt?: string;
}): HealthyPlayXPAwardLedgerEntry {
  const randomPart =
    typeof crypto !== 'undefined' && 'randomUUID' in crypto
      ? crypto.randomUUID()
      : Math.random().toString(36).slice(2);

  return {
    id: `healthy-xp-${randomPart}`,
    gameKey: options.gameKey,
    baseXP: normalizeBaseXP(options.baseXP),
    finalXPAward: normalizeBaseXP(options.finalXPAward),
    xpEfficiencyMultiplier: clampNumber(options.xpEfficiencyMultiplier, 0, 1),
    xpEfficiencyStatus: options.xpEfficiencyStatus,
    awardedAt: options.awardedAt ?? new Date().toISOString(),
    reason: options.reason,
  };
}

export function buildXPAwardLedgerEntryFromResult(options: {
  result: HealthyPlayXPEfficiencyResult;
  gameKey?: string;
  reason?: string;
  awardedAt?: string;
}) {
  return buildXPAwardLedgerEntry({
    gameKey: options.gameKey,
    baseXP: options.result.baseXP,
    finalXPAward: options.result.finalXPAward,
    xpEfficiencyMultiplier: options.result.xpEfficiencyMultiplier,
    xpEfficiencyStatus: options.result.xpEfficiencyStatus,
    reason: options.reason,
    awardedAt: options.awardedAt,
  });
}

export function mergeXPEfficiencyDefaults(
  overrides?: Partial<HealthyPlayXPEfficiencyDefaults>,
): HealthyPlayXPEfficiencyDefaults {
  if (!overrides) return HEALTHY_PLAY_XP_EFFICIENCY_DEFAULTS;

  return {
    healthyRhythm: {
      ...HEALTHY_PLAY_XP_EFFICIENCY_DEFAULTS.healthyRhythm,
      ...overrides.healthyRhythm,
    },
    gentleSlowdown: {
      ...HEALTHY_PLAY_XP_EFFICIENCY_DEFAULTS.gentleSlowdown,
      ...overrides.gentleSlowdown,
    },
    longSessionSlowdown: {
      ...HEALTHY_PLAY_XP_EFFICIENCY_DEFAULTS.longSessionSlowdown,
      ...overrides.longSessionSlowdown,
    },
    extendedSession: {
      ...HEALTHY_PLAY_XP_EFFICIENCY_DEFAULTS.extendedSession,
      ...overrides.extendedSession,
    },
    breakRestore: {
      ...HEALTHY_PLAY_XP_EFFICIENCY_DEFAULTS.breakRestore,
      ...overrides.breakRestore,
    },
  };
}

export function validateXPEfficiencyDefaults(
  defaults: HealthyPlayXPEfficiencyDefaults,
): {
  valid: boolean;
  issues: string[];
} {
  const issues: string[] = [];

  if (defaults.healthyRhythm.maxActiveMinutes <= 0) {
    issues.push('healthyRhythm.maxActiveMinutes must be greater than 0.');
  }

  if (
    defaults.gentleSlowdown.maxActiveMinutes <=
    defaults.healthyRhythm.maxActiveMinutes
  ) {
    issues.push(
      'gentleSlowdown.maxActiveMinutes must be greater than healthyRhythm.maxActiveMinutes.',
    );
  }

  if (
    defaults.longSessionSlowdown.maxActiveMinutes <=
    defaults.gentleSlowdown.maxActiveMinutes
  ) {
    issues.push(
      'longSessionSlowdown.maxActiveMinutes must be greater than gentleSlowdown.maxActiveMinutes.',
    );
  }

  const multipliers = [
    ['healthyRhythm.multiplier', defaults.healthyRhythm.multiplier],
    ['gentleSlowdown.multiplier', defaults.gentleSlowdown.multiplier],
    ['longSessionSlowdown.multiplier', defaults.longSessionSlowdown.multiplier],
    ['extendedSession.multiplierMin', defaults.extendedSession.multiplierMin],
    ['extendedSession.multiplierMax', defaults.extendedSession.multiplierMax],
    ['breakRestore.multiplier', defaults.breakRestore.multiplier],
  ] as const;

  multipliers.forEach(([name, value]) => {
    if (value < 0 || value > 1) {
      issues.push(`${name} must be between 0 and 1.`);
    }
  });

  if (
    defaults.extendedSession.multiplierMin >
    defaults.extendedSession.multiplierMax
  ) {
    issues.push(
      'extendedSession.multiplierMin must be less than or equal to multiplierMax.',
    );
  }

  return {
    valid: issues.length === 0,
    issues,
  };
}