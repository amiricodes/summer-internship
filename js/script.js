/* =========================================================
   Portfolio - Internship Task 3 (JavaScript features)
   One function per feature. Each is called once at the bottom.
   ========================================================= */

/* ---------- 1. Navbar: colour on scroll + active section ---------- */
function setupNavbar() {
  const header = document.querySelector(".site-header");
  const links = document.querySelectorAll(".nav-links a");
  const sections = document.querySelectorAll("main section");

  function updateNavbar() {
    // Solid background once the user has scrolled a little
    header.classList.toggle("scrolled", window.scrollY > 50);

    // The current section is the last one whose top has passed under the header
    let currentId = sections[0].id;
    sections.forEach(function (section) {
      if (window.scrollY + header.offsetHeight + 10 >= section.offsetTop) {
        currentId = section.id;
      }
    });

    // The last section is short, so it may never reach the top: at the very
    // bottom of the page we mark it active anyway
    const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 2;
    if (atBottom) {
      currentId = sections[sections.length - 1].id;
    }

    links.forEach(function (link) {
      link.classList.toggle("active", link.getAttribute("href") === "#" + currentId);
    });
  }

  window.addEventListener("scroll", updateNavbar);
  updateNavbar(); // run once so the page is correct even before any scrolling
}

/* ---------- 2. Mobile menu (works with mouse and keyboard) ---------- */
function setupMobileMenu() {
  const button = document.querySelector(".menu-toggle");
  const menu = document.querySelector("#nav-menu");

  function setMenu(open) {
    menu.classList.toggle("open", open);
    button.setAttribute("aria-expanded", open);
  }

  // A <button> already responds to Enter and Space, so one click handler covers both
  button.addEventListener("click", function () {
    setMenu(button.getAttribute("aria-expanded") !== "true");
  });

  // Escape closes the menu and puts focus back on the button
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && menu.classList.contains("open")) {
      setMenu(false);
      button.focus();
    }
  });

  // Choosing a link closes the menu so the section is not hidden behind it
  menu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      setMenu(false);
    });
  });
}

/* ---------- 3. Contact form validation (inline errors, no alerts) ---------- */
function setupContactForm() {
  const form = document.querySelector(".contact-form");
  const success = document.querySelector("#form-success");
  // something @ something . something, with no spaces
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Shows (or clears, if message is "") the error under one field
  function showError(field, message) {
    document.querySelector("#" + field.id + "-error").textContent = message;
    field.setAttribute("aria-invalid", message !== "");
  }

  // Returns the error text for a field, or "" if it is fine
  function checkField(field) {
    const value = field.value.trim();
    if (value === "") {
      return "Please enter your " + field.name + ".";
    }
    if (field.id === "email" && !emailPattern.test(value)) {
      return "Please enter a valid email, like name@example.com.";
    }
    return "";
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault(); // stop the page from reloading
    success.textContent = "";

    let firstInvalid = null;
    form.querySelectorAll("input, textarea").forEach(function (field) {
      const error = checkField(field);
      showError(field, error);
      if (error && !firstInvalid) {
        firstInvalid = field;
      }
    });

    if (firstInvalid) {
      firstInvalid.focus(); // take the user straight to the first problem
      return;
    }

    success.textContent =
      "Thank you! Your message passed all checks. This is a demo form, so nothing was sent.";
    form.reset();
  });

  // Clear a field's error as soon as the user starts fixing it
  form.addEventListener("input", function (event) {
    showError(event.target, "");
  });
}

/* ---------- 4. Dark mode, remembered with LocalStorage ---------- */
function setupDarkMode() {
  const button = document.querySelector(".theme-toggle");

  function applyTheme(isDark) {
    document.body.classList.toggle("dark", isDark);
    button.setAttribute("aria-pressed", isDark);
    // Moon to switch to dark, sun to switch back to light
    button.querySelector("span").textContent = isDark ? "\u2600" : "\u263E";
  }

  // LocalStorage keeps the choice in the browser even after a refresh
  applyTheme(localStorage.getItem("theme") === "dark");

  button.addEventListener("click", function () {
    const isDark = !document.body.classList.contains("dark");
    applyTheme(isDark);
    localStorage.setItem("theme", isDark ? "dark" : "light");
  });
}

/* ---------- Start everything ---------- */
setupNavbar();
setupMobileMenu();
setupContactForm();
setupDarkMode();
