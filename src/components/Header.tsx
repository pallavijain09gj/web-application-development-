import {
  Scale,
  Download,
  RotateCcw,
  Plus,
  FolderClock,
  ShieldCheck,
} from 'lucide-react';
import { APP_CONFIG } from '../config';

interface HeaderProps {
  savedCount: number;
  lastSavedText: string;
  onOpenSaved: () => void;
  onOpenExport: () => void;
  onReset: () => void;
  onNewDecision: () => void;
}

export function Header({
  savedCount,
  lastSavedText,
  onOpenSaved,
  onOpenExport,
  onReset,
  onNewDecision,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <div
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-teal-600 text-white shadow-sm"
            aria-hidden="true"
          >
            <Scale className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-base font-bold tracking-tight text-slate-900 sm:text-lg">
              {APP_CONFIG.appName}
            </h1>
            <p className="flex items-center gap-1.5 text-xs text-slate-500">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
              <span>Stored locally in your browser • {lastSavedText}</span>
            </p>
          </div>
        </div>

        <nav className="no-print flex flex-wrap items-center gap-2" aria-label="Primary actions">
          <button
            type="button"
            onClick={onOpenSaved}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 sm:text-sm"
          >
            <FolderClock className="h-4 w-4 text-slate-500" aria-hidden="true" />
            <span>Saved</span>
            <span className="rounded-full bg-slate-100 px-1.5 py-0.5 text-xs font-semibold text-slate-700">
              {savedCount}
            </span>
          </button>

          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition hover:border-amber-300 hover:bg-amber-50 hover:text-amber-800 sm:text-sm"
            title="Clear all items from the current decision"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Reset</span>
          </button>

          <button
            type="button"
            onClick={onNewDecision}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 sm:text-sm"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>New</span>
          </button>

          <button
            type="button"
            onClick={onOpenExport}
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-slate-800 sm:text-sm"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Export</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
