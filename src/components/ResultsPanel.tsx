import { BarChart3, Award, TableProperties, PlusCircle, MinusCircle } from 'lucide-react';
import { Decision, ScoreResult } from '../types';
import { getOptionName } from '../utils/scoring';
import { ScoreBarChart } from './ScoreBarChart';

interface ResultsPanelProps {
  decision: Decision;
  result: ScoreResult;
}

export function ResultsPanel({ decision, result }: ResultsPanelProps) {
  const nameA = getOptionName(decision, 'A');
  const nameB = getOptionName(decision, 'B');
  const prosCountA = decision.criteria.filter((c) => c.option === 'A' && c.type === 'pro').length;
  const consCountA = decision.criteria.filter((c) => c.option === 'A' && c.type === 'con').length;
  const prosCountB = decision.criteria.filter((c) => c.option === 'B' && c.type === 'pro').length;
  const consCountB = decision.criteria.filter((c) => c.option === 'B' && c.type === 'con').length;

  return (
    <section
      aria-labelledby="results-heading"
      className="space-y-5"
    >
      <div>
        <h2 id="results-heading" className="text-base font-bold text-slate-900 sm:text-lg">
          3. Results & breakdown
        </h2>
        <p className="text-sm text-slate-500">
          Visual comparison, side-by-side summary table, and the top 3 factors driving this outcome.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Bar Chart Card */}
        <div className="print-break-avoid rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-7">
          <div className="mb-4 flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-indigo-600" aria-hidden="true" />
            <h3 className="text-sm font-bold text-slate-900 sm:text-base">
              Score Comparison
            </h3>
          </div>
          <ScoreBarChart decision={decision} result={result} />

          <div className="mt-5 grid grid-cols-3 gap-3 border-t border-slate-100 pt-4 text-center">
            <div>
              <p className="text-xs text-slate-500">Score Gap</p>
              <p className="mt-0.5 text-lg font-bold tabular-nums text-slate-900">
                {result.diff} pts
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Relative Diff</p>
              <p className="mt-0.5 text-lg font-bold tabular-nums text-slate-900">
                {result.percentDiff}%
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Outcome</p>
              <p className="mt-0.5 truncate text-sm font-bold text-slate-900">
                {result.isEmpty
                  ? '—'
                  : result.winner === 'tie'
                    ? 'Tie / Close'
                    : result.winner === 'A'
                      ? nameA
                      : nameB}
              </p>
            </div>
          </div>
        </div>

        {/* Top 3 Contributing Factors */}
        <div className="print-break-avoid rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5">
          <div className="mb-4 flex items-center gap-2">
            <Award className="h-5 w-5 text-amber-500" aria-hidden="true" />
            <h3 className="text-sm font-bold text-slate-900 sm:text-base">
              Top 3 Key Factors
            </h3>
          </div>

          {result.topFactors.length === 0 ? (
            <p className="rounded-xl border border-dashed border-slate-200 bg-slate-50/70 px-4 py-8 text-center text-sm text-slate-500">
              Add items to highlight which factors matter most.
            </p>
          ) : (
            <ol className="space-y-3">
              {result.topFactors.map((factor, idx) => (
                <li
                  key={factor.id}
                  className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/80 p-3"
                >
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${
                      idx === 0
                        ? 'bg-amber-500 text-white'
                        : idx === 1
                          ? 'bg-slate-700 text-white'
                          : 'bg-slate-300 text-slate-800'
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-sm font-semibold text-slate-900">
                        {factor.label}
                      </p>
                      {factor.badgeType === 'pro' && (
                        <PlusCircle className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                      )}
                      {factor.badgeType === 'con' && (
                        <MinusCircle className="h-4 w-4 shrink-0 text-rose-600" aria-hidden="true" />
                      )}
                    </div>
                    <p className="mt-0.5 text-xs text-slate-600">{factor.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>

      {/* Side-by-side comparison table */}
      <div className="print-break-avoid overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center gap-2 border-b border-slate-100 px-5 py-4">
          <TableProperties className="h-5 w-5 text-slate-600" aria-hidden="true" />
          <h3 className="text-sm font-bold text-slate-900 sm:text-base">
            Side-by-Side Comparison Table
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[460px] text-left text-sm">
            <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-600">
              <tr>
                <th className="px-5 py-3">Metric</th>
                <th className="px-5 py-3 text-indigo-700">{nameA}</th>
                <th className="px-5 py-3 text-teal-700">{nameB}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {decision.mode === 'pros-cons' ? (
                <>
                  <tr>
                    <td className="px-5 py-3 font-medium text-slate-700">Number of Pros</td>
                    <td className="px-5 py-3 tabular-nums text-emerald-700">
                      {prosCountA} (+{result.proTotalA} pts)
                    </td>
                    <td className="px-5 py-3 tabular-nums text-emerald-700">
                      {prosCountB} (+{result.proTotalB} pts)
                    </td>
                  </tr>
                  <tr>
                    <td className="px-5 py-3 font-medium text-slate-700">Number of Cons</td>
                    <td className="px-5 py-3 tabular-nums text-rose-700">
                      {consCountA} (−{result.conTotalA} pts)
                    </td>
                    <td className="px-5 py-3 tabular-nums text-rose-700">
                      {consCountB} (−{result.conTotalB} pts)
                    </td>
                  </tr>
                  <tr>
                    <td className="px-5 py-3 font-medium text-slate-700">Total Items Listed</td>
                    <td className="px-5 py-3 tabular-nums text-slate-900">
                      {prosCountA + consCountA}
                    </td>
                    <td className="px-5 py-3 tabular-nums text-slate-900">
                      {prosCountB + consCountB}
                    </td>
                  </tr>
                </>
              ) : (
                <>
                  <tr>
                    <td className="px-5 py-3 font-medium text-slate-700">Shared Criteria Evaluated</td>
                    <td className="px-5 py-3 tabular-nums text-slate-900">
                      {decision.sharedCriteria.length}
                    </td>
                    <td className="px-5 py-3 tabular-nums text-slate-900">
                      {decision.sharedCriteria.length}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-5 py-3 font-medium text-slate-700">Max Possible Score</td>
                    <td className="px-5 py-3 tabular-nums text-slate-600">
                      {result.maxPossibleScore} pts
                    </td>
                    <td className="px-5 py-3 tabular-nums text-slate-600">
                      {result.maxPossibleScore} pts
                    </td>
                  </tr>
                  <tr>
                    <td className="px-5 py-3 font-medium text-slate-700">Weighted Percentage</td>
                    <td className="px-5 py-3 tabular-nums text-indigo-700">
                      {decision.sharedCriteria.length === 0
                        ? '0%'
                        : `${Math.round((result.scoreA / result.maxPossibleScore) * 100)}%`}
                    </td>
                    <td className="px-5 py-3 tabular-nums text-teal-700">
                      {decision.sharedCriteria.length === 0
                        ? '0%'
                        : `${Math.round((result.scoreB / result.maxPossibleScore) * 100)}%`}
                    </td>
                  </tr>
                </>
              )}
              <tr className="bg-slate-50/70 font-bold">
                <td className="px-5 py-3.5 text-slate-900">Final Score</td>
                <td className="px-5 py-3.5 tabular-nums text-indigo-800">
                  {result.scoreA > 0 && decision.mode === 'pros-cons' ? `+${result.scoreA}` : result.scoreA} pts
                  {result.winner === 'A' && !result.isEmpty && (
                    <span className="ml-2 rounded-full bg-indigo-100 px-2 py-0.5 text-xs font-semibold text-indigo-800">
                      Winner
                    </span>
                  )}
                </td>
                <td className="px-5 py-3.5 tabular-nums text-teal-800">
                  {result.scoreB > 0 && decision.mode === 'pros-cons' ? `+${result.scoreB}` : result.scoreB} pts
                  {result.winner === 'B' && !result.isEmpty && (
                    <span className="ml-2 rounded-full bg-teal-100 px-2 py-0.5 text-xs font-semibold text-teal-800">
                      Winner
                    </span>
                  )}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
