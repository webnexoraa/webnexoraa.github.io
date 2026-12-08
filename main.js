/* ==========================================================================
   Nexoraa — site behaviour
   Theme, mobile nav, scroll reveals, counters, FAQ, form → WhatsApp.
   No dependencies.
   ========================================================================== */
(function () {
  "use strict";

  /* ------------------------------------------------------------------
     Config — change the WhatsApp number and email in one place.
     ------------------------------------------------------------------ */
  const CONFIG = {
    brand: "Nexoraa",
    whatsapp: "9779804481505", // country code + number, digits only
    email: "hello@nexoraa.com"
  };

  const root = document.documentElement;
  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------
     Theme
     ------------------------------------------------------------------ */
  const themeToggle = $("#themeToggle");
  const THEME_KEY = "nexoraa-theme";

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (themeToggle) {
      const next = theme === "dark" ? "light" : "dark";
      themeToggle.setAttribute("aria-label", "Switch to " + next + " mode");
    }
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#080a14" : "#5a4bff");
  }

  let savedTheme = null;
  try { savedTheme = localStorage.getItem(THEME_KEY); } catch (e) { /* ignore */ }
  if (savedTheme === "dark" || savedTheme === "light") {
    applyTheme(savedTheme);
  } else {
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(prefersDark ? "dark" : "light");
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      try { localStorage.setItem(THEME_KEY, next); } catch (e) { /* ignore */ }
    });
  }

  /* ------------------------------------------------------------------
     Header shadow
     ------------------------------------------------------------------ */
  const header = $("#siteHeader");
  if (header) {
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ------------------------------------------------------------------
     Mobile navigation
     ------------------------------------------------------------------ */
  const menuBtn = $("#menuBtn");
  const nav = $("#primaryNav");

  function setMenu(open) {
    if (!menuBtn || !nav) return;
    nav.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      setMenu(menuBtn.getAttribute("aria-expanded") !== "true");
    });

    $$("a", nav).forEach(function (link) {
      link.addEventListener("click", function () { setMenu(false); });
    });

    document.addEventListener("click", function (event) {
      if (nav.classList.contains("is-open") &&
          !nav.contains(event.target) &&
          !menuBtn.contains(event.target)) {
        setMenu(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setMenu(false);
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 920) setMenu(false);
    });
  }

  /* ------------------------------------------------------------------
     Reveal on scroll
     ------------------------------------------------------------------ */
  const revealEls = $$("[data-reveal]");
  if (revealEls.length) {
    if (reducedMotion || !("IntersectionObserver" in window)) {
      revealEls.forEach(function (el) { el.classList.add("is-visible"); });
    } else {
      const io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
      revealEls.forEach(function (el) { io.observe(el); });
    }
  }

  /* ------------------------------------------------------------------
     Counters
     ------------------------------------------------------------------ */
  function animateCount(el) {
    const target = parseInt(el.getAttribute("data-count"), 10) || 0;
    const suffix = el.getAttribute("data-suffix") || "";
    if (reducedMotion) { el.textContent = target + suffix; return; }
    const duration = 1400;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  const counters = $$(".stat-num");
  if (counters.length) {
    if (!("IntersectionObserver" in window)) {
      counters.forEach(animateCount);
    } else {
      const cio = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            cio.unobserve(entry.target);
          }
        });
      }, { threshold: 0.6 });
      counters.forEach(function (el) { cio.observe(el); });
    }
  }

  /* ------------------------------------------------------------------
     FAQ accordion
     ------------------------------------------------------------------ */
  const faqItems = $$(".faq-item");
  faqItems.forEach(function (item) {
    const btn = $(".faq-q", item);
    if (!btn) return;
    btn.addEventListener("click", function () {
      const isOpen = btn.getAttribute("aria-expanded") === "true";
      faqItems.forEach(function (other) {
        const otherBtn = $(".faq-q", other);
        if (!otherBtn) return;
        otherBtn.setAttribute("aria-expanded", "false");
        other.classList.remove("open");
      });
      if (!isOpen) {
        btn.setAttribute("aria-expanded", "true");
        item.classList.add("open");
      }
    });
  });

  /* ------------------------------------------------------------------
     Toast
     ------------------------------------------------------------------ */
  const toast = $("#toast");
  let toastTimer;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("show"); }, 4200);
  }

  /* ------------------------------------------------------------------
     Back to top
     ------------------------------------------------------------------ */
  const toTop = $("#toTop");
  if (toTop) {
    window.addEventListener("scroll", function () {
      toTop.classList.toggle("visible", window.scrollY > 640);
    }, { passive: true });
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    });
  }

  /* ------------------------------------------------------------------
     Year
     ------------------------------------------------------------------ */
  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();

  /* ------------------------------------------------------------------
     Contact form → WhatsApp
     ------------------------------------------------------------------ */
  const form = $("#contactForm");

  function setError(name, message) {
    const field = form ? form.querySelector('[name="' + name + '"]') : null;
    const slot = form ? form.querySelector('[data-error-for="' + name + '"]') : null;
    if (slot) slot.textContent = message || "";
    if (field) {
      const wrap = field.closest(".field");
      if (wrap) wrap.classList.toggle("has-error", Boolean(message));
      field.setAttribute("aria-invalid", message ? "true" : "false");
    }
  }

  function clearError(name) { setError(name, ""); }

  function normalisePhone(value) {
    return value.replace(/[^\d]/g, "");
  }

  if (form) {
    // Prefill from ?plan= on package links
    const params = new URLSearchParams(window.location.search);
    const plan = params.get("plan");
    if (plan) {
      const select = form.querySelector('[name="service"]');
      const message = form.querySelector('[name="message"]');
      if (select) {
        if (/form/i.test(plan)) {
          select.value = "Online form filling";
        } else if (/landing|business|website/i.test(plan)) {
          select.value = "Website design";
        } else if (/care|custom/i.test(plan)) {
          select.value = "Website care & maintenance";
        } else {
          select.value = "Something else";
        }
      }
      if (message && !message.value) {
        message.value = "I'm interested in the " + plan.replace(/\+/g, " ") + " package.";
      }
    }

    ["name", "phone", "email", "service"].forEach(function (name) {
      const field = form.querySelector('[name="' + name + '"]');
      if (!field) return;
      field.addEventListener("input", function () { clearError(name); });
      field.addEventListener("change", function () { clearError(name); });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      const name = form.querySelector('[name="name"]').value.trim();
      const phoneRaw = form.querySelector('[name="phone"]').value.trim();
      const email = form.querySelector('[name="email"]').value.trim();
      const service = form.querySelector('[name="service"]').value;
      const message = form.querySelector('[name="message"]').value.trim();
      const phone = normalisePhone(phoneRaw);

      let valid = true;

      if (name.length < 2) {
        setError("name", "Please tell us your name.");
        valid = false;
      }
      if (phone.length < 10 || phone.length > 13) {
        setError("phone", "Enter a valid phone number with at least 10 digits.");
        valid = false;
      }
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        setError("email", "That email address looks incomplete.");
        valid = false;
      }
      if (!service) {
        setError("service", "Please choose a service.");
        valid = false;
      }

      if (!valid) {
        const firstError = form.querySelector(".has-error input, .has-error select");
        if (firstError) firstError.focus();
        showToast("Please check the highlighted fields.");
        return;
      }

      const lines = [
        "Hi " + CONFIG.brand + "! I'd like to enquire about " + service + ".",
        "",
        "Name: " + name,
        "Phone: " + phoneRaw
      ];
      if (email) lines.push("Email: " + email);
      if (message) lines.push("", "Details: " + message);

      const url = "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(lines.join("\n"));
      window.open(url, "_blank", "noopener");

      showToast("Opening WhatsApp — just hit send and we'll reply within 24 hours.");
      form.reset();
    });
  }

  /* ------------------------------------------------------------------
     Smooth in-page nav offset fallback for older browsers
     ------------------------------------------------------------------ */
  $$('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
      const id = link.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
      try { history.replaceState(null, "", id); } catch (e) { /* file:// or sandboxed */ }
    });
  });
})();
