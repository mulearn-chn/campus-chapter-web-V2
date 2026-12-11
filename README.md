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
NEXT_PUBLIC_PORTAL_URL=http://localhost:3001
```

Local development falls back to `http://localhost:3001` when the variable is
not set. In production, set it to the deployed portal origin.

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
