/// <reference types="vite/client" />

const rawThreshold = Number(import.meta.env.VITE_DEFAULT_TIE_THRESHOLD);

export const APP_CONFIG = {
  appName:
    (import.meta.env.VITE_APP_NAME as string | undefined)?.trim() ||
    'Decision Matrix Helper',
  defaultTieThreshold:
    Number.isFinite(rawThreshold) && rawThreshold >= 0 && rawThreshold <= 50
      ? rawThreshold
      : 5,
  storageKey:
    (import.meta.env.VITE_STORAGE_KEY as string | undefined)?.trim() ||
    'dmh_decisions_v1',
  maxLabelLength: 100,
  minWeight: 1,
  maxWeight: 5,
  minRating: 1,
  maxRating: 10,
} as const;
