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

## Deploy on Vercel

Import `prachir9891/Finshield` from GitHub with `main` as the production branch.
Use the repository root as the Root Directory and **Other** as the Framework Preset.
The included `vercel.json` installs both packages, runs `npm run build`, serves
`client/dist` and routes `/api/*` to the Express function.

Set `MONGODB_URI` in the Vercel project for each environment that accepts contact
requests. Use a reachable MongoDB database with read and write access. Keep the
connection string server-side. The frontend uses the same-origin `/api` by default.

The website uses the built-in catalog, FAQ and blog data when collections are empty
or MongoDB is unavailable. Without a working database, the contact form returns
HTTP 503. The local development server still supports in-memory submissions.

To read inquiries via the deployed API, set an optional `INQUIRY_ADMIN_TOKEN`
and send it as a bearer token to `GET /api/inquiries`. Without this token, the
endpoint returns HTTP 401. Keep both environment variables private.

After deployment, open `/api/health` and check for `"database": "mongodb"`.
Refresh a direct link such as `/services/android-tv-locker` and test the contact
form against the intended database.
