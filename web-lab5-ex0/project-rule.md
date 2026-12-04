# Exercise 0 Project Rules

## 1. Project Scope

Exercise 0 is a standalone React 19 and Vite demonstration implemented in JavaScript, JSX, and native CSS. The requirements are defined on physical pages 7 and 8 of [Lab 5 Web.pdf](../Lab%205%20Web.pdf). The reference PDF remains local and is excluded from the commit. Legacy React source was unavailable.

## 2. Exercise 0.1 — State Management

Physical page 7 specifies the following requirements.

- Use React `useReducer` with a pure `appReducer(state, action)`. The reducer must avoid state mutation, DOM writes, and other side effects.
- Initialize state with `theme: 'dark'` and `activeTab: 'reels'`. Expose state through `AppStateContext` and dispatch through `AppDispatchContext`.
- Toggle between dark and light themes in both directions. Synchronize `document.documentElement.dataset.theme` outside the reducer and use `className` for JSX class attributes.

## 3. Exercise 0.2 — Derived Pagination and Responsive Layout

Physical page 8 specifies the following requirements.

- Initialize the clip collection with `useState([])`. Calculate `totalPages = Math.ceil(clips.length / pageSize) || 1`, `startIdx = (page - 1) * pageSize`, and `visibleItems = clips.slice(startIdx, startIdx + pageSize)` during render, with a default page size of six.
- Keep derived pagination values out of state and effects. Render cards with stable `key={clip._id}` values.
- Use a flexible layout without rigid 800 px containers. Apply `100dvh` for the minimum viewport height, `container-type` and `@container` for responsive layout, and a minimum interactive target size of 44 × 44 CSS pixels.

## 4. Implementation Architecture

- `index.html` loads `src/main.jsx`, which mounts `App` inside `AppProvider`. `package.json` defines the Vite commands and dependencies.
- `src/context/appReducer.js` defines the initial state and theme action. `src/context/AppProvider.jsx` supplies both contexts and synchronizes the DOM through an effect that depends on the theme.
- `src/App.jsx` owns the clip collection and current page, displays application state, and dispatches the theme action. Loading 13 mock clips resets the current page to one.
- `src/components/EvidenceGrid.jsx` derives the current page, renders `EvidenceCard` items, and provides bounded previous and next controls. The mock data yields pages of six, six, and one clip. An empty collection displays page 1 of 1.
- `src/styles.css` defines theme styling, container breakpoints, and minimum control dimensions.

The component structure, mock data, breakpoints, and theme synchronization effect are implementation choices.

## 5. Scope Restrictions

- Physical pages 2–6 provide lab-wide context. The Sprint 1 dashboard and its Profiler, expanded state, filtering, and `useMemo` requirements on physical pages 9 and 22 are outside the Exercise 0 scope.
- Exercises 1–3, sprints, homework, code contracts, live defense, the grading rubric, the reference repository structure, and the executive directive are outside scope.
- Keep the demonstration local and minimal. Exclude search, filtering, routing, authentication, network requests, databases, backend services, video playback, WebMCP, and additional dependencies.

## 6. Verification Requirements

- Verify reducer purity, initial state, context separation, JSX rendering, both theme transitions, and DOM theme synchronization.
- Verify empty pagination, the 6/6/1 distribution, stable keys, page boundaries, and render-time derivation. Check responsive layout and control dimensions in a browser.
- Run `npm run build` and verify that Git ignores `node_modules/`, `dist/`, and `.npm-cache/`. Distinguish automated checks from manual browser verification and identify the source of manual results.
- Review this document before implementation changes. Preserve the filenames `project-rule.md` and `AI_AUDIT_FAILURE.md`. Record genuine AI-generated failures with their cause, resolution, and verification result. Classify environment issues separately.
- Apply these documentation standards to subsequent Lab 5 exercise projects. Use concise, objective technical English and record only substantiated findings.
