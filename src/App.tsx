import { useEffect, useMemo, useState } from 'react';
import { Decision, ProConItem, ScoringMode, SharedCriterion } from './types';
import { DECISION_TEMPLATES, DecisionTemplate } from './data/templates';
import { calculateScores } from './utils/scoring';
import { createBlankDecision, createId, loadStoredState, saveStoredState } from './utils/storage';
import { validateDecisionMeta } from './utils/validation';
import { Header } from './components/Header';
import { SetupPanel } from './components/SetupPanel';
import { WinnerBanner } from './components/WinnerBanner';
import { ModeToggle } from './components/ModeToggle';
import { ProsConsBoard } from './components/ProsConsBoard';
import { WeightedMatrixBoard } from './components/WeightedMatrixBoard';
import { ResultsPanel } from './components/ResultsPanel';
import { SavedDecisionsDrawer } from './components/SavedDecisionsDrawer';
import { ExportModal } from './components/ExportModal';
import { ConfirmDialog } from './components/ConfirmDialog';

function getInitialState(): { activeDecisionId: string; decisions: Decision[] } {
  const stored = loadStoredState();
  if (stored) return stored;

  // Start first-time visitors with the realistic Laptop example so the app is immediately understandable
  const starter = DECISION_TEMPLATES[0].build();
  return {
    activeDecisionId: starter.id,
    decisions: [starter],
  };
}

export default function App() {
  const initial = useMemo(() => getInitialState(), []);
  const [decisions, setDecisions] = useState<Decision[]>(initial.decisions);
  const [activeDecisionId, setActiveDecisionId] = useState<string>(initial.activeDecisionId);
  const [metaErrors, setMetaErrors] = useState<Record<string, string>>({});
  const [lastSavedText, setLastSavedText] = useState<string>('Auto-saved');

  const [savedDrawerOpen, setSavedDrawerOpen] = useState(false);
  const [exportModalOpen, setExportModalOpen] = useState(false);
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);

  const activeDecision = useMemo(
    () => decisions.find((d) => d.id === activeDecisionId) ?? decisions[0],
    [decisions, activeDecisionId],
  );

  const scoreResult = useMemo(() => calculateScores(activeDecision), [activeDecision]);

  // Persist automatically to browser localStorage
  useEffect(() => {
    const ok = saveStoredState({ activeDecisionId, decisions });
    if (ok) {
      const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      setLastSavedText(`Saved at ${time}`);
    } else {
      setLastSavedText('Storage full');
    }
  }, [activeDecisionId, decisions]);

  function updateActiveDecision(updater: (prev: Decision) => Decision) {
    setDecisions((prev) =>
      prev.map((d) =>
        d.id === activeDecision.id
          ? { ...updater(d), updatedAt: new Date().toISOString() }
          : d,
      ),
    );
  }

  function handleChangeMeta(field: 'title' | 'optionA' | 'optionB', value: string) {
    const nextMeta = {
      title: field === 'title' ? value : activeDecision.title,
      optionA: field === 'optionA' ? value : activeDecision.optionA,
      optionB: field === 'optionB' ? value : activeDecision.optionB,
    };
    const validation = validateDecisionMeta(nextMeta.title, nextMeta.optionA, nextMeta.optionB);
    setMetaErrors(validation.errors);
    if (!validation.valid) return;

    updateActiveDecision((prev) => ({
      ...prev,
      [field]: value,
    }));
  }

  function handleChangeTieThreshold(value: number) {
    updateActiveDecision((prev) => ({ ...prev, tieThreshold: value }));
  }

  function handleChangeMode(mode: ScoringMode) {
    updateActiveDecision((prev) => ({ ...prev, mode }));
  }

  function handleAddProCon(item: Omit<ProConItem, 'id'>) {
    updateActiveDecision((prev) => ({
      ...prev,
      criteria: [...prev.criteria, { ...item, id: createId() }],
    }));
  }

  function handleUpdateProCon(id: string, patch: Omit<ProConItem, 'id'>) {
    updateActiveDecision((prev) => ({
      ...prev,
      criteria: prev.criteria.map((c) => (c.id === id ? { ...patch, id } : c)),
    }));
  }

  function handleDeleteProCon(id: string) {
    updateActiveDecision((prev) => ({
      ...prev,
      criteria: prev.criteria.filter((c) => c.id !== id),
    }));
  }

  function handleAddShared(criterion: Omit<SharedCriterion, 'id'>) {
    updateActiveDecision((prev) => ({
      ...prev,
      sharedCriteria: [...prev.sharedCriteria, { ...criterion, id: createId() }],
    }));
  }

  function handleUpdateShared(id: string, patch: Partial<Omit<SharedCriterion, 'id'>>) {
    updateActiveDecision((prev) => ({
      ...prev,
      sharedCriteria: prev.sharedCriteria.map((c) => (c.id === id ? { ...c, ...patch } : c)),
    }));
  }

  function handleDeleteShared(id: string) {
    updateActiveDecision((prev) => ({
      ...prev,
      sharedCriteria: prev.sharedCriteria.filter((c) => c.id !== id),
    }));
  }

  function handleLoadTemplate(template: DecisionTemplate) {
    const newDecision = template.build();
    setDecisions((prev) => [newDecision, ...prev]);
    setActiveDecisionId(newDecision.id);
    setMetaErrors({});
  }

  function handleNewDecision() {
    const blank = createBlankDecision({
      mode: activeDecision.mode,
    });
    setDecisions((prev) => [blank, ...prev]);
    setActiveDecisionId(blank.id);
    setMetaErrors({});
  }

  function handleConfirmReset() {
    updateActiveDecision((prev) => ({
      ...prev,
      criteria: [],
      sharedCriteria: [],
    }));
    setResetConfirmOpen(false);
  }

  function handleDeleteDecision(id: string) {
    setDecisions((prev) => {
      if (prev.length <= 1) return prev;
      const filtered = prev.filter((d) => d.id !== id);
      if (id === activeDecisionId) {
        setActiveDecisionId(filtered[0].id);
      }
      return filtered;
    });
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header
        savedCount={decisions.length}
        lastSavedText={lastSavedText}
        onOpenSaved={() => setSavedDrawerOpen(true)}
        onOpenExport={() => setExportModalOpen(true)}
        onReset={() => setResetConfirmOpen(true)}
        onNewDecision={handleNewDecision}
      />

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
        <SetupPanel
          decision={activeDecision}
          errors={metaErrors}
          onChangeMeta={handleChangeMeta}
          onChangeTieThreshold={handleChangeTieThreshold}
          onLoadTemplate={handleLoadTemplate}
        />

        <WinnerBanner decision={activeDecision} result={scoreResult} />

        <div className="space-y-4">
          <ModeToggle mode={activeDecision.mode} onChangeMode={handleChangeMode} />

          {activeDecision.mode === 'pros-cons' ? (
            <ProsConsBoard
              decision={activeDecision}
              onAddItem={handleAddProCon}
              onUpdateItem={handleUpdateProCon}
              onDeleteItem={handleDeleteProCon}
            />
          ) : (
            <WeightedMatrixBoard
              decision={activeDecision}
              onAddCriterion={handleAddShared}
              onUpdateCriterion={handleUpdateShared}
              onDeleteCriterion={handleDeleteShared}
            />
          )}
        </div>

        <ResultsPanel decision={activeDecision} result={scoreResult} />
      </main>

      <footer className="border-t border-slate-200/80 bg-white py-6 text-center text-xs text-slate-500">
        <p>
          Decision Matrix Helper — All decisions stay privately inside your browser&apos;s{' '}
          <code className="rounded bg-slate-100 px-1.5 py-0.5 text-slate-700">localStorage</code>.
          No accounts, no backend, no tracking.
        </p>
      </footer>

      <SavedDecisionsDrawer
        open={savedDrawerOpen}
        decisions={decisions}
        activeId={activeDecision.id}
        onClose={() => setSavedDrawerOpen(false)}
        onSelect={setActiveDecisionId}
        onDelete={handleDeleteDecision}
        onCreateNew={handleNewDecision}
      />

      <ExportModal
        open={exportModalOpen}
        decision={activeDecision}
        result={scoreResult}
        onClose={() => setExportModalOpen(false)}
      />

      <ConfirmDialog
        open={resetConfirmOpen}
        title="Reset current decision?"
        message="This will remove all pros, cons, and shared criteria from the current decision while keeping your decision title and option names."
        confirmLabel="Clear all items"
        destructive
        onConfirm={handleConfirmReset}
        onCancel={() => setResetConfirmOpen(false)}
      />
    </div>
  );
}
