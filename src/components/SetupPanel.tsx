import { Sparkles, AlertCircle } from 'lucide-react';
import { Decision } from '../types';
import { DECISION_TEMPLATES, DecisionTemplate } from '../data/templates';

interface SetupPanelProps {
  decision: Decision;
  errors: Record<string, string>;
  onChangeMeta: (field: 'title' | 'optionA' | 'optionB', value: string) => void;
  onChangeTieThreshold: (value: number) => void;
  onLoadTemplate: (template: DecisionTemplate) => void;
}

export function SetupPanel({
  decision,
  errors,
  onChangeMeta,
  onChangeTieThreshold,
  onLoadTemplate,
}: SetupPanelProps) {
  return (
    <section
      aria-labelledby="setup-heading"
      className="print-break-avoid rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
    >
      <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 id="setup-heading" className="text-base font-bold text-slate-900 sm:text-lg">
            1. Set up your decision
          </h2>
          <p className="text-sm text-slate-500">
            Name the choice you are making and the two options you want to compare.
          </p>
        </div>

        <div className="no-print flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
            <Sparkles className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
            Try an example:
          </span>
          {DECISION_TEMPLATES.map((tpl) => (
            <button
              key={tpl.key}
              type="button"
              onClick={() => onLoadTemplate(tpl)}
              className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
            >
              {tpl.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
        <div className="md:col-span-5">
          <label
            htmlFor="decision-title"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
          >
            Decision Title
          </label>
          <input
            id="decision-title"
            type="text"
            value={decision.title}
            onChange={(e) => onChangeMeta('title', e.target.value)}
            placeholder="e.g., Which laptop should I buy?"
            maxLength={125}
            aria-invalid={Boolean(errors.title)}
            aria-describedby={errors.title ? 'decision-title-error' : undefined}
            className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:bg-white ${
              errors.title
                ? 'border-rose-400 bg-rose-50/40 focus:border-rose-500'
                : 'border-slate-200 bg-slate-50/60 focus:border-indigo-500'
            }`}
          />
          {errors.title && (
            <p
              id="decision-title-error"
              role="alert"
              className="mt-1 flex items-center gap-1 text-xs font-medium text-rose-600"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.title}
            </p>
          )}
        </div>

        <div className="md:col-span-3">
          <label
            htmlFor="option-a-name"
            className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-indigo-700"
          >
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-indigo-600" aria-hidden="true" />
            Option A
          </label>
          <input
            id="option-a-name"
            type="text"
            value={decision.optionA}
            onChange={(e) => onChangeMeta('optionA', e.target.value)}
            placeholder="Option A"
            maxLength={65}
            aria-invalid={Boolean(errors.optionA)}
            aria-describedby={errors.optionA ? 'option-a-error' : undefined}
            className={`w-full rounded-xl border px-3.5 py-2.5 text-sm font-medium text-slate-900 placeholder:text-slate-400 transition focus:bg-white ${
              errors.optionA
                ? 'border-rose-400 bg-rose-50/40'
                : 'border-indigo-200 bg-indigo-50/30 focus:border-indigo-500'
            }`}
          />
          {errors.optionA && (
            <p id="option-a-error" role="alert" className="mt-1 text-xs font-medium text-rose-600">
              {errors.optionA}
            </p>
          )}
        </div>

        <div className="md:col-span-3">
          <label
            htmlFor="option-b-name"
            className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-teal-700"
          >
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-teal-600" aria-hidden="true" />
            Option B
          </label>
          <input
            id="option-b-name"
            type="text"
            value={decision.optionB}
            onChange={(e) => onChangeMeta('optionB', e.target.value)}
            placeholder="Option B"
            maxLength={65}
            aria-invalid={Boolean(errors.optionB)}
            aria-describedby={errors.optionB ? 'option-b-error' : undefined}
            className={`w-full rounded-xl border px-3.5 py-2.5 text-sm font-medium text-slate-900 placeholder:text-slate-400 transition focus:bg-white ${
              errors.optionB
                ? 'border-rose-400 bg-rose-50/40'
                : 'border-teal-200 bg-teal-50/30 focus:border-teal-500'
            }`}
          />
          {errors.optionB && (
            <p id="option-b-error" role="alert" className="mt-1 text-xs font-medium text-rose-600">
              {errors.optionB}
            </p>
          )}
        </div>

        <div className="md:col-span-1">
          <label
            htmlFor="tie-threshold"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
            title="If the score difference is under this percentage, show Tie / too close to call"
          >
            Tie %
          </label>
          <select
            id="tie-threshold"
            value={decision.tieThreshold}
            onChange={(e) => onChangeTieThreshold(Number(e.target.value))}
            className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-2 py-2.5 text-sm font-medium text-slate-800 transition focus:border-indigo-500 focus:bg-white"
          >
            <option value={0}>0%</option>
            <option value={5}>5%</option>
            <option value={10}>10%</option>
            <option value={15}>15%</option>
          </select>
        </div>
      </div>
    </section>
  );
}
