# Avryx (Next.js)

The Avryx website, on Next.js 16 (App Router).

## Run it

Needs Node.js 20.9 or newer (`node -v`).

```bash
npm install
npm run dev                    # http://localhost:3000
npm run build && npm start     # production check
```

## Pages

| Address | File |
|---|---|
| `/` | `src/app/page.js` (sections are in `src/components/`) |
| `/automations` | `src/app/automations/page.js` |
| `/testing` | `src/app/testing/page.js` |
| `/book` | `src/app/book/page.js`, form in `src/components/Booking.jsx` |

## Common edits

- Services, work cards, steps, stats: `src/lib/content.js`
- Meeting days, hours and holidays: `src/lib/booking.js`
- Site address, form endpoint, contact email: `src/lib/config.js` (or `.env.local`, see `.env.example`)
- Button look: `src/app/buttons.css`. Dark mode: `src/app/theme.css`. Colours and sizes: top of `src/app/globals.css`
- Glass logo behind About: re-render with `scripts/render-logo-glass.py`
- Link preview picture: `src/app/opengraph-image.png`

Pictures are cached for a day. When you replace one, give it a new file name so visitors see it straight away.

## Deploy

1. Push to GitHub and import the repo on vercel.com (framework: Next.js, no settings needed).
2. Add your domain. If it is not `https://avryx.in`, set `NEXT_PUBLIC_SITE_URL` to it and redeploy.
3. In Formspree, add the domain to the form's allowed domains, then send one test from Contact and one from `/book`.
