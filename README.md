CELESTIAL ALLURE 

A celestial-inspired luxury fragrance e-commerce storefront with an atmospheric UI, fluid scroll animations, curated Parfum collections, and a seamless end-to-end shopping experience.

**🔗 Live Demo:** [https://celestial-allure-gamma.vercel.app/

## Overview

**Celestial Allure** is a single-page editorial storefront for a small-batch artisanal perfumery that composes fragrances in Grasse and rests each formula for ninety days. It showcases five signature Eau de Parfum compositions with looping 360° bottle videos, studio photography, an olfactory family filter, a product detail modal, and a persistent shopping bag. Prices are in Indian Rupees (₹ INR).

The design is dark and editorial: Midnight Black and Deep Charcoal surfaces, Antique Gold accents, and serif display typography. There are no external UI or animation libraries.

## Features

- **Silent video system:** autoplaying, muted, looping bottle and atmosphere videos with no visible controls
- **Five fragrances** with INR pricing and 50 ml / 100 ml volume options
- **Scent family discovery:** filter by Floral, Woody, Oriental, or Fresh
- **Product modal:** olfactory pyramid (Top, Heart, Base), volume selector, and quantity stepper
- **Shopping bag:** slide-over drawer persisted in `localStorage`, with a 3-step demo checkout
- **Accessibility:** skip link, Escape-to-close, ARIA live regions, and `prefers-reduced-motion` support
- **Responsive layout** for desktop, tablet, and mobile

## Animations Made with Google Flow

All of the bottle and atmosphere videos were created with **[Google Flow](https://labs.google/flow)**, Google's AI filmmaking tool. This covers the 360° bottle animations and the hero and brand-story backgrounds.

| Video | Used In |
|---|---|
| `celestial-allure-main.mp4` | Hero background |
| `background-animation.mp4` | Brand Story banner |
| `golden-muse.mp4`, `velvet-bloom.mp4`, `rouge-reign.mp4`, `after-hours.mp4`, `royal-reserve.mp4` | Collection cards and product modal |

The clips are played through a reusable `SilentVideo` component (muted, autoplay, loop, no controls). Page motion such as scroll reveals, hover glows, and the ticker is written in plain CSS and `IntersectionObserver`.

## The Collection

| Fragrance | Character | Notes | Price (100 ml) |
|---|---|---|---|
| Golden Muse | Feminine · Elegant · Luxurious | Jasmine, Amber, Musk | ₹599 |
| Velvet Bloom | Romantic · Soft · Floral | Iris, Violet, Vanilla | ₹699 |
| Rouge Reign | Bold · Bossy · Feminine | Saffron, Rose, Amber | ₹799 |
| After Hours | Masculine · Dark · Powerful | Woody Notes, Musk, Spice | ₹849 |
| Royal Reserve | Rich · Classy · Old-Money | Bergamot, Vetiver, Oud | ₹949 |

The 50 ml option applies a 0.85 price multiplier.

## Tech Stack

| | |
|---|---|
| **UI** | React 18, TypeScript 5.5 (strict) |
| **Build** | Vite 5.4 with `@vitejs/plugin-react` |
| **Styling** | Plain modular CSS (tokens, global, animations) |
| **Fonts** | Cormorant Garamond + Montserrat (Google Fonts) |
| **State** | React Context + `localStorage` (`ca-cart-v2`) |
| **Hosting** | Vercel |
| **Video Animations** | Google Flow |

## Page Sections

Navbar · Hero · Ticker · Philosophy · Collection · Featured Fragrances · Discovery · Brand Story · Footer, plus a vertical section rail on wide screens.

## Project Structure

```text
celestial-allure/
├── index.html
├── package.json
├── vite.config.ts
├── vercel.json
└── src/
    ├── main.tsx            # Root render with CartProvider
    ├── App.tsx             # Page layout and modal/drawer/filter state
    ├── components/         # Navbar, Hero, Collection, ProductModal, CartDrawer, ...
    ├── context/            # CartContext (bag state + localStorage)
    ├── data/               # fragrances.ts (products, pricing helpers)
    ├── hooks/              # useScrollReveal, useActiveSection
    ├── styles/             # tokens.css, global.css, animations.css
    ├── types/
    └── assets/             # videos, featured, families, botanicals
```

## Getting Started

**Prerequisites:** Node.js (tested on v22) and npm.

```bash
git clone <your-repository-url>
cd celestial-allure
npm install
npm run dev
```

| Command | Purpose |
|---|---|
| `npm run dev` | Start the dev server with HMR |
| `npm run build` | Type-check and build to `dist/` |
| `npm run preview` | Serve the production build locally |

> The built site must be served over HTTP (use `npm run preview`), not opened via `file://`.

## Deployment

Configured for Vercel. Build command: `npm run build`. Output directory: `dist`. All routes rewrite to `/index.html`.

```bash
vercel login
vercel --prod
```

Alternatively, push the repo to GitHub and import it at [vercel.com/new](https://vercel.com/new).

## Known Limitations

- Checkout is a demo: no real payment or order storage
- Newsletter form validates the email client-side only, with no backend
- Footer legal and social links currently point to `#contact`
- No automated tests yet
- Seven MP4 files (~8.4 MB) with no poster images

## Roadmap

- [ ] Real checkout and payments (Razorpay or Stripe)
- [ ] Newsletter integration (Resend, Mailchimp, or ConvertKit)
- [ ] Privacy Policy, Terms pages, and live social links
- [ ] Video poster frames and compressed WebM/MP4 variants
- [ ] Vitest and Playwright test coverage

## Author

Crafted with elegance by **SHREEMAI MUNGI**
