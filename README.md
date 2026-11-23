# Avryx (Next.js)

Next.js 16 (App Router) version of the Avryx site, with smooth inertia scrolling (Lenis), soft glass surfaces, an aurora background, eased scroll reveals, and the MacBook-style intro.

## Run it

Needs Node.js 20.9 or newer (`node -v`).

```bash
# 1. Copy your images in (keep the same file names)
cp -r ~/Desktop/Avryx/Images/* public/Images/

# 2. Install and start
npm install
npm run dev          # http://localhost:3000
```

Production check: `npm run build && npm start`.

## Structure

```
src/
  app/
    layout.js      fonts, metadata, smooth scroll
    page.js        page = sections in order
    globals.css    your original styles (design tokens, layout)
    soft.css       smooth/soft layer on top (aurora, glass, reveals)
  components/      Intro, Header, Hero, Strip, Services, Work, About, Contact, Footer,
                   Reveal (scroll reveal), SmoothScroll (Lenis), Counter
  lib/
    content.js     all text: services, work, steps, stats, reviews
    config.js      Formspree endpoint + contact email
public/Images/     logo.png, Logo.JPG, Web.jpg, App.jpg, AI.png, Meta.png, Editing.jpg,
                   Marketing.png, Outbound.png, Leads.png, photography.png
```

## Common edits

- Change text or add a service/work card: `src/lib/content.js`
- Change colours, spacing, fonts: tokens at the top of `src/app/globals.css`
- Softness/animation tweaks: `src/app/soft.css`
- Contact form: `src/components/Contact.jsx`; endpoint in `src/lib/config.js`
  (or set `NEXT_PUBLIC_FORMSPREE_ENDPOINT` in `.env.local`)

## Deploy

Push to GitHub, import the repo on vercel.com (framework: Next.js, no settings needed).
After deploying, add the live domain to the allowed domains of your Formspree form.
