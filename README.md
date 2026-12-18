# Penny Perks — pennyperks.in

Company website + business management portal for Penny Perks, a Tamil Nadu
software company. Public marketing site (products, solutions, services,
customers, careers, legal), an **admin portal** (internships, pricing
requests, clients, projects, notifications, website CMS), and a **client
portal** (own projects, milestones, payments, notifications).

Content on the public site comes from `Penny-Perks-Website-Content-Guide.pdf`
(Dec 2026) — see `client/src/lib/content.js`. Anything the guide marks
“[confirm]” is labelled as such on the site; no testimonials, names, or
achievements are invented.

## Architecture

| Part     | Stack                                   | Folder    |
|----------|-----------------------------------------|-----------|
| Frontend | React 18, Vite 6, Tailwind CSS 4, React Router, Lucide | `client/` |
| Backend  | Node.js, Express 4, Mongoose 8, JWT + bcrypt, Multer, Nodemailer, Cloudinary (optional) | `server/` |
| Database | MongoDB                                | —         |

## Run locally

Prerequisites: Node 18+, MongoDB (Atlas or local).

```bash
# 1. Backend
cd server
cp .env.example .env        # fill MONGO_URI, JWT_SECRET, ADMIN_EMAIL/PASSWORD…
npm install
npm run seed:admin          # create the first admin from ADMIN_EMAIL/ADMIN_PASSWORD
npm run dev                 # http://127.0.0.1:5000  (nodemon)

# 2. Frontend (second terminal)
cd client
# optional: create client/.env only if you need a non-proxy API URL
# (see client/.env.example); otherwise the Vite dev proxy is used
npm install
npm run dev                 # http://127.0.0.1:5173  (proxies /api to :5000)
```

> If port 5000 is already in use on your machine, set `PORT=5011` in
> `server/.env` and `VITE_API_URL=http://127.0.0.1:5011/api` in
> `client/.env` (or change the proxy target in `client/vite.config.js`).

Useful commands:

```bash
# server/                       # client/
npm test                        npm test        # Vitest component tests
npm start                       npm run build   # production build → client/dist
                                npm run lint    # ESLint (0 errors/warnings expected)
```

## Motion system

A reusable motion layer lives in `client/src/motion/` (presets, hooks,
`SplitWords`/`AnimatedCheck`/`Skeleton`, scroll-progress and parallax
hooks). GSAP ScrollTrigger drives the hero timeline, the pinned
five-chapter POS story (desktop; stacked on mobile/reduced-motion),
statement scrubs and POS choreography; Framer Motion handles page
enters and menu/dashboard micro-motion; Lenis smooth-scrolls (lazily
loaded). There is **no custom cursor** — the native pointer is used
throughout. Everything respects `prefers-reduced-motion`, pauses
off-screen, and cleans up timelines/listeners on unmount.

## Key workflows

- **Internships** — public applies at `/careers` (with resume upload) →
  admin reviews at `/admin/dashboard` → Internship Applications.
- **Pricing / demo requests** — public forms (`/contact`, `/pricing`,
  `/products/pos`, LMS early access) post to `POST /api/pricing` → admin
  Approves → exactly one `Client` account is created (`Invited`) and a
  **secure invitation email** with a one-time, hashed-token link is sent.
  No plaintext password is ever generated or returned by the API.
  Clients set their password at `/client/set-password?token=…`.
- **Projects** — admin creates/assigns projects, milestones, deliverables
  and payment records; clients see only their own at `/client/dashboard`.
- **Notifications & email** — admin/client notification centre plus
  transactional emails (application received, request received/approved/
  rejected, client invitation, password reset, project updates). New demo /
  pricing / project requests are also routed to `help@pennyperks.in`
  (`GENERAL_INBOX_EMAIL`) and internship applications to `hr@pennyperks.in`
  (`CAREERS_INBOX_EMAIL`), with the sender as Reply-To. Without SMTP
  credentials, emails are logged in development and skipped safely.
- **CMS** — admin “Website Content” manages team profiles, job openings
  and news/blog posts (draft → published). Team profiles should only be
  published with each person’s consent.

## API summary

Auth: `POST /api/auth/admin/login`, `POST /api/auth/client/login`,
`POST /api/auth/set-password`, `POST /api/auth/forgot-password`,
`POST /api/auth/change-password`, `GET /api/auth/me`, `POST /api/auth/logout`
(httpOnly cookie `pp_token` + Bearer token both accepted; role enforced server-side).

Public: `POST /api/internships`, `POST /api/pricing`,
`GET /api/content/team|jobs|posts` (published only).

Admin: internships CRUD + resume download, pricing approve/reject,
clients CRUD/status, projects CRUD, notifications, dashboards
(`/api/dashboard/admin|client`), content CMS under `/api/content/admin/*`.

## Deployment (production checklist)

1. Set real values in `server/.env`: `NODE_ENV=production`, `MONGO_URI`
   (Atlas), a long random `JWT_SECRET`, `CLIENT_URL=https://pennyperks.in`
   (comma-separate multiple origins). Never commit `.env`.
2. `cd server && npm run seed:admin` once, then remove/rotate
   `ADMIN_PASSWORD` from the environment.
3. Configure SMTP (`SMTP_*`, `MAIL_FROM`, plus `GENERAL_INBOX_EMAIL=help@pennyperks.in`
   and `CAREERS_INBOX_EMAIL=hr@pennyperks.in`); until then emails only log.
   Optionally configure Cloudinary; without it, resumes are stored in
   MongoDB and served only to admins.
4. `cd client && VITE_API_URL=https://<your-api-origin>/api npm run build`
   and host `client/dist` (SPAs routes must fall back to `index.html`).
   Keep `CLIENT_URL` CORS origins aligned with the hosted frontend.
5. Create the required email aliases in Hostinger (`help@`, `hr@`,
   `ceo@`, `chair@pennyperks.in`) without touching MX records.
6. Manual content/legal blockers before launch — see the implementation
   report in the delivery notes (team photos/consent, LinkedIn URL,
   WhatsApp number, customer quotes/logos permission, `[confirm]`
   milestones/pricing notes, and legal review of `/privacy`, `/terms`,
   `/refunds` by a CS/counsel).

## Security notes

Helmet, strict CORS allow-list, global + auth rate limiting,
express-mongo-sanitize, input validation (express-validator), bcrypt
password hashing (cost 12), JWT with role checks enforced on the server,
hashed one-time invitation/reset tokens with expiry, secure file uploads
(type + 5 MB limit), audit logging of sensitive admin actions, and safe
error responses (no stack traces in production).
