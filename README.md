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

Drop new files into `public/images/...` and update the matching path in the data
files. Items marked `// TODO: replace` use temporary placeholders (e.g. Holiday
Inn branch photo, tea, matcha, dedicated bakery shots).

### Connecting the forms

The contact and reservation forms post to `/api/contact` and `/api/reservation`,
which currently log submissions. Wire them to email, Google Sheets, or Telegram
in `src/app/api/*/route.ts` (see the `TODO` notes).

## 🌐 Deployment

Optimized for **Vercel**. After deploying, set the production domain in
`src/data/site.ts` (`url`) so SEO canonical URLs, Open Graph, and the sitemap are
correct.

---

© Lamoon 1950 · Cafe & Bistro
