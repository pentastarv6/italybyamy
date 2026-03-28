# ItalyByAmy

Premium single-page landing site for ItalyByAmy, a luxury travel concierge brand focused on Lake Como experiences, premium private transfers, and bespoke travel design.

## Stack

- Vite
- React
- TypeScript
- Static deployment via GitHub Pages

## Features

- Mobile-first premium landing page
- English and Thai language switcher
- Interactive service cards with smooth scroll activation
- SEO-oriented metadata and travel-agency structured data
- Optional Google Analytics via `VITE_GA_MEASUREMENT_ID`
- GitHub Pages workflow for static deployment

## Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Required Launch Updates

- Replace placeholder contact URLs in `src/App.tsx` with the final WhatsApp, LINE, Instagram, and Facebook accounts.
- Add a real GA4 measurement ID in a `.env` file:

```bash
VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

- If using GitHub Pages, push to `main` and enable GitHub Actions as the Pages source.

## Notes

- The visual panels use gradient-based placeholders instead of stock photography. Replace them with licensed brand imagery when available.