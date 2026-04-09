# Recipe Search Platform

Base fullstack pour une application web de recherche de recettes.

- Backend: Node.js + Express + TypeScript
- Frontend: React + Vite + TypeScript
- Authentification: Supabase Auth
- Architecture: SOLID + Clean Architecture + organisation par feature

## Demarrage rapide

1. Copier les variables d'environnement:
   - `cp backend/.env.example backend/.env`
   - `cp frontend/.env.example frontend/.env`
2. Installer les dependances:
   - `npm install`
3. Lancer en local:
   - backend: `npm run dev -w backend`
   - frontend: `npm run dev -w frontend`

## Scripts utiles

- `npm run build` - build backend + frontend
- `npm run lint` - lint backend + frontend
- `npm run test` - tests backend + frontend
- `npm run format` - formatage Prettier sur le monorepo

## Documentation

- Architecture technique: `docs/ARCHITECTURE.md`
- Guide IA (conventions agent): `AGENTS.md`
