/* LaDigo colour themes: sets the saved theme before the page draws, then adds a picker to the header. */
(function () {
  var THEMES = [
    { id: "sunset", ta: "சூரியன்", en: "Sunset", sw: ["#ff5a36", "#ffc23d", "#17132e"] },
    { id: "ocean", ta: "கடல்", en: "Ocean", sw: ["#2563eb", "#06b6d4", "#0f1e3d"] },
    { id: "forest", ta: "பசுமை", en: "Forest", sw: ["#16a34a", "#eab308", "#10261a"] },
    { id: "royal", ta: "ராஜ ஊதா", en: "Royal purple", sw: ["#7c3aed", "#ec4899", "#1e1238"] },
    { id: "night", ta: "இரவு (dark, இயல்பு)", en: "Night (dark, default)", sw: ["#0f0d1f", "#ec4b25", "#ffc23d"] }
  ];
  var KEY = "ladigo-theme", root = document.documentElement;
  function valid(id) { for (var i = 0; i < THEMES.length; i++) if (THEMES[i].id === id) return true; return false; }
  function apply(id) {
    if (id === "sunset") root.removeAttribute("data-theme"); else root.setAttribute("data-theme", id);
  }
  var cur = null;
  try { cur = new URLSearchParams(location.search).get("theme"); } catch (e) {}
  if (valid(cur)) { try { localStorage.setItem(KEY, cur); } catch (e) {} }
  else { try { cur = localStorage.getItem(KEY); } catch (e) {} }
  if (!valid(cur)) cur = "night"; /* Night (dark) is the default; a visitor's own choice still wins */
  apply(cur);

  function lang() { return root.lang === "en" ? "en" : "ta"; }
  var T = { ta: { btn: "நிறம் மாற்ற", head: "வண்ண theme" }, en: { btn: "Change colours", head: "Colour theme" } };

  /* the header is rebuilt when the language changes, so the picker is made once and put back each time */
  var wrap, btn, pop, head, items;
  function make() {
    wrap = document.createElement("div"); wrap.className = "theme-wrap";
    btn = document.createElement("button"); btn.type = "button"; btn.className = "theme-btn";
    btn.setAttribute("aria-haspopup", "true"); btn.setAttribute("aria-expanded", "false"); btn.setAttribute("aria-controls", "theme-pop");
    btn.innerHTML = '<span aria-hidden="true"></span>';
    pop = document.createElement("div"); pop.className = "theme-pop"; pop.hidden = true; pop.id = "theme-pop";
    head = document.createElement("p"); pop.appendChild(head);
    items = THEMES.map(function (t) {
      var b = document.createElement("button"); b.type = "button"; b.dataset.theme = t.id;
      var i = document.createElement("i"); i.setAttribute("aria-hidden", "true");
      i.style.background = "conic-gradient(" + t.sw[0] + " 0 40%, " + t.sw[1] + " 0 70%, " + t.sw[2] + " 0)";
      b.appendChild(i); b.appendChild(document.createElement("span"));
      b.addEventListener("click", function () {
        cur = t.id; apply(cur);
        try { localStorage.setItem(KEY, cur); } catch (e) {}
        mark(); close(); btn.focus();
      });
      pop.appendChild(b); return b;
    });
    btn.addEventListener("click", function () { if (pop.hidden) open(); else close(); });
    document.addEventListener("click", function (e) { if (!wrap.contains(e.target)) close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !pop.hidden) { close(); btn.focus(); } });
    wrap.appendChild(btn); wrap.appendChild(pop);
  }
  function label() {
    var L = lang();
    btn.setAttribute("aria-label", T[L].btn); btn.title = T[L].btn; head.textContent = T[L].head;
    items.forEach(function (b, n) { b.lastChild.textContent = THEMES[n][L]; });
  }
  function mark() { items.forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.theme === cur)); }); }
  function open() { pop.hidden = false; btn.setAttribute("aria-expanded", "true"); }
  function close() { pop.hidden = true; btn.setAttribute("aria-expanded", "false"); }
  function place() {
    var nav = document.querySelector(".site-header .nav");
    if (!nav) return;
    if (!wrap) make();
    if (!nav.contains(wrap)) {
      close();
      var langBtn = nav.querySelector(".lang-btn");
      if (langBtn) nav.insertBefore(wrap, langBtn); else nav.appendChild(wrap);
    }
    label(); mark();
  }
  document.addEventListener("ladigo:lang", place);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", place); else place();
})();
