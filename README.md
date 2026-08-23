# Sushant Garde — Portfolio

Personal portfolio site for **Sushant Dattatray Garde** — Python Developer & AI/ML Engineer.
Built as a single-page React app with case studies for each project, a live-viewable/downloadable resume, and screenshot galleries pulled straight from the project archive.

**Live site:** [add your deployed URL here once live]

---

## ✨ Features

- **Hash-based SPA routing** — Home, Projects, About & Experience, Contact, and Resume, all client-side (no page reloads, deep-linkable URLs like `#/projects/cinescope`)
- **Project case studies** — architecture pipeline, tech stack, challenges, optimizations, results, and future scope for each project
- **Screenshot galleries** — click any project card or case study to open a full-screen, keyboard-navigable lightbox of real product screenshots
- **Resume viewer** — toggle between the original uploaded PDF and a styled interactive/printable version, with one-click download
- **Contact form** — sends real emails via EmailJS, no backend required
- **Certificates showcase** — image-backed certification cards
- Fully responsive, dark-themed, motion-animated UI

---

## 🛠️ Tech Stack

| Category | Tech |
|---|---|
| Framework | React 19 + TypeScript |
| Build tool | Vite 6 |
| Styling | Tailwind CSS 4 |
| Animation | Motion (Framer Motion) |
| Icons | Lucide React |
| Email | EmailJS |

---

## 📁 Project Structure

```
├── public/
│   ├── icon.png                  # Site favicon / navbar logo
│   ├── sushant-resume.pdf        # The real, downloadable resume
│   ├── certificates/             # Certificate images
│   └── <Project Name>/           # One folder per project, holding its screenshots
├── src/
│   ├── components/
│   │   ├── layout/                # Navbar, Footer
│   │   ├── sections/               # Hero, Projects, Resume, About, Contact, etc.
│   │   └── ui/                     # Shared UI (e.g. ImageLightbox)
│   ├── data/                       # projects.ts, skills.ts, experience.ts
│   ├── types/                      # Shared TypeScript interfaces
│   ├── App.tsx                     # Routing + top-level state
│   └── main.tsx                    # Entry point
├── index.html
└── vite.config.ts
```

---

## 🚀 Getting Started

**Prerequisites:** Node.js 18+

```bash
# Install dependencies
npm install

# Start the dev server (http://localhost:3000)
npm run dev

# Type-check the project
npm run lint

# Production build (outputs to /dist)
npm run build

# Preview the production build locally
npm run preview
```

---

## 🔑 Environment Variables

The contact form uses [EmailJS](https://www.emailjs.com/) to send messages without a backend. Copy `.env.example` to `.env` and fill in your own EmailJS credentials:

```bash
cp .env.example .env
```

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

`.env` is git-ignored — never commit real keys. When deploying, set these same three variables in your hosting provider's dashboard (Vercel/Netlify → Project Settings → Environment Variables).

---

## 🖼️ Adding a New Project

1. Add a new entry to the `projects` array in `src/data/projects.ts` (title, tagline, description, tech, features, etc.)
2. Drop the project's screenshots into a new folder under `public/<Project Name>/`
3. Reference those images in the project's `images: []` array using paths like `/Project Name/screenshot.png`

The project card thumbnail, home page feature card, and case study gallery all update automatically — no other code changes needed.

---

## 📦 Deployment

This is a static site (client-side routed via URL hash), so it deploys to any static host with zero configuration:

- **Vercel** (recommended) — import the GitHub repo, framework preset auto-detects as Vite, add the EmailJS env vars, deploy
- **Netlify** — same flow; build command `npm run build`, publish directory `dist`
- **GitHub Pages** — works too, but requires setting a `base` path in `vite.config.ts` if hosted at `username.github.io/repo-name/`

Every push to the main branch triggers an automatic redeploy on Vercel/Netlify.

---

## 📄 License

This project is personal portfolio code. Feel free to reference the structure, but please don't republish the content (resume, certificates, project write-ups) as your own.

---

## 📬 Contact

- **Email:** gardesushant1@gmail.com
- **GitHub:** [github.com/sushantgarde](https://github.com/sushantgarde)
- **LinkedIn:** [linkedin.com/in/sushantgarde](https://linkedin.com/in/sushantgarde)
