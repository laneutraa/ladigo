/*
 * LaDigo site settings.
 * Change the details here and every page and the Digi chat helper pick them up.
 *
 * PLACEHOLDERS: the prices and the e-mail below are
 * waiting for VP to confirm. Leave a value empty ("") to hide it on the site.
 */
window.LADIGO = {
  brand: { en: "LaDigo", ta: "லாடிகோ" },

  // Contact
  instagram: "https://www.instagram.com/__moovi__/",
  instagramHandle: "__moovi__",
  instagramDm: "https://www.instagram.com/__moovi__/",
  whatsapp: "918681003310",   // digits only with country code
  whatsappDisplay: "+91 86810 03310",
  phone: "+91 86810 03310",
  email: "",             // e.g. "hello@ladigo.in" (placeholder: not set yet)
  area: { en: "Theni District, Tamil Nadu", ta: "தேனி மாவட்டம், தமிழ்நாடு" },

  // Monthly plans (PLACEHOLDER PRICES, in rupees, waiting for VP to confirm)
  plans: [
    {
      id: "starter",
      name: { en: "Starter", ta: "தொடக்கம்" },
      price: 2999,
      for: { en: "For a shop starting out on Instagram", ta: "Instagram-இல் புதிதாகத் தொடங்கும் கடைக்கு" },
      features: {
        en: ["4 reels a month", "4 post designs (offers, festival wishes)", "1 shoot day at your shop", "Instagram page set up and managed", "Captions and hashtags in Tamil and English", "Updates on WhatsApp", "Monthly report"],
        ta: ["மாதம் 4 reels", "4 post design (offer, பண்டிகை வாழ்த்து)", "உங்கள் கடையில் 1 shoot நாள்", "Instagram page அமைத்து நிர்வாகம்", "தமிழ், English-இல் caption, hashtag", "WhatsApp-இல் அப்டேட்", "மாத அறிக்கை"]
      }
    },
    {
      id: "growth",
      name: { en: "Growth", ta: "வளர்ச்சி" },
      price: 5999,
      popular: true,
      for: { en: "For a shop ready to bring in more customers", ta: "அதிக வாடிக்கையாளர்களைக் கொண்டுவர தயாராக உள்ள கடைக்கு" },
      features: {
        en: ["10 reels a month", "8 post designs", "2 shoot days", "Instagram and Facebook managed", "Google Business Profile kept up to date", "Monthly content plan", "Priority replies on WhatsApp", "Monthly report"],
        ta: ["மாதம் 10 reels", "8 post design", "2 shoot நாட்கள்", "Instagram, Facebook நிர்வாகம்", "Google Business Profile அப்டேட்", "மாதாந்திர content திட்டம்", "WhatsApp-இல் முன்னுரிமை பதில்", "மாத அறிக்கை"]
      }
    },
    {
      id: "pro",
      name: { en: "Pro", ta: "முழு வளர்ச்சி" },
      price: 11999,
      for: { en: "Everything handled, for busy shops and showrooms", ta: "எல்லாம் நாங்களே, பிஸியான கடைகள், showroom-களுக்கு" },
      features: {
        en: ["25 reels a month", "12 post designs", "4 shoot days, booked to suit you", "Instagram, Facebook and YouTube Shorts", "Google Business Profile and reviews", "Ad campaign set up and watched (ad budget paid by you)", "Weekly report and a call each month", "Fastest delivery"],
        ta: ["மாதம் 25 reels", "12 post design", "4 shoot நாட்கள், உங்களுக்கு வசதியான நேரத்தில்", "Instagram, Facebook, YouTube Shorts", "Google Business Profile, reviews", "Ads அமைத்து கண்காணிப்பு (ad செலவு உங்களுடையது)", "வார அறிக்கை, மாதம் ஒரு call", "வேகமான delivery"]
      }
    }
  ],

  // One-off services (PLACEHOLDER PRICES)
  addons: [
    { id: "reel",   name: { en: "One reel", ta: "ஒரு reel" },             price: 799,  unit: { en: "per reel", ta: "ஒரு reel-க்கு" },  note: { en: "Shot or edited from your clips, with music and captions", ta: "உங்கள் clips-இலிருந்து, music, caption-உடன்" } },
    { id: "shoot",  name: { en: "Shoot day", ta: "Shoot நாள்" },           price: 999,  unit: { en: "per day", ta: "ஒரு நாளுக்கு" },     note: { en: "We come to your shop and shoot", ta: "உங்கள் கடைக்கு வந்து shoot செய்வோம்" } },
    { id: "gbp",    name: { en: "Google Business Profile set-up", ta: "Google Business Profile அமைப்பு" }, price: 1499, unit: { en: "one time", ta: "ஒருமுறை" }, note: { en: "So customers find you on Google Maps", ta: "Google Maps-இல் உங்கள் கடை தெரிய" } },
    { id: "extra",  name: { en: "Extra reel for plan customers", ta: "Plan வாடிக்கையாளர்களுக்கு கூடுதல் reel" }, price: 599, unit: { en: "per reel", ta: "ஒரு reel-க்கு" }, note: { en: "Only with a monthly plan", ta: "மாத plan உள்ளவர்களுக்கு மட்டும்" } }
  ],

  // Websites and software: one-time prices (PLACEHOLDER PRICES, waiting for VP to confirm)
  // from: true shows "From ₹..." because the final price depends on the work.
  webPackages: [
    {
      id: "web-landing",
      name: { en: "One-page website", ta: "ஒரு பக்க website" },
      price: 7999,
      for: { en: "A simple page for your shop that you can share anywhere", ta: "எங்கும் பகிரக்கூடிய, உங்கள் கடைக்கான எளிய பக்கம்" },
      features: {
        en: ["One page with your details, photos and services", "Made for phones first", "WhatsApp and call buttons", "Your Google Maps location", "Linked to your Instagram"],
        ta: ["உங்கள் விவரம், photos, சேவைகளுடன் ஒரு பக்கம்", "Phone-க்கு ஏற்ற வடிவம்", "WhatsApp, call button-கள்", "Google Maps இருப்பிடம்", "Instagram இணைப்பு"]
      }
    },
    {
      id: "web-business",
      name: { en: "Business website", ta: "Business website" },
      price: 17999,
      popular: true,
      for: { en: "A complete website for a growing business", ta: "வளரும் வியாபாரத்துக்கு முழுமையான website" },
      features: {
        en: ["Up to 6 pages: home, about, services, gallery, contact and more", "Tamil and English", "Contact form that opens WhatsApp", "Basic SEO so Google can find you", "Instagram and Google Maps linked", "Google Analytics set up"],
        ta: ["6 பக்கங்கள் வரை: முகப்பு, எங்களைப் பற்றி, சேவைகள், gallery, தொடர்பு", "தமிழ், English இரண்டிலும்", "WhatsApp-ஐத் திறக்கும் contact form", "Google-இல் கண்டுபிடிக்க அடிப்படை SEO", "Instagram, Google Maps இணைப்பு", "Google Analytics அமைப்பு"]
      }
    },
    {
      id: "web-shop",
      name: { en: "Shop website", ta: "கடை website" },
      price: 29999,
      for: { en: "Show your products and take orders", ta: "உங்கள் பொருட்களைக் காட்டி order பெற" },
      features: {
        en: ["Product catalogue with photos and prices", "Orders on WhatsApp, or online payment as an add-on", "Offer and festival banners", "Tamil and English", "Basic SEO and Google Analytics"],
        ta: ["Photos, விலையுடன் பொருட்கள் பட்டியல்", "WhatsApp-இல் order, அல்லது கூடுதலாக online payment", "Offer, பண்டிகை banners", "தமிழ், English இரண்டிலும்", "அடிப்படை SEO, Google Analytics"]
      }
    },
    {
      id: "web-app",
      name: { en: "Web app or software", ta: "Web app அல்லது software" },
      price: 49999,
      from: true,
      for: { en: "Billing, booking, stock or whatever your business needs", ta: "Billing, booking, stock என உங்கள் வியாபாரத்துக்குத் தேவையானது" },
      features: {
        en: ["We plan it with you before we build", "Logins for you and your staff", "Works on phone and computer", "Can grow into a SaaS product", "Final price depends on the features"],
        ta: ["உருவாக்கும் முன் உங்களுடன் திட்டமிடுவோம்", "உங்களுக்கும் staff-க்கும் login", "Phone, computer இரண்டிலும்", "பின்னர் SaaS product-ஆக வளரலாம்", "இறுதி விலை வசதிகளைப் பொறுத்தது"]
      }
    }
  ],

  // Website add-ons (PLACEHOLDER PRICES)
  webAddons: [
    { id: "page",   name: { en: "Extra page", ta: "கூடுதல் பக்கம்" }, price: 1499, unit: { en: "per page", ta: "ஒரு பக்கத்துக்கு" }, note: { en: "For any website package", ta: "எந்த website package-க்கும்" } },
    { id: "lang",   name: { en: "Second language", ta: "இரண்டாவது மொழி" }, price: 3999, unit: { en: "one time", ta: "ஒருமுறை" }, note: { en: "Add Tamil or English to a one-page site", ta: "ஒரு பக்க website-க்கு தமிழ் அல்லது English சேர்க்க" } },
    { id: "pay",    name: { en: "Online payment", ta: "Online payment" }, price: 4999, unit: { en: "one time", ta: "ஒருமுறை" }, note: { en: "UPI and card payments on your site (gateway fees are separate)", ta: "உங்கள் site-இல் UPI, card மூலம் பணம் (gateway கட்டணம் தனி)" } },
    { id: "blog",   name: { en: "Blog section", ta: "Blog பகுதி" }, price: 2999, unit: { en: "one time", ta: "ஒருமுறை" }, note: { en: "Share news, tips and offers that Google can find", ta: "Google கண்டுபிடிக்கும் செய்திகள், tips, offers பகிர" } },
    { id: "domain", name: { en: "Domain and business e-mail set-up", ta: "Domain, business e-mail அமைப்பு" }, price: 1999, unit: { en: "one time", ta: "ஒருமுறை" }, note: { en: "Domain and mailbox fees are paid separately", ta: "Domain, mailbox கட்டணம் தனி" } },
    { id: "aichat", name: { en: "AI chat helper", ta: "AI chat உதவியாளர்" }, price: 6999, unit: { en: "one time", ta: "ஒருமுறை" }, note: { en: "Answers customer questions on your site, in Tamil and English", ta: "உங்கள் site-இல் தமிழ், English-இல் கேள்விகளுக்குப் பதில்" } }
  ],

  // Website care plans, monthly (PLACEHOLDER PRICES)
  maintenance: [
    {
      id: "care-basic",
      name: { en: "Basic care", ta: "அடிப்படை" },
      price: 799,
      for: { en: "Keeps your site running", ta: "உங்கள் site தடையின்றி இயங்க" },
      features: {
        en: ["Hosting watched and kept running", "Security and software updates", "Up to 2 small text or photo changes a month"],
        ta: ["Hosting கண்காணிப்பு", "பாதுகாப்பு, software updates", "மாதம் 2 சிறிய text அல்லது photo மாற்றம்"]
      }
    },
    {
      id: "care-standard",
      name: { en: "Standard care", ta: "நிலையான பராமரிப்பு" },
      price: 1499,
      popular: true,
      for: { en: "For sites that change often", ta: "அடிக்கடி மாறும் site-களுக்கு" },
      features: {
        en: ["Everything in Basic", "Up to 6 changes a month", "New offer and festival banners", "Monthly backup"],
        ta: ["அடிப்படை plan-இல் உள்ள அனைத்தும்", "மாதம் 6 மாற்றங்கள் வரை", "புதிய offer, பண்டிகை banners", "மாதாந்திர backup"]
      }
    },
    {
      id: "care-full",
      name: { en: "Complete care", ta: "முழு பராமரிப்பு" },
      price: 2999,
      for: { en: "We look after everything", ta: "எல்லாவற்றையும் நாங்களே பார்த்துக்கொள்வோம்" },
      features: {
        en: ["Everything in Standard", "Changes whenever you need them", "A new page every 3 months", "Monthly visitor and SEO report"],
        ta: ["நிலையான plan-இல் உள்ள அனைத்தும்", "தேவைப்படும் போதெல்லாம் மாற்றங்கள்", "3 மாதத்துக்கு ஒரு புதிய பக்கம்", "மாதாந்திர visitors, SEO அறிக்கை"]
      }
    }
  ],

  // The person behind LaDigo. Put a photo path here (e.g. "assets/img/moovendran.jpg") to show it on the About page.
  founder: { name: { en: "Moovendran", ta: "மூவேந்திரன்" }, photo: "" },

  // Real work and customer reviews. While a list is empty its section stays hidden on the home page.
  // projects: [{ title: { en: "", ta: "" }, type: { en: "Website", ta: "Website" }, link: "https://...", image: "assets/img/..." }]
  projects: [],
  // reviews: [{ name: "Customer name", shop: { en: "", ta: "" }, text: { en: "", ta: "" } }]
  reviews: []
};
