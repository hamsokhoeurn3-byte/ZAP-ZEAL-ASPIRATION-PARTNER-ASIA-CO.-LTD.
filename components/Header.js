"use client";
import { useState } from "react";
import { usePathname } from "next/navigation";
import site from "../lib/site.json";
import { locales, langLabels } from "../lib/i18n";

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
        <div className="max-w-[1760px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-end gap-1 py-1">
          {locales.map((l) => (
            <a key={l} href={`/${l}${rest ? "/" + rest : ""}`} hrefLang={l}
              className={"inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold " +
                (l === locale ? "bg-white text-zap-red font-bold" : "text-white/90 hover:bg-white/15")}>
              {langLabels[l]}
            </a>
          ))}
        </div>
      </div>
      <div className="max-w-[1760px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 py-3">
        <a href={`/${locale}`} className="flex items-center gap-2.5 shrink-0">
          <span className="flex shrink-0 flex-col items-center leading-none">
            <img src={site.logo} alt="ZAP logo" className="h-9 w-auto" />
            <span className="mt-0.5 whitespace-nowrap text-[5px] font-semibold tracking-tight text-black">ZEAL ASPIRATION PARTNER</span>
          </span>
          <span className="flex min-w-0 flex-col leading-tight text-black">
            <span className="whitespace-nowrap text-[.68rem] font-normal tracking-wide">Mail Agency</span>
            <span className="whitespace-nowrap text-[.72rem] font-extrabold tracking-wide">ZAP ZEAL ASPIRATION PARTNER ASIA CO.,LTD.</span>
          </span>
        </a>
        <nav className="hidden lg:flex items-center gap-1.5" aria-label="Main">
          {items.map((it, i) => it.kids.length === 0 ? (
            <a key={i} href={href(it.slug)}
              className={"px-3 py-2 rounded-md text-sm font-semibold " + (active(it.slug) ? "text-white bg-zap-red" : "text-neutral-700 hover:bg-zap-soft")}>
              {it.label}
            </a>
          ) : (
            <div key={i} className="relative">
              <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}
                className="px-3 py-2 rounded-md text-sm font-semibold text-neutral-700 hover:bg-zap-soft">{it.label} ▾</button>
              {open === i && (
                <div className="absolute left-0 top-full mt-1 min-w-[220px] bg-white border border-red-100 rounded-xl shadow-lg p-2">
                  {it.kids.map((k) => (
                    <a key={k.slug} href={href(k.slug)} onClick={() => setOpen(null)}
                      className="block px-3 py-2 rounded-md text-sm text-neutral-700 hover:bg-zap-soft">{k.label}</a>
                  ))}
                </div>
              )}
            </div>
          ))}
          <a href={`/${locale}/contact`} className="ml-2 px-4 py-2 rounded-full bg-zap-red text-white text-sm font-bold hover:bg-zap-crimson">{site.cta[locale]}</a>
        </nav>
        <button type="button" className="lg:hidden p-2 text-zap-red" aria-label="Menu" aria-expanded={mobile} onClick={() => setMobile(!mobile)}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
        </button>
      </div>
      {mobile && (
        <div className="lg:hidden border-t border-red-100 bg-white px-4 py-3 max-h-[75vh] overflow-y-auto">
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
