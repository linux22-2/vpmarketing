# Ultimate E-Commerce Seller Toolkit — Sales Website

Mobile-first Next.js (App Router, TypeScript, Tailwind CSS) landing page for the **Ultimate E-Commerce Seller Toolkit (₹299 — One-Time Payment)**.

## Configuration

Set the following environment variables in `.env.local` (or in your Vercel Project Settings → Environment Variables):

```bash
NEXT_PUBLIC_CHECKOUT_URL=https://your-payment-link-here
NEXT_PUBLIC_SUPPORT_EMAIL=support@yourdomain.com
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

Default configuration values live in `src/config/site.ts`, and all page copy/modules live in `src/data/toolkit.ts`.

## Replacing Preview Screenshots

Product visuals and preview screenshots live in:
- `public/images/hero-toolkit-showcase.png`
- `public/images/previews/*.png`

Replace any image in `public/images/` with your own files (keeping the same filenames) to update the hero showcase and gallery automatically.

## Local Development

```bash
npm install
npm run dev
```

## Deploy to Vercel

1. Import this GitHub repository in [Vercel](https://vercel.com/new).
2. Add `NEXT_PUBLIC_CHECKOUT_URL`, `NEXT_PUBLIC_SUPPORT_EMAIL`, and `NEXT_PUBLIC_SITE_URL` in Environment Variables.
3. Click **Deploy**.
