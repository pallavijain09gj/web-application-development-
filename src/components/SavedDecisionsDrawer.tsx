import { X, Plus, Trash2, Clock } from 'lucide-react';
import { Decision } from '../types';
import { calculateScores, getOptionName } from '../utils/scoring';

interface SavedDecisionsDrawerProps {
  open: boolean;
  decisions: Decision[];
  activeId: string;
  onClose: () => void;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
  onCreateNew: () => void;
}

export function SavedDecisionsDrawer({
  open,
  decisions,
  activeId,
  onClose,
  onSelect,
  onDelete,
  onCreateNew,
}: SavedDecisionsDrawerProps) {
  if (!open) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="saved-drawer-title"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div>
            <h2 id="saved-drawer-title" className="text-base font-bold text-slate-900">
              Saved Decisions
            </h2>
            <p className="text-xs text-slate-500">Stored privately in browser localStorage</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close saved decisions drawer"
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 space-y-2.5 overflow-y-auto p-4">
          {decisions.map((d) => {
            const isActive = d.id === activeId;
            const res = calculateScores(d);
            const nameA = getOptionName(d, 'A');
            const nameB = getOptionName(d, 'B');
            const displayTitle = d.title.trim() || `${nameA} vs ${nameB}`;

            return (
              <div
                key={d.id}
                className={`rounded-xl border p-3.5 transition ${
                  isActive
                    ? 'border-indigo-300 bg-indigo-50/50'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onSelect(d.id);
                      onClose();
                    }}
                    className="min-w-0 flex-1 text-left"
                  >
                    <div className="flex items-center gap-2">
                      <p className="truncate text-sm font-bold text-slate-900">{displayTitle}</p>
                      {isActive && (
                        <span className="shrink-0 rounded-full bg-indigo-600 px-2 py-0.5 text-[10px] font-semibold text-white">
                          Active
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs text-slate-600">
                      {nameA} ({res.scoreA}) vs {nameB} ({res.scoreB})
                    </p>
                    <p className="mt-1 flex items-center gap-1 text-[11px] text-slate-400">
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      {new Date(d.updatedAt).toLocaleString()}
                    </p>
                  </button>

                  {decisions.length > 1 && (
                    <button
                      type="button"
                      onClick={() => onDelete(d.id)}
                      aria-label={`Delete decision "${displayTitle}"`}
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="border-t border-slate-200 p-4">
          <button
            type="button"
            onClick={() => {
              onCreateNew();
              onClose();
            }}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Start New Decision
          </button>
        </div>
      </div>
    </div>
  );
}
