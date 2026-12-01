# Gaon Saathi (गांव साथी) — Voice-First Village Companion

A responsive, mobile-first React + Tailwind CSS SaaS dashboard and voice-first village helpdesk connecting rural residents to **health support**, **education tutoring**, and **farming assistance**, backed by a live village-data dashboard and automatic **human expert handoff** whenever AI confidence is low.

## Features
- **Light & Dark Themes**: Warm cream (`#F6F1E7`) + deep navy (`#1C3A5E`) light mode and `#141E2B` / `#1E2A3A` dark mode with warm amber (`#E3914E`) & sky teal (`#8FB8D9`) accents and village mountain silhouettes.
- **Dashboard**: 5 KPI stat cards, *Queries by Category* donut chart, *Weekly Engagement* bar chart, *Pending Human Handoffs* side panel + queue modal, *Village-wise Status Overview* sortable table, and 92% *AI Resolution / Handoff Accuracy* circular gauge.
- **Voice-First & Multilingual**: Supports English, Hindi (`हिन्दी`), and Marathi (`मराठी`) with Web Speech API voice recognition & readout, plus large touch targets (`>= 44px`).
- **Health Worker Assistant & Digital Health Card**: AI symptom triage with automatic human doctor/ASHA escalation, nearest clinic locator, vaccination reminders, appointment booking, and ABHA-style digital health card.
- **Voice-First Tutor & Skill Video Library**: Spoken Q&A for school subjects plus offline-saveable livelihood training lessons.
- **Farmer Alert & Registry Desk**: Crop registration, weather/pest alerts, crop AI advisor, and live Mandi price lookup.
- **Alerts & Water Tracker**: Flood/drought/frost advisories and borewell/handpump water quality (pH, TDS, turbidity) tracker.
- **Gaon Mandi Marketplace**: Direct farmer-to-buyer produce listings.
- **Community & Govt Schemes**: Interactive eligibility checker for rural schemes, community notice board, and grievance box.
- **Live Village Reports & GIS Map**: Rainfall, groundwater, crop yield, and school attendance charts + clickable village resource map.
- **Offline / SMS Fallback Simulator**: Test SMS keyword commands (`HEALTH FEVER`, `MANDI WHEAT`, `WATER PUMP4`, `HELP HUMAN`) for 2G/feature-phone resilience.

## Run Locally
```bash
npm install
npm run dev
```

## Build for Production
```bash
npm run build
```
