import { Decision, ScoreResult } from '../types';
import { getOptionName } from '../utils/scoring';

interface ScoreBarChartProps {
  decision: Decision;
  result: ScoreResult;
}

/**
 * Accessible horizontal bar chart comparing Option A and Option B scores.
 * Supports negative scores in Pros & Cons mode by anchoring a zero center line.
 */
export function ScoreBarChart({ decision, result }: ScoreBarChartProps) {
  const nameA = getOptionName(decision, 'A');
  const nameB = getOptionName(decision, 'B');
  const hasNegative = result.scoreA < 0 || result.scoreB < 0;
  const maxAbs = Math.max(Math.abs(result.scoreA), Math.abs(result.scoreB), 1);

  if (hasNegative) {
    // Diverging bar layout centered around 0
    return (
      <div className="space-y-4" role="img" aria-label={`Bar chart comparing ${nameA} (${result.scoreA}) and ${nameB} (${result.scoreB})`}>
        {[
          { label: nameA, score: result.scoreA, color: 'bg-indigo-600', negColor: 'bg-rose-500', textColor: 'text-indigo-700' },
          { label: nameB, score: result.scoreB, color: 'bg-teal-600', negColor: 'bg-rose-500', textColor: 'text-teal-700' },
        ].map((bar) => {
          const widthPct = (Math.abs(bar.score) / maxAbs) * 50;
          const isNeg = bar.score < 0;
          return (
            <div key={bar.label} className="space-y-1.5">
              <div className="flex items-center justify-between text-sm">
                <span className="font-semibold text-slate-800">{bar.label}</span>
                <span className={`font-bold tabular-nums ${isNeg ? 'text-rose-700' : bar.textColor}`}>
                  {bar.score > 0 ? `+${bar.score}` : bar.score} pts
                </span>
              </div>
              <div className="relative h-7 w-full overflow-hidden rounded-lg bg-slate-100">
                <div
                  className="absolute bottom-0 top-0 left-1/2 w-px bg-slate-400"
                  aria-hidden="true"
                />
                <div
                  className={`absolute bottom-1 top-1 rounded-md transition-all duration-300 ${
                    isNeg ? bar.negColor : bar.color
                  }`}
                  style={{
                    width: `${widthPct}%`,
                    left: isNeg ? `${50 - widthPct}%` : '50%',
                  }}
                />
              </div>
            </div>
          );
        })}
        <div className="flex justify-between text-[11px] font-medium text-slate-400">
          <span>−{maxAbs}</span>
          <span>0</span>
          <span>+{maxAbs}</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className="space-y-4"
      role="img"
      aria-label={`Bar chart comparing ${nameA} (${result.scoreA} pts) and ${nameB} (${result.scoreB} pts)`}
    >
      {[
        { label: nameA, score: result.scoreA, barClass: 'bg-indigo-600', textClass: 'text-indigo-700' },
        { label: nameB, score: result.scoreB, barClass: 'bg-teal-600', textClass: 'text-teal-700' },
      ].map((bar) => {
        const widthPct = result.isEmpty ? 0 : Math.max(4, (bar.score / maxAbs) * 100);
        return (
          <div key={bar.label} className="space-y-1.5">
            <div className="flex items-center justify-between text-sm">
              <span className="truncate font-semibold text-slate-800">{bar.label}</span>
              <span className={`font-bold tabular-nums ${bar.textClass}`}>
                {bar.score > 0 && decision.mode === 'pros-cons' ? `+${bar.score}` : bar.score} pts
                {decision.mode === 'weighted-matrix' && result.maxPossibleScore > 0 && (
                  <span className="ml-1 text-xs font-normal text-slate-400">
                    / {result.maxPossibleScore}
                  </span>
                )}
              </span>
            </div>
            <div className="h-7 w-full overflow-hidden rounded-lg bg-slate-100">
              <div
                className={`h-full rounded-lg transition-all duration-300 ${bar.barClass}`}
                style={{ width: `${bar.score === 0 ? 0 : widthPct}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
