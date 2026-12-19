import { APP_CONFIG } from '../config';
import { Decision } from '../types';

export interface StoredState {
  activeDecisionId: string;
  decisions: Decision[];
}

export function createId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `id_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

export function createBlankDecision(overrides?: Partial<Decision>): Decision {
  return {
    id: createId(),
    title: '',
    optionA: 'Option A',
    optionB: 'Option B',
    mode: 'pros-cons',
    tieThreshold: APP_CONFIG.defaultTieThreshold,
    criteria: [],
    sharedCriteria: [],
    updatedAt: new Date().toISOString(),
    ...overrides,
  };
}

export function loadStoredState(): StoredState | null {
  try {
    const raw = localStorage.getItem(APP_CONFIG.storageKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredState>;
    if (!parsed || !Array.isArray(parsed.decisions) || parsed.decisions.length === 0) {
      return null;
    }

    const sanitizedDecisions: Decision[] = parsed.decisions
      .filter((d): d is Decision => Boolean(d && typeof d === 'object' && typeof d.id === 'string'))
      .map((d) => ({
        id: d.id,
        title: typeof d.title === 'string' ? d.title : '',
        optionA: typeof d.optionA === 'string' ? d.optionA : 'Option A',
        optionB: typeof d.optionB === 'string' ? d.optionB : 'Option B',
        mode: d.mode === 'weighted-matrix' ? 'weighted-matrix' : 'pros-cons',
        tieThreshold:
          typeof d.tieThreshold === 'number' && Number.isFinite(d.tieThreshold)
            ? Math.min(50, Math.max(0, d.tieThreshold))
            : APP_CONFIG.defaultTieThreshold,
        criteria: Array.isArray(d.criteria) ? d.criteria : [],
        sharedCriteria: Array.isArray(d.sharedCriteria) ? d.sharedCriteria : [],
        updatedAt: typeof d.updatedAt === 'string' ? d.updatedAt : new Date().toISOString(),
      }));

    if (sanitizedDecisions.length === 0) return null;

    const activeExists = sanitizedDecisions.some((d) => d.id === parsed.activeDecisionId);
    return {
      activeDecisionId: activeExists
        ? (parsed.activeDecisionId as string)
        : sanitizedDecisions[0].id,
      decisions: sanitizedDecisions,
    };
  } catch {
    return null;
  }
}

export function saveStoredState(state: StoredState): boolean {
  try {
    localStorage.setItem(APP_CONFIG.storageKey, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}
