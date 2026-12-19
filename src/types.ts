export type CriterionType = 'pro' | 'con';
export type OptionKey = 'A' | 'B';
export type ScoringMode = 'pros-cons' | 'weighted-matrix';

/**
 * Per-option Pro/Con item matching the core data model:
 * { label, type: "pro" | "con", weight: 1-5, option: "A" | "B" }
 */
export interface ProConItem {
  id: string;
  label: string;
  type: CriterionType;
  weight: number; // 1..5
  option: OptionKey;
}

/**
 * Shared weighted criterion across both options (standard decision matrix):
 * score = Σ (weight × rating)
 */
export interface SharedCriterion {
  id: string;
  label: string;
  weight: number; // 1..5
  ratingA: number; // 1..10
  ratingB: number; // 1..10
}

export interface Decision {
  id: string;
  title: string;
  optionA: string;
  optionB: string;
  mode: ScoringMode;
  tieThreshold: number; // percentage 0..50
  criteria: ProConItem[];
  sharedCriteria: SharedCriterion[];
  updatedAt: string; // ISO string
}

export interface TopFactor {
  id: string;
  label: string;
  impact: number; // positive magnitude used for ranking
  signedImpact: number; // positive = helps option, negative = hurts option
  favors: OptionKey | 'tie';
  detail: string;
  badgeType: 'pro' | 'con' | 'matrix';
  weight: number;
}

export interface ScoreResult {
  scoreA: number;
  scoreB: number;
  proTotalA: number;
  conTotalA: number;
  proTotalB: number;
  conTotalB: number;
  diff: number; // Math.abs(scoreA - scoreB)
  signedDiff: number; // scoreA - scoreB
  percentDiff: number; // relative difference %
  winner: OptionKey | 'tie';
  isEmpty: boolean;
  topFactors: TopFactor[];
  maxPossibleScore: number;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}
