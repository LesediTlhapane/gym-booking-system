# FitTech Gym Booking System

A full-stack gym slot booking app built with React Native (Expo), Fastify, and TypeScript.

---

## What Was Built

### Task A — Backend API (Fastify + TypeScript)
- `GET /gyms/:id/capacity` — returns the current percentage fullness of a gym
- `POST /gyms/:id/book` — books a slot, rejects if the gym is full
- `POST /gyms/:id/reset` — resets the gym back to 0 for testing
- A simple boolean lock prevents double-booking under concurrent requests
- The database layer is mocked using an in-memory Map (no real DB needed)

### Task B — Mobile App (React Native + Expo)
- Displays live gym capacity as a colour-coded progress bar (green → amber → red)
- "Book Slot" button that handles Loading, Success, and Error states
- Components are reusable and strictly typed with TypeScript

### Task C — Infrastructure (AWS CDK)
- Located in `infrastructure/fittech-stack.ts`
- Defines a Lambda function, API Gateway, and an ElastiCache Redis cluster
- Redis is used to cache capacity reads with a 10-second TTL to reduce DB load

---

## How to Run

### Backend
```bash
cd backend
npm install
npx tsx src/app.ts
```
Server starts at `http://localhost:3000`

### Mobile
```bash
cd mobile
npx expo start
```
Update the IP in `src/services/api.ts` to your machine's local IP (e.g. `192.168.x.x`).
Your phone and computer must be on the same WiFi network.

### Tests
```bash
cd backend
npx vitest run
```

---

## Resetting the Gym (for testing)
The backend holds state in memory. To reset capacity back to 0% without restarting the server:
```bash
curl -X POST http://192.168.x.x:3000/gyms/1/reset
```

---

## Key Architectural Decision — Concurrency

The main challenge was preventing double-booking under simultaneous requests.
The solution uses a boolean lock around the check-and-increment operation so
only one booking can be processed at a time.

In production this would be replaced with a database atomic operation:
```sql
UPDATE gyms SET booked = booked + 1 WHERE id = R1 AND booked < capacity
```

---

## Trade-offs & What I'd Improve With More Time
- **Database** — swap the in-memory Map for PostgreSQL with atomic updates
- **Auth** — add JWT authentication to the booking endpoint
- **Real-time** — replace the polling approach with WebSockets
- **Testing** — add integration tests and load tests with k6
