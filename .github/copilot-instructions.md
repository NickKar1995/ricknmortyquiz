# React Best Practices (2025)
### ESLint & Prettier
- Enable **type-aware** rules (`@typescript-eslint/*`) and React Hooks rules. Extend with `prettier` for conflict-free formatting.
- Modern ESLint Flat Configs for React+TS provide ready presets and rules (e.g., `recommended-type-checked`).
- Configure **Prettier** in a dedicated file (e.g., `prettier.config.*`) for consistent formatting across the team.

---

## 2) TypeScript
- **Strict TypeScript** reduces bugs and improves DX—it's the industry standard for modern React projects.
- Keep separate `tsconfig.*` files (app/node) and enable type-aware linting so Hooks/dependencies are properly checked.

---

## 3) Components, Hooks & Architecture
- **Functional components** are the standard; use hooks for state/effects and keep components small & focused.
- Create **custom hooks** for reusable logic (e.g., forms, data fetching).
- **Separate** logic from UI (container/presentational), organize folders **by feature** (e.g., `/features/auth/*`).

### Effects & Memoization
- Use `useEffect` only for **side effects** and validate **dependencies** with ESLint. In Strict Mode, effects run twice in development to detect impurities.
- `useMemo`/`useCallback` help with expensive computations/stable functions—but **don’t overuse them**; profile first.
- **React Compiler 1.0** (React 19) provides **automatic memoization** in many scenarios, reducing the need for manual `useMemo/useCallback`.

---

## 4) State Management
- Start with **local state** & **Context** where needed; for complex flows, prefer **Redux Toolkit (RTK)**—the official, modern way to use Redux today.
- Follow the **Redux Style Guide** (immutability, modular structure, avoid mutation).

---

## 5) Data Fetching (Server State)
- Prefer **TanStack Query** for caching, retries, background updates, pagination, devtools, SSR.
- Manual `useEffect` fetching often leads to race conditions, lack of caching, and no cancellation—libraries like TanStack solve these out-of-the-box.
- Use **stable `queryKey`**, **invalidate** after mutations, and **prefetch** where appropriate.

---

## 6) Routing & SSR/RSC
- For full apps, choose **Next.js** or **React Router**—works with Suspense/Streaming and modern patterns.

---

## 7) Performance
- **Profile** with React DevTools Profiler before adding optimizations (e.g., avoid unnecessary re-renders, lazy loading, code-splitting).
- Use **`React.memo`** for “pure” components when props remain stable; combine carefully with stable functions/values.
- With **React Compiler** enabled, write cleaner, idiomatic React without “memo soup”—the compiler optimizes safely where possible.

---

## 8) Accessibility (a11y)
- **Semantic HTML first**, ARIA only when needed; manage focus/keyboard and test with Lighthouse/axe.
- **React Aria** documents patterns aligned with WAI-ARIA and offers hooks for accessibility without styling.
- Use proper ARIA attributes (e.g., `aria-label`, `role`, `aria-pressed`) and prefer native elements (`<button>`, `<nav>`).

---

## 9) Testing
- Prefer **React Testing Library + Jest**; test **user behavior** rather than implementation (queries by role/text).
- Cover critical flows with **integration/E2E** (e.g., Cypress) and keep tests simple/resilient to refactors.

---

## 10) Security
- React **escapes** string values in JSX, but **does not** protect against invalid URLs in `href/src` (e.g., `javascript:`). **Always validate/sanitize URLs**.
- Avoid **`dangerouslySetInnerHTML`** with untrusted data; if necessary, sanitize with DOMPurify.
- Apply **Content Security Policy (CSP)** with nonces/hashes, starting in *Report-Only* mode and then enforce; drastically reduces XSS risk.

---

## 11) Styling & UI
- Choose a styling strategy (CSS Modules, Tailwind, CSS-in-JS) based on performance and consistency. Prefer **semantic HTML** and accessibility in custom UI libraries.


