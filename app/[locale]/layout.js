import "../globals.css";
import { locales, htmlLang } from "../../lib/i18n";
import Header from "../../components/Header";

// Import footer and whatsapp content statically for Cloudflare compatibility
import footerEn from "../../lib/content/_footer.en.js";
import footerJa from "../../lib/content/_footer.ja.js";
import footerZh from "../../lib/content/_footer.zh.js";
import waEn from "../../lib/content/_whatsapp.en.js";
import waJa from "../../lib/content/_whatsapp.ja.js";
import waZh from "../../lib/content/_whatsapp.zh.js";

const footerContent = {
  en: { footer: footerEn, wa: waEn },
  ja: { footer: footerJa, wa: waJa },
  zh: { footer: footerZh, wa: waZh },
};

export const dynamicParams = false;
export function generateStaticParams() { return locales.map((locale) => ({ locale })); }

const siteMetadata = {
  en: {
    title: "ZAP | Short-Term Rental Management & Consulting in Japan, Cambodia & Indonesia",
    description: "ZAP ZEAL ASPIRATION PARTNER ASIA CO., LTD. — AI-supported short-term rental and hotel management in Japan from ¥8,000/month, plus global rental management, Cambodia consulting and ZAP Tours.",
  },
  ja: {
    title: "ZAP | 日本・カンボジア・インドネシアの民泊運営代行・コンサルティング",
    description: "ZAP（ZEAL ASPIRATION PARTNER ASIA CO.,LTD.）は、日本の民泊・ホテル運営を1リスティングあたり月額8,000円（税込）〜で代行。世界の民泊運営、カンボジア資産コンサルティング、ZAP Toursも提供しています。",
  },
  zh: {
    title: "ZAP | 日本·柬埔寨·印度尼西亚民宿托管与咨询服务",
    description: "ZAP（ZEAL ASPIRATION PARTNER ASIA CO., LTD.）提供日本民宿托管（每套房源每月8,000日元）、全球民宿托管、柬埔寨咨询服务及 ZAP Tours 旅行服务。",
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
  const wa = content.wa;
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
        <div dangerouslySetInnerHTML={{ __html: wa }} />
      </body>
    </html>
  );
}
