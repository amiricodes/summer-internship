# Viva Notes

These are my study notes for explaining this project. They cover how each part works, the key
code, and practice questions with answers. The code snippets are taken from the files in this
repository. Some are shortened (marked `...`) or squeezed onto fewer lines so they are easier to
read.

*This is a December 2026 rebuild of my July–August 2026 internship work. See the README.*

---

## 1. The big picture

The project is two static web pages. "Static" means the server only sends files: there is no
database and no server-side code.

- `landing/index.html` + `landing/style.css`: Task 1, HTML and CSS only.
- `index.html` + `css/style.css` + `js/script.js`: Tasks 2 and 3, the portfolio.

The browser builds each page in three layers:

1. **HTML**: what is on the page (structure and meaning)
2. **CSS**: how it looks (colours, layout, animation)
3. **JavaScript**: how it reacts (scrolling, clicks, typing)

GitHub Pages hosts the files for free. When someone visits the site, GitHub sends the files to
their browser.

---

## 2. Task 1: Landing page (HTML and CSS)

### Semantic structure

```html
<header class="site-header"> ... <nav aria-label="Main navigation"> ... </nav> </header>
<main>
  <section class="hero" id="home"> ... </section>
  <section class="features" id="about"> ... <article class="card"> ... </article> </section>
  <section class="contact" id="contact"> ... </section>
</main>
<footer class="site-footer"> ... </footer>
```

- `<header>`, `<nav>`, `<main>`, `<section>`, `<article>` and `<footer>` describe what each part
  **is**. Screen readers and search engines use this.
- Each feature card is an `<article>` because it makes sense on its own.
- The nav links (`href="#about"`) jump to the element with `id="about"` on the same page.

### Colours in variables

```css
:root {
  --navy-dark: #0b1a33;
  --navy: #13284d;
  --blue-light: #7cc4ff;
  ...
}
.site-header { background: var(--navy-dark); }
```

A colour is defined once and reused everywhere, so changing the theme means changing one line.

### Gradient hero and hover effects

```css
.hero {
  background: linear-gradient(135deg, var(--navy-dark) 0%, var(--navy) 55%, #1f4f8a 100%);
}
.card {
  transition: transform 0.25s, border-color 0.25s;
}
.card:hover {
  transform: translateY(-8px);
  border-color: var(--blue-light);
}
```

`transition` makes the change smooth instead of instant. `translateY(-8px)` lifts the card up
by 8 pixels.

### Responsive layout

```css
.card-grid { display: grid; grid-template-columns: repeat(4, 1fr); }

@media (max-width: 900px) { .card-grid { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 600px) { .card-grid { grid-template-columns: 1fr; } }
```

There are 4 columns on a desktop, 2 on a tablet and 1 on a phone. The `<meta name="viewport">`
tag in the HTML makes phones use their real width instead of pretending to be a desktop.

---

## 3. Task 2: Portfolio (HTML and CSS)

### Initials instead of a photo

```html
<div class="avatar" role="img" aria-label="Initials of Amrit Jyoti Deka">AJD</div>
```

```css
.avatar { width: 220px; height: 220px; border-radius: 50%; animation: float 4s ease-in-out infinite; }
```

`border-radius: 50%` turns a square into a circle. `role="img"` with an `aria-label` makes a
screen reader say "Initials of Amrit Jyoti Deka" instead of spelling out "A J D".

### Projects grid that grows by itself

```css
.project-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
}
```

Each card is at least 300px wide and shares any extra space equally (`1fr`). `auto-fit` fits as
many columns as there is room for, and extra cards move to the next row. To add a project, copy
one `<article class="project-card">` block in the HTML. No CSS change is needed.

On phones (600px or narrower) the grid is set to `1fr`, one column. On a 320px phone, the space
inside the page padding is less than 300px, so a 300px minimum would push the card past the
screen edge.

### Animations

```css
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(30px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes float {
  0%, 100% { transform: translateY(0); }
  50%      { transform: translateY(-12px); }
}
.hero-text { animation: fadeUp 0.9s ease-out both; }
```

`@keyframes` defines the steps of an animation, and `animation` plays it on an element.

- `fadeUp` runs once, when the page loads.
- `float` repeats forever (`infinite`).

**Transition or animation?** A transition goes from state A to state B when something changes,
such as a hover. An animation follows its own keyframes and can run by itself.

### Respecting reduced motion

```css
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after {
    animation: none !important;
    transition: none !important;
  }
}
```

Some people feel dizzy from movement and turn on "reduce motion" in their device settings. This
rule switches off every animation, transition and smooth scroll for them.

`!important` makes this rule win over the normal rules. Selectors such as `.avatar` or
`.hero-text` are more specific than `*`, so without `!important` they would keep their
animations.

### Fixed header and scroll padding

```css
.site-header { position: fixed; top: 0; width: 100%; }
html { scroll-behavior: smooth; scroll-padding-top: var(--header-height); }
```

`position: fixed` keeps the header on screen. `scroll-padding-top` stops a nav click from hiding
the section title under the header.

---

## 4. Task 3: JavaScript

`js/script.js` has **one function per feature**. All four are called at the bottom of the
file:

```js
setupNavbar();
setupMobileMenu();
setupContactForm();
setupDarkMode();
```

The `<script>` tag is the last thing in `<body>`, so all the HTML exists before the script looks
for it.

### 4.1 `setupNavbar()`: colour on scroll and active section

```js
header.classList.toggle("scrolled", window.scrollY > 50);
```

`classList.toggle(name, condition)` adds the class when the condition is true and removes it
when it is false. The CSS for `.site-header.scrolled` gives the header its solid navy colour.

To find the active section, the code takes the last section whose top has scrolled past the
header. That section's link gets the `.active` class:

```js
sections.forEach(function (section) {
  if (window.scrollY + header.offsetHeight + 10 >= section.offsetTop) {
    currentId = section.id;
  }
});
```

The Contact section is short and may never reach the top, so at the very bottom of the page the
code marks it active anyway.

### 4.2 `setupMobileMenu()`: keyboard-friendly menu

```js
function setMenu(open) {
  menu.classList.toggle("open", open);
  button.setAttribute("aria-expanded", open);
}
button.addEventListener("click", function () {
  setMenu(button.getAttribute("aria-expanded") !== "true");
});
```

- It is a real `<button>`, so Enter and Space already trigger `click`. No extra code is needed.
- `aria-expanded` tells screen reader users whether the menu is open.
- **Escape** closes the menu and moves focus back to the button.
- While closed, the links use `display: none`, so Tab skips them.

### 4.3 `setupContactForm()`: validation with inline errors

```js
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading
  ...
});
```

- **`novalidate`** on the `<form>` turns off the browser's own pop-up bubbles, so our messages
  are shown instead.
- **`event.preventDefault()`** cancels the browser's default action for submit, which is sending
  the form and loading a new page. Without it the page would reload, the error messages would
  disappear straight away, and the fields would be emptied.
- **`checkField()`** returns an error message, or `""` when the field is fine:
  - empty (after `trim()` removes spaces): "Please enter your …"
  - the email field must match the pattern
- **The email pattern**, read piece by piece:

  | Piece | Meaning |
  |---|---|
  | `^` | start of the text |
  | `[^\s@]+` | one or more characters that are not spaces or `@` |
  | `@` | an `@` |
  | `[^\s@]+` | more of those characters |
  | `\.` | a literal dot |
  | `[^\s@]+` | more of those characters |
  | `$` | end of the text |

  So `abc@` fails, because nothing comes after the `@`. `name@example.com` passes.
- **`showError()`** writes the message into the `<p class="error">` under the field and sets
  `aria-invalid="true"`, which the CSS uses to draw a red border.
- Each input has `aria-describedby="email-error"` (and so on), so a screen reader reads the
  error together with the field.
- Focus moves to the **first** invalid field.
- On success it shows a demo message, *"This is a demo form, so nothing was sent."*, and resets
  the form. The success `<p>` has `role="status"` so screen readers announce it.

### 4.4 `setupDarkMode()`: theme saved in LocalStorage

```js
function applyTheme(isDark) {
  document.body.classList.toggle("dark", isDark);
  button.setAttribute("aria-pressed", isDark);
  ...
}
applyTheme(localStorage.getItem("theme") === "dark");
...
localStorage.setItem("theme", isDark ? "dark" : "light");
```

```css
body.dark {
  --bg: #0b1a33;
  --bg-alt: #13284d;
  --card-bg: #172f57;
  --text: #e8f4ff;
  ...
}
```

- Dark mode only **changes the variables**. Every rule that uses `var(--bg)`, `var(--text)` and
  so on updates by itself.
- **LocalStorage** is a small key–value store inside the browser, kept separately for each
  website and saved on the visitor's own computer. Unlike JavaScript variables, it survives a
  reload and closing the browser. On every page load the code reads `"theme"` and applies it.
  Nothing is sent to a server.

---

## 5. Testing I did

| What | How | Result |
|---|---|---|
| Layout at 360, 768 and 1440px | Headless Chrome at real widths, measured for overflow | No sideways scrolling |
| Empty form, `abc@`, valid form | Typed into the form and submitted | Correct inline messages, no reload |
| Dark mode after reload | Toggled, reloaded, checked `body.dark` and LocalStorage | Still dark |
| Mobile menu by keyboard | Tab, Enter, Tab, Escape | Opens, focus moves in, closes, focus returns |
| Console errors | Recorded all errors and warnings | None (after fixing a missing favicon) |
| Links | Fetched every link | All return a working page |
| Contrast | Calculated colour ratios | ≥ 5.16:1 light, ≥ 7.08:1 dark (minimum is 4.5:1) |

**Bugs found by testing and fixed:**
1. The browser asked for a `favicon.ico` that did not exist, which logged a 404 error. I added
   `favicon.svg` and linked it from both pages.
2. On a phone, when focus jumped to the first invalid field, its label was hidden under the
   fixed header. `scroll-margin-top: 40px` on the fields fixed it.

---

## 6. Practice questions and answers

**1. What is semantic HTML, and why did you use it?**
Semantic tags such as `<header>`, `<nav>`, `<main>`, `<section>`, `<article>` and `<footer>`
describe what the content is, not only how it looks. They help screen readers move around the
page, help search engines understand it, and make the code easier to read than plain `<div>`s.

**2. What is the difference between `<section>` and `<article>`?**
A `<section>` is a themed part of a page, usually with a heading, such as About or Contact. An
`<article>` is content that still makes sense on its own if you take it out, such as a project
card or a blog post.

**3. What does `box-sizing: border-box` do?**
It makes `width` include padding and border. Without it, `width: 100%` plus padding becomes
wider than the screen and causes sideways scrolling on phones.

**4. Why did you use CSS variables?**
Each colour is defined once in `:root` and reused with `var(--name)`. This keeps the design
consistent, and dark mode works by only swapping the variable values in `body.dark`.

**5. How does your page adapt to phones and tablets?**
With the viewport meta tag and media queries. At 900px and below, the hero stacks vertically
and the About and Contact sections become a single column. At 600px and below, font sizes
shrink, the projects grid becomes one column, and the nav becomes a menu button. Above 600px,
the projects grid uses `auto-fit` and `minmax` to adjust by itself.

**6. Explain `repeat(auto-fit, minmax(300px, 1fr))`.**
Make as many columns as fit, each at least 300px and sharing the extra space equally. Extra
items wrap to the next row, so a new project card needs no new CSS.

**7. What is the difference between a transition and an animation in CSS?**
A transition smoothly moves between two states when something changes, such as a hover. An
animation uses `@keyframes` to define its own steps and can run by itself, once or forever.

**8. What is `prefers-reduced-motion`?**
A media query that is true when the user has turned on "reduce motion" in their device
settings. My CSS uses it to switch off all animations, transitions and smooth scrolling for
people who feel unwell with movement.

**9. Why is `!important` used in the reduced-motion rule?**
The `*` selector is weak, and rules like `.avatar { animation: ... }` are more specific, so they
would normally win. `!important` makes sure the reduced-motion rule overrides them.

**10. How does the navbar know which section is on screen?**
On every scroll it checks which sections have scrolled past the header (`window.scrollY` plus
the header height, compared with each section's `offsetTop`). The last one is the current
section, and its link gets the `active` class. At the very bottom of the page, Contact is marked
active.

**11. How does your mobile menu work for keyboard users?**
The menu opener is a real `<button>`, so Enter and Space work automatically. It updates
`aria-expanded`. Escape closes the menu and returns focus to the button. Hidden links use
`display: none`, so Tab skips them when the menu is closed.

**12. What does `event.preventDefault()` do in your form?**
It stops the browser's default submit action, which is sending the form and reloading the page.
This lets my JavaScript check the fields and show inline errors without the page reloading.

**13. How do you check that an email is valid?**
With a regular expression, `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`. It needs some characters, an `@`,
more characters, a dot, and more characters, with no spaces. `abc@` fails because there is
nothing after the `@`.

**14. Why did you show inline errors instead of `alert()`?**
The brief asked for inline messages. An alert blocks the whole page and disappears once closed.
An inline message stays next to the field that has the problem, so the user can see exactly what
to fix. It is also linked to the field with `aria-describedby`, so screen readers read it.

**15. Where is the dark mode choice saved, and why does it survive a refresh?**
In LocalStorage, a small key–value store inside the visitor's browser, kept separately for each
website. JavaScript variables are lost when the page reloads, but LocalStorage stays. On every
load my code reads the `"theme"` key and adds the `dark` class if it says `"dark"`.

**Bonus: Does the contact form send messages anywhere?**
No. The site is static and has no server to receive messages, so the form is a demo of
validation. The page says this clearly, both above the form and after a successful submit.

**Bonus: Is this the original code from the internship?**
No. I lost the original files, so in December 2026 I rebuilt the three tasks from the same
briefs described in my internship report. The README says this, and the commit dates are the
real rebuild dates.
