# DECISIONS.md

## Technical & Design Decisions (Take-Home Assessment)

### 1. Why Vite + React + Vanilla CSS (Custom Properties & CSS Modules) over plain HTML/CSS or Next.js?
- **Rejected Alternative:** Plain HTML/CSS or Next.js.
- **Why this approach wins:** Next.js introduces unnecessary server rendering / routing complexity for a single high-conversion home page. Plain HTML requires repetitive manual DOM wiring for rich interactive widgets (e.g. the live test quarantine matrix & slider simulator). Vite + React provides instant HMR development, clean component isolation, zero bundle bloat, and standard 1-click deployment compatibility with Vercel, Netlify, and GitHub Pages. Using standard CSS custom properties guarantees flawless, zero-flicker dark/light mode toggling across all cards without Tailwind utility overhead.

---

### 2. Time-Limit Trade-Offs & 1-Week Roadmap
- **Trade-off under time limit:** The live interactive test inspector matrix uses pre-calculated mock telemetry objects rather than a live Webhook server or real GitHub Action API polling.
- **What I'd build with a full week:**
  1. A real GitHub Action Integration Marketplace app that receives live `workflow_run` webhooks over WebSockets.
  2. Canvas-rendered execution timeline graphs tracking flakiness confidence scores over 30-day build history.
  3. Interactive inline YAML generator allowing engineers to copy-paste custom `.github/workflows/vigil.yml` configs directly into their repositories.

---

### 3. AI Assistance & Personal Verification
- **Where AI was used:** AI was used for initial component scaffolding and inline CSS token generation.
- **What I personally verified and refined:**
  - **Honesty Audit:** Rigorously reviewed all visual copy to ensure zero fabricated user counts, zero fake company logos, and zero fake testimonials. Replaced fluff with honest, high-conviction engineer copy.
  - **Bonus Round:** Implemented a hidden interactive easter egg console for evaluators to discover.
  - **Responsive Layout Verification:** Verified fluid scaling from 390px (iPhone mobile layout) to 1440px (Desktop wide layout) with zero horizontal scroll overflow.
