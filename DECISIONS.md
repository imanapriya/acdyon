# DECISIONS.md

## Technical & Design Decisions (Take-Home Assessment)

### 1. Why this ingestion strategy over the obvious alternative you rejected?
- **Rejected Alternative:** Heavy synchronous polling agents or modifying developer test runner scripts directly.
- **Why this approach wins:** Polling GitHub/GitLab REST APIs continuously introduces API rate-limit bottlenecks and runner execution overhead. Instead, Vigil CI uses a **zero-overhead Webhook & OIDC Event Ingestion strategy**. Pipeline telemetry payloads (JUnit XML / JSON logs) are streamed asynchronously upon job completion via Webhooks without slowing down runner speed or touching core application code.

---

### 2. One trade-off made under the time limit, and what you'd do with a real week.
- **Time-limit Trade-off:** The live interactive test inspector matrix uses pre-calculated mock telemetry state objects rather than a live Webhook ingestion server and WebSocket listener.
- **What I'd build with a real week:**
  1. A real GitHub Actions Integration App receiving live `workflow_run` webhooks over WebSockets.
  2. Canvas-rendered execution timeline graphs tracking flakiness confidence scores over 30-day build history.
  3. Interactive inline YAML generator allowing engineers to copy-paste custom `.github/workflows/vigil.yml` configs directly into their repositories.

---

### 3. Where did you use AI tools, and what did you personally verify or change afterward?
- **Where AI was used:** AI was used for component scaffolding, 3D logo asset generation, and CSS token layout exploration.
- **What I personally verified and refined:**
  - **Honesty Audit:** Rigorously reviewed all visual copy to ensure zero fabricated user counts, zero fake company logos, and zero fake testimonials. Replaced fluff with honest, high-conviction engineer copy.
  - **Theme & Color Calibration:** Personally calibrated the Electric Indigo Blue theme (`#6366F1`) across Light/Dark modes, ensuring buttons, badges, modals, and tab favicons updated uniformly.
  - **Session State & Responsiveness:** Built and verified persistent login session state handling and mobile (390px) to desktop (1440px) fluid layouts without horizontal scroll.
  - **Bonus Round:** Added a hidden interactive easter egg console.
