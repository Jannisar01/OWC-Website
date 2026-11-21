# OWC Website

Oral Wellness v1: a small site with two jobs. Volunteers sign up for the in-school tooth-brushing programme, and visitors get short oral-health tips.

Vite + React on the [Astryx](https://www.npmjs.com/package/@astryxdesign/core) design system (pages start from Astryx templates; see AGENTS.md). The look lives in the `owc` theme in `themes/owc` and `src/themes/owc`; change it with `npx astryx experimental theme editor`, not by hand. No backend, no login. Pages are hash routes so it runs on any static host: `#/` home, `#/smiles` Green County Smiles, `#/schools` school registration, `#/volunteer` volunteer sign-up, `#/learn` tips. The first homepage is kept but unlinked at `#/classic`.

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
| `FORM_ENDPOINT` | Where both forms are POSTed as JSON, with a `form` field of `volunteer` or `school`. Create a form at formspree.io and paste its URL (`https://formspree.io/f/...`). Until this is set the forms show their error message instead of sending. |
| `CONTACT_EMAIL` | The public contact address shown in the footer and on the Volunteer page. Not a personal one. |
| `MASCOT_NAME` | Used in the thank-you message after sign-up. |
| `SCHOOLS`, `FRIDAYS` | School checkboxes and the February 2027 visit dates, taken from the Green County Smiles forms. |

## Before launch

- Education copy and program figures (Learn, Home and Smiles pages) are tagged "Draft". Remove each tag once it is signed off.
- Check the mascot and sugar bug art for originality.
- No real person's name, face or photo anywhere on the site.

## Preview deploy (Cloudflare)

A preview runs at https://owc.sanaullahjannisar.com, hidden from search engines by a noindex tag in index.html (remove it at launch). To update it after changes:

```
npm run build
npx wrangler deploy
```

`wrangler.jsonc` holds the site name and the custom domain. You need to be signed in to the Cloudflare account that owns the domain (`npx wrangler login`).

## Deploy on GitHub Pages

1. Repo Settings → Pages → Source: **GitHub Actions**. (Pages on a private repo needs a paid GitHub plan; otherwise make the repo public or use Netlify with build command `npm run build` and publish directory `dist`.)
2. Actions tab → **Deploy to GitHub Pages** → Run workflow.

The workflow is manual on purpose. To deploy on every push, add `push: { branches: [main] }` under `on:` in [.github/workflows/pages.yml](.github/workflows/pages.yml).

For a custom domain, add it under Settings → Pages once it is bought.
