/**
 * /lib/healthy-play/moduleBalance.ts
 *
 * Shared Healthy Play module-balance helpers.
 *
 * Initial scope:
 * - /skills games only
 * - variety suggestions across Skills games
 * - cooldown recommendations
 * - no hard lockouts
 * - no rankings / leaderboards / public comparison
 * - no punishment for preferred games
 *
 * This file is framework-safe and contains no React code.
 *
 * Asset root:
 * /assets/skills/shared/healthy-play/
 */

export type HealthyPlayModuleKey = 'skills';

export type HealthyPlaySkillGameCategory =
  | 'typing'
  | 'mouse'
  | 'tracking'
  | 'clicking'
  | 'drag_drop'
  | 'puzzle'
  | 'coding_support'
  | 'mixed'
  | 'calm';

export type HealthyPlayModuleBalanceReason =
  | 'none'
  | 'long_session'
  | 'same_game_repetition'
  | 'same_category_repetition'
  | 'cooldown_window'
  | 'low_variety'
  | 'calm_recommended'
  | 'break_first';

export type HealthyPlayModuleBalanceAction =
  | 'keep_playing'
  | 'take_break'
  | 'try_something_else'
  | 'return_to_skills'
  | 'try_calm_activity'
  | 'resume_after_break';

export type HealthyPlayModuleBalanceDefaults = {
  longSessionMinutes: number;
  cooldownSuggestionMinutes: number;
  sameGameRepeatLimit: number;
  sameCategoryRepeatLimit: number;
  lowVarietyWindowSize: number;
  calmSuggestionMinutes: number;
  breakBeforeSwitchMinutes: number;
};

export type HealthyPlaySkillGameProfile = {
  gameKey: string;
  displayName: string;
  category: HealthyPlaySkillGameCategory;
  description?: string;
  route?: string;
  isCalmActivity?: boolean;
  isAvailable?: boolean;
  minGradeBand?: 'K_1' | 'GRADE_2_3' | 'GRADE_4_5';
  maxGradeBand?: 'K_1' | 'GRADE_2_3' | 'GRADE_4_5';
};

export type HealthyPlayGameUsageEntry = {
  gameKey: string;
  category?: HealthyPlaySkillGameCategory;
  activeSeconds: number;
  startedAt?: string;
  endedAt?: string;
};

export type HealthyPlayModuleBalanceInput = {
  currentModule?: HealthyPlayModuleKey;
  currentGameKey?: string;
  currentCategory?: HealthyPlaySkillGameCategory;

  activeTimeSeconds: number;
  currentGameActiveSeconds?: number;
  breakCount?: number;
  lastBreakAt?: string;

  recentGames?: HealthyPlayGameUsageEntry[];
  availableGames?: HealthyPlaySkillGameProfile[];

  calmModeStatus?: 'off' | 'suggested' | 'active';
  xpEfficiencyStatus?:
    | 'normal'
    | 'gentle_slowdown'
    | 'long_session_slowdown'
    | 'extended_session'
    | 'restored_after_break';

  defaults?: Partial<HealthyPlayModuleBalanceDefaults>;
};

export type HealthyPlayModuleBalanceResult = {
  shouldSuggestSwitch: boolean;
  shouldSuggestBreakFirst: boolean;
  shouldSuggestCalmActivity: boolean;
  shouldReturnToSkills: boolean;

  reason: HealthyPlayModuleBalanceReason;
  primaryAction: HealthyPlayModuleBalanceAction;
  secondaryAction: HealthyPlayModuleBalanceAction;
  optionalAction?: HealthyPlayModuleBalanceAction;

  title: string;
  message: string;
  childSafeMessage: string;
  icon: string;

  activeMinutes: number;
  currentGameActiveMinutes: number;
  sameGameRepeatCount: number;
  sameCategoryRepeatCount: number;
  varietyScore: number;

  recommendedGames: HealthyPlaySkillGameProfile[];
  recommendedGameKeys: string[];

  guardrails: typeof HEALTHY_PLAY_MODULE_BALANCE_GUARDRAILS;
};

export const HEALTHY_PLAY_MODULE_BALANCE_DEFAULTS: HealthyPlayModuleBalanceDefaults = {
  longSessionMinutes: 45,
  cooldownSuggestionMinutes: 60,
  sameGameRepeatLimit: 3,
  sameCategoryRepeatLimit: 4,
  lowVarietyWindowSize: 5,
  calmSuggestionMinutes: 30,
  breakBeforeSwitchMinutes: 45,
};

export const HEALTHY_PLAY_MODULE_BALANCE_GUARDRAILS = {
  noHardLockout: true,
  noPunishmentForPreferredGame: true,
  noLeaderboard: true,
  noRanking: true,
  noPublicComparison: true,
  noShameLanguage: true,
  noCurrency: true,
  preserveGameStateBeforeSwitch: true,
  returnToSkillsOnlyForInitialScope: true,
  suggestionsOnly: true,
} as const;

export const DEFAULT_SKILLS_GAME_PROFILES: HealthyPlaySkillGameProfile[] = [
  {
    gameKey: 'keyboard_coach',
    displayName: 'Keyboard Coach',
    category: 'typing',
    description: 'Practice keyboard location, typing rhythm, and accuracy.',
    route: '/skills/keyboard-coach',
    isAvailable: true,
  },
  {
    gameKey: 'word_storm',
    displayName: 'Word Storm',
    category: 'typing',
    description: 'Practice typing words with speed and focus.',
    route: '/skills/word-storm',
    isAvailable: true,
  },
  {
    gameKey: 'keyboard_expedition',
    displayName: 'Keyboard Expedition',
    category: 'typing',
    description: 'Explore keyboard practice through an adventure map.',
    route: '/skills/keyboard-expedition',
    isAvailable: true,
  },
  {
    gameKey: 'target_tracker_adventure',
    displayName: 'Target Tracker Adventure',
    category: 'tracking',
    description: 'Practice pointer tracking and visual focus.',
    route: '/skills/target-tracker-adventure',
    isAvailable: true,
  },
  {
    gameKey: 'galaxy_click_command',
    displayName: 'Galaxy Click Command',
    category: 'clicking',
    description: 'Practice accurate clicking and reaction timing.',
    route: '/skills/galaxy-click-command',
    isAvailable: true,
  },
  {
    gameKey: 'bug_trail_maze',
    displayName: 'Bug Trail Maze',
    category: 'mouse',
    description: 'Practice mouse movement and path control.',
    route: '/skills/bug-trail-maze',
    isAvailable: true,
  },
  {
    gameKey: 'memory_match',
    displayName: 'Memory Match',
    category: 'puzzle',
    description: 'Practice memory, pattern recognition, and attention.',
    route: '/skills/memory-match',
    isAvailable: true,
  },
  {
    gameKey: 'precision_painter',
    displayName: 'Precision Painter',
    category: 'drag_drop',
    description: 'Practice careful movement and precision placement.',
    route: '/skills/precision-painter',
    isAvailable: true,
  },
  {
    gameKey: 'healthy_play_break',
    displayName: 'Healthy Break',
    category: 'calm',
    description: 'Stretch, rest your eyes, breathe, or reset calmly.',
    route: '/skills',
    isCalmActivity: true,
    isAvailable: true,
  },
];

function mergeDefaults(
  defaults?: Partial<HealthyPlayModuleBalanceDefaults>,
): HealthyPlayModuleBalanceDefaults {
  return {
    ...HEALTHY_PLAY_MODULE_BALANCE_DEFAULTS,
    ...defaults,
  };
}

function secondsToMinutes(seconds: number) {
  return Math.max(0, seconds / 60);
}

function unique<T>(items: T[]) {
  return Array.from(new Set(items));
}

function getAvailableGames(
  games?: HealthyPlaySkillGameProfile[],
): HealthyPlaySkillGameProfile[] {
  const source = games && games.length > 0 ? games : DEFAULT_SKILLS_GAME_PROFILES;

  return source.filter((game) => game.isAvailable !== false);
}

export function getCurrentGameProfile(options: {
  currentGameKey?: string;
  availableGames?: HealthyPlaySkillGameProfile[];
}) {
  if (!options.currentGameKey) return undefined;

  return getAvailableGames(options.availableGames).find(
    (game) => game.gameKey === options.currentGameKey,
  );
}

export function getRecentGamesWindow(
  recentGames: HealthyPlayGameUsageEntry[] = [],
  windowSize: number,
) {
  return recentGames.slice(Math.max(0, recentGames.length - windowSize));
}

export function countSameGameRepeats(options: {
  currentGameKey?: string;
  recentGames?: HealthyPlayGameUsageEntry[];
}) {
  if (!options.currentGameKey) return 0;

  return (options.recentGames ?? []).filter(
    (entry) => entry.gameKey === options.currentGameKey,
  ).length;
}

export function countSameCategoryRepeats(options: {
  currentCategory?: HealthyPlaySkillGameCategory;
  currentGameKey?: string;
  recentGames?: HealthyPlayGameUsageEntry[];
  availableGames?: HealthyPlaySkillGameProfile[];
}) {
  const availableGames = getAvailableGames(options.availableGames);
  const currentCategory =
    options.currentCategory ??
    availableGames.find((game) => game.gameKey === options.currentGameKey)
      ?.category;

  if (!currentCategory) return 0;

  return (options.recentGames ?? []).filter((entry) => {
    const category =
      entry.category ??
      availableGames.find((game) => game.gameKey === entry.gameKey)?.category;

    return category === currentCategory;
  }).length;
}

export function calculateVarietyScore(options: {
  recentGames?: HealthyPlayGameUsageEntry[];
  availableGames?: HealthyPlaySkillGameProfile[];
  windowSize?: number;
}) {
  const availableGames = getAvailableGames(options.availableGames);
  const windowSize =
    options.windowSize ?? HEALTHY_PLAY_MODULE_BALANCE_DEFAULTS.lowVarietyWindowSize;
  const recentWindow = getRecentGamesWindow(options.recentGames ?? [], windowSize);

  if (recentWindow.length === 0) return 1;

  const categories = recentWindow.map((entry) => {
    return (
      entry.category ??
      availableGames.find((game) => game.gameKey === entry.gameKey)?.category ??
      'mixed'
    );
  });

  const uniqueCategories = unique(categories);

  return Math.max(0, Math.min(1, uniqueCategories.length / recentWindow.length));
}

export function getRecommendedSkillGames(options: {
  currentGameKey?: string;
  currentCategory?: HealthyPlaySkillGameCategory;
  recentGames?: HealthyPlayGameUsageEntry[];
  availableGames?: HealthyPlaySkillGameProfile[];
  preferCalm?: boolean;
  limit?: number;
}): HealthyPlaySkillGameProfile[] {
  const limit = Math.max(1, options.limit ?? 3);
  const availableGames = getAvailableGames(options.availableGames);
  const recentGameKeys = new Set((options.recentGames ?? []).map((entry) => entry.gameKey));

  const currentProfile = getCurrentGameProfile({
    currentGameKey: options.currentGameKey,
    availableGames,
  });

  const currentCategory = options.currentCategory ?? currentProfile?.category;

  const candidates = availableGames.filter((game) => {
    if (game.gameKey === options.currentGameKey) return false;

    if (options.preferCalm) {
      return game.isCalmActivity || game.category === 'calm';
    }

    return true;
  });

  const scored = candidates.map((game) => {
    let score = 0;

    if (game.category !== currentCategory) score += 3;
    if (!recentGameKeys.has(game.gameKey)) score += 2;
    if (game.isCalmActivity) score += options.preferCalm ? 4 : 0;
    if (game.category === 'mixed') score += 1;

    return { game, score };
  });

  return scored
    .sort((a, b) => b.score - a.score || a.game.displayName.localeCompare(b.game.displayName))
    .slice(0, limit)
    .map((item) => item.game);
}

export function getModuleBalanceCopy(reason: HealthyPlayModuleBalanceReason): {
  title: string;
  message: string;
  childSafeMessage: string;
  icon: string;
} {
  switch (reason) {
    case 'long_session':
      return {
        title: 'You practiced for a while',
        message: 'Trying another Skills activity can help keep learning fresh.',
        childSafeMessage: 'Want to try a different activity for a little while?',
        icon: '🧭',
      };
    case 'same_game_repetition':
      return {
        title: 'Try a new challenge?',
        message: 'You have played this Skills game several times. Variety can help.',
        childSafeMessage: 'You can keep playing or try something new.',
        icon: '🎮',
      };
    case 'same_category_repetition':
      return {
        title: 'Try a different skill?',
        message: 'You have practiced the same type of skill several times.',
        childSafeMessage: 'Try another kind of Skills game to mix things up.',
        icon: '🧩',
      };
    case 'cooldown_window':
      return {
        title: 'Time for variety',
        message: 'You are in a longer session. A break or another activity may help.',
        childSafeMessage: 'You practiced a lot. A break or new activity can help.',
        icon: '🌿',
      };
    case 'low_variety':
      return {
        title: 'Add some variety?',
        message: 'A different Skills game can help balance practice.',
        childSafeMessage: 'Want to try a different kind of game?',
        icon: '✨',
      };
    case 'calm_recommended':
      return {
        title: 'Try something calmer?',
        message: 'A calmer activity can help after a longer or busy session.',
        childSafeMessage: 'Want to try a calmer activity?',
        icon: '🌙',
      };
    case 'break_first':
      return {
        title: 'Break first?',
        message: 'A quick break can help before switching activities.',
        childSafeMessage: 'Stretch, sip water, or rest your eyes before you choose.',
        icon: '💧',
      };
    case 'none':
    default:
      return {
        title: 'Healthy balance',
        message: 'Your Skills practice looks balanced.',
        childSafeMessage: 'Keep learning at your pace.',
        icon: '🌱',
      };
  }
}

export function buildModuleBalanceActions(reason: HealthyPlayModuleBalanceReason): {
  primaryAction: HealthyPlayModuleBalanceAction;
  secondaryAction: HealthyPlayModuleBalanceAction;
  optionalAction?: HealthyPlayModuleBalanceAction;
} {
  switch (reason) {
    case 'break_first':
      return {
        primaryAction: 'take_break',
        secondaryAction: 'try_something_else',
        optionalAction: 'keep_playing',
      };
    case 'calm_recommended':
      return {
        primaryAction: 'try_calm_activity',
        secondaryAction: 'keep_playing',
        optionalAction: 'return_to_skills',
      };
    case 'cooldown_window':
    case 'long_session':
    case 'same_game_repetition':
    case 'same_category_repetition':
    case 'low_variety':
      return {
        primaryAction: 'try_something_else',
        secondaryAction: 'keep_playing',
        optionalAction: 'take_break',
      };
    case 'none':
    default:
      return {
        primaryAction: 'keep_playing',
        secondaryAction: 'return_to_skills',
      };
  }
}

export function evaluateModuleBalance(
  input: HealthyPlayModuleBalanceInput,
): HealthyPlayModuleBalanceResult {
  const defaults = mergeDefaults(input.defaults);
  const activeMinutes = secondsToMinutes(input.activeTimeSeconds);
  const currentGameActiveMinutes = secondsToMinutes(
    input.currentGameActiveSeconds ?? input.activeTimeSeconds,
  );

  const availableGames = getAvailableGames(input.availableGames);
  const recentWindow = getRecentGamesWindow(
    input.recentGames ?? [],
    defaults.lowVarietyWindowSize,
  );

  const currentProfile = getCurrentGameProfile({
    currentGameKey: input.currentGameKey,
    availableGames,
  });

  const currentCategory = input.currentCategory ?? currentProfile?.category;

  const sameGameRepeatCount = countSameGameRepeats({
    currentGameKey: input.currentGameKey,
    recentGames: recentWindow,
  });

  const sameCategoryRepeatCount = countSameCategoryRepeats({
    currentCategory,
    currentGameKey: input.currentGameKey,
    recentGames: recentWindow,
    availableGames,
  });

  const varietyScore = calculateVarietyScore({
    recentGames: recentWindow,
    availableGames,
    windowSize: defaults.lowVarietyWindowSize,
  });

  let reason: HealthyPlayModuleBalanceReason = 'none';

  if (
    activeMinutes >= defaults.breakBeforeSwitchMinutes &&
    (input.breakCount ?? 0) === 0
  ) {
    reason = 'break_first';
  } else if (
    input.xpEfficiencyStatus === 'extended_session' ||
    activeMinutes >= defaults.cooldownSuggestionMinutes
  ) {
    reason = 'cooldown_window';
  } else if (
    activeMinutes >= defaults.calmSuggestionMinutes &&
    input.calmModeStatus !== 'active'
  ) {
    reason = 'calm_recommended';
  } else if (currentGameActiveMinutes >= defaults.longSessionMinutes) {
    reason = 'long_session';
  } else if (sameGameRepeatCount >= defaults.sameGameRepeatLimit) {
    reason = 'same_game_repetition';
  } else if (sameCategoryRepeatCount >= defaults.sameCategoryRepeatLimit) {
    reason = 'same_category_repetition';
  } else if (
    recentWindow.length >= defaults.lowVarietyWindowSize &&
    varietyScore <= 0.4
  ) {
    reason = 'low_variety';
  }

  const shouldSuggestCalmActivity = reason === 'calm_recommended';
  const shouldSuggestBreakFirst = reason === 'break_first';
  const shouldSuggestSwitch =
    reason !== 'none' && reason !== 'break_first';

  const recommendedGames = getRecommendedSkillGames({
    currentGameKey: input.currentGameKey,
    currentCategory,
    recentGames: recentWindow,
    availableGames,
    preferCalm: shouldSuggestCalmActivity,
    limit: 3,
  });

  const copy = getModuleBalanceCopy(reason);
  const actions = buildModuleBalanceActions(reason);

  return {
    shouldSuggestSwitch,
    shouldSuggestBreakFirst,
    shouldSuggestCalmActivity,
    shouldReturnToSkills: reason === 'cooldown_window',

    reason,
    primaryAction: actions.primaryAction,
    secondaryAction: actions.secondaryAction,
    optionalAction: actions.optionalAction,

    title: copy.title,
    message: copy.message,
    childSafeMessage: copy.childSafeMessage,
    icon: copy.icon,

    activeMinutes,
    currentGameActiveMinutes,
    sameGameRepeatCount,
    sameCategoryRepeatCount,
    varietyScore,

    recommendedGames,
    recommendedGameKeys: recommendedGames.map((game) => game.gameKey),

    guardrails: HEALTHY_PLAY_MODULE_BALANCE_GUARDRAILS,
  };
}

export function buildGameUsageEntry(options: {
  gameKey: string;
  category?: HealthyPlaySkillGameCategory;
  activeSeconds?: number;
  startedAt?: string;
  endedAt?: string;
}): HealthyPlayGameUsageEntry {
  return {
    gameKey: options.gameKey,
    category: options.category,
    activeSeconds: Math.max(0, Math.round(options.activeSeconds ?? 0)),
    startedAt: options.startedAt,
    endedAt: options.endedAt ?? new Date().toISOString(),
  };
}

export function appendGameUsageEntry(options: {
  recentGames?: HealthyPlayGameUsageEntry[];
  entry: HealthyPlayGameUsageEntry;
  maxEntries?: number;
}) {
  const maxEntries = Math.max(1, options.maxEntries ?? 20);
  const next = [...(options.recentGames ?? []), options.entry];

  return next.slice(Math.max(0, next.length - maxEntries));
}

export function getModuleBalanceActionLabel(action: HealthyPlayModuleBalanceAction) {
  switch (action) {
    case 'take_break':
      return 'Take a Break';
    case 'try_something_else':
      return 'Try Something Else';
    case 'return_to_skills':
      return 'Return to Skills Page';
    case 'try_calm_activity':
      return 'Try a Calm Activity';
    case 'resume_after_break':
      return 'Resume After Break';
    case 'keep_playing':
    default:
      return 'Keep Playing';
  }
}

export function validateModuleBalanceDefaults(
  defaults: HealthyPlayModuleBalanceDefaults,
): {
  valid: boolean;
  issues: string[];
} {
  const issues: string[] = [];

  if (defaults.longSessionMinutes <= 0) {
    issues.push('longSessionMinutes must be greater than 0.');
  }

  if (defaults.cooldownSuggestionMinutes <= defaults.longSessionMinutes) {
    issues.push(
      'cooldownSuggestionMinutes should be greater than longSessionMinutes.',
    );
  }

  if (defaults.sameGameRepeatLimit <= 0) {
    issues.push('sameGameRepeatLimit must be greater than 0.');
  }

  if (defaults.sameCategoryRepeatLimit <= 0) {
    issues.push('sameCategoryRepeatLimit must be greater than 0.');
  }

  if (defaults.lowVarietyWindowSize <= 0) {
    issues.push('lowVarietyWindowSize must be greater than 0.');
  }

  if (defaults.calmSuggestionMinutes <= 0) {
    issues.push('calmSuggestionMinutes must be greater than 0.');
  }

  if (defaults.breakBeforeSwitchMinutes <= 0) {
    issues.push('breakBeforeSwitchMinutes must be greater than 0.');
  }

  return {
    valid: issues.length === 0,
    issues,
  };
}
