# Shravya Shree P T — Developer Portfolio

A premium, dark-themed, glassmorphic portfolio website built with **pure HTML, CSS, and vanilla JavaScript** — no frameworks, no build step.

## How to run

You don't need to install anything.

**Option 1 — just open it**
Double-click `index.html` and it will open in your default browser.

**Option 2 — local server (recommended)**
Some browsers restrict certain features (like `fetch`/module loading) when opening files directly. To be safe, serve it locally:

```bash
# Python 3
cd portfolio
python3 -m http.server 8000
# then open http://localhost:8000

# or with Node
npx serve .
```

**Option 3 — deploy**
Drag the `portfolio` folder into [Netlify Drop](https://app.netlify.com/drop), or push it to a GitHub repo and enable **GitHub Pages** (Settings → Pages → deploy from `main` branch, root folder). No build command is needed since it's static HTML/CSS/JS.

## Project structure

```
portfolio/
│── index.html          → single-page site (Home, About, Skills, Experience,
│                          Projects, Education, Certifications, Achievements,
│                          Resume, Contact, Footer — all as in-page sections)
│
├── css/
│     style.css          → design tokens, layout, components, animations
│     responsive.css     → tablet & mobile breakpoints
│
├── js/
│     script.js          → modular vanilla JS (one init function per feature)
│
├── images/
│     profile.jpg        → your uploaded photo
│     project1.png        → placeholder cover for "Employee Management System"
│     project2.png        → placeholder cover for "E-Commerce Platform"
│
├── assets/
│     resume.pdf         → your uploaded resume (used by all "Download Resume" buttons)
│
└── README.md
```

> The brief listed `about.html`, `projects.html`, `contact.html` as optional.
> This build ships as a single scrolling `index.html` (the standard pattern for
> Awwwards/Dribbble-style developer portfolios) with anchor-linked sections and
> a scroll-spy nav, so the whole story reads in one continuous scroll instead
> of reloading between pages. All the content those pages would have held
> lives in the corresponding `#section` of `index.html`.

## What's included

- Dark theme with glassmorphism cards, gradient accents (`#0f172a`, `#111827`, `#38bdf8`, `#6366f1`)
- Signature hero element: a live-typed terminal that "runs" your actual DevOps pipeline (`git push → docker build → kubectl apply → rollout status`)
- Custom cursor with hover glow, mouse-reactive particle background
- Typing animation, animated counters, animated skill bars
- Scroll progress bar, scroll-spy navigation, sticky navbar, back-to-top button
- Project filter (All / DevOps / Full Stack)
- Client-side contact form validation (name, email format, subject, message length)
- Loading screen, scroll-reveal animations, hover micro-interactions throughout
- Fully responsive: desktop, laptop, tablet, mobile — no horizontal scroll
- Respects `prefers-reduced-motion`, visible keyboard focus states, semantic HTML, lazy-loaded images

## Customizing content

Everything is populated from your resume. To update anything later:

1. **Text content** — edit directly in `index.html`; each section is clearly commented (`<!-- ================= SECTION ================= -->`).
2. **Colors / fonts / spacing** — edit the `:root` variables at the top of `css/style.css`.
3. **Skill percentages** — these weren't in your resume, so they're reasonable placeholder estimates. Adjust the `data-width` attribute on each `.skill-bar-fill` element (and the matching `.skill-pct` text) in `index.html`.
4. **Certifications & Achievements** — three placeholder cards are included in each section; replace the placeholder text and remove the `<span class="placeholder-tag">` once filled in.
5. **Project images** — swap `images/project1.png` / `project2.png` with real screenshots (any aspect ratio close to 16:10 works best).
6. **Resume file** — replace `assets/resume.pdf` with an updated version; every "Download Resume" button already points to it.
7. **Live Demo / GitHub links** — currently placeholder `#` links on the two project cards; swap in your real URLs.
8. **Social links** — LinkedIn is wired to your profile; GitHub is a placeholder (`https://github.com/`) since none was provided — update it once you have a public profile link.
9. **Contact form** — validates on the client only (no backend/email sending). To make it functional, wire the `<form id="contactForm">` submit handler in `js/script.js` to a service like Formspree, EmailJS, or your own API endpoint.
10. **Google Map** — currently a styled placeholder (no API key required). Swap the `.map-placeholder` div for a real `<iframe>` embed if you want an interactive map.

## Browser support

Modern evergreen browsers (Chrome, Edge, Firefox, Safari). Uses `backdrop-filter` for the glass effect, `IntersectionObserver` for scroll animations, and the Canvas API for the particle background — all widely supported.
