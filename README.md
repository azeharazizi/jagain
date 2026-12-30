# JAGAIN — 3-Layer Non-Medical Elderly Care Monitoring Platform

**JAGAIN** is a responsive (Desktop & Mobile) family care monitoring web application built for long-distance children and families whose parents (48+) live independently in Surabaya Raya. It delivers verified non-medical companionship, daily WhatsApp check-ins, and a ≤60-minute local emergency safety net.

## Core Features

- **3-Layer Family Monitor (`Pantau`)** — Interactive **Traffic-Light Safety Protocol** (🟢 Hijau Stabil / 🟡 Kuning Waspada / 🔴 Merah Darurat with 112/119 escalation), **Salam Harian WA** 2×/day check-in tracker, and SKCK-verified **Sahabat Jagain** companion profiles.
- **Flexible Booking & Video Call H-2 (`Jadwal & VC`)** — Date/time slot scheduler supporting mandatory H-2 intro video calls, Rp99k Trial Visits (100% money-back guarantee), and clinic accompaniment.
- **Rapor Jagain Bulanan & Family Chat (`Rapor & Chat`)** — 4-week Omron blood pressure trend overview, medication adherence tracker, GPS-verified visit reports with *Cerita Hari Ini*, and real-time family-companion chat.
- **Risk-Based Packages & Sibling Split (`Paket`)** — Compare *Tenang*, *Rutin*, and *Plus* plans with **Founding Family Promo (-25%)**, a live **Sibling Cost-Split Calculator** (1–3 children), and **Mode Jeda (Rp49k/mo)**.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 6** + **Tailwind CSS v4**
- **Framer Motion** + **Lucide React**

## Run Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Deploy (Vercel)

- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
