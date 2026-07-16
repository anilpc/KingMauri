# King Mauri Honey — Website

Brochure-first site for King Mauri Honey (San Ramon, CA), built with Next.js + Tailwind CSS. Supabase and Stripe are scaffolded in but not activated — the site launches as a brochure site under CA Cottage Food (Class A) rules, with e-commerce ready to switch on later.

## Getting started

```bash
npm install
cp .env.local.example .env.local   # fill in Supabase keys when ready
npm run dev
```

Visit http://localhost:3000

## Structure

- `app/` — pages (Home, About, Products, Health Benefits, Where to Buy, Wholesale, Contact) and API routes
- `components/` — Navbar, Footer, ContactForm, ProductCard, SectionHeading
- `lib/products.ts` — product catalog (placeholder data — replace with real products/pricing)
- `lib/supabase.ts` — Supabase client + suggested `contact_submissions` table schema (in comments)
- `lib/stripe.ts` + `app/api/checkout/route.ts` — Stripe Checkout scaffold, not linked to any button yet

## What's placeholder right now

- All product images are gradient placeholders — swap in real photography in `components/ProductCard.tsx` and the hero/gifting sections in `app/page.tsx`
- About page copy needs your real founding story
- Where to Buy market listing is a stub — update with real markets/schedule
- Product names, sizes, and prices in `lib/products.ts` are placeholders

## Before going live

1. Create a Supabase project, run the `contact_submissions` table SQL (see comment in `lib/supabase.ts`), and add the keys to `.env.local`
2. Swap placeholder copy and imagery
3. Deploy to Vercel, connect the `kingmauri.com` domain (already on Cloudflare DNS)
4. Leave Stripe untouched until you're ready to sell direct online — Class A Cottage Food permits in-state sales only

## Design system

- Colors: near-black (`ink`), ivory, parchment, gold (light/DEFAULT/dark) — see `tailwind.config.ts`
- Fonts: Cormorant Garamond (serif, headings) + Lato (sans, body)
- Deliberately no countdown timers, popups, or high-pressure DTC patterns — keeping the premium/gifting feel intact
