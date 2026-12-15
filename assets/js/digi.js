/*
 * Digi, the LaDigo helper.
 * Works like Labi on the LaBio site: it runs fully in the visitor's browser,
 * answers from the list of topics below (no AI service, no key, nothing sent anywhere),
 * understands English, Tamil and Tanglish, can listen (mic) and read answers aloud,
 * and keeps the chat only on the visitor's device.
 * Prices come from config.js, so they always match the Pricing page.
 */
(function () {
  "use strict";
  var C = window.LADIGO, S = window.LADIGO_SITE;
  if (!C || !S) return;
  var STORE = "ladigo-chat";
  var lang = S.lang();
  var speakOn = false;
  var rupees = S.rupees;
  function t(o) { return o[lang] || o.en; }
  function L(ta, en) { return lang === "ta" ? ta : en; }

  /* ---------- mascot ---------- */
  var FACE = '<svg class="face" viewBox="0 0 64 64" data-mood="normal" aria-hidden="true">' +
    '<circle cx="32" cy="32" r="30" fill="#ffe2d3"/>' +
    '<path d="M12 54 Q14 43 32 42 Q50 43 52 54 A30 30 0 0 1 12 54Z" fill="#1fa89a"/>' +
    '<path d="M27 42 L32 49 L37 42Z" fill="#fff"/>' +
    '<rect x="28" y="35" width="8" height="8" rx="3" fill="#a8683f"/>' +
    '<path d="M19 33 Q17 15 32 14 Q47 15 45 33 Q46 41 41 44 L23 44 Q18 41 19 33Z" fill="#2b1a14"/>' +
    '<ellipse cx="32" cy="28.5" rx="10.5" ry="12" fill="#b9784f"/>' +
    '<path d="M21.5 27 Q22 17 32 16.5 Q41 17 42.5 25 Q37 22 33 19 Q29 24 21.5 27Z" fill="#2b1a14"/>' +
    '<path d="M25.5 25.6 Q27.5 24.6 29.5 25.6M34.5 25.6 Q36.5 24.6 38.5 25.6" stroke="#2b1a14" stroke-width="1.1" fill="none" stroke-linecap="round"/>' +
    /* eyes: one group per expression; fx.js moves .pupils toward the pointer and sets data-mood */
    '<g data-m="normal"><g class="blink"><g class="pupils"><ellipse cx="27.6" cy="29" rx="1.4" ry="1.8" fill="#17132e"/><ellipse cx="36.4" cy="29" rx="1.4" ry="1.8" fill="#17132e"/>' +
    '<circle cx="28.1" cy="28.3" r=".45" fill="#fff"/><circle cx="36.9" cy="28.3" r=".45" fill="#fff"/></g></g></g>' +
    '<g data-m="happy" stroke="#17132e" stroke-width="1.4" fill="none" stroke-linecap="round"><path d="M26 29.8 Q27.6 27.4 29.2 29.8M34.8 29.8 Q36.4 27.4 38 29.8"/></g>' +
    '<g data-m="wink"><ellipse cx="27.6" cy="29" rx="1.4" ry="1.8" fill="#17132e"/><path d="M34.8 29.4 Q36.4 30.8 38 29.4" stroke="#17132e" stroke-width="1.4" fill="none" stroke-linecap="round"/></g>' +
    '<g data-m="wow"><circle cx="27.6" cy="29" r="2.1" fill="#17132e"/><circle cx="36.4" cy="29" r="2.1" fill="#17132e"/><circle cx="28.2" cy="28.3" r=".6" fill="#fff"/><circle cx="37" cy="28.3" r=".6" fill="#fff"/></g>' +
    '<circle cx="25.5" cy="33" r="1.8" fill="#ff7a6b" opacity=".35"/><circle cx="38.5" cy="33" r="1.8" fill="#ff7a6b" opacity=".35"/>' +
    '<path data-m="normal" d="M28.6 33.8 Q32 37 35.4 33.8" stroke="#6b2d1d" stroke-width="1.4" fill="#fff" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path data-m="happy wink" d="M27.8 33.2 Q32 39.2 36.2 33.2Z" stroke="#6b2d1d" stroke-width="1.3" fill="#fff" stroke-linejoin="round"/>' +
    '<ellipse data-m="wow" cx="32" cy="35.4" rx="1.7" ry="2.1" fill="#6b2d1d"/>' +
    '<circle cx="32" cy="22.6" r=".9" fill="#ff5a36"/>' +
    '<path d="M19.6 28 Q19 11 32 11 Q45 11 44.4 28" stroke="#17132e" stroke-width="2.2" fill="none"/>' +
    '<rect x="17.4" y="25" width="4.4" height="8" rx="2.2" fill="#ff5a36"/><rect x="42.2" y="25" width="4.4" height="8" rx="2.2" fill="#ff5a36"/>' +
    '<path d="M19.6 32.5 Q20 38.5 26 38" stroke="#17132e" stroke-width="1.6" fill="none" stroke-linecap="round"/>' +
    '<circle cx="26.6" cy="37.9" r="1.5" fill="#17132e"/>' +
    '</svg>';
  var IC = {
    speak: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>',
    clear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/></svg>',
    mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v5"/></svg>'
  };

  /* ---------- knowledge ---------- */
  function planLine(p) { return t(p.name) + ": " + rupees(p.price) + " / " + L("மாதம்", "month"); }
  function planDetail(p) {
    return t(p.name) + " (" + rupees(p.price) + " / " + L("மாதம்", "month") + ")\n" + t(p.for) + "\n• " + p.features[lang].join("\n• ");
  }
  function plan(id) { for (var i = 0; i < C.plans.length; i++) if (C.plans[i].id === id) return C.plans[i]; return C.plans[0]; }
  function addon(id) { for (var i = 0; i < C.addons.length; i++) if (C.addons[i].id === id) return C.addons[i]; return null; }
  function contactText() {
    var parts = ["Instagram: @" + C.instagramHandle];
    if (C.whatsapp) parts.push("WhatsApp: " + (C.whatsappDisplay || "+" + C.whatsapp));
    if (C.phone) parts.push(L("Phone", "Phone") + ": " + C.phone);
    if (C.email) parts.push(L("மின்னஞ்சல்", "E-mail") + ": " + C.email);
    return parts.join("\n");
  }
  var LINK = {
    pricing: { href: "pricing.html", ta: "விலைகளைப் பார்க்க", en: "See prices" },
    services: { href: "services.html", ta: "சேவைகள்", en: "Our services" },
    contact: { href: "contact.html", ta: "தொடர்பு கொள்ள", en: "Contact us" },
    about: { href: "about.html", ta: "எங்களைப் பற்றி", en: "About us" },
    insta: { href: C.instagramDm, ta: "Instagram-இல் message", en: "Message on Instagram", ext: true },
    maps: { href: "services.html#maps", ta: "Google Maps சேவை", en: "Google Maps service" },
    ads: { href: "services.html#ads", ta: "Ads சேவை", en: "Ads service" },
    web: { href: "services.html#web", ta: "Website சேவை", en: "Website service" },
    webprice: { href: "pricing.html#websites", ta: "Website விலைகள்", en: "Website prices" },
    care: { href: "pricing.html#care", ta: "பராமரிப்பு plans", en: "Care plans" },
    soft: { href: "services.html#software", ta: "Software சேவை", en: "Software service" },
    ai: { href: "services.html#ai", ta: "AI சேவை", en: "AI service" },
    seo: { href: "services.html#seo", ta: "SEO சேவை", en: "SEO service" },
    brand: { href: "services.html#brand", ta: "Branding சேவை", en: "Branding service" },
    founder: { href: "about.html#founder-sec", ta: "எங்களைப் பற்றி", en: "About us" }
  };
  function webPrice(p) { return p.from ? L(rupees(p.price) + " முதல்", "from " + rupees(p.price)) : rupees(p.price); }
  function founderName() { return C.founder ? t(C.founder.name) : "Moovendran"; }

  var TOPICS = [
    { id: "enquiry", flow: true, keys: ["enquiry", "enquire", "inquiry", "inquire", "send enquiry", "send an enquiry", "interested", "book", "booking", "quote", "call me", "call back", "callback", "whatsapp enquiry", "enquiry anuppu", "விசாரணை", "விசாரிக்க", "சேர விருப்பம்", "பதிவு"] },
    { id: "greet", keys: ["hi", "hello", "hey", "hai", "vanakkam", "vanakam", "வணக்கம்", "good morning", "good evening"],
      answer: function () { return L("வணக்கம்! நான் டிஜி. LaDigo-வின் plans, விலை, reels, Google Maps, website பற்றி கேளுங்கள்.", "Vanakkam! I'm Digi. Ask me about LaDigo's plans, prices, reels, Google Maps or websites."); } },
    { id: "who", keys: ["who are you", "about", "ladigo", "லாடிகோ", "yaar", "யார்", "company", "agency", "what is"],
      answer: function () { return L("LaDigo தமிழ்நாட்டின் உள்ளூர் கடைகளுக்கான digital marketing சேவை. உங்கள் கடைக்கு வந்து reels shoot செய்து, edit செய்து, Instagram, Facebook, Google Maps-இல் post செய்கிறோம். எல்லாம் தமிழில், WhatsApp வழியாக.", "LaDigo is a digital marketing service for local shops in Tamil Nadu. We come to your shop, shoot reels, edit them and post them on Instagram, Facebook and Google Maps. All in Tamil, over WhatsApp."); },
      links: ["about", "services"] },
    { id: "price", keys: ["price", "prices", "pricing", "cost", "rate", "rates", "fee", "fees", "charge", "charges", "plan", "plans", "package", "packages", "budget", "evlo", "evlavu", "evvalavu", "amount", "விலை", "கட்டணம்", "எவ்வளவு", "திட்ட", "monthly", "month"],
      answer: function () {
        return L("எங்கள் மாத plans:", "Our monthly plans:") + "\n" + C.plans.map(planLine).join("\n") + "\n" +
          L("நீண்ட ஒப்பந்தம் இல்லை. Ad செலவு தனி. எந்த plan-ஐப் பற்றியும் கேளுங்கள், உதாரணம் \"Growth\".", "No long contract. Ad spend is extra. Ask about any plan, for example \"Growth\".");
      }, links: ["pricing"] },
    { id: "starter", keys: ["starter", "basic", "small", "cheap", "lowest", "தொடக்கம்", "சிறிய", "kammi", "kuraivu"],
      answer: function () { return planDetail(plan("starter")); }, links: ["pricing"] },
    { id: "growth", keys: ["growth", "medium", "popular", "best", "recommend", "வளர்ச்சி", "நடுத்தர"],
      answer: function () { return planDetail(plan("growth")) + "\n" + L("பெரும்பாலான கடைகளுக்கு இதுதான் சரி.", "This is the one most shops choose."); }, links: ["pricing"] },
    { id: "pro", keys: ["pro", "premium", "full", "big", "everything", "showroom", "முழு", "பெரிய"],
      answer: function () { return planDetail(plan("pro")); }, links: ["pricing"] },
    { id: "reels", keys: ["reel", "reels", "video", "videos", "shoot", "shooting", "camera", "photo", "photos", "ரீல்", "வீடியோ", "ஷூட்", "படம்"],
      answer: function () {
        var r = addon("reel"), s = addon("shoot");
        return L("ஒவ்வொரு plan-இலும் reels, shoot நாட்கள் உண்டு:", "Every plan includes reels and shoot days:") + "\n" +
          C.plans.map(function (p) { return "• " + t(p.name) + ": " + p.features[lang][0] + ", " + p.features[lang][2]; }).join("\n") +
          (r ? "\n" + L("Plan இல்லாமல் ஒரு reel: ", "A single reel without a plan: ") + rupees(r.price) : "") +
          (s ? "\n" + L("ஒரு shoot நாள்: ", "One shoot day: ") + rupees(s.price) : "") +
          "\n" + L("உங்கள் கடைக்கே வந்து shoot செய்கிறோம்.", "We come to your shop to shoot.");
      }, links: ["pricing", "services"] },
    { id: "oneoff", keys: ["single", "one reel", "oru reel", "one time", "onetime", "one-off", "once", "without plan", "plan illama", "ஒருமுறை", "ஒரு reel", "தனி", "addon", "add-on", "extra"],
      answer: function () {
        return L("Plan இல்லாமல் எடுக்கக்கூடிய சேவைகள்:", "Services you can take without a plan:") + "\n" +
          C.addons.map(function (a) { return "• " + t(a.name) + ": " + rupees(a.price) + " " + t(a.unit); }).join("\n");
      }, links: ["pricing"] },
    { id: "services", keys: ["service", "services", "what do you do", "what you do", "enna panreenga", "enna pannuveenga", "enna seiveenga", "offer", "சேவை", "என்ன செய்", "work"],
      answer: function () { return L("நாங்கள் செய்வது:\n• Reels shoot\n• Video editing\n• Instagram, Facebook நிர்வாகம்\n• Google Maps profile\n• Ads (விளம்பரம்)\n• மாதாந்திர வளர்ச்சித் திட்டம்\n• Website, web app\n• Software, SaaS\n• AI chat உதவியாளர்\n• SEO, branding", "What we do:\n• Reel shoots\n• Video editing\n• Instagram and Facebook management\n• Google Maps profile\n• Ads\n• A monthly growth plan\n• Websites and web apps\n• Software and SaaS\n• AI chat helpers\n• SEO and branding"); },
      links: ["services"] },
    { id: "web", keys: ["website", "websites", "web site", "webpage", "web page", "landing page", "site", "domain", "online shop", "e-commerce", "ecommerce", "catalogue", "catalog", "web", "வெப்சைட்", "இணையதள", "இணைய"],
      answer: function () {
        return L("உங்கள் வியாபாரத்துக்கு phone-இல் வேகமாகத் திறக்கும் website, தமிழ், English-இல் உருவாக்குகிறோம். ஒருமுறைக் கட்டணம்:", "We build websites for your business that open fast on phones, in Tamil and English. One-time prices:") + "\n" +
          (C.webPackages || []).map(function (p) { return "• " + t(p.name) + ": " + webPrice(p); }).join("\n") + "\n" +
          L("Domain, hosting தனி. பிறகு பராமரிப்பு plan மாதம் " + rupees((C.maintenance || [{ price: 0 }])[0].price) + " முதல்.", "Domain and hosting are extra. Care plans after launch start at " + rupees((C.maintenance || [{ price: 0 }])[0].price) + " a month.");
      }, links: ["webprice", "web", "enq"] },
    { id: "soft", keys: ["software", "saas", "app", "apps", "application", "web app", "webapp", "mobile app", "billing", "booking system", "inventory", "stock", "crm", "erp", "attendance", "சாப்ட்வேர்", "மென்பொருள்"],
      answer: function () {
        var a = null; (C.webPackages || []).forEach(function (p) { if (p.id === "web-app") a = p; });
        return L("Billing, booking, stock, வாடிக்கையாளர் பட்டியல் போன்ற வேலைகளுக்கு எளிய software, web app உருவாக்குகிறோம். பலருக்கு விற்கும் SaaS product-ஐயும் செய்யலாம். முதலில் உங்களுடன் பேசி தேவையை எழுதுவோம்.", "We build simple software and web apps for billing, booking, stock, customer lists and more. We can also build a SaaS product you sell to many customers. First we talk it through and write down what it needs.") +
          (a ? "\n" + L("விலை: ", "Price: ") + webPrice(a) + L(", வசதிகளைப் பொறுத்தது.", ", depending on the features.") : "");
      }, links: ["soft", "enq"] },
    { id: "ai", keys: ["ai", "a.i", "artificial intelligence", "chatbot", "chat bot", "bot", "automation", "automate", "auto reply", "gpt", "chatgpt", "செயற்கை நுண்ணறிவு"],
      answer: function () {
        var c = null; (C.webAddons || []).forEach(function (x) { if (x.id === "aichat") c = x; });
        return L("AI-ஐ உங்கள் நேரத்தை மிச்சமாக்கப் பயன்படுத்துகிறோம்: உங்கள் website-இல் என்னைப் போன்ற chat உதவியாளர், WhatsApp-இல் தானியங்கி பதில்கள், caption, post எழுத உதவி. தமிழ், English இரண்டிலும்.", "We use AI to save you time: a chat helper like me on your website, automatic replies on WhatsApp, and help writing captions and posts. In Tamil and English.") +
          (c ? "\n" + t(c.name) + ": " + rupees(c.price) + " " + t(c.unit) : "");
      }, links: ["ai", "enq"] },
    { id: "seo", keys: ["seo", "search engine", "google ranking", "ranking", "rank", "first page", "top of google", "organic", "google search", "keywords"],
      answer: function () { return L("SEO மூலம் Google-இல் உங்கள் தொழிலைத் தேடுபவர்கள் உங்கள் website-ஐக் கண்டுபிடிக்க உதவுகிறோம்: உங்கள் ஊர், தொழிலுக்கான தேடல் வார்த்தைகள், வேகமான பக்கங்கள், Search Console, Analytics அமைப்பு, மாத அறிக்கை. Business website-இல் அடிப்படை SEO சேர்ந்துள்ளது.", "With SEO we help people searching Google for your trade find your website: search words for your town and trade, fast pages, Search Console and Analytics set up, and a monthly report. Basic SEO comes with the Business website."); },
      links: ["seo", "webprice"] },
    { id: "brand", keys: ["brand", "branding", "personal brand", "personal branding", "logo", "brand kit", "identity", "linkedin", "பிராண்ட்", "லோகோ"],
      answer: function () { return L("Brand, personal branding: logo, நிறங்கள், font அடங்கிய brand kit, உங்கள் கதையை உங்கள் குரலில் சொல்லும் content, எல்லா profile-களிலும் ஒரே தோற்றம்.", "Brand and personal branding: a brand kit with your logo, colours and fonts, content that tells your story in your own voice, and one look across all your profiles."); },
      links: ["brand", "enq"] },
    { id: "care", keys: ["maintenance", "maintain", "care plan", "amc", "website update", "update my website", "hosting", "backup", "பராமரிப்பு"],
      answer: function () {
        return L("Website தொடங்கிய பிறகு பராமரிப்பு plans (மாதம்):", "Website care plans after launch (a month):") + "\n" +
          (C.maintenance || []).map(function (p) { return "• " + t(p.name) + ": " + rupees(p.price); }).join("\n") + "\n" +
          L("Hosting, பாதுகாப்பு updates, மாற்றங்கள், backup அடங்கும்.", "They cover hosting, security updates, changes and backups.");
      }, links: ["care"] },
    { id: "founder", keys: ["moovendran", "moovendhan", "moovendiran", "moovi", "owner", "founder", "ceo", "who runs", "who is behind", "behind ladigo", "மூவேந்திரன்", "மூவேந்தன்", "உரிமையாளர்", "நிறுவனர்"],
      answer: function () { var n = founderName(); return L("LaDigo-வை வழிநடத்துபவர் " + n + ". உங்கள் கடை, website அல்லது புதிய idea பற்றி " + n + "-இடம் WhatsApp அல்லது Instagram-இல் நேரடியாகப் பேசலாம்.", "LaDigo is led by " + n + ". You can talk to " + n + " directly on WhatsApp or Instagram about your shop, your website or a new idea."); },
      links: ["founder", "enq", "insta"] },
    { id: "maps", keys: ["google", "maps", "map", "gbp", "business profile", "review", "reviews", "near me", "search", "கூகுள்", "மேப்", "ரிவ்யூ"],
      answer: function () {
        var g = addon("gbp");
        return L("\"அருகில் உள்ள கடை\" என்று தேடுபவர்கள் உங்களைக் கண்டுபிடிக்க Google Business Profile-ஐ அமைத்து அப்டேட் செய்கிறோம்: நேரம், photos, phone, offers, reviews-க்கு பதில்.", "We set up and keep your Google Business Profile current so people searching \"near me\" find you: hours, photos, phone, offers and replies to reviews.") +
          (g ? "\n" + L("ஒருமுறை அமைப்பு: ", "One-time set-up: ") + rupees(g.price) + ". " + L("Growth, Pro plans-இல் சேர்ந்துள்ளது.", "Included in the Growth and Pro plans.") : "");
      }, links: ["maps"] },
    { id: "ads", keys: ["ads", "ad", "advert", "advertise", "advertising", "boost", "promote", "promotion", "sponsored", "meta", "விளம்பர", "ஆட்"],
      answer: function () { return L("உங்கள் கடையைச் சுற்றியுள்ள சில கிலோமீட்டருக்குள் சரியான மக்களுக்கு மட்டும் Instagram, Facebook ads அமைத்துக் கண்காணிக்கிறோம். Pro plan-இல் சேர்ந்துள்ளது. Ad செலவை நீங்களே Meta-க்கு நேரடியாகச் செலுத்துவீர்கள்; சிறிய budget-இல் தொடங்கலாம்.", "We set up and watch Instagram and Facebook ads shown only to the right people within a few kilometres of your shop. It's included in the Pro plan. You pay the ad budget straight to Meta, and you can start small."); },
      links: ["ads"] },
    { id: "contact", keys: ["contact", "instagram", "insta", "ig", "dm", "whatsapp", "phone", "number", "call", "mobile no", "email", "mail", "reach", "talk", "தொடர்பு", "பேச", "நம்பர்", "எண்", "contact pannanum"],
      answer: function () { return L("எங்களைத் தொடர்பு கொள்ள:", "You can reach us here:") + "\n" + contactText() + (C.whatsapp ? "\n\n" + L("உங்கள் விவரங்களை இங்கேயே சொன்னால், WhatsApp message-ஐ நான் தயார் செய்கிறேன்.", "Tell me your details here and I'll get a WhatsApp message ready for you.") : ""); },
      links: ["enq", "insta", "contact"] },
    { id: "start", keys: ["start", "begin", "join", "how to start", "get started", "sign up", "epdi start", "eppadi", "epdi", "thodanga", "ஆரம்ப", "தொடங்க", "எப்படி", "first step", "onboard"],
      answer: function () { return L("தொடங்குவது எளிது:\n1. WhatsApp அல்லது Instagram-இல் message அனுப்புங்கள்.\n2. உங்கள் கடை, இலக்கு பற்றி ஒரு சிறிய பேச்சு.\n3. Plan-ஐ முடிவு செய்து, முதல் shoot தேதியை வைப்போம்.", "Getting started is easy:\n1. Send us a message on WhatsApp or Instagram.\n2. A short chat about your shop and your goals.\n3. We pick a plan and set the date of your first shoot."); },
      links: ["enq", "insta", "contact"] },
    { id: "results", keys: ["result", "results", "how long", "how soon", "when will", "followers", "views", "sales", "customers", "growth time", "evlo naal", "eppo", "palan", "பலன்", "எவ்வளவு நாள்", "எப்போ", "வாடிக்கையாளர்"],
      answer: function () { return L("தொடர்ந்து post செய்தால் பெரும்பாலான கடைகள் முதல் சில வாரங்களிலேயே அதிகப் பார்வைகள், messages-ஐப் பார்க்கின்றன. நிலையான வளர்ச்சிக்கு குறைந்தது 3 மாதங்கள் கொடுங்கள். ஒவ்வொரு மாதமும் எளிய அறிக்கை தருவோம். எண்ணிக்கைகளுக்கு உத்தரவாதம் தர மாட்டோம், ஆனால் நேர்மையாக அளந்து சொல்வோம்.", "When posting is steady, most shops see more views and messages within the first few weeks. Give it at least 3 months for steady growth. We send a simple report every month. We don't promise numbers, but we measure honestly and tell you."); } },
    { id: "changes", keys: ["change", "changes", "revision", "revisions", "edit", "approve", "approval", "correction", "maathu", "maatha", "மாற்ற", "திருத்த", "ok"],
      answer: function () { return L("ஒவ்வொரு reel-ஐயும் post செய்யும் முன் WhatsApp-இல் அனுப்புவோம். மாற்றம் வேண்டுமென்றால் சொல்லுங்கள், சரி செய்வோம். நீங்கள் \"சரி\" என்ற பிறகுதான் post.", "We send every reel on WhatsApp before it goes out. If you want changes, tell us and we'll fix them. It's posted only after you say OK."); } },
    { id: "pay", keys: ["pay", "payment", "upi", "gpay", "phonepe", "paytm", "bank", "invoice", "bill", "advance", "பணம்", "செலுத்த", "காசு", "panam", "kaasu"],
      answer: function () { return L("ஒவ்வொரு மாதத் தொடக்கத்திலும் UPI அல்லது bank transfer மூலம் செலுத்தலாம். Bill-ஐ WhatsApp-இல் அனுப்புவோம்.", "You pay at the start of each month by UPI or bank transfer. We send the bill on WhatsApp."); },
      links: ["pricing"] },
    { id: "cancel", keys: ["cancel", "stop", "contract", "lock", "commitment", "minimum", "nirutha", "நிறுத்த", "ஒப்பந்த", "rathu"],
      answer: function () { return L("நீண்ட ஒப்பந்தம் இல்லை. அடுத்த மாதத்திலிருந்து plan-ஐ மாற்றலாம் அல்லது நிறுத்தலாம்.", "There's no long contract. You can change or stop your plan from the next month."); } },
    { id: "area", keys: ["where", "location", "area", "town", "city", "district", "chennai", "madurai", "coimbatore", "kovai", "trichy", "tiruchi", "salem", "erode", "tirunelveli", "vellore", "tiruppur", "thanjavur", "enga", "engey", "ஊர்", "எங்கே", "இடம்", "சென்னை", "மதுரை", "கோவை"],
      answer: function () { return L("நாங்கள் தமிழ்நாட்டில் உள்ள கடைகளுக்கு வேலை செய்கிறோம். உங்கள் ஊரைச் சொல்லுங்கள்; shoot-க்கு வருவது பற்றியும் பயணச் செலவு உண்டா என்றும் சொல்கிறோம். Video editing, page நிர்வாகம் எந்த ஊருக்கும் online-ஆகவே செய்யலாம்.", "We work with shops across Tamil Nadu. Tell us your town and we'll confirm the shoot visit and whether there's a travel charge. Video editing and page management work online for any town."); },
      links: ["contact"] },
    { id: "language", keys: ["tamil", "english", "language", "tanglish", "மொழி", "தமிழ்", "ஆங்கில"],
      answer: function () { return L("Captions, voice-over, posts எல்லாம் தமிழில், English-இல், அல்லது இரண்டிலும். உங்கள் வாடிக்கையாளர்களுக்கு எது பிடிக்குமோ அதில்.", "Captions, voice-overs and posts in Tamil, English or both. Whatever your customers like best."); } },
    { id: "shoptypes", keys: ["grocery", "textile", "saree", "clothing", "jewellery", "jewelry", "restaurant", "hotel", "bakery", "salon", "parlour", "beauty", "mobile shop", "pharmacy", "medical", "gym", "tuition", "showroom", "which shops", "my shop", "kadai", "மளிகை", "ஜவுளி", "நகை", "உணவகம்", "கடை", "மருந்த"],
      answer: function () { return L("மளிகை, ஜவுளி, நகை, உணவகம், பேக்கரி, அழகு நிலையம், mobile கடை, மருந்தகம், showroom, gym, tuition centre: எந்த உள்ளூர் வியாபாரத்துக்கும் வேலை செய்கிறோம். உங்கள் கடைக்கு ஏற்ற idea-க்களை முதல் பேச்சிலேயே சொல்கிறோம்.", "Grocery, textiles, jewellery, restaurants, bakeries, beauty parlours, mobile shops, pharmacies, showrooms, gyms and tuition centres: we work with any local business. We'll share ideas for your shop in the first chat."); },
      links: ["about"] },
    { id: "platforms", keys: ["facebook", "fb", "youtube", "shorts", "social media", "page", "account", "handle", "followers", "சமூக"],
      answer: function () { return L("Instagram, Facebook இரண்டையும் நிர்வகிக்கிறோம்; Pro plan-இல் YouTube Shorts-உம் உண்டு. உங்களுக்கு page இல்லையென்றால் புதிதாக அமைத்துத் தருகிறோம். Page எப்போதும் உங்கள் பெயரிலேயே இருக்கும்.", "We manage Instagram and Facebook; the Pro plan adds YouTube Shorts. If you don't have a page yet, we set one up. The page always stays in your name."); },
      links: ["services"] },
    { id: "thanks", keys: ["thanks", "thank you", "thankyou", "thx", "nandri", "nanri", "நன்றி", "super", "great", "ok thanks"],
      answer: function () { return L("நன்றி! வேறு ஏதாவது கேள்வி இருந்தால் கேளுங்கள். பேசத் தயாரானதும் WhatsApp-இல் enquiry அனுப்பலாம்.", "You're welcome! Ask me anything else. When you're ready to talk, send us an enquiry on WhatsApp."); },
      links: ["enq", "insta"] }
  ];

  var TANGLISH = ["evlo", "evlavu", "evvalavu", "enna", "epdi", "eppadi", "panreenga", "pannuveenga", "seiveenga", "venum", "vennum", "irukka", "iruka", "irukku", "eppo", "naal", "kadai", "sollunga", "vanakkam", "vanakam", "nandri", "nanri", "illa", "illama", "aama", "enga", "engey", "oru", "kudunga", "theriyuma", "panna", "pannanum", "maathu", "maatha", "palan", "kaasu", "panam", "thodanga", "nirutha", "rathu", "unga", "enaku", "enakku", "naanga", "neenga", "kammi", "kuraivu", "yaar"];

  function norm(s) { return " " + s.toLowerCase().replace(/[?!.,;:()"'’“”\-\/]/g, " ").replace(/\s+/g, " ").trim() + " "; }
  function detectLang(text) {
    if (/[஀-௿]/.test(text)) return "ta";
    var n = norm(text);
    for (var i = 0; i < TANGLISH.length; i++) if (n.indexOf(" " + TANGLISH[i] + " ") !== -1) return "ta";
    if (/[a-z]/i.test(text)) return "en";
    return lang;
  }
  function hit(n, key) {
    if (/[஀-௿]/.test(key)) return n.indexOf(key) !== -1;           // Tamil: match inside words
    if (key.indexOf(" ") !== -1) return n.indexOf(" " + key + " ") !== -1 || n.indexOf(key) !== -1;
    return n.indexOf(" " + key + " ") !== -1 || n.indexOf(" " + key + "s ") !== -1;
  }
  function find(text) {
    var n = norm(text), best = null, bestScore = 0;
    TOPICS.forEach(function (tp, idx) {
      var score = 0;
      tp.keys.forEach(function (k) { if (hit(n, k)) score += k.length > 5 ? 2 : 1; });
      // specific plan names beat the general price topic
      if (score && (tp.id === "starter" || tp.id === "growth" || tp.id === "pro")) score += 1.5;
      if (score && tp.id === "oneoff") score += 1;
      if (score && (tp.id === "care" || tp.id === "founder")) score += 1;
      if (score > bestScore) { bestScore = score; best = tp; }
    });
    return best;
  }
  function fallback() {
    return {
      text: L("மன்னிக்கவும், அது எனக்குச் சரியாகப் புரியவில்லை. விலை, plans, reels, Google Maps, ads, எப்படித் தொடங்குவது என்று கேட்கலாம். அல்லது Instagram-இல் நேரடியாகக் கேளுங்கள், நாங்கள் பதில் தருவோம்.", "Sorry, I didn't quite get that. You can ask about prices, plans, reels, Google Maps, ads or how to get started. Or ask us directly on Instagram and we'll reply."),
      links: ["enq", "insta", "pricing"]
    };
  }

  /* ---------- UI ---------- */
  var launch = document.createElement("button");
  launch.className = "digi-launch";
  launch.type = "button";
  document.body.appendChild(launch);

  var box = document.createElement("div");
  box.className = "digi";
  box.hidden = true;
  box.setAttribute("role", "dialog");
  document.body.appendChild(box);

  var history = [];
  try { history = JSON.parse(localStorage.getItem(STORE) || "[]"); } catch (e) { history = []; }
  function save() { try { localStorage.setItem(STORE, JSON.stringify(history.slice(-60))); } catch (e) {} }

  var CHIPS = [
    { ta: "விலை", en: "Prices", q: { ta: "விலை எவ்வளவு?", en: "What are your prices?" } },
    { ta: "Website", en: "Website", q: { ta: "Website செய்து தருவீர்களா? விலை என்ன?", en: "Can you build a website? What does it cost?" } },
    { ta: "Reels", en: "Reels", q: { ta: "Reels எத்தனை கிடைக்கும்?", en: "How many reels do I get?" } },
    { ta: "Google Maps", en: "Google Maps", q: { ta: "Google Maps-இல் என் கடை வருமா?", en: "Can you put my shop on Google Maps?" } },
    { ta: "எப்படித் தொடங்குவது?", en: "How to start?", q: { ta: "எப்படித் தொடங்குவது?", en: "How do I get started?" } },
    { ta: "ஒரு reel மட்டும்", en: "Just one reel", q: { ta: "Plan இல்லாமல் ஒரு reel மட்டும் கிடைக்குமா?", en: "Can I get a single reel without a plan?" } },
    { ta: "தொடர்பு", en: "Contact", q: { ta: "உங்களை எப்படித் தொடர்பு கொள்வது?", en: "How can I contact you?" } }
  ];
  CHIPS.unshift({ ta: "WhatsApp-இல் enquiry", en: "Enquire on WhatsApp", act: "enq" });

  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;

  function welcome() {
    return L("வணக்கம்! நான் டிஜி, LaDigo உதவியாளர். விலை, plans, reels, Google Maps பற்றி கேளுங்கள். Type செய்யலாம், கீழே உள்ள கேள்வியைத் தொடலாம், அல்லது mic-இல் பேசலாம்.",
      "Vanakkam! I'm Digi, the LaDigo helper. Ask me about prices, plans, reels or Google Maps. Type, tap a question below, or use the mic.");
  }

  function build() {
    launch.setAttribute("aria-label", L("டிஜியிடம் கேளுங்கள்", "Ask Digi"));
    launch.innerHTML = '<span class="bubble">' + L("டிஜியிடம் கேளுங்கள்", "Ask Digi") + "</span>" + FACE;
    box.setAttribute("aria-label", L("டிஜி, LaDigo உதவியாளர்", "Digi, the LaDigo helper"));
    box.innerHTML =
      '<div class="digi-head">' + FACE +
        '<div class="digi-title"><b>' + L("டிஜி", "Digi") + "</b><span><i class=\"dot\"></i>" + "<em class=\"br\">LaDigo </em>" + L("உதவியாளர்", "assistant") + "</span></div>" +
        '<button type="button" class="d-lang" lang="' + (lang === "ta" ? "en" : "ta") + '" aria-label="' + (lang === "ta" ? "Switch to English" : "தமிழுக்கு மாற்று") + '">' + (lang === "ta" ? "EN" : "த") + "</button>" +
        '<button type="button" class="d-speak" aria-pressed="' + speakOn + '" aria-label="' + L("பதில்களைப் படித்துக் காட்டு", "Read answers aloud") + '" title="' + L("பதில்களைப் படித்துக் காட்டு", "Read answers aloud") + '">' + IC.speak + "</button>" +
        '<button type="button" class="d-clear" aria-label="' + L("Chat-ஐ அழி (இந்த device-இல் மட்டும் சேமிக்கப்படுகிறது)", "Clear this chat (it is kept only on this device)") + '" title="' + L("Chat-ஐ அழி", "Clear this chat") + '">' + IC.clear + "</button>" +
        '<button type="button" class="d-close" aria-label="' + L("மூடு", "Close chat") + '">' + IC.close + "</button>" +
      "</div>" +
      '<div class="digi-log" role="log" aria-live="polite"></div>' +
      '<div class="digi-chips" role="group" aria-label="' + L("கேள்விகள்", "Questions") + '">' +
        CHIPS.map(function (c, i) { return '<button type="button" data-chip="' + i + '">' + c[lang] + "</button>"; }).join("") +
      "</div>" +
      '<form class="digi-form">' +
        '<button type="button" class="mic" aria-label="' + L("கேள்வியைப் பேசுங்கள்", "Speak your question") + '"' + (SR ? "" : " hidden") + ">" + IC.mic + "</button>" +
        '<input type="text" aria-label="' + L("உங்கள் கேள்வி", "Your question") + '" placeholder="' + L("உங்கள் கேள்வியை type செய்யுங்கள்…", "Type your question…") + '" autocomplete="off">' +
        '<button type="submit" class="send" aria-label="' + L("அனுப்பு", "Send") + '">' + IC.send + "</button>" +
      "</form>";

    var log = box.querySelector(".digi-log");
    log.appendChild(bubble("bot", welcome()));
    history.forEach(function (m) { log.appendChild(bubble(m.who, m.text, m.links)); });
    log.scrollTop = log.scrollHeight;

    box.querySelector(".d-close").onclick = close;
    box.querySelector(".d-lang").onclick = function () { setChatLang(lang === "ta" ? "en" : "ta"); };
    box.querySelector(".d-speak").onclick = function () {
      speakOn = !speakOn;
      this.setAttribute("aria-pressed", String(speakOn));
      if (!speakOn && window.speechSynthesis) speechSynthesis.cancel();
    };
    box.querySelector(".d-clear").onclick = function () { history = []; save(); build(); focusInput(); };
    box.querySelectorAll("[data-chip]").forEach(function (b) {
      b.onclick = function () { var c = CHIPS[+b.getAttribute("data-chip")]; if (c.act === "enq") startEnquiry(); else ask(c.q[lang]); };
    });
    box.querySelector(".digi-form").onsubmit = function (e) {
      e.preventDefault();
      var inp = this.querySelector("input"), v = inp.value.trim();
      if (!v) return;
      inp.value = "";
      ask(v);
    };
    var mic = box.querySelector(".mic");
    if (SR) mic.onclick = function () { listen(mic); };
    if (enq) askStep();   // language changed mid-enquiry: ask the current question again
  }

  function bubble(who, text, links, opts) {
    var d = document.createElement("div");
    d.className = "msg " + who;
    d.textContent = text;
    var row = null;
    function add(el) {
      if (!row) { row = document.createElement("div"); row.className = "go-row"; d.appendChild(row); }
      row.appendChild(el);
    }
    (links || []).forEach(function (k) {
      if (k === "enq") {
        if (enq) return;   // already collecting an enquiry
        var b = document.createElement("button");
        b.type = "button"; b.className = "go"; b.textContent = L("WhatsApp-இல் enquiry அனுப்ப", "Send an enquiry on WhatsApp");
        b.onclick = startEnquiry; add(b); return;
      }
      var l = typeof k === "object" ? k : LINK[k]; if (!l) return;
      var a = document.createElement("a");
      a.className = "go" + (l.cls ? " " + l.cls : ""); a.href = l.href; a.textContent = l[lang] || l.en;
      if (l.ext) { a.target = "_blank"; a.rel = "noopener"; }
      add(a);
    });
    (opts || []).forEach(function (o) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "go opt"; b.textContent = o.label;
      b.onclick = function () { if (d.dataset.used) return; d.dataset.used = "1"; o.run(); };
      add(b);
    });
    return d;
  }

  /* ---------- enquiry to WhatsApp ----------
   * Digi asks a few questions, then builds a message and opens WhatsApp to the
   * LaDigo number with it filled in. Nothing is sent until the visitor presses Send in WhatsApp.
   */
  var enq = null;   // { step, data } while collecting
  var STEPS = [
    { key: "name", q: function () { return L("சரி! WhatsApp-இல் அனுப்ப ஒரு சிறிய enquiry தயார் செய்வோம். உங்கள் பெயர் என்ன?", "Sure! Let's get a short enquiry ready to send on WhatsApp. What's your name?"); } },
    { key: "shop", q: function () { return L("உங்கள் கடையின் பெயர்?", "What's your shop called?"); }, skip: true },
    { key: "town", q: function () { return L("எந்த ஊர்?", "Which town is it in?"); }, skip: true },
    { key: "need", q: function () { return L("உங்களுக்கு என்ன தேவை? (எ.கா. reels, Google Maps, website)", "What do you need? (e.g. reels, Google Maps, a website)"); }, skip: true },
    { key: "plan", q: function () { return L("எந்த plan-இல் விருப்பம்?", "Which plan are you interested in?"); }, plans: true }
  ];
  function label(k) {
    return { name: L("பெயர்", "Name"), shop: L("கடை", "Shop"), town: L("ஊர்", "Town"), need: L("தேவை", "Need"), plan: "Plan" }[k];
  }
  function botSay(text, links, opts, keep) {
    var log = box.querySelector(".digi-log");
    if (keep !== false) { history.push({ who: "bot", text: text, links: links || [] }); save(); }
    log.appendChild(bubble("bot", text, links, opts));
    log.scrollTop = log.scrollHeight;
    speak(text);
  }
  function meSay(text) {
    var log = box.querySelector(".digi-log");
    log.appendChild(bubble("me", text));
    log.scrollTop = log.scrollHeight;
  }
  function startEnquiry() {
    if (box.hidden) open();
    enq = { step: 0, data: {} };
    askStep();
    focusInput();
  }
  function cancelEnquiry() {
    enq = null;
    botSay(L("சரி, enquiry ரத்து செய்யப்பட்டது. வேறு ஏதாவது கேளுங்கள்.", "OK, I've stopped the enquiry. Ask me anything else."), ["enq"]);
  }
  function stepOpts(st) {
    var o = [];
    if (st.plans) {
      C.plans.forEach(function (p) { o.push({ label: t(p.name), run: function () { answerStep(t(p.name) + " (" + rupees(p.price) + " / " + L("மாதம்", "month") + ")"); } }); });
      o.push({ label: L("ஒருமுறை சேவை", "One-off service"), run: function () { answerStep(L("ஒருமுறை சேவை மட்டும்", "A one-off service only")); } });
      o.push({ label: L("Website / software", "Website / software"), run: function () { answerStep(L("Website அல்லது software", "A website or software")); } });
      o.push({ label: L("இன்னும் முடிவு செய்யவில்லை", "Not sure yet"), run: function () { answerStep(L("இன்னும் முடிவு செய்யவில்லை", "Not sure yet")); } });
    } else if (st.skip) {
      o.push({ label: L("தவிர்", "Skip"), run: function () { answerStep(""); } });
    }
    o.push({ label: L("ரத்து", "Cancel"), run: function () { meSay(L("ரத்து", "Cancel")); cancelEnquiry(); } });
    return o;
  }
  function askStep() {
    var st = STEPS[enq.step];
    botSay(st.q(), [], stepOpts(st), false);
  }
  function answerStep(v) {
    if (!enq) return;
    meSay(v || L("(தவிர்த்தேன்)", "(skipped)"));
    enq.data[STEPS[enq.step].key] = v;
    enq.step++;
    if (enq.step < STEPS.length) { setTimeout(askStep, 200); return; }
    var data = enq.data; enq = null;
    setTimeout(function () { finishEnquiry(data); }, 200);
  }
  function enquiryText(data) {
    var lines = [L("வணக்கம் LaDigo!", "Hello LaDigo!")];
    STEPS.forEach(function (st) { if (data[st.key]) lines.push(label(st.key) + ": " + data[st.key]); });
    lines.push(L("(LaDigo website-இல் டிஜி வழியாக)", "(Sent via Digi on the LaDigo website)"));
    return lines.join("\n");
  }
  function finishEnquiry(data) {
    var text = enquiryText(data);
    if (C.whatsapp) {
      botSay(L("உங்கள் message தயார்:", "Your message is ready:") + "\n\n" + text + "\n\n" +
        L("கீழே உள்ள button-ஐத் தொட்டால் WhatsApp இந்த message-உடன் திறக்கும். அங்கே Send அழுத்தினால் தான் எங்களுக்கு வரும்.", "Tap the button below to open WhatsApp with this message. It reaches us only when you press Send there."),
        [{ href: "https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent(text), ta: "WhatsApp-இல் திற", en: "Open in WhatsApp", ext: true, cls: "wa" }]);
    } else {
      botSay(L("உங்கள் message தயார்:", "Your message is ready:") + "\n\n" + text + "\n\n" +
        L("இதை copy செய்து Instagram-இல் அனுப்புங்கள்.", "Copy it and send it to us on Instagram."), ["insta"]);
    }
  }

  function ask(q) {
    if (enq) {
      if (/^\s*(cancel|stop|ரத்து|வேண்டாம்|rathu|venam|vendam)\s*$/i.test(q)) { meSay(q); cancelEnquiry(); return; }
      if (STEPS[enq.step].plans) {
        var n = norm(q), picked = null;
        C.plans.forEach(function (p) { if (n.indexOf(norm(p.name.en).trim()) !== -1 || n.indexOf(p.name.ta) !== -1) picked = p; });
        if (picked) q = t(picked.name) + " (" + rupees(picked.price) + " / " + L("மாதம்", "month") + ")";
      }
      answerStep(q);
      return;
    }
    var detected = detectLang(q);
    if (detected !== lang) { lang = detected; build(); }
    var log = box.querySelector(".digi-log");
    history.push({ who: "me", text: q });
    log.appendChild(bubble("me", q));
    var tp = find(q);
    if (tp && tp.flow) { save(); startEnquiry(); return; }
    var ans = tp ? { text: tp.answer(), links: tp.links || [] } : fallback();
    history.push({ who: "bot", text: ans.text, links: ans.links });
    save();
    setTimeout(function () {
      log.appendChild(bubble("bot", ans.text, ans.links));
      log.scrollTop = log.scrollHeight;
      speak(ans.text);
    }, 250);
    log.scrollTop = log.scrollHeight;
    focusInput();
  }

  function speak(text) {
    if (!speakOn || !window.speechSynthesis) return;
    speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(text.replace(/•/g, ""));
    u.lang = lang === "ta" ? "ta-IN" : "en-IN";
    var v = speechSynthesis.getVoices().filter(function (x) { return x.lang && x.lang.toLowerCase().indexOf(lang === "ta" ? "ta" : "en-in") === 0; })[0];
    if (v) u.voice = v;
    speechSynthesis.speak(u);
  }

  function listen(btn) {
    try {
      var r = new SR();
      r.lang = lang === "ta" ? "ta-IN" : "en-IN";
      r.interimResults = false;
      r.maxAlternatives = 1;
      btn.classList.add("listening");
      r.onresult = function (e) { var said = e.results[0][0].transcript; if (said) ask(said); };
      r.onend = function () { btn.classList.remove("listening"); };
      r.onerror = function () { btn.classList.remove("listening"); };
      r.start();
    } catch (e) { btn.classList.remove("listening"); }
  }

  function focusInput() { var i = box.querySelector("input"); if (i && !box.hidden) i.focus(); }
  function open() { box.hidden = false; launch.hidden = true; var log = box.querySelector(".digi-log"); log.scrollTop = log.scrollHeight; focusInput(); }
  function close() { box.hidden = true; launch.hidden = false; if (window.speechSynthesis) speechSynthesis.cancel(); launch.focus(); }
  function setChatLang(l) { lang = l; build(); focusInput(); }

  launch.onclick = open;
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !box.hidden) close(); });
  document.addEventListener("ladigo:lang", function (e) { lang = e.detail; build(); });

  build();
})();
