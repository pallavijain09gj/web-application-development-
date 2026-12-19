# Decision Matrix Helper

A clean, fast, privacy-first web application to compare two choices (such as two laptops, two college clubs, or two job offers) across weighted pros and cons — or using a full shared-criteria weighted decision matrix.

Everything runs **100% in your browser** with instant live scoring and `localStorage` persistence. No account, no backend, and no tracking.

---

## Key Features

### Dual Scoring Modes
- **Pros & Cons Mode (Weighted):** Add pros (`+weight`) and cons (`−weight`) for Option A and Option B with weights from `1` (Minor) to `5` (Critical).
  - Formula: `Option Score = Σ (+Pro weight) − Σ (Con weight)`
- **Weighted Decision Matrix Mode:** Define shared criteria across both options (e.g., Price, Battery life, Portability), set a weight (`1–5`), and rate each option (`1–10`).
  - Formula: `Option Score = Σ (Weight × Rating)`

### Complete Functionality
- **Live Setup:** Edit the decision title, Option A name, Option B name, and configurable tie threshold (`0%`, `5%`, `10%`, `15%`).
- **Sample Templates:** Try realistic pre-filled examples (*Which laptop to buy?* and *Which campus club to join?*) in one click.
- **Full CRUD & Inline Editing:** Add, edit, move between options, and delete criteria with immediate recalculation.
- **Winner Banner:** Live recommendation showing both scores, exact point difference, percentage gap, or **"Tie / too close to call"** when within the threshold.
- **Visual Results Panel:**
  - Accessible horizontal comparison bar chart (supports negative scores cleanly in Pros & Cons mode).
  - Side-by-side comparison table.
  - Top 3 contributing factors driving the result.
- **Local Persistence & History:** Auto-saves to `localStorage` with a **Saved Decisions** drawer so multiple comparisons persist across browser refreshes.
- **Export Options:** Copy a clean formatted summary to clipboard, download as a `.txt` report, or Print / Save as PDF.
- **Strict Validation:** Blocks empty labels, weights outside `1–5`, and ratings outside `1–10` with friendly, accessible inline error messages.
- **Accessibility:** Labeled inputs, visible keyboard focus indicators, `aria-live` winner updates, and icons + text labels so Pro vs Con never relies on color alone.

---

## Tech Stack

- **React 18** + **TypeScript**
- **Vite 5**
- **Tailwind CSS 3**
- **Lucide React** (crisp accessible icons)
- **Vitest** (unit tests for scoring & validation logic)

---

## Project Structure

```text
decision-matrix-helper/
├── .env.example              # Public configuration placeholders
├── .gitignore
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── config.ts             # Safe environment variable defaults
    ├── types.ts              # Core data models
    ├── App.tsx               # Main application state & layout
    ├── index.css             # Tailwind styles + print/PDF rules
    ├── data/
    │   └── templates.ts      # Example laptop & club templates
    ├── utils/
    │   ├── scoring.ts        # Live score, tie, and top-3 factor logic
    │   ├── validation.ts     # Form & input validation
    │   ├── storage.ts        # Browser localStorage helpers
    │   ├── export.ts         # Text summary & .txt export helpers
    │   └── __tests__/
    │       └── scoring.test.ts
    └── components/
        ├── Header.tsx
        ├── SetupPanel.tsx
        ├── WinnerBanner.tsx
        ├── ModeToggle.tsx
        ├── ProsConsBoard.tsx
        ├── WeightedMatrixBoard.tsx
        ├── ResultsPanel.tsx
        ├── ScoreBarChart.tsx
        ├── SavedDecisionsDrawer.tsx
        ├── ExportModal.tsx
        └── ConfirmDialog.tsx
```

---

## Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/pallavijain09gj/web-application-development-.git
cd web-application-development-
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables (optional)
Copy `.env.example` to `.env.local` if you want to customize default settings:
```bash
cp .env.example .env.local
```

| Variable | Default | Description |
| --- | --- | --- |
| `VITE_APP_NAME` | `Decision Matrix Helper` | App title displayed in the header |
| `VITE_DEFAULT_TIE_THRESHOLD` | `5` | Default tie percentage threshold (`0–50`) |
| `VITE_STORAGE_KEY` | `dmh_decisions_v1` | Key used for browser `localStorage` |

> **Security note:** Never place secret keys or API tokens in `VITE_*` variables, as Vite exposes them to client-side code.

### 4. Run locally
```bash
npm run dev
```
Open the local URL printed by Vite (typically `http://localhost:5173`).

---

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check and build the production bundle into `dist/` |
| `npm run preview` | Preview the built production app locally |
| `npm run typecheck` | Run TypeScript type checking |
| `npm test` | Run unit tests with Vitest |

---

## Privacy & Compatibility

- All user decisions stay strictly in the browser's `localStorage`.
- Tested for modern Chrome, Edge, Firefox, and Safari on desktop and mobile viewports.
