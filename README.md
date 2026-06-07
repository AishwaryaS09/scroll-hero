# ScrollHero – Interactive Developer Journey

> **A premium, interactive developer portfolio built with Next.js, GSAP, and Framer Motion.**

A scroll-driven storytelling experience that showcases Aishwarya Sangam's journey as a Computer Science undergraduate — from learning to program to becoming a career-ready full stack developer.

## Features

- **Scroll-Driven Storytelling** — The airplane animation represents the developer's journey through 8 milestones
- **8 Immersive Sections** — Hero, Developer Journey, Skills Ecosystem, Featured Projects, Achievements, Leadership, Contact
- **GSAP ScrollTrigger** — Pinned scroll sections, scrub animations, and timeline-based reveals
- **Framer Motion** — Smooth entrance animations, staggered children, and viewport-driven triggers
- **Dark/Light Mode** — Theme toggle persisted via localStorage using React Context API
- **Animated Counters** — Achievement stats animate into view with eased counting
- **Interactive Skill Cards** — Hover effects with animated progress bars
- **Scroll Progress Indicator** — Fixed bar showing reading progress
- **Responsive Design** — Desktop, tablet, and mobile with graceful animation degradation
- **Accessibility** — Semantic HTML, ARIA labels, keyboard navigation, focus states
- **Performance Optimized** — Dynamic imports, lazy loading, code splitting, cleanup on unmount

## Tech Stack

| Category        | Technologies                                                    |
| --------------- | --------------------------------------------------------------- |
| Framework       | Next.js 16, React 19                                            |
| Animations      | GSAP 3 (ScrollTrigger), Framer Motion 12                        |
| Styling         | Tailwind CSS 4                                                  |
| State           | React Context API                                                |
| Fonts           | Geist (Vercel)                                                  |
| Deployment      | Static export (Vercel, Netlify, GitHub Pages)                   |

## Architecture

```
src/
├── app/
│   ├── globals.css          # Global styles, CSS variables, theme tokens
│   ├── layout.js            # Root layout with metadata and fonts
│   └── page.js              # Main page with dynamic imports
├── components/
│   ├── Hero.jsx             # Animated landing with text reveal + CTAs
│   ├── Journey.jsx          # Pinned scroll car animation + milestones
│   ├── Skills.jsx           # Interactive skill cards with progress bars
│   ├── Projects.jsx         # Project showcase cards with hover effects
│   ├── Achievements.jsx     # Animated counters with intersection observer
│   ├── Leadership.jsx       # Timeline with GSAP scrub animations
│   ├── Contact.jsx          # Social links with staggered entrance
│   ├── Navbar.jsx           # Sticky nav with scroll detection + mobile menu
│   ├── Footer.jsx           # Social links footer
│   ├── ThemeToggle.jsx      # Dark/light mode toggle
│   └── ScrollProgress.jsx   # Fixed scroll progress bar
├── context/
│   └── ThemeContext.js       # Theme provider with localStorage persistence
├── hooks/
│   ├── useTheme.js          # Theme context consumer hook
│   └── useScrollProgress.js # Scroll progress tracking hook
└── data/
    └── timeline.js          # All content data (milestones, skills, projects, etc.)
```

## Installation

```bash
# Clone the repository
git clone https://github.com/AishwaryaS09/scroll-hero.git

# Navigate into the project
cd scroll-hero

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Deployment

```bash
# Static export (outputs to /out)
npm run build
```

The `out/` directory can be deployed to:
- [Vercel](https://vercel.com)
- [Netlify](https://netlify.com)
- [GitHub Pages](https://pages.github.com)
- Any static hosting provider

## Sections Overview

### 1. Hero
Animated landing with gradient text, role carousel, and CTA buttons (View Projects, Contact Me, Download Resume).

### 2. Developer Journey
A pinned scroll section where an airplane flies through 8 milestones representing the developer's growth: Learning Programming → Career Ready.

### 3. Skills Ecosystem
Categorized skill cards with hover effects and animated progress bars. Categories: Programming, Frontend, Backend, Databases, Cloud & DevOps.

### 4. Featured Projects
Four project cards (EDUTrack, Tile Merge 2048, Echo Tunes, CodeAtlas) with gradients, tech badges, highlights, and Live Preview + GitHub buttons.

### 5. Achievements
Animated counters (9.0 GPA, 100+ DSA Problems, 300+ Students Impacted, 3+ Projects) with eased counting animation triggered by intersection observer.

### 6. Leadership
GSAP-scrubbed timeline showcasing the Tech Lead role at GFG x Microsoft Club with 4 key achievements.

### 7. Contact
Staggered-animated social links (GitHub, LinkedIn, Email) with direct email display.

## Resume Highlights

- **Computer Science Undergraduate** (2023–2027) — University College of Engineering, Osmania University
- **GPA**: 9.0 / 10
- **Tech Lead** — GFG x Microsoft Club (2025–Present)
- **Skills**: React, Next.js, Node.js, Express, PostgreSQL, AWS, Docker, Git
- **Projects**: EDUTrack (Attendance Management), Tile Merge 2048, Echo Tunes (Music Streaming), CodeAtlas (Service Registry)

## Future Enhancements

- [ ] Add blog section
- [ ] Integrate CMS for dynamic project content
- [ ] Add 3D scene using Three.js
- [ ] Implement page transitions with Framer Motion AnimatePresence
- [ ] Add PWA support
- [ ] Dark/light mode system preference detection
- [ ] Add unit and integration tests
- [ ] Lighthouse CI integration

## License

MIT
