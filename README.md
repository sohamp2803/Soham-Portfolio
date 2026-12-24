# Soham Parmar — Dynamic React Portfolio & CMS

A modern, animated personal portfolio migrated to **React 19 + Vite + Tailwind CSS v4**, powered by **GSAP ScrollTrigger**, **Lenis** smooth scrolling, and a full-stack **Admin CMS** backed by **Express.js & MongoDB**.

Every section, image, project card (with drag-and-drop / arrow reordering and auto-contrast text colors), skill, color palette, typography font, contact link, and resume PDF can be managed live from `/admin` without touching code.

---

## Live Preview

- **Portfolio:** https://my-portfolio-two-gilt-24.vercel.app/
- **Repository:** https://github.com/sohamp2803/Soham-Portfolio

<img width="1916" height="974" alt="Portfolio Preview" src="https://github.com/user-attachments/assets/68930866-472f-4bd8-95af-8118b9d85ab9" />

---

## Tech Stack

<p align="left">
  <img src="https://skillicons.dev/icons?i=react,vite,tailwind,js,nodejs,express,mongodb,git,github,vercel" alt="Tech Stack" height="44" />
</p>

**Frontend**
- **React 19** & **Vite 8** (JSX)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **React Router** (`react-router`) for `/`, `/admin`, and `/admin/dashboard`
- **React Hook Form** for validated admin login & password forms
- **GSAP 3** + **`@gsap/react`** + **ScrollTrigger** for entrance, scrub, and pinned reveal animations
- **Lenis** synchronized with `gsap.ticker` for silky smooth scrolling
- **Lucide React**, Devicon, Remix Icon & Material Symbols

**Backend & CMS**
- **Express 5** REST API
- **MongoDB** & **Mongoose**
- **JWT** authentication & **bcryptjs** password hashing
- **Multer** for image and resume PDF uploads

---

## Key Features

### Portfolio Frontend (`/`)
- Custom preloader counter (`0% -> 100%`) with 10-bar curtain reveal
- Custom animated follower cursor (`gsap.quickTo` for zero-stutter tracking)
- Responsive desktop navbar & GSAP slide-in mobile menu drawer
- Infinite marquee strip with interactive hover fill
- Pinned full-screen wipe title transitions for About, Skills, Projects, and Contact
- Dynamic **Skills & Tech Stack** grid that expands cleanly with any number of items
- Sticky stacking **Project Cards** with hover lift, image zoom, live/repo links, and automatic dark/light font contrast detection
- Floating sparkle accents in Contact & Footer sections
- Dynamic CSS variables (`--bg-*`, `--accent-*`, `--font-*`) synced live with MongoDB
- Graceful local fallback data so `/` always renders even if the backend is offline

### Dynamic Admin CMS (`/admin` → `/admin/dashboard`)
- Protected `/admin/dashboard` route verified via JWT session
- Styled with **Gilroy** typography for a clean dashboard experience
- **Overview** — live counts for projects, skills, icons, and contact links
- **Colors & Fonts** — live color pickers and font selectors (9 bundled custom fonts + system fonts) with preview
- **Branding & Nav** — edit logo text, tab title, CTA button, desktop links, and mobile menu links
- **Hero & Marquee** — update headings, upload hero chibi image, add/remove marquee items
- **About Me** — edit titles, upload profile photo, manage paragraphs
- **Skills & Tech** — add/remove Devicon or image URL icons and skill category cards
- **Projects** — add/edit/remove projects, reorder via **drag-and-drop** or **up/down arrows**, upload screenshots, pick card backgrounds, and use **Auto** or **Custom** font color
- **Contact & Footer** — update contact details, social icon buttons, resume PDF upload, and footer text
- **Settings** — change admin password (`react-hook-form`) and reset content to original seed defaults
- Automatic GSAP ScrollTrigger re-binding whenever dynamic items are added, removed, or reordered

---

## Project Structure

```text
Soham-Portfolio/
├── frontend/                   # React 19 + Vite + Tailwind CSS v4 frontend
│   ├── public/                 # Static assets (favicon, resume.pdf, gsap.png)
│   ├── src/
│   │   ├── animations/         # GSAP hero, ScrollTrigger & cursor helpers
│   │   ├── assets/             # Bundled custom fonts (9) & project/hero photos
│   │   ├── components/         # Cursor, Preloader, Navbar, MobileMenu, ProjectCard, Footer
│   │   │   └── admin/          # ProtectedRoute, AdminFields & dashboard tabs
│   │   ├── context/            # PortfolioContext & AuthContext
│   │   ├── data/               # Default seed data, font list & contrast helpers
│   │   ├── hooks/              # useLenis smooth scrolling hook
│   │   ├── pages/              # PortfolioPage, AdminLogin, AdminDashboard
│   │   ├── sections/           # Hero, Marquee, About, Skills, Projects, Contact
│   │   ├── App.jsx             # React Router routes
│   │   ├── index.css           # Tailwind v4 + custom CSS variables & animations
│   │   └── main.jsx            # React root mount
│   ├── index.html
│   ├── vite.config.js          # React, Tailwind v4 & /api /uploads proxy
│   └── package.json
├── backend/                    # Express + MongoDB CMS backend
│   ├── middleware/auth.js      # JWT verification middleware
│   ├── models/                 # Mongoose schemas (Admin, Portfolio)
│   ├── routes/                 # /api/auth, /api/portfolio, /api/upload
│   ├── seed/defaultPortfolio.js
│   ├── uploads/                # Uploaded images & resume PDFs (gitignored)
│   ├── index.js                # Server entry, MongoDB connection, auto-seeding
│   ├── .env.example            # Environment variable template
│   └── package.json
├── .gitignore
├── package.json                # Root runner scripts for frontend & backend
└── README.md
```

---

## Local Setup

### 1. Clone & install dependencies

```bash
git clone https://github.com/sohamp2803/Soham-Portfolio.git
cd Soham-Portfolio
npm run install:all
```

### 2. Configure the backend

Create `backend/.env` from `backend/.env.example`:

```env
PORT=5001
MONGODB_URI=mongodb://127.0.0.1:27017/soham_portfolio
JWT_SECRET=your_long_random_secret_key
ADMIN_EMAIL=admin@soham.dev
ADMIN_PASSWORD=your_strong_password
CLIENT_ORIGIN=http://localhost:5173
```

### 3. Run both servers

Make sure MongoDB is running (local or MongoDB Atlas URI in `backend/.env`).

**Terminal 1 — Backend API (`http://localhost:5001`):**
```bash
npm run server
```

**Terminal 2 — Frontend Dev Server (`http://localhost:5173`):**
```bash
npm run dev
```

On first startup, the backend automatically seeds the default admin account and initial portfolio content into MongoDB.

---

## Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Vite development server (`http://localhost:5173`) |
| `npm run server` | Start Express + MongoDB CMS backend (`http://localhost:5001`) |
| `npm run build` | Build production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |

---

## API Overview

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | Public | API & MongoDB connection status |
| `POST` | `/api/auth/login` | Public | Authenticate admin and return JWT |
| `GET` | `/api/auth/me` | Protected | Verify current admin session |
| `POST` | `/api/auth/change-password` | Protected | Update admin password |
| `GET` | `/api/portfolio` | Public | Fetch full portfolio document |
| `PUT` | `/api/portfolio` | Protected | Save full portfolio document |
| `PATCH` | `/api/portfolio/:section` | Protected | Update a single section |
| `POST` | `/api/portfolio/reset` | Protected | Reset portfolio to default seed |
| `POST` | `/api/upload` | Protected | Upload image or resume PDF |

---

## Author

**Soham Parmar**

- **Portfolio:** https://my-portfolio-two-gilt-24.vercel.app/
- **GitHub:** https://github.com/sohamp2803
- **LinkedIn:** https://www.linkedin.com/in/sohamparmar28
- **Email:** sparmar2803@gmail.com

---

## Acknowledgements

Originally created during the **Mini Hackathon at Sheryians Coding School**, now evolved into a full-stack React + MongoDB portfolio CMS.

If you like this project, feel free to star the repository!
