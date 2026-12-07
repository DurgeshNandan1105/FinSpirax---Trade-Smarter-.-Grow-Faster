# FinSpirax — Trade Smarter. Grow Faster

FinSpirax is a unified full-stack stock trading, portfolio analytics, and financial education platform. It combines a landing & onboarding experience with a live Trading Dashboard, **FinSpirax Academy**, and **Finora** (an AI financial assistant powered by Google Gemini with a built-in fallback knowledge engine).

---

## Key Features

- **Landing & 2-Step OTP Authentication (`/`, `/signup`, `/login`)**
  - Email OTP verification (6-digit code with 5-minute MongoDB TTL via Nodemailer)
  - Password hashing with `bcryptjs` and HTTP-only JWT cookie sessions
  - Light / Dark theme toggle
- **Trading Dashboard (`/dashboard/*`)**
  - Live fluctuating market watchlist & Buy/Sell order placement (`CNC` / `MIS`)
  - Portfolio **Holdings**, **Positions**, **Orders**, and **Funds** management
  - Visual analytics with `chart.js` and integrated ecosystem apps (**Connect API**, **Console**, **Coin**, **Smallcase**, **Sensibull**, **Streak**, **Tijori**)
- **FinSpirax Academy (`/academy/*`)**
  - 14-level progressive stock market & trading roadmap
  - Simulated Trading Lab, SIP Compounding Calculator, Technical Analysis, Derivatives, Taxation, Glossary, and Certifications
  - Gamified progress tracking (Streaks, FinCoins, XP)
- **Finora AI Assistant**
  - Context-aware financial & platform assistant using **Google Gemini 1.5 Flash**
  - Automatic fallback to a built-in FinSpirax intent & knowledge engine for zero downtime

---

## System Architecture

```mermaid

flowchart TB
    User["User Browser"]

    subgraph FE["Frontend SPA (React + React Router) — Vercel"]
        Router["AppLayout Router (frontend/src/index.js)"]
        Landing["Landing & Auth Pages (Home, Product, Pricing, Support, Signup, Login)"]
        Dashboard["Trading Dashboard (/dashboard/* — Watchlist, Orders, Holdings, Positions, Funds, Apps)"]
        Academy["FinSpirax Academy (/academy/* — Roadmap, Trading Lab, SIP, Technicals, Derivatives, Certs)"]
        FinoraUI["Finora AI Chat Widget (FinoraChatbot)"]
        APIClient["Axios Client + Cookies (apiConfig.js)"]
    end

    subgraph BE["Backend API Server (Node.js + Express) — Render"]
        Middleware["CORS, JSON/Cookie Parser & URL Normalizer (server.js)"]
        AuthRoute["AuthRoute & AuthMiddleware (JWT + bcryptjs)"]
        TradeRoute["Trading Endpoints (/allHoldings, /allPositions, /newOrder)"]
        FinoraRoute["FinoraRoute (/api/finora/chat)"]
        FinoraFallback["Built-in FinSpirax Knowledge Engine (Fallback)"]
    end

    subgraph Data["Database & External Services"]
        Mongo["MongoDB Atlas (Users, OTPs, Holdings, Positions, Orders)"]
        Email["Email Service (Nodemailer — 6-digit Signup OTP)"]
        Gemini["Google Gemini 1.5 Flash API"]
    end

    User --> Router
    Router --> Landing
    Router --> Dashboard
    Router --> Academy
    FE --> FinoraUI

    Landing --> APIClient
    Dashboard --> APIClient
    FinoraUI --> APIClient

    APIClient -->|"HTTPS / REST + JWT Cookie"| Middleware
    Middleware --> AuthRoute
    Middleware --> TradeRoute
    Middleware --> FinoraRoute

    AuthRoute --> Mongo
    AuthRoute -->|"Send OTP"| Email
    TradeRoute --> Mongo
    FinoraRoute -->|"Primary AI"| Gemini
    FinoraRoute -.->|"If API unavailable"| FinoraFallback
```

---

## Tech Stack

- **Frontend:** React 19, React Router DOM 7, Axios, Chart.js, Material UI, Lucide Icons, React Toastify
- **Backend:** Node.js, Express 5, Mongoose 9, JSON Web Tokens, bcryptjs, Nodemailer, CORS
- **Database:** MongoDB Atlas
- **AI:** Google Gemini 1.5 Flash (`generativelanguage.googleapis.com`)
- **Deployment:** Vercel (Frontend) & Render (Backend)

---

## Project Structure

```text
FinSpirax/
├── backend/
│   ├── Controllers/       # AuthController.js, FinoraController.js
│   ├── Middlewares/       # AuthMiddleware.js (JWT verification)
│   ├── Routes/            # AuthRoute.js, FinoraRoute.js
│   ├── model/             # UserModel, OtpModel, HoldingsModel, PositionsModel, OrdersModel
│   ├── schemas/           # Mongoose schemas
│   ├── util/              # SecretToken.js, sendEmail.js
│   └── server.js          # Express entry point & trading routes
└── frontend/
    ├── public/            # Static assets & media
    └── src/
        ├── landing_page/  # Home, About, Product, Pricing, Support, Signup, Login, Navbar, Footer
        ├── dashboard/     # WatchList, Orders, Holdings, Positions, Funds, Apps, FinoraChatbot
        ├── academy/       # 14-level Roadmap, Trading Lab, SIP, Technicals, Derivatives, Certs
        ├── apiConfig.js   # Normalized REACT_APP_API_URL helper
        └── index.js       # Unified AppLayout & BrowserRouter
```

---

## Local Development Setup

### 1. Backend (`backend/`)

```bash
cd backend
npm install
```

Create a `backend/.env` file:

```env
PORT=3002
MONGO_URI=your_mongodb_connection_string
TOKEN_KEY=your_jwt_secret_key
EMAIL_SERVICE=gmail
EMAIL_USER=your_full_email@gmail.com
EMAIL_PASS=your_app_password
GEMINI_API_KEY=your_gemini_api_key
```

> **Note:** If `EMAIL_USER` and `EMAIL_PASS` are omitted, OTP codes are logged to the backend console in dev mode.

Start the backend server:

```bash
npm start
```

### 2. Frontend (`frontend/`)

```bash
cd frontend
npm install
```

Create a `frontend/.env.local` file (optional if backend runs on default `http://localhost:3002`):

```env
REACT_APP_API_URL=http://localhost:3002
```

Start the frontend dev server:

```bash
npm start
```

---

## Deployment Notes

- **Frontend (Vercel):** Set the Root Directory to `frontend` and configure `REACT_APP_API_URL` to your deployed backend URL **without a trailing slash** (e.g.,       `https://finspirax-backend.onrender.com`).
  
- **Backend (Render):** Deploy `backend/` with `node server.js` and add the environment variables from `backend/.env` in the Render dashboard.
