# Architecture

## Objectif

Fournir une base technique propre, securisee et evolutive pour une application SaaS de recherche de recettes.

## Structure monorepo

- `backend/`: API Express en TypeScript, architecture feature-first
- `frontend/`: application React en TypeScript, architecture modulaire par feature
- racine: scripts de workspace, formatage et documentation commune

## Principes appliques

- SOLID
- Clean Architecture
- dependances orientees vers le domaine
- faible couplage entre features
- responsabilites claires par couche

## Backend (Clean Architecture + feature-first)

Chaque feature suit cette organisation:

- `domain`: entites et interfaces metier
- `application`: use-cases
- `infrastructure`: adaptateurs techniques (ex: verification JWT Supabase)
- `presentation`: routes, controllers, DTOs, mappers, validators

Elements transverses dans `backend/src/shared`:

- gestion standardisee des erreurs (`AppError`, error middleware)
- reponse API standard (`success/data/error`)
- middlewares de securite (Helmet, CORS, rate limit)
- logging avec masquage de donnees sensibles

## Frontend (modulaire par feature)

- `src/features/*`: logique par domaine fonctionnel (`auth`, `recipe-search`, `recipe-details`, `user-profile`)
- `src/shared/*`: API client, types, hooks et UI reutilisables
- `src/app/*`: composition globale (provider auth, routing, layout)

## Authentification Supabase

- Front:
  - client Supabase dans `shared/api/supabase-client.ts`
  - session geree via `AuthProvider`
  - route guard `ProtectedRoute`
- Back:
  - verification JWT dans `features/auth/infrastructure/supabase/JwtTokenVerifier.ts`
  - middlewares `authenticate` et `authorize` pour proteger les endpoints

## Securite deja en place

- validation stricte des variables d'environnement (`zod`) front + back
- CORS explicite, Helmet, rate limiting
- validation d'entrees avec validators par feature
- gestion centralisee des erreurs (pas de fuite d'informations internes)
- logs redacted (token, mot de passe, cookies, authorization)
- separation routes publiques/privees

## Convention de nommage

- classes use-case: `VerbEntityUseCase` (ex: `GetUserProfileUseCase`)
- controllers: `FeatureController`
- routes: `feature.routes.ts`
- DTOs: `*ResponseDto` / `*RequestDto`
- mappers: `feature.mapper.ts`
- validators: `feature.validator.ts`

## Strategie de tests (base)

- Backend:
  - unit tests sur use-cases
  - integration tests sur middlewares et routes critiques
- Frontend:
  - tests composants de pages/features
  - tests des hooks auth/session
