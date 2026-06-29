# Lamoon 1950 — Cafe & Bistro Website

A classic, warm, luxury website for **Lamoon 1950** (ລະມຸນ 1950), built with Next.js, Tailwind CSS, and full multilingual support.

> Classic taste, warm moments, and timeless cafe experience.

## ✨ Features

- **Classic luxury design** — dark brown `#493219`, cream background, soft-gold accents, serif display type
- **8 pages** — Home, About, Menu, Branches, Gallery, Promotions, Reservation, Contact
- **5 languages** — English (default), Lao, Thai, Vietnamese, Chinese
- **Fully data-driven** — branches, menu, promotions, and gallery live in `/src/data` (no hardcoded content)
- **SEO ready** — per-page metadata, `hreflang` alternates, Open Graph, JSON-LD, sitemap & robots
- **Responsive & fast** — mobile-first, optimized images via `next/image`
- **Reusable components** — Header, Footer, Hero, MenuCard, BranchCard, GalleryGrid, PromotionCard, ContactForm, ReservationForm, LanguageSwitcher

## 🚀 Getting Started

```bash
npm install
npm run dev      # http://localhost:3000  → redirects to /en
npm run build    # production build
npm start        # run the production build
```

## 🗂️ Project Structure

```
src/
  app/
    [locale]/            # localized pages (home, about, menu, …)
    api/                 # contact & reservation form endpoints (stubs)
    sitemap.ts robots.ts
  components/            # reusable UI components
  data/                  # ← EDIT CONTENT HERE
    site.ts              # brand name, logo, social links
    branches.ts          # branch list (add new branches here)
    menu.ts              # menu categories & items (localized)
    promotions.ts        # promotions (localized)
    gallery.ts           # gallery photos & categories
  i18n/
    routing.ts           # locales config
    messages/            # UI translations: en, lo, th, vi, zh
public/images/           # logo + cafe / food / drinks / branch photos
```

## 🛠️ How to Update Content

| Task | File |
| --- | --- |
| Add / edit a **branch** | `src/data/branches.ts` |
| Add / edit a **menu item** | `src/data/menu.ts` |
| Add / edit a **promotion** | `src/data/promotions.ts` |
| Add **gallery photos** | `src/data/gallery.ts` |
| Change **brand / social links** | `src/data/site.ts` |
| Edit **UI text / translations** | `src/i18n/messages/*.json` |

### Replacing images

Drop new files directly into `public/images/...` (this is the only image folder
the site serves) and update the matching path in the data files. Items marked
`// TODO: replace` use temporary placeholders (e.g. tea, matcha, dedicated
bakery shots).

### Connecting the forms

The contact and reservation forms post to `/api/contact` and `/api/reservation`.
They validate input, rate-limit per IP, and block bots with a honeypot. To
receive submissions, set **one** of these env vars (no code changes needed):

| Env var(s) | Delivers to |
| --- | --- |
| `TELEGRAM_BOT_TOKEN` + `TELEGRAM_CHAT_ID` | A Telegram chat (easiest) |
| `CONTACT_WEBHOOK_URL` | Any webhook (Slack / Make / Zapier / n8n …) |

If none are set, submissions are accepted (the user sees success) but only a
non-PII line is logged — so wire one up before launch.

### Environment variables

Set these in your host (on Replit: **Tools → Secrets**):

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Live domain, e.g. `https://lamoon1950.com`. Drives SEO canonical URLs, Open Graph, sitemap & robots. **Set before launch.** |
| `TELEGRAM_BOT_TOKEN` / `TELEGRAM_CHAT_ID` | Optional — deliver form submissions to Telegram. |
| `CONTACT_WEBHOOK_URL` | Optional — deliver form submissions to a webhook. |

## 🌐 Deployment

Works on **Replit** (a `.replit` config is included) or **Vercel**. After
deploying, set `NEXT_PUBLIC_SITE_URL` to your live domain so SEO canonical URLs,
Open Graph, and the sitemap are correct.

---

© Lamoon 1950 · Cafe & Bistro
