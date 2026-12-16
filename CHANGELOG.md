# Decision log — Weather Dashboard (Task 1)

abortController is created to abandon a http request adding ignore is not best practice and doesnt do much

> **2026-12-14 — Note:** `CHANGELOG.md` was edited directly by the student (not through the AI-maintained record).

## 2026-12-14 — `useEffect` cleanup for weather fetching

- **Did:** Implemented two-step Open-Meteo fetch (Geocoding + Forecast) inside `useEffect` with `AbortController` cleanup, loading, and error states in `src/App.tsx`.
- **Options considered:** `AbortController` vs `ignore` flag; criteria: preventing race conditions, avoiding state updates after unmount / duplicate requests, and handling aborted requests cleanly in `catch`; reading: `docs/hooks.md` → Basic Hooks (`useEffect`).
- **Decision & justification:** Chose `AbortController` — student's words: "abortController is created to abandon a http request adding ignore is not best practice and doesnt do much".
- **Concepts explained:** Rules of Hooks (calling `useEffect` at top level, defining `async` inside), dependency array (`[submittedQuery]` vs `[searchCity, units]`), typing `useState<T | null>` and API responses, handling `unknown` errors in `catch`.
- **TODO:** Wire `onSubmit` to set `submittedQuery`, render loading/error/weather UI, extract `SearchBar` and `WeatherCard`.

## 2026-12-15 — Error Boundary design & error handling

- **Did:** Created `ErrorBoundary` class component (`src/components/ErrorBoundary.tsx`) with `getDerivedStateFromError`, `componentDidCatch`, fallback UI with `role="alert"`, and Reset button.
- **Options considered:** Wrapping the whole `App` vs wrapping a subtree; fallback UI with recovery/reset vs reload; logging full details vs surfacing concise message; test-trigger button design; reading: `docs/README.md` → React Error Boundary docs.
- **Decision & justification:** Wrap the whole `App` ("lepiej owinac app wtedy pilnujemy całej aplikacji"), show user-friendly message + Reset button in fallback UI while logging full error + info to console, and trigger render crash via a boolean state toggle on a test button.
- **Concepts explained:** Why Error Boundary is the only class component (hooks cannot catch render errors), why errors thrown in `onClick` aren't caught unless they happen during render.
- **TODO:** Wrap `<App />` in `ErrorBoundary` (in `main.tsx`), add the test-trigger button component that throws on render when toggled.

## 2026-12-15 — Saved-locations state tool (`useState` vs `useReducer`) & `useLocalStorage` custom hook

- **Did:** Decided on `useReducer` for managing `SavedLocation[]` and per-item fetch lifecycle, and extracted `useLocalStorage` (`src/hooks/useLocalStorage.ts`) as a reusable custom hook.
- **Options considered:** (1) `useState` vs `useReducer` for `SavedLocation[]` + `idle → loading → success/error` transitions (criteria: action consistency, lifecycle clarity, isolated unit testability; reading: `docs/hooks.md` → Basic & Advanced Hooks). (2) Extracting `useLocalStorage` into a custom hook vs keeping `localStorage` logic inline in `App` (criteria: reusability, testability; reading: `docs/hooks.md` → Custom Hooks).
- **Decision & justification:**
  - Chose `useReducer` — student's words: "use reducer funkcja ta jest leszpa kiedy ma sie kilka usestatow do wykonania".
  - Chose custom hook `useLocalStorage` — student's words: "czstrzy kod i jest rezuzywalny".
- **Concepts explained:** Lazy initializer in `useState(() => ...)`, defensive `try / catch` around `localStorage` reads/writes, pure reducer functions for predictable state transitions and easy unit testing.
- **TODO:** Define `SavedLocation` & pure reducer (`locationsReducer`), wire `useLocalStorage` persistence, add `SavedLocations` component with add/remove/refetch (`useEffect` per-item refetch).

## 2026-12-15 — Testing strategy (Feature 8)

- **Did:** No unit tests added yet; existing starter smoke test in `src/App.test.tsx` remains.
- **Options considered:** Unit testing pure reducer, `useLocalStorage`, components/loading/error UI, and `ErrorBoundary` fallback with RTL + `userEvent`; network mocking via Vitest (`vi.mock` / `vi.spyOn`) vs MSW; reading: `docs/README.md` → Vitest & React Testing Library links.
- **Decision & justification:** Deferred by student — ran out of time before deadline ("dobra nie zdaze przed koncem wiec nie robie tego"); revisit when time allows to add unit tests and meet coverage thresholds.
- **Concepts explained:** Behavior-driven testing vs implementation details, role-based RTL queries, mocking network calls in tests.
- **TODO:** Add `<h1>Weather Dashboard</h1>` (or update `App.test.tsx`), write unit tests for reducer, `useLocalStorage`, components, and `ErrorBoundary`, deploy app, open PR into `functional-components`.
