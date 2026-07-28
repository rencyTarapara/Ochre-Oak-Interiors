# Ochre & Oak Interiors

An introductory, four-page website for a fictional interior design studio, built with **React (Vite)** and **Bootstrap 5**. Includes a home page, services page, portfolio page with a draggable before/after gallery, and a contact page with a working (client-side) enquiry form.

## Tech stack

- **React 19** with functional components (`rafce` style — arrow function, default export)
- **React Router v6** for client-side page navigation
- **Bootstrap 5** (loaded via CDN `<link>` in `index.html`) for the grid, buttons and form utilities
- **Bootstrap Icons** (CDN) for iconography
- **Google Fonts** — Fraunces (display) + Inter (body) — for a warm, editorial, material-led look
- **Vite** as the build tool / dev server
- Custom CSS design tokens in `src/index.css` layered on top of Bootstrap for a distinctive, non-templated visual identity

## Pages

| Route         | File                        | Description                                                             |
|---------------|-----------------------------|---------------------------------------------------------------------------|
| `/`           | `src/pages/Home.jsx`        | Hero, studio intro, process, services preview, before/after preview, testimonials, CTA |
| `/services`   | `src/pages/Services.jsx`    | Full list of service cards, engagement process, pricing note             |
| `/portfolio`  | `src/pages/Portfolio.jsx`   | Filterable, draggable before/after project gallery                       |
| `/contact`    | `src/pages/Contact.jsx`     | Enquiry form, studio details, map placeholder                            |

## Project structure

```
ochre-oak-interiors/
├── index.html                  # HTML shell — Bootstrap CDN + Google Fonts
├── src/
│   ├── main.jsx                 # App entry point, wraps App in BrowserRouter
│   ├── App.jsx                  # Route definitions
│   ├── index.css                # Design tokens + custom component styles
│   ├── data/
│   │   └── content.js           # All editable copy: services, portfolio, testimonials
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── ServiceCard.jsx
│   │   ├── TestimonialCard.jsx
│   │   └── BeforeAfterSlider.jsx # Draggable before/after comparison widget
│   └── pages/
│       ├── Home.jsx
│       ├── Services.jsx
│       ├── Portfolio.jsx
│       └── Contact.jsx
└── package.json
```

## Editing content

All copy, service descriptions, portfolio photos and testimonials live in **`src/data/content.js`** — edit that one file to rebrand the site or swap in real project photography (replace the Unsplash URLs with your own image paths/links).

The contact form in `src/pages/Contact.jsx` currently logs submissions to the console and shows a success message — it's a static-site placeholder. To receive real submissions, wire the `handleSubmit` function to a service such as [Formspree](https://formspree.io/), [Netlify Forms](https://docs.netlify.com/forms/setup/), or your own backend endpoint.

---

## 1. Run it locally

### Prerequisites
- [Node.js](https://nodejs.org/) v18 or later
- npm (comes bundled with Node.js)

### Commands

```bash
# 1. Move into the project folder
cd ochre-oak-interiors

# 2. Install dependencies
npm install

# 3. Start the local development server
npm run dev
```

Vite will print a local URL (typically `http://localhost:5173`) — open it in your browser. The dev server supports hot reload, so edits to any file are reflected instantly.

### Build for production

```bash
npm run build
```

This outputs an optimized, static production build to the `dist/` folder.

### Preview the production build locally

```bash
npm run preview
```

---

## 2. Upload the project to GitHub

### Option A — Create the repo on GitHub first (recommended)

1. Go to [github.com/new](https://github.com/new) and create a new **empty** repository (do not initialize with a README, .gitignore, or license — this project already has them).
2. In your terminal, from the project root:

```bash
# Initialize git (skip if the folder is already a git repo)
git init

# Stage all files
git add .

# Create the first commit
git commit -m "Initial commit: Ochre & Oak Interiors site"

# Rename the default branch to main
git branch -M main

# Link your local project to the GitHub repo you just created
git remote add origin https://github.com/<your-username>/<your-repo-name>.git

# Push your code to GitHub
git push -u origin main
```

### Option B — Using the GitHub CLI

```bash
git init
git add .
git commit -m "Initial commit: Ochre & Oak Interiors site"
gh repo create <your-repo-name> --public --source=. --remote=origin --push
```

### Updating the repo after future changes

```bash
git add .
git commit -m "Describe what changed"
git push
```

---

## 3. Deploy the site (optional)

Since this builds to a static `dist/` folder, it can be deployed anywhere that serves static files:

- **GitHub Pages** — build with `npm run build`, then push the `dist/` folder to a `gh-pages` branch (or use the [`gh-pages`](https://www.npmjs.com/package/gh-pages) npm package / a GitHub Actions workflow).
- **Netlify / Vercel** — connect your GitHub repo; set the build command to `npm run build` and the publish/output directory to `dist`.

---

## License

Free to use and modify for personal or commercial projects.
