import { FormEvent, useState } from 'react';
import { Plus, Trash2, AlertCircle } from 'lucide-react';
import { Decision, SharedCriterion } from '../types';
import { getOptionName, getWeightLabel } from '../utils/scoring';
import { validateSharedCriterionInput } from '../utils/validation';

interface WeightedMatrixBoardProps {
  decision: Decision;
  onAddCriterion: (criterion: Omit<SharedCriterion, 'id'>) => void;
  onUpdateCriterion: (id: string, patch: Partial<Omit<SharedCriterion, 'id'>>) => void;
  onDeleteCriterion: (id: string) => void;
}

export function WeightedMatrixBoard({
  decision,
  onAddCriterion,
  onUpdateCriterion,
  onDeleteCriterion,
}: WeightedMatrixBoardProps) {
  const nameA = getOptionName(decision, 'A');
  const nameB = getOptionName(decision, 'B');

  const [label, setLabel] = useState('');
  const [weight, setWeight] = useState('3');
  const [ratingA, setRatingA] = useState('7');
  const [ratingB, setRatingB] = useState('7');
  const [errors, setErrors] = useState<Record<string, string>>({});

  function handleAdd(e: FormEvent) {
    e.preventDefault();
    const validation = validateSharedCriterionInput(label, weight, ratingA, ratingB);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    onAddCriterion({
      label: label.trim(),
      weight: Number(weight),
      ratingA: Number(ratingA),
      ratingB: Number(ratingB),
    });

    setLabel('');
    setWeight('3');
    setRatingA('7');
    setRatingB('7');
    setErrors({});
  }

  return (
    <div className="space-y-5">
      {/* Add shared criterion form */}
      <form
        onSubmit={handleAdd}
        noValidate
        className="no-print rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
        aria-label="Add shared weighted criterion"
      >
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-4">
            <label
              htmlFor="wm-label"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
            >
              Shared Criterion
            </label>
            <input
              id="wm-label"
              type="text"
              value={label}
              onChange={(e) => {
                setLabel(e.target.value);
                if (errors.label) setErrors((p) => ({ ...p, label: '' }));
              }}
              placeholder="e.g., Price, Battery life, Performance"
              aria-invalid={Boolean(errors.label)}
              className={`w-full rounded-xl border px-3.5 py-2.5 text-sm ${
                errors.label
                  ? 'border-rose-400 bg-rose-50/40'
                  : 'border-slate-200 bg-slate-50/70 focus:border-indigo-500'
              }`}
            />
          </div>

          <div className="lg:col-span-2">
            <label
              htmlFor="wm-weight"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
            >
              Weight (1–5)
            </label>
            <input
              id="wm-weight"
              type="number"
              min={1}
              max={5}
              step={1}
              value={weight}
              onChange={(e) => {
                setWeight(e.target.value);
                if (errors.weight) setErrors((p) => ({ ...p, weight: '' }));
              }}
              className={`w-full rounded-xl border px-3 py-2.5 text-sm font-semibold tabular-nums ${
                errors.weight ? 'border-rose-400 bg-rose-50/40' : 'border-slate-200 bg-slate-50/70'
              }`}
            />
          </div>

          <div className="lg:col-span-2">
            <label
              htmlFor="wm-rating-a"
              className="mb-1.5 block truncate text-xs font-semibold uppercase tracking-wide text-indigo-700"
              title={nameA}
            >
              {nameA} (1–10)
            </label>
            <input
              id="wm-rating-a"
              type="number"
              min={1}
              max={10}
              step={1}
              value={ratingA}
              onChange={(e) => {
                setRatingA(e.target.value);
                if (errors.ratingA) setErrors((p) => ({ ...p, ratingA: '' }));
              }}
              className={`w-full rounded-xl border px-3 py-2.5 text-sm font-semibold tabular-nums ${
                errors.ratingA ? 'border-rose-400 bg-rose-50/40' : 'border-indigo-200 bg-indigo-50/40'
              }`}
            />
          </div>

          <div className="lg:col-span-2">
            <label
              htmlFor="wm-rating-b"
              className="mb-1.5 block truncate text-xs font-semibold uppercase tracking-wide text-teal-700"
              title={nameB}
            >
              {nameB} (1–10)
            </label>
            <input
              id="wm-rating-b"
              type="number"
              min={1}
              max={10}
              step={1}
              value={ratingB}
              onChange={(e) => {
                setRatingB(e.target.value);
                if (errors.ratingB) setErrors((p) => ({ ...p, ratingB: '' }));
              }}
              className={`w-full rounded-xl border px-3 py-2.5 text-sm font-semibold tabular-nums ${
                errors.ratingB ? 'border-rose-400 bg-rose-50/40' : 'border-teal-200 bg-teal-50/40'
              }`}
            />
          </div>

          <div className="lg:col-span-2">
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add Row
            </button>
          </div>
        </div>

        {Object.values(errors).some(Boolean) && (
          <div className="mt-3 space-y-1" role="alert">
            {Object.values(errors)
              .filter(Boolean)
              .map((msg) => (
                <p
                  key={msg}
                  className="flex items-center gap-1.5 text-xs font-medium text-rose-600"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {msg}
                </p>
              ))}
          </div>
        )}
      </form>

      {/* Interactive Matrix Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {decision.sharedCriteria.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <p className="text-sm font-medium text-slate-600">No shared criteria added yet.</p>
            <p className="mt-1 text-xs text-slate-400">
              Add factors like Price, Battery, or Schedule and rate both options from 1 to 10.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-600">
                <tr>
                  <th className="px-4 py-3.5">Criterion</th>
                  <th className="px-4 py-3.5">Weight (1–5)</th>
                  <th className="px-4 py-3.5 text-indigo-700">{nameA} Rating (1–10)</th>
                  <th className="px-4 py-3.5 text-teal-700">{nameB} Rating (1–10)</th>
                  <th className="px-4 py-3.5 text-right">Weighted Pts</th>
                  <th className="no-print px-3 py-3.5 text-right">
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {decision.sharedCriteria.map((row) => {
                  const ptsA = row.weight * row.ratingA;
                  const ptsB = row.weight * row.ratingB;
                  return (
                    <tr key={row.id} className="transition hover:bg-slate-50/60">
                      <td className="px-4 py-3">
                        <input
                          type="text"
                          value={row.label}
                          aria-label={`Criterion name for ${row.label}`}
                          onChange={(e) => {
                            if (e.target.value.trim().length > 0) {
                              onUpdateCriterion(row.id, { label: e.target.value });
                            }
                          }}
                          className="w-full rounded-lg border border-transparent bg-transparent px-2 py-1 font-medium text-slate-900 hover:border-slate-200 focus:border-indigo-400 focus:bg-white"
                        />
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <select
                            aria-label={`Weight for ${row.label}`}
                            value={row.weight}
                            onChange={(e) =>
                              onUpdateCriterion(row.id, { weight: Number(e.target.value) })
                            }
                            className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs font-semibold tabular-nums"
                          >
                            {[1, 2, 3, 4, 5].map((w) => (
                              <option key={w} value={w}>
                                {w} — {getWeightLabel(w)}
                              </option>
                            ))}
                          </select>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <input
                            type="range"
                            min={1}
                            max={10}
                            step={1}
                            aria-label={`${nameA} rating for ${row.label}`}
                            value={row.ratingA}
                            onChange={(e) =>
                              onUpdateCriterion(row.id, { ratingA: Number(e.target.value) })
                            }
                            className="dmh-slider max-w-[110px]"
                          />
                          <span className="w-8 rounded-md bg-indigo-50 px-1.5 py-0.5 text-center text-xs font-bold tabular-nums text-indigo-800">
                            {row.ratingA}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <input
                            type="range"
                            min={1}
                            max={10}
                            step={1}
                            aria-label={`${nameB} rating for ${row.label}`}
                            value={row.ratingB}
                            onChange={(e) =>
                              onUpdateCriterion(row.id, { ratingB: Number(e.target.value) })
                            }
                            className="dmh-slider-teal max-w-[110px]"
                          />
                          <span className="w-8 rounded-md bg-teal-50 px-1.5 py-0.5 text-center text-xs font-bold tabular-nums text-teal-800">
                            {row.ratingB}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-right text-xs font-bold tabular-nums">
                        <span className={ptsA >= ptsB ? 'text-indigo-700' : 'text-slate-500'}>
                          {ptsA}
                        </span>
                        <span className="mx-1 text-slate-300">vs</span>
                        <span className={ptsB >= ptsA ? 'text-teal-700' : 'text-slate-500'}>
                          {ptsB}
                        </span>
                      </td>
                      <td className="no-print px-3 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => onDeleteCriterion(row.id)}
                          aria-label={`Delete criterion "${row.label}"`}
                          className="rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
