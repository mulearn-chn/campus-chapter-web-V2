# µLearn CHN Website (v2)

Fresh redesign of the official µLearn campus chapter website for **College of Engineering Chengannur (CHN)**.

## Stack
- **Frontend:** Next.js (App Router) + TypeScript + Tailwind CSS
- **Backend (planned):** Flask (`/backend`) for dynamic APIs
- **Database (planned):** Cloud Postgres (Supabase/Neon)

## Getting started

### Frontend
```bash
npm install
npm run dev
```
Open http://localhost:3000.

### Portal connection (events + RSVP)
The homepage reads published events from the admin portal and shows a
**Register / RSVP** button when an open form is linked to the event. Point the
site at the portal with:

```bash
NEXT_PUBLIC_PORTAL_URL=https://dashboard-chn.vercel.app
```

This origin is also the default. Set it in the website's Vercel Production
and Preview environments before building. For a local dashboard, override it in
`.env.local` with `http://localhost:3001` and restart Next.js.

Each homepage request reads `/api/public/events` with a five-second timeout.
Published events dated today in Asia/Kolkata appear as running. Later dates
appear under Coming Soon. Missing or invalid dates are skipped. The dashboard
controls availability via `registration_open`. An explicit `registration_full: true`
also hides registration. A failed request shows a retry option.

### Past events

The homepage streams the schedule and archive from the same request. Open
tabs request a refresh at midnight in Asia/Kolkata. The
archive uses `event_sort_date` for completed published and archived rows.
Archived rows dated today or later stay hidden. A missing academic year
defaults to August through July. Each dashboard ID or slug appears once.
Static records retain their URLs when a dashboard slug or normalized title
matches on the same date. Missing descriptions and posters use historical
values where available. The static archive remains available during outages.
Dashboard-only detail pages offer a retry when the feed is unavailable.
Returning from a registration link refreshes availability. The dashboard
validates capacity and form status again when a student submits.

Run `node --test tests/portal.test.mjs` with Node 24 for the integration tests.

### Backend (optional, for future dynamic data)
```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

## Structure
- `src/app` — Next.js app router pages/layout
- `src/components` — UI components (Navbar, Hero, etc.)
- `src/lib/data.ts` — chapter content/data (ready to be replaced by API/DB)
- `backend/` — Flask API skeleton (future)
