# ADR-001: Phase 0 Implementation Decisions

## Status
Accepted

## Context
Phase 0 establishes the foundational monorepo scaffold, authentication, database schema, and deployment infrastructure for Legal Sahayam.

## Decisions

### 1. Monorepo with npm workspaces
Chosen over Turborepo/Nx for simplicity at MVP stage. Migration to Turborepo is straightforward if build caching becomes necessary.

### 2. Express.js for Core API
Selected over NestJS to reduce initial boilerplate. The layered architecture (routes → controllers → services → repositories) enforces separation of concerns without framework overhead.

### 3. Knex for migrations and queries
Provides TypeScript-friendly migration tooling and query building without the full ORM weight of TypeORM/Prisma. Can be replaced later if needed.

### 4. Next.js App Router for frontend
Uses the latest App Router pattern (layout.tsx, page.tsx) for server components by default, with 'use client' only where interactivity is required.

### 5. i18next for internationalization
Industry-standard React i18n library. Chosen over next-intl for broader ecosystem support and compatibility beyond Next.js.

### 6. Zod for shared validation
Shared validation schemas in `shared/validators/` consumed by both frontend and backend, ensuring consistent input validation.

### 7. PostgreSQL UUID primary keys
Using `gen_random_uuid()` for distributed-friendly primary keys rather than auto-increment integers.

## Consequences
- npm workspaces may have hoisting quirks; explicitly listed shared dependencies in each package.json.
- Express.js will require manual addition of middleware and error handling patterns (already scaffolded).
- Knex migrations require explicit rollback procedures.
