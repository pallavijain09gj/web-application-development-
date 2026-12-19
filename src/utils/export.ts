import { Decision, ScoreResult } from '../types';
import { getOptionName, getWeightLabel } from './scoring';

export function buildSummaryText(decision: Decision, result: ScoreResult): string {
  const nameA = getOptionName(decision, 'A');
  const nameB = getOptionName(decision, 'B');
  const title = decision.title.trim() || `${nameA} vs ${nameB}`;

  const lines: string[] = [];
  lines.push(`DECISION SUMMARY: ${title}`);
  lines.push(`Mode: ${decision.mode === 'pros-cons' ? 'Pros & Cons (Weighted)' : 'Weighted Decision Matrix'}`);
  lines.push(`Tie Threshold: ${decision.tieThreshold}%`);
  lines.push(`Generated: ${new Date().toLocaleString()}`);
  lines.push('');

  lines.push('RESULTS');
  lines.push('----------------------------------------');
  lines.push(`${nameA}: ${result.scoreA} pts`);
  lines.push(`${nameB}: ${result.scoreB} pts`);
  lines.push(`Difference: ${result.diff} pts (${result.percentDiff}%)`);

  if (result.isEmpty) {
    lines.push('Recommendation: Add criteria to generate a recommendation.');
  } else if (result.winner === 'tie') {
    lines.push('Recommendation: Tie / too close to call');
  } else {
    const winName = result.winner === 'A' ? nameA : nameB;
    lines.push(`Recommendation: ${winName}`);
  }
  lines.push('');

  if (result.topFactors.length > 0) {
    lines.push('TOP CONTRIBUTING FACTORS');
    lines.push('----------------------------------------');
    result.topFactors.forEach((factor, idx) => {
      lines.push(`${idx + 1}. ${factor.label} — ${factor.detail}`);
    });
    lines.push('');
  }

  if (decision.mode === 'pros-cons') {
    lines.push(`${nameA.toUpperCase()} ITEMS (Score: ${result.scoreA})`);
    lines.push('----------------------------------------');
    const itemsA = decision.criteria.filter((c) => c.option === 'A');
    if (itemsA.length === 0) lines.push('  (No items added)');
    for (const c of itemsA) {
      const sign = c.type === 'pro' ? '+' : '-';
      lines.push(`  [${sign}${c.weight} ${c.type.toUpperCase()}] ${c.label} (${getWeightLabel(c.weight)})`);
    }
    lines.push('');

    lines.push(`${nameB.toUpperCase()} ITEMS (Score: ${result.scoreB})`);
    lines.push('----------------------------------------');
    const itemsB = decision.criteria.filter((c) => c.option === 'B');
    if (itemsB.length === 0) lines.push('  (No items added)');
    for (const c of itemsB) {
      const sign = c.type === 'pro' ? '+' : '-';
      lines.push(`  [${sign}${c.weight} ${c.type.toUpperCase()}] ${c.label} (${getWeightLabel(c.weight)})`);
    }
  } else {
    lines.push('SHARED WEIGHTED CRITERIA');
    lines.push('----------------------------------------');
    if (decision.sharedCriteria.length === 0) {
      lines.push('  (No criteria added)');
    }
    for (const c of decision.sharedCriteria) {
      lines.push(
        `  - ${c.label} (Weight ${c.weight}/5): ${nameA} ${c.ratingA}/10 (${c.weight * c.ratingA} pts) | ${nameB} ${c.ratingB}/10 (${c.weight * c.ratingB} pts)`,
      );
    }
  }

  lines.push('');
  lines.push('Created locally with Decision Matrix Helper (no server, no tracking).');
  return lines.join('\n');
}

export function downloadSummaryAsTxt(decision: Decision, result: ScoreResult): void {
  const text = buildSummaryText(decision, result);
  const slug = (decision.title.trim() || 'decision-summary')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 48);

  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${slug || 'decision-summary'}.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
