# Navigeur (JobFinder)

Lightweight job-search SPA built with Angular, NgRx and Tailwind CSS. The app integrates a mock JSON backend for auth, favorites and application tracking.

Quick start

- Install dependencies:

```bash
npm install
```

- Start the mock backend (json-server):

```bash
npx json-server --watch db.json --port 3000
```

- Run the app:

```bash
npm start
```

Run tests

```bash
npm test
```

Build

```bash
npm run build
```

Project layout (important folders)

- `src/app/core` — core services, models and guards
- `src/app/features` — feature components and routes (jobs, auth, favorites, applications)
- `src/app/shared` — shared components and services (navbar, toast, job card)
- `src/app/store` — NgRx store, actions, reducers, effects
- `db.json` — json-server mock data

Notes

- The router uses lazy-loaded standalone components for each feature route.
- Environment files are in `src/environments`.

If you want a different README style or additional sections (architecture, contribution, changelog), tell me which sections to add.
