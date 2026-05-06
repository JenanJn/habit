# HabitIQ – AI-Powered Habit Tracker

## Overview

HabitIQ is a full‑stack SaaS‑style habit‑tracking application built with:

- **Frontend**: React (Vite) + Tailwind CSS, Framer Motion, Recharts
- **Backend**: Node.js, Express, MongoDB Atlas (Mongoose)
- **Auth**: JWT‑based login/signup
- **Deployment**: Frontend on Vercel, Backend on Render

The UI follows a modern premium look with dark/light mode, glassmorphism cards, rounded corners, and smooth animations.

## Project Structure

```
habit_iq/
├─ frontend/          # React app
│  ├─ src/
│  │  ├─ components/   # UI components
│  │  ├─ pages/        # Page routes
│  │  └─ App.jsx
│  ├─ index.html
│  ├─ package.json
│  └─ tailwind.config.cjs
├─ backend/           # Express API
│  ├─ controllers/
│  ├─ middleware/
│  ├─ models/
│  ├─ routes/
│  ├─ config/
│  ├─ server.js
│  └─ package.json
├─ .env.example       # Environment variables template
└─ README.md          # (this file)
```

## Local Development

1. **Prerequisites**
   - Node.js >= 20
   - npm (comes with Node)
   - MongoDB Atlas account (free tier) – create a cluster and obtain the connection string.

2. **Clone & Setup**
   ```bash
   git clone <repo-url> habit_iq
   cd habit_iq
   ```

3. **Create `.env`** (copy from `.env.example`)
   ```bash
   cp .env.example .env
   # Edit .env and fill in your MongoDB URI and JWT secret
   ```

4. **Install dependencies**
   ```bash
   # Frontend
   cd frontend && npm install && cd ..
   # Backend
   cd backend && npm install && cd ..
   ```

5. **Run locally** (in two terminals)
   ```bash
   # Terminal 1 – Frontend
   cd frontend && npm run dev
   ```
   ```bash
   # Terminal 2 – Backend API
   cd backend && npm run dev
   ```

   The frontend will be available at `http://localhost:5173` and the API at `http://localhost:4000/api`.

## Deployment

### Frontend – Vercel
1. Push the repository to GitHub.
2. In Vercel, import the repo and set the **Root Directory** to `frontend`.
3. Vercel will automatically run `npm install && npm run build`.
4. Add environment variable `VITE_API_URL` pointing to your Render backend URL (e.g., `https://habit-iq-backend.onrender.com/api`).

### Backend – Render
1. Create a **Web Service** on Render.
2. Set the **Root Directory** to `backend`.
3. Set the **Build Command** to `npm install` and the **Start Command** to `node server.js`.
4. Add the same environment variables as in `.env` (MONGODB_URI, JWT_SECRET, PORT).
5. Deploy – Render provides a public URL (e.g., `https://habit-iq-backend.onrender.com`).

## Key Features
- CRUD habits with categories
- Streak & habit score calculation
- Dashboard with progress rings and habit cards
- Analytics with line, bar, and heat‑map charts (Recharts)
- AI Insights (simple rule‑based engine)
- Gamification – XP, levels, badges
- Toast notifications, loading spinners, error handling

---

**Enjoy building and customizing HabitIQ!**
