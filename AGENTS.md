# AI Collaboration Guide

This file defines how AI coding agents should contribute to this repository.

## Project intent

- Build a secure and maintainable recipe search SaaS.
- Prioritize architecture quality over feature quantity.
- Keep implementation incremental and production-minded.

## Non-negotiable architecture rules

1. Respect SOLID and Clean Architecture boundaries.
2. Organize code by feature first.
3. Keep dependencies flowing inward toward domain/application.
4. Avoid direct coupling to external services from presentation/domain layers.
5. Prefer interfaces/contracts in domain, adapters in infrastructure.

## Backend conventions

- Feature layout:
  - `domain/`
  - `application/`
  - `infrastructure/`
  - `presentation/`
- Add DTO + mapper when exposing domain data.
- Validate all external inputs (params, query, body).
- Use shared API response format.
- Use centralized error handling (`AppError` + middleware).

## Frontend conventions

- Keep feature modules independent.
- Put reusable primitives under `shared/`.
- Do not call Supabase directly in feature pages unless through dedicated API/service modules.
- Protect private pages with route guards.

## Security baseline

- Never log secrets or tokens.
- Keep env vars validated and typed.
- Enforce least privilege when adding new endpoints.
- Classify routes as public/private explicitly.
- Apply input validation before any use-case execution.

## Scope discipline

- Do not add speculative features.
- Do not introduce heavy frameworks without a clear need.
- Prefer small, auditable changes with clear reasons.

## PR/Change quality checklist

- [ ] Architecture boundaries respected
- [ ] Inputs validated
- [ ] Errors handled centrally
- [ ] No sensitive data exposure in logs/responses
- [ ] Types are explicit and strict
- [ ] Naming follows project conventions
