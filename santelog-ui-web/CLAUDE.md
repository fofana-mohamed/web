# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm start          # Dev server on http://localhost:3000
npm run build      # Production build
npm test           # Run tests (Jest + React Testing Library, watch mode)
npm test -- --watchAll=false           # Run tests once
npm test -- --testPathPattern=MyFile   # Run a single test file
```

## Architecture

SanteLog is a healthcare management demo app built with React 19, TypeScript, and MUI v7. It uses Create React App with no ejection.

### Role-Based Structure

Three user roles drive routing, navigation, and UI:
- **Patient** (`/patient/*`) — dashboard, appointments, messages, records, prescriptions, profile
- **Doctor** (`/doctor/*`) — dashboard, schedule, patients, patient detail, clinical notes, messages
- **Front Desk** (`/frontdesk/*`) — dashboard, check-in workflow, scheduling, patient lookup, registration

Auth is managed via `AuthContext` (React Context, no external state library). `ProtectedRoute` guards routes by role and redirects unauthenticated users to `/login`.

### Data Flow

There is no backend. All data lives in `src/mocks/data/` as in-memory arrays. Services in `src/mocks/services/` wrap these with async functions using a 300ms simulated delay. Pages call services directly via `useState`/`useEffect`. The hardcoded "today" date is `2026-03-02`.

### Layout

`App.tsx` → React Router v7 → `ProtectedRoute` → `AppShell` (TopBar + Sidebar + Outlet). Sidebar is 240px and navigation items are role-specific.

## Key Conventions

- **Styling**: MUI `sx` prop exclusively — no CSS files, no styled-components beyond what MUI uses internally
- **Components**: Functional with `React.FC`, default exports, barrel re-exports via `index.ts` files
- **MUI Grid**: Uses `size` prop (`size={{ xs: 12, md: 6 }}`) not the deprecated `xs`/`md` props
- **Theme**: Custom theme in `src/theme.ts` — primary `#1565C0`, secondary `#2E7D32`, 12px border radius on cards/paper
- **Models**: TypeScript interfaces in `src/models/`, re-exported from `src/models/index.ts`
- **Status types**: `StatusChip` component handles all status display with a color map — use it for any status rendering
- **Dialog pattern**: See `DoctorClinicalNotes.tsx` or `PrescriptionQRDialog.tsx` — MUI Dialog/DialogTitle/DialogContent/DialogActions
- **Service mutation pattern**: Services mutate the in-memory array then return a spread copy (`{ ...item }`)
- **ID generation**: `${prefix}-${Date.now()}` for new entities
