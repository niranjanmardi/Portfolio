# Niranjan V — Portfolio

A from-scratch personal portfolio built with React 19, Vite, Tailwind CSS, and Framer Motion.

## Run it

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

Build for production:

```bash
npm run build
npm run preview
```

Deploys cleanly to Vercel, Netlify, or GitHub Pages as a static site (`npm run build` outputs to `dist/`).

## What to personalize before you ship it

All content lives in one file, so you rarely need to touch components:

- **`src/data/content.js`** — name, roles, bio, skills, projects, journey timeline, certificates, education, nav links. Edit this first.
- **`public/resume-placeholder.pdf`** — replace with your real resume, keeping the filename or updating `profile.resumeUrl` in `content.js`.
- **Profile photo** — drop an image into `/public` (e.g. `profile.jpg`) and swap the placeholder block in `src/components/About/About.jsx` for an `<img src="/profile.jpg" ... />`.
- **Contact form** — `src/components/Contact/Contact.jsx` currently falls back to `mailto:`. To send messages without opening the visitor's mail client, wire in [EmailJS](https://www.emailjs.com/) (or any form backend) at the marked comment inside `handleSubmit`.
- **Certificates** — `certificateCategories` in `content.js` is intentionally just categories with an "Awaiting upload" state. Add a `count`, a list of files, or link out to individual certificate images/PDFs as you earn them.

## Structure

```
src/
  data/content.js       # single source of truth for all copy
  hooks/                 # theme, typewriter, scroll progress, active section
  components/
    Layout/               # nav, side dot-nav, cursor, loader, scroll progress, theme toggle
    Hero/                 # hero + the "Domain Map" signature diagram
    About/  Skills/  TechStack/  Projects/
    Journey/  Milestones/  Certificates/  Education/  Github/  Contact/  Footer/
```

## Design notes

- **Signature element**: the "Domain Map" in the hero — three overlapping circles (Security / AI / Frontend) with your initials at the intersection — is a literal diagram of the positioning claim, not decoration. It has a subtle mouse-parallax tilt.
- **Type system**: Space Grotesk (display), Inter (body), JetBrains Mono (labels, eyebrows, code-adjacent UI — a nod to the terminal without going cyberpunk).
- **Color**: near-black / near-white bases with a single desaturated blue accent (`#5B7CFA` dark mode, `#3D5AE0` light mode), defined as CSS variables in `src/index.css` under `:root` and `html.light`.
- **Motion**: page-load sequence in the hero, scroll-reveal via `IntersectionObserver`/Framer Motion `whileInView`, tilt on project cards, Lenis for smooth-scroll. Everything respects `prefers-reduced-motion`.
- **Accessibility**: visible focus rings, semantic landmarks, `aria-label`s on icon-only buttons, alt text on the GitHub chart image, reduced-motion fallbacks throughout.

## Notes on a couple of "extra features" from the brief

- **GitHub contribution graph** is pulled live from a public chart service (`ghchart.rshah.org`) using your GitHub username — no API key needed, but it depends on that third-party service staying up. Swap it for the GitHub GraphQL API + a token if you want it self-hosted.
- **Command palette** was left out to keep the codebase lean; the side dot-nav plus the header nav cover in-page navigation. Happy to add a `⌘K` palette as a follow-up if you want it.
- **Blog section** was left out as a placeholder route since there's no content yet — adding one later is a matter of a new route + a markdown loader, and the nav/data structure here will support it without rework.
