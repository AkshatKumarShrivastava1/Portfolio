# Akshat Kumar Shrivastava — Portfolio

Personal portfolio built with React + Vite and plain CSS.

## Run locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build locally
```

## Edit content

- All text (summary, skills, experience, projects, contact): `src/data.js`
- Photo: `public/profile.webp`
- Résumé download: `public/Akshat_Resume.pdf`
- Colours / themes: top of `src/styles.css`

## Deploy (Vercel)

1. Push this folder to a GitHub repository.
2. On vercel.com → **Add New → Project** → import the repository.
3. Vercel detects Vite automatically (build: `npm run build`, output: `dist`). Click **Deploy**.

Every push to the main branch redeploys automatically.

## Not part of the website

- `resume-source/resume.html`: source of the résumé PDF. Print it to PDF to regenerate.
- `photo-source/profile-original.jpg`: original photo before background removal.
