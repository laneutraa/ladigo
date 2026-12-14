/*
 * LaDigo site settings.
 * Change the details here and every page and the Digi chat helper pick them up.
 *
 * PLACEHOLDERS: the prices, the WhatsApp number and the e-mail below are
 * waiting for VP to confirm. Leave a value empty ("") to hide it on the site.
 */
window.LADIGO = {
  brand: { en: "LaDigo", ta: "லாடிகோ" },

  // Contact
  instagram: "https://www.instagram.com/__moovi__/",
  instagramHandle: "__moovi__",
  instagramDm: "https://ig.me/m/__moovi__",
  whatsapp: "",          // digits only with country code, e.g. "919876543210" (placeholder: not set yet)
  phone: "",             // e.g. "+91 98765 43210" (placeholder: not set yet)
  email: "",             // e.g. "hello@ladigo.in" (placeholder: not set yet)
  area: { en: "Tamil Nadu, India", ta: "தமிழ்நாடு, இந்தியா" },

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
  ]
};
