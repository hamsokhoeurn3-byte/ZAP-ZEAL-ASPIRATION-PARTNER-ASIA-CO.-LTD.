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
export const metadata = {
  title: "ZAP | ZEAL ASPIRATION PARTNER ASIA",
  description: "AI × human passion: hotel and short-term rental management in Japan, Cambodia and Indonesia.",
};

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
        <Header locale={locale} />
        {children}
        <div dangerouslySetInnerHTML={{ __html: footer }} />
        <div dangerouslySetInnerHTML={{ __html: wa }} />
      </body>
    </html>
  );
}
