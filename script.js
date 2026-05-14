(function () {
  "use strict";

  var THEME_KEY = "bunkyu-portfolio-theme";
  var doc = document.documentElement;

  function getStoredTheme() {
    try {
      return localStorage.getItem(THEME_KEY);
    } catch (e) {
      return null;
    }
  }

  function setStoredTheme(theme) {
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (e) {
      /* ignore */
    }
  }

  function getSystemTheme() {
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function setDomTheme(theme) {
    doc.setAttribute("data-theme", theme);
  }

  /** Persists to localStorage — call only after an explicit user choice. */
  function applyUserTheme(theme) {
    setDomTheme(theme);
    setStoredTheme(theme);
  }

  function initTheme() {
    var stored = getStoredTheme();
    if (stored === "light" || stored === "dark") {
      setDomTheme(stored);
    } else {
      setDomTheme(getSystemTheme());
    }
  }

  function toggleTheme() {
    var next =
      doc.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyUserTheme(next);
  }

  function initNav() {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("site-nav");
    if (!toggle || !nav) return;

    var links = nav.querySelectorAll("a[href^='#']");

    function closeNav() {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
    }

    function openNav() {
      nav.classList.add("is-open");
      toggle.setAttribute("aria-expanded", "true");
      toggle.setAttribute("aria-label", "Close menu");
    }

    toggle.addEventListener("click", function () {
      if (nav.classList.contains("is-open")) {
        closeNav();
      } else {
        openNav();
      }
    });

    links.forEach(function (link) {
      link.addEventListener("click", function () {
        if (window.matchMedia("(max-width: 768px)").matches) {
          closeNav();
        }
      });
    });

    window.addEventListener("resize", function () {
      if (!window.matchMedia("(max-width: 768px)").matches) {
        closeNav();
      }
    });
  }

  function initDisabledProjectLinks() {
    document
      .querySelectorAll('.project-link[aria-disabled="true"]')
      .forEach(function (link) {
        link.addEventListener("click", function (e) {
          e.preventDefault();
        });
      });
  }

  function initYear() {
    var el = document.getElementById("year");
    if (el) el.textContent = String(new Date().getFullYear());
  }

  function initThemeToggle() {
    var btn = document.getElementById("theme-toggle");
    if (!btn) return;
    btn.addEventListener("click", toggleTheme);
  }

  function onSystemThemeChange(e) {
    if (getStoredTheme()) return;
    setDomTheme(e.matches ? "dark" : "light");
  }

  initTheme();
  initThemeToggle();
  initNav();
  initDisabledProjectLinks();
  initYear();

  var mq = window.matchMedia("(prefers-color-scheme: dark)");
  if (mq.addEventListener) {
    mq.addEventListener("change", onSystemThemeChange);
  } else if (mq.addListener) {
    mq.addListener(onSystemThemeChange);
  }
})();
