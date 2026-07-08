# Kirsten Martin — Portfolio

A clean, 3D-minimalist portfolio site in nude tones, built for the Full Stack Web Development internship's portfolio task. Static HTML/CSS/JS with a Three.js-rendered orb as the signature visual.

**Live site:** https://stencilitis.github.io/FUTURE_FS_01/ _(live once GitHub Pages finishes deploying — see below)_

## What's inside

- `index.html` — page structure and content (hero, about, skills, projects, Future Interns work, contact)
- `style.css` — nude-toned design system (colors, type, layout, card tilt)
- `script.js` — the Three.js hero orb, card tilt-on-hover, scroll reveals, nav state

## Design

- **Palette:** warm nude linen background, deep espresso text, dusty mauve + muted gold accents
- **Type:** Fraunces (display/serif) for personality, Inter (body) for readability, JetBrains Mono for labels and tags — a nod to writing code
- **Signature element:** a soft, rotating 3D orb built with Three.js (an icosphere with a hand-tuned nude gradient and warm/cool lighting), plus subtle 3D tilt on project cards on hover

## Running locally

No build step — it's plain HTML/CSS/JS. From the project folder:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

(Opening `index.html` directly also works, but a local server avoids any browser CORS quirks with the Google Fonts / Three.js CDN requests.)

## Deployment

**Option A — GitHub Pages (fastest, free)**

GitHub Pages hosts static files directly, so once it's set up the site stays live 24/7 at no cost — there's no server to keep running, and it only redeploys when you push new changes.

1. **Create the repo.** On github.com, click **New repository**, name it `FUTURE_FS_01`, and keep it **public** (Pages on a private repo needs GitHub Pro). Click **Create repository**.
2. **Push your files** from this folder on your computer:
   ```bash
   cd path/to/portfolio
   git init
   git add .
   git commit -m "Initial portfolio site"
   git branch -M main
   git remote add origin https://github.com/stencilitis/FUTURE_FS_01.git
   git push -u origin main
   ```
3. **Turn on Pages.** In the repo, go to **Settings → Pages**. Under **Source**, choose the `main` branch and `/ (root)` folder, then **Save**.
4. **Wait about a minute**, then refresh the Pages settings page — you'll see a banner with your live URL: `https://stencilitis.github.io/FUTURE_FS_01/`.
5. **Updating later:** any future `git push` to `main` redeploys the site automatically within a minute or two — no extra steps needed.

**Option B — Netlify / Vercel**
1. Create a free account and connect your GitHub repo.
2. Since this is a static site, no build command is needed — set the publish directory to the project root.
3. Deploy. Both platforms give you a free subdomain, with the option to add a custom domain later.

## Content sources

All resume content (education, projects, skills, leadership) is pulled directly my personal CV. The Future Interns section highlights the Client Lead Management System (MERN stack) and this portfolio itself.

## Possible next steps

Here are some improvements I may do in the future
- Wire the contact section to a real form (e.g. via a Formspree endpoint or a small Node/Express backend) instead of `mailto:`
- Add a blog section for write-ups on each project
- Add a dark/light mode toggle
