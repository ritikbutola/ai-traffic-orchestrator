# AI Traffic Orchestrator

Adaptive traffic management & violation monitoring dashboard (frontend demo) built with React + TypeScript + Vite. Provides a modular foundation to plug in real Computer Vision (CV) detection, Reinforcement Learning (RL) signal optimization, and policy / compliance workflows.

![CI](https://img.shields.io/github/actions/workflow/status/ritikbutola/ai-traffic-orchestrator/ci.yml?branch=main&label=CI)
![Deploy](https://img.shields.io/github/actions/workflow/status/ritikbutola/ai-traffic-orchestrator/deploy-pages.yml?branch=main&label=Pages)

## ✨ Current Feature Set
- React 18 + TypeScript + Vite + TailwindCSS
- Modular routing: Dashboard, Live, Analytics (stub), Violations, Vehicles, Policy, Settings, Audit
- Mock realtime emitters simulating: traffic flow, RL decisions, vehicle detections
- Vehicle detection stats aggregation (counts by type, license plates observed)
- Local MP4 sample video feed selector
- Zustand store for realtime state & detection TTL logic
- React Query data hooks with environment‑controlled mock vs real API mode
- Theming (light/dark) with glassmorphism utility classes
- Basic test scaffold (Vitest + Testing Library)

## 🧪 Roadmap / Not Yet Implemented
| Area | Planned | Status |
|------|---------|--------|
| Realtime backend | Real WebSocket integration (`VITE_WS_URL`) | Pending |
| CV pipeline | Real model (YOLO/RT-Det) + plate OCR | Pending |
| RL optimization | PPO/DQN policy feedback loop | Pending |
| Video overlays | Bounding boxes + lane highlighting | Pending |
| Charts | ECharts traffic trends & violation analytics | Pending |
| Mutations | Violation resolve / Policy save endpoints | Pending |
| Auth & RBAC | Login, roles (Operator / Analyst / Admin) | Pending |
| Accessibility | Axe automated + manual audits | Pending |
| Export | CSV / PDF reports | Pending |
| Deployment | Dockerfile + CI workflow | Pending |

## 🗂 Directory Overview
```
src/
  main.tsx                # App bootstrap
  styles.css              # Tailwind + theme import
  app/
   components/           # UI components (AppShell, VideoFeed, etc.)
   routes/               # Page-level route components
   hooks/                # Data + realtime hooks (React Query wrappers)
   state/                # Zustand realtime & detection store
   mocks/                # Seed + mock emitters & sample videos
   services/             # API abstraction layer (mock vs real)
   types/                # Domain & detection type definitions
   theme/                # Theme CSS variables
config/
  env.ts                  # Zod env schema + flags
video/                    # Local demo MP4 assets
```

## 🔧 Scripts
| Command | Purpose |
|---------|---------|
| `npm run dev` | Start Vite dev server (respects `PORT` / `VITE_PORT`) |
| `npm run build` | Type-check + production build to `dist/` |
| `npm run preview` | Preview built production bundle |
| `npm test` | Run Vitest in CI mode |
| `npm run test:ui` | Interactive Vitest UI |
| `npm run lint` | ESLint over `src` |
| `npm run typecheck` | Strict TS compile check |
| `npm run format` | Prettier write |

## 🌱 Getting Started
1. Install deps:
  ```bash
  npm install
  ```
2. Copy env template & adjust:
  ```bash
  cp .env.example .env
  ```
3. (Optional) Point to a real backend:
  - Set `VITE_USE_MOCKS=false`
  - Provide `VITE_API_BASE_URL` + `VITE_WS_URL`
4. Run dev server:
  ```bash
  npm run dev
  ```
5. Open the printed localhost URL (defaults to `http://localhost:5173` if no port override).

## 🔐 Environment Variables
Defined via `.env` (all prefixed with `VITE_` to expose to client):
| Variable | Description | Default (example) |
|----------|-------------|-------------------|
| `VITE_USE_MOCKS` | Toggle mock data/emitters | `true` |
| `VITE_API_BASE_URL` | Real API base URL | (empty) |
| `VITE_WS_URL` | Real WebSocket endpoint | (empty) |
| `PORT` / `VITE_PORT` | Dev server port override | `5050` (example) |

## 🏗 Architecture Notes
- Realtime mock uses `setInterval` to dispatch synthetic traffic + detection batches.
- Detections are stored with a TTL; expired items pruned each ingestion cycle.
- API layer centralizes future swap to live backend; React Query caches & normalizes data access.
- Video feed component is abstracted to enable future HLS / WebRTC stream sources.

## 🧬 Extending With Real CV
1. Replace detection simulator with WebSocket messages containing bounding boxes & class metadata.
2. Add overlay canvas in `VideoFeed` to render boxes (scale using intrinsic video dimensions).
3. Update store to keep recent frame detections separate from aggregated stats.

## ✅ Quality
Current automated coverage is minimal (single shell test). Recommended next steps:
- Add unit tests for detection aggregation logic.
- Add integration test mocking API mode switch.
- Add accessibility checks using `axe-core` in a Vitest environment.

## 🚀 Deploying
Typical static hosting flow:
```bash
npm run build
# Upload dist/ to CDN (Netlify, Vercel, S3+CloudFront, etc.)
```
For containerization create a Dockerfile (multi-stage: node build -> nginx serve).

### GitHub Pages (Automated)
1. Ensure repository name matches badge URLs (update if forked).
2. Push to `main`; workflow `Deploy (GitHub Pages)` builds & publishes.
3. In repo Settings > Pages: set source to GitHub Actions (if not automatic).
4. App will be served at: `https://<username>.github.io/<repo>/`.
5. If using client-side routing, configure 404 redirect (add a `404.html` copy of `index.html` if needed).

## 🤝 Contributing
PRs welcome. Please:
1. Create a feature branch.
2. Run lint & tests (`npm run lint && npm test`).
3. Ensure no type errors (`npm run typecheck`).
4. Describe changes + rationale.

## 📤 First Push to GitHub
Initialize (if not already) and push:
```bash
git init
git add .
git commit -m "chore: initial commit"
git branch -M main
git remote add origin https://github.com/<your-username>/ai-traffic-orchestrator.git
git push -u origin main
```

Subsequent updates:
```bash
git add -u
git commit -m "feat: <summary>"
git push
```

## 🛡 Privacy & Ethics
Demo only. Production deployment must ensure lawful basis for collection of license plate & vehicle movement data, with strict retention & minimization policies.

## 📄 License
MIT

---
Made for experimentation & rapid prototyping.
