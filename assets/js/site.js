/* LaDigo: shared header, footer, language switch, plans and contact form. */
(function () {
  "use strict";
  var C = window.LADIGO;
  var EN = window.LADIGO_EN || {};

  /* ---------- language ---------- */
  var KEY = "ladigo-lang";
  function readLang() {
    var q = new URLSearchParams(location.search).get("lang");
    if (q === "en" || q === "ta") { try { localStorage.setItem(KEY, q); } catch (e) {} return q; }
    try { var s = localStorage.getItem(KEY); if (s === "en" || s === "ta") return s; } catch (e) {}
    return "ta"; // Tamil is the default for now
  }
  var lang = readLang();
  function t(o) { return o ? (o[lang] || o.en || "") : ""; }
  function L(ta, en) { return lang === "ta" ? ta : en; }
  function rupees(n) { return "₹" + Number(n).toLocaleString("en-IN"); }

  /* ---------- icons ---------- */
  var I = {
    reel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M3 8h18M8 3l3 5M14 3l3 5"/><path d="M10 12v5l4-2.5z" fill="currentColor"/></svg>',
    social: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12"/></svg>',
    map: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>',
    ads: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11v2a1 1 0 0 0 1 1h3l6 4V6L7 10H4a1 1 0 0 0-1 1z"/><path d="M17 9a4 4 0 0 1 0 6M19.5 6.5a8 8 0 0 1 0 11"/></svg>',
    growth: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/></svg>',
    tamil: '<svg viewBox="0 0 24 24"><text x="12" y="17" text-anchor="middle" font-size="15" font-weight="700" fill="currentColor" font-family="Noto Sans Tamil, sans-serif">அ</text></svg>',
    shop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l1.5-5h15L21 9"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M5 12v8h14v-8M10 20v-5h4v5"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>',
    rupee: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 4h12M6 9h12M9 4c6 0 6 10 0 10H6l8 7"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    report: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
    insta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2c0 1.3.9 2.5 1 2.7.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>',
    web: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 9h20M6 6.5h.01M9 6.5h.01"/><path d="m9 13-2 2 2 2M15 13l2 2-2 2"/></svg>',
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="14" rx="2"/><path d="M8 21h8M12 17v4"/><path d="M7 8h4M7 11h7M15 8h2"/></svg>',
    ai: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.8 4.6L18.5 9.5l-4.7 1.9L12 16l-1.8-4.6L5.5 9.5l4.7-1.9z"/><path d="M19 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8zM5 16l.6 1.4L7 18l-1.4.6L5 20l-.6-1.4L3 18l1.4-.6z"/></svg>',
    seo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m20 20-4.8-4.8"/><path d="M7.5 12.5l2-2 1.5 1.5 2.5-3"/></svg>',
    brand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17l-5.9 3 1.2-6.5L2.5 8.9 9.1 8z"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>'
  };
  window.LADIGO_ICONS = I;

  var LOGO = '<svg viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="14" fill="#17132e"/><path d="M13 12v24h10" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M26 30l6-6 4 4 6-8" stroke="#ff5a36" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="42" cy="20" r="3" fill="#ffc23d"/></svg>';

  /* ---------- header and footer ---------- */
  var page = document.body.getAttribute("data-page") || "home";
  var NAV = [
    { id: "home", href: "index.html", ta: "முகப்பு", en: "Home" },
    { id: "services", href: "services.html", ta: "சேவைகள்", en: "Services" },
    { id: "pricing", href: "pricing.html", ta: "விலை", en: "Pricing" },
    { id: "about", href: "about.html", ta: "எங்களைப் பற்றி", en: "About us" },
    { id: "contact", href: "contact.html", ta: "தொடர்பு", en: "Contact" }
  ];

  function renderHeader() {
    var h = document.getElementById("site-header");
    if (!h) return;
    var links = NAV.map(function (n) {
      return '<li><a href="' + n.href + '"' + (n.id === page ? ' aria-current="page"' : "") + ">" + n[lang] + "</a></li>";
    }).join("");
    h.className = "site-header";
    h.innerHTML =
      '<div class="wrap nav">' +
        '<a class="logo" href="index.html" aria-label="LaDigo">' + LOGO +
          '<span>LaDigo<small>' + L("உங்கள் கடைக்கான Digital Marketing", "Digital marketing for your shop") + "</small></span></a>" +
        '<button class="menu-toggle" aria-expanded="false" aria-controls="main-menu" aria-label="' + L("பட்டியல்", "Menu") + '">' + I.menu + "</button>" +
        '<ul class="menu" id="main-menu">' + links + "</ul>" +
        '<button class="lang-btn" id="lang-btn" lang="' + (lang === "ta" ? "en" : "ta") + '" aria-label="' + L("View in English", "தமிழில் பார்க்க") + '">' + (lang === "ta" ? "English" : "தமிழ்") + "</button>" +
        '<a class="btn btn-primary nav-cta" href="contact.html">' + L("பேசலாமா?", "Let's talk") + "</a>" +
      "</div>";
    var tog = h.querySelector(".menu-toggle"), menu = h.querySelector(".menu");
    tog.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      tog.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.getElementById("lang-btn").addEventListener("click", function () { setLang(lang === "ta" ? "en" : "ta"); });
  }

  function renderFooter() {
    var f = document.getElementById("site-footer");
    if (!f) return;
    var contact = '<li><a href="' + C.instagram + '" target="_blank" rel="noopener">Instagram: @' + C.instagramHandle + "</a></li>";
    if (C.whatsapp) contact += '<li><a href="https://wa.me/' + C.whatsapp + '" target="_blank" rel="noopener">WhatsApp</a></li>';
    if (C.phone) contact += '<li><a href="tel:' + C.phone.replace(/\s/g, "") + '">' + C.phone + "</a></li>";
    if (C.email) contact += '<li><a href="mailto:' + C.email + '">' + C.email + "</a></li>";
    contact += "<li>" + t(C.area) + "</li>";
    f.className = "site-footer";
    f.innerHTML =
      '<div class="wrap">' +
        '<div class="foot-grid">' +
          "<div>" +
            '<a class="logo" href="index.html">' + LOGO + "<span>LaDigo<small>" + L("உங்கள் கடைக்கான Digital Marketing", "Digital marketing for your shop") + "</small></span></a>" +
            '<p style="margin-top:14px">' + L("தமிழ்நாட்டின் உள்ளூர் வியாபாரங்களுக்கு reels, posts, Google Maps, website, software. நாங்கள் உருவாக்கி, நடத்தி, வளர்க்கிறோம்.", "Reels, posts, Google Maps, websites and software for local businesses in Tamil Nadu. We build it, run it and help it grow.") + "</p>" +
          "</div>" +
          "<div><h3>" + L("பக்கங்கள்", "Pages") + "</h3><ul>" + NAV.map(function (n) { return '<li><a href="' + n.href + '">' + n[lang] + "</a></li>"; }).join("") + "</ul></div>" +
          "<div><h3>" + L("தொடர்புக்கு", "Get in touch") + "</h3><ul>" + contact + "</ul></div>" +
        "</div>" +
        '<div class="foot-bottom">© ' + new Date().getFullYear() + " LaDigo. " + L("அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.", "All rights reserved.") + "</div>" +
      "</div>";
  }

  /* ---------- static text: Tamil is in the HTML, English comes from i18n.js ---------- */
  function applyText() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      if (el.dataset.ta === undefined) el.dataset.ta = el.innerHTML;
      var k = el.getAttribute("data-i18n");
      el.innerHTML = lang === "ta" ? el.dataset.ta : (EN[k] !== undefined ? EN[k] : el.dataset.ta);
    });
    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(",").forEach(function (pair) {
        var p = pair.split(":"), attr = p[0].trim(), k = p[1].trim();
        var store = "ta" + attr.replace(/[^a-z]/gi, "");
        if (el.dataset[store] === undefined) el.dataset[store] = el.getAttribute(attr) || "";
        el.setAttribute(attr, lang === "ta" ? el.dataset[store] : (EN[k] !== undefined ? EN[k] : el.dataset[store]));
      });
    });
    var tt = document.querySelector("title");
    if (tt) {
      if (tt.dataset.ta === undefined) tt.dataset.ta = tt.textContent;
      var pk = "title." + page;
      tt.textContent = lang === "ta" ? tt.dataset.ta : (EN[pk] || tt.dataset.ta);
    }
    document.querySelectorAll("[data-icon]").forEach(function (el) {
      if (!el.firstElementChild) el.innerHTML = I[el.getAttribute("data-icon")] || "";
    });
    document.querySelectorAll("[data-ig]").forEach(function (a) { a.href = C.instagram; });
    document.querySelectorAll("[data-ig-dm]").forEach(function (a) { a.href = C.instagramDm; });
    document.querySelectorAll("[data-wa]").forEach(function (a) {
      if (C.whatsapp) a.href = "https://wa.me/" + C.whatsapp; else a.hidden = true;
    });
  }

  /* ---------- plans ---------- */
  function renderPlans() {
    var box = document.getElementById("plans");
    if (box) {
      box.innerHTML = C.plans.map(function (p) {
        return '<article class="plan' + (p.popular ? " popular" : "") + '">' +
          (p.popular ? '<span class="badge">' + L("அதிகம் தேர்வு செய்யப்படுவது", "Most chosen") + "</span>" : "") +
          "<h3>" + t(p.name) + "</h3>" +
          '<p class="for">' + t(p.for) + "</p>" +
          '<div class="price">' + rupees(p.price) + " <span>/ " + L("மாதம்", "month") + "</span></div>" +
          "<ul>" + p.features[lang].map(function (f) { return "<li>" + f + "</li>"; }).join("") + "</ul>" +
          '<a class="btn ' + (p.popular ? "btn-primary" : "btn-ghost") + '" href="contact.html?plan=' + p.id + '">' + L("இந்த plan-ஐத் தொடங்க", "Start this plan") + "</a>" +
        "</article>";
      }).join("");
    }
    var ad = document.getElementById("addons");
    if (ad) {
      ad.innerHTML = C.addons.map(function (a) {
        return '<div class="addon"><h3>' + t(a.name) + '</h3><div class="amt">' + rupees(a.price) + " <span>" + t(a.unit) + "</span></div><p>" + t(a.note) + "</p></div>";
      }).join("");
    }
    var mini = document.getElementById("plans-mini");
    if (mini) {
      mini.innerHTML = C.plans.map(function (p) {
        return '<div class="card center"><h3>' + t(p.name) + '</h3><div class="price" style="font-size:1.8rem;font-weight:800;color:var(--ink)">' + rupees(p.price) +
          ' <span style="font-size:.9rem;color:var(--muted);font-weight:500">/ ' + L("மாதம்", "month") + "</span></div><p>" + t(p.for) + "</p></div>";
      }).join("");
    }
  }

  /* ---------- websites, software and care plans (pricing page) ---------- */
  function oneTime(p) {
    return p.from ? L(rupees(p.price) + " முதல்", "From " + rupees(p.price)) : rupees(p.price);
  }
  function card(p, priceHtml, btn) {
    return '<article class="plan' + (p.popular ? " popular" : "") + '">' +
      (p.popular ? '<span class="badge">' + L("அதிகம் தேர்வு செய்யப்படுவது", "Most chosen") + "</span>" : "") +
      "<h3>" + t(p.name) + "</h3>" +
      '<p class="for">' + t(p.for) + "</p>" +
      '<div class="price">' + priceHtml + "</div>" +
      "<ul>" + p.features[lang].map(function (f) { return "<li>" + f + "</li>"; }).join("") + "</ul>" +
      '<a class="btn ' + (p.popular ? "btn-primary" : "btn-ghost") + '" href="contact.html?plan=' + p.id + '">' + btn + "</a>" +
    "</article>";
  }
  function renderWeb() {
    var w = document.getElementById("web-packages");
    if (w && C.webPackages) {
      w.innerHTML = C.webPackages.map(function (p) {
        var amt = p.from ? L(rupees(p.price) + " <span>முதல்</span>", "<span>From</span> " + rupees(p.price)) : rupees(p.price);
        return card(p, amt + ' <span class="unit">' + L("ஒருமுறைக் கட்டணம்", "one-time fee") + "</span>", L("இதைப் பற்றிக் கேட்க", "Ask about this"));
      }).join("");
    }
    var wa = document.getElementById("web-addons");
    if (wa && C.webAddons) {
      wa.innerHTML = C.webAddons.map(function (a) {
        return '<div class="addon"><h3>' + t(a.name) + '</h3><div class="amt">' + rupees(a.price) + " <span>" + t(a.unit) + "</span></div><p>" + t(a.note) + "</p></div>";
      }).join("");
    }
    var m = document.getElementById("maintenance");
    if (m && C.maintenance) {
      m.innerHTML = C.maintenance.map(function (p) {
        return card(p, rupees(p.price) + " <span>/ " + L("மாதம்", "month") + "</span>", L("இந்த plan வேண்டும்", "Choose this plan"));
      }).join("");
    }
  }

  /* ---------- real projects and reviews (home page; hidden while empty) ---------- */
  function esc(s) { return String(s || "").replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function renderProof() {
    var ps = document.getElementById("projects-sec"), pl = document.getElementById("projects");
    if (ps && pl) {
      var P = C.projects || [];
      ps.hidden = !P.length;
      pl.innerHTML = P.map(function (p) {
        return '<div class="card project">' +
          (p.image ? '<img src="' + esc(p.image) + '" alt="' + esc(t(p.title)) + '" loading="lazy">' : "") +
          "<h3>" + esc(t(p.title)) + "</h3>" + (p.type ? "<p>" + esc(t(p.type)) + "</p>" : "") +
          (p.link ? '<a class="more" href="' + esc(p.link) + '" target="_blank" rel="noopener">' + L("பார்க்க →", "View →") + "</a>" : "") +
        "</div>";
      }).join("");
    }
    var rs = document.getElementById("reviews-sec"), rl = document.getElementById("reviews");
    if (rs && rl) {
      var V = C.reviews || [];
      rs.hidden = !V.length;
      rl.innerHTML = V.map(function (r) {
        return '<figure class="card review"><blockquote>"' + esc(t(r.text)) + '"</blockquote><figcaption><b>' + esc(r.name) + "</b>" +
          (r.shop ? "<span>" + esc(t(r.shop)) + "</span>" : "") + "</figcaption></figure>";
      }).join("");
    }
  }

  /* ---------- the person behind LaDigo (about page) ---------- */
  function renderFounder() {
    if (!C.founder) return;
    var name = t(C.founder.name);
    document.querySelectorAll("[data-founder]").forEach(function (el) { el.textContent = name; });
    var pic = document.getElementById("founder-pic");
    if (pic) {
      pic.innerHTML = C.founder.photo ? '<img src="' + esc(C.founder.photo) + '" alt="' + esc(name) + '">'
        : '<span aria-hidden="true">' + L("மூ", "M") + "</span>";
    }
  }

  /* ---------- contact page ---------- */
  function renderContact() {
    var cards = document.getElementById("contact-cards");
    if (cards) {
      var html = '<a class="contact-card" href="' + C.instagram + '" target="_blank" rel="noopener"><span class="icon i-coral">' + I.insta + "</span><div><b>Instagram</b><span>@" + C.instagramHandle + "</span></div></a>";
      if (C.whatsapp) html += '<a class="contact-card" href="https://wa.me/' + C.whatsapp + '" target="_blank" rel="noopener"><span class="icon i-teal">' + I.whatsapp + "</span><div><b>WhatsApp</b><span>" + (C.whatsappDisplay || "+" + C.whatsapp) + "</span></div></a>";
      if (C.phone) html += '<a class="contact-card" href="tel:' + C.phone.replace(/\s/g, "") + '"><span class="icon i-amber">' + I.phone + "</span><div><b>" + L("அழைக்க", "Call") + "</b><span>" + C.phone + "</span></div></a>";
      if (C.email) html += '<a class="contact-card" href="mailto:' + C.email + '"><span class="icon i-ink">' + I.mail + "</span><div><b>" + L("மின்னஞ்சல்", "E-mail") + "</b><span>" + C.email + "</span></div></a>";
      html += '<div class="contact-card"><span class="icon i-amber">' + I.pin + "</span><div><b>" + L("நாங்கள் சேவை செய்யும் இடம்", "Where we work") + "</b><span>" + t(C.area) + "</span></div></div>";
      cards.innerHTML = html;
    }
    var sel = document.getElementById("f-plan");
    if (sel) {
      var cur = sel.value || new URLSearchParams(location.search).get("plan") || "";
      sel.innerHTML = '<option value="">' + L("இன்னும் முடிவு செய்யவில்லை", "Not sure yet") + "</option>" +
        C.plans.map(function (p) { return '<option value="' + p.id + '">' + t(p.name) + " (" + rupees(p.price) + " / " + L("மாதம்", "month") + ")</option>"; }).join("") +
        '<option value="oneoff">' + L("ஒருமுறை சேவை மட்டும்", "A one-off service only") + "</option>" +
        (C.webPackages || []).map(function (p) { return '<option value="' + p.id + '">' + t(p.name) + " (" + oneTime(p) + ")</option>"; }).join("") +
        (C.maintenance || []).map(function (p) { return '<option value="' + p.id + '">' + L("Website பராமரிப்பு: ", "Website care: ") + t(p.name) + " (" + rupees(p.price) + " / " + L("மாதம்", "month") + ")</option>"; }).join("");
      sel.value = cur;
    }
  }

  function bindContactForm() {
    var form = document.getElementById("enquiry");
    if (!form || form.dataset.bound) return;
    form.dataset.bound = "1";
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var v = function (id) { return (document.getElementById(id).value || "").trim(); };
      var planSel = document.getElementById("f-plan");
      var planText = planSel.options[planSel.selectedIndex] ? planSel.options[planSel.selectedIndex].text : "";
      var text = L("வணக்கம் LaDigo!", "Hello LaDigo!") + "\n" +
        L("பெயர்", "Name") + ": " + v("f-name") + "\n" +
        L("கடை", "Shop") + ": " + v("f-shop") + "\n" +
        L("ஊர்", "Town") + ": " + v("f-town") + "\n" +
        L("கடை வகை", "Type of shop") + ": " + v("f-type") + "\n" +
        L("Plan", "Plan") + ": " + planText + "\n" +
        (v("f-msg") ? L("செய்தி", "Message") + ": " + v("f-msg") : "");
      var status = document.getElementById("form-status");
      if (C.whatsapp) {
        window.open("https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent(text), "_blank", "noopener");
        status.textContent = L("WhatsApp திறக்கிறது. Send அழுத்துங்கள்.", "Opening WhatsApp. Press Send there.");
        return;
      }
      var done = function () {
        status.textContent = L("உங்கள் செய்தி copy ஆனது. Instagram-இல் paste செய்து அனுப்புங்கள்.", "Your message is copied. Paste it in Instagram and send it.");
        window.open(C.instagramDm, "_blank", "noopener");
      };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, done);
      else done();
    });
  }

  function renderAll() {
    renderHeader();
    renderFooter();
    applyText();
    renderPlans();
    renderWeb();
    renderProof();
    renderFounder();
    renderContact();
    bindContactForm();
    var note = document.getElementById("form-note");
    if (note && !C.whatsapp) note.textContent = L("\"அனுப்பு\" அழுத்தினால் உங்கள் message தயாராகி Instagram திறக்கும். அங்கே paste செய்து அனுப்புங்கள்.", "When you press Send, your message is copied and Instagram opens. Paste it there and send it.");
    document.dispatchEvent(new CustomEvent("ladigo:lang", { detail: lang }));
  }

  function setLang(l) {
    lang = l;
    try { localStorage.setItem(KEY, l); } catch (e) {}
    var u = new URL(location.href);
    if (u.searchParams.has("lang")) { u.searchParams.set("lang", l); history.replaceState(null, "", u); }
    renderAll();
  }

  window.LADIGO_SITE = {
    lang: function () { return lang; },
    setLang: setLang,
    rupees: rupees,
    t: t
  };

  renderAll();
})();
