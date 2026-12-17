# Parashuram Vaddekunta — Official Offline-First Interactive Portfolio

> A production-grade, **100% self-contained** personal portfolio website engineered with semantic **HTML5**, modern **CSS3** (`@layer` cascade architecture, logical properties, `@property` conic border beams, native `<dialog>` styling, `:has()` sibling focus, glassmorphism), and vanilla **ES6+ JavaScript** (Command Palette, Interactive SVG System Architecture, Live Developer Terminal, Constellation & Confetti Canvas Engines).

---

## Table of Contents

1. [Overview](#1-overview)
2. [Master Reference Concepts Implemented](#2-master-reference-concepts-implemented)
3. [Section-by-Section Walkthrough](#3-section-by-section-walkthrough)
4. [Education & Academic Journey (2015–2029)](#4-education--academic-journey-20152029)
5. [Certifications, Workshops & Competitive Arenas](#5-certifications-workshops--competitive-arenas)
6. [Project File Structure](#6-project-file-structure)
7. [Keyboard Shortcuts & Terminal Commands](#7-keyboard-shortcuts--terminal-commands)
8. [How to Run Locally (VS Code & Browser)](#8-how-to-run-locally-vs-code--browser)
9. [How to Push to GitHub & Deploy on GitHub Pages](#9-how-to-push-to-github--deploy-on-github-pages)
10. [Accessibility, Offline Performance & Print Support](#10-accessibility-offline-performance--print-support)
11. [Official Links & Contact](#11-official-links--contact)

---

## 1. Overview

This repository hosts the personal portfolio of **Parashuram Vaddekunta**, a Computer Science and Engineering undergraduate at **Keshav Memorial Institute of Technology (KMIT), Hyderabad** (`Aug 2025 – Aug 2029`) and a fellow at **NxtWave CCBP 4.0 Academy** (`Jun 2025 – Jun 2029`) focusing on Full Stack Development, AI, and Machine Learning.

The entire website is **100% offline-ready**—zero external CDNs, zero font requests that block rendering, and zero third-party runtime frameworks.

---

## 2. Master Reference Concepts Implemented

### HTML5 Core & Modern Native Elements
- **Accessibility Skip Link:** Keyboard-accessible "Skip to main content" link at the top of `<body>`.
- **Native `<dialog>` Command Palette:** Uses the browser's built-in top layer, `::backdrop` blur, `showModal()`, `close()`, and native `Escape` dismissal.
- **Inline `<svg>` Sprite System:** Shared `<defs>`, `<linearGradient>`, `<symbol>`, and `<use>` iconography for crisp, zero-network rendering.
- **Semantic Landmarks & `<time>`:** `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<figure>`, `<footer>`, and machine-readable `<time datetime="...">` tags.

### CSS3 Architecture & Production Patterns
- **Cascade Layers (`@layer`):** Structured into `@layer reset, tokens, base, layout, components, utilities;` for predictable specificity.
- **Modern Selectors:** `:has()` for **Dim Unhovered Siblings** on Bento/Link grids and **Parent Form Validation** (`.form-group:has(:user-invalid)`).
- **Logical Properties & Fluid Math:** `margin-inline`, `padding-block`, `inset-inline-start`, `clamp()`, `100dvh`, `scrollbar-gutter: stable`, `scroll-padding-top`, `text-wrap: balance`, and `tabular-nums`.
- **Visual Craft:** `@property --beam-angle` conic border beams, cursor-tracking radial spotlights, dark-mode top-edge highlights, and `@starting-style` modal entry transitions.

### Animations & Micro-Interactions
- **Pre-Load:** Numeric Counter Preloader (`00% -> 100%`) + Split-Screen Curtain Open.
- **Navigation:** Shrinking Sticky Header, Pill Nav Sliding Backdrop, Hamburger-to-X Morph.
- **Hero & Cards:** Masked Line Slide-Up, 3D Tilt + Specular Glare, Dual-Ring Orbital Portrait, Magnetic Button Pull, Material Ripple Wave, Tactile Press Scale (`scale(0.96)`), Scramble/Decode Eyebrows.
- **Scroll & Feedback:** Hairline Top Reading Progress Bar (`scaleX`), Scroll-Linked Education Timeline Rail, Circular SVG Back-to-Top Ring, Toast Notification Stack, Form Error Shake, and Local Canvas Confetti Burst.

---

## 3. Section-by-Section Walkthrough

1. **Split-Screen Preloader & Sticky Navbar (`#navbar`):** Numeric counter boot, sliding hover pill, `⌘K` Command Palette trigger, Dark/Light theme toggle, and morphing mobile menu.
2. **Hero Section (`#top`):** Live Hyderabad IST clock, masked headline, primary CTAs, social pills, and 3D orbital portrait card (`assets/images/parashuram.jpg`).
3. **Executive Bento Overview (`#overview`):** Asymmetric 3-column grid with dim-siblings focus summarizing KMIT, NxtWave CCBP 4.0, AI/ML, Backend & SQL, and Command Palette navigation.
4. **Education Journey (`#education`):** Chronological 2015–2029 timeline with a scroll-scrubbed vertical progress rail.
5. **Interactive System Architecture (`#architecture`):** 4-layer tab switcher synchronized with an animated SVG data-flow diagram.
6. **Interactive Developer Terminal (`#console`):** In-browser CLI shell (`parashuram@kmit:~$`) with quick-run pills and XSS-safe `textContent` rendering.
7. **Verified Credentials & Hackathons (`#credentials`):** Two-column showcase for Certifications/Workshops and Competitive Hackathons.
8. **Official Links Hub (`#links`):** Accessible cards for LinkedIn, GitHub, X (Twitter), Email, and Phone.
9. **Direct Contact (`#contact`):** One-click Copy buttons + validated message composer with error shake and confetti burst.

---

## 4. Education & Academic Journey (2015–2029)

- **Keshav Memorial Institute of Technology (KMIT)** — *Computer Science and Engineering* (`Aug 2025 – Aug 2029`)
- **NxtWave** — *CCBP 4.0 Academy, Full Stack Development, AI and ML* (`Jun 2025 – Jun 2029`)
  - *Activities and societies:* NxtWave hackathons, coding contests.
- **Narayana Junior College - Bhagyalatha** — *Intermediate, Grade: XI–XII* (`Jun 2023 – Apr 2025`)
- **Board of Secondary Education, Telangana (BSET)** — *Secondary School Certificate (SSC), Education, Grade: 9.5* (`Jun 2018 – Mar 2023`)
- **Krishnaveni Talent UPS School, Thripuraram** — *Primary Education (Class 5), Education* (`Jun 2017 – Mar 2018`)
- **Nirmala HS, Haliya** — *Primary Education (Class 3 to 4), General Education* (`Jun 2015 – Mar 2017`)

---

## 5. Certifications, Workshops & Competitive Arenas

### Certifications & Workshops
- **SQL (Advanced)** — HackerRank
- **AI – Machine Learning Engineer** — Skill India
- **Generative AI** — IBM
- **Generative & Agentic AI Workshop** — Mindlyft AI, Kalam Center & Homi Labs
- **Cyber Security & Ethical Hacking Workshop** — Hyderabad

### Hackathons & Technical Arenas
- **HackNowa Global Hackathon 2026**
- **Agentic AI Hackathon**
- **CodeNoir 2026 & HACKDAY 1.0**
- **NxtWave Hackathons & Coding Contests**

---

## 6. Project File Structure

```text
parashuram/
├── index.html                    # Semantic HTML5, inline SVG sprite & native <dialog>
├── README.md                     # Complete documentation (this file)
└── assets/
    ├── css/
    │   └── styles.css            # @layer CSS3 architecture, logical properties & motion
    ├── js/
    │   └── main.js               # Pure ES6+ interactive engine (zero external deps)
    └── images/
        └── parashuram.jpg        # Optimized profile portrait
```

---

## 7. Keyboard Shortcuts & Terminal Commands

### Global Keyboard Shortcuts
- `Ctrl + K` / `⌘ + K` or `/` — Open **Command Palette**
- `Esc` — Close **Command Palette**

### Developer Terminal Commands (`#console`)
- `whoami`, `education`, `skills`, `certifications`, `hackathons`, `links`, `help`, `clear`

---

## 8. How to Run Locally (VS Code & Browser)

1. Extract `parashuram.zip`.
2. Open the `parashuram` folder in **VS Code**.
3. Launch `index.html` with **Live Server** (or double-click `index.html` in Chrome).

---

## 9. How to Push to GitHub & Deploy on GitHub Pages

```powershell
git init
git branch -M main
git add .
git commit -m "Deploy complete Parashuram Vaddekunta portfolio"
git remote add origin https://github.com/parshuthebad/parashuram_vaddekunta.git
git push -u origin main --force
```

Then enable **Settings → Pages → Deploy from a branch (`main` / `root`)** on GitHub.

---

## 10. Accessibility, Offline Performance & Print Support

- **100% Offline Capable:** No external CSS/JS/font requests required.
- **Reduced Motion & High Contrast:** Full `@media (prefers-reduced-motion: reduce)` and `@media (forced-colors: active)` support.
- **Print Stylesheet:** `@media print` hides decorative overlays and formats the page cleanly for PDF/paper printing.

---

## 11. Official Links & Contact

- **LinkedIn:** [linkedin.com/in/parashuram-vaddekunta-88b774371](https://www.linkedin.com/in/parashuram-vaddekunta-88b774371)
- **GitHub:** [github.com/parshuthebad](https://github.com/parshuthebad)
- **X (Twitter):** [x.com/parshuthebad](https://x.com/parshuthebad)
- **Email:** [parashuramvaddekunta@gmail.com](mailto:parashuramvaddekunta@gmail.com)
- **Phone:** [+91 93468 75514](tel:+919346875514)
