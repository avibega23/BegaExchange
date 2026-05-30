# Centralized Exchange (CEX)

An experimental centralized cryptocurrency exchange built from scratch to understand exchange internals such as wallets, order books, matching engines, trade execution, and scalable backend architecture.

---

## Project Structure

```txt
MainFolder/
│
├── client/     # Frontend application
├── server/     # Exchange backend
└── README.md
```

---

## Goals

* Learn exchange system design
* Build a matching engine from scratch
* Understand order book mechanics
* Learn scalable backend architecture
* Explore real-time systems

---

## Tech Stack

### Backend

* TypeScript
* Node.js
* Fastify / Express
* PostgreSQL (Neon)
* Prisma ORM
* Redis
* Docker

### Frontend (Planned)

* Next.js
* TypeScript
* Tailwind CSS

---

## Backend Architecture

The backend follows a three-layer architecture:

```txt
Controller → Service → Repository
```

Feature-based modular structure:

```txt
server/src/
│
├── modules/
├── core/
├── middleware/
└── shared/
```

---

## Current Progress

### Phase 1 — Foundation

* [ ] Project setup
* [ ] Authentication
* [ ] User management
* [ ] Wallet system

### Phase 2 — Markets

* [ ] Trading pairs
* [ ] Market setup

### Phase 3 — Orders

* [ ] Limit orders
* [ ] Order persistence

### Phase 4 — Matching Engine

* [ ] Order matching
* [ ] Trade execution

### Phase 5 — Real-time Updates

* [ ] WebSocket updates
* [ ] Live orderbook

---

## Vision

The goal of this project is to progressively build a functioning centralized exchange while understanding the engineering decisions behind real-world trading systems rather than simply cloning features.
