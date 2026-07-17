# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Brochure-first marketing site for King Mauri Honey (San Ramon, CA), built with Next.js 14 (App Router) + Tailwind CSS. Supabase and Stripe are scaffolded but not activated — the site currently launches as a brochure site under CA Cottage Food (Class A) rules, which restrict sales to direct/in-state channels. E-commerce is wired to be switched on later.

## Commands

```bash
npm run dev      # start dev server (http://localhost:3000)
npm run build    # production build
npm run start    # run production build
npm run lint     # next lint
```

No test suite is currently configured. Copy `.env.local.example` to `.env.local` before running — Supabase/Stripe helpers throw at call time (not at import time) if their env vars are unset.

## Architecture

- **App Router structure**: pages live in `app/<route>/page.tsx` (Home, About, Products, Health Benefits, Where to Buy, Wholesale, Contact). `app/layout.tsx` wraps every page with `Navbar` and `Footer` and loads the two site fonts as CSS variables (`--font-display`, `--font-body`).
- **API routes**: `app/api/contact/route.ts` and `app/api/checkout/route.ts` are the only server routes.
- **Supabase (`lib/supabase.ts`)**: two client factories — `getSupabaseClient()` (anon key, browser-safe) and `getSupabaseServiceClient()` (service role key, server-only). Both throw only when called, not on import, so the app can boot without env vars configured. The suggested `contact_submissions` table schema lives in a comment at the bottom of this file — it hasn't been created in a real Supabase project yet.
- **Stripe (`lib/stripe.ts` + `app/api/checkout/route.ts`)**: `getStripeClient()` follows the same lazy-throw pattern. The checkout route is a stub — not linked to any UI "Buy" button. Do not wire it up without explicit instruction, since Cottage Food Class A permits currently limit the business to in-state/direct sales only.
- **Product catalog (`lib/products.ts`)**: a plain typed array (`Product[]`), not fetched from Supabase or any CMS. Names, sizes, prices, and descriptions here are placeholders pending real product data.
- **Design system** (`tailwind.config.ts`):
  - Colors: `ink` (near-black), `ivory`, `parchment`, `gold` (`light`/`DEFAULT`/`dark`)
  - Fonts: `font-serif` = Cormorant Garamond (headings), `font-sans` = Lato (body), both loaded via `next/font/google` in `app/layout.tsx`
  - Deliberately no countdown timers, popups, or high-pressure DTC patterns — the site is aiming for a premium/gifting feel, not conversion-optimized DTC. Keep this in mind when adding UI.
- Path alias `@/*` maps to the repo root (see `tsconfig.json`).

## Current placeholder state

Treat the following as known-incomplete rather than bugs to silently "fix" with invented content — flag to the user instead of guessing:
- All product imagery is gradient placeholders (`components/ProductCard.tsx`, hero/gifting sections in `app/page.tsx`)
- About page copy needs the real founding story
- Where to Buy market listing is a stub
- Product names/sizes/prices in `lib/products.ts` are placeholders
- The Supabase `contact_submissions` table has not been created in a live project yet
