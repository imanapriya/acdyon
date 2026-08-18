# Vigil CI — Zero-Noise Test Telemetry & Flaky Isolation

> **Redesigned Home Page Submission** for the Frontend Engineering Take-Home Challenge.

Vigil CI is a high-density, developer-first home page designed to trigger an immediate *"I want an account"* reaction within 3 seconds. It features honest copy, a live interactive test inspector, earned micro-interactions, complete dark/light mode support, and full responsiveness down to 390px.

---

## 🚀 Quick Start (Local Run)

### Prerequisites
- Node.js (v18 or higher)
- npm or pnpm

### Setup Commands
```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev

# 3. Build production bundle (TypeScript verification + Vite output)
npm run build
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📦 One-Click Deployment

### Deploy to Vercel
1. Push this repository to GitHub / GitLab.
2. Import the project into Vercel.
3. Framework Preset: **Vite**
4. Build Command: `npm run build`
5. Output Directory: `dist`

---

## 🎯 Key Features & Requirements Checklist

- [x] **Hero Section:** High-impact value proposition (*"Quarantine Flaky Tests Before They Break Main"*) with direct CTAs.
- [x] **Show, Don't Tell:** Interactive Flaky Test Inspector dashboard mockup with live stack trace views and status toggles.
- [x] **Earned Micro-Interaction:** Interactive Policy Threshold Visualizer with real-time risk slider simulation.
- [x] **Responsive:** Perfect rendering at 390px (mobile) and 1440px (desktop) with zero horizontal scroll.
- [x] **All-or-Nothing Dark Mode:** Complete Dark & Light mode theme engine powered by CSS Custom Properties (`data-theme`).
- [x] **Absolute Constraint Compliance:** 0 fake metrics, 0 fake testimonials, 0 fake company logos.
- [x] **Bonus Round:** Hidden easter egg added to the application.
- [x] **DECISIONS.md:** Included 1-page document detailing design trade-offs, architecture choices, and AI usage verification.
