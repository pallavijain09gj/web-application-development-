import { ListChecks, Table2 } from 'lucide-react';
import { ScoringMode } from '../types';

interface ModeToggleProps {
  mode: ScoringMode;
  onChangeMode: (mode: ScoringMode) => void;
}

export function ModeToggle({ mode, onChangeMode }: ModeToggleProps) {
  return (
    <div className="no-print flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center">
      <div>
        <h2 className="text-sm font-bold text-slate-900 sm:text-base">
          2. Add & weight your criteria
        </h2>
        <p className="text-xs text-slate-500 sm:text-sm">
          {mode === 'pros-cons'
            ? 'Formula: Option Score = Σ (+Pro weight) − Σ (Con weight).'
            : 'Formula: Option Score = Σ (Weight × Rating), rated 1–10 per option.'}
        </p>
      </div>

      <div
        role="tablist"
        aria-label="Scoring mode"
        className="inline-flex rounded-xl bg-slate-100 p-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'pros-cons'}
          onClick={() => onChangeMode('pros-cons')}
          className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
            mode === 'pros-cons'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <ListChecks className="h-4 w-4" aria-hidden="true" />
          <span>Pros & Cons</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={mode === 'weighted-matrix'}
          onClick={() => onChangeMode('weighted-matrix')}
          className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
            mode === 'weighted-matrix'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Table2 className="h-4 w-4" aria-hidden="true" />
          <span>Weighted Matrix</span>
        </button>
      </div>
    </div>
  );
}
