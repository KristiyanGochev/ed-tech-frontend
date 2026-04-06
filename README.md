# Frontend — EdTech Assessment Platform

Angular 21 + Angular Material frontend for the EdTech Assessment Platform. Teachers can record student assessments in different formats, and district admins can view cross-school performance reports.

---

## Tech stack and why

**Angular 21** — The assessment form changes shape based on the active config (numeric input vs rubric grid vs toggle), which Angular handles well with reactive forms and signals. Used the newer `input()`/`output()` signal APIs and `@if`/`@for` control flow throughout rather than the older decorator approach.

**Angular Material** — Gets you a clean, consistent UI without building a component library from scratch. All the form fields, tables, chips and spinners come from Material.

**Signals for loading state** — Angular's new control flow only reacts to signals, not plain property mutations. Learned this the hard way when the spinner wouldn't dismiss — switched to `signal(false)` and it works correctly.

**Standalone components** — No `NgModule`, everything imported directly per component. Cleaner and easier to tree-shake.

---

## Prerequisites

- Node.js 18+
- npm
- Angular CLI (`npm install -g @angular/cli`)
- The backend running at `http://localhost:8000` (see `backend/README.md`)

---

## Setup

All commands should be run from inside the `frontend/` folder.

**1. Install dependencies**

```bash
npm install
```

**2. Start the dev server**

```bash
ng serve
```

The app will be available at `http://localhost:4200`.

The backend must be running at the same time — the frontend calls `http://localhost:8000/api/v1`.

---

## Using the app

The top navigation bar has two pages.

### Assessments

For teachers to record student results.

1. **Select a school and program** — the app fetches the active assessment format for that combination automatically
2. **Select yourself as the teacher** — there's no login in this demo, so you pick from the list of teachers assigned to that school
3. **Fill in the assessment form** — the form adapts to the configured format:
   - *Numeric* — a number input with the allowed min/max shown in the label
   - *Pass/Fail* — a toggle
   - *Rubric* — one number input per criterion, each rated 0 to the configured max
4. **View student history** — pick a student from the dropdown below the form to see all their past assessments across all programs, with the format and config version recorded at the time

### District Reports

For district administrators.

- **Summary** — pick a program and load a table showing how every school in the district is performing. Results are normalised to a 0–100% scale so schools using different formats can be compared. Schools above 70% are highlighted green, below 70% in red.
- **Comparison** — pick a program and two schools to compare them side by side. If the two schools use different assessment formats, a warning banner is shown since the comparison is based on normalised scores and may not reflect equivalent evaluation criteria.

---

## Project structure

```
src/app/
├── core/
│   ├── models/          TypeScript interfaces for all API responses
│   └── services/        One service per domain (assessment, school, student, teacher, report, configuration)
├── components/
│   ├── assessment-form/         Reactive form that adapts to NUMERIC / RUBRIC / PASS_FAIL
│   └── results-history/         Student assessment history table
└── pages/
    ├── assessment-page/         Teacher workflow (steps 1–4)
    └── reports-page/            District summary and school comparison
```

---

## What I'd build next

**Authentication & role-based views** — The teacher dropdown is a placeholder for a proper login flow. With JWT auth, each role would get a different experience: admins land on the reports dashboard, teachers see only their assigned schools and students, and students get a read-only view of their own history. Route guards would enforce access on the frontend, JWT claims on the backend.

**Configuration management page** — There's a backend endpoint (`POST /api/v1/configurations`) to set or change a school's assessment format, but no UI for it yet. A district admin would need this to switch a school from numeric to rubric scoring without calling the API directly.

**Date range filtering on reports** — The reports page currently shows all-time performance. Adding a date range picker would let admins filter by semester or academic year and track trends over time.

**Better comparison UI** — The school comparison card could show a simple bar chart instead of just a percentage. Visual comparison is much easier to read at a glance, especially when presenting to non-technical stakeholders.

**Empty state handling** — If a school has no assessments recorded yet it silently disappears from the summary table. A clearer empty state (e.g. showing the school with "No data yet") would make it obvious that the school is enrolled in the program but hasn't been assessed.

**Lazy loading** — The app loads all pages upfront. Splitting routes with `loadComponent: () => import(...)` would reduce the initial bundle size as the app grows.

**Multi-language support** — Schools across different districts may operate in different languages. Adding Angular's built-in `i18n` module would allow the UI to be translated without touching the component logic. All labels, error messages, and table headers would be marked for translation, and a separate locale build would be produced per language.

**Environments, CI/CD & deployment** — Same setup as the backend: local and staging environments mapped to `develop` and `staging` branches, CI running linting and tests on every PR. Angular builds to static files so the natural hosting target is **S3 + CloudFront**. The CD pipeline would include a **Lambda** step to invalidate the CloudFront cache after each deployment, otherwise edge locations keep serving the old build. If SSR becomes necessary, Angular Universal on ECS Fargate would be the move.

**Tests** — No automated tests yet. The plan is unit tests with **Jasmine and Karma** for the components and services (especially the assessment form logic), and e2e tests with **Cypress** or **Playwright** covering the full teacher workflow end to end.
