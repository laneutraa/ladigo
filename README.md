# LaDigo website

The website for **LaDigo**, digital marketing for local shops in Tamil Nadu.
Tamil is the default language; visitors can switch to English with the button in the header.

A plain static site (HTML, CSS and JavaScript, no build step), served by GitHub Pages.

## Pages

| Page | File |
| --- | --- |
| Home | `index.html` |
| Services | `services.html` |
| Pricing | `pricing.html` |
| About us | `about.html` |
| Contact | `contact.html` |

## Changing details

- **Prices, plans, Instagram, WhatsApp, phone, e-mail:** `assets/js/config.js`.
  Every page and the Digi chat helper read from this one file.
  Leave `whatsapp`, `phone` or `email` empty (`""`) to hide them.
  Once `whatsapp` is set, the contact form opens WhatsApp with the message filled in.
- **Tamil text:** inside the HTML pages.
- **English text:** `assets/js/i18n.js`, under the same key as the page's `data-i18n` attribute.
- **Colours and layout:** `assets/css/site.css`.
- **Digi, the chat helper:** `assets/js/digi.js`. It works like Labi on the LaBio site:
  it runs in the visitor's browser, answers from the topics listed in that file,
  understands English, Tamil and Tanglish, can listen (mic) and read answers aloud,
  and sends nothing anywhere. Add a topic by adding an entry to `TOPICS`.

Opening a page with `?lang=en` or `?lang=ta` shows it in that language.

## Publishing

Settings → Pages → Build and deployment → Source: **Deploy from a branch**,
then pick the branch that holds these files and the `/ (root)` folder.
The site appears at `https://laneutraa.github.io/ladigo/`.
