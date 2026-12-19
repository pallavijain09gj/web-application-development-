import { Trophy, MinusCircle, HelpCircle } from 'lucide-react';
import { Decision, ScoreResult } from '../types';
import { getOptionName } from '../utils/scoring';

interface WinnerBannerProps {
  decision: Decision;
  result: ScoreResult;
}

export function WinnerBanner({ decision, result }: WinnerBannerProps) {
  const nameA = getOptionName(decision, 'A');
  const nameB = getOptionName(decision, 'B');
  const winnerName =
    result.winner === 'A' ? nameA : result.winner === 'B' ? nameB : '';

  const theme = result.isEmpty
    ? {
        wrapper: 'border-slate-200 bg-white',
        iconBg: 'bg-slate-100 text-slate-500',
        badge: 'bg-slate-100 text-slate-600',
      }
    : result.winner === 'A'
      ? {
          wrapper: 'border-indigo-200 bg-gradient-to-r from-indigo-50 via-white to-indigo-50/40',
          iconBg: 'bg-indigo-600 text-white',
          badge: 'bg-indigo-100 text-indigo-800',
        }
      : result.winner === 'B'
        ? {
            wrapper: 'border-teal-200 bg-gradient-to-r from-teal-50 via-white to-teal-50/40',
            iconBg: 'bg-teal-600 text-white',
            badge: 'bg-teal-100 text-teal-800',
          }
        : {
            wrapper: 'border-amber-200 bg-gradient-to-r from-amber-50 via-white to-amber-50/40',
            iconBg: 'bg-amber-500 text-white',
            badge: 'bg-amber-100 text-amber-800',
          };

  return (
    <section
      aria-live="polite"
      aria-atomic="true"
      className={`print-break-avoid rounded-2xl border p-5 shadow-sm transition-colors sm:p-6 ${theme.wrapper}`}
    >
      <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
        <div className="flex items-start gap-4">
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl shadow-sm ${theme.iconBg}`}
            aria-hidden="true"
          >
            {result.isEmpty ? (
              <HelpCircle className="h-6 w-6" />
            ) : result.winner === 'tie' ? (
              <MinusCircle className="h-6 w-6" />
            ) : (
              <Trophy className="h-6 w-6" />
            )}
          </div>
          <div>
            <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${theme.badge}`}>
              {result.isEmpty
                ? 'Ready to compare'
                : result.winner === 'tie'
                  ? `Within ${decision.tieThreshold}% tie threshold`
                  : `Recommended Choice • Leads by ${result.diff} pts`}
            </span>
            <h2 className="mt-1.5 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
              {result.isEmpty
                ? 'Add pros, cons, or criteria below'
                : result.winner === 'tie'
                  ? 'Tie / too close to call'
                  : `${winnerName} wins`}
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              {result.isEmpty
                ? 'Your live score and recommendation update instantly as you add items.'
                : result.winner === 'tie'
                  ? result.diff === 0
                    ? `Both options are currently tied at ${result.scoreA} pts.`
                    : `Difference is ${result.diff} pts (${result.percentDiff}%), which is under your ${decision.tieThreshold}% tie threshold.`
                  : `${winnerName} scores ${result.diff} pt${result.diff === 1 ? '' : 's'} higher (${result.percentDiff}% gap) based on your weights.`}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2.5 sm:gap-4 lg:shrink-0">
          <div className="rounded-xl border border-indigo-100 bg-white px-4 py-3 text-center shadow-sm">
            <div className="truncate text-xs font-semibold text-indigo-700" title={nameA}>
              {nameA}
            </div>
            <div className="mt-0.5 text-2xl font-extrabold tabular-nums text-slate-900">
              {result.scoreA > 0 && decision.mode === 'pros-cons' ? `+${result.scoreA}` : result.scoreA}
            </div>
            <div className="text-[11px] font-medium text-slate-500">pts</div>
          </div>

          <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-center">
            <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
              Diff
            </div>
            <div className="mt-0.5 text-xl font-bold tabular-nums text-slate-800">
              {result.diff}
            </div>
            <div className="text-[11px] font-medium text-slate-500">{result.percentDiff}%</div>
          </div>

          <div className="rounded-xl border border-teal-100 bg-white px-4 py-3 text-center shadow-sm">
            <div className="truncate text-xs font-semibold text-teal-700" title={nameB}>
              {nameB}
            </div>
            <div className="mt-0.5 text-2xl font-extrabold tabular-nums text-slate-900">
              {result.scoreB > 0 && decision.mode === 'pros-cons' ? `+${result.scoreB}` : result.scoreB}
            </div>
            <div className="text-[11px] font-medium text-slate-500">pts</div>
          </div>
        </div>
      </div>
    </section>
  );
}
