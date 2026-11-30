/* Scroll reveal + current-page nav underline. Add before </body> on index.html:
   <script src="reveal.js" defer></script> */
(function () {
  // 0) Scroll progress bar at the top (created here, so no HTML change is needed)
  var bar = document.createElement("div");
  bar.className = "scroll-progress";
  bar.setAttribute("aria-hidden", "true");
  document.body.appendChild(bar);
  var hdr = document.querySelector("header");
  function onScroll() {
    var h = document.documentElement, max = h.scrollHeight - h.clientHeight;
    bar.style.transform = "scaleX(" + (max > 0 ? Math.min(window.scrollY / max, 1) : 0) + ")";
    if (hdr) hdr.classList.toggle("scrolled", window.scrollY > 10);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  // 1) Keep the nav underline on the page you are on
  var here = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("header nav a").forEach(function (a) {
    if (a.getAttribute("href") === here) a.setAttribute("aria-current", "page");
  });

  // 2) Scroll reveal
  if (!("IntersectionObserver" in window)) return;
  var sel = [
    ".hero-section .left-con", ".hero-section > img",
    ".container-products", "#trending", ".picks-head", ".box-list",
    ".container-growing > h3", ".container-growing > p", ".btn-growing",
    ".container-total", ".container-growing-bottom", ".containter-last"
  ].join(",");
  var items = document.querySelectorAll(sel);
  document.documentElement.classList.add("reveal-on");
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("in-view"); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  items.forEach(function (el, i) {
    el.classList.add("rv");
    if (el.classList.contains("box-list")) el.style.setProperty("--rv-delay", (i % 3) * 120 + "ms");
    io.observe(el);
  });
})();
/* Scroll progress bar, current-page nav underline and scroll reveal (index, about, products) */
(function () {
  function init() {
    var bar = document.createElement("div");
    bar.className = "scroll-progress";
    bar.setAttribute("aria-hidden", "true");
    document.body.appendChild(bar);
    var hdr = document.querySelector("header");
    function onScroll() {
      var h = document.documentElement, max = h.scrollHeight - h.clientHeight;
      bar.style.transform = "scaleX(" + (max > 0 ? Math.min(window.scrollY / max, 1) : 0) + ")";
      if (hdr) hdr.classList.toggle("scrolled", window.scrollY > 10);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();

    var here = location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll("header nav a").forEach(function (a) {
      if (a.getAttribute("href") === here) a.setAttribute("aria-current", "page");
    });

    if (!("IntersectionObserver" in window)) return;
    var sel = [
      ".hero-section .left-con", ".hero-section > img",
      ".container-products", "#trending", ".picks-head", ".box-list",
      ".container-growing > h3", ".container-growing > p", ".btn-growing",
      ".container-total", ".container-growing-bottom", ".containter-last",
      ".toolbar", ".filter-chips", ".main-card"
    ].join(",");
    var items = document.querySelectorAll(sel);
    document.documentElement.classList.add("reveal-on");
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in-view"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    // Items hidden by a filter never intersect, so show them as soon as the filter reveals them
    var mo = new MutationObserver(function (list) {
      list.forEach(function (m) {
        var el = m.target, hidden = el.classList.contains("is-hidden");
        if (el._was && !hidden) el.classList.add("in-view");
        el._was = hidden;
      });
    });
    items.forEach(function (el, i) {
      el.classList.add("rv");
      el._was = el.classList.contains("is-hidden");
      if (el.classList.contains("box-list") || el.classList.contains("main-card"))
        el.style.setProperty("--rv-delay", (i % 4) * 90 + "ms");
      io.observe(el);
      mo.observe(el, { attributes: true, attributeFilter: ["class"] });
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
/* Scroll progress bar, current-page nav underline and scroll reveal (index, about, products) */
(function () {
  function init() {
    // About page already has its own bar (.progress), so don't add a second one
    var bar = document.querySelector(".progress"), own = false;
    if (!bar) {
      own = true;
      bar = document.createElement("div");
      bar.className = "scroll-progress";
      bar.setAttribute("aria-hidden", "true");
      document.body.appendChild(bar);
    }
    var hdr = document.querySelector("header");
    function onScroll() {
      var h = document.documentElement, max = h.scrollHeight - h.clientHeight;
      if (own) bar.style.transform = "scaleX(" + (max > 0 ? Math.min(window.scrollY / max, 1) : 0) + ")";
      if (hdr) hdr.classList.toggle("scrolled", window.scrollY > 10);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();

    var here = location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll("header nav a").forEach(function (a) {
      if (a.getAttribute("href") === here) a.setAttribute("aria-current", "page");
    });

    if (!("IntersectionObserver" in window)) return;
    var sel = [
      ".hero-section .left-con", ".hero-section > img",
      ".container-products", "#trending", ".picks-head", ".box-list",
      ".container-growing > h3", ".container-growing > p", ".btn-growing",
      ".container-total", ".container-growing-bottom", ".containter-last",
      ".toolbar", ".filter-chips", ".main-card"
    ].join(",");
    var items = document.querySelectorAll(sel);
    document.documentElement.classList.add("reveal-on");
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in-view"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    // Items hidden by a filter never intersect, so show them as soon as the filter reveals them
    var mo = new MutationObserver(function (list) {
      list.forEach(function (m) {
        var el = m.target, hidden = el.classList.contains("is-hidden");
        if (el._was && !hidden) el.classList.add("in-view");
        el._was = hidden;
      });
    });
    items.forEach(function (el, i) {
      el.classList.add("rv");
      el._was = el.classList.contains("is-hidden");
      if (el.classList.contains("box-list") || el.classList.contains("main-card"))
        el.style.setProperty("--rv-delay", (i % 4) * 90 + "ms");
      io.observe(el);
      mo.observe(el, { attributes: true, attributeFilter: ["class"] });
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
/* Mekong Pack: scroll progress bar, current-page nav underline, scroll reveal.
   Self-contained: it injects its own CSS, so reveal.css is optional.
   Add to the <head> of EVERY page:  <script src="reveal.js" defer></script> */
(function () {
  if (window.__mekongReveal) return;           // never run twice
  window.__mekongReveal = true;

  var CSS = `/* ===== Scroll reveal: paste at the END of style.css ===== */
/* Uses the separate "translate" property, so it never fights the hover transforms on cards/buttons */
.reveal-on .rv {
  opacity: 0;
  translate: 0 32px;
  transition: opacity .7s ease, translate .7s cubic-bezier(.2, .7, .2, 1);
  transition-delay: var(--rv-delay, 0ms);
}
.reveal-on .rv.in-view {
  opacity: 1;
  translate: 0 0;
}
/* Slide in from the sides for the hero */
.reveal-on .hero-section .left-con.rv { translate: -40px 0; }
.reveal-on .hero-section img.rv { translate: 40px 0; }
.reveal-on .hero-section .rv.in-view { translate: 0 0; }
/* Product-card tilt-free zoom-in */
.reveal-on .box-list.rv { translate: 0 40px; scale: .96; transition: opacity .7s ease, translate .7s cubic-bezier(.2,.7,.2,1), scale .7s ease, box-shadow .25s, transform .25s, border-color .25s; transition-delay: var(--rv-delay, 0ms), var(--rv-delay, 0ms), var(--rv-delay, 0ms), 0ms, 0ms, 0ms; }
.reveal-on .box-list.rv.in-view { scale: 1; }

@media (prefers-reduced-motion: reduce) {
  .reveal-on .rv, .reveal-on .rv.in-view { opacity: 1; translate: 0 0; scale: 1; transition: none; }
}

/* ===== Scroll progress bar at the top of the page ===== */
.scroll-progress {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 300;
  width: 100%;
  height: 4px;
  background: linear-gradient(90deg, #A855F7, #7C3AED);
  transform: scaleX(0);
  transform-origin: left;
  pointer-events: none;
}
/* Header gets a soft shadow once you scroll */
header.scrolled { box-shadow: 0 6px 24px rgba(124, 58, 237, 0.18); }

/* ===== Nav underline stays on the page you are on (index, about, products, contact) ===== */
header nav a[aria-current="page"] { color: #7C3AED; }
header nav a[aria-current="page"]::after,
header nav a:focus-visible::after { width: 100%; }
@media (max-width: 900px) {
  header nav a[aria-current="page"] { border-left: 4px solid #7C3AED; padding-left: 12px; }
}

/* make sure the current-page underline wins over page styles */
header nav a[aria-current="page"]::after { width: 100% !important; }
`;

  function norm(p) {
    return (p || "").replace(/index\.html$/, "").replace(/\.html$/, "").replace(/\/+$/, "").toLowerCase();
  }

  function init() {
    var st = document.createElement("style");
    st.id = "mekong-reveal-css";
    st.textContent = CSS;
    document.head.appendChild(st);

    // 1) Progress bar (About already has its own .progress bar)
    var bar = document.querySelector(".progress"), own = false;
    if (!bar) {
      own = true;
      bar = document.createElement("div");
      bar.className = "scroll-progress";
      bar.setAttribute("aria-hidden", "true");
      document.body.appendChild(bar);
    }
    var hdr = document.querySelector("header");
    function onScroll() {
      var h = document.documentElement, max = h.scrollHeight - h.clientHeight;
      if (own) bar.style.transform = "scaleX(" + (max > 0 ? Math.min(window.scrollY / max, 1) : 0) + ")";
      if (hdr) hdr.classList.toggle("scrolled", window.scrollY > 10);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();

    // 2) Underline stays on the page you are on (works for "/", "/index.html", "/about", "/about.html")
    var here = norm(location.pathname);
    document.querySelectorAll("header nav a").forEach(function (a) {
      if (norm(a.pathname) === here) a.setAttribute("aria-current", "page");
    });

    // 3) Scroll reveal
    if (!("IntersectionObserver" in window)) return;
    var sel = [
      ".hero-section .left-con", ".hero-section > img",
      ".container-products", "#trending", ".picks-head", ".box-list",
      ".container-growing > h3", ".container-growing > p", ".btn-growing",
      ".container-total", ".container-growing-bottom", ".containter-last",
      ".toolbar", ".filter-chips", ".main-card"
    ].join(",");
    var items = document.querySelectorAll(sel);
    document.documentElement.classList.add("reveal-on");
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in-view"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    var mo = new MutationObserver(function (list) {
      list.forEach(function (m) {
        var el = m.target, hidden = el.classList.contains("is-hidden");
        if (el._was && !hidden) el.classList.add("in-view");
        el._was = hidden;
      });
    });
    items.forEach(function (el, i) {
      el.classList.add("rv");
      el._was = el.classList.contains("is-hidden");
      if (el.classList.contains("box-list") || el.classList.contains("main-card"))
        el.style.setProperty("--rv-delay", (i % 4) * 90 + "ms");
      io.observe(el);
      mo.observe(el, { attributes: true, attributeFilter: ["class"] });
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
/* Mekong Pack: scroll progress bar, current-page nav underline, scroll reveal.
   Self-contained: it injects its own CSS, so reveal.css is optional.
   Load it with a script tag (src="reveal.js", with defer) on every page. */
(function () {
  if (window.__mekongReveal) return;           // never run twice
  window.__mekongReveal = true;

  var CSS = `/* ===== Scroll reveal: paste at the END of style.css ===== */
/* Uses the separate "translate" property, so it never fights the hover transforms on cards/buttons */
.reveal-on .rv {
  opacity: 0;
  translate: 0 32px;
  transition: opacity .7s ease, translate .7s cubic-bezier(.2, .7, .2, 1);
  transition-delay: var(--rv-delay, 0ms);
}
.reveal-on .rv.in-view {
  opacity: 1;
  translate: 0 0;
}
/* Slide in from the sides for the hero */
.reveal-on .hero-section .left-con.rv { translate: -40px 0; }
.reveal-on .hero-section img.rv { translate: 40px 0; }
.reveal-on .hero-section .rv.in-view { translate: 0 0; }
/* Product-card tilt-free zoom-in */
.reveal-on .box-list.rv { translate: 0 40px; scale: .96; transition: opacity .7s ease, translate .7s cubic-bezier(.2,.7,.2,1), scale .7s ease, box-shadow .25s, transform .25s, border-color .25s; transition-delay: var(--rv-delay, 0ms), var(--rv-delay, 0ms), var(--rv-delay, 0ms), 0ms, 0ms, 0ms; }
.reveal-on .box-list.rv.in-view { scale: 1; }

@media (prefers-reduced-motion: reduce) {
  .reveal-on .rv, .reveal-on .rv.in-view { opacity: 1; translate: 0 0; scale: 1; transition: none; }
}

/* ===== Scroll progress bar at the top of the page ===== */
.scroll-progress {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 300;
  width: 100%;
  height: 4px;
  background: linear-gradient(90deg, #A855F7, #7C3AED);
  transform: scaleX(0);
  transform-origin: left;
  pointer-events: none;
}
/* Header gets a soft shadow once you scroll */
header.scrolled { box-shadow: 0 6px 24px rgba(124, 58, 237, 0.18); }

/* ===== Nav underline stays on the page you are on (index, about, products, contact) ===== */
header nav a[aria-current="page"] { color: #7C3AED; }
header nav a[aria-current="page"]::after,
header nav a:focus-visible::after { width: 100%; }
@media (max-width: 900px) {
  header nav a[aria-current="page"] { border-left: 4px solid #7C3AED; padding-left: 12px; }
}

/* make sure the current-page underline wins over page styles */
header nav a[aria-current="page"]::after { width: 100% !important; }
`;

  function norm(p) {
    return (p || "").replace(/index\.html$/, "").replace(/\.html$/, "").replace(/\/+$/, "").toLowerCase();
  }

  function init() {
    var st = document.createElement("style");
    st.id = "mekong-reveal-css";
    st.textContent = CSS;
    document.head.appendChild(st);

    // 1) Progress bar (About already has its own .progress bar)
    var bar = document.querySelector(".progress"), own = false;
    if (!bar) {
      own = true;
      bar = document.createElement("div");
      bar.className = "scroll-progress";
      bar.setAttribute("aria-hidden", "true");
      document.body.appendChild(bar);
    }
    var hdr = document.querySelector("header");
    function onScroll() {
      var h = document.documentElement, max = h.scrollHeight - h.clientHeight;
      if (own) bar.style.transform = "scaleX(" + (max > 0 ? Math.min(window.scrollY / max, 1) : 0) + ")";
      if (hdr) hdr.classList.toggle("scrolled", window.scrollY > 10);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();

    // 2) Underline stays on the page you are on (works for "/", "/index.html", "/about", "/about.html")
    var here = norm(location.pathname);
    document.querySelectorAll("header nav a").forEach(function (a) {
      if (norm(a.pathname) === here) a.setAttribute("aria-current", "page");
    });

    // 3) Scroll reveal
    if (!("IntersectionObserver" in window)) return;
    var sel = [
      ".hero-section .left-con", ".hero-section > img",
      ".container-products", "#trending", ".picks-head", ".box-list",
      ".container-growing > h3", ".container-growing > p", ".btn-growing",
      ".container-total", ".container-growing-bottom", ".containter-last",
      ".toolbar", ".filter-chips", ".main-card"
    ].join(",");
    var items = document.querySelectorAll(sel);
    document.documentElement.classList.add("reveal-on");
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in-view"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    var mo = new MutationObserver(function (list) {
      list.forEach(function (m) {
        var el = m.target, hidden = el.classList.contains("is-hidden");
        if (el._was && !hidden) el.classList.add("in-view");
        el._was = hidden;
      });
    });
    items.forEach(function (el, i) {
      el.classList.add("rv");
      el._was = el.classList.contains("is-hidden");
      if (el.classList.contains("box-list") || el.classList.contains("main-card"))
        el.style.setProperty("--rv-delay", (i % 4) * 90 + "ms");
      io.observe(el);
      mo.observe(el, { attributes: true, attributeFilter: ["class"] });
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
/* Mekong Pack: scroll progress bar, current-page nav underline, scroll reveal.
   Self-contained: it injects its own CSS, so reveal.css is optional.
   Load it with a script tag (src="reveal.js", with defer) on every page. */
(function () {
  if (window.__mekongReveal) return;           // never run twice
  window.__mekongReveal = true;

  var CSS = `/* ===== Scroll reveal: paste at the END of style.css ===== */
/* Uses the separate "translate" property, so it never fights the hover transforms on cards/buttons */
.reveal-on .rv {
  opacity: 0;
  translate: 0 32px;
  transition: opacity .7s ease, translate .7s cubic-bezier(.2, .7, .2, 1);
  transition-delay: var(--rv-delay, 0ms);
}
.reveal-on .rv.in-view {
  opacity: 1;
  translate: 0 0;
}
/* Slide in from the sides for the hero */
.reveal-on .hero-section .left-con.rv { translate: -40px 0; }
.reveal-on .hero-section img.rv { translate: 40px 0; }
.reveal-on .hero-section .rv.in-view { translate: 0 0; }
/* Product-card tilt-free zoom-in */
.reveal-on .box-list.rv { translate: 0 40px; scale: .96; transition: opacity .7s ease, translate .7s cubic-bezier(.2,.7,.2,1), scale .7s ease, box-shadow .25s, transform .25s, border-color .25s; transition-delay: var(--rv-delay, 0ms), var(--rv-delay, 0ms), var(--rv-delay, 0ms), 0ms, 0ms, 0ms; }
.reveal-on .box-list.rv.in-view { scale: 1; }

@media (prefers-reduced-motion: reduce) {
  .reveal-on .rv, .reveal-on .rv.in-view { opacity: 1; translate: 0 0; scale: 1; transition: none; }
}

/* ===== Scroll progress bar at the top of the page ===== */
.scroll-progress {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 300;
  width: 100%;
  height: 4px;
  background: linear-gradient(90deg, #A855F7, #7C3AED);
  transform: scaleX(0);
  transform-origin: left;
  pointer-events: none;
}
/* Header gets a soft shadow once you scroll */
header.scrolled { box-shadow: 0 6px 24px rgba(124, 58, 237, 0.18); }

/* ===== Nav underline stays on the page you are on (index, about, products, contact) ===== */
header nav a[aria-current="page"] { color: #7C3AED; }
header nav a[aria-current="page"]::after,
header nav a:focus-visible::after { width: 100%; }
@media (max-width: 900px) {
  header nav a[aria-current="page"] { border-left: 4px solid #7C3AED; padding-left: 12px; }
}

/* make sure the current-page underline wins over page styles */
header nav a[aria-current="page"]::after { width: 100% !important; }
`;

  function norm(p) {
    return (p || "").replace(/index\.html$/, "").replace(/\.html$/, "").replace(/\/+$/, "").toLowerCase();
  }

  function init() {
    var st = document.createElement("style");
    st.id = "mekong-reveal-css";
    st.textContent = CSS;
    document.head.appendChild(st);

    // 1) Progress bar
    // Always use this one bar; hide any older .progress bar so there is never a double or an invisible one
    var old = document.querySelector(".progress");
    if (old) old.style.display = "none";
    var bar = document.createElement("div"), own = true;
    bar.className = "scroll-progress";
    bar.setAttribute("aria-hidden", "true");
    document.body.appendChild(bar);
    var hdr = document.querySelector("header");
    function onScroll() {
      var h = document.documentElement, max = h.scrollHeight - h.clientHeight;
      if (own) bar.style.transform = "scaleX(" + (max > 0 ? Math.min(window.scrollY / max, 1) : 0) + ")";
      if (hdr) hdr.classList.toggle("scrolled", window.scrollY > 10);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();

    // 2) Underline stays on the page you are on (works for "/", "/index.html", "/about", "/about.html")
    var here = norm(location.pathname);
    document.querySelectorAll("header nav a").forEach(function (a) {
      if (norm(a.pathname) === here) a.setAttribute("aria-current", "page");
    });

    // 3) Scroll reveal
    if (!("IntersectionObserver" in window)) return;
    var sel = [
      ".hero-section .left-con", ".hero-section > img",
      ".container-products", "#trending", ".picks-head", ".box-list",
      ".container-growing > h3", ".container-growing > p", ".btn-growing",
      ".container-total", ".container-growing-bottom", ".containter-last",
      ".toolbar", ".filter-chips", ".main-card"
    ].join(",");
    var items = document.querySelectorAll(sel);
    document.documentElement.classList.add("reveal-on");
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in-view"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    var mo = new MutationObserver(function (list) {
      list.forEach(function (m) {
        var el = m.target, hidden = el.classList.contains("is-hidden");
        if (el._was && !hidden) el.classList.add("in-view");
        el._was = hidden;
      });
    });
    items.forEach(function (el, i) {
      el.classList.add("rv");
      el._was = el.classList.contains("is-hidden");
      if (el.classList.contains("box-list") || el.classList.contains("main-card"))
        el.style.setProperty("--rv-delay", (i % 4) * 90 + "ms");
      io.observe(el);
      mo.observe(el, { attributes: true, attributeFilter: ["class"] });
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();