# Centralized Exchange Backend

An experimental centralized exchange (CEX) backend built from scratch to understand exchange internals such as authentication, wallets, order books, matching engines, trade execution, and scalable backend architecture.

## Goals

* Understand how centralized exchanges work
* Build a matching engine from scratch
* Learn scalable backend system design
* Explore trading system architecture

## Tech Stack

* TypeScript
* Node.js
* Fastify / Express
* PostgreSQL
* Prisma ORM
* Redis
* Docker

## Architecture

Three-layer architecture:

Controller → Service → Repository

Feature-based modular structure.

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
