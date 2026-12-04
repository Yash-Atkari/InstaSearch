# InstaSearch — Landing Page & Waitlist

A modern SaaS landing page for **InstaSearch**, a Chrome extension planned to let users search an Instagram account's Reels, Posts, and Reposts by keyword, caption, and hashtag without endless scrolling.

## Features

- **Interactive Chrome + Instagram Content Search Mockup** in the hero section with `All`, `Reels`, `Posts`, and `Reposts` tabs plus live keyword and `#hashtag` filtering.
- **Complete SaaS Landing Flow**: Hero, Problem & Solution comparison, 6-card Planned Features showcase, 3-step How It Works, and Early Access Waitlist form.
- **Supabase Waitlist Integration**:
  - Stores registrations in `public.waitlist` (`id`, `name`, `email`, `created_at`).
  - Client-side + PostgreSQL email validation and case-insensitive email normalization.
  - Duplicate email detection (`23505` unique violation handling).
  - Row Level Security (RLS) allowing public `INSERT` only (no public `SELECT`, protecting subscriber emails).

---

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Set up Supabase Database

1. Create a free project at [supabase.com](https://supabase.com).
2. Open your Supabase project dashboard and go to **SQL Editor** → **New query**.
3. Copy and run the full contents of [`supabase/schema.sql`](supabase/schema.sql).

This creates:
- `public.waitlist` table (`id uuid`, `name text`, `email text unique`, `created_at timestamptz`)
- Email normalization trigger (trims whitespace & lowercases emails for case-insensitive uniqueness)
- Row Level Security (`RLS`) enabled with an `INSERT`-only policy for `anon` and `authenticated` roles

### 3. Configure Environment Variables

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. In your Supabase Dashboard, go to **Project Settings** → **API** and copy:
   - **Project URL** → `VITE_SUPABASE_URL`
   - **anon / public key** (or Publishable key) → `VITE_SUPABASE_ANON_KEY`

> **Security Note:** Never put your `service_role` key in `.env` or frontend code. Only the public `anon` / publishable key should be exposed in Vite `VITE_*` variables.

### 4. Run Locally

```bash
npm run dev
```

### 5. Build for Production

```bash
npm run build
```

Deploy the `dist/` output to Vercel, Netlify, or Cloudflare Pages, and add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in your hosting provider's environment variables.

---

## Project Structure

```text
├── supabase/
│   └── schema.sql            # Waitlist table, normalization trigger, and RLS policies
├── src/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── HeroSection.tsx   # Headline + live interactive extension mockup
│   │   ├── ProblemSolutionSection.tsx
│   │   ├── FeaturesSection.tsx
│   │   ├── HowItWorksSection.tsx
│   │   ├── WaitlistSection.tsx
│   │   └── Footer.tsx
│   ├── lib/
│   │   ├── supabase.ts       # Safe Supabase client initialization
│   │   └── waitlist.ts       # Validation & Supabase insert + duplicate handling
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .env.example
└── package.json
```
