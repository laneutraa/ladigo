/* LaDigo motion and hover effects. Our own code, no libraries.
   Phones get scroll reveals and tap ripples; mouse users also get tilt, glow,
   magnetic buttons and a trailing cursor ring. Reduced-motion turns it all off. */
(function () {
  "use strict";
  var root = document.documentElement;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia && matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (reduce || !("IntersectionObserver" in window)) return;
  root.classList.add("fx");
  if (fine) root.classList.add("fx-fine");

  var booted = false;
  var REVEAL = [
    "main .eyebrow", "main h2", "main .lead", ".split > div", ".card", ".plan", ".addon",
    ".service-row", ".feature", ".founder", ".founder-pic", ".cta", ".faq details",
    ".contact-card", ".project", ".review", ".sub-h", ".chips > *", ".quote", "form"
  ].join(",");
  var TILT = ".card, .plan, .addon, .project, .review, .contact-card, .founder-pic";

  /* ---------- split a heading into word spans (whole words: safe for Tamil) ---------- */
  function splitWords(el) {
    if (el.querySelector(".w")) return;
    var i = 0;
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var parts = n.nodeValue.split(/(\s+)/), frag = document.createDocumentFragment();
          parts.forEach(function (p) {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(p)); return; }
            var s = document.createElement("span");
            s.className = "w"; s.style.setProperty("--i", i++); s.textContent = p;
            frag.appendChild(s);
          });
          n.parentNode.replaceChild(frag, n);
        } else if (n.nodeType === 1 && !n.classList.contains("w")) walk(n);
      });
    })(el);
    el.classList.add("words");
  }

  /* ---------- scroll reveal ---------- */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });

  function inView(el) {
    var r = el.getBoundingClientRect();
    return r.top < innerHeight && r.bottom > 0;
  }

  function scan() {
    document.querySelectorAll(".hero h1, .page-hero h1").forEach(function (h) {
      splitWords(h); h.classList.add("in");
    });
    document.querySelectorAll("main h2").forEach(function (h) {
      if (h.textContent.length < 160) splitWords(h);
    });
    document.querySelectorAll(REVEAL).forEach(function (el) {
      if (el.closest(".hero, .page-hero, .digi")) return;
      if (el.classList.contains("rv")) return;
      var p = el.parentElement, idx = p ? Array.prototype.indexOf.call(p.children, el) : 0;
      el.style.setProperty("--d", Math.min(idx, 5) * 80 + "ms");
      el.classList.add("rv");
      if (booted && inView(el)) el.classList.add("in");
      else io.observe(el);
    });
  }

  /* ---------- scroll progress bar ---------- */
  var bar = document.createElement("div");
  bar.className = "fx-progress"; bar.setAttribute("aria-hidden", "true");
  document.body.appendChild(bar);
  var ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      var h = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = "scaleX(" + (h > 0 ? Math.min(1, scrollY / h) : 0) + ")";
      ticking = false;
    });
  }
  addEventListener("scroll", onScroll, { passive: true });

  /* ---------- tap / click ripple on buttons (works on touch too) ---------- */
  document.addEventListener("pointerdown", function (e) {
    var b = e.target.closest && e.target.closest(".btn, .chip-btn, .digi-chips button");
    if (!b) return;
    var r = b.getBoundingClientRect(), s = document.createElement("span"), d = Math.max(r.width, r.height) * 2;
    s.className = "fx-ripple";
    s.style.cssText = "width:" + d + "px;height:" + d + "px;left:" + (e.clientX - r.left - d / 2) + "px;top:" + (e.clientY - r.top - d / 2) + "px";
    b.appendChild(s);
    setTimeout(function () { s.remove(); }, 650);
  }, { passive: true });

  /* ---------- mouse-only effects ---------- */
  if (fine) {
    var ring = document.createElement("div"), dot = document.createElement("div");
    ring.className = "fx-ring"; dot.className = "fx-dot";
    ring.setAttribute("aria-hidden", "true"); dot.setAttribute("aria-hidden", "true");
    document.body.appendChild(ring); document.body.appendChild(dot);
    var mx = -100, my = -100, rx = -100, ry = -100, tiltEl = null, magEl = null, raf = 0;
    var stage = document.querySelector(".phone-stage");

    function loop() {
      rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
      ring.style.transform = "translate(" + (rx - 18) + "px," + (ry - 18) + "px)";
      raf = Math.abs(mx - rx) + Math.abs(my - ry) > 0.4 ? requestAnimationFrame(loop) : 0;
    }

    function resetTilt(el) {
      el.style.transform = ""; el.style.removeProperty("--mx"); el.style.removeProperty("--my");
      el.classList.remove("tilting");
    }
    function resetMag(el) { el.style.translate = ""; }

    document.addEventListener("pointermove", function (e) {
      if (e.pointerType && e.pointerType !== "mouse") return;
      mx = e.clientX; my = e.clientY;
      dot.style.transform = "translate(" + (mx - 3) + "px," + (my - 3) + "px)";
      root.classList.add("fx-cursor-on");
      if (!raf) raf = requestAnimationFrame(loop);

      var t = e.target.closest ? e.target : null;
      ring.classList.toggle("big", !!(t && t.closest("a, button, summary, select, input, textarea, label")));

      var c = t && t.closest(TILT);
      if (c && (c.closest(".digi") || !c.offsetWidth)) c = null;
      if (tiltEl && tiltEl !== c) resetTilt(tiltEl);
      tiltEl = c;
      if (c) {
        var r = c.getBoundingClientRect(), px = (mx - r.left) / r.width, py = (my - r.top) / r.height;
        var k = r.width > 420 ? 3 : 6;
        c.classList.add("tilting");
        c.style.transform = "perspective(900px) rotateX(" + ((0.5 - py) * k).toFixed(2) + "deg) rotateY(" + ((px - 0.5) * k).toFixed(2) + "deg) translateY(-4px)";
        c.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
        c.style.setProperty("--my", (py * 100).toFixed(1) + "%");
      }

      var b = t && t.closest(".btn");
      if (b && (b.closest(".digi") || !b.offsetWidth)) b = null;
      if (magEl && magEl !== b) resetMag(magEl);
      magEl = b;
      if (b) {
        var br = b.getBoundingClientRect();
        var dx = (mx - (br.left + br.width / 2)) / br.width, dy = (my - (br.top + br.height / 2)) / br.height;
        b.style.translate = (dx * 10).toFixed(1) + "px " + (dy * 8).toFixed(1) + "px";
      }

      if (stage) {
        var cx = mx / innerWidth - 0.5, cy = my / innerHeight - 0.5;
        stage.style.setProperty("--px", cx.toFixed(3));
        stage.style.setProperty("--py", cy.toFixed(3));
      }
    }, { passive: true });

    document.addEventListener("pointerleave", function () { root.classList.remove("fx-cursor-on"); });
    document.addEventListener("mouseout", function (e) { if (!e.relatedTarget) root.classList.remove("fx-cursor-on"); });
    document.addEventListener("pointerdown", function () { ring.classList.add("press"); }, { passive: true });
    document.addEventListener("pointerup", function () { ring.classList.remove("press"); }, { passive: true });
  }

  function boot() {
    scan(); onScroll();
    booted = true;
  }
  document.addEventListener("ladigo:lang", function () { if (booted) scan(); });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
