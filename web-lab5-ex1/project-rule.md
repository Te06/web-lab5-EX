# Exercise 1 Project Rules

## Project Scope

Exercise 1 is an independent demonstration based on physical pages 10 and 11 of [Lab 5 Web.pdf](../Lab%205%20Web.pdf). Legacy source and authorized media assets were unavailable. Read this document before changing the implementation.

## Exercise 1.1 Requirements

Physical page 10 specifies a vertical reel feed with a `100dvh` scroll container, mandatory vertical snapping, and `object-fit: cover`. Observe each reel at threshold `0.75`, guard playback promise rejection, pause below the threshold, and disconnect the observer during cleanup. Use native CSS marquee animation and semantic controls.

## Exercise 1.2 Requirements

Physical page 11 specifies Express 5 and Mongoose 8 with async operations and a runtime MongoDB URI. Define `endorsements` as a Number with a default of zero and a minimum of zero. Use a single atomic `$inc` through `findByIdAndUpdate` for `PATCH /api/v2/reels/:id/endorse`. Return the updated document on success, return 404 for a missing reel, and use Express error handling for failures.

## Implementation Architecture

- `frontend/` contains a Vite and React application. `ReelCard` binds the video element to the scroll container through IntersectionObserver. Sample records have stable identifiers and display placeholders until authorized media is provided. CSS controls the layout and marquee.
- `backend/` contains the Reel model, Express application, and startup entry point. Start the backend with `npm start` from `backend/` after setting `MONGODB_URI` for an authorized database. `PORT` defaults to 3000. The demonstrated endpoint accepts the identifier of an existing reel. Create isolated test records directly in an authorized test database.
- Start the frontend with `npm run dev` from `frontend/`. Media sources may be assigned to the sample records in `src/App.jsx` when authorized files become available.

## Scope Restrictions

Sprint 2, homework, code contracts, dashboards, telemetry, signatures, authentication, real-time services, WebMCP, and deployment are outside scope. The frontend and backend operate independently. Use the five authorized direct dependencies and keep credentials, npm caches, build output, and the reference PDF out of Git.

## Verification Requirements

Verify build output, development startup, the reel layout and playback lifecycle, backend syntax, schema validation, and endpoint responses. Distinguish simulated observer and model checks from browser playback, measured frame rate, and live MongoDB concurrency. Record genuine AI-generated errors separately from environment issues in `AI_AUDIT_FAILURE.md`.
