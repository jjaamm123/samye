# Samye Travels

A full-stack travel storefront and operations platform for discovering, customizing, and managing Himalayan tours, cultural circuits, and adventure sports across Nepal, Tibet, and India. It pairs a React single-page application with an Express and MongoDB API, Cloudinary media optimization, fail-open Redis caching, and a JWT-protected admin dashboard.

## Features

- **Faceted Package Discovery (`/packages`)** — Filter tours by destination (`Nepal`, `Tibet`, `India`), experience theme, sub-theme, travel style, and season, or switch to Adventure Sports filtered by intensity, with live search and a persisted `USD` / `NPR` currency toggle.
- **Editorial Tour & Adventure Pages (`/tour/:id`, `/adventure/:id`)** — Split-screen hero with image carousel, sticky section navigation, expandable day-by-day itineraries, Google Maps embeds, included/excluded lists, local wishlist persistence, and gated itinerary downloads.
- **Custom Expedition Builder (`/custom-tour`)** — Mix and match tours and adventures into a visual expedition moodboard with automatic multi-destination transit day calculation, peak intensity tracking, and a multi-step proposal request flow.
- **Journey Matcher & Lead Capture** — Keyword-based journey matcher on the home page routing directly to filtered collections, alongside inquiry forms (`/contact`) and modal lead capture persisted in MongoDB.
- **Hierarchical Media Gallery (`/gallery`)** — Browse photos and videos organized by country, location, and category (`Scenic Views` / `Customer Moments`) with a keyboard-accessible lightbox.
- **Protected Admin Portal (`/admin/login`, `/admin`)** — JWT-authenticated dashboard for creating, editing, and deleting tours, adventures, and gallery items, uploading media to Cloudinary, and tracking inquiries and captured leads.
- **Media & Query Optimization** — Uploads are capped at `1920px` width with `quality: auto` and `fetch_format: auto` via Cloudinary, list thumbnails use `c_scale,w_600,q_auto,f_auto`, and `/api/tours` supports optional Redis response caching (`1h` TTL, invalidated on writes).

## Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 19, Vite 8 (`@rolldown/plugin-babel` + React Compiler), React Router 7, Axios, Framer Motion, Swiper, Lucide React, Tailwind CSS (Play CDN) |
| **Backend** | Node.js, Express 5, Mongoose 9 (MongoDB), JSON Web Tokens (`jsonwebtoken`), `bcryptjs` |
| **Media & Caching** | Cloudinary + Multer (`multer-storage-cloudinary`), Redis (`redis`, optional fail-open cache) |
| **Deployment** | Vercel SPA rewrites (`frontend/vercel.json`) |

## Prerequisites

- **Node.js** 20.19+ or 22.12+ (required by Vite 8; tested with Node `v22.14.0` and npm `11.5.2`)
- **MongoDB** connection URI (MongoDB Atlas or local instance)
- **Cloudinary** account credentials (`cloud_name`, `api_key`, `api_secret`) for admin media uploads
- **Redis** URL *(optional — if `REDIS_URL` is omitted or unreachable, caching is skipped automatically)*

## Quick Start

### 1. Clone the repository

```bash
git clone https://github.com/jjaamm123/samye.git
cd samye
```

### 2. Configure and start the backend

```bash
cd backend
npm install
```

Copy [backend/.env.example](backend/.env.example) to `backend/.env` and fill in your credentials (`MONGO_URI`, `JWT_SECRET`, and Cloudinary keys), then start the server:

```bash
npm start
```

Verify the API is listening on port `5000`:

```bash
curl http://localhost:5000/api/test
# => {"message":"running"}
```

*(If you have `nodemon` installed globally, you can run `npm run dev` instead of `npm start`.)*

### 3. Configure and start the frontend

In a separate terminal:

```bash
cd frontend
npm install
```

Create `frontend/.env.development.local` (automatically ignored by Git and excluded from production builds) pointing to your local backend:

```env
VITE_API_URL=http://localhost:5000
```

Start the Vite dev server:

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

## Environment Variables

### Backend (`backend/.env`)

| Variable | Required | Default | Description |
|---|---|---|---|
| `MONGO_URI` | Yes | — | MongoDB connection string |
| `JWT_SECRET` | Yes | — | Secret key used to sign and verify admin JWTs |
| `CLOUDINARY_CLOUD_NAME` | Yes (for uploads) | — | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Yes (for uploads) | — | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Yes (for uploads) | — | Cloudinary API secret |
| `PORT` | No | `5000` | Express server port |
| `NODE_ENV` | No | `development` | Set to `production` in deployed environments (`seeder.js` refuses to run in production) |
| `JWT_EXPIRES_IN` | No | `8h` | Expiration window for admin JWT tokens |
| `REDIS_URL` | No | — | Redis connection string for `/api/tours` caching; skipped safely if omitted |

### Frontend (`frontend/.env.development.local` or hosting env)

| Variable | Required | Default | Description |
|---|---|---|---|
| `VITE_API_URL` | Yes | — | Base URL of the backend API (e.g., `http://localhost:5000`) |
| `VITE_WHATSAPP_NUMBER` | No | — | Digits-only WhatsApp number with country code (e.g., `9779800000000`); WhatsApp CTAs only render when set |

## Admin Setup & Database Seeding

### Create an Admin Account

You can create the first admin user in two ways:

1. **CLI script** — from `backend/`, run:
   ```bash
   node createAdmin.js
   ```
   This inserts a starter admin account (`admin@samyetravels.com` / `Samye@123`) if one does not already exist. **Change or rotate these credentials immediately after setup.**
2. **One-time registration endpoint** — send `POST /api/auth/register` with `{ "email": "...", "password": "..." }` (minimum 8 characters). This endpoint automatically locks (`403`) once an admin user exists.

### Seed Sample Catalog Data (Development Only)

```bash
cd backend
npm run seed
```

> [!WARNING]
> `npm run seed` (`node seeder.js`) **deletes all existing documents** in the `tours` and `adventures` collections before inserting sample records. It refuses to execute when `NODE_ENV=production`.

## Project Structure

```text
samye/
├── backend/
│   ├── middleware/
│   │   ├── authMiddleware.js      # Bearer JWT verification & admin check
│   │   └── upload.js              # Multer + Cloudinary storage (max 1920px, auto format/quality)
│   ├── models/
│   │   ├── AdminUser.js           # Admin account schema with bcrypt hashing
│   │   ├── Lead.js                # Itinerary download & custom blueprint leads
│   │   ├── backend_adventure.js   # Adventure sports schema
│   │   ├── backend_gallery.js     # Gallery photo/video schema
│   │   ├── backend_inquiry.js     # Contact & package inquiry schema
│   │   ├── backend_tour.js        # Guided tour & taxonomy schema
│   │   └── booking.js             # Booking schema
│   ├── routes/
│   │   └── auth.js                # /api/auth/login and one-time /api/auth/register
│   ├── .env.example               # Backend environment variable template
│   ├── createAdmin.js             # Starter admin user creation script
│   ├── package.json
│   ├── redisClient.js             # Fail-open Redis cache client
│   ├── seeder.js                  # Development database reset & sample seed script
│   └── server.js                  # Express app, Mongoose connection, and REST endpoints
├── frontend/
│   ├── public/images/             # Static local image assets
│   ├── src/
│   │   ├── components/            # Navbar, Footer, Cards, HeroCarousel, Modals, TourMap, VisualMoodboard, ProtectedRoute, Loader
│   │   ├── context/               # CurrencyContext (USD / NPR conversion)
│   │   ├── pages/                 # Home, Packages, TourDetails, AdventureDetails, CustomTour, Gallery, About, Contact, Admin*
│   │   ├── utils/                 # Price parsing & formatting helpers
│   │   ├── App.css                # Application styles
│   │   ├── App.jsx                # React Router routes and PublicLayout
│   │   ├── index.css              # Base typography & root box sizing
│   │   └── main.jsx               # App entry point & CurrencyProvider
│   ├── index.html
│   ├── package.json
│   ├── vercel.json                # Client-side routing rewrite to /index.html
│   └── vite.config.js
├── .gitignore
└── README.md
```

## API Overview

All protected routes require an `Authorization: Bearer <token>` header issued by `/api/auth/login`.

| Resource | Public Endpoints | Protected Endpoints (Admin JWT) |
|---|---|---|
| **Health** | `GET /api/test` | — |
| **Auth** | `POST /api/auth/login`, `POST /api/auth/register` *(first admin only)* | — |
| **Tours** | `GET /api/tours` *(supports taxonomy query filters)*, `GET /api/tours/:id` | `POST /api/tours`, `PUT /api/tours/:id`, `DELETE /api/tours/:id` |
| **Adventures** | `GET /api/adventures`, `GET /api/adventures/:id` | `POST /api/adventures`, `PUT /api/adventures/:id`, `DELETE /api/adventures/:id` |
| **Gallery** | `GET /api/gallery` | `POST /api/gallery`, `DELETE /api/gallery/:id` |
| **Inquiries** | `POST /api/inquiries` | `GET /api/inquiries`, `PATCH /api/inquiries/:id` |
| **Leads** | `POST /api/leads` | `GET /api/leads` |
| **Media Upload** | — | `POST /api/upload` (`multipart/form-data`, field `image`) |

## Available Scripts

| Directory | Command | Purpose |
|---|---|---|
| `backend/` | `npm start` | Start the Express API (`node server.js`) |
| `backend/` | `npm run dev` | Start with `nodemon` (requires global `nodemon`) |
| `backend/` | `npm run seed` | Wipe and seed sample tours/adventures (non-production only) |
| `frontend/` | `npm run dev` | Start Vite dev server (`http://localhost:5173`) |
| `frontend/` | `npm run build` | Build production bundle into `frontend/dist/` |
| `frontend/` | `npm run lint` | Run ESLint across `frontend/` |
| `frontend/` | `npm run preview` | Preview the production `dist/` build locally |

## Deployment Notes

- **Frontend (Vercel):** Set the root directory to `frontend`, configure `VITE_API_URL` (and optionally `VITE_WHATSAPP_NUMBER`) in your Vercel project environment variables, and deploy. [frontend/vercel.json](frontend/vercel.json) rewrites all routes to `/index.html` for React Router.
- **Backend:** Deploy `backend/` to any Node.js host with `NODE_ENV=production`, `MONGO_URI`, `JWT_SECRET`, and Cloudinary variables configured.

## Current Limitations

- There is no automated test suite (`backend` `npm test` exits with `Error: no test specified`).
- `backend/routes/auth.js` exposes `POST /api/auth/register` until an admin user exists; ensure an admin account is created before exposing a fresh database publicly.

## License

No `LICENSE` file is currently included in this repository. All rights remain reserved by the repository owner unless a license is added.
