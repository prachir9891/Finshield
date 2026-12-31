# FinShield — EMI Device Locker Website (MERN + Tailwind CSS)

A representation-first, interactive EMI Device Locker website modeled after `smartkeylocker.com` and built on **MongoDB, Express, React, Node.js (MERN)** and **Tailwind CSS**.

## Website Pages & Interactive Representation
- **Home (`/`):**
  - Hero live phone lock toggle (`EMI paid` / `EMI overdue`)
  - Android Keys 6-action interactive simulator
  - iPhone Keys 4-stage EMI cycle timeline
  - Android TV Locker interactive TV + remote control
  - EV Scooter Locker interactive speedometer cluster + ignition
  - Google DLC 4-step pipeline, Key Packs & Pricing, About, White-Label Services, and FAQ
- **About (`/about`):** Visual KPIs, 4-step device lifecycle, and simulator jump grid
- **Service Pages (`/services/:slug`):** Dedicated pages for White-Label, Android, iPhone, Android TV, and EV Scooter app development with architecture previews
- **Blog (`/blog` & `/blog/:slug`):** Filterable field guides with full article views
- **Contact (`/contact`) & Legal (`/privacy-policy`, `/disclaimer`):** Direct inquiry form persisted to MongoDB/API and compliance documentation

## Run Locally

```bash
npm run install:all
npm run dev
```

- Website: `http://localhost:5173`
- Express API: `http://localhost:5000`
