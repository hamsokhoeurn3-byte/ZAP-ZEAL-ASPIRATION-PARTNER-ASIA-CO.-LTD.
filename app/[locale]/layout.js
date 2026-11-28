import path from "node:path";
import "../globals.css";
import { locales, htmlLang } from "../../lib/i18n";
import Header from "../../components/Header";

// Import all footer and whatsapp content modules
const footerContent = {
  en: { footer: () => import("../../lib/content/_footer.en.js"), wa: () => import("../../lib/content/_whatsapp.en.js") },
  ja: { footer: () => import("../../lib/content/_footer.ja.js"), wa: () => import("../../lib/content/_whatsapp.ja.js") },
  zh: { footer: () => import("../../lib/content/_footer.zh.js"), wa: () => import("../../lib/content/_whatsapp.zh.js") },
};

export const dynamicParams = false;
export function generateStaticParams() { return locales.map((locale) => ({ locale })); }
export const metadata = {
  title: "ZAP | ZEAL ASPIRATION PARTNER ASIA",
  description: "AI × human passion: hotel and short-term rental management in Japan, Cambodia and Indonesia.",
};

export default async function RootLayout({ children, params }) {
  const { locale } = params;
  const { default: footer } = await footerContent[locale].footer();
  const { default: wa } = await footerContent[locale].wa();
  return (
    <html lang={htmlLang[locale]}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&family=Noto+Sans+JP:wght@400;500;700;800;900&family=Noto+Sans+SC:wght@400;500;700;800;900&family=Noto+Serif+JP:wght@600;700&family=Noto+Serif+SC:wght@600;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        <Header locale={locale} />
        {children}
        <div dangerouslySetInnerHTML={{ __html: footer }} />
        <div dangerouslySetInnerHTML={{ __html: wa }} />
      </body>
    </html>
  );
}
