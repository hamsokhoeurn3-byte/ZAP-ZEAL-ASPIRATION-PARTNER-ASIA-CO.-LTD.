"use client";
import { useState } from "react";
import { usePathname } from "next/navigation";
import site from "../lib/site.json";
import { locales, langFull } from "../lib/i18n";

const FLAGS = {
  ja: (
    <svg viewBox="0 0 24 16" className="w-[22px] h-[15px] rounded-[2px] shrink-0 border border-black/10" aria-hidden="true">
      <rect width="24" height="16" fill="#fff" />
      <circle cx="12" cy="8" r="4.5" fill="#bc002d" />
    </svg>
  ),
  en: (
    <svg viewBox="0 0 24 16" className="w-[22px] h-[15px] rounded-[2px] shrink-0 border border-black/10" aria-hidden="true">
      <rect width="24" height="16" fill="#fff" />
      <rect y="0" width="24" height="2" fill="#b22234" />
      <rect y="4" width="24" height="2" fill="#b22234" />
      <rect y="8" width="24" height="2" fill="#b22234" />
      <rect y="12" width="24" height="2" fill="#b22234" />
      <rect y="14" width="24" height="2" fill="#b22234" />
      <rect width="11" height="9" fill="#3c3b6e" />
    </svg>
  ),
  zh: (
    <svg viewBox="0 0 24 16" className="w-[22px] h-[15px] rounded-[2px] shrink-0 border border-black/10" aria-hidden="true">
      <rect width="24" height="16" fill="#de2910" />
      <polygon points="5,2.5 5.8,4.9 8.3,4.9 6.3,6.3 7.1,8.7 5,7.2 2.9,8.7 3.7,6.3 1.7,4.9 4.2,4.9" fill="#ffde00" />
    </svg>
  ),
};

export default function Header({ locale }) {
  const path = usePathname() || `/${locale}`;
  const rest = path.split("/").slice(2).join("/");
  const [open, setOpen] = useState(null);   // which dropdown is open
  const [mobile, setMobile] = useState(false);
  const items = site.nav[locale] || site.nav.en || [];
  const href = (slug) => (slug === "home" ? `/${locale}` : `/${locale}/${slug}`);
  const active = (slug) => path === href(slug);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-t-4 border-zap-red border-b border-red-100 shadow-sm">
      <div className="bg-zap-red text-white">
        <nav aria-label="Language selector" className="max-w-[1760px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-end gap-1.5 py-1">
          {locales.map((l) => (
            <a key={l} href={`/${l}${rest ? "/" + rest : ""}`} hrefLang={l}
              aria-current={l === locale ? "true" : undefined}
              title={langFull[l]}
              className={"inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold transition-colors " +
                (l === locale
                  ? "bg-white text-zap-red font-bold shadow-sm"
                  : "text-white/90 hover:bg-white/15 hover:text-white")}>
              {FLAGS[l]}
              <span>{langFull[l]}</span>
            </a>
          ))}
        </nav>
      </div>
      <div className="max-w-[1760px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 py-3">
        <a href={`/${locale}`} className="flex items-center gap-2 sm:gap-3 min-w-0 shrink" aria-label="ZAP — ZEAL ASPIRATION PARTNER ASIA CO., LTD. Home">
          <img src={site.logo} alt="ZAP logo" className="h-[38px] sm:h-[42px] w-auto shrink-0" />
          <span className="flex min-w-0 flex-col leading-tight text-neutral-900">
            <span className="whitespace-nowrap text-[.62rem] sm:text-[.66rem] font-semibold uppercase tracking-[.18em] text-zap-red">Mail Agency</span>
            <span className="truncate sm:whitespace-nowrap text-[.7rem] sm:text-[.8rem] font-extrabold tracking-tight">ZAP ZEAL ASPIRATION PARTNER ASIA CO., LTD.</span>
          </span>
        </a>
        <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1.5" aria-label="Main">
          {items.map((it, i) => it.kids.length === 0 ? (
            <a key={i} href={href(it.slug)}
              className={"whitespace-nowrap px-2 xl:px-3 py-2 rounded-md text-[13px] xl:text-sm font-semibold " + (active(it.slug) ? "text-white bg-zap-red" : "text-neutral-700 hover:bg-zap-soft")}>
              {it.label}
            </a>
          ) : (
            <div key={i} className="relative">
              <button type="button" aria-expanded={open === i} aria-haspopup="true" onClick={() => setOpen(open === i ? null : i)}
                onBlur={(e) => { if (!e.currentTarget.closest("div").contains(e.relatedTarget)) setOpen(null); }}
                className="whitespace-nowrap px-2 xl:px-3 py-2 rounded-md text-[13px] xl:text-sm font-semibold text-neutral-700 hover:bg-zap-soft hover:text-zap-red transition-colors">{it.label} ▾</button>
              {open === i && (
                <div className="absolute left-0 top-full mt-1 min-w-[240px] bg-white border border-red-100 rounded-xl shadow-lg p-2">
                  {it.kids.map((k) => (
                    <a key={k.slug} href={href(k.slug)} onClick={() => setOpen(null)}
                      className="block rounded-lg px-3 py-2 text-sm font-medium text-neutral-700 transition-colors hover:bg-zap-soft hover:text-zap-red">{k.label}</a>
                  ))}
                </div>
              )}
            </div>
          ))}
          <a href={`/${locale}/contact`} className="whitespace-nowrap ml-1.5 xl:ml-2 px-3.5 xl:px-5 py-2 xl:py-2.5 rounded-full bg-zap-red text-white text-[13px] xl:text-sm font-bold shadow-sm transition-all hover:bg-zap-crimson hover:shadow-md">{site.cta[locale]}</a>
        </nav>
        <button type="button" className="lg:hidden shrink-0 relative z-50 p-2 text-zap-red" aria-label="Menu" aria-expanded={mobile} aria-controls="mobile-nav" onClick={() => setMobile(!mobile)}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
        </button>
      </div>
      {mobile && (
        <div id="mobile-nav" className="lg:hidden border-t border-red-100 bg-white px-4 py-3 max-h-[75vh] overflow-y-auto">
          {items.map((it, i) => it.kids.length === 0 ? (
            <a key={i} href={href(it.slug)} className="block py-2 font-semibold text-neutral-800">{it.label}</a>
          ) : (
            <div key={i} className="py-1">
              <p className="py-2 font-bold text-zap-red">{it.label}</p>
              {it.kids.map((k) => <a key={k.slug} href={href(k.slug)} className="block py-1.5 pl-4 text-neutral-700">{k.label}</a>)}
            </div>
          ))}
          <a href={`/${locale}/contact`} className="mt-2 block text-center px-4 py-3 rounded-full bg-zap-red text-white font-bold">{site.cta[locale]}</a>
        </div>
      )}
    </header>
  );
}
