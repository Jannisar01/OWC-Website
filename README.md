# OWC Website

Oral Wellness v1: a small site with two jobs. Volunteers sign up for the in-school tooth-brushing programme, and visitors get short oral-health tips.

Vite + React + Tailwind. No backend, no login. Pages are hash routes (`#/learn`, `#/volunteer`) so it runs on any static host.

## Run it

Needs [Node.js](https://nodejs.org) 20.19+ or 22.12+ (check with `node -v`).

```
git clone https://github.com/Jannisar01/OWC-Website.git
cd OWC-Website
npm install
npm run dev
```

Then open http://localhost:5180.

## Things to fill in

All in [src/config.ts](src/config.ts):

| Constant | What it is |
|---|---|
| `FORM_ENDPOINT` | Where volunteer sign-ups are POSTed. Create a form at formspree.io and paste its URL (`https://formspree.io/f/...`). Until this is set the form shows its error message instead of sending. |
| `CONTACT_EMAIL` | The public contact address shown in the footer and on the Volunteer page. Not a personal one. |
| `MASCOT_NAME` | Used in the thank-you message after sign-up. |
| `SCHOOLS` | Options in the "Preferred location or school" dropdown. "No preference" is always added. |

## Before launch

- Education copy in [src/components/Learn.tsx](src/components/Learn.tsx) is tagged "Draft · pending clinician review". Remove the tag once each card is signed off.
- Check the mascot and sugar bug art for originality.
- No real person's name, face or photo anywhere on the site.

## Deploy on GitHub Pages

1. Repo Settings → Pages → Source: **GitHub Actions**. (Pages on a private repo needs a paid GitHub plan; otherwise make the repo public or use Netlify with build command `npm run build` and publish directory `dist`.)
2. Actions tab → **Deploy to GitHub Pages** → Run workflow.

The workflow is manual on purpose. To deploy on every push, add `push: { branches: [main] }` under `on:` in [.github/workflows/pages.yml](.github/workflows/pages.yml).

For a custom domain, add it under Settings → Pages once it is bought.
