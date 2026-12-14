# ZAP Website v0.2 (ported from the Google Sites draft)

Next.js 14 + Tailwind CSS. Languages: Japanese `/ja`, English `/en`, Chinese `/zh` (same as the draft).
All 20 pages of the draft are real routes, e.g. `/en/service-japan`, `/ja/our-team`, `/zh/faq`, plus `/{lang}/contact`.

## Run
```
npm install
copy .env.example .env.local      (Mac/Linux: cp .env.example .env.local)
npm run dev                       -> http://localhost:3000  (redirects to /ja)
```
PowerShell blocked npm?  Run: Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned   (or use Command Prompt)

## Forms -> Web3Forms
Contact and partner-application forms submit directly from the browser to Web3Forms. The public access key is included in the client code; set `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` in `.env.local` and the deployment build environment only if you need to replace it. Configure and verify `zeal.aspiration.partner@gmail.com` as the key's recipient in the Web3Forms account.

An optional `N8N_WEBHOOK_URL` mirrors successful submissions to an n8n workflow.

## Project Structure

```text
zap-website/
├── app/                          # Next.js App Router
│   ├── [locale]/                 # Localized routes (/en, /ja, /zh)
│   │   ├── [slug]/
│   │   │   └── page.js           # Dynamic localized subpages & SEO metadata
│   │   ├── layout.js             # Locale layout, hreflang, structured data
│   │   └── page.js               # Localized homepage
│   ├── api/
│   │   └── contact/
│   │       └── route.js          # Contact form API route
│   ├── globals.css               # Global Tailwind & base styles
│   └── site.css                  # Custom site styles (hero, team, footer, animations)
├── components/                   # Shared React UI & page loader components
│   ├── CookieConsent.js          # Cookie consent banner
│   ├── Effects.js                # Client-side interactions (slideshow, scroll reveals, forms)
│   ├── Header.js                 # Navigation bar & language switcher
│   ├── Page.js                   # Dynamic page content loader (en, ja, zh)
│   └── SupportWidget.js          # 24/7 support / WhatsApp widget
├── content/
│   └── pages/                    # Source HTML page templates by locale
│       ├── en/                   # English pages, _footer.html, _whatsapp.html
│       ├── ja/                   # Japanese pages, _footer.html, _whatsapp.html
│       └── zh/                   # Chinese pages, _footer.html, _whatsapp.html
├── lib/                          # App data, i18n, SEO helpers, and JS-wrapped content
│   ├── content/
│   │   ├── en/                   # English page modules imported by components/Page.js
│   │   ├── ja/                   # Japanese page modules imported by components/Page.js
│   │   └── zh/                   # Chinese page modules imported by components/Page.js
│   ├── i18n.js                   # Locale configuration & translation helpers
│   ├── seo.js                    # Per-page metadata & canonical/OG helpers
│   ├── site.json                 # Menu labels, logo, hero chapters
│   └── slugs.json                # List of static subpage slugs
├── public/                       # Static assets served from root
│   ├── img/                      # Website & tour photos (Cambodia_Tour/, staff/, stays/, Icon/, ZAP_FOUNDATION/)
│   ├── Video/                    # Promotional & background videos
│   ├── llms.txt                  # AI crawler summary
│   ├── robots.txt                # Search crawler rules
│   └── sitemap.xml               # Production sitemap with hreflang alternates
├── scripts/                      # Build, conversion, and verification scripts
├── .env.example                  # Example environment variables
├── next.config.mjs               # Next.js configuration
├── open-next.config.ts           # OpenNext / Cloudflare adapter configuration
├── package.json                  # Dependencies & npm scripts
├── postcss.config.js             # PostCSS configuration
├── tailwind.config.js            # Tailwind theme & brand colors
└── wrangler.toml                 # Cloudflare Workers deployment configuration
```

## Where things are
- `content/pages/<page>.<lang>.html`  page content (text already translated JA/EN/ZH from the draft)
- `content/pages/_footer.<lang>.html` footer
- `lib/site.json`                     menu labels, logo, hero chapters
- `app/site.css`                      the draft's custom CSS (animations, team page, footer)
- `tailwind.config.js`                brand colors (zap red #C8102E)
- `public/img/`                       photos extracted from the draft
- `components/Header.js`, `Effects.js` menu and small interactions (hero slideshow, scroll reveals, tour details, form posting)

