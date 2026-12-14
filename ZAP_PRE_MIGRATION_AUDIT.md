# ZAP Website – Pre-Production Migration Audit

**Company:** ZAP ZEAL ASPIRATION PARTNER ASIA CO., LTD.  
**Official Production Domain:** `https://zapartner.com`  
**Current Staging URL:** `https://zap-zeal-aspiration-partner-asia-co--ltd.zeal-aspiration-partner.workers.dev/en`  
**Hosting Platform:** Cloudflare Workers (`@opennextjs/cloudflare`)  
**Target Migration Date:** December 15, 2026  
**Audit Mode:** Read-only code, configuration, and live staging HTTP inspection (no project source files modified)

---

## 1. Executive Summary

| Area | Status | Summary |
|---|---|---|
| Project & Build Config | **PASS** | Next.js `16.4.6` (App Router + Turbopack), `npm run build` passes (`150/150` static pages). |
| Cloudflare Workers Config | **WARNING** | `wrangler.toml` and `open-next.config.ts` are configured, but live staging is behind the latest local/GitHub commit. |
| `robots.txt` | **PASS** | Served at `/robots.txt` with HTTP `200`, `Content-Type: text/plain`, and production `Sitemap` URL. |
| `sitemap.xml` | **WARNING** | Local `public/sitemap.xml` is valid (`147` URLs, hreflang + `x-default`), but live staging still serves an older `171`-URL sitemap. |
| SEO Metadata & JSON-LD | **WARNING** | Strong metadata & JSON-LD overall, but `/contact` lacks `<h1>` (fallback title `"contact \| ZAP"`), and homepage metadata still mentions Indonesia / 2,000 listings / `ZAP Tours`. |
| HTTP Status & Routing | **PASS** | Valid pages return `200`, invalid slugs/locales return `404`, static assets return `200`, `/` redirects (`307`) to `/ja`. |
| Staging & Production Security | **WARNING** | Staging HTML has `noindex, nofollow`, no secrets are leaked in frontend code, but HTTP security headers (`HSTS`, `X-Frame-Options`, `X-Content-Type-Options`, `CSP`) are missing. |
| Contact Form | **PASS** *(Delivery: **NOT TESTED**)* | Client-side validation, honeypot (`botcheck`), Web3Forms submission, and `/api/contact` n8n mirror are implemented cleanly. Actual email delivery to `info@zapartner-kh.com` was not re-tested (read-only audit). |
| Responsive & Multilingual | **WARNING** | Zero broken internal links (`0`), but 1 missing image file (`angkor-wat-hero.jpg`) affects `tour-private-angkor-discovery` in all 3 locales. Visual mobile/desktop rendering was not tested live. |

**Overall Verdict:** **CONDITIONAL GO (Nearly Ready)** — Core routing, `robots.txt`, `sitemap.xml`, `404` handling, and staging `noindex` work properly. Before switching DNS on December 15, 2026, you should deploy the latest GitHub commit to Cloudflare Workers, fix the missing image on `tour-private-angkor-discovery`, add an `<h1>` to the Contact page, and confirm homepage metadata wording.

---

## 2. Project Configuration

- **Framework:** Next.js `^16.4.6` (App Router) with React `^19.3.1` and Tailwind CSS `^3.4.17` (`package.json:17-26`).
- **Build & Deploy Scripts (`package.json:6-13`):**
  - `build`: `next build` (verified passing locally: `150/150` static pages generated).
  - `build:worker`: `opennextjs-cloudflare build`
  - `deploy`: `opennextjs-cloudflare build && opennextjs-cloudflare deploy`
- **Build Output Directory:** `.next` (Next.js) / `.open-next/assets` (Cloudflare Workers static assets).
- **Environment Variables (`.env.example:1-5`):**
  - `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` (public browser key for Web3Forms)
  - `N8N_WEBHOOK_URL` (server-side optional webhook mirror in `app/api/contact/route.js:26`)
  - `NEXT_PUBLIC_SITE_URL = "https://zapartner.com"` (`wrangler.toml:11`)
- **Status:** **PASS** (Note: `package.json:16` still includes unused `@netlify/plugin-nextjs` and `netlify.toml` exists in the repo root — **Low** priority cleanup).

---

## 3. Cloudflare Workers Audit

Inspected `wrangler.toml` and `open-next.config.ts`:

```toml
name = "zap-zeal-aspiration-partner-asia-co--ltd"
main = ".open-next/worker.js"
compatibility_date = "2025-05-05"
compatibility_flags = ["nodejs_compat"]

[assets]
directory = ".open-next/assets"
binding = "ASSETS"

[vars]
NEXT_PUBLIC_SITE_URL = "https://zapartner.com"

[observability]
enabled = true
```

| Check | Status | Details |
|---|---|---|
| Worker entry point & compatibility | **PASS** | `main = ".open-next/worker.js"` with `nodejs_compat` (`wrangler.toml:2-4`). |
| Static asset directory | **PASS** | `directory = ".open-next/assets"` with `binding = "ASSETS"` (`wrangler.toml:6-8`). |
| Static files served directly | **PASS** | Live staging serves `/robots.txt`, `/sitemap.xml`, `/llms.txt`, and `/img/logo.png` directly with HTTP `200` and proper `Content-Type` without hitting homepage HTML. |
| `run_worker_first` configuration | **PASS** | Omitted intentionally so Cloudflare's `ASSETS` layer serves static files first before invoking the OpenNext worker. |
| API routes preserved | **PASS** | `/api/contact` (`app/api/contact/route.js`) is built as a dynamic server route (`ƒ /api/contact`). |
| Live staging sync | **FAIL** | Live staging (`workers.dev`) is currently running an older build (`171` sitemap URLs vs `147` locally; `/ja/service-tours` still shows `ZAP Tours` instead of `ZAPツアーズ`). |
| `workers.dev` production isolation | **WARNING** | `workers_dev = false` is not set in `wrangler.toml`. Once `zapartner.com` is attached, `workers.dev` should be disabled or redirected. |

---

## 4. `robots.txt` Audit

- **File:** `public/robots.txt` (lines 1–4)
  ```txt
  User-agent: *
  Allow: /

  Sitemap: https://zapartner.com/sitemap.xml
  ```

| Check | Status | Details |
|---|---|---|
| Exists in `public/` | **PASS** | Present at `public/robots.txt`. |
| Live HTTP status & Content-Type | **PASS** | `GET /robots.txt` on staging returned HTTP `200` and `Content-Type: text/plain`. |
| Actual content returned (not HTML) | **PASS** | Returned exact `User-agent: * / Allow: / / Sitemap: https://zapartner.com/sitemap.xml`. |
| Search crawlers allowed | **PASS** | Does not block `Googlebot`, `OAI-SearchBot`, `Claude-SearchBot`, or `Claude-User`. |

---

## 5. `sitemap.xml` Audit

- **File:** `public/sitemap.xml` (`1,032` lines locally)

| Check | Status | Details |
|---|---|---|
| Valid XML & unique URLs | **PASS** | Local `public/sitemap.xml` contains `147` `<loc>` entries (`49` routes × `3` locales: `en`, `ja`, `zh`), `0` duplicates. |
| Production domain only | **PASS** | `0` staging (`workers.dev`) URLs; all URLs start with `https://zapartner.com/`. |
| Excluded routes | **PASS** | Excludes removed Indonesia/Bali & Japan tours, 404 routes, and API routes. |
| Reciprocal `hreflang` & `x-default` | **PASS** | Every `<url>` includes `en`, `ja`, `zh`, and `x-default` pointing to `/ja/...`. |
| `lastmod` | **PASS** | Omitted rather than faked; add only when tracking per-page modification dates. |
| Live staging deployment sync | **FAIL** | Live staging `/sitemap.xml` still returns `171` `<loc>` entries (includes removed `tour-indonesia` and `tour-japan` URLs) because the latest commit has not been deployed yet. |

---

## 6. SEO Metadata Audit

- **Implementation:** `app/[locale]/layout.js` (homepages + global `Organization` & `WebSite` JSON-LD) and `lib/seo.js` + `app/[locale]/[slug]/page.js` (subpages + `BreadcrumbList` JSON-LD).
- **Verified Live HTML on Staging:**
  - `/en`, `/ja`, `/zh`, `/en/service-tours`, `/ja/service-tours` all render `<title>`, `<meta name="description">`, `<link rel="canonical" href="https://zapartner.com/...">`, `og:image` (`https://zapartner.com/img/h1.png`), `twitter:card`, and `application/ld+json` in initial HTML before JavaScript runs.
- **Issues Found:**
  1. **FAIL — Contact page missing `<h1>` (`lib/content/{en,ja,zh}/contact.js`):** `lib/seo.js:24-26` extracts `<title>` from `<h1>` and falls back to `slug.replace(/-/g, " ")`. Because `contact.js` uses `<h2>` instead of `<h1>`, `/en/contact`, `/ja/contact`, and `/zh/contact` all receive `<title>contact | ZAP</title>`.
  2. **WARNING — Homepage metadata wording (`app/[locale]/layout.js:25-35`):** `siteMetadata` still references `Indonesia`, `2,000 listings`, and `ZAP Tours` (in `ja`), which should be confirmed with management before launch.

### Page-by-Page Metadata Audit Table (Key Public Pages)

| Slug | `en` Title / Status | `ja` Title / Status | `zh` Title / Status | Canonical & Hreflang |
|---|---|---|---|---|
| `/` (Home) | `ZAP \| Short-Term Rental Management...` (**WARNING**: mentions Indonesia) | `ZAP \| 日本・カンボジア・インドネシア...` (**WARNING**: mentions Indonesia/ZAP Tours) | `ZAP \| 日本·柬埔寨·印度尼西亚...` (**WARNING**: mentions Indonesia) | **PASS** (`https://zapartner.com/{locale}`) |
| `service-japan` | `Plans & Pricing ¥8,000/month... \| ZAP` (**PASS**) | `料金プラン・サービス料金... \| ZAP` (**PASS**) | `方案与价格 每套房源每月 8,000 日元... \| ZAP` (**PASS**) | **PASS** |
| `service-global` | `Global Short-Term Rental Management \| ZAP` (**PASS**) | `世界の民泊運営代行 \| ZAP` (**PASS**) | `全球民宿托管 \| ZAP` (**PASS**) | **PASS** |
| `service-consulting` | `Cambodia Asset Building & Investment Consulting \| ZAP` (**PASS**) | `カンボジア資産形成・運用コンサルティング \| ZAP` (**PASS**) | `柬埔寨资产规划与投资咨询 \| ZAP` (**PASS**) | **PASS** |
| `service-tours` | `Discover Cambodia with ZAP Tours \| ZAP` (**PASS**) | `ZAPツアーズと巡るカンボジアの旅 \| ZAP` (**PASS** locally; **FAIL** on un-deployed staging) | `与 ZAP Tours 一起探索柬埔寨 \| ZAP` (**PASS**) | **PASS** |
| `why-foundation` | `About ZAP` (**PASS**) | `私たちについて \| ZAP` (**PASS**) | `关于我们 \| ZAP` (**PASS**) | **PASS** |
| `our-team` | `People behind the guest experience \| ZAP` (**PASS**) | `ゲストの体験を支える人々 \| ZAP` (**PASS**) | `宾客体验背后的团队 \| ZAP` (**PASS**) | **PASS** |
| `faq` | `Frequently Asked Questions \| ZAP` (**PASS**) | `よくあるご質問 \| ZAP` (**PASS**) | `常见问题 \| ZAP` (**PASS**) | **PASS** |
| `contact` | `contact \| ZAP` (**FAIL** — missing `<h1>`) | `contact \| ZAP` (**FAIL** — missing `<h1>`) | `contact \| ZAP` (**FAIL** — missing `<h1>`) | **PASS** |
| `privacy-policy` | `Privacy Policy \| ZAP` (**PASS**) | `プライバシーポリシー \| ZAP` (**PASS**) | `隐私政策 \| ZAP` (**PASS**) | **PASS** |
| `terms-and-conditions` | `Terms & Conditions \| ZAP` (**PASS**) | `利用規約 \| ZAP` (**PASS**) | `条款与条件 \| ZAP` (**PASS**) | **PASS** |

*Note: All remaining `38` subpages per locale (Cambodia tours, `stays`, `locations`, `partnerships`, `business-network`, `careers`, `case-studies`, `insights`, `japan-info`, `service-information`) were verified to have `<h1>` tags and valid `public/` images (except `tour-private-angkor-discovery` noted below).*

---

## 7. HTTP Status and Routing Audit

Tested live on `https://zap-zeal-aspiration-partner-asia-co--ltd.zeal-aspiration-partner.workers.dev`:

| Route Tested | Expected | Observed | Status |
|---|---|---|---|
| `/` | Redirect to `/ja` | `307` → `Location: /ja` | **PASS** *(Note: `307` temporary redirect via `next.config.mjs:5`)* |
| `/en`, `/ja`, `/zh` | `200` (`text/html`) | `200` (`text/html; charset=utf-8`) | **PASS** |
| `/robots.txt` | `200` (`text/plain`) | `200` (`text/plain`) | **PASS** |
| `/sitemap.xml` | `200` (`application/xml`) | `200` (`application/xml`) | **PASS** |
| `/llms.txt` | `200` (`text/plain`) | `200` (`text/plain`) | **PASS** |
| `/img/logo.png` | `200` (`image/png`) | `200` (`image/png`) | **PASS** |
| `/en/nonexistent-test-404` | `404` | `404` | **PASS** |
| `/fr/about` (invalid locale) | `404` | `404` | **PASS** |
| `/api/contact` (`POST`) | JSON API response | Implemented in `app/api/contact/route.js` | **NOT TESTED** live (read-only audit) |

---

## 8. Staging and Production Security

| Check | Status | Details |
|---|---|---|
| Staging indexing protection | **PASS** *(HTML)* / **WARNING** *(Headers)* | `app/[locale]/layout.js:42-52` injects `<meta name="robots" content="noindex, nofollow">` on `workers.dev` and `pages.dev` hosts (verified live). However, no `X-Robots-Tag: noindex` HTTP header is set for non-HTML assets, and `workers_dev = false` is not yet configured for post-launch. |
| Production indexability | **PASS** | When served on `zapartner.com`, `isStaging` evaluates `false` (`app/[locale]/layout.js:46`), so `noindex` is automatically removed. |
| Secrets in frontend code | **PASS** | No private API keys, database credentials, or `.env.local` secrets are exposed. `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` (`components/Effects.js:5`) is a public client-side Web3Forms form ID by design. |
| HTTP Security Headers | **FAIL** | Live staging returned empty `X-Content-Type-Options`, `X-Frame-Options`, `Strict-Transport-Security`, and `Content-Security-Policy` headers. |
| DNS / SSL / MumuMail MX records | **NOT TESTED** | Cloudflare Dashboard and GoDaddy DNS settings were not accessed (outside local repo scope). |

---

## 9. Contact Form Audit

Inspected `lib/content/{en,ja,zh}/contact.js`, `components/Effects.js:821-888`, and `app/api/contact/route.js:1-44`:

| Check | Status | Details |
|---|---|---|
| Client-side validation | **PASS** | HTML5 `required` on `name`, `email` (`type="email"`), and `message` (`contact.js:26-34`). |
| Server-side validation (`/api/contact`) | **PASS** | Validates JSON/form payload, regex-checks `email`, truncates fields to 5,000 chars (`route.js:17-24`). |
| Spam protection | **PASS** | Hidden honeypot `input[name="botcheck"]` checked in both `Effects.js:834` and `route.js:15`. |
| Error handling & success UI | **PASS** | Disables submit button during flight, shows `#contact-success` or `#contact-error` with fallback `info@zapartner-kh.com` (`Effects.js:871-884`). |
| Recipient `info@zapartner-kh.com` | **NOT TESTED** | Web3Forms delivers to the email configured in the Web3Forms account dashboard (cannot be verified from source code; `README.md:15` still references an older Gmail address). |

---

## 10. Responsive and Multilingual Audit

| Check | Status | Details |
|---|---|---|
| Internal links across `en`/`ja`/`zh` | **PASS** | Scanned all `147` pages: `0` broken internal links. |
| Local images & videos | **FAIL** | `lib/content/{en,ja,zh}/tour-private-angkor-discovery.js:12` references `/img/Cambodia_Tour/Siem_Reap/unsplash/angkor-wat-hero.jpg`, which does not exist in `public/`. All other image and video paths exist. |
| Multilingual routing | **PASS** | All `49` slugs exist symmetrically across `en`, `ja`, and `zh`. |
| Live mobile/desktop visual rendering & console errors | **NOT TESTED** | Requires interactive browser inspection; not run in this read-only audit. |

---

## 11. Critical Problems & Issues Summary

### 1. [Critical] Live Staging Deployment Is Out of Date
- **File path:** Cloudflare Workers deployment (`https://zap-zeal-aspiration-partner-asia-co--ltd.zeal-aspiration-partner.workers.dev`) vs `public/sitemap.xml` & `lib/content/ja/*`
- **Relevant code/observation:** Live staging `/sitemap.xml` returns `171` `<loc>` URLs (including deleted Indonesia and Japan tours), while local `public/sitemap.xml` has `147` URLs.
- **Explanation:** Recent GitHub/local updates have not yet been deployed to Cloudflare Workers.
- **Recommended correction:** Trigger a fresh Cloudflare Workers deployment from `main` before the December 15 migration.
- **Priority:** **Critical**

### 2. [High] Missing Image on `tour-private-angkor-discovery`
- **File path:** `lib/content/en/tour-private-angkor-discovery.js:12` (and `ja`, `zh`)
- **Relevant code:** `<img alt="Angkor Wat reflection" src="/img/Cambodia_Tour/Siem_Reap/unsplash/angkor-wat-hero.jpg"/>`
- **Explanation:** The folder/file `public/img/Cambodia_Tour/Siem_Reap/unsplash/angkor-wat-hero.jpg` does not exist, causing a broken image (`404`) on that tour page in all 3 languages.
- **Recommended correction:** Update the `src` to an existing approved Angkor Wat photo in `public/img/Cambodia_Tour/Siem_Reap/`.
- **Priority:** **High**

### 3. [High] Contact Page Missing `<h1>` (Produces `"contact | ZAP"` Title in All Languages)
- **File path:** `lib/content/en/contact.js:5`, `lib/content/ja/contact.js:5`, `lib/content/zh/contact.js:5`
- **Relevant code:** `<h2 class="text-2xl font-bold text-neutral-900 mt-1">Contact Us</h2>` (with `lib/seo.js:24-26` falling back to `slug.replace(/-/g, " ")`)
- **Explanation:** Without an `<h1>` tag, `/en/contact`, `/ja/contact`, and `/zh/contact` all render `<title>contact | ZAP</title>` instead of localized titles.
- **Recommended correction:** Change `<h2>` to `<h1>` on line 5 in `en`, `ja`, and `zh` `contact.js` (and `content/pages/{en,ja,zh}/contact.html`).
- **Priority:** **High**

### 4. [Medium] Missing HTTP Security Headers
- **File path:** `next.config.mjs` (or Cloudflare Transform Rules)
- **Relevant code:** No `headers()` configuration exists in `next.config.mjs`. Live staging returned empty `X-Content-Type-Options`, `X-Frame-Options`, `Strict-Transport-Security`, and `Referrer-Policy`.
- **Explanation:** Adding standard HTTP security headers protects visitors against clickjacking, MIME sniffing, and downgrade attacks.
- **Recommended correction:** Add `async headers()` in `next.config.mjs` (setting `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`) and enable HSTS in Cloudflare SSL/TLS settings after migration.
- **Priority:** **Medium**

### 5. [Medium] Staging `workers.dev` Still Active Without `X-Robots-Tag` Header
- **File path:** `wrangler.toml`, `app/[locale]/layout.js:42-52`
- **Relevant code:** HTML has `robots: { index: false, follow: false }` on `workers.dev`, but HTTP headers have no `X-Robots-Tag`, and `workers_dev` is enabled.
- **Explanation:** After connecting `zapartner.com`, leaving the `workers.dev` URL publicly accessible could cause duplicate-site issues.
- **Recommended correction:** Disable `workers.dev` (or add a redirect rule to `https://zapartner.com`) in Cloudflare Workers & Pages settings once `zapartner.com` is live.
- **Priority:** **Medium**

### 6. [Medium] Homepage Metadata Mentions Indonesia, 2,000 Listings & `ZAP Tours`
- **File path:** `app/[locale]/layout.js:25-35`
- **Relevant code:** `siteMetadata` for `en`, `ja`, `zh` includes `Indonesia`, `2,000 listings`, and `ZAP Tours` (in `ja`).
- **Explanation:** Needs boss confirmation to ensure homepage SEO titles/descriptions match the current Cambodia-focused direction.
- **Recommended correction:** Confirm with the boss and update `siteMetadata` in `app/[locale]/layout.js` if needed.
- **Priority:** **Medium**

### 7. [Low] Documentation & Unused Netlify Config Cleanup
- **File paths:** `README.md:15` (still mentions `zeal.aspiration.partner@gmail.com` for Web3Forms), `package.json:16` (`@netlify/plugin-nextjs`), `netlify.toml`
- **Recommended correction:** Update `README.md` to reference `info@zapartner-kh.com` and optionally remove unused Netlify files later.
- **Priority:** **Low**

---

## 12. Recommended Fixes (Action Plan)

1. **Fix missing image** in `lib/content/{en,ja,zh}/tour-private-angkor-discovery.js` (and matching `content/pages/` HTML).
2. **Change `<h2>` to `<h1>`** in `lib/content/{en,ja,zh}/contact.js` (and matching `content/pages/` HTML) so `/contact` has proper localized SEO titles.
3. **Add security headers** in `next.config.mjs`.
4. **Confirm homepage metadata wording** (`app/[locale]/layout.js`) with the boss.
5. **Redeploy `main` to Cloudflare Workers** so staging matches the latest repo (`147` sitemap URLs, `ZAPツアーズ`, Japanese 24-hour times).
6. **During December 15 migration with the boss:**
   - Verify GoDaddy DNS records (especially MX/SPF/DKIM/DMARC for MumuMail `info@zapartner-kh.com` — **do not delete email records**).
   - Attach `zapartner.com` custom domain in Cloudflare Workers, enable Full (Strict) SSL/TLS + Always Use HTTPS, and disable/redirect `workers.dev`.
   - Verify `/robots.txt`, `/sitemap.xml`, `/en`, `/ja`, `/zh`, and a live contact form test to `info@zapartner-kh.com`.

---

## 13. Migration Readiness

- **Status:** **NOT YET READY FOR FINAL SWITCH — 3 targeted fixes + 1 redeploy needed before December 15, 2026.**
- Once the missing image, Contact `<h1>`, security headers, and latest Cloudflare Workers deployment are completed and verified on staging, the site is ready for the scheduled December 15 domain migration with the boss.
