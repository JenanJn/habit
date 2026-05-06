# Implementation Plan for HabitIQ

## Directory Layout

```
habit_iq/
├─ frontend/
│  ├─ index.html
│  ├─ vite.config.js
│  ├─ tailwind.config.cjs
│  ├─ postcss.config.cjs
│  ├─ src/
│  │  ├─ main.jsx
│  │  ├─ App.jsx
│  │  ├─ index.css
│  │  ├─ components/
│  │  │  ├─ Navbar.jsx
│  │  │  ├─ Sidebar.jsx
│  │  │  ├─ HabitCard.jsx
│  │  │  ├─ LoadingSpinner.jsx
│  │  │  ├─ Toast.jsx
│  │  ├─ pages/
│  │  │  ├─ LandingPage.jsx
│  │  │  ├─ Dashboard.jsx
│  │  │  ├─ Analytics.jsx
│  │  │  ├─ AIInsights.jsx
│  │  │  ├─ Gamification.jsx
│  │  └─ utils/
│  │     └─ api.js
│  └─ package.json
├─ backend/
│  ├─ server.js
│  ├─ config/
│  │   └─ db.js
│  ├─ middleware/
│  │   └─ auth.js
│  ├─ models/
│  │   ├─ User.js
│  │   └─ Habit.js
│  ├─ routes/
│  │   ├─ auth.js
│  │   ├─ habits.js
│  │   └─ analytics.js
│  ├─ utils/
│  │   └─ habitScore.js
│  └─ package.json
├─ .env.example
└─ README.md
```

## Frontend Highlights
- **Vite + React** for fast dev experience.
- **Tailwind CSS** with custom utilities for glassmorphism (`glass-card`), rounded corners, dark/light mode.
- **Framer Motion** for page transitions and hover effects.
- **Recharts** for analytics visualisation.
- **Axios** instance (`utils/api.js`) with JWT token handling.
- **React Router v6** for navigation between pages.
- **Toast notifications** using a simple component powered by `react-hot-toast`‑like logic.
- **Responsive design** with flexbox/grid, mobile‑first breakpoints.
- **Dark/Light toggle** persisted in `localStorage`.

## Backend Highlights
- **Express** server with modular routes.
- **Mongoose** models:
  - `User` – email, password (hashed with bcrypt), name, createdAt.
  - `Habit` – title, category, userId, createdAt, streak, completions (array of dates), xp, badge flags.
- **JWT** authentication middleware protecting all habit/analytics routes.
- **Habit Score calculation** in `utils/habitScore.js` using the provided formula.
- **Analytics endpoints** returning JSON for line, bar, and heat‑map data.
- **AI Insights** – simple rule‑based endpoint that analyses missed patterns and suggests improvements.
- **Error handling** middleware returning consistent JSON error objects.
- **CORS** configured to allow frontend origin.

## Deployment Notes
- **Frontend** – push to GitHub, connect Vercel, set `VITE_API_URL` env variable.
- **Backend** – create a Render Web Service, set env vars (`MONGODB_URI`, `JWT_SECRET`, `PORT`).
- **MongoDB Atlas** – whitelist Render IPs or allow all for development; use connection string in `.env`.

---

The following steps will create each file in the appropriate location.  Files are written as artifacts under the conversation's brain directory.
