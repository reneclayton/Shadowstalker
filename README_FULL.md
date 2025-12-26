# Shadowstalker (scaffolded)

This repository was empty — a minimal fullstack example was scaffolded.

- Backend: `backend/` (Express) — serves API and built frontend
- Frontend: `frontend/` (Vite + React) — simple UI that queries `/api/health`

Quick commands:

```bash
# install backend deps
cd backend && npm install

# install frontend deps and build
cd ../frontend && npm install && npm run build

# run backend (serves built frontend)
cd ../backend && npm start
```

Open http://localhost:3000 after starting the backend.
