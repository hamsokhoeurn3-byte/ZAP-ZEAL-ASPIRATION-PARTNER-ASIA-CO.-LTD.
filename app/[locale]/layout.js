import "../globals.css";
import { locales, htmlLang } from "../../lib/i18n";
import Header from "../../components/Header";
import CookieConsent from "../../components/CookieConsent";
import SupportWidget from "../../components/SupportWidget";

// Import footer content statically for Cloudflare compatibility
import footerEn from "../../lib/content/en/_footer.js";
import footerJa from "../../lib/content/ja/_footer.js";
import footerZh from "../../lib/content/zh/_footer.js";

const footerContent = {
  en: { footer: footerEn },
  ja: { footer: footerJa },
  zh: { footer: footerZh },
};

export const dynamicParams = false;
export function generateStaticParams() { return locales.map((locale) => ({ locale })); }

const siteMetadata = {
  en: {
    title: "ZAP | Short-Term Rental Management & Consulting in Japan, Cambodia & Indonesia",
    description: "ZAP ZEAL ASPIRATION PARTNER ASIA CO., LTD. — AI-supported short-term rental and hotel management in Japan at ¥8,000/month per listing (tax included), managing 2,000 listings across Japan, Cambodia & Indonesia.",
  },
  ja: {
    title: "ZAP | 日本・カンボジア・インドネシアの民泊運営代行・コンサルティング",
    description: "ZAP（ZEAL ASPIRATION PARTNER ASIA CO.,LTD.）は、日本の民泊・ホテル運営を1リスティングあたり月額8,000円（税込）で代行。2,000リスティングの運営実績を活かし、世界の民泊運営、カンボジア資産コンサルティング、ZAP Toursも提供しています。",
  },
  zh: {
    title: "ZAP | 日本·柬埔寨·印度尼西亚民宿托管与咨询服务",
    description: "ZAP（ZEAL ASPIRATION PARTNER ASIA CO., LTD.）提供日本民宿托管（每套房源每月 8,000 日元，含税），管理 2,000 套房源，并提供全球民宿托管、柬埔寨咨询及 ZAP Tours 旅行服务。",
  },
};

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const m = siteMetadata[locale] || siteMetadata.en;
  return {
    title: m.title,
    description: m.description,
    metadataBase: new URL("https://zap-zeal-aspiration-partner-asia-co.vercel.app"),
    alternates: {
      canonical: `/${locale}`,
      languages: { ja: "/ja", en: "/en", "zh-CN": "/zh" },
    },
    openGraph: {
      type: "website",
      siteName: "ZAP — ZEAL ASPIRATION PARTNER ASIA CO., LTD.",
      title: m.title,
      description: m.description,
      locale: locale === "zh" ? "zh_CN" : locale === "ja" ? "ja_JP" : "en_US",
      images: [{ url: "/img/h1.png", width: 1200, height: 630, alt: "ZAP — connecting Japan, Cambodia and Indonesia" }],
    },
    twitter: { card: "summary_large_image", title: m.title, description: m.description, images: ["/img/h1.png"] },
    icons: { icon: "/img/logo.png" },
  };
}

export default async function RootLayout({ children, params }) {
  const { locale } = await params;
  const content = footerContent[locale] || footerContent.en;
  const footer = content.footer;
  return (
    <html lang={htmlLang[locale]}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&family=Noto+Sans+JP:wght@400;500;700;800;900&family=Noto+Sans+SC:wght@400;500;700;800;900&family=Noto+Serif+JP:wght@600;700&family=Noto+Serif+SC:wght@600;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[99999] focus:rounded-lg focus:bg-zap-red focus:px-4 focus:py-2 focus:text-white">Skip to main content</a>
        <Header locale={locale} />
        {children}
        <div dangerouslySetInnerHTML={{ __html: footer }} />
        <CookieConsent locale={locale} />
        <SupportWidget locale={locale} />
      </body>
    </html>
  );
}
