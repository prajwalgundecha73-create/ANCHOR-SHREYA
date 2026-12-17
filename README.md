# Shreya Khabiya (Anchor Shreyaa) — Portfolio & Event Booking Application

A production-ready, mobile-first Next.js (App Router) portfolio and event-booking platform built for **Shreya Khabiya (Anchor Shreyaa)**, Certified Professional Event Anchor in Pune (Pimpri-Chinchwad), Maharashtra.

---

## Tech Stack

- **Framework:** Next.js 15 (App Router) + TypeScript
- **Styling & Motion:** Tailwind CSS v4 + Framer Motion
- **Icons:** Lucide React
- **Validation:** Zod (shared client-side & server-side schemas)
- **Database:** Prisma ORM with SQLite (`file:./dev.db`) for instant local setup, ready for PostgreSQL / Supabase in production
- **Email Delivery:** Nodemailer (Gmail SMTP via App Password) with automatic Resend API fallback

---

## 1. Run Locally

### Step 1: Install dependencies
```bash
npm install
```

### Step 2: Configure environment variables
Copy `.env.example` to `.env` (a ready-to-run local `.env` is already included for development—update secrets before deploying):
```bash
cp .env.example .env
```

### Step 3: Initialize the SQLite database
```bash
npx prisma db push
```

### Step 4: Start the development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) for the public portfolio & booking page, and [http://localhost:3000/admin](http://localhost:3000/admin) for the Private Owner Dashboard.

---

## 2. Configure Gmail App Password (So Booking Emails Land in `anchorshreyaa@gmail.com`)

Google requires a **16-character App Password** instead of your regular Gmail password when sending SMTP mail from Node.js:

1. Sign in to the Google Account for **`anchorshreyaa@gmail.com`**.
2. Visit [Google Account Security](https://myaccount.google.com/security).
3. Ensure **2-Step Verification** is turned **ON**.
4. In the top search bar of your Google Account settings, search for **App passwords** (or open `https://myaccount.google.com/apppasswords`).
5. Create a new App Password (label it e.g. `Anchor Shreyaa Website`).
6. Copy the generated 16-character password (remove spaces) into `.env`:
   ```env
   OWNER_EMAIL="anchorshreyaa@gmail.com"
   SMTP_HOST="smtp.gmail.com"
   SMTP_PORT="465"
   SMTP_USER="anchorshreyaa@gmail.com"
   SMTP_PASS="your16charapppassword"
   SMTP_FROM="Anchor Shreyaa <anchorshreyaa@gmail.com>"
   ```
7. **Optional Resend Fallback:** If you prefer Resend (or want a fallback), set `RESEND_API_KEY` and `RESEND_FROM` in `.env`.
8. **Local Testing Without Email Credentials:** If `SMTP_PASS` is empty during local testing, bookings still save cleanly to the database and log a warning in the terminal rather than failing.

---

## 3. Replace Placeholder Images with Shreya's Real Photos

All local image assets live in `public/images/`:
- **Hero Portrait:** Replace `public/images/hero-portrait.svg` with Shreya's real portrait (e.g. `public/images/shreya-portrait.jpg`) and update `SITE_CONFIG.heroPortrait` in `src/data/site.ts`.
- **Social Gallery Cards:** Drop Shreya's real event photos into `public/images/`:
  - `gallery-wedding.jpg`
  - `gallery-corporate.jpg`
  - `gallery-baby-shower.jpg`
  - `gallery-birthday.jpg`
  - `gallery-anniversary.jpg`
  - `gallery-bespoke.jpg`
  Then update the corresponding `image` paths inside `GALLERY_ITEMS` in `src/data/site.ts`.
- **Testimonials:** Update `TESTIMONIALS` in `src/data/site.ts` with verified client quotes.

---

## 4. Deploy to Vercel (Production with PostgreSQL / Supabase)

SQLite is ideal for local development, whereas serverless hosting on Vercel requires a hosted PostgreSQL database (such as **Supabase**, **Neon**, or **Vercel Postgres**):

1. Update `prisma/schema.prisma`:
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```
2. Push your code to GitHub and import the repository into **Vercel**.
3. Add the following **Environment Variables** in Vercel Project Settings:
   - `DATABASE_URL` (your PostgreSQL / Supabase connection string)
   - `OWNER_EMAIL` (`anchorshreyaa@gmail.com`)
   - `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`
   - `ADMIN_PASSWORD` (strong private password for `/admin`)
   - `SESSION_SECRET` (random 64-char hex string)
4. Run `npx prisma db push` against your production `DATABASE_URL` (or add `prisma db push` in your release step) and deploy!
