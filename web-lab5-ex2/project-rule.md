# Exercise 2 Project Rules

## Project Scope

Exercise 2 is an independent demonstration of the architecture specified on physical pages 13 and 14 of [Lab 5 Web.pdf](../Lab%205%20Web.pdf). Legacy source was unavailable.

## Exercise 2.1 Requirements

Physical page 13 specifies subscription to `room-${roomId}` and binding to `chat-message` using Pusher public client configuration. The connection effect depends only on `roomId`. Cleanup unbinds handlers, unsubscribes from the room, and disconnects the client. Firebase modular Google sign-in uses public Vite configuration.

## Exercise 2.2 Requirements

Physical page 14 specifies a validated Message schema, insert-only MongoDB Change Streams, and Pusher broadcasts with serialized document identifiers. Firebase Admin verifies Bearer ID tokens. Runtime backend configuration stays on the server.

## Implementation Architecture

- `frontend/` contains a room listener and Google sign-in demonstration. React `useEffectEvent` provides the current message handler without resubscribing. Messages use `_id` as the render key.
- The frontend reads `VITE_PUSHER_KEY`, `VITE_PUSHER_CLUSTER`, `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`, and `VITE_FIREBASE_APP_ID`. These values are public client configuration.
- `backend/` reads `MONGODB_URI`, `PUSHER_APP_ID`, `PUSHER_KEY`, `PUSHER_SECRET`, `PUSHER_CLUSTER`, `FIREBASE_PROJECT_ID`, and optional `PORT` from the runtime environment. Firebase Admin uses Application Default Credentials. Keep any credential file outside version control.
- `POST /api/v2/messages` is a supporting route for this demonstration. The request supplies `roomId` and `text`. The server derives sender identity from the verified token and assigns the member role. Pusher channels are public in this exercise, so the demonstration is intended for non-sensitive messages.
- Run `npm run dev` from `frontend/` and `npm start` from `backend/`. The backend requires valid runtime configuration before startup. The frontend displays an explicit status when public configuration is missing.

## Scope Restrictions

Sprint 3, its code contracts, Homework 3, production deployment, multi-room chat products, Redis, and WebMCP are outside scope. The frontend demonstrates listening and sign-in. The supporting API can be exercised independently with a real Firebase ID token.

## Verification Requirements

Check the frontend build and dev server, the room connection lifecycle, the message schema and insert filter, the broadcast payload, and the protected API. Distinguish simulated checks from live Firebase, Pusher, and MongoDB integration. Change Streams require a compatible replica set or sharded deployment. Record genuine AI-generated failures separately from environment issues.
