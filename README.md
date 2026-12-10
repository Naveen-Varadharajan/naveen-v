# Portfolio V-1

React + Vite + Tailwind CSS. No backend. All content lives in `src/data/`.

## Run it
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```

## Make it yours (in this order)
1. `src/data/profile.js`: name, bio, email, resume path, headline. Replace every `YOUR_...` value.
2. `src/data/social.js`: GitHub and LinkedIn URLs.
3. `src/data/projects.js`, `designs.js`, `skills.js`, `education.js`: swap in your real content.
4. `public/resume.pdf`: replace with your resume (same filename).
5. `public/images/`: add `profile.jpg`, `project-1.png`..., `design-1.jpg`... (any missing image shows a designed fallback).
6. `index.html`: update the `<title>` and description.

Links still set to `YOUR_...` render as disabled until you fill them in.

## Colours and fonts
Edit the `@theme` block at the top of `src/index.css` (lime accent is `--color-lime`).

## Deploy
Push to GitHub, then import the repo on Vercel or Netlify. Build command `npm run build`, output folder `dist`.

## Planned for V-2
FastAPI + database for the contact form and editable content.
