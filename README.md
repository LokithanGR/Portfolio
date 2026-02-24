# Lokithan Portfolio (React + Tailwind)

## ✅ How to run (after extracting the ZIP)

1) Open the folder in VS Code  
2) Install dependencies:
```bash
npm install
```

3) Start dev server:
```bash
npm run dev
```

Open the URL shown in terminal (usually `http://localhost:5173`).

## ✅ Customize (most important)

- Projects: `src/sections/Projects.jsx`
- About/Education: `src/sections/About.jsx`
- Experience: `src/sections/Experience.jsx`
- Social links: `src/components/Navbar.jsx` and `src/sections/Contact.jsx`
- Resume file: replace `public/resume.pdf`

## ✅ Build for production

```bash
npm run build
npm run preview
```

## Deploy (Vercel)

- Push to GitHub
- Import repo in Vercel
- Framework preset: **Vite**
- Build command: `npm run build`
- Output directory: `dist`
