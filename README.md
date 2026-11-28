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

## Forms -> n8n
Contact and partner-application forms post to `/api/contact`, which forwards to your n8n webhook.
1. n8n: Webhook (POST) -> Send Email -> Google Sheets (Append Row). Activate the workflow.
2. Paste the **Production URL** into `.env.local` as `N8N_WEBHOOK_URL=` and restart `npm run dev`.
3. Vercel: add the same variable under Settings > Environment Variables.

## Where things are
- `content/pages/<page>.<lang>.html`  page content (text already translated JA/EN/ZH from the draft)
- `content/pages/_footer.<lang>.html` footer
- `lib/site.json`                     menu labels, logo, hero chapters
- `app/site.css`                      the draft's custom CSS (animations, team page, footer)
- `tailwind.config.js`                brand colors (zap red #C8102E)
- `public/img/`                       photos extracted from the draft
- `components/Header.js`, `Effects.js` menu and small interactions (hero slideshow, scroll reveals, tour details, form posting)

## Not ported yet
Site search box, background-music button, and the auto-generated "recommended tour packages" block.
Khmer is not in the draft, so it is not included yet.
