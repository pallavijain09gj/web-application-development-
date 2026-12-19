import { FormEvent, useState } from 'react';
import {
  PlusCircle,
  MinusCircle,
  Pencil,
  Trash2,
  Check,
  X,
  AlertCircle,
  Plus,
} from 'lucide-react';
import { CriterionType, Decision, OptionKey, ProConItem } from '../types';
import { getOptionName, getWeightLabel } from '../utils/scoring';
import { validateProConInput } from '../utils/validation';

interface ProsConsBoardProps {
  decision: Decision;
  onAddItem: (item: Omit<ProConItem, 'id'>) => void;
  onUpdateItem: (id: string, patch: Omit<ProConItem, 'id'>) => void;
  onDeleteItem: (id: string) => void;
}

export function ProsConsBoard({
  decision,
  onAddItem,
  onUpdateItem,
  onDeleteItem,
}: ProsConsBoardProps) {
  const nameA = getOptionName(decision, 'A');
  const nameB = getOptionName(decision, 'B');

  // Add form state
  const [label, setLabel] = useState('');
  const [type, setType] = useState<CriterionType>('pro');
  const [option, setOption] = useState<OptionKey>('A');
  const [weight, setWeight] = useState<string>('3');
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  // Inline edit state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editLabel, setEditLabel] = useState('');
  const [editType, setEditType] = useState<CriterionType>('pro');
  const [editOption, setEditOption] = useState<OptionKey>('A');
  const [editWeight, setEditWeight] = useState<string>('3');
  const [editErrors, setEditErrors] = useState<Record<string, string>>({});

  const numericWeight = Number(weight);
  const sliderWeight =
    Number.isFinite(numericWeight) && numericWeight >= 1 && numericWeight <= 5
      ? Math.round(numericWeight)
      : 3;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const validation = validateProConInput(label, weight);
    if (!validation.valid) {
      setFormErrors(validation.errors);
      return;
    }

    onAddItem({
      label: label.trim(),
      type,
      option,
      weight: Number(weight),
    });

    setLabel('');
    setWeight('3');
    setFormErrors({});
  }

  function startEdit(item: ProConItem) {
    setEditingId(item.id);
    setEditLabel(item.label);
    setEditType(item.type);
    setEditOption(item.option);
    setEditWeight(String(item.weight));
    setEditErrors({});
  }

  function cancelEdit() {
    setEditingId(null);
    setEditErrors({});
  }

  function saveEdit(id: string) {
    const validation = validateProConInput(editLabel, editWeight);
    if (!validation.valid) {
      setEditErrors(validation.errors);
      return;
    }
    onUpdateItem(id, {
      label: editLabel.trim(),
      type: editType,
      option: editOption,
      weight: Number(editWeight),
    });
    setEditingId(null);
    setEditErrors({});
  }

  const itemsA = decision.criteria.filter((c) => c.option === 'A');
  const itemsB = decision.criteria.filter((c) => c.option === 'B');

  function renderColumn(optKey: OptionKey, items: ProConItem[]) {
    const optName = optKey === 'A' ? nameA : nameB;
    const isA = optKey === 'A';
    const prosSum = items.filter((i) => i.type === 'pro').reduce((s, i) => s + i.weight, 0);
    const consSum = items.filter((i) => i.type === 'con').reduce((s, i) => s + i.weight, 0);
    const total = prosSum - consSum;

    return (
      <div
        className={`rounded-2xl border bg-white p-4 shadow-sm sm:p-5 ${
          isA ? 'border-indigo-200/80' : 'border-teal-200/80'
        }`}
      >
        <div className="mb-4 flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div className="flex min-w-0 items-center gap-2">
            <span
              className={`h-3 w-3 shrink-0 rounded-full ${isA ? 'bg-indigo-600' : 'bg-teal-600'}`}
              aria-hidden="true"
            />
            <h3 className="truncate text-base font-bold text-slate-900" title={optName}>
              {optName}
            </h3>
            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
              {items.length}
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold tabular-nums">
            <span className="text-emerald-700" title="Total Pros">
              +{prosSum}
            </span>
            <span className="text-rose-700" title="Total Cons">
              −{consSum}
            </span>
            <span
              className={`rounded-lg px-2 py-1 ${
                isA ? 'bg-indigo-50 text-indigo-800' : 'bg-teal-50 text-teal-800'
              }`}
            >
              = {total > 0 ? `+${total}` : total}
            </span>
          </div>
        </div>

        {items.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/70 px-4 py-8 text-center">
            <p className="text-sm font-medium text-slate-500">No pros or cons yet for {optName}.</p>
            <p className="mt-1 text-xs text-slate-400">Use the form above to add your first point.</p>
          </div>
        ) : (
          <ul className="space-y-2.5" aria-label={`Pros and cons for ${optName}`}>
            {items.map((item) => {
              const isEditing = editingId === item.id;
              const isPro = item.type === 'pro';

              if (isEditing) {
                return (
                  <li
                    key={item.id}
                    className="rounded-xl border border-indigo-300 bg-indigo-50/40 p-3"
                  >
                    <div className="space-y-2.5">
                      <div>
                        <label
                          htmlFor={`edit-label-${item.id}`}
                          className="mb-1 block text-xs font-semibold text-slate-700"
                        >
                          Description
                        </label>
                        <input
                          id={`edit-label-${item.id}`}
                          type="text"
                          value={editLabel}
                          onChange={(e) => {
                            setEditLabel(e.target.value);
                            if (editErrors.label) setEditErrors((p) => ({ ...p, label: '' }));
                          }}
                          className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm focus:border-indigo-500"
                        />
                        {editErrors.label && (
                          <p role="alert" className="mt-1 text-xs font-medium text-rose-600">
                            {editErrors.label}
                          </p>
                        )}
                      </div>

                      <div className="grid grid-cols-3 gap-2">
                        <div>
                          <label
                            htmlFor={`edit-opt-${item.id}`}
                            className="mb-1 block text-xs font-medium text-slate-600"
                          >
                            Option
                          </label>
                          <select
                            id={`edit-opt-${item.id}`}
                            value={editOption}
                            onChange={(e) => setEditOption(e.target.value as OptionKey)}
                            className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs font-medium"
                          >
                            <option value="A">{nameA}</option>
                            <option value="B">{nameB}</option>
                          </select>
                        </div>
                        <div>
                          <label
                            htmlFor={`edit-type-${item.id}`}
                            className="mb-1 block text-xs font-medium text-slate-600"
                          >
                            Type
                          </label>
                          <select
                            id={`edit-type-${item.id}`}
                            value={editType}
                            onChange={(e) => setEditType(e.target.value as CriterionType)}
                            className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs font-medium"
                          >
                            <option value="pro">+ Pro</option>
                            <option value="con">− Con</option>
                          </select>
                        </div>
                        <div>
                          <label
                            htmlFor={`edit-weight-${item.id}`}
                            className="mb-1 block text-xs font-medium text-slate-600"
                          >
                            Weight (1–5)
                          </label>
                          <input
                            id={`edit-weight-${item.id}`}
                            type="number"
                            min={1}
                            max={5}
                            step={1}
                            value={editWeight}
                            onChange={(e) => {
                              setEditWeight(e.target.value);
                              if (editErrors.weight) setEditErrors((p) => ({ ...p, weight: '' }));
                            }}
                            className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs font-medium"
                          />
                        </div>
                      </div>
                      {editErrors.weight && (
                        <p role="alert" className="text-xs font-medium text-rose-600">
                          {editErrors.weight}
                        </p>
                      )}

                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={cancelEdit}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                        >
                          <X className="h-3.5 w-3.5" aria-hidden="true" />
                          Cancel
                        </button>
                        <button
                          type="button"
                          onClick={() => saveEdit(item.id)}
                          className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
                        >
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          Save
                        </button>
                      </div>
                    </div>
                  </li>
                );
              }

              return (
                <li
                  key={item.id}
                  className={`group flex items-start justify-between gap-3 rounded-xl border p-3 transition ${
                    isPro
                      ? 'border-emerald-200/80 bg-emerald-50/40 hover:bg-emerald-50/70'
                      : 'border-rose-200/80 bg-rose-50/40 hover:bg-rose-50/70'
                  }`}
                >
                  <div className="flex min-w-0 items-start gap-2.5">
                    <span
                      className={`mt-0.5 inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-0.5 text-xs font-bold tabular-nums ${
                        isPro
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-rose-100 text-rose-800'
                      }`}
                    >
                      {isPro ? (
                        <PlusCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <MinusCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      <span>
                        {isPro ? 'Pro' : 'Con'} {isPro ? `+${item.weight}` : `−${item.weight}`}
                      </span>
                    </span>
                    <div className="min-w-0">
                      <p className="break-words text-sm font-medium text-slate-900">{item.label}</p>
                      <p className="mt-0.5 text-[11px] text-slate-500">
                        Weight {item.weight}/5 ({getWeightLabel(item.weight)})
                      </p>
                    </div>
                  </div>

                  <div className="no-print flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      onClick={() => startEdit(item)}
                      aria-label={`Edit "${item.label}"`}
                      className="rounded-lg p-1.5 text-slate-500 transition hover:bg-white hover:text-indigo-700"
                    >
                      <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteItem(item.id)}
                      aria-label={`Delete "${item.label}"`}
                      className="rounded-lg p-1.5 text-slate-500 transition hover:bg-white hover:text-rose-700"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Add criterion form */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="no-print rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
        aria-label="Add a pro or con"
      >
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-4">
            <label
              htmlFor="pc-label"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
            >
              Criterion / Factor
            </label>
            <input
              id="pc-label"
              type="text"
              value={label}
              onChange={(e) => {
                setLabel(e.target.value);
                if (formErrors.label) setFormErrors((p) => ({ ...p, label: '' }));
              }}
              placeholder="e.g., Great battery life, High price..."
              aria-invalid={Boolean(formErrors.label)}
              aria-describedby={formErrors.label ? 'pc-label-error' : undefined}
              className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:bg-white ${
                formErrors.label
                  ? 'border-rose-400 bg-rose-50/50 focus:border-rose-500'
                  : 'border-slate-200 bg-slate-50/70 focus:border-indigo-500'
              }`}
            />
          </div>

          <div className="lg:col-span-2">
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
              Option
            </span>
            <div className="grid grid-cols-2 rounded-xl border border-slate-200 bg-slate-50 p-1">
              <button
                type="button"
                onClick={() => setOption('A')}
                aria-pressed={option === 'A'}
                className={`truncate rounded-lg px-2 py-1.5 text-xs font-semibold transition ${
                  option === 'A'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                title={nameA}
              >
                {nameA.length > 8 ? 'Opt A' : nameA}
              </button>
              <button
                type="button"
                onClick={() => setOption('B')}
                aria-pressed={option === 'B'}
                className={`truncate rounded-lg px-2 py-1.5 text-xs font-semibold transition ${
                  option === 'B'
                    ? 'bg-teal-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                title={nameB}
              >
                {nameB.length > 8 ? 'Opt B' : nameB}
              </button>
            </div>
          </div>

          <div className="lg:col-span-2">
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
              Type
            </span>
            <div className="grid grid-cols-2 rounded-xl border border-slate-200 bg-slate-50 p-1">
              <button
                type="button"
                onClick={() => setType('pro')}
                aria-pressed={type === 'pro'}
                className={`inline-flex items-center justify-center gap-1 rounded-lg px-2 py-1.5 text-xs font-semibold transition ${
                  type === 'pro'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <PlusCircle className="h-3.5 w-3.5" aria-hidden="true" />
                Pro
              </button>
              <button
                type="button"
                onClick={() => setType('con')}
                aria-pressed={type === 'con'}
                className={`inline-flex items-center justify-center gap-1 rounded-lg px-2 py-1.5 text-xs font-semibold transition ${
                  type === 'con'
                    ? 'bg-rose-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <MinusCircle className="h-3.5 w-3.5" aria-hidden="true" />
                Con
              </button>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <label
                htmlFor="pc-weight-input"
                className="text-xs font-semibold uppercase tracking-wide text-slate-600"
              >
                Weight (1–5)
              </label>
              <span className="text-[11px] font-semibold text-indigo-700">
                {getWeightLabel(sliderWeight)}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="range"
                min={1}
                max={5}
                step={1}
                aria-label="Weight slider from 1 (minor) to 5 (critical)"
                value={sliderWeight}
                onChange={(e) => {
                  setWeight(e.target.value);
                  if (formErrors.weight) setFormErrors((p) => ({ ...p, weight: '' }));
                }}
                className="dmh-slider"
              />
              <input
                id="pc-weight-input"
                type="number"
                value={weight}
                onChange={(e) => {
                  setWeight(e.target.value);
                  if (formErrors.weight) setFormErrors((p) => ({ ...p, weight: '' }));
                }}
                aria-invalid={Boolean(formErrors.weight)}
                aria-describedby={formErrors.weight ? 'pc-weight-error' : undefined}
                className={`w-14 rounded-lg border px-2 py-2 text-center text-sm font-bold tabular-nums ${
                  formErrors.weight
                    ? 'border-rose-400 bg-rose-50 text-rose-700'
                    : 'border-slate-200 bg-slate-50 text-slate-900'
                }`}
              />
            </div>
          </div>

          <div className="lg:col-span-2">
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add Item
            </button>
          </div>
        </div>

        {(formErrors.label || formErrors.weight) && (
          <div className="mt-3 flex flex-col gap-1" role="alert">
            {formErrors.label && (
              <p
                id="pc-label-error"
                className="flex items-center gap-1.5 text-xs font-medium text-rose-600"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {formErrors.label}
              </p>
            )}
            {formErrors.weight && (
              <p
                id="pc-weight-error"
                className="flex items-center gap-1.5 text-xs font-medium text-rose-600"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {formErrors.weight}
              </p>
            )}
          </div>
        )}
      </form>

      {/* Two side-by-side columns */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {renderColumn('A', itemsA)}
        {renderColumn('B', itemsB)}
      </div>
    </div>
  );
}
