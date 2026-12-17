# Summer Internship: Landing Page and Portfolio

Web Designing internship work by **Amrit Jyoti Deka** (BCA, Gauhati Commerce College) at
**Maincrafts Technology**, 14 July to 14 August 2026.

**Live site:** https://amiricodes.github.io/summer-internship/
**Landing page:** https://amiricodes.github.io/summer-internship/landing/

> **Rebuild note.** This repository is a **December 2026 rebuild** of my internship work. I lost
> the original files after the internship, so I rebuilt the three tasks from scratch, following
> the same task briefs described in my internship report. The commit dates are the real dates of
> the rebuild. Nothing has been backdated. The code is new, not a copy of the original files. I
> rebuilt it with help from an AI coding assistant (Claude Code), and I studied each part so that
> I can explain it.

## Overview

The internship had three connected tasks. Each one built on the one before it.

| Task | What it is | Where |
|---|---|---|
| 1 | Responsive landing page for "StudyNest", a made-up study planner app (HTML and CSS only) | [`landing/`](landing/) |
| 2 | Personal portfolio with Hero, About, Projects and Contact sections (HTML and CSS) | [`index.html`](index.html), [`css/style.css`](css/style.css) |
| 3 | JavaScript features for the portfolio | [`js/script.js`](js/script.js) |

## Features

**Task 1: Landing page**
- Header with brand name and navigation (Home, About, Contact)
- Gradient hero with a heading, tagline and call-to-action button
- Four feature cards with hand-drawn SVG icons
- Footer with copyright and links
- Semantic HTML5 tags, hover effects, and media queries for tablet and mobile
- Respects the "reduce motion" setting

**Task 2: Portfolio (HTML and CSS)**
- Hero with an "AJD" initials circle, About with bio and skills, Projects cards, Contact
- Projects grid that places new cards automatically (`auto-fit` + `minmax`)
- CSS keyframe animations (hero fade-in, floating circle) and hover transitions
- All animations switch off under `prefers-reduced-motion: reduce`
- Media queries for tablet (900px) and mobile (600px)

**Task 3: JavaScript**
- Navbar turns solid when you scroll and highlights the section on screen
- Mobile menu button that works with a keyboard (Tab, Enter, Escape) and updates `aria-expanded`
- Contact form checks for empty fields and a valid email format, and shows inline error messages
  with no alert pop-ups and no page reload. It is a **demo form: nothing is sent anywhere.**
- Dark mode toggle, remembered in LocalStorage after a refresh

## Tools

- HTML5, CSS3 and plain JavaScript: no frameworks, libraries or build tools
- Google Fonts (Poppins)
- Git and GitHub, published with GitHub Pages

## Folder structure

```
summer-internship/
├── index.html          Portfolio (Tasks 2 and 3)
├── favicon.svg         Tab icon, shared by both pages
├── css/
│   └── style.css       Portfolio styles, including dark mode
├── js/
│   └── script.js       Navbar, mobile menu, form validation, dark mode
├── landing/
│   ├── index.html      StudyNest landing page (Task 1)
│   └── style.css
├── screenshots/        Images used in this README
├── README.md
└── VIVA_NOTES.md       How each part works, with practice questions
```

## How to run

No installation is needed.

1. Download or clone this repository.
2. Open `index.html` in a web browser. The landing page is at `landing/index.html`.

To view it the way GitHub Pages serves it, run a small local server in the project folder:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000 in your browser.

## Testing

Tested in Chrome at 360px (phone), 768px (tablet) and 1440px (desktop) widths:

- No horizontal overflow at any width, on either page
- Contact form: an empty form, `abc@` as the email, and a valid form all behave as expected
- Dark mode is still on after a reload
- Mobile menu opens, closes and moves focus correctly with only the keyboard
- No console errors and no pop-up dialogs
- All links return a working page
- Every form field has a label, and decorative icons are hidden from screen readers
- Calculated text contrast is at least 5.16:1 in light mode and 7.08:1 in dark mode
  (the WCAG AA minimum is 4.5:1)

## Screenshots

| Desktop | Mobile |
|---|---|
| ![Portfolio hero on desktop](screenshots/portfolio-desktop.png) | ![Portfolio hero on a phone](screenshots/portfolio-mobile.png) |
| ![Projects section on desktop](screenshots/portfolio-projects-desktop.png) | ![Mobile menu open](screenshots/mobile-menu.png) |
| ![Dark mode on desktop](screenshots/dark-mode-desktop.png) | ![Dark mode on a phone](screenshots/dark-mode-mobile.png) |
| ![Contact form showing inline errors](screenshots/form-errors.png) | ![StudyNest landing page on a phone](screenshots/landing-mobile.png) |

![StudyNest landing page on desktop](screenshots/landing-desktop.png)
