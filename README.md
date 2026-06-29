# Climb Unique Global Limited — Next.js Website

A production-ready Next.js 14 website for Climb Unique Global Limited, a Lagos-based logistics and freight forwarding company.

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS** (utility support + custom CSS vars)
- **next-themes** (dark/light mode)
- **lucide-react** (icons)
- **Google Fonts** — Syne + DM Sans

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout (fonts, theme, Navbar, Footer)
│   ├── globals.css         # CSS variables, base styles, animations
│   ├── page.tsx            # Home page
│   ├── services/
│   │   └── page.tsx        # Services page
│   ├── about/
│   │   └── page.tsx        # About page
│   └── contact/
│       └── page.tsx        # Contact page
├── components/
│   ├── ThemeProvider.tsx   # next-themes wrapper
│   ├── Navbar.tsx          # Sticky nav with dark mode toggle + mobile menu
│   └── Footer.tsx          # Site footer
└── lib/
    ├── data.ts             # Company data, services, team, clients
    └── useFadeUp.ts        # Scroll animation hook
```

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Open in browser
http://localhost:3000
```

## Pages

| Route | Page |
|-------|------|
| `/` | Home — hero, services preview, team, clients marquee, CTA |
| `/services` | Full services list with process steps |
| `/about` | Company story, mission/vision, team, core values, clients |
| `/contact` | Contact form with success state + office map link |

## Customization

All company content lives in `src/lib/data.ts`:
- Edit `COMPANY` for contact info
- Edit `SERVICES` for service descriptions
- Edit `TEAM` for team members
- Edit `CLIENTS` for partner names
- Edit `VALUES` for core values

## Design System

CSS variables in `globals.css` control the full design:
- Light & dark mode via `.dark` class on `<html>`
- `--accent` = primary blue
- `--cyan` = secondary cyan
- `--gold` = tertiary gold
- Theme persists via `localStorage` (handled by `next-themes`)

## Build & Deploy

```bash
npm run build
npm start

# Or deploy to Vercel
npx vercel
```
