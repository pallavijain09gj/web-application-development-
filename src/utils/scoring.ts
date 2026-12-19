import { Decision, ScoreResult, TopFactor } from '../types';

export const WEIGHT_LABELS: Record<number, string> = {
  1: 'Minor',
  2: 'Low',
  3: 'Moderate',
  4: 'Important',
  5: 'Critical',
};

export function getWeightLabel(weight: number): string {
  return WEIGHT_LABELS[Math.round(weight)] ?? 'Moderate';
}

export function getOptionName(decision: Decision, option: 'A' | 'B'): string {
  const fallback = option === 'A' ? 'Option A' : 'Option B';
  const raw = option === 'A' ? decision.optionA : decision.optionB;
  return raw.trim() || fallback;
}

/**
 * Calculates live scores, difference, winner/tie state, and top 3 contributing factors.
 *
 * - In `pros-cons` mode:
 *   Pro adds +weight; Con subtracts -weight.
 *   Option score = Σ (+pro weights) - Σ (con weights).
 *
 * - In `weighted-matrix` mode:
 *   Option score = Σ (weight × rating), where rating is 1..10.
 */
export function calculateScores(decision: Decision): ScoreResult {
  const nameA = getOptionName(decision, 'A');
  const nameB = getOptionName(decision, 'B');

  if (decision.mode === 'pros-cons') {
    let proTotalA = 0;
    let conTotalA = 0;
    let proTotalB = 0;
    let conTotalB = 0;

    for (const item of decision.criteria) {
      if (item.option === 'A') {
        if (item.type === 'pro') proTotalA += item.weight;
        else conTotalA += item.weight;
      } else {
        if (item.type === 'pro') proTotalB += item.weight;
        else conTotalB += item.weight;
      }
    }

    const scoreA = proTotalA - conTotalA;
    const scoreB = proTotalB - conTotalB;
    const signedDiff = scoreA - scoreB;
    const diff = Math.abs(signedDiff);
    const isEmpty = decision.criteria.length === 0;

    // Denominator uses total absolute weight across all entries so negative/zero scores
    // still produce an intuitive, stable percentage difference.
    const totalMagnitude = Math.max(
      Math.abs(scoreA),
      Math.abs(scoreB),
      proTotalA + conTotalA + proTotalB + conTotalB,
    );
    const percentDiff =
      diff === 0 || totalMagnitude === 0
        ? 0
        : Number(((diff / (Math.max(Math.abs(scoreA), Math.abs(scoreB)) || 1)) * 100).toFixed(1));

    const winner = determineWinner(scoreA, scoreB, diff, totalMagnitude, decision.tieThreshold, isEmpty);

    const factors: TopFactor[] = decision.criteria
      .map((item) => {
        const optionLabel = item.option === 'A' ? nameA : nameB;
        const signedImpact = item.type === 'pro' ? item.weight : -item.weight;
        const signStr = item.type === 'pro' ? `+${item.weight}` : `−${item.weight}`;
        return {
          id: item.id,
          label: item.label,
          impact: item.weight,
          signedImpact,
          favors: item.option,
          detail: `${optionLabel} • ${item.type === 'pro' ? 'Pro' : 'Con'} (${signStr})`,
          badgeType: item.type,
          weight: item.weight,
        };
      })
      .sort((a, b) => b.impact - a.impact || (b.badgeType === 'pro' ? 1 : -1) - (a.badgeType === 'pro' ? 1 : -1))
      .slice(0, 3);

    return {
      scoreA,
      scoreB,
      proTotalA,
      conTotalA,
      proTotalB,
      conTotalB,
      diff,
      signedDiff,
      percentDiff,
      winner,
      isEmpty,
      topFactors: factors,
      maxPossibleScore: Math.max(proTotalA + conTotalA, proTotalB + conTotalB, 5),
    };
  }

  // Weighted Matrix Mode: score = Σ (weight × rating)
  let scoreA = 0;
  let scoreB = 0;
  let maxPossibleScore = 0;

  for (const item of decision.sharedCriteria) {
    scoreA += item.weight * item.ratingA;
    scoreB += item.weight * item.ratingB;
    maxPossibleScore += item.weight * 10;
  }

  const signedDiff = scoreA - scoreB;
  const diff = Math.abs(signedDiff);
  const isEmpty = decision.sharedCriteria.length === 0;
  const denominator = Math.max(scoreA, scoreB, 1);
  const percentDiff = diff === 0 ? 0 : Number(((diff / denominator) * 100).toFixed(1));
  const winner = determineWinner(scoreA, scoreB, diff, Math.max(scoreA, scoreB), decision.tieThreshold, isEmpty);

  const factors: TopFactor[] = decision.sharedCriteria
    .map((item) => {
      const weightedA = item.weight * item.ratingA;
      const weightedB = item.weight * item.ratingB;
      const gap = weightedA - weightedB;
      const absGap = Math.abs(gap);
      const favors: 'A' | 'B' | 'tie' = gap > 0 ? 'A' : gap < 0 ? 'B' : 'tie';
      const detail =
        favors === 'tie'
          ? `Tied ${item.ratingA}/10 vs ${item.ratingB}/10 (weight ${item.weight})`
          : `${favors === 'A' ? nameA : nameB} leads by +${absGap} pts (${weightedA} vs ${weightedB})`;

      return {
        id: item.id,
        label: item.label,
        impact: absGap,
        signedImpact: gap,
        favors,
        detail,
        badgeType: 'matrix' as const,
        weight: item.weight,
      };
    })
    .sort((a, b) => b.impact - a.impact || b.weight - a.weight)
    .slice(0, 3);

  return {
    scoreA,
    scoreB,
    proTotalA: scoreA,
    conTotalA: 0,
    proTotalB: scoreB,
    conTotalB: 0,
    diff,
    signedDiff,
    percentDiff,
    winner,
    isEmpty,
    topFactors: factors,
    maxPossibleScore: Math.max(maxPossibleScore, 10),
  };
}

function determineWinner(
  scoreA: number,
  scoreB: number,
  diff: number,
  referenceScale: number,
  tieThresholdPercent: number,
  isEmpty: boolean,
): 'A' | 'B' | 'tie' {
  if (isEmpty || diff === 0) return 'tie';
  const denom = Math.max(referenceScale, 1);
  const relativePct = (diff / denom) * 100;
  if (relativePct < tieThresholdPercent) {
    return 'tie';
  }
  return scoreA > scoreB ? 'A' : 'B';
}
