/**
 * /lib/healthy-play/accessibilityRules.ts
 *
 * Shared Healthy Play accessibility helpers.
 *
 * Initial scope:
 * - /skills games only
 * - child-facing accessibility preferences
 * - reduced motion handling
 * - high contrast handling
 * - larger text handling
 * - sound preference handling
 * - quiet breaks
 * - touch-friendly controls
 * - Calm Mode compatibility
 *
 * This file is framework-safe and contains no React code.
 *
 * Asset root:
 * /assets/skills/shared/healthy-play/
 */

export type HealthyPlaySoundPreference = 'on' | 'quiet' | 'off';

export type HealthyPlayCalmModeStatus = 'off' | 'suggested' | 'active';

export type HealthyPlayAccessibilitySettingKey =
  | 'reducedMotion'
  | 'highContrast'
  | 'largerText'
  | 'soundPreference'
  | 'quietBreaks'
  | 'touchFriendlyControls'
  | 'calmMode';

export type HealthyPlayAccessibilitySettings = {
  reducedMotion: boolean;
  highContrast: boolean;
  soundPreference: HealthyPlaySoundPreference;
  largerText: boolean;
  quietBreaks: boolean;
  touchFriendlyControls: boolean;
};

export type HealthyPlayAccessibilityEnvironment = {
  prefersReducedMotion?: boolean;
  prefersContrast?: 'no-preference' | 'more' | 'less' | 'custom';
  prefersColorScheme?: 'light' | 'dark' | 'no-preference';
  pointer?: 'fine' | 'coarse' | 'none';
  hover?: 'hover' | 'none';
};

export type HealthyPlayAccessibilityDefaults = {
  reducedMotion: boolean;
  highContrast: boolean;
  soundPreference: HealthyPlaySoundPreference;
  largerText: boolean;
  quietBreaks: boolean;
  touchFriendlyControls: boolean;
};

export type HealthyPlayAccessibilityEvaluationInput = {
  settings?: Partial<HealthyPlayAccessibilitySettings>;
  environment?: HealthyPlayAccessibilityEnvironment;
  calmModeStatus?: HealthyPlayCalmModeStatus;
};

export type HealthyPlayAccessibilityEvaluation = {
  settings: HealthyPlayAccessibilitySettings;

  shouldReduceMotion: boolean;
  shouldUseHighContrast: boolean;
  shouldUseLargerText: boolean;
  shouldUseQuietSounds: boolean;
  shouldMuteSounds: boolean;
  shouldUseTouchFriendlyControls: boolean;
  shouldUseCalmVisuals: boolean;

  cssClassNames: string[];
  dataAttributes: Record<string, string>;

  animationIntensity: 'none' | 'low' | 'standard';
  soundIntensity: 'off' | 'quiet' | 'standard';
  focusRingStyle: 'standard' | 'strong';
  targetSize: 'standard' | 'large';

  childSafeSummary: string;
  developerSummary: string;
};

export type HealthyPlayAnimationRule = {
  key: string;
  allowed: boolean;
  intensity: 'none' | 'low' | 'standard';
  durationMs: number;
  reason: string;
};

export type HealthyPlaySoundRule = {
  key: string;
  allowed: boolean;
  intensity: 'off' | 'quiet' | 'standard';
  volume: number;
  reason: string;
};

export const HEALTHY_PLAY_ACCESSIBILITY_DEFAULTS: HealthyPlayAccessibilityDefaults = {
  reducedMotion: false,
  highContrast: false,
  soundPreference: 'on',
  largerText: false,
  quietBreaks: false,
  touchFriendlyControls: false,
};

export const HEALTHY_PLAY_ACCESSIBILITY_GUARDRAILS = {
  noAccessibilityPenalty: true,
  noXPReductionForAccessibility: true,
  noProgressPenaltyForQuietMode: true,
  noMotionRequiredInteraction: true,
  noSoundRequiredInteraction: true,
  keyboardAccessible: true,
  focusVisibleRequired: true,
  reducedMotionSupported: true,
  touchFriendlySupported: true,
  childCanUseSimpleSettings: true,
} as const;

export const HEALTHY_PLAY_ACCESSIBILITY_STORAGE_KEY =
  'sage-quest-kids:healthy-play:skills-accessibility';

function bool(value: unknown, fallback: boolean) {
  return typeof value === 'boolean' ? value : fallback;
}

export function normalizeHealthyPlayAccessibilitySettings(
  settings?: Partial<HealthyPlayAccessibilitySettings>,
  defaults: HealthyPlayAccessibilityDefaults = HEALTHY_PLAY_ACCESSIBILITY_DEFAULTS,
): HealthyPlayAccessibilitySettings {
  return {
    reducedMotion: bool(settings?.reducedMotion, defaults.reducedMotion),
    highContrast: bool(settings?.highContrast, defaults.highContrast),
    soundPreference: settings?.soundPreference ?? defaults.soundPreference,
    largerText: bool(settings?.largerText, defaults.largerText),
    quietBreaks: bool(settings?.quietBreaks, defaults.quietBreaks),
    touchFriendlyControls: bool(
      settings?.touchFriendlyControls,
      defaults.touchFriendlyControls,
    ),
  };
}

export function mergeAccessibilityWithEnvironment(options: {
  settings?: Partial<HealthyPlayAccessibilitySettings>;
  environment?: HealthyPlayAccessibilityEnvironment;
  defaults?: HealthyPlayAccessibilityDefaults;
}): HealthyPlayAccessibilitySettings {
  const defaults = options.defaults ?? HEALTHY_PLAY_ACCESSIBILITY_DEFAULTS;
  const normalized = normalizeHealthyPlayAccessibilitySettings(
    options.settings,
    defaults,
  );

  return {
    ...normalized,
    reducedMotion:
      normalized.reducedMotion ||
      Boolean(options.environment?.prefersReducedMotion),
    highContrast:
      normalized.highContrast ||
      options.environment?.prefersContrast === 'more',
    touchFriendlyControls:
      normalized.touchFriendlyControls ||
      options.environment?.pointer === 'coarse',
  };
}

export function detectHealthyPlayAccessibilityEnvironment(): HealthyPlayAccessibilityEnvironment {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return {};
  }

  const match = (query: string) => window.matchMedia(query).matches;

  let pointer: HealthyPlayAccessibilityEnvironment['pointer'] = undefined;
  if (match('(pointer: coarse)')) pointer = 'coarse';
  else if (match('(pointer: fine)')) pointer = 'fine';
  else if (match('(pointer: none)')) pointer = 'none';

  let hover: HealthyPlayAccessibilityEnvironment['hover'] = undefined;
  if (match('(hover: hover)')) hover = 'hover';
  else if (match('(hover: none)')) hover = 'none';

  let prefersContrast: HealthyPlayAccessibilityEnvironment['prefersContrast'] =
    'no-preference';
  if (match('(prefers-contrast: more)')) prefersContrast = 'more';
  else if (match('(prefers-contrast: less)')) prefersContrast = 'less';
  else if (match('(prefers-contrast: custom)')) prefersContrast = 'custom';

  let prefersColorScheme: HealthyPlayAccessibilityEnvironment['prefersColorScheme'] =
    'no-preference';
  if (match('(prefers-color-scheme: dark)')) prefersColorScheme = 'dark';
  else if (match('(prefers-color-scheme: light)')) prefersColorScheme = 'light';

  return {
    prefersReducedMotion: match('(prefers-reduced-motion: reduce)'),
    prefersContrast,
    prefersColorScheme,
    pointer,
    hover,
  };
}

export function evaluateHealthyPlayAccessibility(
  input: HealthyPlayAccessibilityEvaluationInput = {},
): HealthyPlayAccessibilityEvaluation {
  const settings = mergeAccessibilityWithEnvironment({
    settings: input.settings,
    environment: input.environment,
  });

  const calmModeActive = input.calmModeStatus === 'active';

  const shouldReduceMotion = settings.reducedMotion || calmModeActive;
  const shouldUseHighContrast = settings.highContrast;
  const shouldUseLargerText = settings.largerText;
  const shouldUseQuietSounds = settings.soundPreference === 'quiet' || settings.quietBreaks;
  const shouldMuteSounds = settings.soundPreference === 'off';
  const shouldUseTouchFriendlyControls = settings.touchFriendlyControls;
  const shouldUseCalmVisuals = calmModeActive;

  const cssClassNames = [
    'healthy-play',
    shouldReduceMotion ? 'healthy-play--reduced-motion' : '',
    shouldUseHighContrast ? 'healthy-play--high-contrast' : '',
    shouldUseLargerText ? 'healthy-play--larger-text' : '',
    shouldUseQuietSounds ? 'healthy-play--quiet-sounds' : '',
    shouldMuteSounds ? 'healthy-play--sound-off' : '',
    shouldUseTouchFriendlyControls ? 'healthy-play--touch-friendly' : '',
    shouldUseCalmVisuals ? 'healthy-play--calm-mode' : '',
  ].filter(Boolean);

  const dataAttributes: Record<string, string> = {
    'data-healthy-play-reduced-motion': String(shouldReduceMotion),
    'data-healthy-play-high-contrast': String(shouldUseHighContrast),
    'data-healthy-play-larger-text': String(shouldUseLargerText),
    'data-healthy-play-sound': shouldMuteSounds
      ? 'off'
      : shouldUseQuietSounds
        ? 'quiet'
        : 'on',
    'data-healthy-play-touch-friendly': String(shouldUseTouchFriendlyControls),
    'data-healthy-play-calm-mode': String(shouldUseCalmVisuals),
  };

  const animationIntensity = shouldReduceMotion
    ? 'none'
    : shouldUseCalmVisuals
      ? 'low'
      : 'standard';

  const soundIntensity = shouldMuteSounds
    ? 'off'
    : shouldUseQuietSounds
      ? 'quiet'
      : 'standard';

  return {
    settings,

    shouldReduceMotion,
    shouldUseHighContrast,
    shouldUseLargerText,
    shouldUseQuietSounds,
    shouldMuteSounds,
    shouldUseTouchFriendlyControls,
    shouldUseCalmVisuals,

    cssClassNames,
    dataAttributes,

    animationIntensity,
    soundIntensity,
    focusRingStyle: shouldUseHighContrast ? 'strong' : 'standard',
    targetSize: shouldUseTouchFriendlyControls ? 'large' : 'standard',

    childSafeSummary: buildChildSafeAccessibilitySummary({
      settings,
      calmModeStatus: input.calmModeStatus,
    }),
    developerSummary: buildDeveloperAccessibilitySummary({
      settings,
      environment: input.environment,
      calmModeStatus: input.calmModeStatus,
    }),
  };
}

export function buildChildSafeAccessibilitySummary(options: {
  settings?: Partial<HealthyPlayAccessibilitySettings>;
  calmModeStatus?: HealthyPlayCalmModeStatus;
}) {
  const settings = normalizeHealthyPlayAccessibilitySettings(options.settings);

  const enabled: string[] = [];

  if (settings.reducedMotion) enabled.push('less motion');
  if (settings.highContrast) enabled.push('stronger contrast');
  if (settings.largerText) enabled.push('larger text');
  if (settings.soundPreference === 'quiet') enabled.push('quieter sounds');
  if (settings.soundPreference === 'off') enabled.push('sound off');
  if (settings.quietBreaks) enabled.push('quiet breaks');
  if (settings.touchFriendlyControls) enabled.push('larger buttons');
  if (options.calmModeStatus === 'active') enabled.push('Calm Mode');

  if (enabled.length === 0) {
    return 'Healthy Play accessibility settings are ready.';
  }

  return `Healthy Play is using ${enabled.join(', ')}.`;
}

export function buildDeveloperAccessibilitySummary(options: {
  settings?: Partial<HealthyPlayAccessibilitySettings>;
  environment?: HealthyPlayAccessibilityEnvironment;
  calmModeStatus?: HealthyPlayCalmModeStatus;
}) {
  const evaluation = evaluateHealthyPlayAccessibility({
    settings: options.settings,
    environment: options.environment,
    calmModeStatus: options.calmModeStatus,
  });

  return [
    `animation=${evaluation.animationIntensity}`,
    `sound=${evaluation.soundIntensity}`,
    `focusRing=${evaluation.focusRingStyle}`,
    `targetSize=${evaluation.targetSize}`,
    `classes=${evaluation.cssClassNames.join(' ')}`,
  ].join('; ');
}

export function buildHealthyPlayAnimationRule(options: {
  key: string;
  settings?: Partial<HealthyPlayAccessibilitySettings>;
  calmModeStatus?: HealthyPlayCalmModeStatus;
  standardDurationMs?: number;
  lowMotionDurationMs?: number;
}): HealthyPlayAnimationRule {
  const evaluation = evaluateHealthyPlayAccessibility({
    settings: options.settings,
    calmModeStatus: options.calmModeStatus,
  });

  const standardDurationMs = options.standardDurationMs ?? 600;
  const lowMotionDurationMs = options.lowMotionDurationMs ?? 200;

  if (evaluation.animationIntensity === 'none') {
    return {
      key: options.key,
      allowed: false,
      intensity: 'none',
      durationMs: 0,
      reason: 'Reduced motion or Calm Mode disables nonessential animation.',
    };
  }

  if (evaluation.animationIntensity === 'low') {
    return {
      key: options.key,
      allowed: true,
      intensity: 'low',
      durationMs: lowMotionDurationMs,
      reason: 'Calm visual mode allows only low-intensity animation.',
    };
  }

  return {
    key: options.key,
    allowed: true,
    intensity: 'standard',
    durationMs: standardDurationMs,
    reason: 'Standard animation is allowed.',
  };
}

export function buildHealthyPlaySoundRule(options: {
  key: string;
  settings?: Partial<HealthyPlayAccessibilitySettings>;
  isBreakSound?: boolean;
  standardVolume?: number;
  quietVolume?: number;
}): HealthyPlaySoundRule {
  const settings = normalizeHealthyPlayAccessibilitySettings(options.settings);

  const standardVolume = options.standardVolume ?? 0.35;
  const quietVolume = options.quietVolume ?? 0.12;

  if (settings.soundPreference === 'off') {
    return {
      key: options.key,
      allowed: false,
      intensity: 'off',
      volume: 0,
      reason: 'Sound preference is off.',
    };
  }

  if (settings.soundPreference === 'quiet' || settings.quietBreaks || options.isBreakSound) {
    return {
      key: options.key,
      allowed: true,
      intensity: 'quiet',
      volume: quietVolume,
      reason: 'Quiet sound is used for accessibility and calm break support.',
    };
  }

  return {
    key: options.key,
    allowed: true,
    intensity: 'standard',
    volume: standardVolume,
    reason: 'Standard quiet-friendly sound is allowed.',
  };
}

export function getHealthyPlayTargetSizePx(settings?: Partial<HealthyPlayAccessibilitySettings>) {
  const normalized = normalizeHealthyPlayAccessibilitySettings(settings);

  return normalized.touchFriendlyControls ? 48 : 40;
}

export function getHealthyPlayFocusRingClass(
  settings?: Partial<HealthyPlayAccessibilitySettings>,
) {
  const normalized = normalizeHealthyPlayAccessibilitySettings(settings);

  return normalized.highContrast
    ? 'focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-slate-950 focus-visible:ring-offset-4'
    : 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2';
}

export function getHealthyPlayTextScaleClass(
  settings?: Partial<HealthyPlayAccessibilitySettings>,
) {
  const normalized = normalizeHealthyPlayAccessibilitySettings(settings);

  return normalized.largerText ? 'text-lg' : 'text-base';
}

export function getHealthyPlayButtonSizeClass(
  settings?: Partial<HealthyPlayAccessibilitySettings>,
) {
  const normalized = normalizeHealthyPlayAccessibilitySettings(settings);

  return normalized.touchFriendlyControls
    ? 'min-h-12 px-5 py-3'
    : 'min-h-10 px-4 py-2';
}

export function getHealthyPlayMotionClass(
  settings?: Partial<HealthyPlayAccessibilitySettings>,
  calmModeStatus?: HealthyPlayCalmModeStatus,
) {
  const evaluation = evaluateHealthyPlayAccessibility({
    settings,
    calmModeStatus,
  });

  if (evaluation.animationIntensity === 'none') return 'motion-reduce:transition-none';
  if (evaluation.animationIntensity === 'low') return 'transition-opacity duration-200';

  return 'transition duration-300';
}

export function getHealthyPlayContrastClass(
  settings?: Partial<HealthyPlayAccessibilitySettings>,
) {
  const normalized = normalizeHealthyPlayAccessibilitySettings(settings);

  return normalized.highContrast
    ? 'border-2 border-slate-950 bg-white text-slate-950'
    : 'border border-slate-200';
}

export function applyAccessibilityPatch(
  current: HealthyPlayAccessibilitySettings,
  patch: Partial<HealthyPlayAccessibilitySettings>,
): HealthyPlayAccessibilitySettings {
  return normalizeHealthyPlayAccessibilitySettings({
    ...current,
    ...patch,
  });
}

export function toggleAccessibilitySetting(
  current: HealthyPlayAccessibilitySettings,
  key: Exclude<HealthyPlayAccessibilitySettingKey, 'soundPreference' | 'calmMode'>,
): HealthyPlayAccessibilitySettings {
  return applyAccessibilityPatch(current, {
    [key]: !current[key],
  } as Partial<HealthyPlayAccessibilitySettings>);
}

export function setSoundPreference(
  current: HealthyPlayAccessibilitySettings,
  soundPreference: HealthyPlaySoundPreference,
): HealthyPlayAccessibilitySettings {
  return applyAccessibilityPatch(current, {
    soundPreference,
  });
}

export function safeParseAccessibilitySettings(
  value: string | null,
): HealthyPlayAccessibilitySettings | null {
  if (!value) return null;

  try {
    return normalizeHealthyPlayAccessibilitySettings(JSON.parse(value));
  } catch {
    return null;
  }
}

export function safeStringifyAccessibilitySettings(
  settings: Partial<HealthyPlayAccessibilitySettings>,
): string | null {
  try {
    return JSON.stringify(normalizeHealthyPlayAccessibilitySettings(settings));
  } catch {
    return null;
  }
}

export function readAccessibilitySettingsFromStorage(
  storage: Pick<Storage, 'getItem'> | undefined,
  key = HEALTHY_PLAY_ACCESSIBILITY_STORAGE_KEY,
): HealthyPlayAccessibilitySettings | null {
  if (!storage) return null;

  return safeParseAccessibilitySettings(storage.getItem(key));
}

export function writeAccessibilitySettingsToStorage(
  storage: Pick<Storage, 'setItem'> | undefined,
  settings: Partial<HealthyPlayAccessibilitySettings>,
  key = HEALTHY_PLAY_ACCESSIBILITY_STORAGE_KEY,
): boolean {
  if (!storage) return false;

  const serialized = safeStringifyAccessibilitySettings(settings);
  if (!serialized) return false;

  try {
    storage.setItem(key, serialized);
    return true;
  } catch {
    return false;
  }
}

export function validateAccessibilitySettings(
  settings: Partial<HealthyPlayAccessibilitySettings>,
): {
  valid: boolean;
  issues: string[];
} {
  const issues: string[] = [];

  if (
    settings.soundPreference !== undefined &&
    settings.soundPreference !== 'on' &&
    settings.soundPreference !== 'quiet' &&
    settings.soundPreference !== 'off'
  ) {
    issues.push('soundPreference must be on, quiet, or off.');
  }

  const booleanKeys: Array<keyof Omit<HealthyPlayAccessibilitySettings, 'soundPreference'>> = [
    'reducedMotion',
    'highContrast',
    'largerText',
    'quietBreaks',
    'touchFriendlyControls',
  ];

  booleanKeys.forEach((key) => {
    if (settings[key] !== undefined && typeof settings[key] !== 'boolean') {
      issues.push(`${key} must be boolean.`);
    }
  });

  return {
    valid: issues.length === 0,
    issues,
  };
}
