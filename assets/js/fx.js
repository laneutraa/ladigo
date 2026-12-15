/* LaDigo motion and hover effects. Our own code, no libraries.
   Phones get scroll reveals and tap ripples; mouse users also get tilt, glow,
   magnetic buttons and sparkles near the mouse. Reduced-motion turns it all off. */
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

  /* ---------- Digi's eyes and expressions ---------- */
  var lookX = 0, lookY = 0, lookRaf = 0, moodTimer = 0, homeTimer = 0;
  function lookNow() {
    lookRaf = 0;
    var fs = document.querySelectorAll("svg.face");
    for (var i = 0; i < fs.length; i++) {
      var f = fs[i], p = f.querySelector(".pupils"), r = f.getBoundingClientRect();
      if (!p || !r.width) continue;
      var dx = lookX - (r.left + r.width / 2), dy = lookY - (r.top + r.height * 0.45);
      var d = Math.sqrt(dx * dx + dy * dy) || 1, k = Math.min(1, d / 160);
      p.style.transform = "translate(" + (dx / d * 1.3 * k).toFixed(2) + "px," + (dy / d * 1.1 * k).toFixed(2) + "px)";
    }
  }
  function look(x, y) { lookX = x; lookY = y; if (!lookRaf) lookRaf = requestAnimationFrame(lookNow); }
  function lookHome() {
    var ps = document.querySelectorAll("svg.face .pupils");
    for (var i = 0; i < ps.length; i++) ps[i].style.transform = "";
  }
  function mood(m) {
    var fs = document.querySelectorAll("svg.face");
    for (var i = 0; i < fs.length; i++) fs[i].setAttribute("data-mood", m);
  }
  var MOODS = ["happy", "wink", "wow"], lastMood = "";
  document.addEventListener("click", function (e) {
    var t = e.target && e.target.closest ? e.target.closest("a, button, summary, [role=button]") : null;
    if (!t) return;
    var m = MOODS[(Math.random() * MOODS.length) | 0];
    if (m === lastMood) m = MOODS[(MOODS.indexOf(m) + 1) % MOODS.length];
    lastMood = m; mood(m);
    clearTimeout(moodTimer);
    moodTimer = setTimeout(function () { mood("normal"); }, 1200);
  }, true);
  /* on phones the eyes turn toward the tap, then look ahead again */
  document.addEventListener("pointerdown", function (e) {
    if (e.pointerType === "mouse") return;
    look(e.clientX, e.clientY);
    clearTimeout(homeTimer);
    homeTimer = setTimeout(lookHome, 1600);
  }, { passive: true });

  /* ---------- mouse-only effects ---------- */
  if (fine) {
    var mx = -100, my = -100, tiltEl = null, magEl = null;
    var stage = document.querySelector(".phone-stage");

    /* small sparkles near the pointer: a few at a time, each removed when its animation ends */
    var COLORS = ["coral", "amber", "pink", "teal"], alive = 0, lastX = -999, lastY = -999, lastT = 0;
    function spark(x, y, spread) {
      if (alive > 22) return;
      var s = document.createElement("span"), size = 6 + Math.random() * 8;
      s.className = "fx-spark"; s.setAttribute("aria-hidden", "true");
      s.style.left = (x - size / 2) + "px"; s.style.top = (y - size / 2) + "px";
      s.style.width = s.style.height = size.toFixed(1) + "px";
      s.style.setProperty("--dx", ((Math.random() - 0.5) * spread).toFixed(1) + "px");
      s.style.setProperty("--dy", (8 + Math.random() * spread * 0.7).toFixed(1) + "px");
      s.style.setProperty("--c", "var(--" + COLORS[(Math.random() * COLORS.length) | 0] + ")");
      alive++;
      s.addEventListener("animationend", function () { s.remove(); alive--; });
      document.body.appendChild(s);
    }

    function resetTilt(el) {
      el.style.transform = ""; el.style.removeProperty("--mx"); el.style.removeProperty("--my");
      el.classList.remove("tilting");
    }
    function resetMag(el) { el.style.translate = ""; }

    document.addEventListener("pointermove", function (e) {
      if (e.pointerType && e.pointerType !== "mouse") return;
      mx = e.clientX; my = e.clientY;
      look(mx, my);
      var now = e.timeStamp || Date.now();
      if (now - lastT > 30 && Math.abs(mx - lastX) + Math.abs(my - lastY) > 16) {
        spark(mx, my, 40); lastX = mx; lastY = my; lastT = now;
      }

      var t = e.target.closest ? e.target : null;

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

    document.addEventListener("pointerdown", function (e) {
      if (e.pointerType && e.pointerType !== "mouse") return;
      for (var i = 0; i < 6; i++) spark(e.clientX, e.clientY, 70);
    }, { passive: true });
  }

  function boot() {
    scan(); onScroll();
    booted = true;
  }
  document.addEventListener("ladigo:lang", function () { if (booted) scan(); });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
